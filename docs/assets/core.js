'use strict';
// Shared code for the gallery, upload and admin pages. DATA comes from data.js (shapes, masks, palette).
const CFG = {
  url: 'https://eadfgrdofshzaigathoe.supabase.co',
  key: 'sb_publishable_L2yOJSl2cs1zX6Z_g3jVmg_60zM4-Ee',
  table: 'profile_cards',
  tool: 'https://github.com/E7gear/e7-profilecard',
  // One Windows program for both languages (E7ProfileCard.exe).
  zipKo: 'https://github.com/E7gear/e7-profilecard/releases/latest/download/E7ProfileCard-Windows.zip',
  zipEn: 'https://github.com/E7gear/e7-profilecard/releases/latest/download/E7ProfileCard-Windows.zip',
};
const W = 378, H = 558, FIELDS = ['type', 'x', 'y', 'width', 'height', 'rotation', 'color', 'opacity'];
const OPTIONS = { maxLayers: 130, nativeShapes: true, nativeScaleDimensions: { width: 378, height: 558 }, minSizePixels: 10 };
const $ = id => document.getElementById(id);

const TXT = {
  unofficial: ['비공식 팬 프로젝트입니다. Epic Seven © Smilegate / Super Creative.', 'Unofficial fan project. Epic Seven © Smilegate / Super Creative.'],
  unreadN: ['안 읽은 소식 {n}개', '{n} unread'],
  navGallery: ['작품', 'Works'], navUpload: ['작품 등록', 'Submit'], navEditor: ['편집기', 'Editor'], navGuide: ['제작 안내', 'How it works'], navCommission: ['커미션', 'Commissions'], navContact: ['문의', 'Contact'],
  navTool: ['Windows 도구 내려받기', 'Download the Windows tool'], navToolRest: [' 도구 내려받기', ' tool'],
  mainMenu: ['주 메뉴', 'Main menu'], menu: ['메뉴 열기', 'Open menu'], order: ['정렬', 'Sort'],
  themeOn: ['야간 모드 켜기', 'Turn on night mode'], themeOff: ['야간 모드 끄기', 'Turn off night mode'],
  noticeTag: ['공지', 'Notice'], noticeOpen: ['자세히 보기', 'Read more'], noticeOk: ['확인했어요', 'Got it'], noticeSrc: ['공식 안내', 'Official policy'],
  outTitle: ["갤러리를 복구했습니다", "The gallery is back"],
  out1: ["최근 갤러리에서 작품을 불러올 수 없었습니다. 이용자가 늘면서 작품을 저장한 외부 서버의 이번 달 데이터 전송 한도를 넘었고, 서버가 요청을 막았기 때문입니다. 해킹 때문에 생긴 일은 아닙니다.", "Recently the gallery could not load any works. As more people visited, the site passed this month's data limit on the outside server that stored them, and the server began refusing requests. It was not caused by hacking."],
  out2: ["보관하던 백업으로 12월 28일 새벽까지 공개된 작품 377점을 복구했습니다. 지금은 작품을 보고 설계 파일을 받을 수 있습니다. 같은 이유로 갤러리가 멈추지 않도록 작품을 불러오는 방식도 바꿨습니다.", "We restored the 377 works published up to early December 28 (KST) from a backup. You can browse them and download designs again. We also changed how works are loaded so that the gallery does not stop for the same reason."],
  out3: ["아직 쓸 수 없는 기능", "Not available yet"],
  outA: ["작품 등록, 커미션, 12월 28일 새벽 이후 공개된 작품: 서버 한도가 초기화되는 1월 11일쯤 다시 열 예정입니다.", "Submissions, commissions, and works published after early December 28: we plan to reopen them around January 11, when the server limit resets."],
  outB: ["Windows 프로그램 안의 갤러리는 2026.12.30.1 버전에서 고쳤습니다. 프로그램에서 [업데이트]를 눌러 주세요.", "The gallery inside the Windows program is fixed in version 2026.12.30.1. Please click [Update] in the program."],
  out4: ["불편을 드려 죄송합니다.", "We are sorry for the trouble."],
  noticeOld: ["이전 공지", "Earlier notice"],
  noticeTitle: ['일부 작품을 갤러리에서 삭제했습니다', 'Some works have been removed from the gallery'],
  notice1: ['권리사의 공식 안내를 확인한 결과, 캐릭터로 만든 팬 그림이나 아이콘을 인터넷에 올리는 것을 막는 회사가 있어 아래 작품의 카드 10장을 갤러리에서 삭제했습니다. 처음에 함께 내렸던 아이돌마스터 카드 11장은 안내를 다시 확인해 공개로 되돌렸습니다.', 'We checked the official policies of rights holders. Some do not allow fan art or icons made from their characters to be posted online, so we have removed 10 cards based on the works below from the gallery. The 11 THE IDOLM@STER cards we first removed are public again after we rechecked the policy.'],
  noticeA: ['봇치 더 록! (호분샤)', 'Bocchi the Rock! (Houbunsha)'],
  noticeB: ['블루 록, 야니네코, 모노가타리 시리즈 (고단샤)', 'Blue Lock, Yani Neko, Monogatari series (Kodansha)'],
  noticeC: ['장송의 프리렌 (쇼가쿠칸)', 'Frieren: Beyond Journey’s End (Shogakukan)'],
  notice2: ['카드를 만드신 분들의 잘못은 아닙니다. 당분간 위 작품의 카드는 새로 등록해도 공개되지 않습니다. 다른 작품도 같은 안내가 확인되면 삭제될 수 있습니다.', 'This is not the fault of the people who made them. For now, new cards based on these works will not be published. Other works may also be removed if we find a similar policy.'],
  notice3: ['잘못 삭제된 카드가 있거나 팬아트를 허용한다는 공식 안내를 알고 계시면 문의로 알려 주세요.', 'If a card was removed by mistake, or you know of an official policy that allows fan art, please contact us.'],
  works: ['작품', 'Works'], count: ['{n}점', 'Works: {n}'],
  search: ['작품명, 업로더', 'Title or uploader'],   newest: ['최신순', 'Newest'], oldest: ['오래된 순', 'Oldest'],
  popular: ['전체 인기순', 'All-time popular'], popMonth: ['한 달 인기순', 'Popular this month'], popWeek: ['지난주 인기순', 'Popular this week'],
  layersN: ['{n}겹', '{n} layers'], dlCount: ['{n}회 받음', 'Downloads: {n}'],
  dlMonth: ['30일간 {n}회 받음', '{n} downloads in 30 days'], dlWeek: ['7일간 {n}회 받음', '{n} downloads in 7 days'],
  empty: ['아직 공개된 작품이 없습니다', 'No works yet'], emptySub: ['첫 작품을 등록해 주세요.', 'Be the first to submit one.'],
  noMatch: ['검색 결과가 없습니다', 'No matching works'], noMatchSub: ['다른 작품명이나 업로더 이름으로 찾아보세요.', 'Try another title or uploader.'],
  more: ['작품 더 불러오기', 'Load more works'], loading: ['불러오는 중…', 'Loading…'],
  srvPaused: ["지금은 작품 등록과 커미션을 쓸 수 없습니다. 이용자가 늘어 서버의 이번 달 사용 한도를 넘었고, 한도가 초기화되면 다시 열립니다. 작품 보기와 받기, 편집기는 그대로 쓸 수 있습니다.", "Submissions and commissions are unavailable for now. The site passed this month's server limit and they will open again when it resets. Browsing and downloading works and the editor still work."],
  galUntil: ["{d}까지 공개된 작품입니다. 서버 사용 한도 때문에 새 작품과 받은 수는 잠시 반영되지 않습니다.", "Works published up to {d}. New works and download counts are on hold because of a server limit."],
  loadFail: ['작품을 불러오지 못했습니다', 'Could not load the works'], loadFailSub: ['잠시 뒤 다시 시도해 주세요.', 'Please try again in a moment.'], retry: ['다시 시도', 'Try again'],
  procTitle: ['한 장의 카드가 완성되기까지', 'From design to profile card'],
  p1t: ['도구 내려받기', 'Get the tool'], p1: ['압축을 풀고 실행합니다. 별도의 설치 과정은 없습니다.', 'Unzip and run. Nothing to install.'],
  p2t: ['설계와 편집', 'Design and edit'], p2: ['원화를 바탕으로 설계안을 만들고, 편집기에서 레이어 단위로 다듬습니다.', 'Draft a design from the artwork, then refine it layer by layer in the editor.'],
  p3t: ['게임에 배치', 'Place in the game'], p3: ['설계 순서대로 도형을 게임 편집 화면에 자동으로 배치합니다.', 'The tool places each shape on the in-game editor in design order.'],
  shapes: ['도형', 'shapes'], texts: ['텍스트', 'texts'], by: ['업로더', 'Uploaded by'], registered: ['{d} 등록', 'Added {d}'],
  statLayers: ['레이어', 'Layers'], statKinds: ['도형 종류', 'Shape kinds'], statDl: ['받은 수', 'Downloads'], statTexts: ['텍스트', 'Texts'],
  colors: ['사용한 색', 'Colors used'],
  dlJson: ['설계 파일 받기', 'Download design'], openEditor: ['편집기에서 열기', 'Open in editor'], copyJson: ['설계 복사', 'Copy design'], copyLink: ['링크 복사', 'Copy link'],
  copied: ['복사했습니다.', 'Copied.'], play: ['쌓아 보기', 'Play'], stop: ['멈춤', 'Pause'], close: ['닫기', 'Close'],
  layer: ['레이어', 'Layer'], layerOrder: ['맨 아래부터 쌓는 순서', 'Stacked from the bottom'],
  layerInfo: ['{s} · 팔레트 {r}행 {c}열', '{s} · palette row {r}, column {c}'],
  layerNums: ['중심 {x}, {y} · {w} × {h} · 회전 {a}° · 불투명도 {o}%', 'center {x}, {y} · {w} × {h} · {a}° · opacity {o}%'],
  textsTop: ['마지막에 텍스트 {n}개가 맨 위에 올라갑니다.', '{n} text layers go on top at the end.'],
  howTitle: ['게임에 옮기는 방법', 'Building it in the game'],
  how: ['Windows 도구(E7ProfileCard.exe)의 갤러리에서 이 작품을 바로 가져오거나, 설계 파일을 받아 내_카드 폴더에 넣은 뒤 [게임에 올리기]로 올리세요. 설계는 도구의 편집기나 이 사이트의 [편집기에서 열기]로 고칠 수도 있습니다. 직접 따라 그릴 때는 레이어 1부터 도형과 색을 고른 뒤 불투명도, 각도, 크기, 중심 순으로 맞추세요. 좌표는 카드 왼쪽 위가 기준입니다.',
        'Import this work from the gallery tab of the Windows tool (E7ProfileCard.exe), or download the design into its my_cards folder, then use [Place in the game]. You can also edit it in the tool\'s editor, or on this site with [Open in editor]. To copy it by hand, go from layer 1: pick the shape and color, then set opacity, angle, size and center. Coordinates start at the card\'s top left.'],
  giftTool: ['Windows 프로그램에서도 같은 선물 상자를 열 수 있어요.', 'The same gift box also opens in the Windows tool.'],
  toolLink: ['Windows 도구 받기 →', 'Get the Windows tool →'],
  notFound: ['작품을 찾을 수 없습니다. 내려갔거나 아직 확인 전일 수 있습니다.', 'Work not found. It may have been removed or is not reviewed yet.'],
  // upload
  upTitle: ['작품 등록', 'Submit a work'],
  upLead: ['편집기나 GPT로 만든 설계 파일(card.json)을 올려 주세요. 관리자가 확인한 뒤 갤러리에 공개됩니다.',
           'Upload a design file (card.json) made in the editor or with GPT. It appears in the gallery after review.'],
  st1: ['1 설계 파일', '1 Design file'], st2: ['2 작품 정보', '2 Details'], st3: ['3 확인 요청', '3 Send for review'],
  pickFile: ['설계 파일 고르기', 'Choose design file'], dropHint: ['파일을 이 창에 끌어다 놓아도 됩니다.', 'Or drop the file anywhere on this page.'],
  orPaste: ['또는 설계 내용(JSON) 붙여 넣기', 'Or paste the design JSON'],
  check: ['검사', 'Check'], fTitle: ['작품명', 'Title'], fAuthor: ['업로더 이름', 'Uploader name'],
  fNote: ['작품 소개 (선택)', 'About this work (optional)'],
  agree: ['제가 만들었거나 사용 허락을 받은 작품이며, 이용약관에 동의해요.', 'I made this or have permission to use it, and I accept the terms.'],
  noNsfw: ["노출이 심하거나 선정적인 카드는 공개되지 않아요. 실존 인물을 소재로 한 가벼운 풍자·패러디는 비하·모욕·성적 표현이나 거짓 사실이 없는 경우 공개돼요.", "Revealing or sexual cards are not published. Light satire or parody of real people is published if it has no degrading, insulting or sexual content and no false claims."],
  submit: ['확인 요청 보내기', 'Send for review'], sending: ['보내는 중…', 'Sending…'],
  sent: ['확인 요청을 보냈습니다. 관리자가 확인하면 갤러리에 공개됩니다.', 'Sent! It will appear in the gallery after review.'],
  needCard: ['먼저 설계 파일을 고르거나 붙여 넣어 주세요.', 'Choose or paste a design file first.'],
  needFields: ['작품명과 업로더 이름을 적고 동의에 체크해 주세요.', 'Enter a title and uploader name, and tick the agreement.'],
  badJson: ['JSON을 읽지 못했습니다.', 'Could not read the JSON.'],
  badFmt: ['프로필 카드 설계 형식이 아닙니다.', 'This is not a profile card design.'],
  okFmt: ['설계 형식 통과', 'Design format OK'], okLayers: ['레이어 {n} / 130', '{n} / 130 layers'], okColors: ['게임 26색만 사용', 'Only the 26 game colors'],
  textN: ['텍스트 레이어 {n}개', '{n} text layers'], noText: ['텍스트 레이어 없음', 'No text layers'],
  fixed: ['범위를 벗어난 값 {n}개를 게임 허용 범위로 맞췄습니다.', '{n} out-of-range values were adjusted to the game limits.'],
  wait: ['방금 보냈습니다. 1분 뒤에 다시 보낼 수 있습니다.', 'You just sent one. Please wait a minute.'],
  full: ['확인을 기다리는 작품이 너무 많습니다. 나중에 다시 시도해 주세요.', 'Too many works are waiting for review. Please try later.'],
  sendFail: ['보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.', 'Could not send. Please try again later.'],
  rules: ["등록한 작품은 관리자 확인 뒤 공개되며, 부적절한 작품은 공개되지 않거나 내려갈 수 있습니다. 권리 침해 신고나 내리기 요청은 GitHub Issues로 알려 주세요. 확인되면 바로 비공개로 전환합니다.","Works go public after review. Inappropriate works may be rejected or removed. To report a rights issue or request removal, open a GitHub issue; we hide the work promptly once confirmed."],
  navTerms: ["이용약관","Terms"],
  viewTerms: ["이용약관 보기","View terms"],
  useOnly: ["받은 설계는 본인 프로필 꾸미기에만 사용할 수 있으며, 이용 책임은 받은 사람에게 있습니다. 재배포·판매는 금지합니다.","Downloaded designs are for your own profile only, and you are responsible for how you use them. No redistribution or sales."],
  tmTitle: ["이용약관","Terms of use"],
  tmLead: ["Profile Card Gallery는 게임사와 관계없는 비공식 팬 프로젝트입니다. 작품을 등록하거나 내려받으면 아래 내용에 동의한 것으로 봅니다. 시행일 2026년 12월 23일.", "Profile Card Gallery is an unofficial fan project, not affiliated with the game publisher. By submitting or downloading works you accept these terms. Effective 23 December 2026."],
  tm1h: ["1. 이용 범위","1. Scope"],
  tm1: ["이 갤러리는 등록자가 공유를 허락한 프로필 카드 설계를 보여 주고, 다른 이용자가 본인 프로필에 사용할 수 있게 합니다. 작품의 권리는 등록자와 원작자에게 있습니다.","The gallery displays profile card designs that uploaders have chosen to share, for other users to use on their own profiles. Rights stay with the uploaders and original creators."],
  tm2h: ["2. 등록할 수 있는 작품","2. What you may submit"],
  tm2: ["직접 만든 작품, 권리자의 허락을 받은 작품, 원작을 바탕으로 직접 만든 팬 작품을 등록할 수 있습니다. 다만 원작의 권리사가 공식 안내로 팬 작품의 제작이나 게시를 금지한 경우에는 공개하지 않습니다. 금지 안내가 확인되지 않아 공개한 팬 작품도 권리사가 요청하면 확인 후 바로 비공개로 전환하며, 공개되었다고 해서 권리사의 허락을 받았다는 뜻은 아닙니다. 다음은 등록할 수 없습니다: 다른 사람의 카드나 커미션을 허락 없이 복제한 작품, 실존 인물의 얼굴을 옮긴 작품(아래의 풍자·패러디는 제외), 실존 인물·작가·원작자를 사칭하는 업로더 이름, 선정적이거나 모욕적인 내용. 실존 인물을 소재로 한 가벼운 풍자·패러디는 비하·모욕·성적 표현이나 거짓 사실이 없는 경우 공개하며, 본인이나 권리자가 요청하면 확인 후 바로 비공개로 전환합니다. 선정적인 내용에는 속옷·수영복 등 노출이 심한 옷차림을 강조한 작품, 가슴·엉덩이·사타구니를 부각한 작품, 성적인 자세나 표정을 담은 작품이 포함되며, 원작 의상이라도 노출을 강조한 구도라면 공개하지 않습니다.", "You may submit your own work, work you have permission to use, or fan work you made yourself based on an original. Fan work is not published if the original’s rights holder officially prohibits making or posting it. Fan work published because we found no such prohibition is also hidden promptly, once confirmed, if the rights holder asks. Publication does not mean the rights holder has given permission. Not allowed: unauthorised copies of other people’s cards or commissions, likenesses of real people (except the satire and parody described below), uploader names impersonating real people, artists or original creators, and sexual or abusive content. Light satire or parody of real people is published if it has no degrading, insulting or sexual content and no false claims, and is hidden promptly, once confirmed, if the person or rights holder asks. Sexual content includes works that emphasise revealing clothing such as underwear or swimwear, works that focus on the chest, buttocks or groin, and works showing sexual poses or expressions. Works framed to emphasise exposure are not published even if the outfit comes from the original."],
  tm3h: ["3. 등록자의 보증","3. Uploader warranties"],
  tm3: ["작품을 등록하는 사람(등록자)은 ① 설계와 그 바탕이 된 그림을 변형·공개·공유할 권리가 있거나 권리자의 허락을 받았고, ② 작품이 다른 사람의 저작권·상표권·초상권·개인정보 등 권리를 침해하지 않으며, ③ 작품명과 소개에 적은 내용이 사실임을 보증합니다.","Uploaders warrant that (1) they own or are licensed to adapt, publish and share the design and its source artwork, (2) it does not infringe anyone’s copyright, trademark, likeness, privacy or other rights, and (3) the title and description are accurate."],
  tm4h: ["4. 등록자의 책임과 배상","4. Uploader liability"],
  tm4: ["등록한 작품으로 생기는 권리 분쟁은 등록자가 자기 책임과 비용으로 해결합니다. 등록자가 보증을 어겨 운영자가 제3자에게 손해를 배상하거나 비용을 부담한 경우, 운영자는 그 금액을 등록자에게 청구할 수 있습니다.","Uploaders resolve, at their own cost, any rights dispute arising from their works. If the operator pays damages or costs to a third party because an uploader breached these warranties, the operator may recover them from the uploader."],
  tm5h: ["5. 운영자의 역할","5. Operator role"],
  tm5: ["운영자는 작품을 게시할 공간을 제공하며, 모든 작품의 권리 관계를 미리 조사하거나 보증하지 않습니다. 운영자는 2조의 기준에 맞지 않거나 맞지 않는다고 판단한 작품을 사유를 알리지 않고 반려할 수 있고, 공개한 뒤에도 비공개로 전환하거나 삭제할 수 있습니다. 권리자의 요청이 있거나 권리 침해가 우려되는 경우에도 같습니다. 운영자는 등록자와 이용자의 행위로 생긴 손해에 책임지지 않습니다. 다만 운영자의 고의 또는 중대한 과실로 생긴 손해는 그렇지 않습니다.", "The operator provides a place to publish works and does not investigate or guarantee the rights status of every work in advance. The operator may reject, without giving a reason, any work that does not meet, or that the operator judges not to meet, the standards in section 2, and may hide or delete a work even after publishing it. The same applies at a rights holder’s request or when infringement is suspected. The operator is not liable for losses caused by uploaders or users, except losses caused by the operator’s intent or gross negligence."],
  tm6h: ["6. 받은 설계의 이용","6. Using downloaded designs"],
  tm6: ["받은 설계는 본인 프로필 꾸미기에만 사용할 수 있으며, 그 이용에 따른 책임은 이용자에게 있습니다. 판매, 재배포, 본인 작품으로 표시하는 행위는 금지합니다. 권리 문제로 게시가 중단된 작품은 이후 사용을 중단해 주세요.","Downloaded designs are for decorating your own profile only, and you are responsible for how you use them. Selling, redistributing or presenting them as your own is prohibited. Stop using a design once it has been taken down for rights reasons."],
  tm7h: ["7. 권리 침해 신고와 게시 중단","7. Reporting and takedown"],
  tm7: ["작품이 내 권리를 침해한다면 작품 링크와 권리 관계를 적어 GitHub Issues로 알려 주세요. 운영자는 확인되는 대로 해당 작품을 비공개로 전환합니다. 등록자도 같은 곳에서 내 작품의 삭제를 요청할 수 있습니다. 이미 내려받은 파일은 회수되지 않습니다.","If a work infringes your rights, open a GitHub issue with the work’s link and your rights. The operator hides the work promptly once confirmed. Uploaders can also request deletion of their own works there. Files already downloaded cannot be recalled."],
  tm7link: ["GitHub Issues에서 신고하기","Report on GitHub Issues"],
  tm8h: ["8. 게임 이용","8. Game use"],
  tm8: ["이 갤러리와 Windows 도구는 게임사와 관계없는 비공식 팬 프로젝트입니다. 작품 공유 허락은 게임 자동 입력에 대한 승인을 뜻하지 않습니다. 게임 운영정책 위반에 따른 계정 제한 등은 이용자 본인의 책임입니다. 갤러리에 등록하지 않고 도구로 직접 만들어 게임에 올린 카드는 운영자가 확인하거나 관리할 수 없으며, 그 내용과 결과(게임 운영정책에 따른 제재 포함)는 전적으로 이용자 책임입니다. 선정적이거나 다른 사람의 권리를 침해하는 카드를 만들거나 게임에 올리는 데 이 도구를 사용하지 마세요.", "This gallery and the Windows tool are an unofficial fan project, not affiliated with the game publisher. Permission to share a work does not authorise automatic input. Account restrictions under the game rules are your own responsibility. Cards you make with the tool and put in the game without submitting them to the gallery cannot be reviewed or managed by the operator; their content and consequences, including sanctions under the game rules, are entirely your responsibility. Do not use the tool to make or upload cards that are sexual or infringe other people’s rights."],
  tm9h: ["9. 개인정보","9. Privacy"],
  tm9: ["등록 시 작품명, 업로더 이름, 소개와 설계만 받으며 로그인이나 연락처는 받지 않습니다. 작품은 Supabase에 저장되고, 방문 통계는 쿠키를 쓰지 않는 GoatCounter로 집계합니다. 삭제를 원하면 GitHub Issues로 요청해 주세요.","We only collect the title, uploader name, description and design you submit; no login or contact details. Works are stored on Supabase, and visits are counted with cookieless GoatCounter. To request deletion, open a GitHub issue."],
  tm10h: ["10. 약관 변경","10. Changes"],
  tm10: ["약관을 바꿀 때는 이 페이지에 시행일과 함께 알립니다.","Changes to these terms are posted on this page with an effective date."],
  // admin
  syncBtn: ["사이트 반영 파일 받기", "Export for the site"], syncDone: ["받았습니다: 공개 작품 {n}점, 새 작품 {a}점, 내려갈 작품 {r}점. 이 파일을 반영하고 배포해야 갤러리에 보입니다.", "Saved: {n} published, {a} new, {r} to be taken down. The gallery changes once this file is applied and deployed."],
  adTitle: ['작품 확인', 'Review'], adminBadge: ['관리자', 'Admin'], login: ['GitHub로 로그인', 'Sign in with GitHub'], logout: ['로그아웃', 'Sign out'],
  notAdmin: ['관리자 계정이 아닙니다.', 'This account is not an admin.'],
  expired: ['로그인이 만료되었습니다. 다시 로그인해 주세요.', 'Session expired. Please sign in again.'],
  pending: ['대기', 'Pending'], approved: ['공개', 'Published'], rejected: ['반려', 'Rejected'],
  done: ['처리했습니다.', 'Done.'], deleted: ['삭제했습니다.', 'Deleted.'],
  edit: ['고치기', 'Edit'], saveEdit: ['저장', 'Save'], savedEdit: ['고쳤습니다.', 'Saved.'], cancel: ['취소', 'Cancel'],
  approve: ['공개 승인', 'Approve'], reject: ['반려', 'Reject'], remove: ['삭제', 'Delete'], view: ['보기', 'View'],
  strayFields: ['정해지지 않은 항목이 들어 있습니다: {k}', 'Contains unexpected fields: {k}'],
  confirmDel: ['이 작품을 완전히 삭제할까요? 되돌릴 수 없습니다.', 'Delete this work permanently? This cannot be undone.'],
  nothing: ['작품이 없습니다.', 'No works.'], actFail: ['처리하지 못했습니다. 다시 로그인한 뒤 시도해 주세요.', 'Action failed. Please sign in again and retry.'],
};
// Chinese comes from zh.js (made by build_zh.py). The web editor (build.py, lang_js) picks the language the same way.
const LANGS = { ko: '한국어', en: 'English', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文' };
const LOCALE = { ko: 'ko-KR', en: 'en-US', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' };
function guessLang(l) { l = (l || '').toLowerCase(); return l.startsWith('ko') ? 'ko' : !/^zh\b/.test(l) ? 'en' : /hant|-(tw|hk|mo)\b/.test(l) ? 'zh-Hant' : 'zh-Hans'; }
let LANG = null; try { LANG = localStorage.getItem('e7pc-lang'); } catch { /* storage blocked */ }
if (!LANGS[LANG]) LANG = guessLang(navigator.language);
function word(k) { const zh = LANG === 'zh-Hant' ? 0 : LANG === 'zh-Hans' ? 1 : -1; return zh >= 0 && ZH.base[k] ? ZH.base[k][zh] : (TXT[k] || [k, k])[LANG === 'ko' ? 0 : 1]; }
const t = (k, vars) => { let s = word(k); for (const [a, b] of Object.entries(vars || {})) s = s.replace('{' + a + '}', b); return s; };
const shapeName = k => (DATA.shapes[LANG] || DATA.shapes.ko)[k] || k;

function applyText() {
  document.documentElement.lang = LANG;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-ph]')) el.placeholder = t(el.dataset.ph);
  for (const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label', t(el.dataset.aria));
  for (const s of document.querySelectorAll('#lang,.lang2')) {
    if (!s.options.length) for (const [k, name] of Object.entries(LANGS)) { const o = new Option(name, k); o.lang = k; s.add(o); }
    s.value = LANG;
  }
  for (const z of document.querySelectorAll('#toolZip,.toolZip2')) z.href = LANG === 'ko' ? CFG.zipKo : CFG.zipEn;
  themeLabel();
  if (setUnread.n) setUnread(setUnread.n);
}
function themeLabel() {
  const b = $('theme'); if (!b) return;
  const k = document.documentElement.dataset.theme === 'dark' ? 'themeOff' : 'themeOn';
  b.setAttribute('aria-label', t(k)); b.title = t(k);
}
function setupLang(onChange) {
  applyText();
  for (const b of document.querySelectorAll('#lang,.lang2')) b.onchange = () => { LANG = b.value; try { localStorage.setItem('e7pc-lang', LANG); } catch {} applyText(); onChange && onChange(); };
  const th = $('theme');
  if (th) th.onclick = () => {
    const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = n; try { localStorage.setItem('e7pc-theme', n); } catch {}
    themeLabel();
  };
}

// ---------- card format ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TFIELDS = ['text', 'x', 'y', 'size', 'rotation', 'color', 'opacity', 'bold'];
const TFONT = 'Roboto,"Noto Sans KR","Malgun Gothic",sans-serif';
const hangul = c => c >= '\uac00' && c <= '\ud7a3' || c >= '\u3131' && c <= '\u318e';
function textOk(s) {
  if (typeof s !== 'string' || !s.trim() || /[\u0000-\u001f\u007f-\u009f]/.test(s)) return false;
  const a = [...s]; if (a.some(c => c.codePointAt(0) > 0xffff)) return false;
  return a.length <= (a.some(hangul) && !a.every(hangul) ? 14 : 15);
}
// Game text layer. after = how many shapes lie under it; left out when it is above all of the card's n shapes.
// Returns null when it cannot be used.
const textAfter = (x, n) => Number.isInteger(x.after) && x.after >= 0 && x.after < n ? { after: x.after } : {};
function fixText(x, n) {
  if (!x || typeof x !== 'object' || !TFIELDS.every(k => Object.hasOwn(x, k)) || !textOk(x.text) || typeof x.color !== 'string'
    || !DATA.palette.includes(x.color.toLowerCase()) || ![x.x, x.y, x.size, x.rotation, x.opacity].every(Number.isFinite)) return null;
  let r = ((x.rotation % 360) + 360) % 360; if (r >= 359.9995) r = 0;
  const op = Math.round(clamp(x.opacity, 0.01, 1) * 100);
  return { text: x.text, x: clamp(x.x, 0, 1), y: clamp(x.y, 0, 1), size: Math.round(clamp(x.size, 20, 140)), rotation: r,
    color: x.color.toLowerCase(), opacity: op >= 100 ? 1 : op / 100, bold: x.bold === true, ...textAfter(x, n) };
}
function readCard(text) {
  let p;
  try { p = typeof text === 'string' ? JSON.parse(text.replace(/^﻿/, '')) : text; } catch { throw Error(t('badJson')); }
  if (!p || p.version !== 1 || p.application !== 'epic-seven-profile-card-studio' || !Array.isArray(p.layers) || !p.layers.length || p.layers.length > 130)
    throw Error(t('badFmt'));
  let changed = 0;
  const layers = p.layers.map((l, i) => {
    const ok = l && typeof l === 'object' && FIELDS.every(k => Object.hasOwn(l, k)) && Object.hasOwn(DATA.masks, l.type)
      && typeof l.color === 'string' && DATA.palette.includes(l.color.toLowerCase())
      && [l.x, l.y, l.width, l.height, l.rotation, l.opacity].every(Number.isFinite);
    if (!ok) throw Error(t('badFmt') + ' (#' + (i + 1) + ')');
    const o = {
      type: l.type, x: clamp(l.x, 0, 1), y: clamp(l.y, 0, 1),
      width: clamp(l.width, 10 / W, 680 / W), height: clamp(l.height, 10 / H, 1004 / H),
      rotation: ((l.rotation % 360) + 360) % 360, color: l.color.toLowerCase(), opacity: 1,
    };
    if (o.rotation >= 359.9995) o.rotation = 0;
    const op = Math.round(clamp(l.opacity, 0.01, 1) * 100); o.opacity = op >= 100 ? 1 : op / 100;
    for (const k of ['x', 'y', 'width', 'height', 'rotation', 'opacity']) if (Math.abs(o[k] - l[k]) > 1e-6) changed++;
    return o;
  });
  const ts = p.texts ?? [];
  if (!Array.isArray(ts) || ts.length > 20 || ts.length + layers.length > 130) throw Error(t('badFmt'));
  const texts = ts.map((x, i) => {
    const o = fixText(x, layers.length); if (!o) throw Error(t('badFmt') + ' (T' + (i + 1) + ')');
    for (const k of ['x', 'y', 'size', 'rotation', 'opacity']) if (Math.abs(o[k] - x[k]) > 1e-6) changed++;
    return o;
  });
  const name = typeof p.sourceName === 'string' ? p.sourceName.trim().slice(0, 60) : '';
  const card = { version: 1, application: 'epic-seven-profile-card-studio', canvas: { width: 210, height: 310 }, sourceName: name || 'card', options: OPTIONS, layers };
  if (texts.length) card.texts = texts;
  return { card, changed };
}

// Only the known fields, values untouched: what the gallery hands out never carries anything hidden along.
const pick = (o, keys) => Object.fromEntries(keys.map(k => [k, o[k]]));
function plainCard(c) {
  const o = { version: 1, application: 'epic-seven-profile-card-studio', canvas: { width: 210, height: 310 },
    sourceName: typeof c.sourceName === 'string' ? c.sourceName.slice(0, 60) : 'card', options: OPTIONS, layers: c.layers.map(l => pick(l, FIELDS)) };
  if (Array.isArray(c.texts) && c.texts.length) o.texts = c.texts.map(x => ({ ...pick(x, TFIELDS), ...textAfter(x, c.layers.length) }));
  return o;
}
// Names of the fields a submitted card should not have (shown to the admin before approval).
function strayFields(c) {
  const out = new Set(), look = (o, keys, at) => { for (const k of Object.keys(o && typeof o === 'object' ? o : {})) if (!keys.includes(k)) out.add(at + k); };
  look(c, ['version', 'application', 'canvas', 'sourceName', 'options', 'layers', 'texts'], '');
  look(c.canvas, ['width', 'height'], 'canvas.'); look(c.options, Object.keys(OPTIONS), 'options.');
  look(c.options && c.options.nativeScaleDimensions, ['width', 'height'], 'options.nativeScaleDimensions.');
  for (const l of c.layers) look(l, FIELDS, 'layers.');
  for (const x of Array.isArray(c.texts) ? c.texts : []) look(x, [...TFIELDS, 'after'], 'texts.');
  return [...out];
}

// ---------- drawing ----------
const masks = {}, tints = new Map();
const ready = Promise.all(Object.entries(DATA.masks).map(async ([k, src]) => { const img = new Image(); img.src = src; await img.decode(); masks[k] = img; }));
function tint(type, color) {
  const key = type + color; if (tints.has(key)) return tints.get(key);
  const pic = masks[type], c = document.createElement('canvas'); c.width = pic.width; c.height = pic.height;
  const g = c.getContext('2d'); g.drawImage(pic, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
  tints.set(key, c); return c;
}
// Text centered on 0,0 with spaces as wide as in the game (measured 2026-12-27): full-width space 1 em (the program types
// EM QUAD and EM SPACE as that), any other space 0.2 em, invisible fillers an empty box, spaces at the end ignored.
// Returns the width; "only" measures without drawing.
function gtext(g,s,em,only){const P=s.replace(/[\u200b\ufeff\u2800\u3164]/g,'□').trimEnd().split(/(\s)/).filter(Boolean),
 A=P.map(p=>/^\s$/.test(p)?em*(/[\u2001\u2003\u3000]/.test(p)?1:.2):g.measureText(p).width),w=A.reduce((a,b)=>a+b,0);if(only)return w;
 if(P.length<2){g.fillText(P[0]||'',0,0);return w}
 g.save();g.textAlign='left';let x=-w/2;P.forEach((p,i)=>{if(p.trim())g.fillText(p,x,0);x+=A[i]});g.restore();return w}
function draw(canvas, card, upto) {
  const g = canvas.getContext('2d'), cw = canvas.width, ch = canvas.height, n = upto == null ? card.layers.length : upto;
  g.fillStyle = '#ebe7e8'; g.fillRect(0, 0, cw, ch);
  // each text is drawn right after the shapes that lie under it, the rest once all shapes are there
  const texts = (Array.isArray(card.texts) ? card.texts : []).slice(0, 20).map(x => fixText(x, card.layers.length)).filter(Boolean);
  const over = k => {
    for (const x of texts) {
      if ((x.after ?? card.layers.length) !== k) continue;
      g.save(); g.translate(x.x * cw, x.y * ch); g.rotate(x.rotation * Math.PI / 180); g.globalAlpha = x.opacity; g.fillStyle = x.color;
      g.font = (x.bold ? 'bold ' : '') + (x.size * cw / W) + 'px ' + TFONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      gtext(g, x.text, x.size * cw / W); g.restore();
    }
  };
  card.layers.slice(0, n).forEach((l, i) => {
    over(i);
    g.save(); g.translate(l.x * cw, l.y * ch); g.rotate(l.rotation * Math.PI / 180); g.globalAlpha = l.opacity;
    const w = l.width * cw, h = l.height * ch; g.drawImage(tint(l.type, l.color), -w / 2, -h / 2, w, h); g.restore();
  });
  over(n);
}
function makeCanvas(cssWidth) {
  const c = document.createElement('canvas'), r = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(cssWidth * r); c.height = Math.round(cssWidth * H / W * r); return c;
}

// ---------- Supabase REST ----------
async function api(path, { method = 'GET', body, token, prefer } = {}) {
  const h = { apikey: CFG.key };
  if (token) h.Authorization = 'Bearer ' + token;
  if (body !== undefined) h['Content-Type'] = 'application/json';
  if (prefer) h.Prefer = prefer;
  const r = await fetch(CFG.url + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text();
  let data = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!r.ok) { const e = Error((data && data.message) || ('HTTP ' + r.status)); e.status = r.status; if (r.status === 402) serverPaused(); throw e; }
  return { data, range: r.headers.get('content-range') };
}
const REST = '/rest/v1/' + CFG.table;
// The database answers 402 while its monthly traffic limit is used up. The gallery page reads files and has its own line.
function serverPaused() {
  if ($('srvPaused') || $('grid')) return;
  const p = el('p', 'srv-paused', t('srvPaused')); p.id = 'srvPaused'; p.dataset.t = 'srvPaused'; p.setAttribute('role', 'status');
  (document.querySelector('main') || document.body).prepend(p);
}

// ---------- public works, as files of this site (made by make_cards.py; no database traffic) ----------
const Works = {
  list: null, until: '', cards: new Map(),
  async load() {
    const r = await fetch('cards/index.json', { cache: 'no-cache' }); if (!r.ok) throw Error('HTTP ' + r.status);
    const x = await r.json(); this.until = x.until || ''; return this.list = x.works;
  },
  card(id) {
    if (!this.cards.has(id)) {
      const p = fetch('cards/' + id + '.json').then(r => { if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); });
      p.catch(() => this.cards.delete(id)); this.cards.set(id, p);
    }
    return this.cards.get(id);
  },
};

// ---------- artist sign-in (Discord, kept in localStorage with refresh) ----------
const AKEY = 'e7pc-artist-session';
const Auth = {
  s: null, error: '',
  load() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get('access_token')) {
      this.save({ token: h.get('access_token'), refresh: h.get('refresh_token') || '', exp: (+h.get('expires_at') || Date.now() / 1000 + 3000) * 1000 });
      history.replaceState(null, '', location.pathname + location.search);
    } else if (h.get('error_description') || h.get('error')) {
      this.error = h.get('error_description') || h.get('error');
      history.replaceState(null, '', location.pathname + location.search);
    }
    return this.read();
  },
  // Always re-read: another tab may have refreshed the session or signed out.
  read() { try { this.s = JSON.parse(localStorage.getItem(AKEY)); } catch { /* keep what we have */ } return this; },
  save(s) { this.s = s; try { localStorage.setItem(AKEY, JSON.stringify(s)); } catch {} },
  clear() { this.s = null; try { localStorage.removeItem(AKEY); } catch {} },
  async token() {
    const s = this.read().s; if (!s || !s.token) return null;
    if (s.exp > Date.now() + 60000) return s.token;
    // one tab refreshes at a time: a refresh token used twice signs the artist out
    return navigator.locks ? navigator.locks.request('e7pc-artist-refresh', () => this.renew()) : this.renew();
  },
  async renew() {
    const s = this.read().s; if (!s || !s.token) return null;
    if (s.exp > Date.now() + 60000) return s.token;
    if (!s.refresh) { this.clear(); return null; }
    try {
      const { data } = await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh } });
      this.save({ token: data.access_token, refresh: data.refresh_token || s.refresh, exp: (data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000) });
      return this.s.token;
    } catch (e) { if (e.status === 400 || e.status === 401) this.clear(); return null; }
  },
  login() {
    location.href = CFG.url + '/auth/v1/authorize?provider=discord&redirect_to=' + encodeURIComponent(location.origin + location.pathname + location.search);
  },
  async logout() { const tk = await this.token(); this.clear(); if (tk) try { await api('/auth/v1/logout', { method: 'POST', token: tk }); } catch {} },
};
// API call as the signed-in artist; a 401 clears the session.
async function acall(path, opt = {}) {
  const token = await Auth.token();
  if (!token) { const e = Error('signed out'); e.status = 401; throw e; }
  try { return await api(path, { ...opt, token }); }
  catch (e) { if (e.status === 401) Auth.clear(); throw e; }
}
const arpc = (name, body) => acall('/rest/v1/rpc/' + name, { method: 'POST', body: body || {} }).then(r => r.data);

// ---------- unread requests and chats (dot on the Commissions menu) ----------
const UNREAD = 'e7pc-unread';
function setUnread(n) {
  try { if (n) localStorage.setItem(UNREAD, String(n)); else localStorage.removeItem(UNREAD); } catch {} // editor.html shows this value
  for (const a of document.querySelectorAll('.mainnav a[href="artists.html"], .menu-panel a[href="artists.html"], #studioLink, .menu > summary')) {
    a.classList.toggle('unread-dot', n > 0);
    const base = a.dataset.t ? t(a.dataset.t) : t('menu');
    if (n) a.setAttribute('aria-label', base + ' · ' + t('unreadN', { n })); else if (a.dataset.aria) a.setAttribute('aria-label', base); else a.removeAttribute('aria-label');
  }
  setUnread.n = n;
}
async function checkUnread() {
  if (!Auth.read().s) { if (setUnread.n !== 0) setUnread(0); return; }
  try { const n = await arpc('commission_unread'); setUnread(Number.isFinite(n) ? n : 0); }
  catch (e) { if (e.status === 401) setUnread(0); }
}
window.addEventListener('load', () => {
  checkUnread(); setInterval(() => { if (!document.hidden) checkUnread(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUnread(); });
});

// ---------- small helpers ----------
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function fmtDate(s) { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString(LOCALE[LANG], { year: 'numeric', month: 'short', day: 'numeric' }); }
function fileSafe(s) { return (s || 'card').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60); }
function saveJson(card, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(card, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = fileSafe(name) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 8000);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return; } catch {}
  const a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
  document.body.append(a); a.select(); document.execCommand('copy'); a.remove();
}
function toast(msg) {
  let b = $('toast'); if (!b) { b = el('div', 'toast'); b.id = 'toast'; b.setAttribute('role', 'status'); document.body.append(b); }
  b.textContent = msg; b.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('on'), 1800);
}

// Counts one download per card per browser (the database only lets anyone add 1 to an approved card).
async function countDownload(row) {
  const key = 'e7pc-dl-' + row.id;
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { return; }
  try {
    const { data } = await api('/rest/v1/rpc/profile_card_download', { method: 'POST', body: { card_id: row.id } });
    if (Number.isFinite(data)) { row.downloads = data; document.dispatchEvent(new CustomEvent('card-downloads', { detail: row })); }
  } catch (e) { try { localStorage.removeItem(key); } catch {} console.warn(e); }
}

// ---------- card detail dialog (gallery and admin) ----------
const PLAY_SVG = '<svg class="play" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg><svg class="pause" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
// Dashed box around the layer that was just placed, rotated with it.
function markLayer(canvas, l) {
  const g = canvas.getContext('2d'), cw = canvas.width, ch = canvas.height, r = cw / 440;
  g.save(); g.translate(l.x * cw, l.y * ch); g.rotate(l.rotation * Math.PI / 180);
  const w = l.width * cw + 6 * r, h = l.height * ch + 6 * r;
  g.lineWidth = 2 * r; g.setLineDash([6 * r, 4 * r]);
  g.strokeStyle = '#fff'; g.strokeRect(-w / 2, -h / 2, w, h);
  g.lineDashOffset = 5 * r; g.strokeStyle = '#933c4a'; g.strokeRect(-w / 2, -h / 2, w, h);
  g.restore();
}
function openDetail(row, extra) {
  let d = $('detail');
  if (!d) {
    d = el('dialog', 'detail'); d.id = 'detail';
    d.setAttribute('aria-labelledby', 'dtitle');
    d.innerHTML = '<div class="dwrap"><div class="dleft"><canvas id="dcan"></canvas>' +
      '<div class="player"><button id="dplay" type="button" aria-pressed="false">' + PLAY_SVG + '</button>' +
      '<label><span id="dlayerL"></span><input id="dslide" type="range" min="1" value="1"></label><output id="dnum"></output></div></div>' +
      '<div class="dright"><div class="dtop"><div><div class="eyebrow">Profile Card</div><h2 id="dtitle"></h2><p id="dmeta" class="muted"></p></div>' +
      '<button id="dclose" class="icon-btn" type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<p id="dnote" class="note"></p>' +
      '<dl class="stats"><div><dt id="dsLt"></dt><dd id="dsL"></dd></div><div><dt id="dsKt"></dt><dd id="dsK"></dd></div><div><dt id="dsDt"></dt><dd id="dsD"></dd></div></dl>' +
      '<div><div class="colors-head"><span id="dcolT"></span><span id="dcolN"></span></div><ul class="colors" id="dcols"></ul></div>' +
      '<div class="dbtns" id="dbtns"></div>' +
      '<section class="panel" aria-labelledby="dlh"><div class="lhead"><h3 id="dlh"></h3><span id="dlo"></span></div>' +
      '<div class="lbody"><canvas id="dlic" width="88" height="88"></canvas><div><div id="dln"></div><small id="dlv"></small></div></div></section>' +
      '<details class="how"><summary id="dhowT"></summary><p id="dhow"></p><p><a id="dtool" target="_blank" rel="noopener"></a></p></details>' +
      '<div id="dextra"></div></div></div>';
    document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { clearInterval(d.timer); if (location.hash.startsWith('#card=')) history.replaceState(null, '', location.pathname + location.search); });
  }
  clearInterval(d.timer); d.timer = null;
  const card = plainCard(row.card), n = card.layers.length, can = $('dcan'), r = Math.min(2, window.devicePixelRatio || 1);
  can.width = Math.round(440 * r); can.height = Math.round(440 * H / W * r);
  const slide = $('dslide'); slide.max = n; slide.value = n;
  const icon = $('dlic'), topTexts = (card.texts || []).filter(x => x.after === undefined).length;
  const info = k => {
    const l = card.layers[k - 1], pi = DATA.palette.indexOf(l.color);
    $('dlh').textContent = t('layer') + ' ' + k;
    $('dln').textContent = t('layerInfo', { s: shapeName(l.type), r: Math.floor(pi / 7) + 1, c: pi % 7 + 1 });
    $('dlv').textContent = t('layerNums', { x: Math.round(l.x * W), y: Math.round(l.y * H), w: Math.round(l.width * W), h: Math.round(l.height * H), a: +l.rotation.toFixed(1), o: Math.round(l.opacity * 100) })
      + (k === n && topTexts ? ' · ' + t('textsTop', { n: topTexts }) : '');
    const g = icon.getContext('2d'); g.clearRect(0, 0, 88, 88);
    const s = 60 / Math.max(l.width * W, l.height * H);
    const w = l.width * W * s, h = l.height * H * s;
    g.globalAlpha = Math.max(l.opacity, .35); g.drawImage(tint(l.type, l.color), 44 - w / 2, 44 - h / 2, w, h); g.globalAlpha = 1;
  };
  const show = (k, mark) => {
    draw(can, card, k); if (mark && k > 0) markLayer(can, card.layers[k - 1]);
    $('dnum').innerHTML = ''; $('dnum').append(String(k), el('span', '', ' / ' + n));
    slide.setAttribute('aria-valuetext', k + ' / ' + n);
    if (k > 0) info(k);
  };
  const stop = () => { clearInterval(d.timer); d.timer = null; $('dplay').setAttribute('aria-pressed', 'false'); $('dplay').setAttribute('aria-label', t('play')); };
  slide.oninput = () => { stop(); show(+slide.value, true); };
  stop();
  $('dplay').onclick = () => {
    if (d.timer) return stop();
    let k = +slide.value >= n ? 0 : +slide.value;
    $('dplay').setAttribute('aria-pressed', 'true'); $('dplay').setAttribute('aria-label', t('stop'));
    d.timer = setInterval(() => { k++; slide.value = k; show(k, k < n); if (k >= n) stop(); }, 80);
  };
  $('dlayerL').textContent = t('layer');
  $('dtitle').textContent = row.title;
  const meta = () => {
    $('dmeta').textContent = row.author + ' · ' + t('registered', { d: fmtDate(row.created_at) });
    $('dsD').textContent = row.downloads != null ? String(row.downloads) : '–';
  };
  meta();
  $('dsLt').textContent = t('statLayers'); $('dsL').textContent = n + (card.texts?.length ? ' + ' + card.texts.length : '');
  $('dsKt').textContent = t('statKinds'); $('dsK').textContent = String(new Set(card.layers.map(l => l.type)).size);
  $('dsDt').textContent = t('statDl');
  const used = DATA.palette.filter(c => card.layers.some(l => l.color === c) || (card.texts || []).some(x => (x.color || '').toLowerCase() === c));
  $('dcolT').textContent = t('colors'); $('dcolN').textContent = used.length + ' / ' + DATA.palette.length;
  $('dcols').replaceChildren(...used.map(c => { const li = el('li'); li.style.background = c; li.title = c; return li; }));
  $('dnote').textContent = row.note || ''; $('dnote').hidden = !row.note;
  $('dlo').textContent = t('layerOrder');
  const btns = $('dbtns'); btns.replaceChildren();
  const b1 = el('button', 'btn primary big', t('dlJson')); b1.type = 'button';
  b1.onclick = () => { saveJson({ ...card, sourceName: String(row.title || card.sourceName || 'card').slice(0, 60) }, row.title); if (!extra) countDownload(row).then(meta); };
  const b2 = el('button', 'btn big', t('copyJson')); b2.type = 'button';
  b2.onclick = async () => { await copyText(JSON.stringify(card)); toast(t('copied')); if (!extra) countDownload(row).then(meta); };
  const b4 = el('button', 'btn big', t('openEditor')); b4.type = 'button';
  b4.onclick = () => {
    try { localStorage.setItem('e7pc-editor-import', JSON.stringify({ ...card, sourceName: String(row.title || card.sourceName || 'card').slice(0, 60) })); } catch { return; }
    const go = () => { location.href = 'editor.html'; };
    if (extra) return go();
    Promise.race([countDownload(row), new Promise(r => setTimeout(r, 1500))]).then(go, go);
  };
  btns.append(b1, b4, b2);
  let lic = $('duse'); if (!lic) { lic = el('p', 'muted duse'); lic.id = 'duse'; btns.after(lic); }
  lic.textContent = t('useOnly');
  if (!extra) {
    const b3 = el('button', 'btn big', t('copyLink')); b3.type = 'button';
    b3.onclick = async () => { await copyText(location.origin + location.pathname + '#card=' + row.id); toast(t('copied')); };
    btns.append(b3);
  }
  $('dhowT').textContent = t('howTitle'); $('dhow').textContent = t('how');
  $('dtool').textContent = t('toolLink'); $('dtool').href = LANG === 'ko' ? CFG.zipKo : CFG.zipEn;
  $('dclose').setAttribute('aria-label', t('close')); $('dclose').title = t('close'); $('dclose').onclick = () => d.close();
  const ex = $('dextra'); ex.replaceChildren(); if (extra) ex.append(extra);
  ready.then(() => show(n, false));
  if (!d.open) d.showModal();
}

// Visitor count: one cookieless GoatCounter image hit (dashboard https://e7gear.goatcounter.com).
// Path only (no ?card= query), referrer reduced to its origin, live site only, admin page not counted.
(function countVisit() {
  if (location.hostname !== 'e7gear.github.io' || /admin\.html$/.test(location.pathname)) return;
  try {
    const p = new URLSearchParams({ p: location.pathname, t: document.title || '' });
    try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) p.set('r', r.origin); } catch { /* no referrer */ }
    if (screen && screen.width) p.set('s', String(screen.width));
    p.set('rnd', String(Math.random()).slice(2, 10));
    const img = new Image(); img.referrerPolicy = 'no-referrer';
    img.src = 'https://e7gear.goatcounter.com/count?' + p;
  } catch { /* counting must never break the page */ }
})();
