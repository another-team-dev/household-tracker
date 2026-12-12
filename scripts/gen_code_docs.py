#!/usr/bin/env python3
"""Generate per-screen, per-API-method, per-prototype-operation and per-migration docs from the code on main."""
import os, re, subprocess, sys
REPO = sys.argv[1]; os.chdir(REPO)
def git(*a): return subprocess.run(['git', *a], capture_output=True, text=True).stdout
HEADREF = git('rev-parse', '--short', 'origin/main').strip()
def kebab(x): return re.sub(r'(?<!^)([A-Z])', r'-\1', x).lower()
def read(p): return git('show', 'origin/main:' + p)
def head(title, typ, area, summ, note, related=()):
    return '\n'.join(['---', f'title: {title}', 'date: 2026-12-12', 'author: Namheon Kim', f'area: {area}', f'type: {typ}', 'status: final', f'summary_en: {summ}', 'related: [' + ', '.join(related) + ']', '---', '', f'# {title}', '', note, '']) + '\n'
def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8').write(text.rstrip('\n') + '\n')
NOTE = '> **기록 방식:** `main` 브랜치(커밋 `' + HEADREF + '`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.'
I18N = {}
for m in re.finditer(r"(\w+): \['((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\]", read('app/js/i18n.js')): I18N[m.group(1)] = (m.group(2), m.group(3))
app = read('app/js/app.js').split('\n')

# ---------- screens ----------
SCREENS = {
 'vWelcome': ('welcome', '첫 화면', '(로그인 전)', '로그인하지 않은 사람이 보는 화면. 계정 없이 시작, Google(준비 중), 집 ID로 열기.'),
 'vOnboarding': ('onboarding', '온보딩', '(새 게스트)', '새 게스트에게 네 단계로 앱을 소개. 건너뛸 수 있고 단계가 브라우저에 기억됨.'),
 'vHome': ('home', '홈', '#/home', '확인이 필요한 물품, 장보기, 분류, 최근 추가, 부족한 것을 구역별로 보여 줌. 구역 순서는 사용자별 설정.'),
 'vItems': ('items', '물품 목록', '#/items', '전체 또는 한 분류의 물품 목록. 필터와 검색.'),
 'vItem': ('item', '물품 상세', '#/item/<id>', '물품 하나의 날짜, 개봉 상태, 알림, 동작 버튼.'),
 'vEdit': ('edit', '물품 추가·수정 양식', '#/edit', '물품을 손으로 넣거나 고치는 양식. 일부 칸은 "자세히"를 열어야 보임.'),
 'vReminders': ('reminders', '알림 규칙 편집', '#/reminders', '물품의 알림 또는 집 기본 알림을 편집.'),
 'vAlerts': ('alerts', '알림 목록', '#/alerts', '지금 확인이 필요한 물품과 때가 된 구매 알림. 하단 탭 "알림".'),
 'vAssistant': ('assistant', '도우미 채팅', '#/assistant', '사진, 음성, 글로 물품을 추가·수정하는 AI 채팅.'),
 'vMore': ('more', '설정', '#/more', '집과 가족(집 ID), 앱 설정(언어, 날짜 형식, 푸시), 보관함 등으로 가는 화면.'),
 'vShopping': ('shopping', '장보기 목록', '#/shopping', '살 것 목록. 체크하면 산 것으로 처리.'),
 'vArchive': ('archive', '보관함', '#/archive', '다 쓰거나 버리거나 뺀 물품. 되살리거나 완전히 삭제.'),
 'vCustomize': ('customize', '홈 구성', '#/customize', '홈 화면 구역의 순서와 숨김을 바꿈.'),
 'vCategories': ('categories', '분류 관리', '#/categories', '분류를 만들고 고치고 지움.'),
}
starts = {m.group(2): n for n, l in enumerate(app) for m in [re.match(r'(async )?function (\w+)', l)] if m}
order = sorted(starts.items(), key=lambda x: x[1])
for fn, (slug, ko, route, purpose) in SCREENS.items():
    a = starts[fn]; b = next((n for f, n in order if n > a), len(app))
    body = '\n'.join(app[a:b])
    keys = list(dict.fromkeys(re.findall(r"t\('(\w+)'", body)))
    acts = list(dict.fromkeys(re.findall(r'data-act="(\w+)"', body)))
    links = list(dict.fromkeys(re.findall(r'href="(#/[a-z]+)', body)))
    helpers = [h for h in dict.fromkeys(re.findall(r'\b(nav|top|card|itemRow|empty|pill|floating|infoBtn|langSwitch|seg|pushNotice|pushSettings|aiComposer|shoppingRow|purchaseRow|ruleSummary|field|textCtl|dateCtl|quickBtns|listFor|onboardingPreview)\(', body))]
    L = ['## 역할', purpose, '', '## 위치', f'- 주소: `{route}`', f'- 함수: `{fn}` (`app/js/app.js` {a + 1} ~ {b}번째 줄, {b - a}줄)', '', f'## 이 화면이 쓰는 문구 ({len(keys)}개 중 일부)', '| 키 | 영어 | 한국어 |', '|---|---|---|']
    shown = [k for k in keys if k in I18N][:22]
    for k in shown: L.append(f'| `{k}` | {I18N[k][0][:70].replace("|", "/")} | {I18N[k][1][:50].replace("|", "/")} |')
    dyn = [k for k in keys if k not in I18N]
    if dyn: L.append(f'\n사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): ' + ', '.join(f'`{k}`' for k in dyn[:8]))
    L += ['', '## 누를 수 있는 동작 (`data-act`)', (', '.join(f'`{x}`' for x in acts) if acts else '이 함수 안에 직접 적힌 동작 이름은 없습니다. 공통 조각이 만드는 버튼을 씁니다.')]
    L += ['', '## 여기서 갈 수 있는 곳', (', '.join(f'`{x}`' for x in links) if links else '직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).')]
    L += ['', '## 쓰는 공통 조각', (', '.join(f'`{x}()`' for x in helpers) if helpers else '없음')]
    L += ['', '## 고칠 때', '- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.', '- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.', '- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.']
    write(f'docs/design/screens/{slug}.md', head(f'화면: {ko} ({fn})', 'guide', 'design', f'The {slug} screen: purpose, route, strings, actions and links, extracted from app.js.', NOTE, ['docs/architecture/screens-and-routes.md', 'docs/design/screens/README.md']) + '\n'.join(L))
L = ['화면 하나에 문서 하나입니다. 전체 지도는 `docs/architecture/screens-and-routes.md`에 있습니다.', '', '| 화면 | 주소 | 함수 | 문서 |', '|---|---|---|---|'] + [f'| {ko} | `{route}` | `{fn}` | [{slug}.md]({slug}.md) |' for fn, (slug, ko, route, p) in SCREENS.items()] + ['', '## 문서에 있는 것', '역할, 코드 위치, 화면에 나오는 문구(영어·한국어), 누를 수 있는 동작 이름, 이동할 수 있는 곳, 쓰는 공통 조각.', '', '## 문서에 없는 것', '화면 캡처, 시각 디자인의 이유. 재디자인의 의도는 담당자(Beomsoon)의 설명이 필요합니다.']
write('docs/design/screens/README.md', head('screens 폴더 안내', 'guide', 'design', 'Index of the per-screen documents.', NOTE, ['docs/architecture/screens-and-routes.md']) + '\n'.join(L))

# ---------- client api methods ----------
api = read('app/js/api.js').split('\n')
a = next(n for n, l in enumerate(api) if l.startswith('async function supabaseApi')); b = next(n for n, l in enumerate(api) if l.startswith('function mockApi'))
DESC = {
 'user': ('지금 로그인한 사용자를 돌려줍니다. 없으면 null.', '앱 시작, 집 ID로 열기 전 확인'),
 'signInGuest': ('익명(게스트) 사용자로 로그인합니다.', '"계정 없이 시작", 집 ID로 열 때 로그인이 없으면'),
 'signOut': ('로그아웃합니다.', '설정 화면'),
 'households': ('내가 구성원인 집 목록을 역할과 함께, 최근 참여 순으로 돌려줍니다.', '`enter()`가 첫 번째 집을 엽니다'),
 'rpc': ('DB 함수를 이름으로 부릅니다.', '`create_household`, `join_household`'),
 'select': ('한 테이블에서 한 집의 모든 행을 읽습니다.', '`load()`가 물품, 분류, 규칙, 장보기를 읽을 때'),
 'insert': ('한 줄을 추가하고 저장된 행을 돌려받습니다.', '물품, 분류, 규칙, 장보기, 활동 기록 추가'),
 'update': ('한 줄을 id로 수정하고 수정된 행을 돌려받습니다.', '물품 고치기, 보관, 미루기, 집 이름 바꾸기'),
 'remove': ('한 줄을 id로 지웁니다.', '완전히 삭제, 규칙 삭제, 되돌리기에서 추가분 삭제'),
 'updatePendingShopping': ('아직 안 산 장보기 항목만, 수량이 예상과 같을 때만 수정합니다. 아니면 null.', '장보기 목록의 수량 조절, 가족이 동시에 고칠 때의 안전장치'),
 'removePendingShopping': ('아직 안 산 장보기 항목만 지웁니다. 아니면 null.', '장보기 목록에서 빼기'),
 'insertItems': ('물품 여러 개를 한 번에 추가합니다.', '도우미가 여러 물품을 추가할 때'),
 'askAssistant': ('도우미에게 요청을 보냅니다. 실행 위치(로컬 서버, Supabase 함수)는 설정에 따라 갈리고, 오류에는 화면이 설명할 코드를 붙입니다.', '`askAI()`'),
 'savePushSubscription': ('이 기기의 푸시 구독을 저장합니다. 같은 주소면 덮어씁니다.', '`push.js`의 `subscribeToPush()`'),
 'removePushSubscription': ('이 기기의 푸시 구독을 지웁니다.', '`push.js`의 `unsubscribeFromPush()`'),
 'settings': ('사용자 설정 한 줄을 읽습니다. 없으면 null.', '`enter()`가 홈 구성을 읽을 때'),
 'saveSettings': ('사용자 설정을 저장합니다. 없으면 만들고 있으면 고칩니다.', '언어, 날짜 형식, 홈 구성, 기본 알림 범위 저장'),
}
mock = '\n'.join(api[b:])
block = api[a:b]; names = []
for n, l in enumerate(block):
    m = re.match(r'    async (\w+)\((.*?)\) \{', l)
    if not m: continue
    name, args = m.group(1), m.group(2)
    end = n
    if not l.rstrip().endswith('},'):
        end = next(k for k in range(n + 1, len(block)) if block[k].startswith('    },'))
    code = '\n'.join(x[4:] for x in block[n:end + 1])
    used = len(re.findall(r'\bapi\.' + name + r'\(', '\n'.join(app)))
    desc, where = DESC[name]; names.append((name, desc))
    L = ['## 하는 일', desc, '', '## 부르는 법', f'`api.{name}({args})`', '', '## 주로 쓰이는 곳', f'{where}. `app/js/app.js`에서 `api.{name}(`이 {used}번 나옵니다' + ('.' if used else ' (다른 파일에서 부름).'), '', '## Supabase 구현 (코드 그대로)', '```js', code, '```', '', '## mock 구현', ('`?mock` 모드에도 같은 이름의 메서드가 있어 DB 없이 동작합니다.' if re.search(r'async ' + name + r'\(', mock) else '**mock 구현에는 이 메서드가 없습니다.** `?mock` 모드에서 이 기능을 쓰는 화면은 동작하지 않거나 건너뜁니다.'), '', '## 실패할 때', ('화면이 설명할 수 있도록 오류에 `code`(`ai_unreachable`, `ai_missing`, `ai_error`)와 `assistantLimit`을 붙여 던집니다.' if name == 'askAssistant' else 'Supabase가 오류를 돌려주면 그 메시지로 `Error`를 던집니다. 화면에서는 `run()`과 `friendly()`가 사용자 문장으로 바꿉니다.'), '', '## 권한', '브라우저의 공개 키로 부르므로 DB의 행 수준 보안이 그대로 적용됩니다. 자기 집(또는 자기 자신)의 행만 읽고 쓸 수 있습니다.']
    write(f'docs/api/client/{kebab(name)}.md', head(f'클라이언트 API: api.{name}()', 'api', 'platform', f'The api.{name}() method of app/js/api.js: purpose, callers, Supabase implementation and mock counterpart.', NOTE, ['docs/architecture/data-access-layer.md', 'docs/api/client/README.md']) + '\n'.join(L))
L = ['`app/js/api.js`의 메서드 하나에 문서 하나입니다. 전체 설명은 `docs/architecture/data-access-layer.md`.', '', '| 메서드 | 하는 일 |', '|---|---|'] + [f'| [`{n}`]({kebab(n)}.md) | {d} |' for n, d in names] + ['', '## 규칙', '- 화면 코드(`app.js`)는 Supabase를 직접 부르지 않고 이 메서드만 씁니다.', '- 새 메서드를 더하면 Supabase 구현과 mock 구현 **둘 다**에 넣습니다. 한쪽에만 있으면 자동 검사(`?mock`)에서 드러나지 않는 차이가 생깁니다.']
write('docs/api/client/README.md', head('api/client 폴더 안내', 'guide', 'platform', 'Index of the per-method documents for the browser data interface.', NOTE, ['docs/architecture/data-access-layer.md']) + '\n'.join(L))

# ---------- prototype operations ----------
gs = read('apps-script/Code.gs').split('\n')
fstart = {m.group(1): n for n, l in enumerate(gs) for m in [re.match(r'function (\w+)\(', l)] if m}
forder = sorted(fstart.values())
def fbody(name):
    a = fstart[name]; b = next((x for x in forder if x > a), len(gs)); return a, b, '\n'.join(gs[a:b])
OPS = {'enter': ('initializeWorkspace_', '입력한 ID로 작업 공간을 정하고 상태를 읽어 돌려줍니다. 앱에 들어올 때 처음 부릅니다.'), 'bootstrap': ('refreshReminders_', '현재 상태를 다시 읽고 알림을 새로 계산해 돌려줍니다.'), 'chat': ('chatRequest_', '도우미에게 메시지(글, 첨부)를 보냅니다.'), 'chatDemo': ('chatDemo_', '미리 정해 둔 답으로 동작하는 시연용 대화입니다.'), 'chatConfirm': ('chatConfirm_', '도우미가 제안한 변경을 승인해 적용합니다.'), 'chatCancel': ('chatCancel_', '도우미가 제안한 변경을 취소합니다.'), 'clearChat': ('clearChat_', '대화 기록을 지웁니다.'), 'saveItem': ('saveItem_', '물품을 추가하거나 수정합니다.'), 'saveCategory': ('saveCategory_', '분류를 추가하거나 수정합니다.'), 'deletePreview': ('deletionPreview_', '지우기 전에 무엇이 함께 지워지는지 미리 보여 줍니다.'), 'deleteCommit': ('deleteCommit_', '미리 보기에서 확인한 삭제를 실행합니다.'), 'quickAction': ('quickAction_', '물품의 빠른 동작(사용, 교체 등)을 처리합니다.'), 'undo': ('undo_', '직전 변경을 되돌립니다.'), 'shoppingAdd': ('shoppingAdd_', '장보기 목록에 항목을 추가합니다.'), 'shoppingToggle': ('shoppingToggle_', '장보기 항목을 체크하거나 해제합니다.'), 'shoppingDelete': ('shoppingDelete_', '장보기 항목을 지웁니다.'), 'dismissNotification': (None, '알림을 닫습니다.'), 'settings': ('settings_', '설정을 저장합니다.'), 'seedExamples': ('seedExamples_', '예시 물품을 채워 넣습니다.'), 'supportSend': ('supportSend_', '개발자에게 문의를 보냅니다. 공유 웹 앱에서는 쓸 수 없다고 응답합니다.')}
a0, b0, apibody = fbody('api')
NEW = {'enter': '`join_household` 또는 자동 `create_household` 뒤 `load()`', 'bootstrap': '`load()`', 'chat': '`assistant` Edge Function', 'chatDemo': '`?mock&assistant`의 정해진 답', 'chatConfirm': '없어짐: 바로 저장 + 되돌리기', 'chatCancel': '없어짐: 되돌리기', 'clearChat': '브라우저의 대화 기록 지우기', 'saveItem': '`api.insert` / `api.update` (`items`)', 'saveCategory': '`api.insert` / `api.update` (`categories`)', 'deletePreview': '없어짐: 분류를 지워도 물품은 남도록 구조를 바꿈', 'deleteCommit': '보관함으로 옮기기, "완전히 삭제"는 별도 확인', 'quickAction': '`patchItem`, `archiveItem`', 'undo': '화면의 되돌리기(이전 값 복원)', 'shoppingAdd': '`api.insert` (`shopping_entries`)', 'shoppingToggle': '`updatePendingShopping`', 'shoppingDelete': '`removePendingShopping`', 'dismissNotification': '`items.snoozed_until`, 알림 화면', 'settings': '`user_settings`', 'seedExamples': '새 앱에는 없음 (온보딩으로 대체, `TO VERIFY`)', 'supportSend': '새 앱에는 없음'}
for op, (helper, desc) in OPS.items():
    lines = [(a0 + n + 1, l.strip()) for n, l in enumerate(gs[a0:b0]) if f"operation === '{op}'" in l]
    L = ['## 하는 일', desc, '', '## 부르는 법', f"`google.script.run`으로 `api('{op}', args)`", '', '## `api()` 안에서의 분기 (코드 그대로)', '```js'] + [f'// {n}번째 줄\n{l[:230]}' for n, l in lines] + ['```']
    if helper and helper in fstart:
        ha, hb, hbody = fbody(helper)
        codes = list(dict.fromkeys(re.findall(r"fail_\('(\w+)'", hbody)))
        msgs = list(dict.fromkeys(re.findall(r'bilingual_\("([^"]{4,80})"', hbody)))[:6]
        calls = [c for c in dict.fromkeys(re.findall(r'\b(\w+_)\(', hbody)) if c != helper and c in fstart and c not in ('fail_', 'bilingual_', 'text_')][:12]
        L += ['', '## 처리하는 함수', f'`{helper}()` (`apps-script/Code.gs` {ha + 1} ~ {hb}번째 줄, {hb - ha}줄)', '', '## 이 함수가 부르는 다른 함수', (', '.join(f'`{c}()`' for c in calls) if calls else '없음'), '', '## 낼 수 있는 오류 코드', (', '.join(f'`{c}`' for c in codes) if codes else '이 함수 안에서 직접 내는 오류 코드는 없습니다.')]
        if msgs: L += ['', '## 사용자에게 보이는 오류 문구 (한국어, 코드 그대로)'] + [f'- "{m}"' for m in msgs]
    else:
        L += ['', '## 처리하는 함수', '`api()` 안에서 직접 처리합니다.']
    inside = any('locked_' in gs[k] for k in range(a0, lines[0][0])) if lines else False
    L += ['', '## 공통 동작', '- 요청마다 `requestId`가 필요하고, 같은 `requestId`가 다시 오면 저장해 둔 결과를 그대로 돌려줍니다(중복 실행 방지). `enter`, `chat`, `supportSend`, `bootstrap`은 이 확인보다 앞에서 처리됩니다.', '- 대부분의 동작은 전역 잠금(`locked_`) 안에서 전체 상태를 읽고(`load_`) 다시 씁니다(`save_`). 감사 문서 A3의 원인입니다.', '', '## 새 앱에서는', NEW[op]]
    write(f'docs/prototype/operations/{kebab(op)}.md', head(f"프로토타입 동작: api('{op}')", 'api', 'platform', f"The '{op}' operation of the Apps Script prototype: dispatch, handler, errors and its counterpart in the new app.", NOTE.replace('`main` 브랜치(커밋 `' + HEADREF + '`)의 코드', '`apps-script/Code.gs`(v1.3.3)'), ['docs/prototype/overview.md', 'docs/prototype/operations/README.md']) + '\n'.join(L))
L = ['프로토타입의 서버 동작 20가지를 하나씩 정리했습니다. `TEAM_GUIDE_v2.md` 6.4의 "이미 있는 것을 문서화" 과제에 해당합니다.', '', '| 동작 | 하는 일 | 새 앱에서 |', '|---|---|---|'] + [f'| [`{op}`]({kebab(op)}.md) | {d} | {NEW[op]} |' for op, (h, d) in OPS.items()] + ['', '## 주의', '"하는 일"은 동작 이름과 처리 함수의 코드를 읽고 쓴 한 줄 설명입니다. 인자와 응답의 정확한 모양은 각 문서의 코드 인용과 `apps-script/Code.gs`를 보세요.']
write('docs/prototype/operations/README.md', head('prototype/operations 폴더 안내', 'guide', 'platform', 'Index of the twenty server operations of the Apps Script prototype.', NOTE, ['docs/prototype/overview.md']) + '\n'.join(L))

# ---------- migrations ----------
PURP = {'20261125000001': '새 앱의 바탕. 집, 구성원, 분류, 물품, 알림 규칙, 알림, 푸시 구독, 장보기, 활동 기록과 접근 규칙.', '20261125000002': '사용자별 설정(홈 구성, 언어).', '20261125000003': '"나중에 알림"과 날짜 형식.', '20261125000004': '보관함, 기본 알림의 연결과 적용 범위.', '20261203072919': '도우미 하루 사용량 한도.', '20261204083116': '장보기 항목의 구매 알림 시각.', '20261204083117': '웹 푸시 전송 장부와 보낼 알림을 고르는 함수.', '20261204130552': '교체형 물품의 설치 예정일.', '20261204130554': '화면 언어에 러시아어 허용.'}
files = [f for f in git('ls-tree', '--name-only', 'origin/main', 'supabase/migrations/').split() if f.endswith('.sql')]
rows = []
for f in files:
    sql = read(f); base = os.path.basename(f); num = base.split('_')[0]
    st = []
    for pat, lab in ((r'create table public\.(\w+)', '테이블 생성'), (r'alter table public\.(\w+)\s+add column (\w+)', '열 추가'), (r'alter table public\.(\w+)\s+add constraint (\w+)', '제약 추가'), (r'alter table public\.(\w+)\s+drop constraint (\w+)', '제약 제거'), (r'create (?:or replace )?function public\.(\w+)', '함수 생성'), (r'create (?:unique )?index (\w+)', '인덱스 생성'), (r'create trigger (\w+)', '트리거 생성')):
        for m in re.finditer(pat, sql): st.append((lab, '.'.join(m.groups())))
    pol = len(re.findall(r'create policy', sql)); gr = len(re.findall(r'^grant ', sql, re.M)); rv = len(re.findall(r'^revoke ', sql, re.M))
    comments = [l[3:].strip() for l in sql.split('\n') if l.startswith('-- ') and not set(l[3:]) <= set('-')][:5]
    hist = [l.split('|') for l in git('log', 'origin/main', '--follow', '--format=%h|%ad|%an|%s', '--date=short', '--', f).splitlines()]
    L = ['## 목적', PURP[num], '', '## 파일', f'`{f}` ({len(sql.splitlines())}줄)', '', '## 파일 머리의 설명 (원문)'] + [f'> {c}' for c in comments] + ['', '## 하는 일', '| 종류 | 대상 |', '|---|---|'] + [f'| {a} | `{b}` |' for a, b in st]
    L += ['', f'행 수준 보안 정책 {pol}개, 권한 부여(`grant`) {gr}줄, 권한 회수(`revoke`) {rv}줄.', '', '## 이 파일을 건드린 커밋', '| 날짜 | 커밋 | 작성자 | 메시지 |', '|---|---|---|---|'] + [f'| {d} | `{h}` | {an} | {s[:70]} |' for h, d, an, s in hist]
    L += ['', '## 되돌릴 때', '되돌리는 스크립트(down migration)는 저장소에 없습니다. 되돌리려면 반대 동작을 하는 새 마이그레이션을 써야 합니다.', '', '## 적용 순서', '파일 이름 앞의 숫자 순서대로 적용합니다. 프런트엔드를 올리기 **전에** 먼저 적용합니다 (README).']
    write(f'docs/data-model/migrations/{base[:-4]}.md', head(f'마이그레이션: {base}', 'implementation', 'platform', f'What the migration {base} creates and changes, extracted from the SQL.', NOTE, ['docs/data-model/migrations-history.md', 'docs/data-model/README.md']) + '\n'.join(L))
    rows.append((base, PURP[num]))
write('docs/data-model/migrations/README.md', head('data-model/migrations 폴더 안내', 'guide', 'platform', 'Index of the per-migration documents.', NOTE, ['docs/data-model/migrations-history.md']) + '\n'.join(['SQL 파일 하나에 문서 하나입니다. 시간순 이야기는 `docs/data-model/migrations-history.md`에 있습니다.', '', '| 파일 | 목적 |', '|---|---|'] + [f'| [{b}]({b[:-4]}.md) | {p} |' for b, p in rows] + ['', '## 새 마이그레이션을 쓸 때', '- 이미 적용된 파일은 고치지 않고 새 파일을 추가합니다.', '- 새 테이블에는 RLS를 켜고 권한을 명시적으로 줍니다 (이 프로젝트는 자동 권한 부여가 꺼져 있음).', '- mock 구현(`app/js/api.js`)이 흉내 내는 규칙이면 그쪽도 함께 고칩니다.']))
print('ok')
