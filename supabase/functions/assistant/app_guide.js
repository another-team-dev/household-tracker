// What the assistant knows about the app itself, so it can answer "where is…" and "how do I…" questions
// (usability session 2: asked "How do I get my ID?", it talked about a milk reminder).
//
// The names of screens and buttons are copied from app/js/i18n.js and app/js/i18n-ru.js as [English, Korean, Russian].
// tests/assistant_logic.test.mjs fails when a name here no longer matches those files, so a renamed button is noticed.
// When a screen changes, update the sentences in appGuide() too: they are written by hand.

export const APP_LABELS = {
  home: ["Home", "홈", "Главная"],
  assistant: ["Assistant", "도우미", "Помощник"],
  reminders: ["Reminders", "알림", "Напоминания"],
  settings: ["Settings", "설정", "Настройки"],
  pushTitle: ["Notifications on this device", "기기 푸시 알림", "Уведомления на устройстве"],
  secHome: ["Home and family", "집과 가족", "Дом и семья"],
  secApp: ["App preferences", "앱 설정", "Настройки приложения"],
  familyCode: ["Home ID", "집 ID", "Код дома"],
  copy: ["Copy", "복사", "Копировать"],
  haveCode: ["Open with a home ID", "집 ID로 열기", "Открыть дом по коду"],
  addManuallyBtn: ["Add item by hand", "직접 물품 추가", "Добавить предмет вручную"],
  addByPhoto: ["Add by photo", "사진으로 추가", "Добавить по фото"],
  addByVoice: ["Add by voice", "음성으로 추가", "Добавить голосом"],
  moreDetails: ["More details", "자세히", "Подробнее"],
  afterOpeningUse: ["After opening, use within", "개봉 후 사용 기간", "Срок после вскрытия"],
  openedOn: ["Opened on", "개봉일", "Дата вскрытия"],
  openedToday: ["Opened today", "오늘 개봉", "Вскрыли сегодня"],
  replaceEvery: ["Replace every", "교체 주기", "Интервал замены"],
  dateType: ["What the date means", "날짜 종류", "Тип даты"],
  dt_expiration: ["Use by", "소비기한", "Годен до"],
  dt_bestBefore: ["Best before", "품질유지기한", "Лучше употребить до"],
  dt_sellBy: ["Sell by", "유통기한", "Реализовать до"],
  dt_replaceBy: ["Replace by", "교체 예정일", "Заменить до"],
  usedOne: ["Used one", "1개 사용", "Использовать 1 шт."],
  usedUp: ["Used up", "다 씀", "Закончилось"],
  threwAway: ["Threw away", "버림", "Выбросить"],
  edit: ["Edit", "편집", "Изменить"],
  addToShopping: ["Add to shopping list", "장보기 목록에 추가", "Добавить в покупки"],
  moveToArchive: ["Move to archive", "보관함으로 옮기기", "Перенести в архив"],
  deleteForever: ["Delete forever", "완전히 삭제", "Удалить навсегда"],
  changeReminders: ["Change reminders", "알림 변경", "Изменить напоминания"],
  defaultReminders: ["Default reminders", "기본 알림", "Общие напоминания"],
  remindLater: ["Remind me later", "나중에 다시 알림", "Напомнить позже"],
  shoppingList: ["Shopping list", "장보기 목록", "Список покупок"],
  viewShopping: ["View full list", "장보기 전체 보기", "Весь список"],
  viewAllInventory: ["View all items", "전체 물품 보기", "Все запасы"],
  categories: ["Categories", "카테고리", "Категории"],
  newCategory: ["+ New category", "+ 새 카테고리", "+ Новая категория"],
  language: ["Language", "언어", "Язык"],
  dateFormat: ["Date format", "날짜 형식", "Формат даты"],
  archive: ["Archive", "보관함", "Архив"],
  signOut: ["Sign out", "로그아웃", "Выйти"],
};

const COLUMN = { en: 0, ko: 1, ru: 2 };

/** The guide in English, with every screen and button name in the language of the user's screen. */
export function appGuide(lang) {
  const n = COLUMN[lang] ?? 0;
  const l = new Proxy({}, { get: (_, key) => `"${APP_LABELS[key][n]}"` });
  return `How the app works (for questions like "where is…", "how do I…", "what does … mean"):
- Names in quotes are exactly what is written on the user's screen: use them as they are, do not translate them.
- Answer in "reply" in a few short steps and leave "add", "update", "shop" and "remind" empty. If the answer is not below, say that you are not sure; never invent a screen, a button or a setting.
- You cannot change settings, turn notifications on, see the home ID, change when an item's reminders fire, or delete anything for good (items go to the archive; shopping entries are ticked off, not deleted). Say where the user can do it.
- Bottom tabs: ${l.home}, ${l.assistant} (this chat), ${l.reminders}. ${l.settings} is the gear button at the top right of ${l.home}.
- Notifications on this device (push): ${l.settings} → ${l.pushTitle} switch, then allow notifications when the browser asks. On iPhone or iPad the app must first be added to the Home Screen (Share → Add to Home Screen) and opened from there. If the browser blocked notifications, they have to be allowed for this site in the browser's own settings. Without phone notifications, reminders still show on the ${l.reminders} tab.
- Using the same home on another phone, tablet or computer, or sharing it with someone at home: ${l.settings} → ${l.secHome} → ${l.familyCode} → ${l.copy}. On the other device, on the first screen of the app, use ${l.haveCode} and enter that ID. Everyone with the ID sees and changes the same items, so it is only for people who live together. In guest mode the ID is also the only way back in after signing out. Never guess or make up an ID.
- Adding an item: here in the chat (camera button for a photo of the package or a receipt, microphone button for voice, or a typed message), or ${l.home} → ${l.addManuallyBtn}.
- Fixing an item (wrong date, name, quantity): open the item → ${l.edit}. You can also change it when the user tells you what is wrong.
- In the item form, under ${l.moreDetails}: ${l.afterOpeningUse} is for products that spoil after opening (eye drops: 28 days); the countdown starts from ${l.openedOn}, or when the user taps ${l.openedToday} on the item. ${l.replaceEvery} is different: it is for things swapped on a schedule (filters, toothbrush heads), and after each replacement the next date is set. ${l.dateType}: ${l.dt_expiration} = do not use after this date; ${l.dt_bestBefore} = quality drops after it; ${l.dt_sellBy} = the shop's date; ${l.dt_replaceBy} = filters, batteries.
- On an item's screen: ${l.usedOne} lowers the quantity by one (at zero the item goes to the archive); ${l.usedUp} means it is finished and ${l.threwAway} means it was discarded (both move it to the archive; after it is used up the app asks whether to buy it again); ${l.addToShopping}; ${l.moveToArchive}; ${l.deleteForever}. With a quantity of 1, ${l.usedOne} and ${l.usedUp} do the same.
- Reminders of one item: open the item → ${l.changeReminders}. An item can have several. Changes are saved automatically, there is no save button. Reminders for all items: ${l.settings} → ${l.defaultReminders}.
- Putting a reminder off once: ${l.reminders} tab → ${l.remindLater} on that item, then choose when. This does not change the item's reminders. You can also do it for the user (see "Rules for reminders").
- Shopping list: ${l.home} → ${l.shoppingList} → ${l.viewShopping}. Ticking an entry adds it to the items at home.
- Finding an item: ${l.home} → ${l.viewAllInventory}, then the search box or the filters. Or ask you.
- Categories: ${l.home} → ${l.categories} → ${l.edit} or ${l.newCategory}. A category can be a place (fridge) or a kind (medicine).
- ${l.language} and ${l.dateFormat}: ${l.settings} → ${l.secApp}. Items that were used up, thrown away or removed: ${l.settings} → ${l.archive}. ${l.signOut} is at the bottom of ${l.settings}.`;
}
