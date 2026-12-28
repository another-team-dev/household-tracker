import RUSSIAN from './i18n-ru.js';

// All interface text, English and Korean side by side: key: [en, ko].
// {n}, {name} … are filled in; {s} becomes "s" when n is not 1 (English only).
const TEXT = {
  tourProgress: ['Step {step} of {total}', '{total}단계 중 {step}단계'],
  tourPrevious: ['Previous', '이전'], tourNext: ['Next', '다음'], tourStart: ['Get started', '시작하기'],
  tourHomeTitle: ['See what’s at home', '우리 집 물품을 한눈에'],
  tourHomeBody: ['Tap “View all items” on Home for the full list. “Needs attention” shows what is due soon.', '홈에서 ‘전체 물품 보기’를 누르면 모든 물품이 보여요. ‘확인이 필요해요’에는 기한이 다가오는 물품이 나와요.'],
  tourAddTitle: ['Chat with AI to add items', 'AI와 대화해 물품을 추가해요'],
  tourAddBody: ['Open “Assistant” on Home or in the bar below. Type, take a photo or speak, and it reads the items and dates.', '홈이나 아래 메뉴에서 ‘도우미’를 열어요. 글로 쓰거나 사진을 찍거나 말하면 물품과 날짜를 읽어요.'],
  tourAddExample: ['Add 2 cartons of milk.', '우유 2팩 추가해 줘.'],
  tourAddReply: ['I added 2 cartons of milk.', '우유 2팩을 추가했어요.'],
  tourShopTitle: ['Keep a shopping list', '살 물건을 장보기 목록에'],
  tourShopBody: ['The shopping list is on Home. Add what you need and tick it off after buying to add it to your stock.', '장보기 목록은 홈에 있어요. 필요한 물건을 적고, 구매한 뒤 체크하면 재고에 더해져요.'],
  tourAlertsTitle: ['Get reminders before items expire', '기한이 오기 전에 알림 받기'],
  tourAlertsBody: ['Check what’s due in “Reminders”. Tap “Turn on” there to get alerts when the app is closed.', '‘알림’ 탭에서 기한을 확인해요. 앱을 닫아도 받으려면 거기서 ‘켜기’를 누르세요.'],
  addWithAssistant: ['Add with Assistant', '도우미로 추가'], editWithAssistant: ['Edit with Assistant', '도우미로 수정'],
  addWithAssistantSub: ['Take a photo of the package or a receipt, or just say it. The assistant fills in the details for you.', '포장이나 영수증을 찍거나 말로 알려 주세요. 도우미가 내용을 대신 채워요.'],
  handoffAdd: ['Add an item to my inventory.', '재고에 물품을 추가해 주세요.'], handoffAddNamed: ['Add “{name}” to my inventory.', '재고에 “{name}”을(를) 추가해 주세요.'],
  handoffEdit: ['Update the existing item “{name}”', '기존 물품 “{name}”을(를) 수정해 주세요'], handoffNow: ['now: {v}', '현재: {v}'],
  handoffQuantity: ['Quantity', '수량'], handoffYes: ['yes', '예'], handoffNo: ['no', '아니요'],
  handoffUpdated: ['I updated this item.', '이 물품을 수정했어요.'],
  handoffUseForm: ['I couldn’t apply that change to this item. You can go back to the form to edit it.', '이 물품에 변경을 적용하지 못했어요. 물품 편집 화면에서 직접 수정할 수 있어요.'],
  aiTestMode: ['The assistant is in test mode and may make mistakes. Check what it saves.', '도우미는 시험 중이라 실수할 수 있어요. 저장된 내용을 확인해 주세요.'],
  aiNote: ['Tell the assistant by photo, voice or text. What it finds is saved at once; tap Undo if something is wrong.', '사진·음성·글로 알려 주면 도우미가 바로 기록해요. 잘못됐으면 되돌리기를 누르세요.'], aiIntro: ['Add things by photo or by voice, or type below:', '사진이나 음성으로 추가하거나, 아래에 바로 입력하세요:'],
  addByPhoto: ['Add by photo', '사진으로 추가'], addByVoice: ['Add by voice', '음성으로 추가'], tourInput: ['Bought milk', '우유 샀어'], chatPlaceholder: ['e.g. Bought milk, use by Friday', '예: 우유 샀어, 금요일까지'], listening: ['Listening… speak now', '듣고 있어요… 말씀하세요'],
  takePhoto: ['Take a photo', '사진 찍기'], fromGallery: ['Choose from gallery', '갤러리에서 선택'],
  photoAttached: ['Photo attached', '사진 첨부됨'], removePhoto: ['Remove photo', '사진 빼기'], photoPlaceholder: ['Add a note, or just send', '설명을 적거나 바로 보내세요'],
  photosAttached: ['{n} photos attached', '사진 {n}장 첨부됨'], photoN: ['Photo {n}', '사진 {n}'], removePhotoN: ['Remove photo {n}', '사진 {n} 빼기'], photoLimit: ['Up to {n} photos in one message. The rest were not attached.', '한 번에 사진 {n}장까지 보낼 수 있어요. 나머지는 첨부하지 않았어요.'], photosUser: ['Please record what is in these photos.', '이 사진들 속 물품을 기록해 줘.'],
  photoTag: ['Photo', '사진'], voiceTag: ['Voice', '음성'], photoUser: ['Please record what is in this photo.', '이 사진 속 물품을 기록해 줘.'], aiNothing: ['I found nothing to record.', '기록할 내용을 찾지 못했어요.'],
  aiLocalDown: ['The assistant server on this computer is not running. Start it with Deno (see the setup guide) and try again.', '이 컴퓨터의 도우미 서버가 꺼져 있어요. Deno로 실행한 뒤(설정 안내 참고) 다시 시도해 주세요.'], aiNotDeployed: ['The assistant is not set up on this site yet. Add items by hand for now.', '이 사이트에는 아직 도우미가 설치되지 않았어요. 지금은 직접 추가해 주세요.'],
  aiBusy: ['The AI service has reached its usage limit for now. Try again in a little while, or add the item by hand.', 'AI 서비스 사용량 한도에 도달했어요. 잠시 후 다시 시도하거나 직접 추가해 주세요.'],
  aiDown: ['The assistant is not available right now. You can still add the item by hand; the rest of the app works as usual.', '지금은 도우미를 사용할 수 없어요. 물품은 직접 추가할 수 있고, 다른 기능은 그대로 쓸 수 있어요.'],
  aiSlow: ['The AI service took too long to answer. Please try again.', 'AI 서비스 응답이 너무 늦어요. 다시 시도해 주세요.'],
  aiFailed: ['The assistant could not answer.', '도우미가 답하지 못했어요.'], aiSaveFailed: ['I understood it, but saving failed.', '내용은 이해했지만 저장하지 못했어요.'], aiBadPhoto: ['This file could not be read as a photo.', '이 파일은 사진으로 읽을 수 없어요.'],
  aiSavePartial: ['Some changes were saved before an error occurred. Tap Undo to reverse the saved changes.', '오류가 나기 전에 일부 변경 사항이 저장됐어요. 되돌리기를 누르면 저장된 변경 사항을 취소할 수 있어요.'],
  aiAskDate: ['What date should I record for {name}?', '{name}에 어떤 날짜를 기록할까요?'],
  aiDatesHeld: ['I’ll wait for your answer before saving dates for {names}.', '{names}의 날짜는 답을 받은 뒤 저장할게요.'],
  voiceUnsupported: ['This browser does not support voice input. Use the microphone key on your phone keyboard, or open the app in Chrome.', '이 브라우저는 음성 인식을 지원하지 않아요. 휴대폰 키보드의 마이크 버튼을 쓰거나 Chrome에서 열어 주세요.'], voiceDenied: ['Microphone access is blocked. Allow it in the browser settings.', '마이크 사용이 막혀 있어요. 브라우저 설정에서 허용해 주세요.'], voiceFailed: ['Voice input stopped. Please try again.', '음성 입력이 중단됐어요. 다시 시도해 주세요.'],
  voiceStart: ['Listening ({l}). Take your time: it is sent after a few seconds of silence, or tap the red button to finish.', '듣고 있어요 ({l}). 천천히 말씀하세요. 몇 초 동안 조용하면 자동으로 보내요. 바로 끝내려면 빨간 버튼을 누르세요.'],
  voiceRec: ['Recording… pauses are fine', '녹음 중… 잠깐 멈춰도 괜찮아요'], voiceStop: ['Finish recording', '녹음 끝내기'],
  voiceNothing: ['I did not catch anything. Check the microphone and speak a little closer, then try again.', '아무 말도 인식하지 못했어요. 마이크를 확인하고 조금 더 가까이서 다시 말씀해 주세요.'], voiceNoMic: ['No microphone was found.', '마이크를 찾을 수 없어요.'],
  voiceNetwork: ['Speech recognition needs the internet (Chrome sends the sound to Google to turn it into text). Check the connection.', '음성 인식에는 인터넷이 필요해요 (Chrome은 소리를 Google에 보내 글자로 바꿔요). 연결을 확인해 주세요.'], voiceFailedWhy: ['Voice input stopped ({e}). Please try again.', '음성 입력이 중단됐어요 ({e}). 다시 시도해 주세요.'],
  heardAs: ['Heard as: {h}', '이렇게 들었어요: {h}'],
  updTitle: ['Version {v} is ready', '새 버전이 준비됐어요 ({v})'], updBody: ['Update now to get the latest changes. It takes a few seconds.', '지금 업데이트하면 최신 내용이 적용돼요. 몇 초면 돼요.'], updNow: ['Update now', '지금 업데이트'], updLater: ['Later', '나중에'],
  newsTitle: ['The app was updated to version {v}', '앱이 {v} 버전으로 업데이트됐어요'], newsHead: ["What's new", '새로운 내용'], versionLine: ['Version {v}', '버전 {v}'],
  appName: ['My home', '집기록'], tagline: ['Know what is at home and use it before it expires.', '집에 있는 물건을 기억하고, 기한 전에 쓰도록 알려 드려요.'],
  startGuest: ['Start without an account', '계정 없이 시작하기'], guestNote: ['Your items are saved online, but tied to this device.', '물품은 온라인에 저장되지만 이 기기에 연결돼요.'],
  guestMockNote: ['Preview data resets when you reload.', '미리보기 데이터는 새로고침하면 초기화돼요.'],
  withGoogle: ['Continue with Google', 'Google로 계속하기'],
  googleNote: ['Your items stay with your Google account, on any device.', '물품이 Google 계정에 남아 어느 기기에서나 열 수 있어요.'],
  secAccount: ['Account', '계정'], googleAccount: ['Google account', 'Google 계정'],
  googleKeep: ['Keep this home with Google', '이 집을 Google 계정에 보관'], googleKeepSub: ['Sign in on any device and find the same items. Nothing is lost.', '어느 기기에서든 로그인하면 같은 물품이 보여요. 지금 물품은 그대로예요.'],
  googleLinkQ: ['Keep this home with your Google account?', '이 집을 Google 계정에 보관할까요?'], googleLinkBody: ['Google will ask you to choose an account. Your items, reminders and settings stay as they are.', 'Google에서 계정을 고르는 화면이 열려요. 물품, 알림, 설정은 그대로 남아요.'],
  googleLinked: ['This home is now kept with your Google account.', '이제 이 집이 Google 계정에 보관돼요.'],
  googleTaken: ['This Google account already has a home', '이 Google 계정에는 이미 집이 있어요'], googleTakenBody: ['Nothing was changed. To open that home, sign out here and choose Continue with Google. To come back to this home later, copy its home ID first.', '바뀐 것은 없어요. 그 집을 열려면 여기서 로그아웃한 뒤 Google로 계속하기를 눌러 주세요. 지금 집으로 돌아오려면 먼저 집 ID를 복사해 두세요.'],
  googleFailed: ['Google sign-in did not finish', 'Google 로그인이 끝나지 않았어요'], googleLinkFailed: ['The Google account was not connected', 'Google 계정이 연결되지 않았어요'], googleFailedBody: ['Nothing was changed. Please try again.', '바뀐 것은 없어요. 다시 시도해 주세요.'],
  errGoogleOff: ['Google sign-in is not available yet.', 'Google 로그인을 아직 쓸 수 없어요.'],
  haveCode: ['Open with a home ID', '집 ID로 열기'], codePlaceholder: ['Home ID', '집 ID'], join: ['Open', '열기'],
  homeIdHelp: ['What is a home ID?', '집 ID가 무엇인가요?'],
  homeIdPrivacy: ['Anyone with the ID can open that home, so share it only with people you live with.', 'ID를 아는 사람은 같은 집을 열 수 있으니 함께 사는 사람에게만 공유해 주세요.'],
  offline: ['Offline', '오프라인'],
  loading: ['Loading…', '불러오는 중…'], retry: ['Try again', '다시 시도'], sendAgain: ['Send again', '다시 보내기'], ok: ['OK', '확인'], cancel: ['Cancel', '취소'], save: ['Save', '저장'], back: ['Back', '뒤로'], edit: ['Edit', '편집'], add: ['Add', '추가'], copy: ['Copy', '복사'], create: ['Create', '만들기'], delete: ['Delete', '삭제'], rename: ['Rename', '이름 변경'], show: ['Show', '표시'],
  undo: ['Undo', '되돌리기'], undone: ['Undone.', '되돌렸어요.'], saved: ['Saved.', '저장했어요.'],
  home: ['Home', '홈'], assistant: ['Assistant', '도우미'], reminders: ['Reminders', '알림'], settings: ['Settings', '설정'], mainNav: ['Main', '주 메뉴'], search: ['Search', '검색'],
  viewAllInventory: ['View all items', '전체 물품 보기'],
  viewShopping: ['View full list', '장보기 전체 보기'],
  andMoreItems: ['+{n} more', '외 {n}개'],
  myHome: ['My home', '우리 집'], totalItems: ['{n} item{s} in total', '전체 물품 {n}개'],
  assistCard: ['Add things with a photo, your voice or a short text', '사진, 음성, 짧은 글로 물품을 추가해요'], assistExample: ['“Bought milk and 4 yogurts”', '“우유랑 요거트 4개 샀어”'],
  assistantSub: ['Add, update or ask in your own words', '편하게 말하면 추가·수정·검색해 드려요'], assistantSoon: ['The assistant is being moved to the new app and arrives in the next version. Until then, add items by hand.', '도우미는 새 앱으로 옮기는 중이며 다음 버전에 들어옵니다. 그때까지는 직접 추가해 주세요.'],
  needsAttention: ['Needs attention', '확인이 필요해요'], seeAll: ['View all {n}', '{n}개 모두 보기'], nothingDue: ['Nothing is due in the next 7 days.', '7일 안에 기한이 끝나는 물품이 없어요.'],
  categories: ['Categories', '카테고리'], allItems: ['All items', '전체 물품'], uncategorized: ['No category', '카테고리 없음'], newCategory: ['+ New category', '+ 새 카테고리'], newCategoryTitle: ['Name of the new category', '새 카테고리 이름'], renameCategory: ['Rename category', '카테고리 이름 변경'],
  categoriesSub: ['A category can be a place (Fridge) or a type (Medicine).', '카테고리는 장소(냉장고)나 종류(의약품) 어느 쪽이든 괜찮아요.'], noCategories: ['No categories yet.', '아직 카테고리가 없어요.'],
  nItems: ['{n} item{s}', '{n}개'], nDue: ['{n} due soon', '임박 {n}개'], nOverdue: ['{n} overdue', '기한 지남 {n}개'],
  recentlyAdded: ['Recently added', '최근 추가'], addManually: ['Add manually', '직접 추가'], noItemsYet: ['No items yet. Add your first one.', '아직 물품이 없어요. 첫 물품을 추가해 보세요.'],
  shoppingList: ['Shopping list', '장보기 목록'], nothingToBuy: ['Nothing to buy right now.', '지금 살 것이 없어요.'], runningLow: ['Running low', '부족'], nothingLow: ['Nothing is running low.', '부족한 물품이 없어요.'],
  customizeHome: ['Customize this screen', '홈 화면 편집'], customizeTitle: ['Customize Home', '홈 화면 편집'], customizeSub: ['Choose what Home shows and in what order.', '홈에 보일 항목과 순서를 고르세요.'], shown: ['Shown', '표시 중'], hidden: ['Hidden', '숨김'], alwaysShown: ['Always shown', '항상 표시'], resetDefault: ['Reset to default', '기본값으로 되돌리기'], moveUp: ['Move up', '위로'], moveDown: ['Move down', '아래로'],
  sec_attention: ['Needs attention', '확인이 필요해요'], secd_attention: ['Items that are due soon', '기한이 임박한 물품'], sec_categories: ['Categories', '카테고리'], secd_categories: ['Tiles with item counts', '물품 수가 보이는 타일'], sec_recent: ['Recently added', '최근 추가'], secd_recent: ['The last items you added', '마지막으로 추가한 물품'], sec_shopping: ['Shopping list', '장보기 목록'], secd_shopping: ['What to buy next', '다음에 살 것'], sec_low: ['Running low', '부족한 물품'], secd_low: ['Items marked low or used up', '부족하거나 다 쓴 물품'], secd_assistant: ['Type, speak or take a photo', '입력·음성·사진으로 기록'],
  noDate: ['No date', '날짜 없음'], usedUpLabel: ['Used up', '다 씀'], today: ['Today', '오늘'], daysLeft: ['{n} day{s} left', '{n}일 남음'], daysPast: ['{n} day{s} overdue', '{n}일 지남'], openedAgo: ['opened {n} day{s} ago', '{n}일 전 개봉'], notOpened: ['not opened yet', '미개봉'],
  searchResults: ['Search results', '검색 결과'], searchingAll: ['Searching every category', '모든 카테고리에서 검색 중'], sortedByDue: ['{n} item{s} · soonest first', '{n}개 · 기한이 가까운 순'], searchPlaceholder: ['Search everything at home', '집에 있는 물품 검색'], filter: ['Filter', '필터'],
  fAll: ['All', '전체'], fSoon: ['Due soon', '임박'], fOpened: ['Opened', '개봉'], fLow: ['Low', '부족'], fNoDate: ['No date', '날짜 없음'],
  noMatch: ['Nothing matches “{q}”.', '“{q}”에 해당하는 물품이 없어요.'], noneInFilter: ['No items match this filter. Tap “All” to see everything.', '이 필터에 해당하는 물품이 없어요. “전체”를 누르면 모두 보여요.'], noItemsHere: ['No items here yet.', '아직 물품이 없어요.'],
  addItem: ['Add item', '물품 추가'], addTo: ['Add to {c}', '{c}에 추가'], usedOne: ['Used one', '1개 사용'], usedUp: ['Used up', '다 씀'], threwAway: ['Threw away', '버림'],
  usedOneDone: ['Used one {name}.', '{name} 1개를 사용했어요.'], usedUpDone: ['{name} is used up and moved to the archive.', '{name}을(를) 다 써서 보관함으로 옮겼어요.'], threwDone: ['{name} was thrown away and moved to the archive.', '{name}을(를) 버려서 보관함으로 옮겼어요.'],
  itemGone: ['This item is no longer in your home: it was used up, thrown away or deleted. Used and thrown away items are in the archive.', '이 물품은 이제 집에 없어요. 다 썼거나 버렸거나 삭제했어요. 다 쓰거나 버린 물품은 보관함에 있어요.'], notSet: ['not set', '미입력'], estimated: ['estimated', '추정'], date: ['Date', '날짜'],
  dt_expiration: ['Use by', '소비기한'], dt_bestBefore: ['Best before', '품질유지기한'], dt_sellBy: ['Sell by', '유통기한'], dt_replaceBy: ['Replace by', '교체 예정일'], dt_none: ['No date', '날짜 없음'],
  afterOpening: ['After opening', '개봉 후'], withinDays: ['use within {n} day{s}', '{n}일 이내 사용'], opened: ['Opened', '개봉일'], notYet: ['not yet', '미개봉'], haveYouOpened: ['Have you opened it?', '개봉하셨나요?'], openedToday: ['Opened today', '오늘 개봉'], anotherDate: ['Another date…', '다른 날짜…'], whenOpened: ['When did you open it?', '언제 개봉했나요?'],
  ifOpenedToday: ['Opened today means use it by {d}.', '오늘 개봉하면 {d}까지 사용하세요.'], useBy: ['Use it by {d}.', '{d}까지 사용하세요.'], openedDone: ['Marked as opened. Use it by {d}.', '개봉으로 표시했어요. {d}까지 사용하세요.'], markedUnopened: ['Marked as not opened.', '미개봉으로 표시했어요.'], addAfterOpening: ['Add “use within … days after opening”', '“개봉 후 사용 기간” 추가'],
  plannedInstall: ['Planned installation date', '설치 예정일'],
  tipInstall: ['For a filter or other replacement item. The next replacement is calculated from this date and the replacement interval.', '필터처럼 교체가 필요한 물품에 사용해요. 이 날짜에서 교체 주기만큼 지난 날을 교체 예정일로 기록해요.'],
  installNeedsInterval: ['Enter the replacement interval to use a planned installation date.', '설치 예정일을 사용하려면 교체 주기를 입력해 주세요.'],
  replacedToday: ['Replaced today (next in {n} days)', '오늘 교체함 (다음은 {n}일 뒤)'], replacedDone: ['Replaced. Next replacement {d}.', '교체했어요. 다음 교체일: {d}'],
  remindersN: ['Reminders · {n}', '알림 · {n}개'], usingDefaults: ['Using the home defaults', '기본 알림 사용 중'], addToShopping: ['Add to shopping list', '장보기 목록에 추가'], addedToShopping: ['{name} is on the shopping list.', '{name}을(를) 장보기 목록에 넣었어요.'], alreadyOnList: ['It is already on the shopping list.', '이미 장보기 목록에 있어요.'], deletedDone: ['“{name}” was deleted.', '“{name}”을(를) 삭제했어요.'], addedDone: ['“{name}” was added.', '“{name}”을(를) 추가했어요.'],
  newItem: ['New item', '새 물품'], editItem: ['Edit item', '물품 수정'], name: ['Name', '이름'], category: ['Category', '카테고리'], howMany: ['How many?', '수량'], fewer: ['One fewer', '하나 줄이기'], moreQty: ['One more', '하나 늘리기'], unit: ['Unit', '단위'], unitPlaceholder: ['pcs, cartons…', '개, 팩…'],
  dateOnPackage: ['Date on the package', '포장에 적힌 날짜'], afterOpeningUse: ['After opening, use within', '개봉 후 사용 기간'], days: ['days', '일'], afterOpeningHint: ['Copy it from the package now. The countdown starts later, when you mark the item as opened.', '지금은 포장에 적힌 대로만 입력하세요. 나중에 개봉했다고 표시하면 그때부터 계산해요.'],
  moreDetails: ['More details', '자세히'], dateType: ['What the date means', '날짜 종류'], dateEstimated: ['This date is my estimate', '추정한 날짜예요'], openedOn: ['Opened on', '개봉일'], madeOn: ['Made on', '제조일'], replaceEvery: ['Replace every', '교체 주기'], location: ['Exact spot (optional)', '정확한 위치 (선택)'], markLow: ['Running low', '부족해요'], notes: ['Notes', '메모'],
  remindersDefaultNote: ['Reminders: the home defaults apply. After saving, open the item and tap “Change reminders”.', '알림: 기본 알림이 적용돼요. 저장한 뒤 물품을 열고 “알림 변경”을 누르세요.'],
  errName: ['Enter a name.', '이름을 입력해 주세요.'], errQuantity: ['Enter a number greater than 0, digits only.', '0보다 큰 숫자만 입력해 주세요.'], monthOnlyNote: ['Month and year only: saved as {d}, the last day of that month.', '월과 연도만: 그 달의 마지막 날인 {d}(으)로 저장돼요.'], spanRounded: ['Saved as {n} day{s}.', '{n}일로 저장했어요.'], errSpan: ['Enter a whole number from 1 to {max}.', '1~{max} 사이의 정수를 입력해 주세요.'], errDays: ['Days must be a whole number from 1 to 3650.', '일수는 1~3650 사이의 정수로 입력해 주세요.'], errFutureOpen: ['The opening date cannot be in the future.', '개봉일은 미래일 수 없어요.'], errDateOrder: ['The date on the package is earlier than the made-on date.', '포장 날짜가 제조일보다 빨라요.'],
  errOffline: ['No connection. Nothing was changed; try again.', '연결되지 않았어요. 변경된 것은 없으니 다시 시도해 주세요.'], errCode: ['No home has this ID. Check it and try again.', '이 ID에 해당하는 집이 없어요. 확인하고 다시 시도해 주세요.'], errGuestOff: ['Guest sign-in is not switched on yet.', '게스트 로그인이 아직 켜져 있지 않아요.'], errDuplicateCategory: ['A category with this name already exists.', '같은 이름의 카테고리가 있어요.'], errSession: ['Your sign-in has ended. Close the app, open it again and sign in.', '로그인이 끝났어요. 앱을 닫았다가 다시 열어 로그인해 주세요.'], errNoAccess: ['You no longer have access to this home. Open the app again and check your homes.', '이 집에 더 이상 접근할 수 없어요. 앱을 다시 열어 집 목록을 확인해 주세요.'],
  errHomeFull: ['This home already has 12 members, the most it can have.', '이 집은 구성원이 이미 12명으로 가득 찼어요.'], errTooManyHomes: ['You already belong to 5 homes, the most possible.', '이미 집 5개에 참여하고 있어요. 더 참여할 수 없어요.'],
  errOwnerOnly: ['Only the owner of this home can change that.', '이 집의 소유자만 바꿀 수 있어요.'], errTooOften: ['Too many tries in a short time. Wait a few minutes and try again.', '짧은 시간에 너무 많이 시도했어요. 몇 분 뒤에 다시 시도해 주세요.'],
  aiBadRequest: ['The assistant could not take this message. Try fewer photos or a shorter text.', '도우미가 이 메시지를 처리하지 못했어요. 사진 수를 줄이거나 글을 짧게 해 보세요.'],
  errGeneric: ['That did not work. Try again in a moment.', '처리하지 못했어요. 잠시 후 다시 시도해 주세요.'],
  errAmount: ['Enter a number from 0 to 10000.', '0~10000 사이의 숫자를 입력해 주세요.'], errRepeat: ['Repeat needs a number of at least 1 (at least 5 for minutes).', '반복 간격은 1 이상(분은 5 이상)이어야 해요.'], errCount: ['Number of repeats must be from 1 to 100.', '반복 횟수는 1~100 사이여야 해요.'],
  duplicateTitle: ['“{name}” is already in your inventory', '“{name}”이(가) 이미 있어요'],
  duplicateChoices: ['Open an existing item, or add a separate one if it is a different batch.', '기존 물품을 열거나, 별도로 관리할 물품이면 새로 추가해 주세요.'],
  openMatch: ['Open existing · {category} · {quantity} · {date}', '기존 물품 열기 · {category} · {quantity} · {date}'],
  addSeparate: ['Add as a separate item', '새 물품으로 추가'],
  defaultReminders: ['Default reminders', '기본 알림'], defaultRemindersSub: ['Used for every item that has no reminders of its own', '따로 설정하지 않은 모든 물품에 적용'], dueOn: ['due {d}', '{d}까지'],
  usingDefaultsLong: ['These are the home default reminders. Change, add or delete here and it applies to this item only.', '집 기본 알림이에요. 여기서 바꾸거나 추가·삭제하면 이 물품에만 적용돼요.'], backToDefaults: ['Use the home defaults again', '기본 알림으로 되돌리기'], noReminders: ['No reminders.', '알림이 없어요.'], addReminder: ['+ Add a reminder', '+ 알림 추가'], reminderDeleted: ['Reminder deleted.', '알림을 삭제했어요.'],
  reminderN: ['Reminder {n}', '알림 {n}'], deleteReminder: ['Delete this reminder', '이 알림 삭제'], closeReminder: ['Close this reminder', '이 알림 접기'], when: ['When', '언제'], amount: ['Number', '숫자'], relativeTo: ['Relative to', '기준'], atTime: ['At what time', '시간'], exactMoment: ['Date and time', '날짜와 시간'], repeat: ['Repeat', '반복'], every: ['every', '간격'], times: ['Number of repeats', '반복 횟수'], stopAfter: ['stop after', ''], moreTimes: ['more times', '번 더 알리고 멈춤'], keepUntilDone: ['keep reminding until I mark it done', '처리할 때까지 계속 알림'],
  a_due: ['before it is due', '기한 전'], a_opened: ['after opening', '개봉 후'], a_fixed: ['exact date', '날짜 지정'],
  u_minutes: ['minute{s}', '분'], u_hours: ['hour{s}', '시간'], u_days: ['day{s}', '일'], u_weeks: ['week{s}', '주'], u_months: ['month{s}', '개월'],
  onTheDay: ['On the day', '당일'], onOpeningDay: ['On the day it is opened', '개봉 당일'], nBefore: ['{n} {u} before', '{n}{u} 전'], nAfterOpening: ['{n} {u} after opening', '개봉 {n}{u} 뒤'], everyN: ['every {n} {u}', '{n}{u}마다'], untilDone: ['until done', '처리할 때까지'],
  firesAt: ['First reminder: {d}', '첫 알림: {d}'], firesNext: ['Next reminder: {d}', '다음 알림: {d}'], firePassed: ['This reminder was due on {d}; it will not come again.', '이 알림은 {d}에 보낼 예정이었어요. 다시 오지 않아요.'], fireSkipped: ['The time of this reminder ({d}) was before the item was added, so it will not come.', '이 알림 시간({d})이 물품을 추가하기 전이라 알림이 오지 않아요.'], thenEvery: ['then every {n} {u}', '이후 {n}{u}마다'], nMoreTimes: ['{n} more time{s}', '{n}번 더'], firesAfterOpen: ['Starts counting when the item is marked as opened.', '개봉으로 표시하면 그때부터 계산해요.'], firesNeedsDate: ['This item has no date yet, so this reminder waits.', '날짜가 없어서 이 알림은 대기 중이에요.'], firesPerItem: ['Calculated from each item’s own date.', '물품마다 날짜에 맞춰 계산해요.'],
  toDealWith: ['{n} to deal with', '처리할 알림 {n}개'], allClear: ['All clear', '모두 처리했어요'],
  ownerOnlyRename: ['Only the home owner can change its name.', '집을 만든 사람만 이름을 바꿀 수 있어요.'],
  guestMode: ['guest mode', '게스트 모드'], signedIn: ['signed in', '로그인됨'], nToBuy: ['{n} to buy', '살 것 {n}개'], homeScreen: ['Home screen', '홈 화면'], homeName: ['Name of your home', '집 이름'], familyCode: ['Home ID', '집 ID'], familyCodeSub: ['Use this ID to reopen the same home. Share it only with people you live with.', '이 ID로 같은 집을 다시 열 수 있어요. 함께 사는 사람에게만 공유해 주세요.'], codeCopied: ['Home ID copied.', '집 ID를 복사했어요.'], language: ['Language', '언어'],
  signOut: ['Sign out', '로그아웃'], signOutQ: ['Sign out?', '로그아웃할까요?'], signOutGuestWarn: ['You are in guest mode. To come back to these items, enter your home ID on the first screen. Save it before you sign out:\n\n{code}\n\nWithout it, these items cannot be opened again.', '게스트 모드예요. 다시 보려면 첫 화면에서 집 ID를 입력하세요. 로그아웃하기 전에 저장해 두세요:\n\n{code}\n\n집 ID가 없으면 이 물품을 다시 열 수 없어요.'], copyId: ['Copy home ID', '집 ID 복사'], version: ['Preview version · November 2026', '미리보기 버전 · 2026년 11월'],
  required: ['required', '필수'], tipWhat: ['What is this?', '이게 뭔가요?'], calendar: ['Open calendar', '달력 열기'], errEmpty: ['Type something first.', '먼저 입력해 주세요.'], errFixRed: ['Check the fields marked in red.', '빨갛게 표시된 칸을 확인해 주세요.'],
  errCodeFormat: ['A home ID has 18 characters: digits and the letters a–f.', '집 ID는 숫자와 a–f 글자로 된 18자예요.'], errDateLive: ['This is not a real date. Format: {f}', '올바른 날짜가 아니에요. 형식: {f}'], errDateIncomplete: ['The date is not complete. Format: {f}', '날짜를 끝까지 입력해 주세요. 형식: {f}'],
  dateFormat: ['Date format', '날짜 형식'], dateFormatQ: ['How dates are typed and shown.', '날짜를 입력하고 표시하는 방식이에요.'],
  addManuallyBtn: ['Add item by hand', '직접 물품 추가'], moreDetailsSub: ['After opening, date type, replacement, notes…', '개봉 후 기간, 날짜 종류, 교체 주기, 메모…'], locationPlaceholder: ['e.g. top shelf, door, blue box', '예: 맨 위 칸, 문 쪽, 파란 상자'],
  clearOpened: ['Remove the opening date', '개봉일 지우기'], ownReminders: ['set for this item', '이 물품 전용'], changeReminders: ['Change reminders', '알림 변경'],
  remindLater: ['Remind me later', '나중에 다시 알림'], remindLaterQ: ['Remind me about “{name}”…', '“{name}” 다시 알림…'], snoozeNote: ['It leaves this list and comes back at that time.', '목록에서 잠시 사라졌다가 그 시간에 다시 나타나요.'], in1h: ['In 1 hour', '1시간 뒤'], tonight: ['Tonight at 21:00', '오늘 밤 9시'], tomorrowMorning: ['Tomorrow at 09:00', '내일 오전 9시'], in3days: ['In 3 days', '3일 뒤'], snoozeDone: ['I will remind you again {d}.', '{d}에 다시 알려 드릴게요.'], snoozedSection: ['Coming back later', '나중에 다시 알릴 물품'], snoozedUntil: ['comes back: {d}', '{d}에 다시 표시'], remindNow: ['Show it now', '지금 표시'],
  tip_code: ['A home ID lets you reopen the same inventory on another phone or after signing out. Find it under {settings} → Home ID, or ask someone who already uses the home to share it.', '집 ID를 입력하면 다른 휴대폰이나 로그아웃한 뒤에도 같은 집의 물품 목록을 열 수 있어요. {settings} → 집 ID에서 복사하거나, 이미 그 집을 쓰는 사람에게 받아 주세요.'],
  tip_category: ['A group for your items: a place (Fridge) or a kind (Medicine). Optional.', '물품을 묶는 그룹이에요. 장소(냉장고)나 종류(의약품) 모두 괜찮아요. 선택 사항.'], tip_qty: ['How many you have. “Used one” lowers it; at zero the item moves to the archive.', '가지고 있는 개수예요. “1개 사용”을 누르면 줄고, 0이 되면 보관함으로 옮겨져요.'], tip_unit: ['What you count in: pcs, cartons, bottles. Optional.', '세는 단위예요: 개, 팩, 병. 선택 사항.'],
  tip_date: ['The date printed on the package. Leave empty if there is none. If it shows only month and year, type just those: the last day of that month is used.', '포장에 인쇄된 날짜예요. 없으면 비워 두세요. 월과 연도만 있으면 그것만 입력하세요. 그 달의 마지막 날로 저장돼요.'], tip_pao: ['Some products say “use within N days after opening”. Copy that number here. The countdown starts when you mark the item as opened.', '“개봉 후 N일 이내 사용”이라고 적힌 제품이 있어요. 그 숫자를 적어 두면, 개봉했다고 표시할 때부터 계산해요.'], tip_openedOn: ['Only if it is already open. Otherwise leave empty and tap “Opened today” later.', '이미 개봉했을 때만 입력하세요. 아니면 비워 두고 나중에 “오늘 개봉”을 누르세요.'],
  tip_dateType: ['What the printed date means. “Use by”: do not use after it. “Best before”: quality drops after it. “Sell by”: the last day a shop may sell it. “Replace by”: for filters, batteries.', '인쇄된 날짜의 의미예요. 소비기한: 지나면 쓰지 않기. 품질유지기한: 지나면 품질 저하. 유통기한: 가게에서 팔 수 있는 마지막 날. 교체 예정일: 필터, 건전지 등.'], tip_estimated: ['Tick it when you are guessing the date, for example for home-made food.', '직접 만든 음식처럼 날짜를 어림잡았을 때 체크하세요.'], tip_madeOn: ['Production date, when the package shows it instead of an expiry date.', '기한 대신 제조일만 적혀 있을 때 입력하세요.'],
  tip_replace: ['For things you swap regularly (filters, toothbrush heads). “Replaced today” then sets the next date for you.', '정기적으로 바꾸는 물건(필터, 칫솔모)에 써요. “오늘 교체함”을 누르면 다음 날짜가 자동으로 정해져요.'], tip_location: ['A note on where it is inside the category, so others at home can find it. Optional.', '카테고리 안에서 어디에 있는지 적어 두면 가족이 찾기 쉬워요. 선택 사항.'], tip_low: ['Marks the item as nearly finished, so it shows under “Running low”.', '거의 다 써 간다고 표시해요. “부족” 목록에 나타나요.'],
  makeDefault: ['Use this reminder for all items by default', '이 알림을 모든 물품의 기본으로 사용'], madeDefault: ['Added to the home defaults. It applies to new items and to items without their own reminders.', '기본 알림에 추가했어요. 새 물품과 전용 알림이 없는 물품에 적용돼요.'], alreadyDefault: ['The same reminder is already a default.', '같은 알림이 이미 기본에 있어요.'],
  archive: ['Archive', '보관함'], archiveSub: ['Used up, thrown away and removed items', '다 쓰거나 버리거나 뺀 물품'], archiveEmpty: ['The archive is empty.', '보관함이 비어 있어요.'], moveToArchive: ['Move to archive', '보관함으로 옮기기'], archivedDone: ['“{name}” moved to the archive.', '“{name}”을(를) 보관함으로 옮겼어요.'], restore: ['Put back', '되돌려 놓기'], restoredDone: ['“{name}” is back in your list.', '“{name}”을(를) 목록에 되돌려 놓았어요.'],
  deleteForever: ['Delete forever', '완전히 삭제'], deleteForeverQ: ['Delete “{name}” forever?', '“{name}”을(를) 완전히 삭제할까요?'], deleteForeverBody: ['This cannot be undone.', '되돌릴 수 없어요.'], emptyArchive: ['Empty the archive', '보관함 비우기'], emptyArchiveQ: ['Delete everything in the archive forever? Items: {n}.', '보관된 물품 {n}개를 모두 완전히 삭제할까요?'], archiveEmptied: ['The archive is empty now.', '보관함을 비웠어요.'],
  arch_used: ['used up', '다 씀'], arch_wasted: ['thrown away', '버림'], arch_removed: ['removed', '목록에서 뺌'],
  scopeQ: ['Use this reminder as a default for…', '이 알림을 기본으로 사용할 대상…'], scopeBody: ['Choose which items get it.', '어떤 물품에 적용할지 고르세요.'], scopeRemember: ['Remember my choice and do not ask again', '이 선택을 기억하고 다시 묻지 않기'], scopeSetting: ['When you make one item’s reminder a default', '한 물품의 알림을 기본으로 만들 때'],
  scope_ask: ['Ask me every time', '매번 물어보기'], scope_new_and_empty: ['New items and items without reminders', '새 물품과 알림이 없는 물품'], scope_all: ['All items (added to their reminders)', '모든 물품 (기존 알림에 추가)'], scope_new: ['Only items added from now on', '지금부터 추가하는 물품만'],
  madeDefault_new_and_empty: ['Now a default for new items and items without their own reminders.', '새 물품과 전용 알림이 없는 물품의 기본 알림이 됐어요.'], madeDefault_all: ['Now a default, and added to {n} item{s} with their own reminders.', '기본 알림이 됐고, 전용 알림이 있는 물품 {n}개에도 추가했어요.'], madeDefault_new: ['Now a default for items added from now on.', '지금부터 추가하는 물품의 기본 알림이 됐어요.'],
  onlyNewSince: ['Only for items added since {d}', '{d} 이후 추가한 물품에만 적용'], isLinked: ['This reminder is a home default. If you change it here, you will be asked whether the default should change too.', '이 알림은 기본 알림이에요. 여기서 바꾸면 기본 알림도 바꿀지 물어봐요.'],
  tplChangeQ: ['Change the default too?', '기본 알림도 바꿀까요?'], tplChangeBody: ['You changed a reminder that is a home default. Changing the default also updates {n} other item{s} that got it.', '기본으로 쓰는 알림을 바꿨어요. 기본 알림을 바꾸면 이 알림을 받은 다른 물품 {n}개도 함께 바뀌어요.'], tplChangeYes: ['Change the default too', '기본 알림도 변경'], tplChangeNo: ['Only this item', '이 물품만'], tplChanged: ['The default was changed too.', '기본 알림도 바꿨어요.'],
  assistantMockNote: ['Local test: sample replies on this device, no AI.', '로컬 테스트: AI 없이 이 기기에서 예시 답변을 보여줘요.'],
  assistantLocalNote: ['Developer test: the assistant server on this computer answers, with the key from your .env.', '개발자 테스트: 이 컴퓨터의 도우미 서버가 .env의 키로 답해요.'],
  assistantLiveNote: ['Photos, messages and your recent items are sent to the AI service (POSTECH GenAI) to answer you.', '답변을 위해 사진·메시지와 최근 물품 목록이 AI 서비스(POSTECH GenAI)에 전달돼요.'],
  assistantMessage: ['Ask about your inventory', '재고에 대해 물어보세요'],
  assistantLimit: ['Daily assistant limit reached. Try again tomorrow.', '오늘 도우미 사용 한도에 도달했어요. 내일 다시 시도해 주세요.'],
  assistantUnavailable: ['The assistant could not answer. Try again or add the item by hand.', '도우미가 답하지 못했어요. 다시 시도하거나 물품을 직접 추가해 주세요.'],
  demoConfirmTitle: ['Save the example to your inventory?', '시연 물품을 내 재고에 저장할까요?'],
  demoConfirmPhoto: ['This example adds a carton of milk to your real inventory.', '이 예시는 내 재고에 우유를 추가해요.'],
  demoVoiceReview: ['I heard that you opened the milk today and it expires on {e}, and that you opened the eye drops yesterday. Save this to your inventory?', '우유는 오늘 개봉했고 소비기한은 {e}, 안약은 어제 개봉했다고 들었어요. 재고에 저장할까요?'],
  demoConfirmSave: ['Save example', '시연 물품 저장'],
  demoNote: ['Camera and microphone play prepared examples. You choose whether to save the example items.', '카메라·마이크 버튼은 미리 준비된 시연이에요. 예시 물품을 내 재고에 저장할지 선택할 수 있어요.'], demoIntro: ['See how adding by photo or by voice will work:', '사진이나 음성으로 추가하는 모습을 미리 보세요:'], demoPlayPhoto: ['Play the photo example', '사진 예시 보기'], demoPlayVoice: ['Play the voice example', '음성 예시 보기'],
  demoPhotoTag: ['Photo of a milk carton', '우유 팩 사진'], demoVoiceTag: ['Voice message', '음성 메시지'], typing: ['Assistant is typing', '도우미가 입력 중'], typingLater: ['Typing arrives with the real assistant', '직접 입력은 실제 도우미와 함께 열려요'], send: ['Send', '보내기'], clearChat: ['Clear chat', '대화 지우기'], viewItem: ['View {name}', '{name} 보기'], addBack: ['Add them back', '다시 추가'],
  demoPhotoUser: ['Please add the milk in this photo.', '이 사진에 있는 우유를 추가해 줘.'], demoPhotoQ: ['I found Seoul Milk. It was made on {m} and expires on {e}. The photo does not show when it was opened. When did you open it?', '서울우유를 확인했어요. 제조일은 {m}, 소비기한은 {e}이에요. 사진으로는 개봉일을 알 수 없어요. 언제 개봉하셨나요?'], demoAns2: ['I opened it two days ago', '이틀 전에 개봉했어'], demoAnsNo: ['It is not opened yet', '아직 개봉 안 했어'],
  demoPhotoDone: ['I added Seoul Milk to Food with {o} as the opening date. Made on {m}, expires on {e}.', '개봉일을 {o}로 기록하고 서울우유를 식품에 추가했어요. 제조일은 {m}, 소비기한은 {e}이에요.'], demoPhotoDoneClosed: ['I added Seoul Milk to Food, not opened yet. Made on {m}, expires on {e}. Tell me when you open it.', '서울우유를 미개봉으로 식품에 추가했어요. 제조일은 {m}, 소비기한은 {e}이에요. 개봉하면 알려 주세요.'],
  demoVoiceUser: ['Hello, please add milk that expires on {e} and that I opened today. Also, I opened the eye drops yesterday, please note that.', '안녕하세요. 소비기한이 {e}이고 오늘 개봉한 우유를 추가해 주세요. 그리고 안약은 어제 개봉했으니 개봉일을 수정해 주세요.'], demoVoiceDoneUpdated: ['I added the milk to Food: expires on {e}, opened on {t}. I set the opening date of your eye drops to {y}.', '우유를 식품에 추가했어요. 소비기한은 {e}, 개봉일은 {t}이에요. 기존 안약의 개봉일은 {y}로 수정했어요.'], demoVoiceDoneAdded: ['I added the milk to Food: expires on {e}, opened on {t}. You had no eye drops in the list, so I added them to First aid with {y} as the opening date. Tell me their expiry date and I will add it.', '우유를 식품에 추가했어요. 소비기한은 {e}, 개봉일은 {t}이에요. 목록에 안약이 없어서 구급약에 새로 추가하고 개봉일을 {y}로 기록했어요. 안약의 사용기한을 알려 주시면 함께 기록할게요.'],
  demoUndone: ['Undone. What I added is removed again, and what I changed is back as it was.', '되돌렸어요. 추가한 것은 다시 빼고, 바꾼 것은 원래대로 돌려놨어요.'], demoRedone: ['Done again.', '다시 처리했어요.'],
  demoFood: ['Food', '식품'], demoFirstAid: ['First aid', '구급약'], demoSeoulMilk: ['Seoul Milk', '서울우유'], demoMilk: ['Milk', '우유'], demoEyeDrops: ['Eye drops', '안약'], demoCarton: ['carton', '팩'], demoBottle: ['bottle', '개'],
  close: ['Close', '닫기'], hide: ['Hide', '숨기기'], seeAllPlain: ['View all', '모두 보기'], autoSaved: ['Changes are saved automatically.', '변경 사항은 자동으로 저장돼요.'], reminderSettings: ['Reminder settings', '알림 설정'],
  secLists: ['Lists', '목록'], secReminders: ['Reminders', '알림'], secHome: ['Home and family', '집과 가족'], secApp: ['App preferences', '앱 설정'],
  discardQ: ['Discard your changes?', '변경 사항을 버릴까요?'], discardBody: ['What you typed in this form will be lost.', '이 양식에 입력한 내용이 사라져요.'], discard: ['Discard', '버리기'], keepEditing: ['Keep editing', '계속 편집'],
  inNmin: ['In {n} minutes', '{n}분 뒤'], otherTime: ['Other time…', '직접 정하기…'], comesBackAt: ['Comes back: {d}.', '{d}에 다시 나타나요.'], errLater: ['Enter a whole number from 1 to {max} ({u}).', '1~{max} 사이의 정수를 입력해 주세요 ({u}).'],
  renamedDone: ['Renamed to “{name}”.', '“{name}”(으)로 이름을 바꿨어요.'], deletedCatKept: ['“{name}” was deleted. Items in it stay, without a category: {n}.', '“{name}”을(를) 삭제했어요. 안에 있던 물품 {n}개는 카테고리 없이 남아요.'], chatCleared: ['Chat cleared.', '대화를 지웠어요.'], backToDefaultsDone: ['This item uses the home defaults again.', '이 물품은 다시 기본 알림을 사용해요.'], layoutReset: ['Home is back to the default layout.', '홈 화면을 기본 배치로 되돌렸어요.'],
  pushTitle: ['Notifications on this device', '기기 푸시 알림'],
  push_available: ['Receive reminders even when the app is closed.', '앱을 닫아도 이 기기에서 알림을 받을 수 있어요.'],
  push_unconfigured: ['Notifications on devices are not configured yet. Check the Reminders tab for now.', '기기 푸시 알림을 준비 중이에요. 지금은 알림 탭에서 확인할 수 있어요.'],
  push_unsupported: ['This browser cannot receive phone notifications. On iPhone or iPad, add the app to your Home Screen and open it from there.', '이 브라우저에서는 기기 푸시 알림을 받을 수 없어요. iPhone·iPad에서는 홈 화면에 앱을 추가해 열어 주세요.'],
  push_blocked: ['Notifications are blocked. To receive them, allow this site in your browser settings.', '알림이 차단됐어요. 받으려면 브라우저 설정에서 이 사이트의 알림을 허용해 주세요.'],
  push_mock: ['Notifications on this device are off in the local preview.', '로컬 미리보기에서는 기기 푸시 알림을 보내지 않아요.'],
  statsTitle: ['Usage statistics', '사용 통계'], statsSub: ['Counts of what works and what fails, to improve the app. Never item names, your words or photos.', '앱을 개선하기 위해 잘 된 일과 실패한 일의 횟수만 보냅니다. 물건 이름, 입력한 내용, 사진은 보내지 않습니다.'],
  aiDatesSaved: ["Saved with dates: {names}.", "날짜와 함께 저장했어요: {names}."],
  pushTest: ["Test notification", "알림 테스트"],
  pushTestSub: ["Shows one notification now, made on this device, to check that this browser can display them.", "이 기기에서 바로 알림 하나를 표시해 이 브라우저가 알림을 보여 줄 수 있는지 확인합니다."],
  pushTestTitle: ["My home: test", "집기록: 테스트"],
  pushTestBody: ["If you see this, the device can show reminders.", "이 알림이 보이면 이 기기에서 알림을 표시할 수 있어요."],
  pushTestShown: ["Sent to the screen. If nothing appeared, open the notification log.", "화면에 보냈어요. 아무것도 안 보이면 알림 기록을 열어 보세요."],
  pushTestFailed: ["The browser refused to show it. Details are in the notification log.", "브라우저가 표시를 거부했어요. 자세한 내용은 알림 기록에 있어요."],
  pushStep_switch_on: ["switch turned on", "스위치 켬"],
  pushStep_switch_refused: ["switch: permission not given", "스위치: 권한을 받지 못함"],
  pushStep_switch_failed: ["switch failed:", "스위치 실패:"],
  pushStep_test_shown: ["test notification shown", "테스트 알림 표시"],
  pushStep_test_failed: ["test notification refused:", "테스트 알림 거부:"],
  pushNotKept: ['This browser said yes but did not keep the permission, so reminders cannot arrive here. Open the app in Chrome and turn notifications on there.', '이 브라우저가 허용했다고 답했지만 권한을 저장하지 않아 여기서는 알림을 받을 수 없어요. Chrome에서 앱을 열고 알림을 켜 주세요.'], pushStep_switch_not_kept: ['switch: the browser did not keep the permission', '스위치: 브라우저가 권한을 저장하지 않음'],
  undoPutBack: ['Undo: put it back', '되돌리기: 다시 꺼내 놓기'],
  secHelp: ['Help with problems', '문제 해결'],
  pushLog: ['Notification log', '알림 기록'], pushLogSub: ['What happened to the last reminders on this device.', '이 기기에서 최근 알림이 어떻게 됐는지 보여 줘요.'],
  pushLogDevice: ['{b} · {a} · permission: {p} · {on} · version {v}', '{b} · {a} · 권한: {p} · {on} · 버전 {v}'], perm_granted: ['allowed', '허용'], perm_denied: ['blocked', '차단'], perm_default: ['not asked yet', '아직 묻지 않음'], perm_prompt: ['not asked yet', '아직 묻지 않음'], perm_unsupported: ['not supported', '지원 안 됨'],
  pushLogApp: ['installed app', '설치한 앱'], pushLogTab: ['browser tab', '브라우저 탭'], pushLogSubOn: ['notifications on', '알림 켜짐'], pushLogSubOff: ['notifications off', '알림 꺼짐'],
  pushLogEmpty: ['No reminder has reached this device since the last update.', '마지막 업데이트 뒤로 이 기기에 도착한 알림이 없어요.'],
  pushLogListed: ['(on screen: {n})', '(화면에 표시: {n}개)'], pushLogCopied: ['Log copied.', '기록을 복사했어요.'], pushLogNoCopy: ['Could not copy the log.', '기록을 복사하지 못했어요.'],
  pushStep_received: ['reminder received', '알림 도착'], pushStep_shown: ['shown with buttons', '버튼과 함께 표시'], pushStep_shown_plain: ['shown without buttons', '버튼 없이 표시'],
  pushStep_failed: ['could not be shown:', '표시하지 못함:'], pushStep_opened: ['notification tapped', '알림을 누름'], pushStep_unreadable: ['received, but could not be read', '도착했지만 읽지 못함'],
  pushError: ['Could not change your notification settings. Try again.', '기기 푸시 알림 설정을 바꾸지 못했어요. 다시 시도해 주세요.'],
  pushNoAnswer: ['The permission request got no answer. Allow notifications for this app in your phone settings, or turn them on in the browser instead.', '권한 요청에 응답이 없어요. 휴대폰 설정에서 이 앱의 알림을 허용하거나, 브라우저에서 켜 주세요.'],
  itemNotHere: ['This item is not in the home that is open here. A notification can be for another home, or for another browser where you use the app.', '여기서 열린 집에는 이 물품이 없어요. 알림이 다른 집이나, 이 앱을 쓰는 다른 브라우저의 것일 수 있어요.'],
  pushIsOff: ['Notifications are off on this device, so reminders show only inside the app.', '이 기기의 푸시 알림이 꺼져 있어서 알림이 앱 안에서만 보여요.'], pushTurnOn: ['Turn on', '켜기'], pushIsOn: ['Notifications are on for this device.', '이 기기에서 푸시 알림을 받고 있어요.'],
  inAppNotice: ['Check expiry and shopping reminders here. Notifications on this device are managed in Settings.', '기한과 구매 알림을 여기서 확인해요. 기기 알림은 설정에서 관리할 수 있어요.'],
  purchaseReminders: ['Shopping reminders', '구매 알림'],
  plannedPurchases: ['Upcoming shopping reminders', '예정된 구매 알림'],
  purchaseReminderAt: ['Reminder to buy: {d}', '{d}에 구매 알림'],
  purchaseScheduled: ['Shopping reminder saved.', '구매 알림을 저장했어요.'],
  buyTomorrow: ['Remind me to buy tomorrow at 09:00', '내일 오전 9시에 구매 알림'],
  openedTodayNote: ['opened today', '오늘 개봉'], nothingNowLater: ['Nothing right now. {n} reminder{s} put off until later.', '지금은 없어요. 나중으로 미룬 알림이 {n}개 있어요.'], warnPastDate: ['This date passed {n} day{s} ago. Is it right?', '{n}일 전에 지난 날짜예요. 맞게 입력했나요?'],
  purchaseRemind: ['Remind me to buy it', '구매 알림 받기'], errFutureTime: ['Choose a date and time that are still ahead.', '아직 지나지 않은 날짜와 시간을 골라 주세요.'],
  rebuyTitle: ['Buy “{name}” again?', '“{name}”을(를) 다시 살까요?'],
  openShopping: ['Open shopping list', '장보기 목록 열기'],
  skip: ['Skip', '건너뛰기'],
  uncheckToEdit: ['Uncheck a purchase before editing it.', '구매 완료를 해제하면 항목을 수정할 수 있어요.'],
  editShoppingEntry: ['Edit shopping item', '장보기 항목 수정'],
  shopQuantityMinus: ['Decrease quantity for {name}', '{name} 수량 줄이기'],
  shopQuantityPlus: ['Increase quantity for {name}', '{name} 수량 늘리기'],
  shopQuantityConflict: ['The shopping list changed. Try adjusting the quantity again.', '장보기 목록이 바뀌었어요. 수량을 다시 조절해 주세요.'],
  shopDecimalLimit: ['Use up to two decimal places.', '소수점 아래 두 자리까지 입력해 주세요.'],
  shoppingSub: ['Ticking an entry adds it to your stock', '체크하면 재고에 더해져요'], addToBuy: ['Add something to buy', '살 것 추가'], bought: ['Bought', '구매 완료'],
};
const LANGUAGES = { en: 'en-GB', ko: 'ko-KR', ru: 'ru-RU' };
export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGES);
const supported = (value) => SUPPORTED_LANGUAGES.includes(value);
const browserLang = (navigator.language || '').split('-')[0];
const savedLang = localStorage.getItem('ht-lang');
let lang = supported(savedLang) ? savedLang : supported(browserLang) ? browserLang : 'en';
export const getLang = () => lang;
export const getLocale = () => LANGUAGES[lang];
export function setLang(l) { if (!supported(l)) return; lang = l; try { localStorage.setItem('ht-lang', l); } catch { /* private mode */ } }
export function t(key, vars = {}, forLang = lang) {
  const pair = TEXT[key];
  if (!pair) return key;
  const value = forLang === 'ru' ? RUSSIAN[key] ?? pair[0] : pair[forLang === 'ko' ? 1 : 0];
  const text = value.replace(/\{(\w+)\}/g, (_, k) => (k === 's' ? (Number(vars.n) === 1 ? '' : 's') : vars[k] ?? ''));
  return forLang === 'ko' ? josa(text) : text;
}
// Korean particles depend on the last sound of the word before them: 우유를, 물을. Texts write both ("을(를)"), and here
// the right one is kept when that word ends in Hangul or a digit; after Latin letters both stay, as the sound is unknown.
const JOSA = { '을(를)': ['을', '를'], '이(가)': ['이', '가'], '은(는)': ['은', '는'], '과(와)': ['과', '와'], '(으)로': ['으로', '로'] };
const DIGIT_FINAL = { 0: 21, 1: 8, 2: 0, 3: 16, 4: 0, 5: 0, 6: 1, 7: 8, 8: 8, 9: 0 }; // 영 일 이 삼 사 오 육 칠 팔 구: final consonant
export function josa(text) {
  return text.replace(/([^\s“”"'’‘「」『』()\]\[])([”"'’」』)\]]*)(을\(를\)|이\(가\)|은\(는\)|과\(와\)|\(으\)로)/g, (all, ch, close, mark) => {
    const code = ch.charCodeAt(0);
    const final = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 : /\d/.test(ch) ? DIGIT_FINAL[ch] : null;
    if (final === null) return all;
    const [withFinal, without] = JOSA[mark];
    const pick = mark === '(으)로' ? (final === 0 || final === 8 ? without : withFinal) : final ? withFinal : without;
    return ch + close + pick;
  });
}
// Date formats people can choose in Settings. order = which part comes first, sep = the separator.
export const DATE_FORMATS = { 'ymd.': ['ymd', '.'], 'ymd-': ['ymd', '-'], 'dmy.': ['dmy', '.'], 'dmy/': ['dmy', '/'], 'mdy/': ['mdy', '/'] };
const guessFormat = () => { const l = navigator.language || ''; return /^(ko|ja|zh|hu|lt)/.test(l) ? 'ymd.' : /^en-US/.test(l) ? 'mdy/' : /^(ru|de|uk|pl|cs|fi|nb|tr)/.test(l) ? 'dmy.' : 'dmy/'; };
let dateFormat = DATE_FORMATS[localStorage.getItem('ht-date')] ? localStorage.getItem('ht-date') : guessFormat();
export const getDateFormat = () => dateFormat;
export function setDateFormat(f) { if (!DATE_FORMATS[f]) return; dateFormat = f; try { localStorage.setItem('ht-date', f); } catch { /* private mode */ } }
const LEN = { y: 4, m: 2, d: 2 };
export function fmtDate(isoDate, f = dateFormat) { const [y, m, d] = isoDate.split('-'); const [order, sep] = DATE_FORMATS[f]; return [...order].map((k) => ({ y, m, d }[k])).join(sep); }
export function datePlaceholder(f = dateFormat) { const [order, sep] = DATE_FORMATS[f]; return [...order].map((k) => ({ y: 'YYYY', m: 'MM', d: 'DD' }[k])).join(sep); }
// Puts the separators in while digits are typed: 13122026 -> 13.12.2026
// Month and year only ("03/2027", "2027.03"): six digits that cannot be the start of a real date in this format
// are read as month and year, and the date is the last day of that month.
function monthYear(digits) {
  const [order, sep] = DATE_FORMATS[dateFormat];
  if (digits.length !== 6) return null;
  const yearFirst = order[0] === 'y', y = yearFirst ? digits.slice(0, 4) : digits.slice(2), m = yearFirst ? digits.slice(4) : digits.slice(0, 2);
  if (+m < 1 || +m > 12 || +y < 1990 || +y > 2099) return null;
  return { state: 'ok', monthOnly: true, iso: `${y}-${m}-${String(new Date(+y, +m, 0).getDate()).padStart(2, '0')}`, text: yearFirst ? `${y}${sep}${m}` : `${m}${sep}${y}` };
}
export function maskDate(raw) {
  const [order, sep] = DATE_FORMATS[dateFormat];
  const six = raw.replace(/\D/g, ''), my = monthYear(six);
  // Day first: "05.2026" would be shown as "05.20.26", which is no date at all; show it as month and year.
  if (my && order[0] === 'd' && +six.slice(2, 4) > 12) return my.text;
  let digits = raw.replace(/\D/g, '').slice(0, 8), out = '';
  for (const k of order) { if (!digits) break; const part = digits.slice(0, LEN[k]); digits = digits.slice(LEN[k]); out += part + (part.length === LEN[k] && k !== order[2] ? sep : ''); }
  return raw.length < out.length && out.endsWith(sep) ? out.slice(0, -1) : out; // lets Backspace remove a separator
}
// 'ok' with the ISO date, 'partial' while still being typed, or 'bad' when it can no longer become a real date.
export function dateState(text) {
  const [order] = DATE_FORMATS[dateFormat];
  let digits = text.replace(/\D/g, '');
  if (/[^\d./\- ]/.test(text) || digits.length > 8) return { state: 'bad' };
  const my = monthYear(digits);
  if (my) return my;
  const p = {};
  for (const k of order) { p[k] = digits.slice(0, LEN[k]); digits = digits.slice(LEN[k]); }
  const full = (k) => p[k].length === LEN[k];
  if (full('m') && (+p.m < 1 || +p.m > 12)) return { state: 'bad' };
  if (full('d') && (+p.d < 1 || +p.d > 31)) return { state: 'bad' };
  if (full('y') && (+p.y < 1990 || +p.y > 2099)) return { state: 'bad' };
  if (!(full('y') && full('m') && full('d'))) return { state: 'partial' };
  const dt = new Date(+p.y, +p.m - 1, +p.d);
  if (dt.getMonth() !== +p.m - 1 || dt.getDate() !== +p.d) return { state: 'bad' }; // 31 April, 30 February…
  return { state: 'ok', iso: `${p.y}-${p.m}-${p.d}` };
}
export function fmtDateTime(v) { const d = new Date(v); const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return d.toLocaleDateString(getLocale(), { weekday: 'short' }) + ' ' + fmtDate(day) + ', ' + d.toLocaleTimeString(getLocale(), { hour: '2-digit', minute: '2-digit', hour12: false }); }
export const KEYS = Object.keys(TEXT);
