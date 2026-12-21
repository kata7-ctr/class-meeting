# 🌙 학급 토의방 — 설치 안내

학생들은 계정 없이 QR 코드나 링크로 들어와 채팅하고 👍/👎로 의견을 모읍니다.
선생님은 회의마다 주제를 정하고, 결정된 내용은 **📚 우리 반 결정 기록**에 계속 남습니다.

## 파일
| 파일 | 하는 일 |
|---|---|
| `index.html` | 토의방 화면 (고치지 않아도 됨) |
| `config.js` | 반 이름, 선생님 비밀번호, Firebase 설정 — **이 파일만 고칩니다** |

---

## 1단계. Firebase 만들기 (실시간 저장소, 무료, 처음 한 번만)
1. https://console.firebase.google.com 에서 Google 계정으로 로그인한 뒤 **프로젝트 추가**를 누릅니다. 예: `seonbu-class53`. 애널리틱스는 꺼도 됩니다.
2. 왼쪽 메뉴에서 **빌드 → Realtime Database → 데이터베이스 만들기**를 누릅니다.
   - 위치: **싱가포르(asia-southeast1)**
   - 보안 규칙: 아무거나 고르고 다음으로 넘어갑니다. 아래 3번에서 바꿉니다.
3. Realtime Database의 **규칙** 탭에서 내용을 모두 지우고 아래 내용을 붙여 넣은 뒤 **게시**합니다.
   (테스트 모드와 달리 30일이 지나도 닫히지 않습니다.)
   ```json
   {
     "rules": {
       ".read": false,
       ".write": false,
       "classes": {
         "$classId": {
           ".read": true,
           ".write": true,
           "msgs": {
             "$mid": {
               "$msg": {
                 ".validate": "newData.child('text').isString() && newData.child('text').val().length <= 60"
               }
             }
           }
         }
       }
     }
   }
   ```
4. 왼쪽 위 ⚙️ **프로젝트 설정 → 내 앱 → 웹(</>)** 아이콘을 눌러 앱을 등록합니다. 이름은 아무거나 써도 되고, 호스팅은 체크하지 않습니다.
5. 화면에 나오는 `const firebaseConfig = { ... }`에서 **중괄호 `{ ... }` 부분**을 복사합니다.
   `databaseURL` 줄이 없으면 Realtime Database 화면 위쪽의 주소(`https://...firebasedatabase.app`)를 직접 추가합니다.

## 2단계. config.js 고치기
```js
window.CLASS_CONFIG = {
  className: "5학년 3반",
  classId: "class53",
  teacherPin: "7392",            // ← 꼭 바꾸기
  firebase: { apiKey: "...", authDomain: "...", databaseURL: "...", projectId: "...", appId: "..." }
};
```

## 3단계. 깃허브에 올리기
1. https://github.com 에서 **New repository**를 누릅니다. 이름은 예를 들어 `class-meeting`으로 하고, **Public**으로 만듭니다.
2. **uploading an existing file**을 눌러 `index.html`과 `config.js`를 끌어다 놓고 **Commit changes**를 누릅니다.
3. **Settings → Pages**로 갑니다. Source는 **Deploy from a branch**, Branch는 **main / (root)**를 고르고 **Save**를 누릅니다.
4. 1~2분 뒤 `https://내아이디.github.io/class-meeting/` 주소가 생깁니다.

## 4단계. 사용하기
1. 주소를 열고 **🔒 선생님**을 누른 뒤 비밀번호를 입력하고 **📱 QR 코드 → 🖨️ 인쇄**를 누릅니다. 출력한 QR은 교실에 붙여 두면 계속 쓸 수 있습니다.
2. **➕ 새 회의 만들기**에서 주제를 정하고 추가 투표 방식을 고릅니다. 방식은 1~6교시, 요일, 직접 입력 중에서 고를 수 있습니다.
3. 학생들이 QR로 들어오면 진행 중인 회의방으로 **자동 입장**합니다.
4. **✅ 회의 종료하고 결정하기**에서 결정할 의견을 고르면 모든 화면에 결과가 발표되고 기록에 저장됩니다.
5. 지난 결정은 처음 화면의 **📚 우리 반 결정 기록**에서 언제든 볼 수 있습니다. 채팅 과정도 다시 볼 수 있습니다.
   선생님은 기록 상세 화면에서 **다시 열기**와 **기록 삭제**를 할 수 있습니다.

## 다른 반도 함께 쓰려면
주소 뒤에 `?class=class51`처럼 붙이면 기록이 완전히 분리된 별도 토의방이 됩니다.
QR 코드도 그 주소로 만들어집니다.

## 알아 둘 점
- 깃허브 저장소가 공개라서 `config.js`의 비밀번호를 볼 수 있는 사람이 있을 수 있습니다. 중요한 비밀번호는 쓰지 마세요.
- 주소를 아는 사람은 기록을 볼 수 있습니다. 그래서 학생 이름은 **"번호 + 이름(성 빼고)"** 정도로 쓰는 것을 권합니다.
- Firebase 무료 요금제(Spark)는 동시 접속 100명, 저장 1GB까지 무료입니다. 학급에서 쓰기에는 충분합니다.
