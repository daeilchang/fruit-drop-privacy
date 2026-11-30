# 과일 팡! (FRUIT DROP) 개인정보처리방침 / Privacy Policy

Google Play 스토어 등록에 쓰는 「과일 팡! (FRUIT DROP)」의 개인정보처리방침을 GitHub Pages로 제공하는 저장소입니다.

- 한국어·영어 방침: <https://daeilchang.github.io/fruit-drop-privacy/privacy-policy.html>
- 위 주소와 같은 내용(사이트 첫 화면): <https://daeilchang.github.io/fruit-drop-privacy/>
- 내려받기 안내(두 스토어, 기기 자동 인식): <https://daeilchang.github.io/fruit-drop-privacy/download.html>

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 사이트 첫 화면. `privacy-policy.html`과 같은 내용 |
| `privacy-policy.html` | 개인정보처리방침 본문 |
| `download.html` | 내려받기 안내. 게임 기록 카드의 QR이 가리키는 주소(IOS는 App Store, Android는 Google Play 준비 중) |
| `assets/` | `download.html`이 쓰는 앱 아이콘·글꼴(주아·프레도카) |

## 배포 방식

GitHub Pages는 **`gh-pages` 브랜치 루트(`/`)** 에서 배포됩니다. `main` 브랜치는 같은 파일의 원본 사본입니다.
`download.html`의 Google Play 주소는 파일 안 `var PLAY_URL = '';` 한 줄만 채우면 버튼이 열립니다(지금은 ‘출시 준비 중’ 안내).

방침을 고칠 때는 앱 저장소의 `fruit-drop-android/store-assets/privacy-policy.html`을 먼저 고친 뒤, 이 저장소의 `main`과 `gh-pages` 두 브랜치에 `index.html`·`privacy-policy.html`을 똑같이 반영하고 방침 안의 시행일도 함께 갱신합니다.

- 개발자: 장대일 (Daeil Chang) · daeil.chang@gmail.com
- 앱 패키지: com.wooriasset.fruitdrop
