'use strict';
// Shared code for the commission pages (artists, artist, room, studio). Loaded after core.js.
// Artists sign in with Discord (Supabase Auth); requesters use a secret link (#k=<token>) instead of an account.
Object.assign(TXT, {
  cmEyebrow: ['Commission', 'Commission'],
  cmTitle: ['커미션 의뢰', 'Commissions'],
  cmLead: ['디스코드 계정으로 인증한 작가에게 원하는 그림을 보내고 어떻게 만들고 싶은지 의뢰할 수 있습니다. 작가가 수락하면 1대1 대화방이 열립니다.', 'Send a picture to a Discord-verified artist and describe what you want. When the artist accepts, a one-to-one chat opens.'],
  cmBeArtist: ['작가로 활동하기', 'Become an artist'], cmStudio: ['내 작업실', 'My studio'],
  cmMine: ['내가 보낸 의뢰', 'My requests'], cmMineNote: ['이 브라우저에서 보낸 의뢰만 보입니다.', 'Only requests sent from this browser are shown.'],
  cmArtists: ['작가', 'Artists'], cmArtistsN: ['{n}명', '{n} artists'],
  cmNoArtists: ['아직 등록한 작가가 없습니다', 'No artists yet'], cmNoArtistsSub: ['디스코드로 로그인해 첫 작가가 되어 주세요.', 'Sign in with Discord to be the first.'],
  cmOpen: ['의뢰 받는 중', 'Open'], cmClosed: ['쉬는 중', 'Closed'],
  m_hand: ['직접 그림', 'Hand-made'], m_ai: ['AI 제작', 'AI-made'],
  m_handHelp: ['AI 없이 직접 손으로 제작하는 작가입니다.', 'Makes work by hand, without AI.'],
  m_aiHelp: ['제작에 AI를 사용하는 작가입니다.', 'Uses AI in their work.'],
  cmStaff: ['운영자', 'Operator'], cmStaffHelp: ['이 갤러리를 운영하는 계정입니다. 이 표시는 운영자 계정에만 붙습니다.', 'This account runs the gallery. Only the operator has this mark.'],
  cmStaffOpen: ['문의 받는 중', 'Open'],
  cmAll: ['전체', 'All'], cmFilter: ['제작 방식', 'How they make it'],
  fMethod: ['제작 방식', 'How you make your work'],
  fMethodHelp: ['AI를 일부라도 쓰면 "AI 제작"을 골라 주세요. 의뢰자가 작가를 고를 때 보이며, 사실과 다르게 표시하면 숨김 처리될 수 있습니다.', 'If you use AI at all, choose "AI-made". Requesters see this; false labels can get you hidden.'],
  fMethodHand: ['직접 그림 — AI 없이 손으로 제작', 'Hand-made — no AI'],
  fMethodAi: ['AI 제작 — 제작 과정에 AI 사용', 'AI-made — AI used in the process'],
  cmNeedMethod: ['"의뢰 받는 중"을 켜려면 제작 방식을 먼저 골라 주세요.', 'Choose how you make your work before opening for requests.'],
  cmNoMethod: ['제작 방식 미선택', 'Method not set'],
  cmNoMatchArtists: ['해당하는 작가가 없습니다', 'No matching artists'],
  cmVerified: ['디스코드 인증', 'Discord verified'],
  cmBadgeHelp: ['디스코드 아이디는 작가가 직접 고칠 수 없고, 디스코드 로그인으로만 정해집니다. 디스코드에서 같은 아이디인지 확인해 보세요.', 'The Discord name cannot be edited by the artist; it comes only from their Discord sign-in. Check it matches on Discord.'],
  cmDiscordProfile: ['디스코드 프로필 열기', 'Open Discord profile'],
  cmWorks: ['작품', 'Works'], cmNoWorks: ['아직 올린 작품이 없습니다.', 'No works yet.'],
  cmAbout: ['소개', 'About'],
  cmNotFound: ['작가를 찾을 수 없습니다', 'Artist not found'], cmNotFoundSub: ['주소를 확인해 주세요.', 'Please check the link.'],
  cmLoadFail: ['불러오지 못했습니다', 'Could not load'],
  // request form
  cmReqTitle: ['의뢰하기', 'Request a commission'],
  cmReqLead: ['로그인 없이 보낼 수 있습니다. 보내면 이 의뢰만의 개인 링크가 생기고, 그 링크로 진행 상황과 대화를 확인합니다.', 'No sign-in needed. You get a private link for this request to follow its status and chat.'],
  cmClosedNote: ['지금은 의뢰를 받지 않습니다.', 'Not taking requests right now.'],
  fName: ['내 닉네임', 'Your nickname'], fReqTitle: ['의뢰 제목', 'Title'], fReqBody: ['원하는 내용', 'What you want'],
  fReqBodyPh: ['어떤 캐릭터·분위기·색으로, 어디에 쓸 카드인지 등을 적어 주세요.', 'Character, mood, colours, where you will use it…'],
  fRefs: ['참고 이미지', 'Reference images'], fRefsHint: ['최대 4장 · 큰 이미지는 자동으로 줄여서 보냅니다', 'Up to 4 · large images are shrunk automatically'],
  cmAddImage: ['이미지 고르기', 'Choose images'], cmRemoveImage: ['빼기', 'Remove'],
  cmAgree: ['보내는 이미지와 내용을 의뢰에 써도 되는 권리가 있고, 이용약관에 동의합니다', 'I have the right to use these images and text for this request, and I accept the terms'],
  cmSend: ['의뢰 보내기', 'Send request'], cmSending: ['보내는 중…', 'Sending…'],
  cmNeed: ['닉네임, 제목, 내용을 적고 약관에 동의해 주세요.', 'Enter a nickname, title and description, and accept the terms.'],
  cmWait: ['조금 뒤에 다시 보내 주세요.', 'Please wait a moment before sending again.'],
  cmFull: ['이 작가의 대기 중인 의뢰가 가득 찼습니다. 나중에 다시 시도해 주세요.', 'This artist’s queue is full. Please try again later.'],
  cmBusy: ['지금 의뢰가 많이 몰렸습니다. 잠시 뒤 다시 시도해 주세요.', 'Too many requests right now. Please try again shortly.'],
  cmArtistClosed: ['작가가 지금 의뢰를 받지 않습니다.', 'The artist is not taking requests now.'],
  cmSendFail: ['보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.', 'Could not send. Please try again.'],
  cmBadImage: ['이미지 파일(jpg, png, webp, gif)만 올릴 수 있습니다.', 'Only image files (jpg, png, webp, gif).'],
  cmMax4: ['참고 이미지는 4장까지입니다.', 'Up to 4 reference images.'],
  cmSentTitle: ['의뢰를 보냈습니다', 'Request sent'],
  cmSentLead: ['아래 개인 링크를 꼭 저장해 두세요. 이 링크가 있어야 진행 상황을 보고 작가와 대화할 수 있으며, 잃어버리면 다시 찾을 수 없습니다. 링크를 다른 사람에게 보여 주지 마세요.', 'Save this private link. You need it to see progress and chat with the artist, and it cannot be recovered if lost. Do not share it.'],
  cmCopyLink: ['링크 복사', 'Copy link'], cmOpenRoom: ['대화방 열기', 'Open chat'],
  // room
  cmRoom: ['의뢰 대화방', 'Request chat'],
  cmFrom: ['{a} 님에게 보낸 의뢰', 'Request to {a}'], cmBy: ['의뢰자 {n}', 'From {n}'],
  st_pending: ['수락 대기', 'Waiting'], st_accepted: ['진행 중', 'In progress'], st_declined: ['거절됨', 'Declined'], st_cancelled: ['취소됨', 'Cancelled'], st_done: ['완료', 'Completed'],
  cmPrivate: ['이 페이지 주소가 개인 링크입니다. 저장해 두고, 다른 사람에게 보여 주지 마세요.', 'This page’s address is your private link. Keep it and don’t share it.'],
  cmRequest: ['의뢰 내용', 'Request'], cmRefs: ['참고 이미지', 'Reference images'], cmChat: ['대화', 'Chat'],
  cmChatPending: ['작가가 의뢰를 수락하면 대화를 시작할 수 있습니다.', 'You can chat once the artist accepts.'],
  cmChatPendingArtist: ['수락하면 의뢰자와 1대1 대화가 열립니다.', 'Accept to open a one-to-one chat.'],
  cmChatClosed: ['끝난 의뢰입니다. 대화와 이미지는 30일 뒤 지워지니 필요한 파일은 저장해 두세요.', 'This request is closed. Chat and images are deleted after 30 days; save what you need.'],
  cmChatPh: ['메시지 입력 (Enter 보내기, Shift+Enter 줄바꿈)', 'Message (Enter to send, Shift+Enter for a new line)'],
  cmAttach: ['이미지 보내기', 'Send image'], cmSendMsg: ['보내기', 'Send'],
  cmNoMsg: ['아직 메시지가 없습니다.', 'No messages yet.'],
  cmMe: ['나', 'Me'], cmArtistLabel: ['작가', 'Artist'], cmRequesterLabel: ['의뢰자', 'Requester'],
  'sys_artist:accepted': ['작가가 의뢰를 수락했습니다.', 'The artist accepted the request.'],
  'sys_artist:declined': ['작가가 의뢰를 거절했습니다.', 'The artist declined the request.'],
  'sys_artist:done': ['작가가 의뢰를 완료로 표시했습니다.', 'The artist marked the request as completed.'],
  'sys_artist:cancelled': ['작가가 의뢰를 취소했습니다.', 'The artist cancelled the request.'],
  'sys_requester:cancelled': ['의뢰자가 의뢰를 취소했습니다.', 'The requester cancelled the request.'],
  cmAccept: ['수락', 'Accept'], cmDecline: ['거절', 'Decline'], cmDone: ['완료로 표시', 'Mark completed'], cmCancel: ['의뢰 취소', 'Cancel request'],
  cmConfirm_accepted: ['이 의뢰를 수락할까요? 의뢰자와 대화가 열립니다.', 'Accept this request? A chat with the requester opens.'],
  cmConfirm_declined: ['이 의뢰를 거절할까요? 되돌릴 수 없습니다.', 'Decline this request? This cannot be undone.'],
  cmConfirm_done: ['완료로 표시할까요? 대화가 닫히고 30일 뒤 지워집니다.', 'Mark as completed? The chat closes and is deleted after 30 days.'],
  cmConfirm_cancelled: ['이 의뢰를 취소할까요? 되돌릴 수 없습니다.', 'Cancel this request? This cannot be undone.'],
  cmRoomGone: ['의뢰를 찾을 수 없습니다', 'Request not found'],
  cmRoomGoneSub: ['링크가 틀렸거나, 끝난 지 30일이 지나 지워진 의뢰입니다.', 'The link is wrong, or the request was deleted 30 days after it closed.'],
  cmMsgFail: ['보내지 못했습니다.', 'Could not send.'], cmSlow: ['너무 빨리 보내고 있습니다. 잠시 뒤 다시 보내 주세요.', 'Sending too fast. Please wait a moment.'],
  cmImgLoad: ['이미지 불러오기', 'Load image'], cmImgOpen: ['크게 보기', 'View full size'],
  cmBackStudio: ['작업실로', 'Back to studio'],
  // studio
  cmStudioLead: ['디스코드 계정으로 로그인해 작가로 등록하면 작품을 올리고 의뢰를 받을 수 있습니다.', 'Sign in with Discord and register as an artist to post works and receive requests.'],
  cmLoginDiscord: ['디스코드로 로그인', 'Sign in with Discord'],
  cmLoginNote: ['디스코드 사용자명과 프로필 사진이 작가 이름 옆에 인증 표시로 공개됩니다. 이메일은 공개하지 않습니다.', 'Your Discord username and avatar are shown next to your name as verification. Your email is never shown.'],
  cmRegister: ['작가로 등록하기', 'Register as an artist'],
  cmRegisterLead: ['아래 디스코드 계정으로 등록합니다. 등록한 뒤 소개와 작품을 채우고 "의뢰 받는 중"을 켜면 목록에 받는 중으로 보입니다.', 'You will register with this Discord account. Then fill in your profile and works and switch on "Open".'],
  cmNeedDiscord: ['디스코드 계정으로 로그인해야 등록할 수 있습니다.', 'You need to sign in with Discord to register.'],
  cmProfile: ['작가 소개', 'Profile'], fDisplay: ['작가 이름', 'Artist name'], fBio: ['소개', 'About'],
  fBioPh: ['작업 스타일, 받는 의뢰 종류, 걸리는 시간, 연락 방법 등을 적어 주세요. 링크도 쓸 수 있습니다.', 'Style, what you take on, turnaround, how to reach you… Links are allowed.'],
  cmAvail: ['지금 상태', 'Availability'], cmAvailSaved: ['"{s}"으로 바꿨습니다.', 'Now set to "{s}".'],
  cmAvailOnH: ['의뢰를 받고 있어요', 'Open for requests'], cmAvailStaffH: ['문의를 받고 있어요', 'Open for inquiries'], cmAvailOffH: ['지금은 쉬고 있어요', 'Taking a break'],
  cmAvailOn: ['작가 목록에 "{s}"으로 표시됩니다. 누르면 바로 바뀝니다.', 'Shown as "{s}" in the artist list. Changes save right away.'],
  cmAvailOff: ['새 신청은 받지 않습니다. 진행 중인 의뢰와 대화는 그대로 이어집니다.', 'No new requests. Ongoing requests and chats continue.'],
  cmSave: ['저장', 'Save'], cmSaved: ['저장했습니다.', 'Saved.'],
  cmRefresh: ['디스코드 정보 다시 불러오기', 'Refresh Discord info'], cmRefreshed: ['디스코드 정보를 새로 불러왔습니다.', 'Discord info refreshed.'],
  cmMyPage: ['내 소개 페이지', 'My public page'],
  cmMyWorks: ['내 작품', 'My works'], cmMyWorksHint: ['30장까지 · 큰 이미지는 자동으로 줄여서 올립니다', 'Up to 30 · large images are shrunk automatically'],
  cmUpload: ['작품 올리기', 'Upload works'], cmUploading: ['올리는 중… {i}/{n}', 'Uploading… {i}/{n}'],
  cmWorksOrder: ['그림을 끌어서 순서를 바꿀 수 있습니다. 휴대폰에서는 왼쪽 위 손잡이를 끌어 주세요. 앞의 3장이 작가 목록에 나옵니다.', 'Drag images to reorder them. On a phone, drag the handle at the top left. The first 3 appear in the artist list.'],
  cmMoveWork: ['순서 바꾸기 ({i}/{n}). 끌거나 방향키를 누르세요.', 'Reorder ({i} of {n}). Drag, or press the arrow keys.'], cmOrderSaved: ['순서를 저장했습니다.', 'Order saved.'],
  cmDelWork: ['삭제', 'Delete'], cmConfirmDelWork: ['이 작품을 삭제할까요?', 'Delete this work?'],
  cmInbox: ['받은 의뢰', 'Requests'], cmTabWaiting: ['대기', 'Waiting'], cmTabActive: ['진행 중', 'In progress'], cmTabClosed: ['끝남', 'Closed'],
  cmInboxEmpty: ['의뢰가 없습니다.', 'No requests.'], cmNew: ['새 소식', 'New'],
  alH: ['디스코드 알림', 'Discord alerts'],
  alLead: ['새 의뢰, 새 메시지, 의뢰 취소를 내 디스코드 채널로 알려 드립니다. 알림에는 의뢰 제목만 들어가고 의뢰 내용과 대화는 보내지 않습니다.', 'Get new requests, new messages and cancellations in your own Discord channel. Alerts contain only the request title, never its text or the chat.'],
  alHow: ['웹훅 주소 만드는 방법 (PC 디스코드에서)', 'How to get a webhook URL (Discord on a PC)'],
  al1: ['디스코드에서 나만 쓰는 서버를 하나 만듭니다. 이미 있으면 그대로 쓰면 됩니다.', 'In Discord, create a server just for yourself, or use one you already have.'],
  al2: ['알림을 받을 채널 옆 톱니바퀴(채널 편집)를 누릅니다.', 'Click the gear (Edit Channel) next to the channel that should get the alerts.'],
  al3: ['연동 → 웹후크 만들기 → 새 웹후크를 누릅니다.', 'Go to Integrations → Create Webhook → New Webhook.'],
  al4: ['만들어진 웹후크를 눌러 웹후크 URL 복사를 누르고 아래에 붙여 넣습니다.', 'Open the new webhook, press Copy Webhook URL and paste it below.'],
  alKeep: ['이 주소를 아는 사람은 누구나 그 채널에 글을 보낼 수 있으니 다른 사람에게 알려 주지 마세요. 저장한 뒤에는 이 화면에도 다시 보이지 않습니다.', 'Anyone with this URL can post to that channel, so keep it private. Once saved it is never shown again, not even here.'],
  alUrl: ['웹훅 주소', 'Webhook URL'], alOn: ['알림 켜기', 'Turn on'], alTest: ['시험 알림 보내기', 'Send a test'], alOff: ['알림 끄기', 'Turn off'],
  alIsOn: ['알림이 켜져 있습니다.', 'Alerts are on.'], alConfirmOff: ['디스코드 알림을 끌까요? 다시 켜려면 웹훅 주소를 새로 붙여 넣어야 합니다.', 'Turn off Discord alerts? You will need to paste the webhook URL again to turn them back on.'],
  alWait: ['시험 알림을 보내는 중…', 'Sending a test…'], alOk: ['시험 알림이 디스코드에 도착했습니다.', 'The test alert reached Discord.'],
  alBadUrl: ['디스코드 웹훅 주소가 아닙니다. https://discord.com/api/webhooks/ 로 시작하는 주소를 붙여 넣어 주세요.', 'That is not a Discord webhook URL. Paste one that starts with https://discord.com/api/webhooks/'],
  alGone: ['디스코드에 없는 웹훅 주소입니다. 주소를 다시 복사해 붙여 넣어 주세요.', 'Discord does not know this webhook. Copy the URL again and paste it.'],
  alGoneOn: ['웹훅이 지워진 것 같습니다. 알림을 끄고 새 주소로 다시 켜 주세요.', 'The webhook seems to have been deleted. Turn alerts off and on again with a new URL.'],
  alSlow: ['디스코드의 답을 확인하지 못했습니다. 채널에 시험 알림이 왔는지 봐 주세요.', 'No answer from Discord yet. Please check the channel for the test alert.'],
  cmLeave: ['작가 등록 해지', 'Leave'], cmConfirmLeave: ['작가 등록을 해지할까요? 소개, 작품, 받은 의뢰와 대화가 모두 지워지며 되돌릴 수 없습니다.', 'Leave? Your profile, works, requests and chats are all deleted. This cannot be undone.'],
  cmLeft: ['작가 등록을 해지했습니다.', 'You have left.'],
  cmSignedAs: ['{n} 으로 로그인함', 'Signed in as {n}'],
  cmActFail: ['처리하지 못했습니다. 다시 시도해 주세요.', 'Action failed. Please try again.'],
  cmLoginFail: ['로그인하지 못했습니다: {e}', 'Sign-in failed: {e}'],
  cmHidden: ['관리자가 숨긴 작가입니다. 목록에 보이지 않고 의뢰를 받을 수 없습니다.', 'Hidden by the admin: not listed and cannot receive requests.'],
  // admin
  cmAdminTab: ['커미션 작가', 'Commission artists'], cmHide: ['숨기기', 'Hide'], cmUnhide: ['다시 보이기', 'Unhide'],
  cmAdminRow: ['작품 {w} · 의뢰 {r} · {d} 등록', '{w} works · {r} requests · joined {d}'], cmHiddenTag: ['숨김', 'Hidden'],
  // terms
  tm11h: ['10. 커미션', '10. Commissions'],
  tm11: ['커미션 창구는 작가와 의뢰자를 이어 주는 공간만 제공합니다. 작가는 디스코드 계정으로 로그인해야 등록할 수 있고, 작가 이름 옆의 디스코드 아이디는 로그인 정보에서만 가져오므로 작가가 직접 바꿀 수 없습니다. 의뢰의 수락, 작업 내용과 그 밖의 약속은 작가와 의뢰자 사이의 일입니다. 운영자는 그 약속의 당사자가 아니며 이행이나 결과를 보증하거나 책임지지 않습니다. 대화에서 주고받은 외부 링크도 마찬가지입니다. 작가는 제작 방식(직접 그림 또는 AI 제작)을 사실대로 표시해야 하며, 제작 과정에 AI를 일부라도 쓰면 AI 제작으로 표시합니다. 사실과 다르게 표시한 작가는 숨길 수 있습니다. 의뢰에 올리는 참고 이미지와 작가의 작품에도 2·3·4조가 똑같이 적용됩니다. 대화와 첨부 이미지는 사이트에서 의뢰자와 해당 작가만 볼 수 있고, 거절·취소·완료된 의뢰는 30일 뒤 대화와 이미지까지 지워집니다. 운영자는 신고된 작가를 숨길 수 있습니다.', 'The commission desk only connects artists and requesters. Artists must sign in with Discord to register, and the Discord name next to an artist comes only from that sign-in, so artists cannot change it. Accepting a request, the work itself and any other arrangement are between the artist and the requester. The operator is not a party to those arrangements and does not guarantee or take responsibility for them or their results, including external links exchanged in chat. Artists must label how they make their work truthfully (hand-made or AI-made); any use of AI in the process means AI-made, and artists with false labels may be hidden. Sections 2, 3 and 4 apply equally to reference images and artists’ works. Chats and attached images are visible on the site only to the requester and that artist, and declined, cancelled or completed requests are deleted with their chat and images 30 days later. The operator may hide reported artists.'],
});
// Terms: the commission section is 10, so changes become 11; privacy mentions what commissions store.
TXT.tm10h = ['11. 약관 변경', '11. Changes'];
TXT.tm9 = [TXT.tm9[0] + ' 커미션 작가로 등록하면 디스코드 고유 번호·사용자명·프로필 사진이 작가 소개에 공개되며, 디스코드 로그인으로 받은 이메일은 공개하지 않습니다. 의뢰할 때는 닉네임, 의뢰 내용과 참고 이미지를 받습니다. 작가가 디스코드 알림을 켜면 웹훅 주소를 저장하고, 새 소식이 있을 때 의뢰 제목을 그 작가의 디스코드 채널로 보냅니다.',
  TXT.tm9[1] + ' If you register as a commission artist, your Discord ID number, username and avatar are shown on your profile; the email from Discord sign-in is never shown. Requests store your nickname, request text and reference images. If an artist turns on Discord alerts, their webhook URL is stored and request titles are sent to their Discord channel.'];

const PORTFOLIO = 'commission-portfolio';
const workUrl = path => CFG.url + '/storage/v1/object/public/' + PORTFOLIO + '/' + path.split('/').map(encodeURIComponent).join('/');
const rpc = (name, body, token) => api('/rest/v1/rpc/' + name, { method: 'POST', body: body || {}, token }).then(r => r.data);
function uuid() {
  if (crypto.randomUUID) try { return crypto.randomUUID(); } catch {}
  const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
}
function fmtTime(s) {
  const d = new Date(s); if (isNaN(d)) return '';
  return d.toLocaleString(LOCALE[LANG], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

// Text with http(s) links made clickable (never innerHTML).
function linkify(node, text) {
  node.replaceChildren();
  for (const part of String(text || '').split(/(https?:\/\/[^\s<>"'`]+)/g)) {
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[).,!?]+$/, ''), rest = part.slice(url.length);
      const a = el('a', '', url); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow ugc';
      node.append(a); if (rest) node.append(rest);
    } else if (part) node.append(part);
  }
  return node;
}

// Discord-verified badge: avatar + @username, linking to the Discord profile so anyone can check it.
function badge(a, big) {
  const b = el('a', 'cm-badge' + (big ? ' big' : ''));
  b.href = 'https://discord.com/users/' + encodeURIComponent(a.discord_id); b.target = '_blank'; b.rel = 'noopener noreferrer';
  b.title = t('cmBadgeHelp'); b.setAttribute('aria-label', t('cmVerified') + ' @' + a.discord_name + ' · ' + t('cmDiscordProfile'));
  b.insertAdjacentHTML('beforeend', '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4.6A18 18 0 0 0 15.6 3l-.6 1.2a16 16 0 0 0-6 0L8.4 3A18 18 0 0 0 4 4.6C1.2 8.8.5 12.9.8 17a18 18 0 0 0 5.4 2.7l1.2-1.8-1.9-.9.5-.4a12.8 12.8 0 0 0 12 0l.5.4-1.9.9 1.2 1.8a18 18 0 0 0 5.4-2.7c.4-4.7-.7-8.8-3.2-12.4zM8.6 14.6c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.8 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>');
  b.append(el('span', '', '@' + a.discord_name));
  const ck = el('span', 'cm-check', '✓'); ck.setAttribute('aria-hidden', 'true'); b.append(ck);
  return b;
}
function avatar(a, size) {
  const box = el('span', 'cm-avatar'); box.style.width = box.style.height = size + 'px';
  if (/^https:\/\/cdn\.discordapp\.com\//.test(a.discord_avatar || '')) {
    const img = el('img'); img.src = a.discord_avatar; img.alt = ''; img.width = img.height = size; img.referrerPolicy = 'no-referrer'; img.loading = 'lazy';
    img.onerror = () => img.replaceWith(el('span', '', (a.display_name || '?').slice(0, 1)));
    box.append(img);
  } else box.append(el('span', '', (a.display_name || '?').slice(0, 1)));
  return box;
}
// The gallery operator's artist account: inquiries only, no commissions. The id comes from the sign-in, so nobody else can have it.
const STAFF = '791d5f39-7d51-4863-a847-85a772079b99';
const isStaff = a => (a.user_id || a.id) === STAFF;
const STAFF_TXT = {
  cmEyebrow: ['Support', 'Support'], cmOpen: ['문의 받는 중', 'Open'],
  cmMine: ['내가 보낸 문의', 'My messages'], cmMineNote: ['이 브라우저에서 보낸 문의만 보입니다.', 'Only messages sent from this browser are shown.'], cmFrom: ['운영자에게 보낸 문의', 'To the operator'],
  cmNotFound: ['지금은 문의를 받을 수 없습니다', 'Contact is not available right now'], cmNotFoundSub: ['GitHub Issues로 알려 주세요.', 'Please use GitHub Issues instead.'],
  st_pending: ['확인 대기', 'Waiting'],
  cmReqTitle: ['문의하기', 'Contact the operator'],
  cmReqLead: ['로그인 없이 보낼 수 있습니다. 보내면 이 문의만의 개인 링크가 생기고, 그 링크로 답변을 확인합니다. 그림 의뢰는 커미션 메뉴에서 작가에게 보내 주세요.', 'No sign-in needed. You get a private link to read the reply. For artwork, please pick an artist under Commissions.'],
  cmClosedNote: ['지금은 문의를 받지 않습니다.', 'Not taking inquiries right now.'],
  fReqTitle: ['문의 제목', 'Subject'], fReqBody: ['문의 내용', 'Message'],
  fReqBodyPh: ['버그라면 어떤 화면에서 무엇을 했을 때 생겼는지 적어 주세요. 작품 삭제 요청은 작품 링크를 함께 적어 주세요.', 'For a bug, tell us the page and what you did. For a removal request, include the link to the work.'],
  fRefs: ['스크린샷', 'Screenshots'],
  cmAgree: ['보내는 이미지와 내용을 문의에 써도 되는 권리가 있고, 이용약관에 동의합니다', 'I have the right to send these images and text, and I accept the terms'],
  cmSend: ['문의 보내기', 'Send'],
  cmFull: ['대기 중인 문의가 가득 찼습니다. 나중에 다시 시도해 주세요.', 'The inquiry queue is full. Please try again later.'],
  cmBusy: ['지금 문의가 많이 몰렸습니다. 잠시 뒤 다시 시도해 주세요.', 'Too many inquiries right now. Please try again shortly.'],
  cmArtistClosed: ['지금은 문의를 받지 않습니다.', 'Not taking inquiries right now.'],
  cmSentTitle: ['문의를 보냈습니다', 'Message sent'],
  cmSentLead: ['아래 개인 링크를 꼭 저장해 두세요. 이 링크가 있어야 답변을 보고 운영자와 대화할 수 있으며, 잃어버리면 다시 찾을 수 없습니다. 링크를 다른 사람에게 보여 주지 마세요.', 'Save the private link below. You need it to read the reply and chat with the operator, and it cannot be recovered. Do not share it.'],
  cmRoom: ['문의 대화방', 'Support chat'], cmBy: ['문의한 사람 {n}', 'From {n}'], cmRequest: ['문의 내용', 'Message'], cmRefs: ['스크린샷', 'Screenshots'],
  cmChatPending: ['운영자가 문의를 확인하면 대화를 시작할 수 있습니다.', 'You can chat once the operator accepts.'],
  cmChatPendingArtist: ['수락하면 문의한 사람과 1대1 대화가 열립니다.', 'Accept to open a one-to-one chat.'],
  cmChatClosed: ['끝난 문의입니다. 대화와 이미지는 30일 뒤 지워지니 필요한 파일은 저장해 두세요.', 'This inquiry is closed. Chat and images are deleted after 30 days; save what you need.'],
  'sys_artist:accepted': ['운영자가 문의를 확인했습니다.', 'The operator accepted the inquiry.'],
  'sys_artist:declined': ['운영자가 문의를 거절했습니다.', 'The operator declined the inquiry.'],
  'sys_artist:done': ['운영자가 문의를 완료로 표시했습니다.', 'The operator marked the inquiry as completed.'],
  'sys_artist:cancelled': ['운영자가 문의를 취소했습니다.', 'The operator cancelled the inquiry.'],
};
// Pages about the operator say "inquiry" instead of "commission".
function staffTexts(a) { if (isStaff(a) && TXT.cmSend !== STAFF_TXT.cmSend) { Object.assign(TXT, STAFF_TXT); Object.assign(ZH.base, ZH.staff); applyText(); } else return;
  for (const n of document.querySelectorAll('.mainnav a, .menu-panel a')) { if (n.getAttribute('href') === 'contact.html') n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); }
}
const pageOf = id => id === STAFF ? 'contact.html' : 'artist.html?id=' + encodeURIComponent(id);
function roleChip(a) {
  if (!isStaff(a)) return methodChip(a.method);
  const c = el('span', 'cm-method m-staff', t('cmStaff')); c.title = t('cmStaffHelp'); return c;
}
function methodChip(m) {
  const c = el('span', 'cm-method m-' + (m || 'none'), m ? t('m_' + m) : t('cmNoMethod'));
  if (m) c.title = t('m_' + m + 'Help');
  return c;
}
function statusChip(st) { const s = el('span', 'cm-status st-' + st, t('st_' + st)); return s; }

// Shrinks an image file to a JPEG blob (longest side <= maxSide, size <= maxBytes).
async function shrink(file, maxSide = 1600, maxBytes = 1150000) {
  if (!/^image\/(jpeg|png|webp|gif|bmp)$/.test(file.type)) throw Error(t('cmBadImage'));
  let src;
  try { src = await createImageBitmap(file); }
  catch { throw Error(t('cmBadImage')); }
  let scale = Math.min(1, maxSide / Math.max(src.width, src.height));
  for (let round = 0; round < 6; round++) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(src.width * scale)); c.height = Math.max(1, Math.round(src.height * scale));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
    for (const q of [0.88, 0.78, 0.68]) {
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', q));
      if (blob && blob.size <= maxBytes) return blob;
    }
    scale *= 0.75;
  }
  throw Error(t('cmBadImage'));
}
const blobToData = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });

// Requests sent from this browser (so the requester can find them again).
const MINE = 'e7pc-my-requests';
function myRequests() { try { const v = JSON.parse(localStorage.getItem(MINE)); return Array.isArray(v) ? v : []; } catch { return []; } }
function rememberRequest(x) {
  const list = myRequests().filter(r => r.token !== x.token); list.unshift(x);
  try { localStorage.setItem(MINE, JSON.stringify(list.slice(0, 50))); } catch {}
}
// The requests above, with their current status. Inquiries to the operator show on the contact page, the rest on the commission page.
async function showMine(staffSide) {
  const ours = r => r.to ? (r.to === STAFF) === staffSide : !staffSide; // older entries do not say who they went to until the room is read
  const rows = myRequests().map(r => {
    const a = el('a', 'cm-mine-row'); a.href = 'room.html#k=' + r.token; a.hidden = !ours(r);
    const st = el('span', 'cm-status', '…');
    a.append(el('b', '', r.title), el('small', 'muted', t('cmFrom', { a: r.artist }) + ' · ' + fmtDate(r.at)), st);
    return { r, a, st };
  });
  const sync = () => { $('mine').hidden = !rows.some(x => !x.a.hidden); };
  $('mineList').replaceChildren(...rows.map(x => x.a)); sync();
  for (const x of rows.filter(x => !x.r.to || !x.a.hidden).slice(0, 10)) {
    try {
      const room = await rpc('commission_room', { p_token: x.r.token, p_after: 2147483647 });
      if (!x.r.to) {
        x.r.to = room.artist.id; x.a.hidden = !ours(x.r);
        try { localStorage.setItem(MINE, JSON.stringify(myRequests().map(r => r.token === x.r.token ? { ...r, to: x.r.to } : r))); } catch {}
      }
      x.st.replaceWith(statusChip(room.request.status));
    } catch (e) {
      if (/not found/.test(e.message)) { forgetRequest(x.r.token); x.a.hidden = true; } else x.st.remove();
    }
    sync();
  }
}
function forgetRequest(token) { try { localStorage.setItem(MINE, JSON.stringify(myRequests().filter(r => r.token !== token))); } catch {} }
const roomLink = token => location.origin + location.pathname.replace(/[^/]*$/, '') + 'room.html#k=' + token;

// Image viewer dialog (shared).
function viewImage(src) {
  let d = $('cmView');
  if (!d) {
    d = el('dialog', 'cm-view'); d.id = 'cmView';
    const img = el('img'); img.alt = ''; const x = el('button', 'btn', t('close')); x.type = 'button'; x.onclick = () => d.close();
    const open = el('a', 'btn ghost', t('cmImgOpen')); open.target = '_blank'; open.rel = 'noopener';
    const bar = el('div', 'dbtns'); bar.append(open, x); d.append(img, bar);
    d.onclick = e => { if (e.target === d) d.close(); };
    document.body.append(d);
  }
  d.querySelector('img').src = src;
  const a = d.querySelector('a'); a.textContent = t('cmImgOpen');
  if (src.startsWith('data:')) { a.hidden = true; } else { a.hidden = false; a.href = src; }
  d.querySelector('button').textContent = t('close');
  if (!d.open) d.showModal();
}

