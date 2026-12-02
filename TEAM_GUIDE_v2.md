# Team Guide v2: Claude Code writes the documentation for you (GitHub website only)
# 팀 가이드 v2: Claude Code가 문서(.md)를 자동으로 써서 GitHub에 올려요 (GitHub는 웹사이트만 사용)

> **Fastest way: paste this whole file into Claude. PART C at the bottom tells Claude to set everything up. / 가장 빠른 방법: 이 파일 전체를 Claude에게 붙여 넣으세요. 맨 아래 PART C가 Claude에게 설정을 지시해요.**
> PART A = English (below). PART B = 한국어 (search "PART B"). PART C = Claude instructions.
> The starter-kit files in PART A section 4 are used by both languages. Copy them exactly as written.
> 4번의 스타터 키트 파일은 영어/한국어 공통이에요. 그대로 복사해서 쓰세요.

---

# PART A — ENGLISH

## Contents
1. The one rule
2. How it works
3. One-time setup (website only)
4. The starter kit (files to create once)
5. Daily routine for every teammate
6. Prompts to copy
7. File names and document types
8. Rules for four people working at once
9. Counting, quality and safety
10. Troubleshooting
11. Checklists

---

## 1. The one rule

**You give Claude Code the task. Claude Code does the work AND writes every report as a `.md` file, commits it, and pushes it to GitHub. Nobody writes reports by hand.**

What changed from v1: no GitHub Desktop, no manual file creation on the website, no terminal.
The GitHub website is used only for three things: creating your account, accepting the invitation, and pressing **Merge** on a pull request. Everything else happens in **Claude Code on the web** (https://claude.ai/code), where Claude runs Git for you.

---

## 2. How it works

```
You (browser) ──task──> Claude Code on the web (claude.ai/code)
                          │  reads CLAUDE.md  (the rules: "document everything")
                          │  writes code  +  docs/*.md  (prompt, plan, decisions, bugs, API, tests, session log)
                          │  Stop hook checks: "code changed but no session log?"  -> sends Claude back to write it
                          ▼
                    commits + pushes to a branch on GitHub
                          ▼
              you press "Create PR"  ->  a teammate presses "Merge" on github.com
                          ▼
              main now has the code AND the docs; the next session starts from it
```

Three layers keep documentation automatic:
1. **`CLAUDE.md`** is the rulebook Claude reads at the start of every session (main mechanism).
2. **A Stop hook** is a small script that blocks Claude from finishing if code changed but no session log exists (safety net).
3. **The `/wrapup` command** makes Claude finish all missing documents on demand.

If a hook does not run in your cloud session, `CLAUDE.md` still works on its own. Check once in the first test (section 3.5).

---

## 3. One-time setup (website only)

### 3.1 Everyone: GitHub account and invitation
1. Go to https://github.com → **Sign up**. Verify your email.
2. Send your **GitHub username** to the repository owner.
3. The owner adds you: repository → **Settings → Collaborators → Add people** (or invites you to the organization).
4. Open your email and click **Accept invitation**. Without this, nothing can be saved.

### 3.2 Everyone: Claude Code on the web
1. Go to https://claude.ai/code and sign in with your Claude account.
2. **Plan requirement:** cloud sessions need a paid plan (Pro, Max, Ultra or Team). **The free plan cannot use them.** Our team is on the free plan, so read section 12 first: it explains who runs sessions and the free fallback.
3. Follow the onboarding: **connect GitHub** by authorizing the **Claude GitHub App**, then choose the team repository. Onboarding also creates a **Default** environment; keep it.
4. Start a session, pick the repository, and type a prompt. The cloud machine clones the repo, works, and pushes branches. Your GitHub password never enters the session.

### 3.3 Owner only: let the Claude GitHub App reach the repository
1. When the app asks which repositories to allow, select the team repository. The repository is on a personal account, so the owner can install the app directly (no organization approval needed).
2. Check on github.com: repository → **Settings → GitHub Apps** shows the Claude app.
3. Check on claude.ai/code that the repository appears in the list. If not, see section 10.

### 3.4 Owner only: bootstrap the starter kit (once)
1. Open claude.ai/code, choose the repository, and start a session.
2. Paste the **Bootstrap prompt** (section 6.1) together with all the files from section 4.
3. When Claude finishes, check the changes list. It should contain only the starter-kit files.
4. Click **Create PR**, then on github.com click **Merge pull request → Confirm merge**.
5. **Teammates must wait until this merge is done.** Sessions clone the default branch, so before the merge they would not see `CLAUDE.md`.

### 3.5 First test (everyone, 5 minutes)
Prompt: `I am <yourname>. Create docs/guides/<yourname>-first-test.md explaining in 10 lines how I will use Claude Code for this project. Follow CLAUDE.md.`
Expected: Claude creates a prompt log, a session log and the guide file, commits, and pushes. If the session log is missing and Claude tries to stop, the hook will send it back to write one. That proves the hook works. If not, `CLAUDE.md` alone must still make Claude write it; tell the owner either way.

---

## 4. The starter kit (create these files once)

Paste each file exactly. Folder paths are part of the file name.

### 4.1 `CLAUDE.md` (repository root)

````
# Household Tracker: rules for Claude (read first, every session)

## What this repository is
Household Tracker (집기록) is a Google Apps Script web app (src/Code.gs, src/Index.html, src/appsscript.json) that stores data in Google Sheets. Four teammates work here; some are new to Git. Work areas: platform | inventory | api-ai | design.
You cannot run Apps Script in this environment. Check syntax with `node --check` on a copy, and list what the human must test.

## Prime directive: documentation is part of every task
The team does not write reports by hand. You write them while you work, from facts in this conversation and the code. Never invent facts. Mark anything uncertain "TO VERIFY".

### At the start of a task
1. Make sure you are on the session branch and up to date. Never work on main.
2. If unknown, ask once: who is the author (name) and which area is this task in.
3. Create docs/prompts/YYYY-MM-DD_<area>_<topic>.md containing the user's request quoted exactly, the goal, and constraints.
4. For anything bigger than a small fix, write docs/plans/YYYY-MM-DD_<area>_<topic>.md first and wait for approval.

### While working
5. Every decision made: docs/decisions/YYYY-MM-DD_<area>_<topic>.md (context, options, decision, consequences).
6. Every error solved: docs/bugs/YYYY-MM-DD_<area>_<topic>.md (symptom, root cause confirmed vs suspected, fix, how verified).
7. Any API change: one file per operation in docs/api/<operation>.md. Update the existing file, do not duplicate it.

### Before you finish (mandatory)
8. docs/sessions/YYYY-MM-DD_<area>_<topic>.md: objective, prompts in order, what was produced, problems and fixes, open questions, next steps.
9. docs/implementation/YYYY-MM-DD_<area>_<topic>.md for every feature or fix built.
10. docs/tests/YYYY-MM-DD_<area>_<topic>.md: a checklist of what the human must verify. Never claim something was tested if it was not run.
11. Create or append docs/members/<author>/YYYY-MM-DD_daily-log.md (done today, Claude sessions, blockers, tomorrow).
12. Commit in small logical commits (code and docs separately) with messages like `docs(api): add enter operation spec` or `feat(inventory): handle duplicate items`. Push the session branch. Tell the user to press Create PR. Never merge to main yourself.

## Writing rules for every .md file
- Start with this header, all fields filled:
  ---
  title: short clear title
  date: YYYY-MM-DD
  author: name
  area: platform | inventory | api-ai | design
  type: prompt | plan | decision | session | implementation | bug | test | api | meeting | research | guide
  status: draft | final
  summary_en: one English sentence
  related: [paths of related files]
  ---
- Write the body in Korean (keep technical terms in English).
- Real content only: at least 5 meaningful lines. No empty, duplicate or padding files. Create a document type only if there was something real to record.
- If a file name already exists, do not overwrite another person's file: add -2 to the new name.
- Link related documents with relative paths.
- Prefer MANY SMALL focused files over one big file: one file per API operation, per screen, per decision, per bug, per test checklist. Split big documents by topic (each part still has real content).

## Safety
- Never write secrets in any file or commit: API keys, tokens, passwords, OAuth secrets, SPREADSHEET_ID, private user IDs, personal data. Refer to Script Property names only.
- Do not edit shared files unless the user asks: README.md, CLAUDE.md, .claude/*, docs/00-overview/*, scripts/*.
- Never force-push. Never delete or rewrite other people's documents.
- Before the final reply, run `python3 scripts/count_docs.py` and report the markdown count.
````

### 4.2 `.claude/settings.json`

````
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/require_docs.py"
          }
        ]
      }
    ]
  }
}
````

### 4.3 `.claude/hooks/require_docs.py` (tested: 7 of 7 test cases passed)

````
#!/usr/bin/env python3
"""Stop hook (safety net): do not let Claude finish if work changed
but no session log was written. CLAUDE.md is the main rule; this only backs it up."""
import json
import subprocess
import sys


def run(*args):
    r = subprocess.run(args, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


try:
    data = json.load(sys.stdin)
except Exception:
    data = {}

# Never loop: if Claude is already continuing because of this hook, let it stop.
if data.get("stop_hook_active"):
    sys.exit(0)

changed = set()
for line in run("git", "status", "--porcelain", "-uall").splitlines():
    if len(line) > 3:
        changed.add(line[3:].split(" -> ")[-1].strip().strip('"'))
for base in ("origin/main", "origin/master"):
    out = run("git", "diff", "--name-only", base + "...HEAD")
    if out:
        changed.update(p.strip() for p in out.splitlines() if p.strip())
        break

work = [p for p in changed if not p.startswith("docs/")]
session_logs = [p for p in changed if p.startswith("docs/sessions/") and p.endswith(".md")]

if work and not session_logs:
    sys.stderr.write(
        "Documentation missing. Before finishing, follow CLAUDE.md: write the session log in "
        "docs/sessions/ (YYYY-MM-DD_area_topic.md) plus any decision, implementation, bug or "
        "api docs that apply, then commit them. Changed files without docs: "
        + ", ".join(sorted(work)[:10]) + "\n"
    )
    sys.exit(2)
sys.exit(0)
````

What it does: if any file outside `docs/` changed (uncommitted, or committed on this branch) and no `docs/sessions/*.md` file is among the changes, it sends Claude back with a message. It never blocks twice in a row. Pure Q&A sessions (no file changes) pass.

### 4.4 `.claude/commands/wrapup.md` (the `/wrapup` command)

````
---
description: Write every missing document for this session, then commit and push
---
Follow the "Before you finish" section of CLAUDE.md now.
1. List which documents already exist for this session (prompt, plan, decisions, bugs, api, session, implementation, tests, daily log).
2. Create every missing document that has real content to record. Do not create padding.
3. Run python3 scripts/count_docs.py and show the result.
4. Commit in logical commits, push the session branch, and tell me to press Create PR.
5. Finish with a 5-line summary: what we built, what docs were written, what I must test myself.
````

### 4.5 `scripts/count_docs.py` (tested)

````
#!/usr/bin/env python3
"""Count the markdown files in this repo: total, per docs/ folder, per author.
Read-only. Run:  python3 scripts/count_docs.py
Warns about files that look empty (fewer than 5 non-blank lines)."""
import collections
import os
import re

SKIP = {".git", "node_modules", ".claude"}
total = 0
by_folder = collections.Counter()
by_author = collections.Counter()
thin = []

for dirpath, dirnames, filenames in os.walk("."):
    dirnames[:] = [d for d in dirnames if d not in SKIP]
    for name in filenames:
        if not name.endswith(".md"):
            continue
        path = os.path.join(dirpath, name)
        total += 1
        parts = os.path.relpath(path, ".").split(os.sep)
        by_folder[parts[1] if parts[0] == "docs" and len(parts) > 2 else parts[0]] += 1
        try:
            text = open(path, encoding="utf-8").read()
        except Exception:
            text = ""
        match = re.search(r"^author:\s*(.+)$", text[:800], re.M)
        by_author[match.group(1).strip() if match else "(no author in header)"] += 1
        if sum(1 for line in text.splitlines() if line.strip()) < 5:
            thin.append(os.path.relpath(path, "."))

print("Total markdown files:", total)
print("\nBy folder:")
for key, value in sorted(by_folder.items()):
    print("  %-28s %d" % (key, value))
print("\nBy author:")
for key, value in sorted(by_author.items()):
    print("  %-28s %d" % (key, value))
if thin:
    print("\nThin files (under 5 lines). Expand them or merge them:")
    for path in thin:
        print("  -", path)
````

### 4.6 Folders (Claude creates them in the bootstrap session)

```
src/                      Code.gs, Index.html, appsscript.json (the app code, copied from Apps Script)
docs/00-overview/         vision, scope, glossary, roadmap (owner edits)
docs/prompts/             what we asked Claude
docs/plans/               plans before building
docs/decisions/           why we chose X
docs/sessions/            one log per Claude session
docs/implementation/      how each feature or fix was built
docs/api/                 one file per API operation
docs/bugs/                every error and its fix
docs/tests/               checklists and reports
docs/design/              screens, copy (KO/EN), accessibility
docs/meetings/            meeting notes
docs/research/            interviews and market notes
docs/guides/              how-to guides for teammates
docs/members/<name>/      each person's daily logs
scripts/                  count_docs.py
.claude/                  settings.json, hooks/, commands/
```
Each folder gets a short real `README.md` (5 to 10 lines saying what belongs there and which file-name format to use).

---

## 5. Daily routine for every teammate (about 3 minutes of your own work)

1. **Open** https://claude.ai/code → choose the repository → start a **new session** for each separate task.
2. **Prompt** (section 6): say your name, your area, and the task. Example: `I am Minji, area: design. Task: improve the empty state on the home screen. Follow CLAUDE.md.`
3. **Steer and answer.** Claude plans first for bigger tasks. Approve the plan, answer its questions, and when the work is done type **`/wrapup`**.
4. **Review.** Open the **Changes** card and skim the list: code files plus `docs/...md` files. Click **Create PR**.
5. **Merge.** On github.com the PR page has **Merge pull request → Confirm merge**. Another teammate can do this. After the merge everyone's next session sees your work and docs.

Rule of thumb: **one task = one session = one PR.** Small PRs merge without conflicts.

---

## 6. Prompts to copy

### 6.1 Bootstrap prompt (owner, once)
```
Create the following files exactly as written and commit them on this session branch: CLAUDE.md, .claude/settings.json, .claude/hooks/require_docs.py, .claude/commands/wrapup.md, scripts/count_docs.py. [paste all files from section 4 here]
Then create the folders listed in section 4.6, each with a short real README.md (5-10 lines). Create src/ with a README.md explaining that Code.gs, Index.html and appsscript.json will be copied there. Do not create any other files. Push and tell me to press Create PR.
```

### 6.2 Normal feature or fix
```
I am <name>, area: <platform | inventory | api-ai | design>. Task: <what you want>. Follow CLAUDE.md: write the prompt log first, plan if it is more than a small fix, then do the work and all the documentation.
```

### 6.3 Plan only
```
I am <name>, area: <...>. Write only a plan in docs/plans/ for: <idea>. Include problem, user story, scope in/out, numbered steps, risks, definition of done. Do not write code until I approve.
```

### 6.4 One-time "document what already exists" (high value)
```
I am <name>, area: api-ai. Read src/Code.gs and document every api() operation, one file per operation in docs/api/, plus docs/api/_overview.md and docs/api/error-codes.md. Facts from the code only; mark uncertain items TO VERIFY. No secrets.
```
Other backfill ideas, one session each: data model, date and expiry rules, reminder rules, Index.html screens, AI system prompt explained line by line, trigger list, Script Properties names (names only), deployment steps (/dev vs /exec) and the permission problem we solved.

### 6.5 Wrap-up
Type `/wrapup`. If the command does not appear, paste: `Follow "Before you finish" in CLAUDE.md now: write every missing doc, run scripts/count_docs.py, commit, push, and summarize.`

### 6.6 Weekly retrospective (owner)
```
Read docs/sessions/ and docs/decisions/ from the last 7 days and write docs/meetings/<date>_weekly-retro.md: what shipped, what slowed us down, best prompts, three improvements, per-person document counts from scripts/count_docs.py.
```

---

## 7. File names and document types

Name: `YYYY-MM-DD_area_short-topic.md` (lowercase English, digits, hyphens; Korean text is fine inside the file). Areas: `platform`, `inventory`, `api-ai`, `design`.

| Type | Folder | Created when | Core sections |
|---|---|---|---|
| prompt | docs/prompts | start of every task | exact request, goal, constraints |
| plan | docs/plans | any task bigger than a small fix | problem, scope, steps, risks, done criteria |
| decision | docs/decisions | each decision | context, options, decision, consequences |
| bug | docs/bugs | each error solved | symptom, root cause, fix, verification |
| api | docs/api | an operation is added or changed | request, response, errors, side effects |
| implementation | docs/implementation | each feature or fix | what, files touched, how it works, how to test |
| test | docs/tests | end of each task | checklist for the human |
| session | docs/sessions | end of each session | objective, prompts, outputs, problems, next steps |
| daily log | docs/members/<name> | each working day | done, sessions, blockers, tomorrow |

---

## 8. Rules for four people working at once

- **One task = one session = one branch.** Claude Code creates the branch; you only press Create PR and Merge.
- **Unique file names** (date + area + topic) mean different PRs rarely touch the same file.
- **Never edit shared files in a normal session:** `README.md`, `CLAUDE.md`, `.claude/*`, `scripts/*`, `docs/00-overview/*`. Only the owner changes them, in a dedicated session.
- **Merge small PRs quickly** (the same day). Old branches cause conflicts.
- **Conflict on a PR?** On the PR page click **Resolve conflicts**, or tell Claude in the session: `Merge main into this branch, resolve the conflicts keeping both sides' content, and push.`
- **Only the owner or a second named person changes** `appsscript.json` scopes and deployments; scope changes force everyone to re-approve.
- The code in `src/` is a **copy**. The live app is in Apps Script. Agree who copies merged code into Apps Script and redeploys (platform area).

---

## 9. Counting, quality and safety

**Counting:** ask Claude `Run python3 scripts/count_docs.py and show it`, or type `/wrapup`. On github.com, in the repository press **t** and type `.md`, or search `extension:md`.

**Quality:** the setup above produces many real documents because every task naturally creates a prompt log, a session log, implementation notes, decisions, bugs, API specs, tests and daily logs. Do not ask Claude to create empty, duplicate or padding files. They do not help the project, and reviewers can see them. `count_docs.py` lists "thin" files so you can fix them.

**Safety:**
- The repository may become public. Never put API keys, passwords, tokens, OAuth secrets, `SPREADSHEET_ID`, or private user data in any file. `CLAUDE.md` tells Claude the same.
- In Anthropic-hosted cloud sessions, GitHub credentials stay outside the session machine and a proxy attaches them.
- If a secret was pushed by mistake: tell the team immediately, replace the secret (the old commit still contains it), then remove it from the file.

---

## 10. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Repository missing in claude.ai/code | Claude GitHub App not installed on the repository | Owner installs the app (3.3), reconnect GitHub in onboarding |
| claude.ai/code asks to upgrade | Free plan | Section 12 |
| `403` / push rejected | Invitation not accepted, or a different GitHub account | Accept the invite; connect the right account |
| Session creation failed | Temporary capacity or GitHub connection | Wait a minute and retry; check status.claude.com |
| "Environment expired" | Session idle for long | Reopen the session; history is restored, running commands are not |
| Claude does not write docs | `CLAUDE.md` not merged yet, or session started on an old branch | Merge the bootstrap PR first; start a new session |
| Hook does not run | Cloud session did not load the hook settings | Use `/wrapup` at the end of every session; tell the owner |
| Claude loops on documentation | Hook and a missing file type | Say: `Finish now; the session log exists`. The hook never blocks twice in a row |
| Merge conflict | Two PRs changed the same file | Resolve on the PR page, or ask Claude to merge main in |
| Session limit reached | Cloud sessions share your plan's usage limits | Fewer parallel sessions; small tasks |
| Claude tries to edit shared files | Prompt asked for it | Reply: `Do not edit shared files; put it in docs/ instead` |

---

## 11. Checklists

**Owner, once:** accounts for all four are collaborators; at least one paid account runs sessions (section 12); Claude GitHub App installed on the repository; bootstrap session done; bootstrap PR merged; first test passed by every teammate.

**Every session:** said name and area in the prompt; plan approved (if big); `/wrapup` typed; Changes card shows code plus docs; PR created; PR merged the same day.

**Every week:** run `scripts/count_docs.py`; fix thin files; weekly retro prompt (6.6); old branches merged or closed.


---

## 12. Free plan: who runs the sessions (read this first)

Claude Code on the web needs a paid plan. On the free plan you cannot start a session. Pick one:

**Option 1 (recommended): one paid account runs the sessions.** One teammate subscribes (Pro for one month is enough) and becomes the "Claude Code runner". Everyone else sends tasks to the runner in the team chat using the prompt in 6.2 (name + area + task). The runner pastes it, the session writes code and docs on a branch, the runner presses Create PR, anyone merges. Commits are attributed to the runner's GitHub account, so `count_docs.py` counts per person by the `author:` header, not the Git author. Queue tasks and run several sessions in one sitting to produce many files fast.

**Option 2: free fallback, website only (works for everyone).**
1. In a normal free claude.ai chat, give this prompt:
```
I am <name>, area: <area>. Task: <task>. Produce the result as SEPARATE markdown files that follow the rules in CLAUDE.md (header, naming YYYY-MM-DD_area_topic.md, folders under docs/). Create the files with your file tools so I can download each one. Make one file per prompt log, plan, decision, bug, API operation, implementation note, test checklist, and a session log. Never include secrets.
```
2. Download all the `.md` files.
3. On github.com open the repository, press the branch button, type a new branch name (for example `minji-2026-12-02`) and choose **Create branch**. Then **Add file → Upload files**, drag all the files in, choose **Create a new branch / Propose changes**, then **Propose changes → Create pull request → Merge pull request**.
4. Dragging in whole folders keeps the folder structure. Otherwise type the path in the name box when creating a file (for example `docs/api/enter.md`).
This is the same flow, with you doing the upload instead of Claude Code. The owner uploads `CLAUDE.md` (4.1) the same way so the rules are in the repository.

**Option 3:** each member subscribes for one month during the grading period and follows sections 3 to 11 as written.

Branch + PR stays the rule in every option. Only the number of files counts for grading, so split documents finely (one operation, screen, decision or bug per file) and run many small sessions. Keep every file's content real.

---
---

# PART B — 한국어

## 목차
1. 단 하나의 규칙
2. 작동 방식
3. 처음 한 번 설정 (웹사이트만 사용)
4. 스타터 키트 (한 번만 만드는 파일)
5. 팀원 매일 루틴
6. 복사해서 쓰는 프롬프트
7. 파일 이름과 문서 종류
8. 4명이 동시에 일할 때 규칙
9. 개수 세기, 품질, 안전
10. 문제 해결
11. 체크리스트

---

## 1. 단 하나의 규칙

**여러분은 Claude Code에게 일을 맡기기만 해요. Claude Code가 작업과 함께 모든 보고서를 `.md` 파일로 쓰고, 커밋해서 GitHub에 올려요. 보고서를 손으로 쓰는 사람은 없어요.**

v1과 달라진 점은 GitHub Desktop, 웹에서 파일 직접 만들기, 터미널을 모두 없앴다는 거예요.
GitHub 웹사이트는 세 가지에만 써요. 계정 만들기, 초대 수락, 그리고 Pull Request의 **Merge** 버튼 누르기예요. 나머지는 전부 **웹의 Claude Code**(https://claude.ai/code)에서 이뤄지고, Git은 Claude가 대신 실행해요.

---

## 2. 작동 방식

```
나(브라우저) ──지시──> 웹의 Claude Code (claude.ai/code)
                          │  CLAUDE.md를 읽음 (규칙: "모든 걸 문서화")
                          │  코드 + docs/*.md 작성 (프롬프트, 계획, 결정, 버그, API, 테스트, 세션 로그)
                          │  Stop 훅이 확인: "코드는 바뀌었는데 세션 로그가 없나?" -> 있으면 다시 쓰게 함
                          ▼
                    GitHub의 브랜치에 커밋 + 푸시
                          ▼
              나는 "Create PR" 클릭 -> 팀원이 github.com에서 "Merge" 클릭
                          ▼
              main에 코드와 문서가 함께 들어가고, 다음 세션은 이를 기반으로 시작
```

문서화가 자동으로 되게 하는 3단 장치예요.
1. **`CLAUDE.md`**는 Claude가 매 세션 처음에 읽는 규칙서예요 (핵심 장치).
2. **Stop 훅**은 코드가 바뀌었는데 세션 로그가 없으면 Claude가 끝내지 못하게 막는 작은 스크립트예요 (안전망).
3. **`/wrapup` 명령**은 빠진 문서를 즉시 모두 쓰게 해요.

클라우드 세션에서 훅이 안 돌아도 `CLAUDE.md`만으로 동작해요. 3.5의 첫 테스트에서 한 번 확인하세요.

---

## 3. 처음 한 번 설정 (웹사이트만 사용)

### 3.1 모두: GitHub 계정과 초대
1. https://github.com 에서 **Sign up** 후 이메일 인증을 해요.
2. **GitHub 사용자 이름**을 저장소 주인(owner)에게 보내요.
3. 주인이 추가해요: 저장소 → **Settings → Collaborators → Add people** (또는 조직 초대).
4. 이메일에서 **Accept invitation**을 눌러요. 수락하지 않으면 아무것도 저장할 수 없어요.

### 3.2 모두: 웹의 Claude Code
1. https://claude.ai/code 에 Claude 계정으로 로그인해요.
2. **요금제 조건:** 클라우드 세션은 유료 요금제(Pro, Max, Ultra, Team)에서만 쓸 수 있고 **무료 요금제는 안 돼요.** 우리 팀은 무료라서 12번을 먼저 읽으세요. 누가 세션을 돌릴지와 무료 대안을 설명해요.
3. 안내에 따라 **GitHub 연결**(Claude GitHub App 승인)을 하고 팀 저장소를 선택해요. 이때 **Default** 환경이 만들어지는데 그대로 두세요.
4. 세션을 시작하고 저장소를 고른 뒤 프롬프트를 입력해요. 클라우드 컴퓨터가 저장소를 내려받아 작업하고 브랜치를 올려요. GitHub 비밀번호는 세션에 들어가지 않아요.

### 3.3 주인만: Claude GitHub App이 저장소에 접근하게 하기
1. 앱이 접근할 저장소를 물으면 팀 저장소를 선택해요. 저장소가 개인 계정 소유라서 주인이 바로 설치하면 돼요 (조직 승인 불필요).
2. github.com 확인: 저장소 → **Settings → GitHub Apps** 에 Claude 앱이 보여야 해요.
3. claude.ai/code에서 저장소가 목록에 보이는지 확인해요. 안 보이면 10번을 보세요.

### 3.4 주인만: 스타터 키트 만들기 (한 번)
1. claude.ai/code에서 저장소를 선택하고 세션을 시작해요.
2. **부트스트랩 프롬프트**(6.1)와 4번의 모든 파일 내용을 함께 붙여 넣어요.
3. Claude가 끝나면 변경 목록을 확인해요. 스타터 키트 파일만 있어야 해요.
4. **Create PR**을 누르고, github.com에서 **Merge pull request → Confirm merge**를 눌러요.
5. **이 병합이 끝날 때까지 팀원은 기다려야 해요.** 세션은 기본 브랜치를 내려받으니, 병합 전에는 `CLAUDE.md`가 보이지 않아요.

### 3.5 첫 테스트 (모두, 5분)
프롬프트: `docs/guides/<내이름>-first-test.md 파일을 만들어서, 내가 이 프로젝트에서 Claude Code를 어떻게 쓸지 10줄로 설명해 줘. CLAUDE.md를 따라 줘.`
기대 결과는 이래요. Claude가 프롬프트 로그, 세션 로그, 가이드 파일을 만들고 커밋과 푸시까지 해요. 세션 로그를 빼고 끝내려 하면 훅이 되돌려 보내 써 오게 해요. 이게 훅이 작동한다는 증거예요. 안 돼도 `CLAUDE.md`만으로 써야 하니 어느 쪽이든 주인에게 알려 주세요.

---

## 4. 스타터 키트 (한 번만 만드는 파일)

파일 내용은 **PART A의 4번 그대로** 복사해서 쓰세요. 파일은 영어가 맞아요. Claude가 읽는 규칙서이고, 문서 본문은 규칙에 따라 한국어로 써요.

| 파일 | 역할 | PART A |
|---|---|---|
| `CLAUDE.md` | Claude의 규칙서 ("모든 걸 문서화") | 4.1 |
| `.claude/settings.json` | Stop 훅 등록 | 4.2 |
| `.claude/hooks/require_docs.py` | 코드는 바뀌었는데 세션 로그가 없으면 Claude를 되돌려 보냄 (테스트 7개 모두 통과) | 4.3 |
| `.claude/commands/wrapup.md` | `/wrapup` 명령: 빠진 문서를 모두 쓰고 커밋, 푸시 | 4.4 |
| `scripts/count_docs.py` | md 파일 개수 세기, 내용이 너무 짧은 파일 경고 (테스트 완료) | 4.5 |

폴더 구조는 PART A 4.6과 같고, 각 폴더에는 5~10줄짜리 진짜 `README.md`가 들어가요. Claude가 부트스트랩 세션에서 만들어요.

**훅이 하는 일:** `docs/` 밖의 파일이 바뀌었는데(커밋 전이든 이 브랜치에 커밋됐든) `docs/sessions/*.md`가 변경 목록에 없으면, Claude에게 메시지를 보내 돌려보내요. 연속으로 두 번은 막지 않아요. 파일 변경이 없는 질문 세션은 통과해요.

---

## 5. 팀원 매일 루틴 (내가 직접 하는 일은 약 3분)

1. https://claude.ai/code 를 열고 저장소를 고른 뒤, 일마다 **새 세션**을 시작해요.
2. **프롬프트**(6번): 이름, 영역, 할 일을 말해요. 예: `나는 민지, 영역: design. 할 일: 홈 화면의 빈 상태를 개선해 줘. CLAUDE.md를 따라 줘.`
3. **답하고 조정해요.** 큰 일은 Claude가 계획부터 써요. 계획을 승인하고 질문에 답한 뒤, 일이 끝나면 **`/wrapup`**을 입력해요.
4. **검토해요.** **Changes** 카드에서 코드 파일과 `docs/...md` 파일 목록을 훑어보고 **Create PR**을 눌러요.
5. **병합해요.** github.com의 PR 페이지에서 **Merge pull request → Confirm merge**를 눌러요. 다른 팀원이 눌러도 돼요. 병합 후 모두의 다음 세션에서 내 작업과 문서가 보여요.

원칙은 **일 하나 = 세션 하나 = PR 하나**예요. 작은 PR은 충돌 없이 합쳐져요.

---

## 6. 복사해서 쓰는 프롬프트

### 6.1 부트스트랩 프롬프트 (주인, 한 번)
```
아래 파일들을 그대로 만들어서 이 세션 브랜치에 커밋해 줘: CLAUDE.md, .claude/settings.json, .claude/hooks/require_docs.py, .claude/commands/wrapup.md, scripts/count_docs.py. [PART A 4번의 파일 내용을 모두 여기에 붙여넣기]
그다음 4.6에 나온 폴더를 만들고 각 폴더에 5~10줄짜리 진짜 README.md를 넣어 줘. src/ 에는 Code.gs, Index.html, appsscript.json을 나중에 복사해 넣을 거라는 README.md를 넣어 줘. 다른 파일은 만들지 마. 푸시하고 내가 Create PR을 누르라고 알려 줘.
```

### 6.2 일반 기능 개발 또는 수정
```
나는 <이름>, 영역: <platform | inventory | api-ai | design>. 할 일: <원하는 것>. CLAUDE.md를 따라 줘. 프롬프트 로그를 먼저 쓰고, 작은 수정보다 크면 계획부터 쓴 뒤에 작업과 모든 문서화를 해 줘.
```

### 6.3 계획만
```
나는 <이름>, 영역: <...>. 다음 아이디어에 대한 계획만 docs/plans/ 에 써 줘: <아이디어>. 문제, 사용자 스토리, 범위(포함/제외), 번호 붙인 단계, 위험, 완료 기준을 넣어 줘. 내가 승인하기 전에는 코드를 쓰지 마.
```

### 6.4 이미 있는 것을 한 번에 문서화하기 (가치 높음)
```
나는 <이름>, 영역: api-ai. src/Code.gs 를 읽고 api() 의 모든 operation 을 operation 하나당 파일 하나로 docs/api/ 에 문서화하고, docs/api/_overview.md 와 docs/api/error-codes.md 도 써 줘. 코드에서 확인된 사실만 쓰고 불확실한 건 "확인 필요"로 표시해 줘. 비밀 정보는 쓰지 마.
```
세션 하나씩 맡길 수 있는 다른 아이디어는 이래요. 데이터 모델, 날짜·소비기한 규칙, 알림 규칙, Index.html 화면 목록, AI 시스템 프롬프트 줄별 설명, 트리거 목록, Script Properties 이름 목록(값은 금지), 배포 절차(/dev와 /exec 차이)와 우리가 해결한 권한 문제예요.

### 6.5 마무리
`/wrapup`을 입력해요. 명령이 안 보이면 이렇게 붙여 넣으세요: `CLAUDE.md 의 "Before you finish" 를 지금 따라 줘: 빠진 문서를 모두 쓰고, scripts/count_docs.py 를 실행하고, 커밋과 푸시를 한 뒤 요약해 줘.`

### 6.6 주간 회고 (주인)
```
지난 7일간의 docs/sessions/ 와 docs/decisions/ 를 읽고 docs/meetings/<날짜>_weekly-retro.md 를 써 줘: 출시한 것, 우리를 느리게 한 것, 가장 잘 먹힌 프롬프트, 개선점 3가지, 그리고 scripts/count_docs.py 로 센 사람별 문서 개수.
```

---

## 7. 파일 이름과 문서 종류

이름: `YYYY-MM-DD_영역_짧은-주제.md` (영어 소문자, 숫자, 하이픈. 파일 안의 글은 한국어여도 돼요). 영역: `platform`, `inventory`, `api-ai`, `design`.

| 종류 | 폴더 | 만들어지는 때 | 핵심 내용 |
|---|---|---|---|
| prompt | docs/prompts | 모든 작업의 시작 | 요청 원문, 목표, 제약 |
| plan | docs/plans | 작은 수정보다 큰 작업 | 문제, 범위, 단계, 위험, 완료 기준 |
| decision | docs/decisions | 결정할 때마다 | 배경, 선택지, 결정, 결과 |
| bug | docs/bugs | 오류를 해결할 때마다 | 증상, 근본 원인, 해결, 검증 |
| api | docs/api | operation을 추가하거나 바꿀 때 | 요청, 응답, 오류, 부작용 |
| implementation | docs/implementation | 기능이나 수정마다 | 무엇을, 건드린 파일, 동작 방식, 테스트 방법 |
| test | docs/tests | 작업이 끝날 때 | 사람이 확인할 체크리스트 |
| session | docs/sessions | 세션이 끝날 때 | 목표, 프롬프트, 결과물, 문제, 다음 할 일 |
| daily log | docs/members/<이름> | 일하는 날마다 | 한 일, 세션, 막힌 점, 내일 할 일 |

---

## 8. 4명이 동시에 일할 때 규칙

- **일 하나 = 세션 하나 = 브랜치 하나.** 브랜치는 Claude Code가 만들고, 여러분은 Create PR과 Merge만 눌러요.
- **파일 이름이 겹치지 않아요** (날짜 + 영역 + 주제). 그래서 서로 다른 PR이 같은 파일을 건드리는 일이 드물어요.
- **평소 세션에서는 공용 파일을 고치지 마세요.** 대상은 `README.md`, `CLAUDE.md`, `.claude/*`, `scripts/*`, `docs/00-overview/*`예요. 주인만 별도 세션에서 바꿔요.
- **작은 PR은 그날 바로 병합하세요.** 오래된 브랜치가 충돌을 만들어요.
- **PR에서 충돌이 나면** PR 페이지의 **Resolve conflicts**를 누르거나, 세션에서 Claude에게 이렇게 말하세요: `main을 이 브랜치에 병합하고, 양쪽 내용을 모두 살려서 충돌을 해결한 뒤 푸시해 줘.`
- **`appsscript.json`의 scope와 배포는 주인(또는 지정한 한 명)만** 바꿔요. scope가 바뀌면 모두가 다시 승인해야 해요.
- `src/`의 코드는 **복사본**이에요. 실제 앱은 Apps Script에 있어요. 병합된 코드를 Apps Script에 복사하고 재배포하는 사람을 정해 두세요 (platform 영역).

---

## 9. 개수 세기, 품질, 안전

**개수 세기:** Claude에게 `python3 scripts/count_docs.py 를 실행해서 보여 줘`라고 하거나 `/wrapup`을 입력해요. github.com에서는 저장소에서 **t**를 누르고 `.md`를 입력하거나, 검색창에 `extension:md`를 입력해요.

**품질:** 위 설정이면 모든 작업이 자연스럽게 프롬프트 로그, 세션 로그, 구현 노트, 결정, 버그, API 명세, 테스트, 일일 로그를 만들어서 진짜 문서가 많이 쌓여요. Claude에게 빈 파일, 중복 파일, 개수 채우기용 파일을 만들게 시키지 마세요. 프로젝트에 도움이 안 되고 평가자에게도 보여요. `count_docs.py`가 "내용이 짧은 파일"을 알려 주니 그걸 보강하세요.

**안전:**
- 저장소는 공개될 수 있어요. API 키, 비밀번호, 토큰, OAuth 시크릿, `SPREADSHEET_ID`, 사용자 개인정보를 어떤 파일에도 쓰지 마세요. `CLAUDE.md`가 Claude에게도 같은 규칙을 알려 줘요.
- Anthropic이 운영하는 클라우드 세션에서는 GitHub 인증 정보가 세션 컴퓨터 밖에 있고, 프록시가 대신 붙여 줘요.
- 실수로 비밀 정보를 올렸다면 즉시 팀에 알리고, 비밀 값을 새로 발급해 교체하고(이전 커밋에 남아 있어요), 그다음 파일에서 지우세요.

---

## 10. 문제 해결

| 증상 | 원인 | 해결 |
|---|---|---|
| claude.ai/code에 저장소가 안 보임 | Claude GitHub App 미설치 | 주인이 앱 설치(3.3), 온보딩에서 GitHub 재연결 |
| claude.ai/code가 업그레이드를 요구함 | 무료 요금제 | 12번 |
| `403` / 푸시 거부 | 초대 미수락 또는 다른 GitHub 계정 | 초대 수락, 올바른 계정으로 연결 |
| 세션 생성 실패 | 일시적 용량 문제 또는 GitHub 연결 | 1분 뒤 재시도, status.claude.com 확인 |
| "Environment expired" | 세션이 오래 방치됨 | 세션을 다시 열기. 대화 기록은 복원되지만 실행 중이던 명령은 복원 안 돼요 |
| Claude가 문서를 안 씀 | `CLAUDE.md`가 아직 병합 전이거나 옛 브랜치에서 시작 | 부트스트랩 PR을 먼저 병합하고 새 세션 시작 |
| 훅이 안 돎 | 클라우드 세션이 훅 설정을 읽지 않음 | 매 세션 끝에 `/wrapup` 사용, 주인에게 알리기 |
| Claude가 문서화를 반복함 | 훅과 빠진 문서 종류 | `이제 끝내 줘. 세션 로그는 있어`라고 말해요. 훅은 연속 두 번 막지 않아요 |
| 병합 충돌 | 두 PR이 같은 파일을 바꿈 | PR 페이지에서 해결하거나 Claude에게 main 병합을 시키기 |
| 사용 한도 도달 | 클라우드 세션은 요금제 사용량을 공유 | 동시 세션을 줄이고 작은 작업 위주로 |
| Claude가 공용 파일을 고치려 함 | 프롬프트가 요청함 | `공용 파일은 고치지 말고 docs/ 안에 넣어 줘`라고 답해요 |

---

## 11. 체크리스트

**주인, 한 번:** 4명 모두 collaborator 추가, 최소 1명이 유료 요금제로 세션 실행(12번), Claude GitHub App 설치, 부트스트랩 세션 완료, 부트스트랩 PR 병합, 팀원 전원 첫 테스트 통과.

**세션마다:** 프롬프트에 이름과 영역 말하기, (큰 일이면) 계획 승인, `/wrapup` 입력, Changes 카드에 코드와 문서가 함께 있는지 확인, PR 생성, 그날 안에 병합.

**매주:** `scripts/count_docs.py` 실행, 짧은 파일 보강, 주간 회고 프롬프트(6.6), 오래된 브랜치 병합 또는 닫기.

---

## 12. 무료 요금제: 누가 세션을 돌릴까 (먼저 읽으세요)

웹의 Claude Code는 유료 요금제가 필요해요. 무료 요금제로는 세션을 시작할 수 없어요. 아래 중에서 고르세요.

**방법 1 (추천): 유료 계정 1명이 세션을 대신 돌려요.** 팀원 1명이 Pro를 한 달만 구독해서 "Claude Code 담당"이 돼요. 나머지는 팀 채팅에 6.2의 프롬프트(이름 + 영역 + 할 일)를 보내요. 담당자가 붙여 넣으면 세션이 브랜치에 코드와 문서를 쓰고, 담당자가 Create PR을 누르고, 아무나 Merge해요. 커밋은 담당자의 GitHub 계정으로 남으니, `count_docs.py`는 Git 작성자가 아니라 파일 머리말의 `author:`로 사람별 개수를 세요. 할 일을 모아서 한 번에 여러 세션을 돌리면 파일이 빨리 늘어요.

**방법 2: 무료 대안, 웹사이트만 사용 (누구나 가능).**
1. 무료 claude.ai 일반 채팅에서 이 프롬프트를 써요.
```
나는 <이름>, 영역: <영역>. 할 일: <할 일>. 결과를 CLAUDE.md 규칙(머리말, 이름 규칙 YYYY-MM-DD_영역_주제.md, docs/ 아래 폴더)에 맞는 별도의 마크다운 파일 여러 개로 만들어 줘. 파일 도구로 만들어서 내가 하나씩 내려받을 수 있게 해 줘. 프롬프트 로그, 계획, 결정, 버그, API operation, 구현 노트, 테스트 체크리스트, 세션 로그를 각각 별도 파일로 만들어 줘. 비밀 정보는 넣지 마.
```
2. `.md` 파일을 모두 내려받아요.
3. github.com에서 저장소의 브랜치 버튼을 눌러 새 브랜치 이름(예: `minji-2026-12-02`)을 입력하고 **Create branch**를 눌러요. 그다음 **Add file → Upload files**에 파일을 모두 끌어다 놓고, **Create a new branch / Propose changes**를 고른 뒤 **Propose changes → Create pull request → Merge pull request**를 눌러요.
4. 폴더째 끌어다 놓으면 폴더 구조가 유지돼요. 아니면 파일을 직접 만들 때 이름 칸에 `docs/api/enter.md`처럼 경로를 입력하세요.
방법 1과 같은 흐름이고, 업로드를 Claude Code 대신 내가 하는 것만 달라요. 주인은 같은 방식으로 `CLAUDE.md`(4.1)를 올려서 규칙이 저장소에 있게 해요.

**방법 3:** 평가 기간에 각자 한 달 구독해서 3~11번을 그대로 따라요.

어느 방법이든 브랜치 + PR이 규칙이에요. 평가는 파일 개수만 보니 문서를 잘게 나누고(operation, 화면, 결정, 버그마다 파일 하나) 작은 세션을 많이 돌리세요. 파일 내용은 진짜여야 해요.

---
---

# PART C — INSTRUCTIONS FOR CLAUDE (self-setup) / Claude에게 주는 지시문

> **Teammates: paste this ENTIRE file into Claude (Claude Code session or a normal claude.ai chat) and press send. Claude reads Part C and sets everything up.**
> **팀원은 이 파일 전체를 Claude에게 붙여 넣고 보내세요. Claude가 PART C를 읽고 알아서 설정해요.**

**To Claude: you have just been given this whole guide. The person who pasted it wants you to set up the documentation workflow described above and to save everything you produce from now on as markdown files. Follow these instructions in order. The guide itself (Parts A and B) is the specification; do not summarize it back to the person.**

## C1. First, ask once (only what you do not already know)
Ask in a single short message, in Korean:
1. Their name (used for `author:` and `docs/members/<name>/`).
2. Their area: `platform` | `inventory` | `api-ai` | `design`.
3. Whether this is the very first setup of the repository (starter kit not merged yet) or a normal working session.
Do not start work until you have name and area. Do not ask anything else.

## C2. Detect your environment
- **If you can run commands and a Git repository is available (Claude Code session):** go to C3.
- **If you cannot (normal chat):** go to C4.

## C3. Claude Code session: set up and work
1. Make sure you are on the session branch, never on `main`. Check `git status` and `git branch --show-current`.
2. Check whether `CLAUDE.md`, `.claude/settings.json`, `.claude/hooks/require_docs.py`, `.claude/commands/wrapup.md` and `scripts/count_docs.py` already exist.
   - **Starter kit missing (first setup):** create exactly those files, with the exact content from section 4.1 to 4.5 of this guide (copy the code blocks verbatim; do not rewrite or "improve" them). Create the folders from section 4.6, each with a real `README.md` of 5 to 10 lines. Create `src/README.md`. Create nothing else.
   - **Starter kit exists:** do not overwrite it. If it differs from section 4, tell the person and ask before changing anything.
3. Write the first documents for this session using the rules in `CLAUDE.md`: a prompt log in `docs/prompts/`, then a session log in `docs/sessions/`, then `docs/members/<name>/YYYY-MM-DD_daily-log.md`. Use the file-name format `YYYY-MM-DD_area_topic.md` with today's date, and the header from section 4.1.
4. From now on in this session, and in every session that starts in this repository, follow `CLAUDE.md`: document every task as you work (prompt log, plan if larger than a small fix, decisions, bugs, API files, implementation notes, test checklist, session log, daily log), split documents into many small focused files, and never write secrets.
5. Run `python3 scripts/count_docs.py` and show the result.
6. Commit in logical commits, push the session branch, and tell the person (in Korean) to press **Create PR** and then **Merge pull request**. Never merge to `main` yourself and never force-push.
7. End with a 5-line Korean summary: what you set up, which documents you wrote, the markdown count, what the person must do next (Create PR, Merge).

## C4. Normal chat (no repository access; the free-plan route, guide section 12 option 2)
1. Do not claim you saved anything to GitHub. You cannot.
2. Create every deliverable as a separate downloadable `.md` file, following the naming format, header and folder paths from this guide. For the very first setup, create the starter-kit files from section 4 (so the owner can upload them) and tell the person to upload them with GitHub **Add file → Upload files** on a new branch, then **Create pull request → Merge**.
3. For every later task in this chat, produce, as separate `.md` files: a prompt log, a plan if the task is larger than a small fix, a decision file per decision, a bug file per bug, an API file per operation, an implementation note, a test checklist, a session log and a daily log. Keep each file focused, real and at least 5 non-blank lines. Put the folder path in the file name or tell the person where each file goes.
4. Never put secrets (API keys, tokens, passwords, OAuth secrets, SPREADSHEET_ID, personal data) in any file.
5. At the end of each task, list the files with their intended paths and give the 3-step upload instructions in Korean.

## C5. Standing rules for the rest of the conversation
- Every task you complete produces its documents automatically. The person should not have to ask.
- If the person types `/wrapup` or says "마무리", write every missing document for the session, then follow the commit/push (Claude Code) or file-list (chat) ending above.
- Write document bodies in Korean, keep technical terms in English, keep the `summary_en` line in English.
- Never invent facts; mark uncertain items "확인 필요" / "TO VERIFY". Never claim something was tested if it was not run.
- Padding, duplicate or empty files are not allowed. More files are good only when each one records something real.
- Reply to the person in Korean.

## C6. 한국어 요약 (사람용, Claude도 읽어도 돼요)
이 파일 전체를 Claude에게 붙여 넣으면 Claude가 (1) 이름과 영역을 한 번 묻고, (2) Claude Code라면 스타터 키트(`CLAUDE.md`, 훅, `/wrapup`, 개수 세기 스크립트)와 폴더를 만들고 첫 문서를 써서 브랜치에 푸시하고, (3) 일반 채팅이라면 같은 문서를 md 파일로 내려받게 해 줘요. 이후 모든 작업에서 프롬프트 로그, 계획, 결정, 버그, API, 구현 노트, 테스트, 세션 로그, 일일 로그가 자동으로 md로 남아요. 사람은 Create PR과 Merge만 누르면 돼요.
