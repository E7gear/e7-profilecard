# 에픽세븐 프로필 카드 자동 배치 도구 (Windows PC)

GPT가 만든 도형 설계(card.json)를 에픽세븐 PC 버전 프로필 카드 편집 화면에 도형 하나씩 자동으로 올려 주는 도구입니다. 저장은 게임에서 직접 합니다.

**다운로드:** [E7_ProfileCard_Windows.zip](https://github.com/E7gear/e7-profilecard/releases/latest/download/E7_ProfileCard_Windows.zip)

### 사용 순서 (자세한 내용은 압축 안의 `00_시작하기.txt`)
1. 압축을 풀고 Python을 설치합니다(이미 있으면 건너뜀).
2. `01_setup.cmd`를 실행합니다.
3. ChatGPT에 `E7_ProfileCard_Kit.zip`과 그림을 첨부하고 `GPT_요청문.txt`를 붙여 넣어 card.json을 받은 뒤 `내_카드` 폴더에 저장합니다.
4. `viewer.html`에서 완성 모습을 확인합니다.
5. Windows 화면 배율 100%, 게임 해상도 1280×720으로 맞추고 빈 프로필 카드를 엽니다.
6. `02_connect.cmd` → `03_place.cmd` 순서로 실행하고 card.json을 고릅니다.
7. 첫 도형을 확인한 뒤 나머지를 올리고, 게임에서 직접 저장합니다.

### 주의
- 게임에 자동으로 입력하는 도구입니다. 게임 운영정책을 확인하고 본인 책임으로 사용하세요.
- 게임 업데이트로 편집 화면이 바뀌면 위치가 틀어질 수 있습니다.
- 다른 사람에게는 처음 받은 ZIP을 그대로 전달하세요.
