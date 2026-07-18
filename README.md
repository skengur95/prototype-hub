# Prototype Hub

프로토타입 APK들을 목록으로 보여주고 다운로드받게 해주는 정적 페이지입니다. 앱이 아니라 웹페이지라서 빌드/배포 없이 파일만 올리면 됩니다.

## 로컬에서 확인하기

`crypto.subtle`은 HTTPS나 localhost에서만 동작하므로, 파일을 직접 더블클릭(`file://`)하면 비밀번호 확인이 실패할 수 있습니다. 아래처럼 로컬 서버로 열어서 테스트하세요.

```
npx serve .
```

브라우저에서 열리는 주소로 접속 후, 기본 비밀번호 `changeme` 를 입력해보세요.

## 비밀번호 바꾸기

1. 브라우저 콘솔(F12)에서 실행:
   ```js
   crypto.subtle.digest("SHA-256", new TextEncoder().encode("원하는비밀번호"))
     .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join("")))
   ```
2. 출력된 해시값을 [script.js](script.js)의 `PASSWORD_HASH` 에 붙여넣기.

이 방식은 완전한 보안이 아니라 "아무나 우연히 못 들어오게" 막는 용도입니다. 소스만 보면 우회 가능하니, 민감한 내용은 올리지 마세요.

## 프로토타입 추가하기

1. APK를 어딘가에 업로드 (추천: GitHub Releases — 무료, 버전 관리 편함, HTTPS 다운로드 링크 제공)
2. [prototypes.json](prototypes.json)에 항목 추가:
   ```json
   {
     "name": "게임 이름",
     "description": "한 줄 설명",
     "version": "0.2.0",
     "updatedAt": "2026-07-19",
     "icon": "https://.../icon.png",
     "apkUrl": "https://github.com/유저명/저장소/releases/download/v0.2.0/파일명.apk"
   }
   ```

## 배포하기 (GitHub Pages 예시)

1. 이 `PrototypeHub` 폴더를 별도 git 저장소로 만들어서 GitHub에 푸시 (Unity 프로젝트와 분리 권장)
2. 저장소 Settings → Pages → 브랜치를 `main`, 폴더를 `/ (root)`로 설정
3. 발급된 `https://유저명.github.io/저장소명/` 주소를 테스터들에게 공유

APK는 반드시 HTTPS로 제공되어야 안드로이드 브라우저에서 다운로드가 원활합니다 (GitHub Releases는 자동으로 HTTPS).

## 안드로이드에서 설치하기

테스터는 다운로드 후 "출처를 알 수 없는 앱" 설치를 허용해야 APK를 설치할 수 있습니다. Android 8 이상은 브라우저 앱별로 권한을 물어봅니다.
