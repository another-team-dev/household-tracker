"""Run the pilot regressions against a local app served with scripts/serve-local.py."""
from datetime import date, timedelta
from os import environ
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


URL = environ.get("HT_URL", "http://127.0.0.1:8000/")
SCREENSHOTS = environ.get("HT_SCREENSHOTS")


def go(page, path, selector):
    page.evaluate("(path) => { location.hash = path; }", f"#/{path}")
    page.locator(selector).wait_for()


def start(page, params="mock"):
    page.goto(f"{URL}?{params}")
    page.get_by_role("button", name="Start without an account").click()
    skip_onboarding(page)


def skip_onboarding(page):
    page.locator(".tour-header button").click()
    expect(page.locator(".stock-summary")).to_be_visible()


def onboarding(page):
    def keep_guest_session(route):
        response = route.fetch()
        source = response.text().replace(
            "let user = null, household = null, settings = null;",
            "let user = JSON.parse(localStorage.getItem('fixture-guest') || 'null'), household = null, settings = null;",
        ).replace(
            "user = { id: uid(), is_anonymous: true }; return user;",
            "user = { id: uid(), is_anonymous: true }; localStorage.setItem('fixture-guest', JSON.stringify(user)); return user;",
        )
        route.fulfill(response=response, body=source)

    page.route("**/js/api.js", keep_guest_session)
    page.goto(f"{URL}?mock")
    page.get_by_role("button", name="Start without an account").click()
    heading = page.locator("#tour-heading")
    next_step = page.get_by_role("button", name="Next", exact=True)
    expect(heading).to_have_text("See what’s at home")
    expect(page.get_by_role("button", name="Skip")).to_be_visible()
    expect(page.locator(".tour-stock")).to_contain_text("View all items")
    expect(page.locator(".tour-stock-add")).to_have_text("Add item by hand")
    expect(page.locator(".tour-section")).to_have_text("Needs attention")
    capture(page, "onboarding-home")
    next_step.click()
    expect(heading).to_have_text("Chat with AI to add items")
    expect(heading).to_be_focused()
    expect(page.locator(".tour-copy")).to_contain_text("Open “Assistant” on Home or in the bar below")
    expect(page.locator(".tour-preview")).to_contain_text("I added 2 cartons of milk.")
    # The picture is a small copy of the real screen: the real composer and the real bottom bar, with real labels.
    expect(page.locator(".tour-composer .tour-round")).to_have_count(3)
    expect(page.locator(".tour-nav span")).to_have_text(["Home", "Assistant", "Reminders"])
    expect(page.locator(".tour-nav .on")).to_have_text("Assistant")
    capture(page, "onboarding-add")
    page.reload()
    expect(heading).to_have_text("Chat with AI to add items")
    page.get_by_role("button", name="Previous", exact=True).click()
    expect(heading).to_have_text("See what’s at home")
    next_step.click()
    next_step.click()
    expect(heading).to_have_text("Keep a shopping list")
    capture(page, "onboarding-shopping")
    next_step.click()
    expect(heading).to_have_text("Get reminders before items expire")
    expect(page.get_by_role("button", name="Skip")).to_be_visible()
    capture(page, "onboarding-reminders")
    page.get_by_role("button", name="Get started").click()
    expect(page.locator(".stock-summary")).to_be_visible()
    page.reload()
    expect(page.locator(".stock-summary")).to_be_visible()
    expect(heading).to_have_count(0)

    # Existing sessions without a marker take the usual home route.
    page.evaluate("localStorage.setItem('fixture-guest', JSON.stringify({ id: crypto.randomUUID(), is_anonymous: true }))")
    page.reload()
    expect(page.locator(".stock-summary")).to_be_visible()
    expect(heading).to_have_count(0)

    page.evaluate("localStorage.removeItem('fixture-guest')")
    start(page)
    page.reload()
    expect(page.locator(".stock-summary")).to_be_visible()
    expect(heading).to_have_count(0)
    print("PASS onboarding steps, skip, reload, and existing sessions")


def date_text(days):
    return (date.today() + timedelta(days=days)).strftime("%d/%m/%Y")


def form(page, name, quantity="1"):
    go(page, "home", ".stock-summary")
    page.locator(".stock-add").click()
    page.locator("#f-name").fill(name)
    page.locator("#f-quantity").fill(quantity)


def save_form(page):
    page.locator('#item-form [type="submit"]').click()
    expect(page.locator("#item-form")).to_have_count(0)


def find_item(page, name):
    go(page, "items/all", "#results")
    return page.locator("#results a.row").filter(has=page.get_by_text(name, exact=True))


def capture(page, name):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), name
    if SCREENSHOTS:
        folder = Path(SCREENSHOTS)
        folder.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=folder / f"{name}.png", full_page=True)


def pilot(page):
    start(page)
    form(page, "Milk", "4")
    page.locator("#f-printed_date").fill(date_text(3))
    page.locator("#f-unit").fill("cartons")
    save_form(page)
    page.get_by_role("link", name="View all items").click()
    expect(page.get_by_role("link", name="Shopping list")).to_be_visible()
    page.locator("#results a.row").filter(has_text="Milk").click()
    page.get_by_role("button", name="Add to shopping list").click()
    shop = page.locator("#shop-edit")
    expect(shop.locator("#f-shop-qty")).to_have_value("4")
    expect(shop.locator("#f-shop-unit")).to_have_value("cartons")
    capture(page, "390-add-shopping")
    shop.get_by_role("button", name="Add", exact=True).click()
    expect(shop).to_have_count(0)

    go(page, "home", ".stock-summary")
    expect(page.get_by_role("heading", name="Shopping list")).to_be_visible()
    expect(page.locator("main")).to_contain_text("4 cartons")
    page.get_by_role("link", name="View full list").click()
    milk = page.locator(".shop-row").filter(has_text="Milk")
    page.locator("#shop-form input").fill("Draft shopping entry")
    milk.get_by_role("button", name="Increase quantity for Milk").press("Enter")
    expect(milk).to_contain_text("5 cartons")
    expect(milk.get_by_role("checkbox")).not_to_be_checked()
    expect(page.get_by_role("dialog")).to_have_count(0)
    expect(page.locator("#shop-form input")).to_have_value("Draft shopping entry")
    milk.get_by_role("button", name="Decrease quantity for Milk").click()
    expect(milk).to_contain_text("4 cartons")
    page.get_by_role("button", name="Edit Milk").click()
    shop.locator("#f-shop-name").fill("Oat milk")
    shop.locator("#f-shop-qty").fill("2.125")
    shop.get_by_role("button", name="Save").click()
    expect(shop).to_contain_text("Use up to two decimal places.")
    shop.locator("#f-shop-qty").fill("2.5")
    shop.get_by_role("button", name="Save").click()
    oat = page.locator(".shop-row").filter(has_text="Oat milk")
    expect(oat).to_contain_text("2.5 cartons")
    decrease = oat.get_by_role("button", name="Decrease quantity for Oat milk")
    increase = oat.get_by_role("button", name="Increase quantity for Oat milk")
    decrease.click()
    expect(oat).to_contain_text("1.5 cartons")
    decrease.click()
    expect(oat).to_contain_text("0.5 cartons")
    expect(decrease).to_be_disabled()
    increase.click()
    expect(oat).to_contain_text("1.5 cartons")
    increase.click()
    expect(oat).to_contain_text("2.5 cartons")
    oat.get_by_role("checkbox").check()
    expect(page.get_by_role("heading", name="Bought")).to_be_visible()
    expect(page.get_by_role("button", name="Edit Oat milk")).to_have_count(0)
    expect(oat.locator(".shop-stepper")).to_have_count(0)
    expect(find_item(page, "Milk")).to_contain_text("4 cartons")
    expect(find_item(page, "Oat milk")).to_contain_text("2.5 cartons")
    print("PASS shopping quantity, editing, stock linkage and routes")

    form(page, "  MILK ")
    page.locator('#item-form [type="submit"]').click()
    expect(page.get_by_role("dialog")).to_contain_text("already in your inventory")
    page.get_by_role("button", name="Keep editing").click()
    expect(page.locator("#f-name")).to_have_value("  MILK ")
    page.locator('#item-form [type="submit"]').click()
    page.get_by_role("button", name="Open existing", exact=False).click()
    expect(page.get_by_role("heading", name="Milk", exact=True)).to_be_visible()
    page.get_by_role("button", name="Remind me later").click()
    page.get_by_role("button", name="Tomorrow at 09:00").click()
    expect(page.get_by_role("button", name="Show it now")).to_be_visible()
    page.get_by_role("button", name="Used up", exact=True).click()
    page.get_by_role("button", name="Remind me to buy tomorrow at 09:00").click()
    expect(shop.locator('[name="remind"]')).to_be_checked()
    shop.get_by_role("button", name="Add", exact=True).click()
    go(page, "alerts", "main h1")
    section = page.locator("section").filter(has=page.get_by_role("heading", name="Upcoming shopping reminders"))
    expect(section).to_contain_text("Milk")
    expect(page.get_by_role("button", name="Show it now")).to_have_count(0)
    expect(find_item(page, "Milk")).to_have_count(0)
    print("PASS duplicate handling and independent repurchase reminder")

    form(page, "Water filter")
    page.locator('[data-act="toggleMore"]').click()
    page.locator("#f-planned_install_on").fill(date_text(30))
    page.locator('#item-form [type="submit"]').click()
    expect(page.locator("#form-error")).to_contain_text("Enter the replacement interval")
    page.locator("#f-interval_days").fill("30")
    save_form(page)
    find_item(page, "Water filter").click()
    expect(page.locator(".kv").filter(has_text="Planned installation date")).to_contain_text(date_text(30))
    expect(page.locator(".kv").filter(has_text="Replace by")).to_contain_text(date_text(60))
    page.get_by_role("link", name="Edit", exact=True).click()
    expect(page.locator("#f-opened_on")).to_have_value("")
    page.locator("#f-opened_on").fill(date_text(30))
    page.locator('#item-form [type="submit"]').click()
    expect(page.locator(".field").filter(has=page.locator("#f-opened_on"))).to_contain_text("cannot be in the future")
    print("PASS planned installation, replacement countdown, and actual opening limits")

    go(page, "assistant", "#assistant-form")
    page.locator(".chat-intro").get_by_role("button", name="Play the voice example").click()
    expect(page.locator(".bub.me .attach")).to_have_text("Voice message")
    preview = page.locator(".bub.bot").filter(has=page.get_by_role("button", name="Save example"))
    expect(preview).to_contain_text("opened the eye drops yesterday")
    expect(page.get_by_role("dialog")).to_have_count(0)
    expect(find_item(page, "Milk")).to_have_count(0)
    expect(find_item(page, "Eye drops")).to_have_count(0)
    go(page, "assistant", "#assistant-form")
    preview.get_by_role("button", name="Skip").click()
    expect(page.get_by_role("button", name="Save example")).to_have_count(0)
    expect(find_item(page, "Milk")).to_have_count(0)
    expect(find_item(page, "Eye drops")).to_have_count(0)
    go(page, "more", ".language-row")
    page.locator('[data-act="rename"]').click()
    page.locator("#ask-input").fill("Pilot home")
    page.locator('#ask-form [type="submit"]').click()
    expect(page.locator("main")).to_contain_text("Pilot home")
    home_id = page.get_by_test_id("home-id")
    code = home_id.inner_text()
    expect(page.get_by_role("button", name="Copy home ID")).to_be_visible()
    expect(page.get_by_text("Notifications on this device are off in the local preview.")).to_be_visible()
    expect(page.get_by_role("switch", name="Notifications on this device")).to_have_count(0)
    page.get_by_role("button", name="Sign out", exact=True).click()
    page.get_by_role("dialog").get_by_role("button", name="Sign out", exact=True).click()
    page.locator("#join-form input").fill(code)
    page.locator('#join-form button.btn').click()
    expect(page.locator("#tour-heading")).to_be_visible()
    skip_onboarding(page)
    expect(page.locator("h1")).to_have_text("Pilot home")
    go(page, "more", ".language-row")
    expect(page.locator("main")).to_contain_text("Only the home owner can change its name.")
    expect(page.locator('[data-act="rename"]')).to_have_count(0)
    print("PASS demo consent and member/owner permissions")


def assistant(page):
    # ?mock&assistant answers with fixed sample results in the real format; no AI is contacted.
    start(page, "mock&assistant")
    go(page, "assistant", "#assistant-form")
    expect(page.get_by_text("sample replies on this device")).to_be_visible()
    composer = page.locator("#chat-in")
    composer.fill("An earlier chat draft")
    go(page, "home", ".stock-add")
    page.locator(".stock-add").click()
    add_with_assistant = page.get_by_role("button", name="Add with Assistant")
    add_with_assistant.click()
    expect(composer).to_have_value("")
    page.get_by_role("button", name="Back", exact=True).click()
    expect(add_with_assistant).to_be_visible()
    page.locator("#f-name").fill("Oat milk")
    page.locator("#f-quantity").fill("3")
    page.locator("#f-unit").fill("cartons")
    page.locator("#f-printed_date").fill(date_text(4))
    page.locator('[data-act="toggleMore"]').click()
    page.locator("#f-notes").fill("Top shelf")
    add_with_assistant.click()
    expect(composer).to_have_value(
        f"Add “Oat milk” to my inventory. · Quantity 3 · Unit cartons · Date on the package {(date.today() + timedelta(days=4)).isoformat()} · What the date means Use by · Notes Top shelf"
    )
    expect(page.locator(".bub.me")).to_have_count(0)
    page.get_by_role("button", name="Back", exact=True).click()
    expect(page.locator("#f-name")).to_have_value("Oat milk")
    expect(page.locator("#f-quantity")).to_have_value("3")
    expect(page.locator("#f-notes")).to_have_value("Top shelf")
    go(page, "assistant", "#assistant-form")
    expect(composer).to_have_value("An earlier chat draft")
    print("PASS item form opens an editable assistant draft and Back restores both drafts")
    page.locator("#assistant-form [name=message]").fill("add Pineapple")
    page.locator("#assistant-form [name=message]").press("Enter")
    expect(page.get_by_role("link", name="View Pineapple")).to_be_visible()
    expect(find_item(page, "Pineapple")).to_have_count(1)
    go(page, "assistant", "#assistant-form")
    page.locator(".bub-acts").get_by_role("button", name="Undo").click()
    expect(page.get_by_role("button", name="Add them back")).to_be_visible()
    expect(find_item(page, "Pineapple")).to_have_count(0)
    print("PASS typed assistant saves at once and can be undone")

    go(page, "assistant", "#assistant-form")
    page.locator("#assistant-form [name=message]").fill("buy Mango")
    page.locator("#assistant-form [name=message]").press("Enter")
    reply = page.locator(".bub.bot").filter(has_text="Put Mango on the shopping list.")
    expect(reply.get_by_role("link", name="Shopping list")).to_be_visible()
    go(page, "shopping", "#shop-form")
    expect(page.locator("main").get_by_text("Mango", exact=True)).to_have_count(1)
    go(page, "assistant", "#assistant-form")
    reply.get_by_role("button", name="Undo").click()
    expect(reply.get_by_role("button", name="Undo")).to_have_count(0)
    go(page, "shopping", "#shop-form")
    expect(page.locator("main").get_by_text("Mango", exact=True)).to_have_count(0)
    print("PASS assistant puts things on the shopping list, with Undo")

    form(page, "Yogurt")
    page.locator("#f-printed_date").fill(date_text(1))
    save_form(page)
    go(page, "alerts", "main")
    expect(page.get_by_role("button", name="Remind me later").first).to_be_visible()
    pending = page.get_by_role("button", name="Remind me later").count()
    go(page, "assistant", "#assistant-form")
    page.locator("#assistant-form [name=message]").fill("snooze all")
    page.get_by_role("button", name="Send").click()
    snoozed = page.locator(".bub.bot").filter(has_text="Snoozed your reminders")
    expect(snoozed.get_by_role("link", name="Reminders")).to_be_visible()
    go(page, "alerts", "main")
    expect(page.get_by_role("button", name="Remind me later")).to_have_count(0)
    expect(page.get_by_role("button", name="Show it now")).to_have_count(pending)
    go(page, "assistant", "#assistant-form")
    snoozed.get_by_role("button", name="Undo").click()
    expect(snoozed.get_by_role("button", name="Undo")).to_have_count(0)
    go(page, "alerts", "main")
    expect(page.get_by_role("button", name="Remind me later")).to_have_count(pending)
    print("PASS assistant snoozes the pending reminders, with Undo")

    # Mock data starts over on reload, so the saved chat is checked in browser storage.
    stored = lambda: page.evaluate("() => Object.keys(localStorage).filter((k) => k.startsWith('ht-chat:')).map((k) => localStorage.getItem(k)).join('')")
    go(page, "assistant", "#assistant-form")
    assert "buy Mango" in stored() and "Put Mango on the shopping list." in stored()
    page.get_by_role("button", name="Clear chat").click()
    expect(page.locator(".bub.me")).to_have_count(0)
    assert stored() == ""
    print("PASS assistant chat is kept in the browser, and Clear removes it")


def check_nav(page, route):
    nav = page.locator("nav.nav")
    tabs = nav.get_by_role("link")
    expect(tabs).to_have_count(3)
    current = nav.locator('[aria-current="page"]')
    expect(current).to_have_count(1)
    expect(current).to_have_attribute("href", f"#/{route}")
    boxes = [tab.bounding_box() for tab in tabs.all()]
    assert max(box["width"] for box in boxes) - min(box["width"] for box in boxes) <= 1
    assert len({box["height"] for box in boxes}) == 1
    for inactive in nav.locator("a:not([aria-current])").all():
        expect(inactive).to_have_css("background-color", "rgba(0, 0, 0, 0)")
    expect(current).not_to_have_css("background-color", "rgba(0, 0, 0, 0)")


def welcome_layouts(page, width):
    page.goto(f"{URL}?mock")
    for language in ("en", "ko", "ru"):
        page.locator(f'.seg [data-v="{language}"]').click()
        guest, google = page.locator(".welcome-actions button").all()
        for key in ("width", "height"):
            assert guest.bounding_box()[key] == google.bounding_box()[key]
        page.locator(".join-help summary").click()
        expect(page.locator(".join-copy")).to_be_visible()
        capture(page, f"{width}-{language}-welcome")
    page.locator('.seg [data-v="en"]').click()


def layouts(browser):
    for width in (320, 390, 768, 1280):
        page = browser.new_page(viewport={"width": width, "height": 844}, locale="en-GB", reduced_motion="reduce")
        welcome_layouts(page, width)
        page.get_by_role("button", name="Start without an account").click()
        skip_onboarding(page)
        check_nav(page, "home")
        page.get_by_role("link", name="Settings", exact=True).click()
        expect(page.get_by_role("heading", name="Settings", exact=True)).to_be_visible()
        form(page, "A long item name to check the mobile shopping list layout")
        save_form(page)
        find_item(page, "A long item name to check the mobile shopping list layout").click()
        page.get_by_role("button", name="Add to shopping list").click()
        page.locator('#shop-edit button[type="submit"]').click()
        go(page, "more", ".language-row")
        for language in ("en", "ko", "ru"):
            go(page, "more", ".language-row")
            page.locator(f'.seg [data-v="{language}"]').click()
            expect(page.locator("html")).to_have_attribute("lang", language)
            expect(page.locator('.seg [aria-checked="true"]')).to_have_attribute("data-v", language)
            settings = page.locator(".settings-page")
            expect(settings.locator(".settings-group h2")).to_have_count(6)
            assert settings.locator(".settings-group").evaluate_all("""(groups) =>
                groups.every((group) =>
                    [...group.querySelectorAll('.row')].every((row) => row.scrollWidth <= row.clientWidth + 1)
                )
            """), f"{width}-{language} settings row overflow"
            capture(page, f"{width}-{language}-settings")
            go(page, "home", ".stock-summary")
            capture(page, f"{width}-{language}-home")
            check_nav(page, "home")
            page.locator('.nav a[href="#/alerts"]').click()
            check_nav(page, "alerts")
            go(page, "shopping", "#shop-form")
            row = page.locator(".shop-row")
            minus = row.locator('[data-act="stepShop"][data-d="-1"]')
            plus = row.locator('[data-act="stepShop"][data-d="1"]')
            edit = row.locator('[data-act="editShop"]')
            expect(minus).to_be_disabled()
            expect(plus).to_be_enabled()
            assert plus.bounding_box()["x"] + plus.bounding_box()["width"] <= edit.bounding_box()["x"] + 1
            capture(page, f"{width}-{language}-shopping")
            page.locator('[data-act="editShop"]').click()
            capture(page, f"{width}-{language}-shopping-dialog")
            page.keyboard.press("Escape")
            go(page, "assistant", "#assistant-form")
            check_nav(page, "assistant")
            composer = page.locator("#assistant-form").bounding_box()
            nav = page.locator("nav.nav").bounding_box()
            assert composer["y"] + composer["height"] <= nav["y"] + 1
            capture(page, f"{width}-{language}-assistant")
        expect(page.locator("h1")).to_have_text("Помощник")
        page.close()
    print("PASS 320/390/768/1280 px × three languages on six screens")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel=environ.get("HT_BROWSER_CHANNEL"))
    errors = []
    for check in (onboarding, pilot, assistant):
        page = browser.new_page(viewport={"width": 390, "height": 844}, locale="en-GB")
        page.on("pageerror", lambda error: errors.append(str(error)))
        check(page)
        page.close()
    layouts(browser)
    assert not errors, errors
    browser.close()
