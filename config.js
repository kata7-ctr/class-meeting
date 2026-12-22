/* =====================================================================
   ✏️ 학급 토의방 설정 파일 — 이 파일만 고치면 됩니다
   (index.html은 고치지 않아도 돼요)
   ===================================================================== */
window.CLASS_CONFIG = {
  // 화면 맨 위에 보이는 제목
  title: "우리들끼리 회의방",

  // 반 이름
  className: "5학년 3반",

  // 반을 구분하는 영어/숫자 이름 (다른 반도 같이 쓸 때 서로 섞이지 않게)
  classId: "class53",

  // 선생님 메뉴 비밀번호 — 꼭 바꿔 주세요!
  // (깃허브에 공개되는 파일이라 아주 중요한 비밀번호는 쓰지 마세요)
  teacherPin: "0503",

  // Firebase 설정: 콘솔에서 복사한 firebaseConfig 내용을 붙여넣으세요.
  // null 이면 "체험 모드"(이 기기 안에서만 동작)로 열립니다.
  firebase: {
    apiKey: "AIzaSyDhhqXBgxdSzHCoRieieOICkInFSDiOEeY",
    authDomain: "seonbu-class53.firebaseapp.com",
    databaseURL: "https://seonbu-class53-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "seonbu-class53",
    storageBucket: "seonbu-class53.firebasestorage.app",
    messagingSenderId: "64314263912",
    appId: "1:64314263912:web:1084a7b565c1f905fa6edd"
  }

  /* 붙여넣기 예시)
  firebase: {
    apiKey: "AIza....",
    authDomain: "my-class.firebaseapp.com",
    databaseURL: "https://my-class-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "my-class",
    storageBucket: "my-class.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
  }
  */
};
