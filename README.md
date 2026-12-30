# 운동기록 PWA

## GitHub Pages 배포 (무료 공개 저장소 기준)

1. 이 ZIP의 압축을 풀기.
2. GitHub에서 새 저장소를 생성하기 (예: workout-log, Public).
3. 저장소의 Add file → Upload files에서 압축을 푼 파일들을 저장소 최상위에 업로드하고 Commit changes.
   - index.html, manifest.webmanifest, sw.js, PNG 아이콘 3개가 같은 위치에 있어야 함.
   - .nojekyll도 가능하면 함께 업로드하기.
   - ZIP 파일 자체를 올리지 말고 내부 파일을 올려야 함.
4. 저장소 Settings → Pages → Build and deployment에서 Source: Deploy from a branch, Branch: main, Folder: /(root) 선택 후 Save.
5. 배포가 완료되면 Settings → Pages에 표시되는 HTTPS 웹 주소를 열기.

GitHub 공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 아이폰에 설치

1. 인터넷이 연결된 상태에서 Safari로 배포 주소 접속.
2. 화면 상단 '오프라인 준비 완료'가 표시될 때까지 기다리기.
3. Safari 공유 버튼 → 홈 화면에 추가 → 웹 앱으로 열기(표시되는 경우) → 추가.
4. 홈 화면의 운동기록 아이콘으로 한 번 실행하고, 이 화면에서도 '오프라인 준비 완료' 확인.
5. 비행기 모드에서 Wi-Fi도 끄고 홈 화면 아이콘을 다시 열어 운동 기록 기능을 확인하기.
6. 앞으로 운동할 때 홈 화면 아이콘으로만 실행하면 됨.

## 데이터 저장 및 주의사항

- 중량과 반복 횟수를 입력하면 즉시 기기의 localStorage에 저장됨.
- 새 운동은 기본 3세트로 생성됨. 중량은 드롭다운에서 선택할 수 있음.
- 앱 파일을 미리 캐시하므로 설치 완료 후 인터넷 없이도 재실행할 수 있음.
- 운동 기록은 GitHub나 외부 서버에 전송하지 않음. GitHub Pages 주소 및 앱 소스는 공개될 수 있어도 운동 기록은 해당 기기 안에만 존재함.
- Safari 탭의 기록과 홈 화면 웹 앱의 저장소가 다를 수 있으므로, 홈 화면에 설치한 뒤 거기에서만 기록하는 것을 권장.
- 브라우저 데이터 삭제, 기기 변경, 앱 삭제 또는 시스템의 저장공간 정리로 기록이 없어질 수 있음. 운동 관리 → 백업 내보내기를 이용하여 주기적으로 JSON 파일을 파일 앱 등에 보관하고 필요할 때 백업 가져오기를 이용하기.
- 백업 JSON/CSV에는 개인 운동 기록이 들어 있음. 공개 저장소에 올리지 않기.
- 기존 HTML에서 기록한 경우 JSON을 내보낸 뒤 새 앱에서 가져오기.
- 앱 업데이트 시 같은 주소에 파일을 덮어쓰면 됨. 새 앱 파일 배포 시 sw.js의 REVISION 값도 바꿔야 새 캐시가 설치됨. 새 버전 적용은 앱을 종료하고 다시 열거나 새로고침하면 됨.

## 파일 구성

- index.html: 운동 기록 앱
- manifest.webmanifest: 홈 화면 웹 앱 설정
- sw.js: 오프라인 캐싱
- icon-192.png, icon-512.png, apple-touch-icon.png: 앱 아이콘
- .nojekyll: GitHub Pages 정적 파일 배포 설정
