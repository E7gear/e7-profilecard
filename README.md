# 에픽세븐 프로필 카드 자동 배치 도구 (Windows PC)

GPT가 만든 도형 설계(card.json)를 에픽세븐 PC 버전 프로필 카드 편집 화면에 도형 하나씩 자동으로 올려 주는 도구입니다. 저장은 게임에서 직접 합니다.

**다운로드:** [E7ProfileCard-Windows.zip](https://github.com/E7gear/e7-profilecard/releases/latest/download/E7ProfileCard-Windows.zip) (한국어·영어 공용)

**카드 갤러리:** [e7gear.github.io/e7-profilecard](https://e7gear.github.io/e7-profilecard/) — 다른 사람이 만든 카드를 구경하고 card.json을 받거나, 내 카드를 올려 공유할 수 있습니다.

### AI로 만들 때 추천 설정
- 모델: **GPT 6.3 Astra 이상급** AI를 추천합니다. (Claude Opus 5.6도 작업 확인)
- 추론(생각) 강도: **Extra High 이상**을 추천합니다.
- 더 낮은 모델이나 추론 강도에서는 도형 수가 모자라거나 모양이 크게 어긋날 수 있습니다.

### 사용 순서 (자세한 내용은 압축 안의 `시작하기 (Read me).txt`)
1. 압축을 풀고 폴더를 바탕화면이나 문서 폴더에 둡니다(원드라이브 같은 동기화 폴더는 피하기). Python은 설치하지 않아도 됩니다.
2. `E7ProfileCard.exe`를 실행합니다. "Windows의 PC 보호" 창이 뜨면 [추가 정보] → [실행]을 누릅니다.
3. 카드를 준비합니다. 아래 중 편한 방법을 쓰세요.
   - **AI로 만들기:** [내 카드] 탭의 [GPT 키트 폴더 열기]를 누르고, ChatGPT에 키트 ZIP과 그림을 첨부한 뒤 요청문 파일의 내용을 붙여 넣어 보냅니다. 받은 card.json은 [파일 가져오기]로 넣습니다.
   - **직접 만들기:** [편집기] 탭을 쓰거나, 설치 없이 [웹 편집기](https://e7gear.github.io/e7-profilecard/editor.html)에서 만듭니다. 글자나 특수문자(★♥ 등)도 텍스트로 넣을 수 있습니다(최대 20개).
   - **갤러리에서 가져오기:** [갤러리] 탭에서 공개된 카드를 가져옵니다.
4. Windows 화면 배율을 100%로 맞추고, 게임을 창 모드로 켜서 빈 프로필 카드를 엽니다. 편집 화면 오른쪽 위의 "레이어 표시"를 켭니다.
5. [게임에 올리기] 탭에서 카드를 고르고 [게임 연결]을 누릅니다. 창 크기는 1280×720으로 자동으로 맞춰집니다.
6. [첫 도형 1개 올리기]로 하나만 먼저 올려 확인한 뒤 나머지를 올리고, 게임에서 직접 저장합니다.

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

**Download:** [E7ProfileCard-Windows.zip](https://github.com/E7gear/e7-profilecard/releases/latest/download/E7ProfileCard-Windows.zip) (one file for English and Korean)

**Card gallery:** [e7gear.github.io/e7-profilecard](https://e7gear.github.io/e7-profilecard/) — browse cards made by others, download their card.json, or share your own.

### Recommended AI settings
- Model: an AI at the level of **GPT 6.3 Astra or better** is recommended. (Claude Opus 5.6 is also confirmed to work.)
- Reasoning effort: **Extra High or higher** is recommended.
- With weaker models or lower reasoning effort, the design may have too few shapes or come out noticeably off.

### How to use
1. Extract the ZIP and put the folder on your Desktop or in Documents (avoid cloud-synced folders such as OneDrive). You don't need to install Python.
2. Run `E7ProfileCard.exe`. If "Windows protected your PC" appears, click [More info] → [Run anyway].
3. Get a card ready in any of these ways:
   - **With AI:** in the [My cards] tab, click [Open AI kit folder]. In ChatGPT, attach the kit ZIP and a picture, paste the text from the prompt file, and send. Add the card.json you get with [Import files].
   - **By hand:** use the [Editor] tab, or the [web editor](https://e7gear.github.io/e7-profilecard/editor.html) with nothing to install. You can also add letters or symbols (★♥ etc.) as text (up to 20).
   - **From the gallery:** bring in a published card from the [Gallery] tab.
4. Set Windows display scale to 100%, run the game in windowed mode and open a blank profile card. Tick "Show layers" at the top right of the card editor.
5. In the [Place in game] tab, choose your card and click [Connect to game]. The window is resized to 1280x720 automatically.
6. Click [Place the first shape] and check it, then place the rest and save the card in the game yourself.

See `시작하기 (Read me).txt` in the ZIP for details (Korean, English and Traditional Chinese).

**Notes**
- This tool sends automated input to the game. Check the game's terms of service and use it at your own risk.
- Do not use it to make or upload cards that are sexual or infringe other people's rights. Cards you put in the game without submitting them to the gallery cannot be reviewed by the operator; their content and consequences, including game sanctions, are your responsibility. Under the [terms of use](https://e7gear.github.io/e7-profilecard/terms.html), the gallery does not publish sexual cards.
- Tested on the global server (STOVE PC client). Always check the first shape before placing the rest.
- A game update may change the editor layout and shift positions.

### License
Personal use and free sharing of the original ZIP only. Modified redistribution and selling are not allowed. Card JSON files you make are yours to share. See [LICENSE](LICENSE). Unofficial fan-made tool; rights to game-related assets belong to their owners, including Smilegate and Super Creative.
