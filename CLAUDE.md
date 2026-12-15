# PublicFlow3 — 공무원을 위한 n8n 업무 자동화 (3일 과정)

코딩 경험이 없는 공무원에게 사흘 동안 n8n을 가르치는 강의 사이트. 빌드 도구 없는 정적 HTML이며
`public/`이 그대로 배포된다. 개편 결정의 정본은 `docs/three-day-plan.md`.

## 두 PC(학교·집)에서 이어서 작업한다

- 저장소 경로는 PC마다 다르다. 문서·스크립트에 절대 경로를 적지 않는다(스크립트는 `Path(__file__)` 기준).
- 작업 시작 전 `git pull`, 작업을 마치면 커밋 후 `git push`. 커밋하지 않은 변경은 다른 PC로 넘어가지 않는다.
- 저장소에 없는 것(PC마다 따로 준비): `datas/excel/`(설문 원본, .gitignore), Docker의 n8n 워크플로우·자격증명,
  Claude의 로컬 메모리. PC 간에 이어져야 하는 맥락은 이 파일이나 `docs/`에 적는다.

## 규칙

- 수정 후 `python tools/check_site.py`로 점검한다(`python3` 아님).
- `setup-kit/`을 고치면 `python tools/build_setup_zip.py`로 zip을 다시 만든다.
- 캡처는 `public/assets/img/fig-*.png`로 저장 후 `python tools/apply_captures.py`(PDF 빌드 시 자동). `tools/watch_captures.bat`을 켜 두면 저장 즉시 반영된다. 남은 목록은 `--list`.
- 그림 id(`fig-d1-…`, `fig-d2-p3-…`)와 내려받기 파일 이름은 페이지 번호가 바뀌어도 그대로 둔다.
- `public/downloads/*.json`에는 실제 자격증명·시트 ID·chat id를 넣지 않는다(`여기에_본인_...` 자리표시자).
- 실습 내용은 로컬 Docker n8n(`http://localhost:5678`) + OpenAI `gpt-5-mini` 기준이다.
