# 에픽세븐 프로필 카드 자동 배치 도구 (Windows PC)

GPT가 만든 도형 설계(card.json)를 에픽세븐 PC 버전 프로필 카드 편집 화면에 도형 하나씩 자동으로 올려 주는 도구입니다. 저장은 게임에서 직접 합니다.

**다운로드:** [E7_ProfileCard_Windows.zip](https://github.com/E7gear/e7-profilecard/releases/latest/download/E7_ProfileCard_Windows.zip)

**카드 갤러리:** [e7gear.github.io/e7-profilecard](https://e7gear.github.io/e7-profilecard/) — 다른 사람이 만든 카드를 구경하고 card.json을 받거나, 내 카드를 올려 공유할 수 있습니다.

### AI로 만들 때 추천 설정
- 모델: **GPT 6.3 Astra 이상급** AI를 추천합니다.
- 추론(생각) 강도: **Extra High 이상**을 추천합니다.
- 더 낮은 모델이나 추론 강도에서는 도형 수가 모자라거나 모양이 크게 어긋날 수 있습니다.

### 사용 순서 (자세한 내용은 압축 안의 `00_시작하기.txt`)
1. 압축을 풀고 Python을 설치합니다(이미 있으면 건너뜀).
2. `01_setup.cmd`를 실행합니다.
3. ChatGPT에 `E7_ProfileCard_Kit.zip`과 그림을 첨부하고 `GPT_요청문.txt`를 붙여 넣어 card.json을 받은 뒤 `내_카드` 폴더에 저장합니다.
4. `viewer.html`에서 완성 모습을 확인합니다. AI 대신 `editor.html`에서 직접 만들 수도 있습니다. 글자나 특수문자(★♥ 등)를 텍스트로 넣을 수도 있습니다(최대 20개).
5. Windows 화면 배율 100%로 맞추고, 게임을 창 모드로 켜서 빈 프로필 카드를 엽니다. 창 크기는 `03_place.cmd`가 1280×720으로 자동으로 맞춥니다.
6. `02_connect.cmd` → `03_place.cmd` 순서로 실행하고 card.json을 고릅니다.
7. 첫 도형을 확인한 뒤 나머지를 올리고, 게임에서 직접 저장합니다.

### 주의
- 게임에 자동으로 입력하는 도구입니다. 게임 운영정책을 확인하고 본인 책임으로 사용하세요.
- 선정적이거나 다른 사람의 권리를 침해하는 카드를 만들거나 게임에 올리는 데 사용하지 마세요. 갤러리에 등록하지 않고 직접 게임에 올린 카드는 운영자가 확인하거나 관리할 수 없으며, 그 내용과 결과(게임 제재 포함)는 이용자 책임입니다. 갤러리는 [이용약관](https://e7gear.github.io/e7-profilecard/terms.html)에 따라 선정적인 카드를 공개하지 않습니다.
- 게임 업데이트로 편집 화면이 바뀌면 위치가 틀어질 수 있습니다.
- 다른 사람에게는 처음 받은 ZIP을 그대로 전달하세요.


### 라이선스
개인적인 사용과 원본 ZIP 무료 전달만 허용합니다. 수정본 배포와 판매는 금지입니다. 직접 만든 카드 JSON은 자유롭게 공유해도 됩니다. 자세한 내용은 [LICENSE](LICENSE)를 보세요. 비공식 팬 제작 도구이며, 게임 관련 자산의 권리는 Smilegate와 Super Creative 등 원저작권자에게 있습니다.

---

## English

**Epic Seven Profile Card Auto-Placer (Windows PC)** takes a shape design (card.json) made by an AI such as ChatGPT and places it shape by shape in the profile card editor of the Epic Seven PC client. You save the card yourself.

**Download:** [E7_ProfileCard_Windows_EN.zip](https://github.com/E7gear/e7-profilecard/releases/latest/download/E7_ProfileCard_Windows_EN.zip)

**Card gallery:** [e7gear.github.io/e7-profilecard](https://e7gear.github.io/e7-profilecard/) — browse cards made by others, download their card.json, or share your own.

### Recommended AI settings
- Model: an AI at the level of **GPT 6.3 Astra or better** is recommended.
- Reasoning effort: **Extra High or higher** is recommended.
- With weaker models or lower reasoning effort, the design may have too few shapes or come out noticeably off.

### How to use
1. Extract the ZIP and install Python if you don't have it.
2. Run `01_setup.cmd`.
3. In ChatGPT, attach `E7_ProfileCard_Kit_EN.zip` and a picture, paste `AI_PROMPT.txt`, and save the card.json you get into `my_cards`.
4. Check the result in `viewer.html`. You can also build a card yourself in `editor.html`. You can also add letters or symbols (★♥ etc.) as text (up to 20).
5. Set Windows display scale to 100%, run the game in windowed mode and open a blank profile card. `03_place.cmd` resizes the window to 1280x720 automatically.
6. Run `02_connect.cmd`, then `03_place.cmd`, and choose your card.json.
7. Check the first shape, place the rest, and save the card in the game yourself.

See `00_README.txt` in the ZIP for details.

**Notes**
- This tool sends automated input to the game. Check the game's terms of service and use it at your own risk.
- Do not use it to make or upload cards that are sexual or infringe other people's rights. Cards you put in the game without submitting them to the gallery cannot be reviewed by the operator; their content and consequences, including game sanctions, are your responsibility. Under the [terms of use](https://e7gear.github.io/e7-profilecard/terms.html), the gallery does not publish sexual cards.
- Tested on the global server (STOVE PC client). Always check the first shape before placing the rest.
- A game update may change the editor layout and shift positions.

### License
Personal use and free sharing of the original ZIP only. Modified redistribution and selling are not allowed. Card JSON files you make are yours to share. See [LICENSE](LICENSE). Unofficial fan-made tool; rights to game-related assets belong to their owners, including Smilegate and Super Creative.
