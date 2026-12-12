#!/usr/bin/env python3
"""Generate fact-only docs from git history and code. Every file says it was extracted automatically."""
import os, re, subprocess, sys, collections
REPO = sys.argv[1]; os.chdir(REPO)
def git(*a): return subprocess.run(['git', *a], capture_output=True, text=True).stdout
HEADREF = git('rev-parse', '--short', 'origin/main').strip()
BASE = 'origin/main'
NAME = {'Namheon Kim': 'Namheon Kim', 'hanazi8282-maker': 'Namheon Kim', 'anthony-chibis': 'Antonina Chibisova', 'Antonina': 'Antonina Chibisova', 'pbeomsoon': 'Beomsoon Park', 'Park, Beom Soon': 'Beomsoon Park', 'dlafk': 'Jihan Im', 'Claude': 'Claude Code 세션 (커밋 작성자 이름이 Claude로 남음)'}
AREA = {'push': 'platform', 'pwa': 'platform', 'db': 'platform', 'dev': 'platform', 'platform': 'platform', 'ui': 'design', 'onboarding': 'design', 'navigation': 'design', 'i18n': 'design', 'design': 'design', 'chat': 'api-ai', 'assistant': 'api-ai', 'api-ai': 'api-ai', 'inventory': 'inventory', 'shopping': 'inventory', 'reminders': 'inventory', 'household': 'inventory', 'app': 'inventory'}
def slug(s, n=60):
    s = re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-'); return s[:n].strip('-') or 'commit'
def head(title, typ, area, summ, note, ev='', related=()):
    h = ['---', f'title: {title}', 'date: 2026-12-12', 'author: Namheon Kim', f'area: {area}', f'type: {typ}', 'status: final', f'summary_en: {summ}']
    if ev: h.append(f'event_date: {ev}')
    h += ['related: [' + ', '.join(related) + ']', '---', '', f'# {title}', '', note, '']
    return '\n'.join(h) + '\n'
def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8').write(text.rstrip('\n') + '\n')
I18N = {}
for m in re.finditer(r"(\w+): \['((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\]", git('show', BASE + ':app/js/i18n.js')): I18N[m.group(1)] = (m.group(2), m.group(3))
NOTE_GIT = '> **기록 방식:** Git 기록(`main`, 커밋 `' + HEADREF + '` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.'

# ---------- pull requests ----------
merges = [l.split('|') for l in git('log', BASE, '--merges', '--format=%H|%ad|%an|%s', '--date=short').splitlines()]
PR_OF = {}; PRS = []
for H, d, an, s in merges:
    m = re.match(r'Merge pull request #(\d+) from [^/]+/(.+)', s)
    if not m: continue
    commits = git('log', f'{H}^1..{H}^2', '--no-merges', '--format=%h').split()
    for c in commits: PR_OF.setdefault(c, m.group(1))
    PRS.append(dict(n=int(m.group(1)), branch=m.group(2), date=d, by=an, H=H, commits=commits))
FINDING = {26: '12/12 문서 소급 정리 (Namheon)', 11: '사용성 테스트 2회차 1번 (Chrome에서 카메라 선택 없음)', 12: '2회차 8번 (음성이 쉼에서 끊김, 녹음 표시 없음)', 13: '2회차 2번 (푸시 켜기를 찾기 어려움)', 14: '12/8 참여자 의견 (물품 추가에서 도우미가 안 보임)', 15: '2회차 4번, 5번 (집 ID 위치, 도우미가 앱을 모름)', 16: '12/11 요청 목록 3번 (사진 여러 장)', 17: '2회차 3번 ("나중에 알림"을 찾지 못함)', 18: '12/8, 12/11 APK 요청', 20: '2회차 12번 (장보기 알림 시각 변경 불가)', 22: '2회차 6번, 7번 (예상 기한 표시, 과거 날짜 경고)', 25: '12/7 메모 (키보드가 답을 가림)', 10: '12/7 메모 (장보기 목록에 안 들어감, 대화가 사라짐)', 9: '12/6 한도 메시지', 8: '12/5 ~ 12/6 사용성 테스트를 위해 AI 켜기', 7: '11/30 분담 3번 (실제 AI 연결)', 6: '11/30 분담 2번 (UI 디자인), 11/30 파일럿 테스트 발견', 5: '11/30 회의 뒤 추가된 일 (푸시 알림)'}

# ---------- commits ----------
rows = [l.split('|', 3) for l in git('log', BASE, '--no-merges', '--reverse', '--format=%h|%ad|%an|%s', '--date=short').splitlines()]
CDOC = {}
for h, d, an, s in rows: CDOC[h] = f'docs/commits/{d}_{h}_{slug(s, 48)}.md'
for idx, (h, d, an, s) in enumerate(rows):
    body = '\n'.join(l for l in git('show', '-s', '--format=%b', h).splitlines() if not re.match(r'\s*(co-authored-by|signed-off-by|claude-session):', l, re.I) and '@' not in l and 'claude.ai/' not in l).strip()
    num = [l.split('\t') for l in git('show', '--numstat', '--format=', h).splitlines() if l.strip()]
    status = dict((l.split('\t')[-1], l.split('\t')[0]) for l in git('show', '--name-status', '--format=', h).splitlines() if l.strip())
    m = re.match(r'(\w+)(?:\(([\w-]+)\))?: (.*)', s)
    kind, scope = (m.group(1), m.group(2) or '') if m else ('', '')
    paths = [n[2] for n in num]
    area = AREA.get(scope) or ('api-ai' if any('assistant' in p for p in paths) else 'platform' if any(p.startswith(('supabase/', 'app/sw.js', 'scripts/', 'tests/')) for p in paths) else 'design' if any(p.endswith(('.css', 'i18n.js', 'i18n-ru.js')) for p in paths) else 'inventory' if any(p.startswith('app/') for p in paths) else 'team')
    funcs = collections.OrderedDict()
    for f in ('app/js/app.js', 'app/js/api.js', 'supabase/functions/assistant/logic.js', 'supabase/functions/assistant/index.ts', 'app/sw.js'):
        if f in paths:
            for hm in re.finditer(r'^@@ [^@]+ @@ ?(.*)$', git('show', '--format=', h, '--', f), re.M):
                fm = re.search(r'(?:function\s+|const\s+)(\w+)', hm.group(1))
                if fm: funcs.setdefault(f, []).append(fm.group(1))
    keys = []
    if 'app/js/i18n.js' in paths:
        for km in re.finditer(r"^\+.*?(\w+): \['((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\]", git('show', '--format=', h, '--', 'app/js/i18n.js'), re.M):
            keys.append((km.group(1), km.group(2), km.group(3)))
    ins = sum(int(n[0]) for n in num if n[0].isdigit()); dele = sum(int(n[1]) for n in num if n[1].isdigit())
    pr = PR_OF.get(h)
    L = ['## 한눈에', '| 항목 | 값 |', '|---|---|', f'| 커밋 | `{h}` ({idx + 1}번째 / 전체 {len(rows)}개) |', f'| 날짜 | {d} |', f'| 작성자 | {NAME.get(an, an)} |']
    if kind: L.append(f'| 종류 | `{kind}`' + (f', 범위 `{scope}`' if scope else '') + ' |')
    L.append(f'| 크기 | 파일 {len(num)}개, +{ins}줄 / -{dele}줄 |')
    if pr: L.append(f'| 들어간 PR | #{pr} |')
    L += ['', '## 커밋 메시지 (원문)', '```', s] + ([''] + body.splitlines() if body else []) + ['```', '', '## 바뀐 파일', '| 파일 | 변화 | + | - |', '|---|---|---|---|']
    ST = {'A': '새 파일', 'M': '수정', 'D': '삭제'}
    for a, b, p in num[:40]: L.append(f'| `{p}` | {ST.get(status.get(p, "M")[0], "이름 변경")} | {a} | {b} |')
    if len(num) > 40: L.append(f'\n그 밖에 {len(num) - 40}개 파일. 전체 목록은 `git show --stat {h}`로 볼 수 있습니다.')
    if funcs:
        L += ['', '## 건드린 함수 (diff의 위치 표시에서 읽음)']
        for f, fs in funcs.items(): L.append(f'- `{f}`: ' + ', '.join(f'`{x}`' for x in list(dict.fromkeys(fs))[:14]))
    if keys:
        L += ['', '## 추가되거나 바뀐 화면 문구', '| 키 | 영어 | 한국어 |', '|---|---|---|']
        for k, e, ko in keys[:20]: L.append(f'| `{k}` | {e[:90].replace("|", "/")} | {ko[:70].replace("|", "/")} |')
        if len(keys) > 20: L.append(f'\n그 밖에 {len(keys) - 20}개.')
    tags = []
    if any(p.startswith('supabase/migrations/') for p in paths): tags.append('DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.')
    if any(p.startswith('tests/') for p in paths): tags.append('자동 검사 파일이 함께 바뀌었습니다.')
    if 'app/sw.js' in paths: tags.append('서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.')
    docs = [p for p in paths if p.endswith('.md')]
    if docs: tags.append('문서가 함께 들어갔습니다: ' + ', '.join(f'`{p}`' for p in docs[:6]) + (' 등' if len(docs) > 6 else ''))
    if not docs and not kind == 'docs': tags.append('이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.')
    L += ['', '## 살펴볼 점'] + ['- ' + x for x in tags]
    prev = rows[idx - 1] if idx else None; nxt = rows[idx + 1] if idx + 1 < len(rows) else None
    L += ['', '## 앞뒤 커밋']
    if prev: L.append(f'- 이전: `{prev[0]}` {prev[3]}')
    if nxt: L.append(f'- 다음: `{nxt[0]}` {nxt[3]}')
    rel = ['docs/commits/README.md'] + ([f'docs/pull-requests/pr-{int(pr):02d}.md'] if pr else [])
    write(CDOC[h], head(f'커밋 {h}: {s[:70]}', 'implementation', area, f'Fact sheet for commit {h} ({d}): {s[:120]}', NOTE_GIT, d, rel) + '\n'.join(L))
# index
by = collections.Counter(NAME.get(r[2], r[2]).split(' (')[0] for r in rows)
L = ['`main`의 병합 아닌 커밋 하나에 문서 하나입니다. 과정 문서 없이 들어간 변경(특히 12/3 ~ 12/4 재디자인과 웹 푸시, 11/25 ~ 11/30 새 앱의 첫 버전)을 사실 수준에서 따라갈 수 있게 하려는 것입니다.', '', '## 무엇이 들어 있나', '커밋 메시지 원문, 바뀐 파일과 줄 수, 건드린 함수, 추가된 화면 문구, 들어간 PR, 앞뒤 커밋.', '', '## 무엇이 들어 있지 않나', '왜 그렇게 고쳤는지에 대한 설명은 커밋 메시지에 있는 만큼만 있습니다. 작성자 본인의 설명이 필요한 부분은 해당 작성자가 덧붙여야 합니다.', '', '## 작성자별', '| 작성자 | 커밋 수 |', '|---|---|'] + [f'| {k} | {v} |' for k, v in by.most_common()] + ['', '## 날짜순 목록', '| 날짜 | 커밋 | 메시지 |', '|---|---|---|'] + [f'| {d} | [`{h}`]({os.path.basename(CDOC[h])}) | {s[:80].replace("|", "/")} |' for h, d, an, s in rows]
write('docs/commits/README.md', head('commits 폴더 안내와 전체 목록', 'guide', 'team', 'Index of the per-commit fact sheets generated from the git history of main.', NOTE_GIT, '', ['docs/pull-requests/README.md']) + '\n'.join(L))

# ---------- PR docs ----------
PRS.sort(key=lambda p: p['n'])
for p in PRS:
    stat = [l.split('\t') for l in git('diff', '--numstat', f'{p["H"]}^1...{p["H"]}^2').splitlines() if l.strip()]
    ins = sum(int(x[0]) for x in stat if x[0].isdigit()); dele = sum(int(x[1]) for x in stat if x[1].isdigit())
    docs = [x[2] for x in stat if x[2].endswith('.md')]
    info = {h: (d, an, s) for h, d, an, s in rows}
    authors = list(dict.fromkeys(NAME.get(info[c][1], info[c][1]).split(' (')[0] for c in p['commits'] if c in info))
    L = ['## 한눈에', '| 항목 | 값 |', '|---|---|', f'| 번호 | #{p["n"]} |', f'| 브랜치 | `{p["branch"]}` |', f'| 병합일 | {p["date"]} |', f'| 병합한 계정 | {NAME.get(p["by"], p["by"])} |', f'| 커밋 작성자 | {", ".join(authors) or "(병합 커밋만)"} |', f'| 크기 | 커밋 {len(p["commits"])}개, 파일 {len(stat)}개, +{ins}줄 / -{dele}줄 |']
    if p['n'] in FINDING: L.append(f'| 이어진 배경 | {FINDING[p["n"]]} |')
    L += ['', '## 포함된 커밋 (오래된 것부터)']
    for c in reversed(p['commits']):
        if c in info: L.append(f'- [`{c}`](../commits/{os.path.basename(CDOC[c])}) {info[c][0]} {info[c][2]}')
    if not p['commits']: L.append('- main 쪽과 겹치지 않는 고유 커밋이 없습니다 (이미 다른 경로로 main에 들어간 커밋들).')
    L += ['', '## 가장 많이 바뀐 파일', '| 파일 | + | - |', '|---|---|---|']
    for a, b, f in sorted(stat, key=lambda x: -(int(x[0]) if x[0].isdigit() else 0))[:10]: L.append(f'| `{f}` | {a} | {b} |')
    L += ['', '## 함께 들어온 문서']
    L += [f'- `{d}`' for d in docs] if docs else ['- 없음. 이 PR의 과정은 커밋 메시지와 이 문서 묶음으로만 남아 있습니다.']
    L += ['', '## 확인되지 않은 것', '- PR의 설명 글, 리뷰 의견, 승인 여부는 GitHub 웹에만 있고 Git 기록에는 없어 이 문서에 없습니다.', '- 병합 뒤 실제 기기에서 확인했는지는 Git 기록으로 알 수 없습니다.']
    write(f'docs/pull-requests/pr-{p["n"]:02d}.md', head(f'PR #{p["n"]}: {p["branch"]}', 'implementation', 'team', f'Fact sheet for pull request #{p["n"]} ({p["branch"]}), merged {p["date"]}.', NOTE_GIT, p['date'], ['docs/pull-requests/README.md', 'docs/commits/README.md']) + '\n'.join(L))
L = ['`main`에 병합 커밋으로 남은 PR 하나에 문서 하나입니다.', '', '| PR | 브랜치 | 병합일 | 커밋 | 배경 |', '|---|---|---|---|---|'] + [f'| [#{p["n"]}](pr-{p["n"]:02d}.md) | `{p["branch"]}` | {p["date"]} | {len(p["commits"])} | {FINDING.get(p["n"], "")} |' for p in PRS] + ['', '## 여기에 없는 PR', '- #3 (`feat: add the Supabase web app`)은 하나의 커밋으로 합쳐져(squash) 들어가 병합 커밋이 없습니다. 커밋 문서에 있습니다.', '- 번호가 비는 PR(#1, #2, #4, #24 등)은 main의 병합 기록에 없습니다. 닫혔거나 다른 방식으로 처리된 것으로 보이며 Git 기록만으로는 알 수 없습니다.', '', '## 읽는 법', '각 문서의 "이어진 배경"은 사용성 테스트 발견이나 회의 결정 중 이 PR과 대응되는 것을 `docs/research/usability-findings-tracker.md`에서 옮긴 것입니다.']
write('docs/pull-requests/README.md', head('pull-requests 폴더 안내와 전체 목록', 'guide', 'team', 'Index of the per-pull-request fact sheets generated from the merge commits on main.', NOTE_GIT, '', ['docs/commits/README.md', 'docs/guides/branch-and-pr-workflow.md']) + '\n'.join(L))
print('commits', len(rows), 'prs', len(PRS))
