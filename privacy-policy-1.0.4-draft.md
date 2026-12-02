# 개인정보처리방침 1.0.4 개정 초안 (글로벌 순위·온라인 대결)

> 상태: **초안 — 아직 배포하지 않았습니다.** 홈페이지(`daeilchang.github.io/fruit-drop-privacy/privacy-policy.html`)는 현행(2026-11-27 시행, "서버로 아무 정보도 보내지 않습니다") 그대로입니다.
> 1.0.4(글로벌 순위 + 사용자 간 온라인 대결)를 스토어에 올리기 **전에** 이 내용으로 방문 페이지를 고쳐야 합니다.
> 아래는 그대로 붙여 넣을 수 있는 한국어·영어 문안과, 바꿔야 할 자리 목록입니다.

서버: Supabase 프로젝트 `fruit-drop-online` (리전 ap-southeast-2 · 시드니, 호주)

---

## 바꿔야 할 자리 (한국어판)

### 1) 머리말 시행일
`시행일: 2026년 11월 27일` → `시행일: 2026년 12월 ○일` (1.0.4 배포일)

### 2) 맨 위 요약 상자 — 전면 교체

```html
<div class="box">
  <b>요약</b> — 이 앱은 회원가입이 없고, 이름·전화번호·이메일·주소를 묻지 않습니다.
  혼자 하기 기록은 기기 안에만 저장됩니다.
  다만 <b>글로벌 순위</b>와 <b>온라인 대결</b>을 쓰면, 이용자가 정한 <b>닉네임·국기·점수</b>가
  개발자의 클라우드(Supabase)로 보내져 다른 이용자에게 공개됩니다(원하지 않으면 쓰지 않아도 됩니다).
  광고(Google AdMob)를 위해 Google이 일부 정보를 처리합니다.
  이 앱에는 <b>인앱 결제가 없습니다</b>.
</div>
```

### 3) 2항 제목과 첫 문장
- 제목 `2. 앱이 직접 수집하는 정보` → `2. 기기 안에만 저장하는 정보`
- 첫 문장 `앱은 다음 정보를 <b>기기 안에서만</b> 만들고 사용하며, 외부로 전송하지 않습니다.` → `다음 정보는 <b>기기 안에서만</b> 만들고 쓰며, 외부로 보내지 않습니다.`
- 목록에 한 줄 추가: `<li>닉네임·국기 선택값(온라인 대결·글로벌 순위에 쓰는 값 — 기기에 저장)</li>`

### 4) 2항 뒤에 새 항 삽입 — `3. 글로벌 순위와 온라인 대결 (서버로 보내는 정보)`

```html
<h2>3. 글로벌 순위와 온라인 대결 (서버로 보내는 정보)</h2>
<p>이용자가 <b>글로벌 순위</b>를 열거나 한 판을 마치면, 그리고 <b>온라인 대결</b>을 시작하면
아래 정보가 개발자의 클라우드 서비스(Supabase, 호주 시드니 리전)로 전송되어 저장됩니다.
이 기능을 쓰지 않으면 전송되지 않습니다.</p>
<table>
  <tr><th>항목</th><th>내용과 쓰임</th></tr>
  <tr><td>닉네임</td><td>이용자가 정한 이름(최대 12자, 비우면 자동으로 만들어 짐). 순위표·대결 화면에 표시</td></tr>
  <tr><td>국기(국가 코드)</td><td>이용자가 고른 32개국 중 하나. 순위표·대결 화면에 표시</td></tr>
  <tr><td>점수·난이도·모드</td><td>판이 끝날 때의 점수, 난이도(쉽게/보통/어렵게), 모드(혼자/NPC/온라인). 순위 계산에 사용</td></tr>
  <tr><td>무작위 기기 식별자</td><td>앱이 처음 만들 때 무작위로 만드는 12자리 값(계정 아님, 기기 고유번호 아님).
    같은 사람의 기록을 이어 붙이고 같은 기기의 도배를 막는 데만 사용</td></tr>
  <tr><td>기록 시각</td><td>오늘의 순위를 한국 시간 자정에 새로 시작하기 위한 날짜·시각</td></tr>
</table>
<p>온라인 대결 중에는 위 닉네임·국기와 <b>지금 판의 점수·판 상태 요약</b>이 상대 이용자에게 실시간으로 전달됩니다
(대결이 끝나거나 나가면 연결이 끊기고 더 이상 전송되지 않습니다).</p>
<p>순위표에 오른 닉네임·국기·점수는 <b>앱을 쓰는 다른 이용자에게 공개</b>됩니다.
전화번호·이메일·주소·위치·연락처·사진은 받지 않으며, 광고 ID도 이 서버로 보내지 않습니다.</p>
```

### 5) 이후 항 번호
기존 3~10항 → **4~11항**으로 하나씩 밀립니다(3 광고→4, 4 아이템→5, 5 권한→6, 6 보관·파기→7, 7 아동→8, 8 권리→9, 9 문의→10, 10 변경→11).

### 6) 권한 항(구 5항 → 6항)에 한 줄 추가
`<li><b>인터넷 · 네트워크 상태</b> — 광고를 불러오고, 글로벌 순위·온라인 대결을 주고받는 데 사용합니다(혼자 하기는 오프라인 동작).</li>`
(기존 문장의 "광고를 불러오는 데만" 을 위와 같이 바꿈)

### 7) 보관과 파기 항(구 6항 → 7항) 교체

```html
<h2>7. 보관과 파기</h2>
<p>기기에 저장된 기록·설정은 앱을 삭제하면 함께 지워집니다.</p>
<p>글로벌 순위에 올린 기록(닉네임·국기·점수)은 <b>이용자가 지워 달라고 요청할 때까지</b> 보관됩니다.
기본 보관 기간은 없으며, 요청이 오면 확인 후 7일 안에 삭제합니다.
앱 안에서 닉네임을 바꾸면 다음 기록부터 새 이름으로 올라가고, 이전 이름은 남지 않습니다.</p>
<p>온라인 대결의 실시간 연결 기록은 경기가 끝나면 전송이 멈추고, 서버에는 순위용 점수만 남습니다.
광고와 관련해 Google이 보관하는 정보의 기간과 삭제 방법은 Google의 정책을 따릅니다.</p>
```

### 8) 이용자의 권리 항(구 8항 → 9항)에 추가

```html
<p>글로벌 순위에 올라간 내 기록(닉네임으로 찾을 수 있음)의 <b>삭제</b>를 원하시면
아래 문의처로 닉네임과 함께 알려 주세요. 본인 확인 뒤 7일 안에 지웁니다.
기기 식별자를 새로 만들면(앱 데이터 삭제) 그 기기는 새 기록으로 시작합니다.</p>
```

### 9) 아동 항(구 7항 → 8항)에 한 줄
`<p>글로벌 순위의 닉네임은 다른 이용자에게 공개되므로, 아동은 실명·연락처 등 개인정보를 닉네임으로 쓰지 않도록 안내합니다. 부적절한 표현은 앱에서 가려집니다.</p>`

---

## 바꿔야 할 자리 (English)

- Effective date → date of the 1.0.4 release.
- Replace the "In short" box:

```html
<div class="box">
  <b>In short</b> — There is no sign-up, and we never ask for your name, phone number, email or address.
  Solo game data stays on your device. If you use the <b>global ranking</b> or <b>online duels</b>,
  the <b>nickname, flag and score</b> you choose are sent to the developer's cloud (Supabase) and shown to other players
  (both features are optional). Google processes some data to serve ads (AdMob). There are <b>no in-app purchases</b>.
</div>
```

- Section 2 title → "Data kept only on your device"; add the nickname/flag line.
- Insert a new section 3 "Global ranking and online duels (data sent to a server)" with the same table in English:

```html
<h2>3. Global ranking and online duels (data sent to a server)</h2>
<p>When you open the <b>global ranking</b>, finish a round, or start an <b>online duel</b>, the following is sent to
the developer's cloud service (Supabase, Sydney region, Australia). If you do not use these features, nothing is sent.</p>
<table>
  <tr><th>Item</th><th>What it is and what it is used for</th></tr>
  <tr><td>Nickname</td><td>The name you choose (up to 12 characters; one is generated if you leave it blank). Shown on the ranking and in duels</td></tr>
  <tr><td>Flag (country code)</td><td>One of 32 countries you pick. Shown on the ranking and in duels</td></tr>
  <tr><td>Score, difficulty, mode</td><td>The score at the end of a round, difficulty (easy/normal/hard) and mode (solo/NPC/online). Used to compute ranks</td></tr>
  <tr><td>Random device identifier</td><td>A random 12-character value created on first launch (not an account, not a hardware ID). Used only to keep one player's records together and to block spam from one device</td></tr>
  <tr><td>Record time</td><td>Date and time, so the daily ranking restarts at midnight Korea time</td></tr>
</table>
<p>During an online duel, your nickname, flag, current score and a summary of your board are sent in real time to the other player.
The connection closes when the match ends or you leave. Nickname, flag and score on the ranking are <b>visible to other players</b>.
We do not receive your phone number, email, address, location, contacts or photos, and your advertising ID is not sent to this server.</p>
```

- Renumber sections 3–10 → 4–11; update the permissions bullet ("to load ads" → "to load ads and to exchange global-ranking and online-duel data; solo play works offline").
- Replace section 7 (Retention) and add the deletion request paragraph in section 9 (Your rights) and the children's note in section 8, mirroring the Korean text above.

---

## 스토어 신고 항목 (Apple App Privacy / Google Play 데이터 보안)

1.0.4를 올릴 때 아래를 새로 신고해야 합니다(1.0.3의 "추적 안 함 · 데이터 수집 없음"에서 바뀜).

| 스토어 항목 | 값 |
|---|---|
| 사용자 콘텐츠 (User Content) — 기타 | 수집함 · 앱 기능 · 연결된 사용자 정체성 없음(계정 없음) · 추적 아님 |
| 식별자 (Identifiers) — 기기 ID | 수집함 · 앱 기능 · 무작위 생성값 · 추적 아님 |
| 사용 데이터 (Usage Data) — 게임 플레이 | 수집함 · 앱 기능 · 추적 아님 |
| 전송 시 암호화 | 예 (HTTPS/WSS) |
| 삭제 요청 | 이메일(daeil.chang@gmail.com)로 요청 가능 |
| 제3자 | Supabase (호스팅), Google AdMob (광고) |

- Play Console "데이터 보안" 설문: 위 3개 항목 수집·암호화 전송·삭제 요청 가능으로 답변, 광고 목적은 AdMob 항목으로 별도.
- Apple: App Privacy에서 "Data Linked to You"가 아니라 **"Data Not Linked to You"**(계정이 없으므로)로 신고.
- 온라인 대결·순위는 이용자 간 콘텐츠(닉네임)를 보여 주므로 **신고·차단 수단**이 필요합니다 — 1.0.4에서는 비속어·특수문자 필터만 있고 신고 버튼은 없습니다. 심사에서 요구하면 "닉네임 변경 + 이메일 신고" 로 설명하고, 다음 업데이트에 신고 버튼을 넣는 것을 권합니다.
