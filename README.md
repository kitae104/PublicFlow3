# 공무원을 위한 n8n 업무 자동화

코딩 경험이 없는 공무원을 대상으로 한 사흘짜리 n8n 실습 강의 자료입니다.
n8n은 수강생 PC의 Docker에서 실행하고(`http://localhost:5678`), AI는 OpenAI(`gpt-5-mini`)를 씁니다.

**https://jc-n8n.vercel.app**

- 1일차: 설치 키트로 n8n 설치(S1) → 01·02강 → 구글 연결 준비(S2) → 03·04·05강
- 2일차: OpenAI 키(S3) → 06강 → A1 ChatGPT로 프롬프트 만들기 → 07·08강으로 민원 접수 시스템 완성 → P1 공문서 요약, P2 아침 브리핑, P3 보도자료 초안
- 3일차: A2 ChatGPT로 Code 노드 만들기 → P5 설문 분석, P6 PC 폴더 공문 일괄 요약, P7 회의록 자동 작성, P8 업무 도우미 AI 챗봇
- 선택: P4 엑셀 오류 찾기(시간이 남을 때)

개편 결정과 시간표는 [docs/three-day-plan.md](docs/three-day-plan.md)에 있습니다.

## 구성

```
public/            그대로 배포되는 정적 사이트 (빌드 도구 없음)
  index.html       목차
  prep/            준비 — S1 Docker 설치, S2 구글 연결, S3 OpenAI 키, 준비물, 용어, 보안
  day1/            01~08강 (01~05는 1일차, 06~08은 2일차)
  day2/            P1~P3 (공문서 요약, 아침 브리핑, 보도자료 초안)
  day3/            P4~P8 (엑셀 오류, 설문 분석, 폴더 공문 요약, 회의록, AI 챗봇 — P4는 선택 실습)
  guide/           A1 프롬프트 만들기, A2 Code 노드 만들기 (ChatGPT로 주문하는 방법)
  extra/           추가자료 — 수강생 등록·공지, 날씨 알리미
  wrapup/          마무리 — 내 업무 자동화 설계 워크시트
  roadmap.html     다음 단계 로드맵
  troubleshoot.html 막힐 때 보는 오류 모음
  downloads/       완성본 워크플로우 JSON, 샘플 파일, 설치 키트 n8n-setup.zip
  assets/img/      화면 캡처
setup-kit/         설치 키트 원본 (bat·ps1·docker-compose.yml) — zip으로 묶어 배포
docs/              작성자용 문서
tools/             캡처 삽입·링크 점검·키트 압축 스크립트
```

## 자주 쓰는 명령

```bash
# 캡처 넣기 — public/assets/img/에 fig-*.png 저장 후 실행
python tools/apply_captures.py

# 남은 촬영 목록 보기
python tools/apply_captures.py --list

# 링크·구조 점검
python tools/check_site.py

# setup-kit/ 를 고쳤으면 배포용 zip 다시 만들기
python tools/build_setup_zip.py
```

자세한 캡처 작업 방법은 [docs/capture-guide.md](docs/capture-guide.md)를 보세요.

## 두 PC에서 이어서 작업하기

처음 한 번(새 PC):

```bash
git clone https://github.com/kitae104/PublicFlow3.git
cd PublicFlow3
pip install -r tools/requirements.txt       # tools/ 스크립트용
python -m playwright install chromium       # 교재 PDF(build_pdf.py)를 만들 때만
```

매번:

```bash
git pull                      # 자리에 앉으면 먼저
# ... 작업 ...
python tools/check_site.py
git add -A && git commit -m "작업 내용" && git push    # 자리를 뜨기 전에 반드시
```

푸시하지 않고 자리를 뜨면 다른 PC에서 이어갈 수 없습니다. 저장소에 없는 것은 PC마다 따로 준비합니다:
`datas/excel/`(설문 원본), Docker에 설치한 n8n의 워크플로우와 자격증명(워크플로우는 `public/downloads/*.json`을
Import하면 됩니다).

## 배포

`main`에 푸시하면 Vercel이 자동으로 배포합니다. 별도 명령이 필요 없습니다.

## 워크플로우 JSON에 대하여

`public/downloads/`의 JSON에는 실제 자격증명이 들어 있지 않습니다. 시트 ID, API 키,
chat id 자리에는 `여기에_본인_...` 형태의 자리표시자가 들어 있으니, 내려받은 뒤
각자 값으로 바꿔서 쓰면 됩니다.
