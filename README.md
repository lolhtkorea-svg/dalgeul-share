# 달결 공유 페이지 · 90

Build 89에서 추가된 일간·커플 결과는 웹에서 전체 내용을 먼저 보여 줍니다.
이 결과의 앱 열기 버튼은 Build 90부터 등록한 `dalgeul://result-v2`를 사용합니다.
호환 앱이 없는 Android 기기에서는 같은 결과의 웹 페이지로 돌아옵니다.
기존 문구와 새해운세는 이전 앱에서도 열리는 `dalgeul://result`를 유지합니다.

기존 `raw`(base64url JSON), `r1`, `f1` 결과 링크를 유지하면서 일간 전용 카드와
`summary=본문` 카드를 웹 전용 `f2` 형식으로 압축합니다. 앱을 여는 순간에는
검증된 객체를 기존 앱이 받는 canonical base64url JSON으로 복원합니다.

## 변경 이유

89의 `short.length <= 1100` 조건은 서비스 내부 제한이었습니다. 일반 89 일간
공유 형태의 공개 문구 30,000조합은 535~811자로 이 조건을 통과했습니다.
다만 허용된 긴 문구·주간 항목·날짜 공백을 조합한 1,125자 링크는 정상
결과임에도 카카오 버튼이 숨겨졌습니다. 해당 회귀 fixture는 내용 손실 없이
134자 `f2` 링크가 됩니다. 실제 사용자 트래픽에서 관측한 장애라는 뜻은 아닙니다.

페이지를 읽거나 링크를 복사할 때는 Kakao SDK를 준비하지 않습니다. 첫 클릭은
SDK와 공개 로고 준비, 두 번째 클릭은 카카오 친구 선택 화면 요청입니다.
테스트는 SDK를 모의 객체로 바꿔 실제 메시지를 전송하지 않습니다.

## 형식 호환 규칙

- `result-link-v1.js`의 단어 순서와 기존 `f1` 문구 ID는 바꾸지 않습니다.
- 공개 문구는 기존 사전의 뒤에만 추가합니다. 기존 항목 삭제·재정렬은 금지합니다.
- `f2` 데이터는 base64url JSON 배열입니다. 순서를 변경하면 새 버전 접두사가 필요합니다.
- 첫 4항목은 `day, weekDates, mascot, score`입니다. 누락은 `null`입니다.
- 나머지는 `headline, summary, today, todayAdvice, todayCaution, week,
  weekSummary, weekAdvice, weekCaution`의 문구 ID입니다. 누락은 `null`입니다.
- `toAppToken()`만으로 입력을 신뢰하지 않습니다. 표시·복사·공유·앱 연결 전에
  반드시 비동기 `DalgeulFortuneCard.read()`로 문구·조합·날짜·필드를 검증합니다.
- 새 웹 형식을 native `data`로 직접 보내지 않습니다. 기존 89 앱은 `f2`를
  직접 받지 못합니다. 앱에는 두 수신 경로 모두 검증된 일반 토큰을 전달합니다.
- 앱의 독립된 공유 생성기와 1,100자 조건은 웹 배포로 바뀌지 않습니다.
  앱에 웹 codec을 별도로 동기화할 경우 native 허용 형식도 함께 검토해야 합니다.

## 카카오 크기 처리

정규화한 공유 템플릿 전체의 UTF-8 JSON 크기에 2,048바이트의 내부 예산을
적용합니다. 웹·모바일 URL과 SDK에서 받은 로고 URL을 모두 포함해 확인합니다.
이 값은 카카오의 공식 제한을 뜻하지 않으며, SDK의 최종 전송 인코딩 크기를
보장하지도 않습니다. 초과 시 버튼과 이유·복사·미리보기를 유지합니다.
SDK 불러오기, 이미지 준비, 시간 초과, 친구 선택 요청 실패에도 링크를 보존합니다.

카카오 문서: <https://developers.kakao.com/docs/ko/kakaotalk-share/js-link>

## 개인정보 범위

공유 데이터는 공개된 운세 문구와 결과 필드만 허용합니다. 이름·생년월일·
출생 시각·MBTI·위치 등 추가 필드는 거부하며 입력을 HTML로 실행하지 않습니다.
공유 fragment는 암호화·발신자 인증·접근 제어가 아닙니다. 링크를 가진 사람이
결과를 볼 수 있습니다. `no-referrer`도 외부 JavaScript의 fragment 접근을
차단하지는 않습니다. 카카오 친구 선택을 요청할 때는 결과 링크와 요약이
Kakao SDK에 전달됩니다.

## 오프라인 검증

Node.js 20 이상, Python 3이 필요합니다. Node 의존성 설치는 필요 없습니다.

```bash
npm test
```

34개 테스트가 기존 링크, 100개 일간 장면의 네 가지 형태, 50개 커플 제목,
144개 연간 요약, 1,100자 경계, 악성·개인정보 입력, 앱 연결 URI, SDK 실패,
오래된 결과 이벤트, 공개 파일 staging을 검사합니다.

브라우저 검사에는 Python Playwright 1.62.0과 Chromium이 필요합니다.
모든 외부 요청을 가로채고 실제 SDK를 대체합니다.

```bash
python3 -m pip install playwright==1.62.0
python3 -m playwright install chromium
python3 tests/browser-smoke.py --output browser-results.json
```

기존 Android 89 소스가 로컬에 있는 경우 실제 JS 수신 함수를 별도로 검증할 수 있습니다.
이 검사는 Android OS 실행 검사가 아니며 private 소스를 이 저장소로 복사하지 않습니다.

```bash
node scripts/test-android-receiver.cjs /path/to/v89-android-repository
```

## 배포 검증

PR에서는 검증만 실행하며 `main` 배포는 Node 및 Chromium 검사가 모두 통과해야
진행됩니다. `scripts/stage-pages.py`는 12개의 공개 정적 파일과 `.nojekyll`만
새 `_site` 디렉터리에 복사합니다. 테스트·fixture·문서·private 앱 소스는
Pages artifact에 포함하지 않습니다. 수동으로 staging하려면 새 출력 경로를 씁니다.

```bash
python3 scripts/stage-pages.py --output /tmp/dalgeul-public-review
```

실제 카카오 수신자 선택·메시지 전송, Kakao Developers 콘솔의 도메인 설정,
설치된 Android 앱의 콜드/웜 실행과 Play 설치 후 재진입은 별도 실기기 확인 사항입니다.
