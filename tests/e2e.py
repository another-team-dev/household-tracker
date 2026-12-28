# End-to-end check of the app against the in-memory back end.
# Run python3 scripts/serve-local.py, then python3 tests/e2e.py.
# The real-AI part uses ?ai=local and answers in place of the assistant server, so no key is needed.
# Needs: pip install playwright && playwright install chromium
from playwright.sync_api import sync_playwright
import datetime, os, sys, json, re, base64
CORS = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS'}
PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
URL = os.environ.get('HT_URL', 'http://127.0.0.1:8000/') + '?mock=1'
errs, fails = [], []
def ok(c, msg):
    print(('PASS ' if c else 'FAIL ') + msg)
    if not c: fails.append(msg)
def d(days=0, fmt='%d/%m/%Y'): return (datetime.date.today() + datetime.timedelta(days=days)).strftime(fmt)
def go(pg, h, wait): pg.evaluate(f"location.hash='{h}'"); pg.wait_for_selector(wait)
def add(pg, name, date=None, pao=None):
    go(pg, '#/edit/new', '#item-form'); pg.fill('[name=name]', name)
    if date: pg.fill('[name=printed_date]', date)
    if pao: pg.click('[data-act=toggleMore]'); pg.fill('[name=after_opening_days]', pao)
    pg.click('button[type=submit]'); pg.wait_for_selector(f'.toast:has-text("{name}")'); pg.wait_for_selector('#item-form', state='detached')
with sync_playwright() as p:
    b = p.chromium.launch(channel=os.environ.get('HT_BROWSER_CHANNEL')); pg = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(URL); pg.wait_for_selector('text=Start without an account')
    # family code: checked while typing, wrong text stays and turns red
    pg.fill('[name=code]', 'hello!'); ok(pg.get_attribute('[name=code]', 'aria-invalid') == 'true' and '18 characters' in pg.inner_text('#join-form .msg') and pg.input_value('[name=code]') == 'hello!', 'home ID: wrong characters are flagged while typing and not erased')
    pg.fill('[name=code]', 'abc123'); ok(pg.get_attribute('[name=code]', 'aria-invalid') == 'false', 'home ID: valid characters so far are not flagged')
    pg.click('#join-form button.btn'); ok('18 characters' in pg.inner_text('#join-form .msg'), 'home ID: too short is refused on submit')
    pg.fill('[name=code]', '')
    # Google is the only alternate sign-in, and its status is explained before use.
    welcome_buttons = pg.locator(".welcome-actions button")
    guest, google = welcome_buttons.nth(0), welcome_buttons.nth(1)
    ok(welcome_buttons.count() == 2 and google.is_enabled() and pg.get_by_text("Your items stay with your Google account, on any device.").is_visible(), 'Google is the only alternate sign-in and says what it keeps')
    ok(all(guest.bounding_box()[key] == google.bounding_box()[key] for key in ('width', 'height')), 'both sign-in buttons have the same dimensions')
    ok(google.locator('img').evaluate('(img) => img.complete && img.naturalWidth > 0'), 'the Google logo loads')
    help_toggle = pg.get_by_text('What is a home ID?', exact=True)
    help_copy = pg.locator('.join-copy')
    ok(not help_copy.is_visible(), 'home ID instructions are collapsed by default')
    pg.fill('[name=code]', 'abc123')
    help_toggle.click()
    ok(help_copy.is_visible() and 'Home ID' in help_copy.inner_text() and 'share it only' in help_copy.inner_text(), 'home ID instructions explain where to find it and how to share it')
    help_toggle.click()
    ok(not help_copy.is_visible() and pg.input_value('[name=code]') == 'abc123', 'closing the instructions keeps the entered home ID')
    pg.click('text=Start without an account'); pg.click('.tour-header button'); pg.wait_for_selector('h1:has-text("My home")')
    ok('0 items in total' in pg.inner_text('body'), 'home shows total count on empty start')
    ok(pg.locator('a.btn:has-text("Add item by hand")').count() == 1, 'Home has a visible "add by hand" button')
    pg.click('text=+ New category'); pg.fill('#ask-input', 'Fridge'); pg.click('#ask-form button[type=submit]'); pg.wait_for_selector('.tile:has-text("Fridge")')
    # form: required mark, hints, live checks
    go(pg, '#/edit/new', '#item-form')
    ok(pg.locator('label[for=f-name] .req').count() == 1, 'name is marked as required')
    pg.click('.field:has(#f-printed_date) .info'); ok(pg.locator('.field:has(#f-printed_date) .tip').is_visible(), '(i) button shows what a field is for')
    pg.click('button[type=submit]'); ok('Enter a name' in pg.inner_text('.field:has(#f-name) .msg'), 'empty name refused, message next to the field')
    pg.fill('[name=name]', 'Soy sauce'); pg.click('.chip.big:has-text("Fridge")')
    pg.type('[name=printed_date]', '3113'); ok(pg.get_attribute('[name=printed_date]', 'aria-invalid') == 'true' and pg.input_value('[name=printed_date]') == '31/13', 'date: month 13 flagged while typing, text kept')
    pg.fill('[name=printed_date]', '31/04/2027'); ok('not a real date' in pg.inner_text('.field:has(#f-printed_date) .msg'), 'date: 31 April refused')
    pg.fill('[name=printed_date]', ''); pg.type('[name=printed_date]', '30062027'); ok(pg.input_value('[name=printed_date]') == '30/06/2027' and pg.get_attribute('[name=printed_date]', 'aria-invalid') == 'false', 'date: separators appear while typing digits')
    ok(pg.locator('[name=after_opening_days]').count() == 0, '"after opening" is under More details')
    pg.click('[data-act=toggleMore]'); pg.fill('[name=after_opening_days]', '9x'); ok(pg.get_attribute('[name=after_opening_days]', 'aria-invalid') == 'true', 'days: letters flagged while typing')
    pg.fill('[name=after_opening_days]', '90'); pg.click('button[type=submit]'); pg.wait_for_selector('.toast'); pg.wait_for_selector('text=Recently added')
    ok('Soy sauce' in pg.inner_text('#app') and '1 item in total' in pg.inner_text('body'), 'item with after-opening days and no opening date saves and shows on Home at once')
    # opening
    pg.click('a.row:has-text("Soy sauce")'); pg.wait_for_selector('text=Have you opened it?')
    pg.click('text=Opened today'); pg.wait_for_selector('text=Marked as opened'); ok(d(90) in pg.inner_text('.card.pad'), 'opening starts the countdown')
    pg.click('text=Remove the opening date'); pg.wait_for_selector('text=Have you opened it?'); ok(True, '"Remove the opening date" puts it back to not opened')
    pg.click('text=Another date…'); pg.fill('#ask-input', d(5)); pg.click('#ask-form button[type=submit]'); ok('future' in pg.inner_text('#ask-form .msg'), 'opening date in the future is refused, dialog stays')
    pg.fill('#ask-input', d(-1)); pg.click('#ask-form button[type=submit]'); pg.wait_for_selector('text=Remove the opening date'); ok(d(-1) in pg.inner_text('.card.pad'), '"Another date" sets an earlier opening date')
    # reminders straight from the item
    pg.click('text=Change reminders'); pg.wait_for_selector('button[data-act=openRule]')
    pg.click('button[data-act=openRule] >> nth=0'); pg.wait_for_selector('form.rule'); ok(True, 'a default reminder opens for editing directly on the item')
    pg.fill('form.rule [name=offset_amount]', '3'); pg.locator('form.rule [name=offset_amount]').blur(); pg.wait_for_timeout(300)
    pg.click('text=+ Add a reminder'); pg.wait_for_selector('form.rule')
    pg.fill('form.rule [name=offset_amount]', '2'); pg.select_option('form.rule [name=offset_unit]', 'hours'); pg.wait_for_timeout(200)
    pg.check('form.rule [name=rep]'); pg.wait_for_selector('form.rule [name=repeat_every_amount]')
    pg.fill('form.rule [name=repeat_every_amount]', '30'); pg.select_option('form.rule [name=repeat_every_unit]', 'minutes'); pg.wait_for_timeout(200)
    pg.check('form.rule [name=stop][value=count]'); pg.wait_for_timeout(200); pg.fill('form.rule [name=repeat_count]', '5'); pg.locator('form.rule [name=repeat_count]').blur(); pg.wait_for_timeout(300)
    pg.click('form.rule [aria-label="Close this reminder"]'); pg.wait_for_timeout(300); txt = pg.inner_text('#app')
    ok('3 days before' in txt and '2 hours before' in txt and 'every 30 minutes ×5' in txt and pg.locator('form.rule').count() == 0, 'item gets its own reminders: edited default + new one, boxes collapse')
    go(pg, '#/reminders/default', 'button[data-act=openRule]'); ok('7 days before' in pg.inner_text('#app'), 'home defaults are untouched by the item change')
    note = pg.locator('.notice.push-note')
    ok(note.count() == 1 and 'Notifications on this device are off in the local preview' in note.inner_text() and note.locator('a[href="#/more"]').count() == 1, 'reminder settings say whether this device gets phone notifications and link to where they are managed')
    go(pg, '#/alerts', '.notice.push-note'); ok(pg.locator('.notice.push-note a[href="#/more"]').count() == 1, 'the Reminders tab shows the same phone notification state')
    # one reminder becomes a default: the app asks who gets it
    add(pg, 'Rice')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Soy sauce")'); pg.click('text=Change reminders'); pg.wait_for_selector('button[data-act=openRule]')
    pg.click('button[data-act=openRule]:has-text("2 hours before")'); pg.wait_for_selector('form.rule'); pg.click('text=Use this reminder for all items by default'); pg.wait_for_selector('text=Use this reminder as a default for')
    ok(pg.locator('#choose-remember').count() == 1 and pg.locator('.sheet button.btn').count() == 4, 'making a default asks: three scopes, a "remember my choice" box')
    pg.click('button:has-text("Only items added from now on")'); pg.wait_for_selector('text=Now a default for items added from now on')
    go(pg, '#/reminders/default', 'button[data-act=openRule]'); ok('Only for items added since' in pg.inner_text('#app'), 'default limited to new items is marked as such')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Rice")'); pg.wait_for_selector('text=Change reminders'); ok('Reminders · 2' in pg.inner_text('#app'), 'an older item does not get a "new items only" default')
    # editing a reminder that is a default: asked once whether the default changes too
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Soy sauce")'); pg.click('text=Change reminders'); pg.wait_for_selector('button[data-act=openRule]')
    pg.click('button[data-act=openRule]:has-text("2 hours before")'); pg.wait_for_selector('form.rule'); pg.fill('form.rule [name=offset_amount]', '4'); pg.locator('form.rule [name=offset_amount]').blur(); pg.wait_for_timeout(300)
    pg.click('form.rule [aria-label="Close this reminder"]'); pg.wait_for_selector('text=Change the default too?'); pg.click('#ask-form button[type=submit]'); pg.wait_for_selector('text=The default was changed too')
    go(pg, '#/reminders/default', 'button[data-act=openRule]'); ok('4 hours before' in pg.inner_text('#app'), 'after "Change the default too" the default follows the edit')
    go(pg, '#/more', 'text=When you make one item’s reminder a default'); pg.click('button:has-text("When you make one item’s reminder a default")'); pg.click('.sheet button:has-text("All items")'); pg.wait_for_timeout(200); ok('All items' in pg.inner_text('button:has-text("When you make one item’s reminder a default")'), 'the scope choice can be changed in settings')
    # attention, snooze
    add(pg, 'Milk', d(1)); go(pg, '#/home', '.assist-card'); ok('1 day left' in pg.inner_text('#app'), 'item due tomorrow appears under Needs attention')
    pg.click('a.row:has-text("Milk")'); pg.wait_for_selector('text=Change reminders'); ok('Reminders · 3' in pg.inner_text('#app'), 'a new item gets the new default')
    go(pg, '#/alerts', 'text=Remind me later'); pg.click('text=Remind me later'); pg.click('text=Tomorrow at 09:00'); pg.wait_for_selector('text=Coming back later')
    ok(pg.locator('.dot').count() == 0 and 'All clear' in pg.inner_text('#app'), '"Remind me later" takes it off the list until then')
    pg.click('text=Show it now'); pg.wait_for_selector('text=Remind me later'); ok(pg.locator('.dot').count() == 1, '"Show it now" brings it back')
    # filter does not stick, search keeps focus
    go(pg, '#/items/all', '.chips'); pg.click('.chip:has-text("Opened")'); pg.wait_for_timeout(100); one = pg.locator('#results a.row').count()
    go(pg, '#/home', '.assist-card'); go(pg, '#/items/all', '.chips')
    ok(one == 1 and pg.locator('#results a.row').count() == 3 and 'on' in pg.get_attribute('.chip:has-text("All")', 'class'), 'filter resets when the list is opened again')
    pg.fill('#search', 'soy'); pg.wait_for_timeout(100); ok(pg.locator('#results a.row').count() == 1 and pg.evaluate("document.activeElement.id") == 'search', 'search filters without losing focus')
    # shopping
    go(pg, '#/shopping', '#shop-form'); pg.fill('#shop-form input', 'Tea'); pg.click('#shop-form button'); pg.wait_for_selector('.shop-row:has-text("Tea")')
    pg.check('.shop-row:has-text("Tea") input'); pg.wait_for_selector('text=Bought'); go(pg, '#/items/all', '.chips'); n1 = pg.locator('#results a.row').count()
    go(pg, '#/shopping', '#shop-form'); pg.uncheck('.shop-row:has-text("Tea") input'); pg.wait_for_timeout(300); go(pg, '#/items/all', '.chips')
    ok(n1 == 4 and pg.locator('#results a.row').count() == 3, 'un-ticking a purchase leaves no empty item behind')
    # used up goes to the archive; restore; delete forever needs a confirmation
    pg.click('a.row:has-text("Milk")'); pg.click('text=Used up'); pg.get_by_role('button', name='Skip').click(); pg.wait_for_selector('text=moved to the archive'); pg.wait_for_selector('.chips')
    ok(pg.locator('#results a.row:has-text("Milk")').count() == 0, 'used-up item leaves the list')
    go(pg, '#/home', '.assist-card'); ok('2 items in total' in pg.inner_text('#app'), 'total count does not include archived items')
    go(pg, '#/archive', 'text=Put back'); ok('Milk' in pg.inner_text('#app') and 'used up' in pg.inner_text('#app'), 'the archive lists it with the reason')
    pg.click('text=Put back'); pg.wait_for_selector('text=is back in your list'); go(pg, '#/home', '.assist-card'); ok('3 items in total' in pg.inner_text('#app'), '"Put back" restores it')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Rice")'); pg.click('text=Move to archive'); pg.wait_for_selector('text=moved to the archive')
    go(pg, '#/archive', 'text=Put back'); pg.click('button:has-text("Delete forever")'); pg.wait_for_selector('text=cannot be undone'); pg.click('[data-ask]'); ok('Rice' in pg.inner_text('#app'), 'delete forever asks first; Cancel keeps the item')
    pg.click('button:has-text("Delete forever")'); pg.click('#ask-form button[type=submit]'); pg.wait_for_selector('text=The archive is empty'); ok(True, 'confirmed "Delete forever" removes it')
    # assistant demo
    go(pg, '#/assistant', 'text=Play the photo example'); pg.click('text=Play the photo example'); pg.wait_for_selector('text=When did you open it?'); pg.click('text=I opened it two days ago'); pg.get_by_role('button', name='Save example').click(); pg.wait_for_selector('text=View Seoul Milk')
    photo = pg.get_by_role('img', name='Photo of a milk carton')
    photo.wait_for()
    pg.wait_for_function('document.querySelector(".chat-photo")?.naturalWidth > 0')
    ok(photo.bounding_box()['width'] <= 112, 'the user photo appears as a compact thumbnail')
    ok(pg.locator('.bub-acts button:has-text("Undo")').count() == 1, 'the assistant answer carries an Undo button straight away')
    go(pg, '#/items/all', '.chips'); ok(pg.locator('#results a.row:has-text("Seoul Milk")').count() == 1, 'photo demo adds a real item after the follow-up question')
    go(pg, '#/assistant', 'text=View Seoul Milk'); pg.click('.bub-acts button:has-text("Undo")'); pg.wait_for_selector('text=Add them back'); ok('#/assistant' in pg.url and pg.locator('text=View Seoul Milk').count() == 0, 'Undo stays in the chat and the assistant says what it undid')
    ok(photo.is_visible(), 'the photo stays in the conversation after changing tabs')
    pg.click('.composer [data-act=demoVoice]')
    voice = pg.locator('.bub.me .attach').filter(has_text='Voice message')
    ok(voice.is_visible() and voice.locator('svg').count() == 1, 'the microphone starts the voice example and shows its caption')
    save_example = pg.locator('.bub.bot').get_by_role('button', name='Save example')
    save_example.wait_for()
    ok(pg.get_by_role('dialog').count() == 0, 'the voice example asks for confirmation inside chat')
    save_example.click()
    pg.wait_for_selector('text=View Eye drops')
    pg.get_by_role('button', name='Clear chat').click()
    ok(photo.count() == 0 and voice.count() == 0, 'clearing chat also clears photo and voice entries')
    pg.locator('.toast [data-act=undo]').click()
    ok(photo.is_visible() and voice.is_visible(), 'undo restores photo and voice entries')
    go(pg, '#/items/all', '.chips'); ok(pg.locator('#results a.row:has-text("Eye drops")').count() == 1 and pg.locator('#results a.row:has-text("Milk")').count() == 2, 'voice demo adds milk and eye drops')
    # customise home
    go(pg, '#/customize', 'text=Customize Home'); pg.click('.row:has-text("Recently added") [data-act=toggleSec]'); pg.wait_for_timeout(200)
    ok(pg.inner_text('.row:has-text("Recently added") [data-act=toggleSec]') == 'Show', 'Customize: each section has a labelled Hide / Show button')
    go(pg, '#/home', '.assist-card'); h = pg.inner_text('#app'); ok('Shopping list' in h and 'Recently added' not in h, 'Home customisation')
    # date format and language
    go(pg, '#/more', 'text=Date format'); pg.click('button:has-text("Date format")'); pg.click(f'button:has-text("YYYY.MM.DD")'); pg.wait_for_timeout(200)
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Soy sauce")'); pg.wait_for_selector('text=Use by'); ok('2027.06.30' in pg.inner_text('#app'), 'date format can be changed (YYYY.MM.DD)')
    go(pg, '#/more', 'text=Language'); ok(pg.locator('.seg [data-v=en][aria-checked=true]').count() == 1 and pg.locator('.seg [data-v=ko]').inner_text() == '한국어', 'language switch keeps the current language selected')
    pg.click('.seg [data-v=en]'); ok('Settings' in pg.inner_text('h1'), 'tapping the language already in use changes nothing')
    pg.click('.seg [data-v=ko]'); pg.wait_for_selector('text=설정'); go(pg, '#/home', '.assist-card'); ok('도우미' in pg.inner_text('#app'), 'Korean interface')
    go(pg, '#/more', '.seg'); pg.click('.seg [data-v=en]'); pg.wait_for_selector('text=Language')
    # 3C: back button, settings rows, Undo everywhere, dialogs, discard prompt
    ok(pg.locator('.row .ic.chev').count() >= 6, 'settings rows that can be tapped end in a chevron')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Soy sauce")'); pg.wait_for_selector('text=Change reminders')
    ok(pg.inner_text('.backlink').strip() == 'Back', 'the back button always says Back')
    go(pg, '#/shopping', '#shop-form'); pg.fill('#shop-form input', 'Coffee'); pg.click('#shop-form button'); pg.wait_for_selector('.shop-row:has-text("Coffee")')
    pg.click('.shop-row:has-text("Coffee") [data-act=delShop]'); pg.wait_for_selector('.toast:has-text("Coffee")'); ok(pg.locator('.shop-row:has-text("Coffee")').count() == 0, 'deleting a shopping entry happens at once')
    pg.click('.toast [data-act=undo]'); pg.wait_for_selector('.shop-row:has-text("Coffee")'); ok(True, '... and Undo brings it back')
    # the reminder to buy something has its own date and time, which can be changed later
    coffee = '.shop-row:has-text("Coffee")'
    pg.wait_for_selector('.toast:has-text("Undone")'); pg.click('.toast-x'); pg.click(coffee + ' [data-act=editShop]'); pg.wait_for_selector('#shop-edit')
    ok(pg.locator('#shop-edit [name=remind]').is_checked() is False and pg.locator('#shop-when').is_hidden(), 'editing a shopping entry: the reminder is off and the time box is hidden until it is switched on')
    pg.check('#shop-edit [name=remind]'); soon = datetime.datetime.now() + datetime.timedelta(days=2); when = soon.replace(hour=18, minute=30, second=0, microsecond=0)
    ok(pg.locator('#shop-when').is_visible() and pg.input_value('#f-shop-when').endswith('T09:00'), 'switching the reminder on shows a date and time, starting at tomorrow 09:00')
    pg.fill('#f-shop-when', '2020-01-01T10:00'); pg.click('#shop-edit button[type=submit]')
    ok(pg.locator('#shop-edit').count() == 1 and 'still ahead' in pg.inner_text('#shop-when .msg'), 'a time in the past is refused')
    pg.fill('#f-shop-when', when.strftime('%Y-%m-%dT%H:%M')); pg.click('#shop-edit button[type=submit]'); pg.wait_for_selector('#shop-edit', state='detached'); pg.wait_for_selector(coffee + ' .row-m:has-text("18:30")')
    ok('Reminder to buy' in pg.inner_text(coffee), 'the shopping entry shows the chosen reminder time'); pg.click('.toast-x')
    pg.click(coffee + ' [data-act=editShop]'); pg.wait_for_selector('#shop-edit')
    ok(pg.locator('#shop-edit [name=remind]').is_checked() and pg.input_value('#f-shop-when') == when.strftime('%Y-%m-%dT%H:%M'), 'editing again shows the saved time, ready to be changed')
    later = when + datetime.timedelta(hours=2); pg.fill('#f-shop-when', later.strftime('%Y-%m-%dT%H:%M')); pg.click('#shop-edit button[type=submit]'); pg.wait_for_selector(coffee + ' .row-m:has-text("20:30")')
    ok(True, 'the reminder time of a shopping entry can be changed'); pg.click('.toast [data-act=undo]'); pg.wait_for_selector(coffee + ' .row-m:has-text("18:30")'); ok(True, '... and Undo puts the earlier time back')
    pg.wait_for_selector('.toast:has-text("Undone")'); pg.click('.toast-x'); pg.click(coffee + ' [data-act=editShop]'); pg.wait_for_selector('#shop-edit'); pg.uncheck('#shop-edit [name=remind]'); pg.click('#shop-edit button[type=submit]'); pg.wait_for_selector('#shop-edit', state='detached'); pg.wait_for_timeout(300)
    ok('Reminder to buy' not in pg.inner_text(coffee), 'switching the reminder off removes it'); pg.click('.toast-x')
    go(pg, '#/categories', 'text=+ New category'); pg.click('.row:has-text("Fridge") [data-act=delCat]'); pg.wait_for_selector('.toast:has-text("Fridge")')
    pg.click('.toast [data-act=undo]'); pg.wait_for_timeout(500); go(pg, '#/items/all', '.chips'); ok('Fridge' in pg.inner_text('a.row:has-text("Soy sauce")'), 'deleting a category can be undone, and its items go back into it')
    go(pg, '#/more', 'text=Name of your home'); pg.click('button:has-text("Name of your home")'); pg.wait_for_selector('#ask-input'); pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    ok(pg.locator('#ask-form').count() == 0, 'Escape closes a dialog without changes')
    pg.click('button:has-text("Name of your home")'); pg.wait_for_selector('#ask-input'); pg.mouse.click(195, 40); pg.wait_for_timeout(200); ok(pg.locator('#ask-form').count() == 0, 'a tap outside the dialog closes it')
    go(pg, '#/edit/new', '#item-form'); pg.fill('[name=name]', 'Half typed'); pg.click('[data-act=back]'); pg.wait_for_selector('text=Discard your changes?')
    pg.click('[data-ask]'); ok(pg.input_value('[name=name]') == 'Half typed', '"Keep editing" keeps what was typed')
    pg.click('[data-act=back]'); pg.click('#ask-form button[type=submit]'); pg.wait_for_timeout(300); ok(pg.locator('#item-form').count() == 0, '"Discard" leaves the form')
    go(pg, '#/edit/new', '#item-form'); pg.click('[data-act=back]'); pg.wait_for_timeout(300); ok(pg.locator('#item-form').count() == 0 and pg.locator('#ask-form').count() == 0, 'an untouched form closes without asking')
    # snooze: minutes and own time
    # the date format was switched to YYYY.MM.DD above
    add(pg, 'Bread', d(0, '%Y.%m.%d')); go(pg, '#/alerts', '[data-act=snooze]'); pg.click('.card:has-text("Bread") [data-act=snooze]'); pg.wait_for_selector('.sheet')
    labels = pg.locator('.sheet button').all_inner_texts(); ok('In 5 minutes' in labels and 'In 15 minutes' in labels and 'Other time…' in labels, 'Remind me later offers 5 and 15 minutes and "Other time"')
    pg.click('.sheet button:has-text("Other time")'); pg.wait_for_selector('#later-n'); pg.fill('#later-n', '2x'); ok(pg.get_attribute('#later-n', 'aria-invalid') == 'true', 'own time: letters are flagged while typing')
    pg.fill('#later-n', '400'); pg.select_option('#later-u', 'days'); ok(pg.get_attribute('#later-n', 'aria-invalid') == 'true', 'own time: more than 365 days is refused')
    pg.fill('#later-n', '2'); pg.select_option('#later-u', 'hours'); ok('Comes back' in pg.inner_text('#later-preview'), 'own time: shows when it comes back')
    pg.click('#later-form button[type=submit]'); pg.wait_for_selector('text=Coming back later'); ok(True, 'own time: snoozes the item')
    # Undo bar does not follow you around
    pg.click('[data-act=wake]'); pg.wait_for_selector('.toast'); go(pg, '#/home', '.assist-card'); go(pg, '#/more', 'text=Language'); ok(pg.locator('.toast').count() == 0, 'the Undo bar disappears after you move on')
    # a "remind me later" button on a phone notification opens the item with ?later=…
    add(pg, 'Yogurt', d(0, '%Y.%m.%d')); go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Yogurt")'); pg.wait_for_selector('[data-act=snooze]'); yogurt = pg.url.split('#')[1]
    go(pg, '#' + yogurt + '?later=5', '.toast:has-text("I will remind you again")')
    ok(pg.url.endswith('#' + yogurt) and 'mock=1' in pg.url and pg.locator('[data-act=wake]').count() == 1 and pg.locator('[data-act=snooze]').count() == 0, 'notification button "In 5 minutes": the reminder is put off, and the address is cleaned so a reload does not repeat it')
    pg.click('.toast button:has-text("Undo")'); pg.wait_for_selector('[data-act=snooze]'); ok(pg.locator('[data-act=wake]').count() == 0, 'putting off from a notification can be undone')
    pg.wait_for_selector('.toast:has-text("Undone")'); pg.click('.toast-x')
    go(pg, '#' + yogurt + '?later=tomorrow', '.toast:has-text("I will remind you again")'); ok('09:00' in pg.inner_text('.toast') and pg.locator('[data-act=wake]').count() == 1, 'notification button "Tomorrow 09:00" puts the reminder off until tomorrow morning'); pg.click('.toast-x')
    pg.click('[data-act=wake]'); pg.wait_for_selector('[data-act=snooze]'); pg.click('.toast-x')
    go(pg, '#' + yogurt + '?later=forever', '[data-act=snooze]'); ok(pg.url.endswith('#' + yogurt) and pg.locator('.toast').count() == 0, 'an unknown value in the address changes nothing')
    # guest can sign out and come back with the home ID
    go(pg, '#/more', 'text=Language'); ok(pg.inner_text('[data-testid=home-id]') == 'a1b2c3d4e5f6a7b8c9', 'the home ID is visible in More without signing out'); pg.click('[data-act=signOut]'); pg.wait_for_selector('.sheet')
    ok('a1b2c3d4e5f6a7b8c9' in pg.inner_text('.sheet') and pg.locator('.sheet button:has-text("Copy home ID")').count() == 1, 'guest sign-out shows the home ID with a Copy button')
    pg.click('.sheet button.danger-t'); pg.wait_for_selector('button:has-text("Start without an account")'); pg.wait_for_timeout(300)
    pg.fill('[name=code]', 'a1b2c3d4e5f6a7b8c9'); pg.click('#join-form button.btn'); pg.click('.tour-header button'); pg.wait_for_selector('.nav')
    go(pg, '#/items/all', '.page'); ok('Soy sauce' in pg.inner_text('#app'), 'entering the home ID after signing out opens the same items again')
    # assistant: the real flow, turned on for developers with ?ai=local. The test stands in for the
    # AI server at localhost:8787, so no key and no network are needed.
    pg = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    def fail_second_save(route):
        response = route.fetch()
        source = response.text()
        original = 'async insert(table, row) { const r = derive'
        assert original in source
        source = source.replace(original, "async insert(table, row) { if (table === 'items' && row.name === 'Second apple') throw new Error('simulated item save failure'); const r = derive")
        route.fulfill(response=response, body=source)
    pg.route('**/js/api.js', fail_second_save)
    pg.goto(URL + '&ai=local'); pg.click('text=Start without an account'); pg.click('.tour-header button'); pg.wait_for_selector('h1:has-text("My home")')
    # assistant: the real flow. The test stands in for the AI server at localhost:8787, so no key and no network are needed.
    calls = []
    def ai(route):
        r = route.request
        if r.method == 'OPTIONS': return route.fulfill(status=204, headers=CORS)
        body = r.post_data_json; calls.append({'body': body, 'headers': r.headers})
        if body['type'] == 'image' and len(body.get('images', [])) > 1:
            ans = {'reply': 'These photos show the milk you already have.', 'question': None, 'add': [], 'update': []}
        elif body['type'] == 'image':
            ans = {'reply': 'I added Seoul Milk.', 'question': 'When is it due, and when did you open it?', 'add': [{'name': 'Seoul Milk', 'quantity': 1, 'unit': 'carton', 'category': 'Dairy', 'date_type': 'expiration', 'printed_date': d(10, '%Y-%m-%d'), 'after_opening_days': 3, 'confidence': 'low'}], 'update': []}
        elif 'opened' in body['text']:
            mid = next(i['id'] for i in body['items'] if i['name'] == 'Seoul Milk')
            ans = {'reply': 'Noted the dates.', 'question': None, 'add': [], 'update': [{'id': mid, 'set': {'opened_on': d(-1, '%Y-%m-%d'), 'printed_date': d(4, '%Y-%m-%d'), 'after_opening_days': 14}}]}
        elif body['text'] == 'check the expiry date':
            mid = next(i['id'] for i in body['items'] if i['name'] == 'Seoul Milk')
            ans = {'reply': 'Updated the expiry date.', 'question': 'Which date is on the label?', 'add': [], 'update': [{'id': mid, 'set': {'printed_date': d(10, '%Y-%m-%d')}}]}
        elif body['text'] == 'add two apples':
            ans = {'reply': 'Added two apples.', 'question': None, 'add': [{'name': name, 'quantity': 1, 'date_type': 'none'} for name in ('First apple', 'Second apple')], 'update': []}
        elif body['text'].startswith('Update the existing item'):
            mid = next(i['id'] for i in body['items'] if i['name'] == 'Seoul Milk')
            ans = {'reply': 'Added and updated milk.', 'question': None, 'add': [{'name': 'Duplicate milk', 'quantity': 1}], 'update': [{'id': mid, 'set': {'quantity': 3}}]}
        elif body['text'] == 'I finished the milk':
            mid = next(i['id'] for i in body['items'] if i['name'] == 'Seoul Milk')
            ans = {'reply': 'Seoul Milk is in the archive now.', 'question': None, 'add': [], 'update': [], 'archive': [{'id': mid, 'reason': 'used'}]}
        elif body['text'] == 'I bought the tea':
            sid = next(x['id'] for x in body['shopping'] if x['name'] == 'Green tea')
            ans = {'reply': 'Ticked Green tea off the list.', 'question': None, 'add': [], 'update': [], 'bought': [sid]}
        elif body['text'] == 'take the tea off the list':
            sid = next(x['id'] for x in body['shopping'] if x['name'] == 'Green tea')
            ans = {'reply': 'Green tea is ticked off; nothing was added at home.', 'question': None, 'add': [], 'update': [], 'crossed': [sid]}
        elif body['text'] == 'put Milk 3 in the pantry':
            mid = next(i['id'] for i in body['items'] if i['name'] == 'Milk 3')
            ans = {'reply': 'Milk 3 is in Pantry now.', 'question': None, 'add': [], 'update': [{'id': mid, 'set': {'category': 'Pantry'}}]}
        elif body['text'].startswith('hello'):
            ans = {'reply': 'Hello! Nothing was changed.', 'question': None, 'add': [], 'update': []}
        elif 'fail' in body['text']:
            return route.fulfill(status=502, content_type='application/json', headers=CORS, body='{"error":"AI service answered 404: DeploymentNotFound"}')
        elif body.get('source') == 'voice' and 'hong' in body['text']:
            ans = {'reply': 'Added milk.', 'question': None, 'corrected_text': 'milk with use-by date in 3 days', 'add': [{'name': 'Milk 3', 'quantity': 1, 'date_type': 'expiration', 'printed_date': d(3, '%Y-%m-%d'), 'confidence': 'high'}], 'update': []}
        else:
            ans = {'reply': 'Added eye drops.', 'question': None, 'add': [{'name': 'Eye drops', 'quantity': 1, 'unit': '', 'category': None, 'date_type': 'none', 'confidence': 'high'}], 'update': []}
        route.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(ans))
    AI_URL = re.compile(r'^http://localhost:8787')
    pg.route(AI_URL, ai)
    go(pg, '#/edit/new', '#item-form'); entry = pg.locator('#item-form .assist-entry')
    ok(entry.count() == 1 and 'Add with Assistant' in entry.inner_text() and 'photo' in entry.inner_text() and 'say it' in entry.inner_text(), 'the new item form says that the assistant can add the item from a photo or by voice')
    go(pg, '#/home', '.assist-card'); ok('photo' in pg.inner_text('.assist-card') and 'voice' in pg.inner_text('.assist-card'), 'the Assistant card on Home names photo and voice')
    go(pg, '#/assistant', 'text=Add by photo')
    ok(pg.locator('.chat-intro >> text=Add by voice').count() == 1 and pg.locator('#assistant-form #chat-in:not([disabled])').count() == 1 and pg.locator('text=Play the photo example').count() == 0, 'assistant with ?ai=local: photo and voice buttons, typing is open, no examples')
    ok('test mode and may make mistakes' in pg.inner_text('.notice.test-mode'), 'the real assistant warns that it is in test mode')
    photo = [{'name': 'milk.png', 'mimeType': 'image/png', 'buffer': base64.b64decode(PNG)}]
    pg.click('.composer [data-act=aiPhoto]'); pg.wait_for_selector('.sheet >> text=Take a photo')
    ok(pg.locator('.sheet >> text=Choose from gallery').count() == 1, 'photo button offers the camera and the gallery separately (Chrome on Android opens only the gallery otherwise)')
    with pg.expect_file_chooser() as chooser: pg.click('.sheet >> text=Take a photo')
    ok(pg.get_attribute('#camera-in', 'capture') == 'environment' and pg.get_attribute('#photo-in', 'capture') is None, 'only the camera choice asks the phone for its camera')
    chooser.value.set_files(photo); pg.wait_for_selector('.composer .pending-photo img')
    ok(pg.locator('.sheet').count() == 0 and len(calls) == 0, 'a photo from the camera is attached the same way as one from the gallery')
    pg.click('[data-act=dropPhoto]'); pg.wait_for_selector('.composer .pending-photo', state='detached')
    pg.set_input_files('#photo-in', files=photo); pg.wait_for_selector('.composer .pending-photo img')
    ok(len(calls) == 0 and pg.locator('.bub.me').count() == 0, 'choosing a photo only attaches it; nothing is sent yet')
    pg.click('[data-act=dropPhoto]'); pg.wait_for_selector('.composer .pending-photo', state='detached'); ok(len(calls) == 0, 'an attached photo can be removed before sending')
    pg.set_input_files('#photo-in', files=photo); pg.wait_for_selector('.composer .pending-photo img')
    pg.fill('#chat-in', 'milk from the fridge'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=View Seoul Milk')
    sent = calls[-1]
    ok(sent['body']['text'] == 'milk from the fridge' and pg.locator('.composer .pending-photo').count() == 0, 'the typed text is sent together with the photo, and the preview clears')
    ok(pg.locator('.bub.me img.chat-photo').count() == 1 and pg.get_attribute('.bub.me img.chat-photo', 'src').startswith('data:image/jpeg') and 'milk from the fridge' in pg.inner_text('.bub.me'), 'the photo shows in the chat bubble with the typed text')
    ok(sent['body']['type'] == 'image' and sent['body']['image'].startswith('data:image/jpeg;base64,') and sent['body']['today'] == d(0, '%Y-%m-%d'), 'photo is made smaller in the browser and sent as an image with today\'s date')
    ok(not any(k.lower() in ('x-api-key', 'authorization') for k in sent['headers']), 'no key leaves the browser')
    # several photos in one message; the picker is opened the way a user does it, with or without a camera/gallery choice in between
    def gallery():
        with pg.expect_file_chooser() as chooser:
            pg.click('.composer [data-act=aiPhoto]')
            if pg.locator('.sheet').count(): pg.click('.sheet >> text=Choose from gallery')
        return chooser.value
    pg.wait_for_selector('.bub.typing', state='detached'); n = len(calls); picker = gallery()
    ok(picker.is_multiple(), 'the gallery lets the user pick several photos at once')
    picker.set_files(photo * 2); pg.wait_for_function("document.querySelectorAll('.composer .pending-photo img').length === 2")
    ok('2 photos attached' in pg.inner_text('.composer .pending-photo') and pg.locator('.composer [data-act=dropPhoto]').count() == 2, 'two chosen photos wait above the text box, each with its own remove button')
    gallery().set_files(photo * 3); pg.wait_for_selector('.toast:has-text("Up to 4 photos")')
    ok(pg.locator('.composer .pending-photo img').count() == 4 and len(calls) == n, 'more photos are added to the ones already waiting, up to four; the rest are refused out loud'); pg.click('.toast-x')
    pg.click('.composer [data-act=dropPhoto][data-n="1"]'); pg.wait_for_function("document.querySelectorAll('.composer .pending-photo img').length === 3")
    pg.press('#chat-in', 'Enter'); pg.wait_for_selector('.composer .pending-photo', state='detached'); pg.wait_for_selector('.bub.typing', state='detached')
    sent_many = calls[-1]['body']
    ok(len(sent_many['images']) == 3 and all(i.startswith('data:image/jpeg;base64,') for i in sent_many['images']) and sent_many['image'] == sent_many['images'][0], 'all waiting photos are sent in one message; the first is repeated in "image" for an older assistant function')
    ok(pg.locator('.bub.me').last.locator('img.chat-photo').count() == 3 and 'these photos' in pg.locator('.bub.me').last.inner_text() and pg.locator('.composer .pending-photo').count() == 0, 'the chat bubble shows every photo that was sent, and the preview clears')
    pg.wait_for_selector('.bub.typing', state='detached')
    ok('When is it due, and when did you open it?' in pg.inner_text('.bub.bot'), 'the date follow-up question is shown in chat')
    ok(pg.locator('.bub-acts button:has-text("Undo")').count() == 1, 'the assistant answer carries an Undo button straight away')
    go(pg, '#/items/all', '.chips'); ok(pg.locator('#results a.row:has-text("Seoul Milk")').count() == 1 and 'Dairy' in pg.inner_text('#results a.row:has-text("Seoul Milk")'), 'the item from the photo is saved, in a new category')
    go(pg, '#/assistant', 'text=View Seoul Milk'); pg.fill('#chat-in', f'I opened it yesterday. Use by {d(4, "%Y-%m-%d")} and within 14 days of opening.'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=Noted the dates')
    sent = calls[-1]['body']
    milk = next(i for i in sent['items'] if i['name'] == 'Seoul Milk')
    ok(not any(milk.get(field) for field in ('printed_date', 'opened_on', 'after_opening_days')) and any('When is it due, and when did you open it?' in h['text'] and 'Seoul Milk' in h['text'] for h in sent['history']), 'the uncertain dates stay out of inventory and the follow-up keeps the item context')
    pg.click('a:has-text("View Seoul Milk") >> nth=-1'); pg.wait_for_selector('text=Remove the opening date')
    ok(d(-1) in pg.inner_text('.card.pad') and d(4) in pg.inner_text('main'), 'the confirmed dates are saved on the existing item')
    go(pg, '#/assistant', 'text=Noted the dates')
    pg.fill('#chat-in', 'check the expiry date'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=Which date is on the label?')
    pg.click('a:has-text("View Seoul Milk") >> nth=-1'); pg.wait_for_selector('text=Remove the opening date')
    ok(d(4) in pg.inner_text('main') and d(10) not in pg.inner_text('main'), 'a clarification question cannot overwrite an already recorded date')
    go(pg, '#/assistant', 'text=Noted the dates'); pg.click('.bub-acts button:has-text("Undo") >> nth=-1'); pg.wait_for_selector('text=Add them back')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Seoul Milk")'); pg.wait_for_selector('[data-act=setPao]')
    ok(d(4) not in pg.inner_text('main') and d(-1) not in pg.inner_text('main'), 'Undo puts a changed item back as it was')
    milk_id = pg.url.rsplit('/', 1)[-1]
    pg.click(f'a[href="#/edit/{milk_id}"]')
    orig_qty = pg.input_value('#f-quantity')
    pg.fill('#f-quantity', '3')
    before_edit_request = len(calls)
    pg.get_by_role('button', name='Edit with Assistant').click()
    pg.wait_for_selector('#chat-in')
    handed = pg.input_value('#chat-in')
    ok(handed.startswith('Update the existing item “Seoul Milk” (now: ') and handed.endswith('). · Quantity 3') and len(calls) == before_edit_request, 'editing hands off the item with what it has now, plus the changed fields, and waits for Send')
    pg.go_back(); pg.wait_for_selector('#f-quantity'); pg.fill('#f-quantity', orig_qty)
    pg.get_by_role('button', name='Edit with Assistant').click(); pg.wait_for_selector('#chat-in')
    ok(pg.input_value('#chat-in').startswith('Update the existing item “Seoul Milk” (now: ') and pg.input_value('#chat-in').endswith('). '), 'with nothing changed, the hand-off still names the item, ready to type what to change')
    pg.go_back(); pg.wait_for_selector('#f-quantity'); pg.fill('#f-quantity', '3'); pg.get_by_role('button', name='Edit with Assistant').click(); pg.wait_for_selector('#chat-in')
    pg.press('#chat-in', 'Enter')
    pg.wait_for_selector('text=I updated this item.')
    ok(any(milk_id in h['text'] for h in calls[-1]['body']['history']), 'assistant edit request identifies the selected item')
    go(pg, '#/items/all', '.chips')
    ok('3 carton' in pg.inner_text('#results a.row:has-text("Seoul Milk")') and pg.locator('#results a.row:has-text("Duplicate milk")').count() == 0, 'assistant form edit updates only the existing item')
    go(pg, '#/assistant', 'text=Add them back')
    pg.fill('#chat-in', 'add two apples'); pg.press('#chat-in', 'Enter')
    partial = pg.locator('.bub.bot').filter(has_text='Some changes were saved')
    partial.locator('a:has-text("View First apple")').wait_for()
    go(pg, '#/items/all', '.chips')
    ok(pg.locator('#results a.row:has-text("First apple")').count() == 1 and pg.locator('#results a.row:has-text("Second apple")').count() == 0, 'a partial save shows the item that was actually saved')
    go(pg, '#/assistant', 'text=Some changes were saved')
    partial.get_by_role('button', name='Undo').click()
    pg.wait_for_function("Array.from(document.querySelectorAll('.bub.bot')).at(-1)?.textContent.startsWith('Undone.')")
    go(pg, '#/items/all', '.chips')
    ok(pg.locator('#results a.row:has-text("First apple")').count() == 0, 'Undo removes the saved portion after another save fails')
    go(pg, '#/assistant', 'text=Some changes were saved')
    # The stand-in recognizers below say their words on the first start only. The app starts listening again after each pause, and those later starts stay silent.
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.__starts = (window.__starts || 0) + 1; window.__continuous = this.continuous; if (this.n) return; this.n = 1; setTimeout(() => { this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'add eye drops' }], { isFinal: true })] }); this.onend(); }, 50); } stop() { this.onend(); } }; }""")
    n = len(calls); pg.click('.composer [data-act=aiVoice]'); pg.wait_for_function("document.querySelector('#chat-in').value === 'add eye drops' && window.__starts === 2")
    mic = pg.locator('.composer [data-act=aiVoice]')
    ok(len(calls) == n and pg.evaluate('window.__continuous') is True, 'voice: a pause does not send the message; the app keeps listening')
    ok(pg.locator('.composer .rec-bar').is_visible() and 'Recording' in pg.inner_text('.composer .rec-bar') and mic.get_attribute('aria-label') == 'Finish recording' and 'on' in mic.get_attribute('class').split(), 'voice: a recording bar and a red Finish button show that recording is on')
    mic.click(); pg.wait_for_selector('text=View Eye drops')
    ok(pg.locator('.composer .rec-bar').count() == 0 and mic.get_attribute('aria-label') == 'Add by voice', 'voice: the recording bar goes away when recording ends')
    ok(calls[-1]['body'] == {**calls[-1]['body'], 'type': 'text', 'text': 'add eye drops'} and pg.locator('.bub.me .attach:has-text("Voice")').count() == 1, 'voice: spoken words are sent as text, marked as a voice message')
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.__lang = this.lang; setTimeout(() => { this.onstart && this.onstart(); this.onerror({ error: 'no-speech' }); this.onend(); }, 50); } stop() {} }; }""")
    n = len(calls); pg.click('.composer [data-act=aiVoice]'); pg.wait_for_selector('.toast:has-text("did not catch anything")')
    ok(len(calls) == n and pg.evaluate('window.__lang') == 'en-US', 'voice: hearing nothing is said out loud (no silent failure), nothing is sent'); pg.click('.toast-x')
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { if (this.n) return; this.n = 1; setTimeout(() => { this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'add eye drops' }], { isFinal: false })] }); this.onend(); }, 50); } stop() { this.onend(); } }; }""")
    pg.click('.composer [data-act=aiVoice]'); pg.wait_for_function('n => document.querySelectorAll(".bub.me").length > n', arg=pg.locator('.bub.me').count())
    ok(calls[-1]['body']['text'] == 'add eye drops', 'voice: words heard but not yet final are still sent, by themselves, after a few seconds of silence')
    pg.wait_for_selector('.bub.typing', state='detached')
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { if (this.n) return; this.n = 1; window.__maxAlt = this.maxAlternatives; setTimeout(() => { this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'milk hong in 3 days' }, { transcript: 'milk use-by in 3 days' }], { isFinal: true })] }); this.onend(); }, 50); } stop() { this.onend(); } }; }""")
    pg.click('.composer [data-act=aiVoice]'); pg.wait_for_function("document.querySelector('#chat-in').value === 'milk hong in 3 days'"); pg.click('.composer [data-act=aiVoice]'); pg.wait_for_selector('text=View Milk 3'); sent = calls[-1]['body']
    ok(sent['source'] == 'voice' and sent['alternatives'] == ['milk use-by in 3 days'] and pg.evaluate('window.__maxAlt') == 3, 'voice: sent marked as speech, with the other recognition guesses')
    last = pg.locator('.bub.me').last
    ok(last.locator('.heard').inner_text() == 'Heard as: milk hong in 3 days' and 'milk with use-by date in 3 days' in last.inner_text(), 'voice: the bubble shows the sentence corrected by context, and what was heard underneath')
    pg.wait_for_selector('.bub.typing', state='detached')
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { this.n = (this.n || 0) + 1; const say = (...parts) => setTimeout(() => { this.onresult({ resultIndex: 0, results: parts.map((p) => Object.assign([{ transcript: p }], { isFinal: true })) }); this.onend(); }, 50); if (this.n === 1) say('add'); if (this.n === 2) say('eye', 'eye drops'); } stop() { this.onend(); } }; }""")
    n = len(calls); bubbles = pg.locator('.bub.me').count(); pg.click('.composer [data-act=aiVoice]'); pg.wait_for_function("document.querySelector('#chat-in').value === 'add eye drops'"); pg.click('.composer [data-act=aiVoice]')
    pg.wait_for_function('n => document.querySelectorAll(".bub.me").length > n', arg=bubbles)
    ok(len(calls) == n + 1 and calls[-1]['body']['text'] == 'add eye drops', 'voice: words before and after a pause are sent as one message, and results that repeat earlier words are not doubled')
    pg.wait_for_selector('.bub.typing', state='detached')
    # recording can be thrown away: nothing is sent and what was typed before comes back; the bar itself is not red
    pg.evaluate("""() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { if (this.n) return; this.n = 1; setTimeout(() => { this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'add something else' }], { isFinal: true })] }); this.onend(); }, 50); } stop() { this.onend(); } }; }""")
    pg.fill('#chat-in', 'typed before'); n = len(calls); pg.click('.composer [data-act=aiVoice]'); pg.wait_for_function("document.querySelector('#chat-in').value === 'add something else'")
    bar_colour = pg.evaluate("getComputedStyle(document.querySelector('.composer .rec-bar')).color"); dot_colour = pg.evaluate("getComputedStyle(document.querySelector('.rec-dot')).backgroundColor")
    ok(bar_colour == 'rgb(25, 31, 40)' and dot_colour == 'rgb(189, 38, 57)', 'voice: the recording bar is written in the normal text colour; only the dot is red')
    pg.click('.rec-bar [data-act=voiceCancel]'); pg.wait_for_selector('.composer .rec-bar', state='detached'); pg.wait_for_timeout(300)
    ok(len(calls) == n and pg.input_value('#chat-in') == 'typed before' and pg.locator('.bub.me:has-text("add something else")').count() == 0, 'voice: Cancel throws the recording away, sends nothing and puts back what was typed before')
    pg.fill('#chat-in', '')
    # assistant text box: grows with the text, Shift+Enter makes a new line, Enter still sends
    one = pg.evaluate("document.querySelector('#chat-in').offsetHeight")
    pg.fill('#chat-in', 'milk, bread, eggs, butter, cheese, apples, rice and a long list of other things that does not fit into one line of the box at all')
    tall = pg.evaluate("document.querySelector('#chat-in').offsetHeight")
    ok(pg.evaluate("document.querySelector('#chat-in').tagName") == 'TEXTAREA' and tall > one + 15, 'assistant: the text box grows when the text needs more than one line')
    pg.fill('#chat-in', 'x' * 1500); ok(pg.evaluate("document.querySelector('#chat-in').offsetHeight") <= 132, 'assistant: the text box stops growing at about five lines and scrolls inside')
    pg.fill('#chat-in', 'line one'); pg.press('#chat-in', 'Shift+Enter'); pg.keyboard.type('line two')
    ok(pg.input_value('#chat-in') == 'line one\nline two' and pg.locator('.bub.me:has-text("line one")').count() == 0, 'assistant: Shift+Enter starts a new line without sending')
    pg.fill('#chat-in', ''); ok(pg.evaluate("document.querySelector('#chat-in').offsetHeight") == one, 'assistant: the emptied text box is one line again')
    # with a keyboard the cursor returns to the text box after an answer; on a phone it does not, so the keyboard stays away from the answer
    pg.fill('#chat-in', 'hello desk'); pg.press('#chat-in', 'Enter'); pg.wait_for_function("[...document.querySelectorAll('.bub.me')].some((b) => b.innerText.includes('hello desk')) && !document.querySelector('.bub.typing')"); pg.wait_for_timeout(300)
    ok(pg.evaluate("document.activeElement.id") == 'chat-in', 'assistant: on a computer the cursor is back in the text box after the answer')
    phone = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB', has_touch=True, is_mobile=True)
    phone.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    phone.route(AI_URL, ai)
    phone.goto(URL + '&ai=local'); phone.click('text=Start without an account'); phone.click('.tour-header button'); phone.wait_for_selector('h1:has-text("My home")')
    go(phone, '#/assistant', '#chat-in'); phone.tap('#chat-in'); phone.fill('#chat-in', 'hello phone'); phone.press('#chat-in', 'Enter')
    phone.wait_for_function("[...document.querySelectorAll('.bub.me')].some((b) => b.innerText.includes('hello phone')) && !document.querySelector('.bub.typing') && document.querySelectorAll('.bub.bot').length > 0"); phone.wait_for_timeout(300)
    ok(phone.evaluate("matchMedia('(pointer: coarse)').matches") and phone.evaluate("document.activeElement.id") != 'chat-in', 'assistant: on a phone the text box is not focused after sending or after the answer, so the keyboard does not cover the answer')
    phone.close()
    # coming back to a chat that is longer than the screen shows its end, not its top
    go(pg, '#/home', '.assist-card'); go(pg, '#/assistant', '#chat-in')
    last = pg.evaluate("() => { const r = [...document.querySelectorAll('.bub')].at(-1).getBoundingClientRect(), c = document.querySelector('#assistant-form').getBoundingClientRect(); return { n: document.querySelectorAll('.bub').length, top: r.top, bottom: r.bottom, composer: c.top, y: scrollY }; }")
    ok(last['n'] > 8 and last['y'] > 200 and last['top'] >= 0 and last['bottom'] <= last['composer'] + 1, 'assistant: opening a long chat shows the latest message above the text box, not the top of the chat')
    pg.evaluate("() => { delete window.webkitSpeechRecognition; delete window.SpeechRecognition; }")
    pg.click('.composer [data-act=aiVoice]'); pg.wait_for_selector('.toast:has-text("does not support voice input")'); ok(True, 'a browser without speech recognition says so'); pg.click('.toast-x')
    # the assistant finishes things: archive instead of delete, tick a purchase, move to a category; each with Undo
    undone = "n => Array.from(document.querySelectorAll('.bub.bot')).filter((b) => b.textContent.startsWith('Undone.')).length > n"
    def undo_last(text):
        n = pg.locator('.bub.bot').filter(has_text=re.compile('^Undone')).count()
        pg.locator('.bub.bot').filter(has_text=text).get_by_role('button', name='Undo').click(); pg.wait_for_function(undone, arg=n)
    go(pg, '#/assistant', '#chat-in'); pg.wait_for_selector('.bub.typing', state='detached'); pg.fill('#chat-in', 'I finished the milk'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=Seoul Milk is in the archive now.')
    ok(pg.locator('.bub.bot').filter(has_text='in the archive now').locator('a[href="#/archive"]').count() == 1, 'assistant: after moving an item to the archive the answer links to the archive')
    go(pg, '#/items/all', '.chips'); gone = pg.locator('#results a.row:has-text("Seoul Milk")').count() == 0
    go(pg, '#/archive', 'text=Put back'); ok(gone and 'used up' in pg.inner_text('.row:has-text("Seoul Milk")'), 'assistant: "I finished the milk" moves the milk to the archive as used up, it is not deleted')
    go(pg, '#/assistant', 'text=Seoul Milk is in the archive now.'); undo_last('in the archive now')
    go(pg, '#/items/all', '.chips'); ok(pg.locator('#results a.row:has-text("Seoul Milk")').count() == 1, 'assistant: Undo puts the archived item back')
    go(pg, '#/shopping', '#shop-form'); pg.fill('#shop-form input', 'Green tea'); pg.click('#shop-form button'); pg.wait_for_selector('.shop-row:has-text("Green tea")')
    go(pg, '#/assistant', '#chat-in'); pg.fill('#chat-in', 'I bought the tea'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=Ticked Green tea off the list.')
    ok(calls[-1]['body']['shopping'] == [{**calls[-1]['body']['shopping'][0], 'name': 'Green tea', 'quantity': 1}] and 'id' in calls[-1]['body']['shopping'][0], 'assistant: the shopping list is sent with ids, so an entry can be named')
    go(pg, '#/shopping', '#shop-form'); ticked = pg.locator('.shop-row:has-text("Green tea") input[type=checkbox]').is_checked()
    go(pg, '#/items/all', '.chips'); ok(ticked and pg.locator('#results a.row:has-text("Green tea")').count() == 1, 'assistant: "I bought the tea" ticks the entry and puts the tea into stock')
    go(pg, '#/assistant', 'text=Ticked Green tea off the list.'); undo_last('Ticked Green tea')
    go(pg, '#/shopping', '#shop-form'); unticked = not pg.locator('.shop-row:has-text("Green tea") input[type=checkbox]').is_checked()
    go(pg, '#/items/all', '.chips'); ok(unticked and pg.locator('#results a.row:has-text("Green tea")').count() == 0, 'assistant: Undo unticks the entry and takes the tea out of stock again')
    go(pg, '#/assistant', '#chat-in'); pg.fill('#chat-in', 'take the tea off the list'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=nothing was added at home')
    go(pg, '#/shopping', '#shop-form'); crossed = pg.locator('.shop-row:has-text("Green tea") input[type=checkbox]').is_checked()
    go(pg, '#/items/all', '.chips'); ok(crossed and pg.locator('#results a.row:has-text("Green tea")').count() == 0, 'assistant: "take the tea off the list" ticks the entry off without deleting it and without putting tea into stock')
    go(pg, '#/assistant', 'text=nothing was added at home'); undo_last('nothing was added at home')
    go(pg, '#/shopping', '#shop-form'); ok(not pg.locator('.shop-row:has-text("Green tea") input[type=checkbox]').is_checked(), 'assistant: Undo puts the entry back on the open list')
    go(pg, '#/shopping', '#shop-form'); pg.click('.shop-row:has-text("Green tea") [data-act=delShop]'); pg.wait_for_selector('.shop-row:has-text("Green tea")', state='detached'); pg.click('.toast-x')
    go(pg, '#/assistant', '#chat-in'); pg.fill('#chat-in', 'put Milk 3 in the pantry'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=Milk 3 is in Pantry now.')
    go(pg, '#/items/all', '.chips'); ok('Pantry' in pg.inner_text('#results a.row:has-text("Milk 3")'), 'assistant: an item can be moved to a category by name, and a new category is made when needed')
    go(pg, '#/assistant', 'text=Milk 3 is in Pantry now.'); undo_last('Milk 3 is in Pantry')
    go(pg, '#/items/all', '.chips'); ok('Pantry' not in pg.inner_text('#results a.row:has-text("Milk 3")'), 'assistant: Undo moves the item back')
    go(pg, '#/assistant', '#chat-in')
    pg.fill('#chat-in', 'please fail'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=could not answer')
    ok('DeploymentNotFound' in pg.inner_text('#app') and pg.locator('.bub.bot:has-text("could not answer") [data-act=chatUndo]').count() == 0 and pg.locator('.bub.bot:has-text("could not answer") [data-act=chatRetry]').count() == 1, 'an AI error is shown in the chat, with "Send again" and nothing to undo')
    pg.unroute(AI_URL); pg.route(AI_URL, lambda route: route.fulfill(status=502, content_type='application/json', headers=CORS, body='{"error":"AI service answered 429: Credit rate limit exceeded"}'))
    pg.fill('#chat-in', 'hello'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=reached its usage limit'); ok(True, 'AI service usage limit: the chat says so in plain words')
    def refuse(reason): return lambda route: route.fulfill(status=502, content_type='application/json', headers=CORS, body=json.dumps({'error': reason}))
    for reason in ('provider_key', 'provider', 'unavailable', 'AI service answered 403: RBAC: access denied'):
        before = pg.locator('.bub.bot:has-text("not available right now")').count()
        pg.unroute(AI_URL); pg.route(AI_URL, refuse(reason))
        pg.fill('#chat-in', 'hello'); pg.press('#chat-in', 'Enter'); pg.wait_for_function("n => [...document.querySelectorAll('.bub.bot')].filter(b => b.textContent.includes('not available right now')).length > n", arg=before)
    text = pg.inner_text('#app'); ok('provider' not in text and 'RBAC' not in text and pg.locator('.bub.bot:has-text("not available right now") [data-act=chatRetry]').count() >= 1, 'AI service closed or key refused: plain words, no error code, "Send again" stays')
    pg.unroute(AI_URL); pg.route(AI_URL, lambda route: route.abort())
    pg.fill('#chat-in', 'hello'); pg.press('#chat-in', 'Enter'); pg.wait_for_selector('text=is not running'); ok(True, 'local assistant server not started: the chat says how to fix it')
    pg.unroute(AI_URL)
    errs[:] = [e for e in errs if not re.search(r'502 \(Bad Gateway\)|DeploymentNotFound|Credit rate limit|Error: (provider_key|provider|unavailable)\n|RBAC: access denied|net::ERR_FAILED|assistant unreachable|simulated item save failure', e)]  # caused on purpose above
    go(pg, '#/items/all', '.chips'); ok(pg.locator('#results a.row:has-text("Eye drops")').count() == 3 and pg.locator('#results a.row:has-text("Seoul Milk")').count() == 1, 'items from the assistant are in the list')
    # small things found in the test on the live site (2026-12-11), on a fresh home so nothing else is due
    pg = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(URL); pg.click('text=Start without an account'); pg.click('.tour-header button'); pg.wait_for_selector('h1:has-text("My home")')
    go(pg, '#/edit/new', '#item-form'); pg.fill('[name=name]', 'Cream cheese'); pg.fill('[name=printed_date]', d(-800))
    note = pg.locator('.field:has([name=printed_date]) .msg')
    ok('passed 800 days ago' in note.inner_text() and 'warn' in note.get_attribute('class') and pg.get_attribute('[name=printed_date]', 'aria-invalid') == 'false', 'a package date in the past is pointed out while typing, without being an error')
    pg.fill('[name=printed_date]', d(2)); ok(note.inner_text() == '' and 'warn' not in note.get_attribute('class'), 'the note goes away when the date is ahead')
    pg.click('[data-act=toggleMore]'); pg.fill('[name=after_opening_days]', '7'); pg.click('button[type=submit]'); pg.wait_for_selector('#item-form', state='detached')
    go(pg, '#/items/all', '.chips'); pg.click('a.row:has-text("Cream cheese")'); pg.wait_for_selector('[data-act=openToday]')
    ok(d(2) in pg.inner_text('.card.pad >> nth=0') and d(7) not in pg.inner_text('.card.pad >> nth=0'), 'before opening, the hint already gives the printed date when it comes before opening + 7 days')
    pg.click('[data-act=openToday]'); pg.wait_for_selector('.toast:has-text("Marked as opened")')
    ok(d(2) in pg.inner_text('.toast') and d(7) not in pg.inner_text('.toast'), 'the message after "Opened today" names the real deadline: the printed date, not opening + 7 days'); pg.click('.toast-x')
    go(pg, '#/items/all', '.chips'); ok('opened today' in pg.inner_text('a.row:has-text("Cream cheese")') and '0 days ago' not in pg.inner_text('#results'), 'an item opened today says "opened today", not "0 days ago"')
    go(pg, '#/home', '.assist-card'); ok('Cream cheese' in pg.inner_text('#app') and 'Nothing' not in pg.inner_text('section:has(h2:has-text("Needs attention"))'), 'Home lists the item that is due')
    go(pg, '#/alerts', '[data-act=snooze]'); pg.click('[data-act=snooze]'); pg.click('text=Tomorrow at 09:00'); pg.wait_for_selector('text=Coming back later')
    go(pg, '#/home', '.assist-card'); attention = pg.locator('section:has(h2:has-text("Needs attention"))')
    ok('1 reminder put off until later' in attention.inner_text() and 'Nothing is due' not in attention.inner_text() and attention.locator('a[href="#/alerts"]').count() == 1, 'Home does not say "nothing is due" while a due item is only put off; it links to Reminders')
    # ---- the app's name and the notice about updates ----
    import pathlib
    root = pathlib.Path(__file__).resolve().parent.parent / 'app'
    info = json.loads((root / 'version.json').read_text(encoding='utf-8'))
    running = re.search(r"APP_VERSION = '([^']+)'", (root / 'js' / 'version.js').read_text(encoding='utf-8')).group(1)
    names = [json.loads((root / f).read_text(encoding='utf-8')) for f in ('manifest.webmanifest', 'manifest.ko.webmanifest')]
    ok(info['version'] == running and info['log'][0]['version'] == running and all(info['log'][0].get(k) for k in ('en', 'ko', 'ru')), 'version.json and js/version.js name the same version, with notes in three languages')
    ok('./js/version.js' in (root / 'sw.js').read_text(encoding='utf-8') and './manifest.ko.webmanifest' in (root / 'sw.js').read_text(encoding='utf-8'), 'the service worker keeps the version file and the Korean manifest')
    ok([n['name'] for n in names] == ['My home', '집기록'] and [n['short_name'] for n in names] == ['My home', '집기록'] and names[0]['icons'] == names[1]['icons'], 'installed name: My home, and 집기록 in the Korean manifest')
    ok(pg.get_attribute('link[rel=manifest]', 'href') == './manifest.webmanifest' and pg.title() == 'My home', 'a phone that is not set to Korean installs the app as My home')
    kr = b.new_page(viewport={'width': 390, 'height': 844}, locale='ko-KR'); kr.goto(URL); kr.wait_for_selector('button[data-act=guest]')
    ok(kr.get_attribute('link[rel=manifest]', 'href') == './manifest.ko.webmanifest', 'a phone set to Korean installs the app as 집기록'); kr.close()
    go(pg, '#/home', '.assist-card')
    ok(pg.locator('#notice').count() == 0 and pg.evaluate("localStorage.getItem('ht-version')") == running, 'a new user sees no update notice; the version is remembered silently')
    go(pg, '#/more', '.settings-footer'); ok(f'Version {running}' in pg.inner_text('.settings-footer'), 'Settings show the running version'); go(pg, '#/home', '.assist-card')
    # someone who used the app before this release: told once what is new
    pg.evaluate("localStorage.setItem('ht-version', '1.0.0')"); pg.reload(); pg.wait_for_selector('#notice')
    ok(f'updated to version {running}' in pg.inner_text('#notice h2') and pg.locator('#notice .notice-list li').count() == min(8, sum(len(e['en']) for e in info['log'])) and pg.locator('#notice [data-notice=no]').count() == 0, 'after an update the app says once what is new, in the user language')
    pg.click('#notice [data-notice=yes]'); pg.wait_for_selector('#notice', state='detached'); pg.reload(); pg.wait_for_selector('h1:has-text("My home")'); pg.wait_for_timeout(500)
    ok(pg.locator('#notice').count() == 0, 'the "what is new" notice is not repeated')
    # an app left open while a new release came out: offered once, with Later
    newer = {'version': '9.9.9', 'date': '2027-01-01', 'log': [{'version': '9.9.9', 'en': ['Something new'], 'ko': ['새 기능'], 'ru': ['Новое']}] + info['log']}
    pg.route('**/version.json', lambda route: route.fulfill(status=200, content_type='application/json', body=json.dumps(newer)))
    pg.reload(); pg.wait_for_selector('#notice')
    ok('Version 9.9.9 is ready' in pg.inner_text('#notice h2') and pg.locator('#notice .notice-list li').all_inner_texts() == ['Something new'] and pg.inner_text('#notice [data-notice=yes]') == 'Update now', 'a newer release on the server is offered with its notes')
    pg.click('#notice [data-notice=no]'); pg.wait_for_selector('#notice', state='detached'); pg.reload(); pg.wait_for_selector('h1:has-text("My home")'); pg.wait_for_timeout(500)
    ok(pg.locator('#notice').count() == 0, 'after "Later" the offer is not repeated in the same sitting')
    pg.evaluate("sessionStorage.removeItem('ht-update-asked')"); pg.reload(); pg.wait_for_selector('#notice')
    with pg.expect_navigation(): pg.click('#notice [data-notice=yes]')
    pg.wait_for_selector('h1:has-text("My home")'); pg.wait_for_timeout(500)
    ok(pg.locator('#notice').count() == 0, '"Update now" reloads the app, and a reload that brings nothing new does not ask again')
    # usage statistics: counts only, never what the user wrote; can be turned off
    pg.unroute('**/version.json')
    def events():
        pg.evaluate("window.__htFlush()"); return pg.evaluate("window.__htEvents || []")
    pg.reload(); pg.wait_for_selector('button[data-act=guest]'); pg.click('button[data-act=guest]'); pg.wait_for_selector('.assist-card, .onboarding'); pg.wait_for_timeout(300)
    if pg.locator('.tour-header button').count(): pg.click('.tour-header button')
    opened = [e for e in events() if e['kind'] == 'app_open']
    ok(len(opened) == 1 and opened[0]['app_version'] == running and opened[0]['lang'] == 'en' and opened[0]['shell'] == 'tab' and opened[0]['browser'].startswith('Chrome'), 'statistics: opening the app is counted once, with version, language and browser')
    add(pg, 'Zzsecret yoghurt', d(30)); pg.click('.toast [data-act=undo]'); pg.wait_for_selector('.toast:has-text("Undone")')
    got = events(); kinds = [e['kind'] for e in got]
    ok('item_added' in kinds and any(e['kind'] == 'undo' and e['detail'].get('after') == 'saveItem' for e in got), 'statistics: adding by the form and undoing it are counted')
    ok('Zzsecret' not in json.dumps(got) and 'yoghurt' not in json.dumps(got), 'statistics: the item name is nowhere in what is sent')
    pg.evaluate("window.dispatchEvent(new ErrorEvent('error', { message: 'boom \"private words\" here' }))"); pg.wait_for_timeout(200)
    err = [e for e in events() if e['kind'] == 'error']
    ok(len(err) == 1 and 'boom' in err[0]['detail']['message'] and 'private' not in err[0]['detail']['message'], 'statistics: an unexpected error is counted, with quoted text cut out')
    go(pg, '#/more', '[data-act=toggleStats]'); pg.click('[data-act=toggleStats]')
    ok(pg.get_attribute('[data-act=toggleStats]', 'aria-checked') == 'false', 'statistics: Settings have a switch to turn them off')
    before = len(events()); add(pg, 'Another thing', d(40)); pg.click('.toast [data-act=undo]'); pg.wait_for_selector('.toast:has-text("Undone")')
    ok(len(events()) == before and events()[-1]['kind'] == 'stats_off', 'statistics: after turning off, only the turning off itself is counted')
    go(pg, '#/more', '[data-act=toggleStats]'); pg.click('[data-act=toggleStats]'); ok(pg.get_attribute('[data-act=toggleStats]', 'aria-checked') == 'true', 'statistics: the switch turns them on again')
    # the assistant asks about one of three items: only that item's dates wait for the answer
    hold = {'reply': 'Added three.', 'question': 'What is the expiry date of the cleansing oil?', 'add': [
      {'name': 'Face tonic', 'category': 'Bathroom', 'quantity': 1, 'date_type': 'expiration', 'printed_date': '2031-02-28', 'after_opening_days': 180},
      {'name': 'Azelaic serum', 'category': 'Bathroom', 'quantity': 1, 'date_type': 'expiration', 'printed_date': '2031-05-26'},
      {'name': 'Pure Cleansing Oil', 'category': 'Bathroom', 'quantity': 1, 'date_type': 'expiration', 'printed_date': '2031-01-01'}]}
    hp = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-US')
    hp.route(re.compile(r'^http://localhost:8787'), lambda route: route.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(hold)) if route.request.method == 'POST' else route.fulfill(status=204, headers=CORS))
    hp.goto(URL + '&ai=local'); hp.click('button[data-act=guest]'); hp.wait_for_selector('.assist-card, .onboarding')
    if hp.locator('.tour-header button').count(): hp.click('.tour-header button')
    go(hp, '#/assistant', '#chat-in'); hp.fill('#chat-in', 'three things'); hp.press('#chat-in', 'Enter'); hp.wait_for_selector('text=cleansing oil?')
    said = hp.inner_text('#app')
    ok('Saved with dates: Face tonic, Azelaic serum.' in said and 'before saving dates for Pure Cleansing Oil.' in said, 'assistant: says which items were saved with dates and which one waits for the answer')
    go(hp, '#/items/all', '.chips'); rows = hp.locator('#results a.row').all_inner_texts()
    ok(any('Face tonic' in r and 'days left' in r for r in rows) and any('Azelaic serum' in r and 'days left' in r for r in rows) and any('Pure Cleansing Oil' in r and 'No date' in r for r in rows), 'assistant: items the question is not about keep their dates; the one it is about is saved without')
    # the held date is not lost: it goes with the next message, and the answer can save it
    oil_id = hp.get_attribute('#results a.row:has-text("Pure Cleansing Oil")', 'href').split('/')[-1]
    sent = []
    def answer_oil(route):
        if route.request.method != 'POST': return route.fulfill(status=204, headers=CORS)
        sent.append(json.loads(route.request.post_data or '{}'))
        body = {'reply': 'Saved the date.', 'question': None, 'add': [], 'update': [{'id': oil_id, 'set': {'printed_date': '2031-01-01', 'date_type': 'expiration'}}]}
        route.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(body))
    hp.unroute(re.compile(r'^http://localhost:8787')); hp.route(re.compile(r'^http://localhost:8787'), answer_oil)
    go(hp, '#/assistant', '#chat-in'); hp.fill('#chat-in', 'it is the cleansing oil'); hp.press('#chat-in', 'Enter'); hp.wait_for_selector('text=Saved the date.')
    ok(any('printed_date=2031-01-01' in h['text'] and oil_id in h['text'] for h in sent[-1].get('history', [])), 'assistant: dates held back during a question go with the next message')
    go(hp, '#/items/all', '.chips')
    ok('days left' in hp.inner_text('#results a.row:has-text("Pure Cleansing Oil")'), 'assistant: after the answer the held date is saved')
    # a date with month and year only, and "after opening" in months
    go(hp, '#/edit/new', '#item-form'); hp.fill('[name=name]', 'Hand warmer'); hp.fill('[name=printed_date]', '012031'); hp.click('[name=name]')
    ok(hp.input_value('[name=printed_date]') == '01/2031' and 'last day of that month' in hp.inner_text('#item-form'), 'a date with month and year only is accepted and shown as such')
    hp.click('[data-act=toggleMore]'); hp.fill('[name=after_opening_days]', '2'); hp.select_option('[name=after_opening_days_unit]', 'months')
    ok('Saved as 61 days' in hp.inner_text('#item-form'), 'after opening can be typed in months and says how many days are saved')
    hp.click('button[type=submit]'); hp.wait_for_selector('.toast:has-text("Hand warmer")'); hp.wait_for_selector('#item-form', state='detached')
    go(hp, '#/items/all', '.chips'); hp.click('a.row:has-text("Hand warmer")'); hp.wait_for_selector('[data-act=openToday], [data-act=setPao]')
    ok('01/31/2031' in hp.inner_text('main') and '61' in hp.inner_text('main'), 'month and year are saved as the last day of the month; months become days')
    # overdue is counted apart from due soon, and a reminder whose time has passed says so
    add(hp, 'Old drops', d(-3, '%m/%d/%Y'))
    go(hp, '#/home', '.tile'); tile = hp.inner_text('.tile:has-text("All items")')
    ok('1 overdue' in tile, 'category tiles count overdue items apart from due soon')
    go(hp, '#/items/all', '.chips'); hp.click('a.row:has-text("Old drops")'); hp.wait_for_selector('a[href^="#/reminders/"]')
    hp.click('a[href^="#/reminders/"]'); hp.wait_for_selector('.hint')
    page = hp.inner_text('main')
    ok('before the item was added' in page and 'Next reminder:' in page and 'First reminder' not in page, 'reminder settings show the next real reminder, and why a past one will not come')
    # used up → the "buy again?" question offers the way back itself
    go(hp, '#/items/all', '.chips'); n_before = hp.locator('#results a.row').count()
    hp.click('a.row:has-text("Face tonic")'); hp.click('text=Used up'); hp.get_by_role('button', name='Undo: put it back').click(); hp.wait_for_selector('text=Undone')
    go(hp, '#/items/all', '.chips'); ok(hp.locator('#results a.row').count() == n_before and hp.locator('a.row:has-text("Face tonic")').count() == 1, 'used up: the "buy again?" question has "Undo: put it back", and the item returns')
    # the connection drops: one repeat by itself, then "Send again" on the error message
    tries = []
    def dropped(route):
        if route.request.method != 'POST': return route.fulfill(status=204, headers=CORS)
        tries.append(1); route.abort()
    hp.unroute(re.compile(r'^http://localhost:8787')); hp.route(re.compile(r'^http://localhost:8787'), dropped)
    go(hp, '#/assistant', '#chat-in'); hp.fill('#chat-in', 'add rice please'); hp.press('#chat-in', 'Enter'); hp.wait_for_selector('button[data-act=chatRetry]')
    ok(len(tries) == 2, 'assistant: a request that did not get through is repeated once by itself')
    ok(hp.locator('.bub.me:has-text("add rice please")').count() == 1 and hp.locator('button[data-act=chatRetry]').inner_text() == 'Send again', 'assistant: the error message has "Send again"')
    rice = {'reply': 'Added rice.', 'question': None, 'add': [{'name': 'Rice', 'quantity': 1, 'unit': '', 'category': None, 'date_type': 'none', 'confidence': 'high'}], 'update': []}
    hp.unroute(re.compile(r'^http://localhost:8787')); hp.route(re.compile(r'^http://localhost:8787'), lambda route: route.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(rice)) if route.request.method == 'POST' else route.fulfill(status=204, headers=CORS))
    hp.click('button[data-act=chatRetry]'); hp.wait_for_selector('text=Added rice.')
    ok(hp.locator('.bub.me:has-text("add rice please")').count() == 1 and hp.locator('button[data-act=chatRetry]').count() == 0, 'assistant: "Send again" sends the same message once more and the error leaves the chat')
    go(hp, '#/items/all', '.chips'); ok(hp.locator('a.row:has-text("Rice")').count() == 1, 'assistant: the item from the repeated message is saved once')
    go(hp, '#/more', '.settings-group'); heads = hp.locator('.settings-group h2').all_inner_texts()
    ok(heads == ['Reminders', 'Account', 'Home and family', 'Lists', 'App preferences', 'Help with problems'] and hp.locator('.settings-group').nth(5).locator('[data-act=pushTest], [data-act=pushLog], [data-act=toggleStats]').count() == 3, 'Settings: everyday settings first, tools for finding faults in their own last group')
    hp.close()
    # an unanswered message with a photo is still there, with "Send again", after the app is closed and opened again
    up = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    up.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    up.add_init_script("let n = 0; crypto.randomUUID = () => '00000000-0000-4000-8000-' + String(++n).padStart(12, '0');")  # the mock starts over on reload: the same ids make it the same home
    AI = re.compile(r'^http://localhost:8787'); asked = []
    up.route(AI, lambda route: route.fulfill(status=502, content_type='application/json', headers=CORS, body='{"error":"provider_key"}'))
    def enter():
        up.goto(URL + '&ai=local'); up.click('button[data-act=guest]'); up.wait_for_selector('.assist-card, .onboarding')
        if up.locator('.tour-header button').count(): up.click('.tour-header button')
        go(up, '#/assistant', '#chat-in')
    enter(); up.set_input_files('#photo-in', files=photo); up.wait_for_selector('.composer .pending-photo img')
    up.fill('#chat-in', 'add this pineapple', timeout=5000); up.press('#chat-in', 'Enter'); up.wait_for_selector('button[data-act=chatRetry]'); up.wait_for_timeout(300)
    up.goto('about:blank'); enter(); up.wait_for_selector('button[data-act=chatRetry]')
    ok(up.locator('.bub.me:has-text("add this pineapple") img.chat-photo').count() == 1 and up.locator('.bub.bot:has-text("not available right now")').count() == 1, 'assistant: after reopening, the unanswered message keeps its photo, the error and "Send again"')
    pine = {'reply': 'Added pineapple.', 'question': None, 'add': [{'name': 'Pineapple', 'quantity': 1, 'unit': '', 'category': None, 'date_type': 'none', 'confidence': 'high'}], 'update': []}
    def answer(route):
        if route.request.method != 'POST': return route.fulfill(status=204, headers=CORS)
        asked.append(route.request.post_data_json); route.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(pine))
    up.unroute(AI); up.route(AI, answer); up.click('button[data-act=chatRetry]'); up.wait_for_selector('text=Added pineapple.')
    LEFT = "() => new Promise((r) => { const q = indexedDB.open('ht-unsent', 1); q.onsuccess = () => { const c = q.result.transaction('messages').objectStore('messages').count(); c.onsuccess = () => { q.result.close(); r(c.result); }; }; })"
    ok(len(asked) == 1 and len(asked[0]['images']) == 1 and up.evaluate(LEFT) == 0, 'assistant: "Send again" after reopening sends the photo once, and nothing is left stored')
    up.unroute(AI); up.route(AI, lambda route: route.fulfill(status=502, content_type='application/json', headers=CORS, body='{"error":"provider_key"}'))
    up.fill('#chat-in', 'one more'); up.press('#chat-in', 'Enter'); up.wait_for_selector('button[data-act=chatRetry]'); up.wait_for_timeout(300); kept_one = up.evaluate(LEFT)
    up.click('[data-act=clearChat]'); up.wait_for_timeout(300); ok(kept_one == 1 and up.evaluate(LEFT) == 0, 'assistant: "Clear chat" removes the stored unanswered message')
    up.close()
    # Google sign-in. The mock finishes at once; the real redirect to Google needs a human (see docs/tests).
    gp = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    gp.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    gp.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    gp.goto(URL); gp.click('button[data-act=google]'); gp.wait_for_selector('.tour-header'); ok(True, 'a first Google sign-in shows the tour, like a new guest')
    gp.click('.tour-header button'); gp.wait_for_selector('h1:has-text("My home")')
    go(gp, '#/more', 'text=Google account'); settings = gp.inner_text('main')
    ok('signed in' in settings and 'google-user@example.test' in settings and 'Keep this home with Google' not in settings, 'Settings show the Google account and no longer offer to connect one')
    gp.click('button[data-act=signOut]'); gp.click('.sheet button:has-text("Sign out")'); gp.wait_for_selector('button[data-act=google]')
    ok(gp.locator('text=Copy home ID').count() == 0, 'signing out of a Google account does not warn about losing a guest home')
    gp.close()
    gq = b.new_page(viewport={'width': 390, 'height': 844}, locale='en-GB')
    gq.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    gq.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    gq.goto(URL); gq.click('text=Start without an account'); gq.click('.tour-header button'); gq.wait_for_selector('h1:has-text("My home")')
    add(gq, 'Guest oat milk')
    go(gq, '#/more', 'text=Keep this home with Google'); ok('guest mode' in gq.inner_text('main'), 'a guest sees the offer to keep the home with Google')
    gq.click('button[data-act=linkGoogle]'); gq.wait_for_selector('text=Keep this home with your Google account?'); gq.click('.sheet button:has-text("Continue with Google")')
    gq.wait_for_selector('text=This home is now kept with your Google account.')
    after = gq.inner_text('main'); ok('signed in' in after and 'guest mode' not in after and 'google-user@example.test' in after, 'after connecting, the same person is signed in with Google')
    go(gq, '#/items', 'text=Guest oat milk'); ok(gq.locator('text=Guest oat milk').count() >= 1, 'the guest\'s items are still there after connecting Google')
    gq.close()
    b.close()
print('console errors:', errs)
sys.exit(1 if fails or errs else 0)
