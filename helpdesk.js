/* ---- chat & learners help desk ---- */
const PUPIL_TEXT = {
  backToLogin: { en: "Back to log in", fil: "Bumalik sa pag-log in" },
  guideBtn: { en: "Guide", fil: "Gabay" },
  guideAria: { en: "How to use the helpdesk", fil: "Paano gamitin ang helpdesk" },
  bgOn: { en: "Calm background: On", fil: "Payapang background: Bukas" },
  bgOff: { en: "Calm background: Off", fil: "Payapang background: Sarado" },
  langLabel: { en: "Language", fil: "Wika" },
  bannerTitle: { en: "You can tell us anything.", fil: "Pwede mong sabihin sa amin ang kahit ano." },
  bannerLede: {
    en: "A counselor reads this. Nobody sees your name unless you choose to share it.",
    fil: "Guidance counselor ang magbabasa nito. Walang makakakita ng pangalan mo maliban kung pipiliin mong ibahagi ito.",
  },
  bgTip: {
    en: "Tip: Move your finger or tap the background for calming bubbles and stars.",
    fil: "Gabay: Igalaw ang daliri o pindutin ang background para sa mga bula at bituin.",
  },
  navStep1: { en: "1. How you feel", fil: "1. Nararamdaman" },
  navStep2: { en: "2. What it's about", fil: "2. Tungkol saan" },
  navStep3: { en: "3. Write & send", fil: "3. Isulat at ipadala" },
  navContinue: { en: "Continue saved chat", fil: "Ipagpatuloy ang chat" },
  navCode: { en: "1. Save code & PIN", fil: "1. Itago ang code at PIN" },
  navPrivacy: { en: "2. Anonymous or share name", fil: "2. Anonymous o ibahagi" },
  navChat: { en: "3. Talk to counselor", fil: "3. Makipag-chat sa counselor" },
  feelingTitle: { en: "How are you feeling?", fil: "Kumusta ang pakiramdam mo?" },
  feelingGuide: {
    en: "Tap the feeling that matches how you feel right now.",
    fil: "Pindutin ang nararamdaman mo sa ngayon.",
  },
  aboutTitle: { en: "What is it about?", fil: "Tungkol saan ito?" },
  aboutGuide: {
    en: "Choose the topic you want help with.",
    fil: "Piliin ang paksang gusto mong pag-usapan.",
  },
  continueChat: { en: "Continue my chat", fil: "Ipagpatuloy ang chat ko" },
  startChatTitle: { en: "Start a chat", fil: "Magsimula ng chat" },
  startChatGuide: {
    en: "You are safe here. Take your time writing.",
    fil: "Ligtas ka rito. Huwag magmadali sa pagsusulat.",
  },
  pinLabel: {
    en: "Pick a 4-digit PIN you will remember",
    fil: "Pumili ng 4-digit na PIN na matatandaan mo",
  },
  msgLabel: { en: "Your message", fil: "Ang mensahe mo" },
  msgPlaceholder: {
    en: "Write what happened or how you feel...",
    fil: "Isulat ang nangyari o ang nararamdaman mo...",
  },
  sendBtn: { en: "Send", fil: "Ipadala" },
  codeNote: {
    en: "You will get a code like K-8392. Chats close by themselves after 7 days.",
    fil: "Makakakuha ka ng code tulad ng K-8392. Kusang magsasara ang chat pagkatapos ng 7 araw.",
  },
  chatCodeTitle: { en: "Your chat code", fil: "Ang iyong chat code" },
  anonMode: { en: "Anonymous Mode", fil: "Nakatago ang Pangalan" },
  idShared: { en: "Identity shared", fil: "Ibinahagi ang Pangalan" },
  keepCodeNote: {
    en: "Keep this code and your PIN. Use them to come back until",
    fil: "Itago ang code na ito at ang iyong PIN. Gamitin ito para makabalik hanggang",
  },
  shareIdBtn: { en: "Share My Identity", fil: "Ibahagi ang Pangalan Ko" },
  counselorKnows: {
    en: "The counselor knows you are",
    fil: "Alam ng counselor na ikaw ay si",
  },
  closeChatBtn: {
    en: "Close this chat on this screen",
    fil: "Isara ang chat sa screen na ito",
  },
  chatTitle: { en: "Chat", fil: "Usapan (Chat)" },
  chatPlaceholder: { en: "Write here", fil: "Sumulat dito" },
  autoReply: {
    en: "Thank you for telling us. You are safe here. A counselor will read this and reply soon.",
    fil: "Salamat sa pagsasabi sa amin. Ligtas ka rito. Babasahin ito ng counselor at sasagot agad.",
  },
  helpTitle: { en: "How to use the helpdesk", fil: "Paano gamitin ang helpdesk" },
  helpStep1: {
    en: "Choose how you are feeling and what you want to talk about.",
    fil: "Piliin kung ano ang nararamdaman mo at kung tungkol saan ito.",
  },
  helpStep2: {
    en: "Make a 4-digit PIN that you can remember, then write your message and tap Send.",
    fil: "Gumawa ng 4-digit na PIN na matatandaan mo, isulat ang mensahe, at pindutin ang Ipadala.",
  },
  helpStep3: {
    en: "Save the chat code shown on the next screen. To return later, tap Continue my chat and enter your code and PIN.",
    fil: "Itago ang chat code na makikita sa susunod na screen. Para bumalik, pindutin ang Ipagpatuloy ang chat ko at ilagay ang iyong code at PIN.",
  },
  helpStep4: {
    en: "You can stay anonymous. Only share your identity if you want the counselor to know who you are.",
    fil: "Pwede kang manatiling anonymous (walang pangalan). Ibahagi lang ang pangalan kung gusto mong makilala ka ng counselor.",
  },
  helpNote: {
    en: "A counselor will read your message and reply here. Chats close after 7 days, so keep your code and PIN safe.",
    fil: "Babasahin ng counselor ang mensahe mo at sasagot dito. Magsasara ang chat pagkatapos ng 7 araw, kaya ingatan ang iyong code at PIN.",
  },
  gotIt: { en: "Got it", fil: "Naintindihan ko" },
  resumeTitle: { en: "Continue my chat", fil: "Ipagpatuloy ang chat ko" },
  resumeCode: { en: "Your code", fil: "Iyong code" },
  resumePin: { en: "Your 4-digit PIN", fil: "Iyong 4-digit na PIN" },
  openChat: { en: "Open chat", fil: "Buksan ang chat" },
  cancel: { en: "Cancel", fil: "Kanselahin" },
  idTitle: { en: "Share My Identity", fil: "Ibahagi ang Pangalan Ko" },
  idSub: {
    en: "Only the guidance counselor will see this.",
    fil: "Guidance counselor lang ang makakakita nito.",
  },
  fullName: { en: "Full name", fil: "Buong pangalan" },
  lrnLabel: { en: "LRN (12 digits)", fil: "LRN (12 numero)" },
  gradeSec: { en: "Grade and section", fil: "Baitang at seksyon" },
  adviser: { en: "Class adviser", fil: "Gurong tagapayo" },
  shareNameBtn: { en: "Share my name", fil: "Ibahagi ang pangalan ko" },
  stayAnonBtn: { en: "Stay anonymous", fil: "Manatiling anonymous" },
  errPin: {
    en: "Your PIN must be exactly 4 numbers.",
    fil: "Ang iyong PIN ay dapat eksaktong 4 na numero.",
  },
  errMsg: {
    en: "Write a message so the counselor knows how to help.",
    fil: "Sumulat ng mensahe para malaman ng counselor kung paano makakatulong.",
  },
  errWriteFirst: { en: "Write a message first.", fil: "Sumulat muna ng mensahe." },
  errResumeMatch: {
    en: "That code and PIN do not match. Check both and try again.",
    fil: "Hindi tugma ang code at PIN. Suriin ang pareho at subukan muli.",
  },
  errResumeClosed: {
    en: "This chat closed after 7 days. Start a new one.",
    fil: "Nagsara na ang chat na ito pagkatapos ng 7 araw. Magsimula ng bago.",
  },
  toastWelcomeBack: { en: "Welcome back.", fil: "Maligayang pagbabalik." },
  errIdFields: {
    en: "Enter your full name and your 12-digit LRN.",
    fil: "Ilagay ang iyong buong pangalan at ang 12-digit na LRN.",
  },
  toastShared: { en: "Shared with the counselor.", fil: "Naibahagi na sa counselor." },
  authPupilTitle: { en: "Are you a pupil?", fil: "Mag-aaral ka ba?" },
  authPupilDesc: {
    en: "No login, no name needed. Scan the QR poster outside the Guidance Room or start here.",
    fil: "Hindi kailangan ng login o pangalan. I-scan ang QR poster sa labas ng Guidance Room o magsimula rito.",
  },
  authPupilBtn: { en: "Chat to counselor", fil: "Makipag-chat sa counselor" },
  qrLine: { en: "Need to talk? Scan me.", fil: "Kailangan ng kausap? I-scan ito." },
};

const PUPIL_MOODS = {
  Calm: { icon: "😌", en: "Calm", fil: "Kalmado" },
  Anxious: { icon: "😟", en: "Anxious", fil: "Kinakabahan" },
  Upset: { icon: "😢", en: "Upset", fil: "Malungkot" },
  Fearful: { icon: "😨", en: "Fearful", fil: "Natatakot" },
};

const PUPIL_CATS = {
  Bullying: { icon: "🛡️", en: "Bullying", fil: "Pambubully" },
  "Peer conflict": { icon: "🤝", en: "Peer conflict", fil: "Away ng kaklase" },
  "School stress": { icon: "📚", en: "School stress", fil: "Stress sa pag-aaral" },
  "Family concern": { icon: "🏠", en: "Family concern", fil: "Problema sa pamilya" },
};

const pupilLang = () => (["both", "en", "fil"].includes(S.pupilLang) ? S.pupilLang : "both");

function ptText(key, sep = " / ") {
  const e = PUPIL_TEXT[key];
  if (!e) return key;
  const l = pupilLang();
  return l === "en" ? e.en : l === "fil" ? e.fil : e.en + sep + e.fil;
}

function ptPair(key) {
  const e = PUPIL_TEXT[key];
  if (!e) return esc(key);
  const l = pupilLang();
  if (l === "en") return esc(e.en);
  if (l === "fil") return esc(e.fil);
  return `<span class="tr-en">${esc(e.en)}</span><span class="tr-sub">${esc(e.fil)}</span>`;
}

function ptInline(key) {
  const e = PUPIL_TEXT[key];
  if (!e) return esc(key);
  const l = pupilLang();
  if (l === "en") return esc(e.en);
  if (l === "fil") return esc(e.fil);
  return `${esc(e.en)} <span class="tr-pill">/ ${esc(e.fil)}</span>`;
}

function ptChoice(map, value) {
  const item = map[value];
  if (!item) return esc(value);
  const l = pupilLang();
  const label =
    l === "en"
      ? esc(item.en)
      : l === "fil"
        ? esc(item.fil)
        : `<span class="tr-en">${esc(item.en)}</span><span class="tr-sub">${esc(item.fil)}</span>`;
  return `<span class="pill-ico" aria-hidden="true">${item.icon}</span><span class="pill-txt">${label}</span>`;
}

function setPupilLang(lang) {
  if (!["both", "en", "fil"].includes(lang)) return;
  S.pupilLang = lang;
  save();
  render();
}

function togglePupilBg() {
  S.pupilBg = S.pupilBg === false;
  save();
  render();
}

function pupilJump(targetId) {
  const el = $(targetId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  if (["INPUT", "TEXTAREA", "BUTTON"].includes(el.tagName)) el.focus({ preventScroll: true });
}

const bubbles = (c, me) =>
  c.msgs
    .map((m) => `<div class="m ${m.s == me ? "me" : "them"}">${esc(m.t)}<small>${m.tm}</small></div>`)
    .join("");
function vDesk() {
  const sy = viewSY(),
    archived = !isCurrentSY(sy),
    L = S.chats.filter((x) => x.at != null && recordInSY(ld(new Date(x.at)), sy)),
    c = L.find((x) => x.id == S.chat) || L[0];
  return `<div class="top"><div><h2>Helpdesk</h2><p class="lede">Chats from the QR poster. A pupil’s access closes after 7 days, but the encrypted record stays here.</p></div>${!archived ? `<button class="btn s o" onclick="S.modal='qr';render()">QR poster</button>` : ""}</div>${schoolYearFilter()}${archived ? '<div class="note" style="margin-bottom:18px">Historical helpdesk records are read-only.</div>' : ""}<div class="cols a"><div class="blk"><h3>Threads in SY ${sy}</h3>
  ${L.map((x) => `<div class="item ${c && x.id == c.id ? "sel" : ""}"><div><b>${esc(x.alias)}</b><br><span class="mute">${x.cat}, feeling ${x.mood.toLowerCase()}${live(x) ? "" : ", pupil access closed"}</span></div><span class="tag ${x.anon ? "warn" : "good"}">${x.anon ? "Anonymous" : "Identified"}</span><button class="btn s o" onclick="S.chat=${x.id};render()" aria-label="Open thread ${esc(x.alias)}">Open</button></div>`).join("") || `<p class="empty">No helpdesk threads in SY ${sy}.</p>`}</div>
  <div class="blk y">${
    c
      ? `<div class="item" style="padding-top:0"><div><h3>${esc(c.alias)}</h3><span class="mute">Code ${c.code}. ${c.anon ? "Anonymous Mode" : "Identity shared"}. ${live(c) ? "Pupil access ends " + new Date(exp(c)).toLocaleDateString("en-PH", { month: "short", day: "numeric" }) : "Pupil access closed."}${c.keep ? " Kept as a case." : ""} Encrypted.</span></div>${!archived ? `<button class="btn s y" onclick="toCase(${c.id})">Turn into a case</button>` : ""}</div>
  <div class="chat" id="cb">${bubbles(c, "g")}</div>${!archived && live(c) ? `<div class="send"><input id="gm" aria-label="Reply" placeholder="Write a reply" onkeydown="if(event.key==='Enter')gsend(${c.id})"><button class="btn" onclick="gsend(${c.id})">Send</button></div>` : archived ? '<p class="mute" style="margin-top:10px">Archived chat records are read-only.</p>' : '<p class="mute" style="margin-top:10px">This pupil’s 7-day access has closed, so replies are off. You can still read the record or turn it into a case.</p>'}`
      : '<p class="empty">Open a thread to read it.</p>'
  }</div></div>`;
}
function gsend(id) {
  if (!live(S.chats.find((c) => c.id == id))) return toast("This pupil’s access has closed.");
  const v = $("gm").value.trim();
  if (!v) return toast("Write a reply first.");
  S.chats.find((c) => c.id == id).msgs.push({ s: "g", t: v, tm: now() });
  save();
  render("gm");
}
function toCase(id) {
  const c = S.chats.find((x) => x.id == id);
  if (!c.pid) return toast("This pupil has not shared who they are yet. Ask them in the chat.");
  c.keep = true;
  S.cases.unshift({
    id: ++S.seq,
    p: c.pid,
    c: CONCERNS.includes(c.cat) ? c.cat : c.cat == "School stress" ? "Academic difficulty" : "Family concern",
    u: "Urgent",
    st: "New",
    by: "Helpdesk chat " + c.code,
    d: iso(0),
    desc: "Opened from a helpdesk chat. Pupil felt " + c.mood.toLowerCase() + ".",
    notes: [],
  });
  S.sel = S.seq;
  save();
  toast("Case opened.");
  go("cases");
}
function vPupil() {
  const c = S.chats.find((x) => x.id == S.chat && live(x)),
    l = pupilLang(),
    bgOn = S.pupilBg !== false;
  const langBar = `<div class="pup-lang" role="group" aria-label="${esc(ptText("langLabel"))}">
    <button type="button" aria-pressed="${l === "both"}" onclick="setPupilLang('both')">EN + FIL</button>
    <button type="button" aria-pressed="${l === "en"}" onclick="setPupilLang('en')">English</button>
    <button type="button" aria-pressed="${l === "fil"}" onclick="setPupilLang('fil')">Filipino</button>
  </div>`;
  const stepNav = c
    ? `<nav class="pup-nav" aria-label="Helpdesk steps">
        <button type="button" class="pup-nav-btn" onclick="pupilJump('sec-code')">${ptPair("navCode")}</button>
        <button type="button" class="pup-nav-btn" onclick="pupilJump('sec-privacy')">${ptPair("navPrivacy")}</button>
        <button type="button" class="pup-nav-btn" onclick="pupilJump('pm')">${ptPair("navChat")}</button>
      </nav>`
    : `<nav class="pup-nav" aria-label="Helpdesk steps">
        <button type="button" class="pup-nav-btn" onclick="pupilJump('sec-feeling')">${ptPair("navStep1")}</button>
        <button type="button" class="pup-nav-btn" onclick="pupilJump('sec-about')">${ptPair("navStep2")}</button>
        <button type="button" class="pup-nav-btn" onclick="pupilJump('pn')">${ptPair("navStep3")}</button>
        <button type="button" class="pup-nav-btn alt" onclick="S.modal='resume';render()">${ptPair("navContinue")}</button>
      </nav>`;
  const top = `<div class="pup">
    <div class="pup-top">
      <button type="button" class="pup-back" onclick="S.pupil=false;S.chat=null;render()">&larr; <span class="pup-back-txt">${ptPair("backToLogin")}</span></button>
      <div class="pup-controls">
        ${langBar}
        <button type="button" class="pup-bg-btn" aria-pressed="${bgOn}" onclick="togglePupilBg()">${ptInline(bgOn ? "bgOn" : "bgOff")}</button>
        <button class="guide-pill" type="button" aria-label="${esc(ptText("guideAria"))}" title="${esc(ptText("guideAria"))}" onclick="S.modal='help';render()"><span class="info-dot" aria-hidden="true">i</span><span>${ptPair("guideBtn")}</span></button>
      </div>
    </div>
    <h2 style="margin-top:14px">${ptPair("bannerTitle")}</h2>
    <p class="lede" style="margin-bottom:10px">${ptPair("bannerLede")}</p>
    ${stepNav}
    ${bgOn ? `<p class="pup-tip">${ptInline("bgTip")}</p>` : ""}
  </div>`;
  if (!c)
    return (
      top +
      `<div class="cols b"><div class="blk pup-card" id="sec-feeling"><h3>${ptPair("feelingTitle")}</h3><p class="mute" style="margin-top:-4px">${ptPair("feelingGuide")}</p><div class="pills pup-pills">${MOODS.map((m) => `<button type="button" aria-pressed="${S.mood == m}" onclick="S.mood='${m}';render()">${ptChoice(PUPIL_MOODS, m)}</button>`).join("")}</div>
  <h3 id="sec-about" style="margin-top:22px">${ptPair("aboutTitle")}</h3><p class="mute" style="margin-top:-4px">${ptPair("aboutGuide")}</p><div class="pills pup-pills">${["Bullying", "Peer conflict", "School stress", "Family concern"].map((m) => `<button type="button" aria-pressed="${S.cat == m}" onclick="S.cat='${m}';render()">${ptChoice(PUPIL_CATS, m)}</button>`).join("")}</div>
  <button type="button" class="btn o" style="margin-top:24px" onclick="S.modal='resume';render()">${ptInline("continueChat")}</button></div>
  <div class="blk y pup-card"><h3>${ptPair("startChatTitle")}</h3><p class="mute" style="margin-top:-4px">${ptPair("startChatGuide")}</p><label for="pn" style="margin-top:10px">${ptPair("pinLabel")}</label><input id="pn" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><label for="pm">${ptPair("msgLabel")}</label><textarea id="pm" rows="3" placeholder="${esc(ptText("msgPlaceholder"))}"></textarea>
  <p id="pe" class="err" role="alert"></p><button type="button" class="btn y" onclick="pstart()">${ptInline("sendBtn")}</button><p class="mute">${ptPair("codeNote")}</p></div></div>`
    );
  const expStr = new Date(exp(c)).toLocaleDateString("en-PH", { month: "long", day: "numeric" });
  return (
    top +
    `<div class="cols b"><div class="blk pup-card" id="sec-code"><h3>${ptPair("chatCodeTitle")}</h3><span class="code">${c.code}</span> <span class="tag ${c.anon ? "warn" : "good"}">${ptInline(c.anon ? "anonMode" : "idShared")}</span><p class="mute">${ptPair("keepCodeNote")} <b>${expStr}</b>.</p>
  <div id="sec-privacy">${c.anon ? `<button type="button" class="btn o" onclick="S.modal='id';render()">${ptInline("shareIdBtn")}</button>` : `<p class="mute">${ptInline("counselorKnows")} <b>${esc(c.alias)}</b>.</p>`}</div>
  <button type="button" class="btn o" style="display:block" onclick="S.chat=null;render()">${ptInline("closeChatBtn")}</button></div>
  <div class="blk y pup-card"><h3>${ptPair("chatTitle")}</h3><div class="chat" id="cb">${bubbles(c, "p")}</div><div class="send"><input id="pm" aria-label="${esc(ptText("msgLabel"))}" placeholder="${esc(ptText("chatPlaceholder"))}" onkeydown="if(event.key==='Enter')psend()"><button type="button" class="btn" onclick="psend()">${ptInline("sendBtn")}</button></div></div></div>`
  );
}
function pstart() {
  const pin = $("pn").value.trim(),
    v = $("pm").value.trim();
  if (!/^\d{4}$/.test(pin)) return ($("pe").textContent = ptText("errPin"));
  if (!v) return ($("pe").textContent = ptText("errMsg"));
  let code;
  do code = "K-" + (1000 + Math.floor(Math.random() * 9000));
  while (S.chats.some((x) => x.code == code));
  const c = {
    id: ++S.seq,
    code,
    pin,
    anon: true,
    alias: "Anonymous pupil",
    pid: 0,
    cat: S.cat,
    mood: S.mood,
    at: Date.now(),
    keep: false,
    msgs: [{ s: "p", t: v, tm: now() }],
  };
  S.chats.unshift(c);
  S.chat = c.id;
  save();
  render("pm");
  auto(c);
}
function auto(c) {
  setTimeout(() => {
    if (c.msgs.length == 1) {
      c.msgs.push({
        s: "g",
        t: ptText("autoReply", "\n"),
        tm: now(),
      });
      save();
      if (S.pupil) render("pm");
    }
  }, 1100);
}
function psend() {
  const v = $("pm").value.trim();
  if (!v) return toast(ptText("errWriteFirst"));
  const c = S.chats.find((x) => x.id == S.chat);
  c.msgs.push({ s: "p", t: v, tm: now() });
  save();
  render("pm");
}
