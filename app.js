const app = document.querySelector("#app");

let people = [
  { id: "maya", name: "Maya", color: "#ff746d", image: "drop-media/portrait.jpg", status: "just dropped", activeDrop: true, dropIndex: 0, contact: "maya@drop.app", hasAccount: true },
  { id: "niall", name: "Niall", color: "#9b79ff", image: "drop-media/coast.jpg", status: "25m ago", activeDrop: true, dropIndex: 6, contact: "+353 87 555 0184", hasAccount: true },
  { id: "kez", name: "Kez", color: "#ffb354", image: "drop-media/friends.jpg", status: "3m ago", activeDrop: true, dropIndex: 1, contact: "kez@drop.app", hasAccount: true },
  { id: "sol", name: "Sol", color: "#68d7ff", image: "drop-media/listening.jpg", status: "42m ago", activeDrop: true, dropIndex: 7, contact: "+44 7700 900118", hasAccount: true },
  { id: "rae", name: "Rae", color: "#f15ac7", image: "drop-media/night.jpg", status: "1h ago", activeDrop: true, dropIndex: 2, contact: "rae@drop.app", hasAccount: true },
  { id: "jules", name: "Jules", color: "#ffd23f", image: null, status: "invite pending", activeDrop: false, dropIndex: null, contact: "+353 85 555 0142", hasAccount: false },
  { id: "finn", name: "Finn", color: "#5fd6a8", image: "drop-media/photo-4505.jpg", status: "8m ago", activeDrop: true, dropIndex: 3, contact: "finn@drop.app", hasAccount: true },
  { id: "dev", name: "Dev", color: "#ff8b55", image: "drop-media/photo-4514.jpg", status: "18m ago", activeDrop: true, dropIndex: 4, contact: "+353 86 555 0119", hasAccount: true },
  { id: "ari", name: "Ari", color: "#4f9dff", image: "drop-media/photo-4519.jpg", status: "54m ago", activeDrop: true, dropIndex: 8, contact: "ari@drop.app", hasAccount: true },
];

const circlePalette = ["#ff5d8f", "#ff874d", "#ffd23f", "#83d84e", "#32c7d9", "#4d96ff", "#9b79ff", "#d86bff", "#f2f2f2", "#171714"];

const moments = [
  { image: "drop-media/friends.jpg", person: "Maya", time: "NOW", caption: "we found the pink room", group: "Inner Loop", tint: "pink", keepAllowed: true, items: [
    { image: "drop-media/friends.jpg", alt: "Friends laughing together" },
    { image: "drop-media/coast.jpg", alt: "A quiet view across the coast" },
    { image: "drop-media/night.jpg", alt: "Friends in a red-lit room" },
  ] },
  { image: "drop-media/live.jpg", person: "Kez", time: "12M", caption: "tiny desk, huge feelings", group: "Work Friends", tint: "blue", keepAllowed: false, items: [
    { image: "drop-media/live.jpg", alt: "A DJ playing in a bright studio" },
    { image: "drop-media/listening.jpg", alt: "A listening room" },
    { image: "drop-media/portrait.jpg", alt: "A portrait between songs" },
  ] },
  { image: "drop-media/coast.jpg", person: "Rae", time: "1H", caption: "the long way home", group: "Family", tint: "lime", keepAllowed: true, items: [
    { image: "drop-media/coast.jpg", alt: "Sunset at the coast" },
    { image: "drop-media/friends.jpg", alt: "Friends laughing together" },
    { image: "drop-media/night.jpg", alt: "A late red-lit room" },
    { image: "drop-media/listening.jpg", alt: "Music still playing" },
  ] },
  { image: "drop-media/photo-4505.jpg", person: "Finn", time: "2H", caption: "airport fit said subtle", group: "Work Friends", tint: "lime", keepAllowed: true, items: [
    { image: "drop-media/photo-4505.jpg", alt: "A friend in a green cap and sunglasses" },
    { image: "drop-media/live.jpg", alt: "A bright room before the flight" },
    { image: "drop-media/coast.jpg", alt: "The view waiting at the other end" },
  ] },
  { image: "drop-media/photo-4514.jpg", person: "Dev", time: "18M", caption: "the dogs chose the seating plan", group: "Inner Loop", tint: "pink", keepAllowed: true, items: [
    { image: "drop-media/photo-4514.jpg", alt: "A friend relaxing on a sofa with two dogs" },
    { image: "drop-media/photo-4519.jpg", alt: "Family gathered on the sofa with a dog" },
    { image: "drop-media/portrait.jpg", alt: "A quiet portrait after the commotion" },
  ] },
  { image: "drop-media/photo-4519.jpg", person: "Ari", time: "1D", caption: "everyone sat still for one second", group: "Family", tint: "blue", keepAllowed: false, items: [
    { image: "drop-media/photo-4519.jpg", alt: "A family moment gathered around the dog" },
    { image: "drop-media/photo-4514.jpg", alt: "A friend with two dogs on the sofa" },
    { image: "drop-media/friends.jpg", alt: "Friends laughing together" },
  ] },
  { image: "drop-media/coast.jpg", person: "Niall", time: "25M", caption: "the tide kept the plan simple", group: "Work Friends", tint: "blue", keepAllowed: true, items: [
    { image: "drop-media/coast.jpg", alt: "A quiet view across the coast" },
    { image: "drop-media/photo-4505.jpg", alt: "A friend in a green cap and sunglasses" },
    { image: "drop-media/friends.jpg", alt: "Friends laughing together" },
  ] },
  { image: "drop-media/listening.jpg", person: "Sol", time: "42M", caption: "one more track before leaving", group: "Work Friends", tint: "lime", keepAllowed: true, items: [
    { image: "drop-media/listening.jpg", alt: "A listening room" },
    { image: "drop-media/live.jpg", alt: "A DJ playing in a bright studio" },
    { image: "drop-media/night.jpg", alt: "Friends in a red-lit room" },
  ] },
  { image: "drop-media/photo-4519.jpg", person: "Ari", time: "54M", caption: "the family portrait lasted one second", group: "Family", tint: "pink", keepAllowed: false, items: [
    { image: "drop-media/photo-4519.jpg", alt: "A family moment gathered around the dog" },
    { image: "drop-media/photo-4514.jpg", alt: "A friend with two dogs on the sofa" },
    { image: "drop-media/portrait.jpg", alt: "A quiet portrait after the commotion" },
  ] },
];

const reactionEmojis = ["❤️", "😂", "😍", "😮", "🔥", "👏"];

const memorySets = {
  yours: [
    { image: "drop-media/coast.jpg", alt: "Sunset at the coast", title: "The long way home", meta: "YOUR POST", className: "memory-tall", dropIndex: 2, unread: true },
    { image: "drop-media/live.jpg", alt: "A DJ playing in a bright studio", title: "Tuesday broadcast", meta: "12 NOV", className: "memory-wide", dropIndex: 1, unread: false },
    { image: "drop-media/listening.jpg", alt: "A listening room", title: "Listening room", meta: "YOUR POST", className: "memory-small", dropIndex: 1, unread: true },
    { image: "drop-media/portrait.jpg", alt: "Portrait of a friend", title: "Maya, lately", meta: "7 MOMENTS", className: "memory-face", dropIndex: 0, unread: false },
    { image: "drop-media/photo-4505.jpg", alt: "A friend in an airport wearing a green cap", title: "Gate 42", meta: "3 MOMENTS", className: "memory-small", dropIndex: 3, unread: true },
    { image: "drop-media/photo-4514.jpg", alt: "A friend at home with two dogs", title: "Home committee", meta: "YOUR POST", className: "memory-wide", dropIndex: 4, unread: false },
  ],
  shared: [
    { image: "drop-media/night.jpg", alt: "Friends in a red-lit room", title: "Amsterdam", meta: "FROM RAE", className: "memory-tall", dropIndex: 2, unread: true },
    { image: "drop-media/friends.jpg", alt: "Friends laughing together", title: "The pink room", meta: "FROM MAYA", className: "memory-wide", dropIndex: 0, unread: true },
    { image: "drop-media/coast.jpg", alt: "Sunset at the coast", title: "The long way home", meta: "FROM NIALL", className: "memory-small", dropIndex: 2, unread: false },
    { image: "drop-media/listening.jpg", alt: "A listening room", title: "For the group chat", meta: "FROM SOL", className: "memory-face", dropIndex: 1, unread: true },
    { image: "drop-media/photo-4519.jpg", alt: "A family gathered together with a dog", title: "One still second", meta: "FROM ARI", className: "memory-small", dropIndex: 5, unread: true },
    { image: "drop-media/photo-4514.jpg", alt: "A friend relaxing with two dogs", title: "Seat taken", meta: "FROM DEV", className: "memory-wide", dropIndex: 4, unread: false },
  ],
};

const paths = {
  now: '<circle cx="12" cy="12" r="2.2"/><path d="M5.2 12a6.8 6.8 0 0 1 11.6-4.8M18.8 12a6.8 6.8 0 0 1-11.6 4.8"/><path d="m15.7 5.3 1.1 1.9-2.2.1M8.3 18.7l-1.1-1.9 2.2-.1"/>',
  people: '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10.5" r="2.5"/><path d="M3.5 20c.5-4 2.4-6 5.5-6s5 2 5.5 6M14.5 15c3.4-.7 5.4 1 6 4"/>',
  memories: '<path d="M5 3.5h12.5L20 6v14.5H4V3.5h1Z"/><path d="M7 3.5v6h9v-6M7 20.5v-7h10v7M14 5.5v2"/>',
  sparkle: '<path d="m12 2 1.4 5.1L18 9l-4.6 1.9L12 16l-1.4-5.1L6 9l4.6-1.9L12 2Z"/><path d="m18.5 15 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z"/>',
  arrow: '<path d="m5 12 14 0M14 7l5 5-5 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  camera: '<path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
  copy: '<rect x="8" y="8" width="10" height="10" rx="2"/><path d="M15 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
  share: '<circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/>',
  expand: '<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>',
};

const icon = (name, size = 22) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const bytes = size => size < 1e6 ? `${Math.max(1, Math.round(size / 1000))} KB` : `${(size / 1e6).toFixed(1)} MB`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

let theme = localStorage.getItem("drop-theme") === "premium" ? "premium" : "light";
let space = "now";
let activeMoment = 0;
let previewItem = 0;
let previewReactionOpen = false;
let previewCommentOpen = false;
let previewComment = "";
let previewReaction = "";
let railScrollLeft = 0;
let railRevealActive = false;
let activePersonId = "maya";
let composerOpen = false;
let viewerOpen = false;
let viewerItem = 0;
let viewerReaction = "";
let viewerComment = "";
let viewerComments = { 0: ["Maya · still laughing about this"], 1: ["Kez · the second track was the one"], 2: ["Rae · take the long way again"] };
let viewerPanel = "closed";
let viewerImageWide = false;
let viewerRotated = false;
let previewSwipeStart = null;
let viewerSwipeStart = null;
let previewHoldTimer = null;
let previewHoldTriggered = false;
let viewerPointers = new Map();
let viewerPinching = false;
let viewerPinchDistance = 0;
let viewerPinchScale = 1;
let viewerScale = 1;
let viewerBurst = "";
let readMemories = [];
let memoryFilter = "yours";
let circleOpen = false;
let circleName = "";
let inviteValue = "";
let pendingMembers = [];
let draftMembers = [];
let circleColor = "#32c7d9";
let circles = [
  { id: "family", name: "Family", color: "#ff6b8f", members: ["niall", "rae", "jules", "ari"] },
  { id: "inner-loop", name: "Inner Loop", color: "#9b79ff", members: ["maya", "kez", "dev"] },
  { id: "work-friends", name: "Work Friends", color: "#32c7d9", members: ["sol", "finn", "niall"] },
];
let activeCircle = "all";
let recipientCircleId = "inner-loop";
let recipientOpen = false;
let files = [];
let previews = [];
let note = "";
let shareReady = false;
let demoLink = "";
let toast = "";
let error = "";
let commentsVisible = true;
let allowKeep = false;
let showSplash = true;
let premiumOpen = false;
let premiumAccent = localStorage.getItem("drop-premium-accent") === "lime" ? "lime" : "chrome";
let premiumPlan = null;

function logo() {
  return theme === "premium" && premiumAccent === "chrome" ? "drop-logo-chrome.png" : "drop-logo-green.png";
}

function wordmark() {
  return theme === "premium" && premiumAccent === "chrome" ? "drop-wordmark-chrome.png" : "drop-wordmark-green.png";
}

const initials = name => name.split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase();
const membershipsFor = personId => circles.filter(circle => circle.members.includes(personId));
function personRing(personId) {
  const memberships = membershipsFor(personId);
  if (!memberships.length) return "var(--hair)";
  if (memberships.length === 1) return memberships[0].color;
  const step = 100 / memberships.length;
  return `conic-gradient(${memberships.map((circle, index) => `${circle.color} ${index * step}% ${(index + 1) * step}%`).join(",")})`;
}
const avatar = person => person.image ? `<img src="${person.image}" alt="">` : `<i>${initials(person.name)}</i>`;
const unreadMemoryCount = () => Object.entries(memorySets).reduce((count, [filter, memories]) => count + memories.filter((memory, index) => memory.unread && !readMemories.includes(`${filter}-${memory.title}-${index}`)).length, 0);

function header() {
  const activeCount = people.filter(person => person.activeDrop).length;
  return `<header class="topbar">
    <button class="wordmark" data-action="home" aria-label="Drop home"><img class="wordmark-logo" src="${logo()}" alt=""></button>
    <div class="center-status"><span class="trust-dot"></span><span>Active Drops</span><span class="status-count">${activeCount}</span></div>
    <div class="theme-switch premium-modes" aria-label="Choose app aesthetic"><button class="${theme === "light" ? "active" : ""}" data-action="theme" data-value="light" aria-label="Free lime aesthetic"><span class="theme-orb lime"></span>Free</button><button class="${theme === "premium" ? "active" : ""}" data-action="theme" data-value="premium" aria-label="Chrome aesthetic"><span class="theme-orb chrome"></span>Chrome</button></div>
  </header>`;
}

function peopleRail() {
  return `<aside class="people-rail ${space === "now" ? "on-now" : ""}" aria-label="Active Drops"><span class="rail-label">ACTIVE DROPS</span>
    ${people.map((person, index) => ({ person, index })).filter(({ person }) => person.activeDrop).map(({ person, index }) => `<button class="person-orb ${activeMoment === (person.dropIndex ?? index % moments.length) ? "active" : ""}" data-action="active-drop" data-value="${index}" aria-label="Preview ${person.name}’s active Drop, ${person.status}"><span class="avatar-ring" style="--person-color:${membershipsFor(person.id)[0]?.color || person.color};--person-ring:${personRing(person.id)}">${avatar(person)}</span><span class="person-name">${person.name}<small>${person.status}</small></span></button>`).join("")}
  </aside>`;
}

function nowView() {
  const moment = moments[activeMoment];
  const item = moment.items[previewItem] || moment.items[0];
  const person = people.find(item => item.name === moment.person) || people[0];
  return `<div class="now-space">
    <div class="moment-deck"><div class="deck-ghost ghost-one"></div><div class="deck-ghost ghost-two"></div>
      <article class="moment-card tint-${moment.tint} ${previewReaction ? "preview-reaction-glow" : ""}"><div class="moment-open"><img src="${item.image}" alt="${esc(item.alt)}" draggable="false"></div><button class="glass-caption" data-action="open-preview-comment" aria-label="Reply to ${esc(moment.person)} about ${esc(moment.caption)}"><div class="moment-who"><span class="moment-person-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span><div><strong>${moment.person}</strong><span>${moment.group}</span></div></div><p>${moment.caption}</p><span class="moment-time">${moment.time}</span></button><span class="moment-count">${moment.items.length} moments</span><button class="deck-zone previous" data-action="preview-item" data-value="prev" aria-label="Previous photo">‹</button><button class="deck-zone next" data-action="preview-item" data-value="next" aria-label="Next photo">›</button>${previewReactionOpen ? `<div class="preview-reaction-pane" role="dialog" aria-label="React privately to ${esc(moment.person)}"><span>React to ${esc(moment.person)}</span><div>${reactionEmojis.map(emoji => `<button data-action="preview-react" data-value="${emoji}" aria-label="React ${emoji}">${emoji}</button>`).join("")}</div><small>Hold the photo anytime</small></div>` : ""}${previewCommentOpen ? `<div class="preview-comment-pane" role="dialog" aria-label="Reply privately to ${esc(moment.person)}"><button class="preview-comment-close" data-action="close-preview-comment" aria-label="Close reply">×</button><span>Reply to “${esc(moment.caption)}”</span><textarea id="preview-comment" maxlength="140" placeholder="Write to ${esc(moment.person)}…" rows="2">${esc(previewComment)}</textarea><button class="preview-comment-send" data-action="send-preview-comment" ${previewComment.trim() ? "" : "disabled"}>Send privately</button></div>` : ""}</article>
    </div>
  </div>`;
}

function peopleView() {
  const selectedCircle = circles.find(circle => circle.id === activeCircle);
  const visiblePeople = activeCircle === "all" ? people : people.filter(person => selectedCircle?.members.includes(person.id));
  const person = people.find(item => item.id === activePersonId) || visiblePeople[0] || people[0];
  return `<div class="people-space"><div class="section-intro compact"><h1>Your circles,<br><em>your people.</em></h1><p>Color-code the people you share with, then choose exactly where each Drop goes.</p><div class="circle-list" aria-label="Your circles"><button class="${activeCircle === "all" ? "active" : ""}" data-action="circle" data-value="all"><span><i class="circle-dot all"></i>All people</span><small>${people.length}</small></button>${circles.map(circle => `<button class="${activeCircle === circle.id ? "active" : ""}" style="--circle-color:${circle.color}" data-action="circle" data-value="${circle.id}"><span><i class="circle-dot"></i>${esc(circle.name)}</span><small>${circle.members.length}</small></button>`).join("")}<button class="new-circle" data-action="open-circle"><span>＋ New circle</span><small>name it yourself</small></button></div></div>
    <div class="people-directory" style="--directory-color:${selectedCircle?.color || "var(--lime)"}"><header class="directory-guide"><div><span class="micro">${activeCircle === "all" ? "ALL PEOPLE" : esc(selectedCircle.name.toUpperCase())}</span><h2>${activeCircle === "all" ? "Everyone, in their circles." : `Inside ${esc(selectedCircle.name)}.`}</h2></div><p>Pick a circle to filter. Tap a person to see their contact and every circle they’re in.</p></header>
      <div class="people-cloud" aria-label="${activeCircle === "all" ? "All people" : `${esc(selectedCircle.name)} members`}">${visiblePeople.map(item => { const memberships = membershipsFor(item.id); return `<button class="people-node ${activePersonId === item.id ? "active" : ""}" style="--person-ring:${personRing(item.id)};--person-glow:${memberships[0]?.color || item.color}" data-action="person" data-value="${item.id}"><span class="people-avatar">${avatar(item)}</span><strong>${esc(item.name)}</strong><span class="membership-dots" aria-label="${esc(memberships.map(circle => circle.name).join(", ") || "No circle")}">${memberships.map(circle => `<i style="background:${circle.color}"></i>`).join("")}</span></button>`; }).join("")}</div>
      <article class="person-profile"><span class="profile-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span><div class="profile-copy"><span>${person.hasAccount ? "DROP CONTACT" : "INVITED CONTACT"}</span><h3>${esc(person.name)}</h3><p>${esc(person.contact)}</p></div><div class="profile-circles">${membershipsFor(person.id).map(circle => `<span style="--circle-color:${circle.color}"><i></i>${esc(circle.name)}</span>`).join("")}</div></article>
    </div></div>`;
}

function memoriesView() {
  return `<div class="memories-space"><div class="section-intro compact"><span class="micro">MEMORIES</span><h1>The good bits,<br><em>kept in place.</em></h1><p>Move between the moments you posted and the ones friends shared with you.</p><div class="memory-tabs" aria-label="Memory type"><button class="${memoryFilter === "yours" ? "active" : ""}" data-action="memory-filter" data-value="yours">Your posts</button><button class="${memoryFilter === "shared" ? "active" : ""}" data-action="memory-filter" data-value="shared">Shared with you</button></div></div>
    <div class="memory-ribbon ${memoryFilter === "shared" ? "living" : ""}">${memorySets[memoryFilter].map((memory, index) => { const memoryKey = `${memoryFilter}-${memory.title}-${index}`; const unread = memory.unread && !readMemories.includes(memoryKey); const dropItems = moments[memory.dropIndex]?.items || [{ image: memory.image, alt: memory.alt }]; return `<button class="memory ${unread ? "has-unread" : ""}" data-action="open-memory" data-value="${memory.dropIndex}" data-memory-key="${esc(memoryKey)}" aria-label="Open ${esc(memory.title)}${unread ? ", new private comment" : ""}"><span class="memory-stack">${dropItems.map((item, itemIndex) => `<img src="${item.image}" alt="${itemIndex === 0 ? esc(memory.alt) : ""}" style="--cycle-delay:${-((itemIndex * 3.8) + (index * 1.7))}s">`).join("")}</span>${unread ? '<span class="memory-unread"><i></i>New comment</span>' : ""}</button>`; }).join("")}</div>
  </div>`;
}

function dock() {
  const item = (name, label) => `<button class="${space === name ? "active" : ""}" data-action="space" data-value="${name}"><span class="dock-icon">${icon(name)}</span><span>${label}</span>${name === "memories" && unreadMemoryCount() ? `<strong class="dock-alert" aria-label="${unreadMemoryCount()} unread memory comments">${unreadMemoryCount()} new</strong>` : ""}</button>`;
  return `<nav class="liquid-dock" aria-label="Drop spaces">${item("now", "Now")}${item("people", "Circles")}<button class="drop-trigger" data-action="open-composer" aria-label="Create a Drop"><span class="drop-object"><img src="${wordmark()}" alt=""></span></button>${item("memories", "Memory")}<button class="${premiumPlan ? "premium-active" : ""}" data-action="open-premium"><span class="dock-icon">${icon("sparkle")}</span><span>Premium</span></button></nav>`;
}

function mediaPicker() {
  if (!files.length) return `<div class="dropzone" id="dropzone"><span class="camera-object">${icon("camera", 30)}</span><h3>Put something here</h3><p>Tap for camera roll · or drop files anywhere</p><span class="format-note">1–10 pieces of content · videos up to 30 sec</span></div>`;
  return `<div class="media-grid ${files.length === 1 ? "single" : ""}">${files.map((file, index) => `<figure>${file.type.startsWith("video/") ? `<video src="${previews[index]}" controls></video>` : `<img src="${previews[index]}" alt="Selected upload ${index + 1}">`}<figcaption>${bytes(file.size)}</figcaption></figure>`).join("")}${files.length < 10 ? '<button class="add-more" data-action="choose" aria-label="Add more photos or videos">+</button>' : ""}</div>`;
}

function composer() {
  if (!composerOpen) return "";
  const recipient = circles.find(circle => circle.id === recipientCircleId) || circles[0];
  return `<div class="composer-layer" role="dialog" aria-modal="true" aria-label="Create a Drop"><button class="composer-scrim" data-action="close-composer" aria-label="Close composer"></button><section class="composer-sheet"><header class="composer-head"><div><span class="micro">PRIVATE BY DEFAULT</span><h2>Leave a Drop</h2></div><button class="close-sheet" data-action="close-composer" aria-label="Close">${icon("close")}</button></header>
    <div class="composer-body"><div class="media-compose">${mediaPicker()}<input id="file-input" class="sr-only" type="file" accept="image/*,video/*" multiple></div><div class="drop-settings"><div class="recipient-row"><span class="setting-label">TO</span><div class="recipient-picker"><button class="recipient-pill" data-action="toggle-recipient" aria-haspopup="listbox" aria-expanded="${recipientOpen}"><i class="recipient-color" style="background:${recipient.color}"></i><span class="avatar-stack">${recipient.members.slice(0, 3).map(memberId => `<i>${initials(people.find(person => person.id === memberId)?.name || "?")}</i>`).join("")}</span><strong>${esc(recipient.name)}</strong><small>${recipient.members.length}</small><span class="recipient-chevron">⌄</span></button>${recipientOpen ? `<div class="recipient-menu" role="listbox" aria-label="Choose a circle">${circles.map(circle => `<button role="option" aria-selected="${circle.id === recipient.id}" class="${circle.id === recipient.id ? "active" : ""}" data-action="choose-recipient" data-value="${circle.id}"><i style="background:${circle.color}"></i><span><strong>${esc(circle.name)}</strong><small>${circle.members.length} people</small></span><b>${circle.id === recipient.id ? "✓" : ""}</b></button>`).join("")}</div>` : ""}</div></div><label class="note-field"><span>SAY SOMETHING <small>OPTIONAL</small></span><textarea id="note" maxlength="180" placeholder="the context, the gossip, the bit…" rows="3">${esc(note)}</textarea><i id="note-count">${note.length}/180</i></label><div class="trust-panel"><div><span class="trust-icon">◎</span><p><strong>Anyone with the link</strong><small>can open this Drop</small></p></div><div><span class="trust-icon">◴</span><p><strong>30 days</strong><small>then it disappears</small></p></div><div><span class="trust-icon">↓</span><p><strong>Original quality</strong><small>no public profile attached</small></p></div></div><div class="boundary-controls" aria-label="Drop permissions"><button class="${commentsVisible ? "active" : ""}" data-action="toggle-comments"><span>Comments visible</span><small>${commentsVisible ? "Friends can reply privately" : "Only you can see replies"}</small><i></i></button><button class="${allowKeep ? "active" : ""}" data-action="toggle-keep"><span>Allow recipients to keep it</span><small>Keeping always needs permission</small><i></i></button></div>${error ? `<p class="error" role="alert">${esc(error)}</p>` : ""}
      ${shareReady ? `<div class="share-result"><div class="success-orb">✓</div><div><strong>Your Drop is ready</strong><span>Ready to share from this device</span></div><div class="share-actions"><button data-action="copy">${icon("copy")}Copy link</button><button data-action="share">${icon("share")}Share</button><button data-action="close-composer">Done</button></div></div>` : `<button class="send-drop" data-action="send"><span>Drop it</span>${icon("arrow")}</button>`}
    </div></div></section></div>`;
}

function premiumPlans() {
  if (!premiumOpen) return "";
  return `<div class="premium-layer" role="dialog" aria-modal="true" aria-label="Drop Premium plans"><button class="composer-scrim" data-action="close-premium" aria-label="Close Premium plans"></button><section class="premium-sheet"><header><div><span class="micro">KEEP MORE OF WHAT MATTERS</span><h2>Drop Premium</h2><p>More time for your posts, more room for what friends share.</p></div><button class="close-sheet" data-action="close-premium" aria-label="Close">${icon("close")}</button></header><div class="premium-plans"><article class="${premiumPlan === "keep" ? "selected" : ""}"><div class="plan-price"><strong>$2</strong><span>/ month</span></div><h3>Keep your Drops</h3><p>Store your own posts for more than 30 days.</p><ul><li>Your posts stay in Memory</li><li>Original-quality keeps</li></ul><button data-action="preview-premium" data-value="keep">${premiumPlan === "keep" ? "Turn off preview" : "Preview $2 plan"}</button></article><article class="unlimited ${premiumPlan === "unlimited" ? "selected" : ""}"><span class="plan-badge">BEST FOR MEMORY KEEPERS</span><div class="plan-price"><strong>$4</strong><span>/ month</span></div><h3>Drop Unlimited</h3><p>Unlimited storage for everything shared with you.</p><ul><li>Unlimited Shared with you</li><li>Drop app widget for live Drops</li><li>Everything in the $2 plan</li></ul><button data-action="preview-premium" data-value="unlimited">${premiumPlan === "unlimited" ? "Turn off preview" : "Preview $4 plan"}</button></article></div><p class="premium-fineprint">Plan preview only. No payment is taken.</p></section></div>`;
}

function momentViewer() {
  if (!viewerOpen) return "";
  const moment = moments[activeMoment];
  const item = moment.items[viewerItem];
  const person = people.find(entry => entry.name === moment.person) || people[0];
  return `<div class="moment-viewer panel-${viewerPanel} ${viewerImageWide ? "image-wide" : ""} ${viewerRotated ? "is-landscape" : ""} ${viewerBurst ? "reaction-glow" : ""}" role="dialog" aria-modal="true" aria-label="${esc(moment.person)}’s Drop">
    <button class="viewer-close" data-action="close-viewer" aria-label="Close full-screen Drop">${icon("close")}</button>
    ${viewerImageWide ? `<button class="viewer-rotate" data-action="toggle-viewer-rotate" aria-label="${viewerRotated ? "Return to portrait view" : "Expand photo sideways"}"><span>${viewerRotated ? "↺" : "↻"}</span><small>${viewerRotated ? "Portrait" : "Turn"}</small></button>` : ""}
    <section class="viewer-stage"><figure><img id="viewer-image" src="${item.image}" alt="${esc(item.alt)}" draggable="false"><figcaption role="button" tabindex="0" aria-label="Open comments for ${esc(moment.caption)}" aria-expanded="${viewerPanel === "conversation"}"><div><span class="viewer-person-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span><p><strong>${esc(moment.person)}</strong><small>${esc(moment.group)}</small></p></div><blockquote>“${esc(moment.caption)}”</blockquote><span>${esc(moment.time)}</span></figcaption></figure><div class="viewer-progress"><strong>${viewerItem + 1} of ${moment.items.length}</strong><span>${moment.items.map((entry, index) => `<button class="${viewerItem === index ? "active" : ""}" data-action="viewer-item" data-value="${index}" aria-label="Open moment ${index + 1}"></button>`).join("")}</span></div><div class="viewer-gesture-guide" aria-label="Viewer gestures"><button data-action="open-reactions">↓ React</button><i>Swipe</i><button data-action="next-drop">↑ Next Drop</button></div></section>
    <button class="viewer-step viewer-prev" data-action="viewer-moment" data-value="prev" aria-label="Previous moment">‹</button><button class="viewer-step viewer-next" data-action="viewer-moment" data-value="next" aria-label="Next moment">›</button>
    <aside class="viewer-conversation" aria-label="Private reactions and comments"><button class="viewer-sheet-handle" data-action="close-viewer-panel" aria-label="Close reactions and conversation"><span></span></button><div class="viewer-reaction-pane"><span class="viewer-private">PRIVATE TO ${esc(moment.person.toUpperCase())}</span><div class="viewer-reactions">${reactionEmojis.map(emoji => `<button class="${viewerReaction === emoji ? "active" : ""}" data-action="viewer-react" data-value="${emoji}" aria-label="React ${emoji}">${emoji}</button>`).join("")}</div></div><div class="viewer-thread-pane"><span class="viewer-thread-title">Conversation with ${esc(moment.person)}</span><div class="viewer-comments">${(viewerComments[activeMoment] || []).slice(-3).map(comment => `<p><i></i>${esc(comment)}</p>`).join("")}</div><label class="viewer-comment-input"><span>Reply privately</span><textarea id="viewer-comment" maxlength="140" placeholder="Write to ${esc(moment.person)}…" rows="2">${esc(viewerComment)}</textarea><button data-action="send-viewer-comment" ${viewerComment.trim() ? "" : "disabled"}>Send</button></label><div class="viewer-permissions"><button data-action="keep-viewer">${moment.keepAllowed ? "Keep with permission" : "Keeping not allowed"}</button>${viewerItem === moment.items.length - 1 ? `<button class="subscribe-action" data-action="subscribe">Ask for the next Drop</button>` : ""}</div></div></aside>${viewerBurst ? `<div class="viewer-reaction-burst" aria-live="polite">${viewerBurst}</div>` : ""}
  </div>`;
}

function circleSetup() {
  if (!circleOpen) return "";
  return `<div class="circle-layer" role="dialog" aria-modal="true" aria-label="Create or manage a circle">
    <button class="composer-scrim" data-action="close-circle" aria-label="Close circle setup"></button>
    <section class="circle-sheet">
      <header><div><span class="micro">YOU CHOOSE EVERYONE HERE</span><h2>Create a circle</h2></div><button class="close-sheet" data-action="close-circle" aria-label="Close">${icon("close")}</button></header>
      <label><span>CIRCLE NAME</span><input id="circle-name" value="${esc(circleName)}" placeholder="Weekend people"></label>
      <fieldset class="color-picker"><legend>CIRCLE COLOR</legend><div class="color-palette">${circlePalette.map(color => `<button type="button" class="${circleColor === color ? "active" : ""}" style="background:${color}" data-action="circle-color" data-value="${color}" aria-label="Use ${color}"></button>`).join("")}<label class="custom-color" style="background:${circleColor}"><span>Custom color</span><input id="custom-color" type="color" value="${circleColor}"></label></div></fieldset>
      <fieldset class="existing-people"><legend>PEOPLE YOU ALREADY SHARE WITH</legend><div>${people.map(person => `<button type="button" class="${draftMembers.includes(person.id) ? "active" : ""}" data-action="toggle-circle-member" data-value="${person.id}"><span>${avatar(person)}</span>${esc(person.name)}<b>${draftMembers.includes(person.id) ? "✓" : "+"}</b></button>`).join("")}</div></fieldset>
      <label><span>ADD BY EMAIL OR PHONE</span><div class="contact-input"><input id="invite-value" value="${esc(inviteValue)}" placeholder="friend@email.com or +353…"><button data-action="add-member">Add</button></div></label>
      ${pendingMembers.length ? `<div class="pending-members">${pendingMembers.map((member, index) => `<span>${esc(member)}<button data-action="remove-member" data-value="${index}" aria-label="Remove ${esc(member)}">×</button></span>`).join("")}</div>` : ""}
      <p class="circle-privacy">Drop only uses these details to find or invite the person you chose. Nothing is added automatically.</p>
      <button class="send-drop" data-action="create-circle" ${circleName.trim() && (draftMembers.length || pendingMembers.length) ? "" : "disabled"}><span>Create circle</span>${icon("arrow")}</button>
    </section>
  </div>`;
}

function render() {
  const view = space === "people" ? peopleView() : space === "memories" ? memoriesView() : nowView();
  app.innerHTML = `<main class="drop-app space-${space}" data-theme="${theme}" data-premium-accent="${premiumAccent}"><div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>${showSplash ? `<div class="launch-splash" aria-label="Opening Drop"><img class="launch-wordmark" src="${wordmark()}" alt=""><p>Drop In, Catch Up.</p><small>Recent moments. Real friends.</small></div>` : ""}${header()}${peopleRail()}<section class="content-stage" aria-live="polite">${view}</section>${dock()}${composer()}${premiumPlans()}${momentViewer()}${circleSetup()}${toast ? `<div class="toast" role="status">${toast}<span>✦</span></div>` : ""}</main>`;
  wireFiles();
}

function flash(message) {
  toast = message;
  render();
  window.setTimeout(() => { toast = ""; render(); }, 1500);
}

function setTheme(next) {
  theme = next;
  localStorage.setItem("drop-theme", next);
  if (next === "premium") {
    premiumAccent = "chrome";
    localStorage.setItem("drop-premium-accent", "chrome");
  }
  flash(next === "premium" ? "Chrome aesthetic on" : "Free aesthetic on");
}

function previewPremium(plan) {
  if (premiumPlan === plan) {
    premiumPlan = null;
    premiumOpen = false;
    flash("Premium preview off");
    return;
  }
  premiumPlan = plan;
  premiumOpen = false;
  flash(plan === "keep" ? "$2 Keep plan previewed" : "$4 Unlimited plan previewed");
}

function resetViewerZoom() {
  viewerScale = 1;
  viewerPinchScale = 1;
  const image = document.querySelector("#viewer-image");
  if (image) image.style.transform = "scale(1)";
}

function showNextActiveDrop() {
  const active = people.filter(person => person.activeDrop && Number.isInteger(person.dropIndex));
  const currentIndex = active.findIndex(person => person.dropIndex === activeMoment);
  const next = active[(currentIndex + 1 + active.length) % active.length];
  if (!next) return;
  activeMoment = next.dropIndex;
  previewItem = 0;
  viewerItem = 0;
  viewerPanel = "closed";
  viewerImageWide = false;
  viewerRotated = false;
  resetViewerZoom();
  navigator.vibrate?.(8);
  render();
}

function openDrop(index, memoryKey, startItem = 0) {
  activeMoment = index;
  viewerItem = startItem;
  viewerReaction = "";
  viewerComment = "";
  viewerPanel = "closed";
  viewerImageWide = false;
  viewerRotated = false;
  previewReactionOpen = false;
  previewCommentOpen = false;
  resetViewerZoom();
  viewerOpen = true;
  if (memoryKey && !readMemories.includes(memoryKey)) readMemories = [...readMemories, memoryKey];
  navigator.vibrate?.(8);
  render();
}

function reactFromPreview(value) {
  previewReaction = value;
  previewReactionOpen = false;
  navigator.vibrate?.(12);
  flash(`${value} sent privately`);
  window.setTimeout(() => { previewReaction = ""; render(); }, 1400);
}

function sendPreviewComment() {
  const comment = previewComment.trim();
  if (!comment) return;
  viewerComments = { ...viewerComments, [activeMoment]: [...(viewerComments[activeMoment] || []), `You · ${comment}`] };
  previewComment = "";
  previewCommentOpen = false;
  navigator.vibrate?.([10, 30, 10]);
  flash("Comment sent privately");
}

function reactInViewer(value) {
  viewerReaction = value;
  viewerPanel = "closed";
  viewerBurst = value;
  navigator.vibrate?.(12);
  render();
  window.setTimeout(() => { viewerBurst = ""; render(); }, 1400);
}

function sendViewerComment() {
  const comment = viewerComment.trim();
  if (!comment) return;
  viewerComments = { ...viewerComments, [activeMoment]: [...(viewerComments[activeMoment] || []), `You · ${comment}`] };
  viewerComment = "";
  navigator.vibrate?.([10, 30, 10]);
  flash("Comment sent privately");
}

function addCircleMember() {
  const value = inviteValue.trim();
  if (!value || pendingMembers.includes(value)) return;
  pendingMembers = [...pendingMembers, value];
  inviteValue = "";
  render();
}

function createCircle() {
  const name = circleName.trim();
  if (!name) return;
  const invitedPeople = pendingMembers.map((contact, index) => {
    const emailName = contact.includes("@") ? contact.split("@")[0].replace(/[._-]+/g, " ") : "";
    const nameFromContact = emailName ? emailName.replace(/\b\w/g, letter => letter.toUpperCase()) : `Invite ${contact.replace(/\D/g, "").slice(-4) || index + 1}`;
    return { id: `invite-${Date.now()}-${index}`, name: nameFromContact, color: circleColor, image: null, status: "invite pending", activeDrop: false, dropIndex: null, contact, hasAccount: false };
  });
  const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "circle"}-${Date.now()}`;
  const memberIds = [...new Set([...draftMembers, ...invitedPeople.map(person => person.id)])];
  people = [...people, ...invitedPeople];
  circles = [...circles, { id, name, color: circleColor, members: memberIds }];
  activeCircle = id;
  circleName = "";
  inviteValue = "";
  pendingMembers = [];
  draftMembers = [];
  circleColor = "#32c7d9";
  circleOpen = false;
  space = "people";
  flash(`${name} created`);
}

function readVideoDuration(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const previewUrl = URL.createObjectURL(file);
    video.preload = "metadata";
    video.onloadedmetadata = () => { URL.revokeObjectURL(previewUrl); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(previewUrl); reject(new Error("We couldn’t read one of those videos.")); };
    video.src = previewUrl;
  });
}

async function accept(incoming) {
  const accepted = [...files, ...incoming];
  if (!incoming.length || accepted.length > 10 || accepted.some(file => !file.type.startsWith("image/") && !file.type.startsWith("video/"))) {
    error = "Add 1–10 photos or videos.";
    return render();
  }
  try {
    const durations = await Promise.all(accepted.filter(file => file.type.startsWith("video/")).map(readVideoDuration));
    if (durations.some(duration => duration > 30.05)) { error = "Each video must be 30 seconds or shorter."; return render(); }
  } catch (reason) {
    error = reason instanceof Error ? reason.message : "We couldn’t read one of those videos.";
    return render();
  }
  previews.forEach(URL.revokeObjectURL);
  files = accepted;
  previews = files.map(file => URL.createObjectURL(file));
  error = "";
  shareReady = false;
  render();
}

function wireFiles() {
  const input = document.querySelector("#file-input");
  if (input) {
    input.onchange = event => { void accept([...event.target.files]); };
    const dropzone = document.querySelector("#dropzone");
    if (dropzone) {
      dropzone.onclick = () => input.click();
      dropzone.ondragover = event => { event.preventDefault(); dropzone.classList.add("active"); };
      dropzone.ondragleave = () => dropzone.classList.remove("active");
      dropzone.ondrop = event => { event.preventDefault(); void accept([...event.dataTransfer.files]); };
    }
    const noteField = document.querySelector("#note");
    if (noteField) noteField.oninput = event => {
      note = event.target.value;
      document.querySelector("#note-count").textContent = `${note.length}/180`;
    };
  }
  const circleNameField = document.querySelector("#circle-name");
  if (circleNameField) circleNameField.oninput = event => {
    circleName = event.target.value;
    const createButton = document.querySelector('[data-action="create-circle"]');
    if (createButton) createButton.disabled = !circleName.trim() || (!draftMembers.length && !pendingMembers.length);
  };
  const customColorField = document.querySelector("#custom-color");
  if (customColorField) customColorField.oninput = event => { circleColor = event.target.value; render(); };
  const inviteField = document.querySelector("#invite-value");
  if (inviteField) {
    inviteField.oninput = event => { inviteValue = event.target.value; };
    inviteField.onkeydown = event => {
      if (event.key === "Enter") { event.preventDefault(); addCircleMember(); }
    };
  }
  const viewerCommentField = document.querySelector("#viewer-comment");
  if (viewerCommentField) viewerCommentField.oninput = event => {
    viewerComment = event.target.value.slice(0, 140);
    const sendButton = document.querySelector('[data-action="send-viewer-comment"]');
    if (sendButton) sendButton.disabled = !viewerComment.trim();
  };
  const previewCommentField = document.querySelector("#preview-comment");
  if (previewCommentField) previewCommentField.oninput = event => {
    previewComment = event.target.value.slice(0, 140);
    const sendButton = document.querySelector('[data-action="send-preview-comment"]');
    if (sendButton) sendButton.disabled = !previewComment.trim();
  };
  const viewerImage = document.querySelector("#viewer-image");
  if (viewerImage) {
    viewerImage.style.transform = `scale(${viewerScale})`;
    const updateViewerShape = () => {
      const wide = viewerImage.naturalWidth > viewerImage.naturalHeight;
      if (wide !== viewerImageWide) { viewerImageWide = wide; viewerRotated = false; render(); }
    };
    viewerImage.onload = updateViewerShape;
    if (viewerImage.complete) updateViewerShape();
  }
  const viewerCaption = document.querySelector(".viewer-stage figcaption");
  if (viewerCaption) {
    const openCaption = () => { viewerPanel = "conversation"; render(); };
    viewerCaption.onclick = event => { event.stopPropagation(); openCaption(); };
    viewerCaption.onpointerdown = event => event.stopPropagation();
    viewerCaption.onpointermove = event => event.stopPropagation();
    viewerCaption.onpointerup = event => event.stopPropagation();
    viewerCaption.onpointercancel = event => event.stopPropagation();
    viewerCaption.onkeydown = event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openCaption(); } };
  }
  const peopleRail = document.querySelector(".people-rail");
  if (peopleRail) {
    peopleRail.scrollLeft = railScrollLeft;
    if (railRevealActive) {
      const activeDrop = peopleRail.querySelector(".person-orb.active");
      if (activeDrop) peopleRail.scrollLeft = Math.max(0, activeDrop.offsetLeft + (activeDrop.offsetWidth / 2) - (peopleRail.clientWidth / 2));
      railScrollLeft = peopleRail.scrollLeft;
      railRevealActive = false;
    }
    peopleRail.onscroll = () => { railScrollLeft = peopleRail.scrollLeft; };
  }
  const viewerStage = document.querySelector(".viewer-stage");
  if (viewerStage) {
    viewerStage.onpointerdown = event => {
      viewerPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      viewerStage.setPointerCapture(event.pointerId);
      if (viewerPointers.size === 1) viewerSwipeStart = { x: event.clientX, y: event.clientY };
      if (viewerPointers.size === 2) {
        const [first, second] = [...viewerPointers.values()];
        viewerPinching = true;
        viewerPinchDistance = Math.hypot(second.x - first.x, second.y - first.y);
        viewerPinchScale = viewerScale;
        viewerSwipeStart = null;
      }
    };
    viewerStage.onpointermove = event => {
      if (!viewerPointers.has(event.pointerId)) return;
      viewerPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (viewerPointers.size < 2) return;
      event.preventDefault();
      const [first, second] = [...viewerPointers.values()];
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      viewerScale = Math.min(3, Math.max(1, viewerPinchScale * (distance / Math.max(1, viewerPinchDistance))));
      const image = document.querySelector("#viewer-image");
      if (image) image.style.transform = `scale(${viewerScale})`;
    };
    viewerStage.onpointerup = event => {
      const wasPinching = viewerPinching;
      viewerPointers.delete(event.pointerId);
      if (wasPinching) {
        if (viewerPointers.size === 0) viewerPinching = false;
        viewerSwipeStart = null;
        return;
      }
      if (viewerSwipeStart === null) return;
      const distanceX = event.clientX - viewerSwipeStart.x;
      const distanceY = event.clientY - viewerSwipeStart.y;
      viewerSwipeStart = null;
      if (Math.abs(distanceX) > 48 && Math.abs(distanceX) > Math.abs(distanceY)) {
        const count = moments[activeMoment].items.length;
        viewerItem = distanceX < 0 ? (viewerItem + 1) % count : (viewerItem + count - 1) % count;
        viewerImageWide = false;
        viewerRotated = false;
        resetViewerZoom();
        navigator.vibrate?.(8);
        render();
        return;
      }
      if (distanceY < -48) return showNextActiveDrop();
      if (distanceY > 48) viewerPanel = "reactions";
      if (Math.abs(distanceY) > 48) { navigator.vibrate?.(8); render(); }
    };
    viewerStage.onpointercancel = event => { viewerPointers.delete(event.pointerId); viewerSwipeStart = null; if (!viewerPointers.size) viewerPinching = false; };
  }
  const previewStage = document.querySelector(".moment-open");
  if (previewStage) {
    previewStage.onpointerdown = event => {
      previewSwipeStart = { x: event.clientX, y: event.clientY };
      previewHoldTriggered = false;
      previewStage.setPointerCapture(event.pointerId);
      clearTimeout(previewHoldTimer);
      previewHoldTimer = window.setTimeout(() => {
        previewHoldTriggered = true;
        previewReactionOpen = true;
        previewCommentOpen = false;
        navigator.vibrate?.(12);
        render();
      }, 520);
    };
    previewStage.onpointermove = event => {
      if (!previewSwipeStart) return;
      if (Math.hypot(event.clientX - previewSwipeStart.x, event.clientY - previewSwipeStart.y) > 10) clearTimeout(previewHoldTimer);
    };
    previewStage.onpointerup = event => {
      clearTimeout(previewHoldTimer);
      if (previewHoldTriggered) { previewSwipeStart = null; return; }
      if (previewSwipeStart === null) return;
      const distanceX = event.clientX - previewSwipeStart.x;
      const distanceY = event.clientY - previewSwipeStart.y;
      previewSwipeStart = null;
      if (Math.abs(distanceX) > 42 && Math.abs(distanceX) > Math.abs(distanceY)) {
        const count = moments[activeMoment].items.length;
        previewItem = distanceX < 0 ? (previewItem + 1) % count : (previewItem + count - 1) % count;
        navigator.vibrate?.(6);
        render();
        return;
      }
      if (Math.abs(distanceX) < 12 && Math.abs(distanceY) < 12) openDrop(activeMoment, undefined, previewItem);
    };
    previewStage.onpointercancel = () => { clearTimeout(previewHoldTimer); previewSwipeStart = null; previewHoldTriggered = false; };
  }
}

app.addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const value = button.dataset.value;
  if (action === "home") { space = "now"; render(); }
  if (action === "space") { space = value; render(); }
  if (action === "theme") setTheme(value);
  if (action === "open-premium") { premiumOpen = true; render(); }
  if (action === "close-premium") { premiumOpen = false; render(); }
  if (action === "preview-premium") previewPremium(value);
  if (action === "person") { activePersonId = value; space = "people"; render(); }
  if (action === "active-drop") { const rail = document.querySelector(".people-rail"); if (rail) railScrollLeft = rail.scrollLeft; const person = people[Number(value)]; activeMoment = person.dropIndex ?? Number(value) % moments.length; previewItem = 0; previewReactionOpen = false; previewCommentOpen = false; railRevealActive = true; space = "now"; viewerOpen = false; navigator.vibrate?.(8); render(); }
  if (action === "circle") { activeCircle = value; const circle = circles.find(item => item.id === value); activePersonId = value === "all" ? people[0].id : (people.find(person => circle?.members.includes(person.id))?.id || activePersonId); render(); }
  if (action === "open-circle") { circleOpen = true; render(); }
  if (action === "close-circle") { circleOpen = false; render(); }
  if (action === "add-member") addCircleMember();
  if (action === "circle-color") { circleColor = value; render(); }
  if (action === "toggle-circle-member") { draftMembers = draftMembers.includes(value) ? draftMembers.filter(id => id !== value) : [...draftMembers, value]; render(); }
  if (action === "remove-member") { pendingMembers = pendingMembers.filter((_, index) => index !== Number(value)); render(); }
  if (action === "create-circle") createCircle();
  if (action === "memory-filter") { memoryFilter = value; render(); }
  if (action === "open-memory") openDrop(Number(value), button.dataset.memoryKey);
  if (action === "open-viewer") openDrop(activeMoment, undefined, previewItem);
  if (action === "close-viewer") { viewerOpen = false; viewerPanel = "closed"; viewerRotated = false; render(); }
  if (action === "viewer-item") { viewerItem = Number(value); viewerImageWide = false; viewerRotated = false; resetViewerZoom(); render(); }
  if (action === "viewer-moment") { const count = moments[activeMoment].items.length; viewerItem = value === "next" ? (viewerItem + 1) % count : (viewerItem + count - 1) % count; viewerImageWide = false; viewerRotated = false; resetViewerZoom(); render(); }
  if (action === "toggle-viewer-rotate") { viewerRotated = !viewerRotated; render(); }
  if (action === "open-reactions") { viewerPanel = "reactions"; render(); }
  if (action === "open-conversation") { viewerPanel = "conversation"; render(); }
  if (action === "next-drop") showNextActiveDrop();
  if (action === "close-viewer-panel") { viewerPanel = "closed"; render(); }
  if (action === "viewer-react") reactInViewer(value);
  if (action === "send-viewer-comment") sendViewerComment();
  if (action === "keep-viewer") flash(moments[activeMoment].keepAllowed ? "Saved to Shared with you" : `${moments[activeMoment].person} hasn’t allowed keeping`);
  if (action === "subscribe") { navigator.vibrate?.(12); flash(`Request sent to ${moments[activeMoment].person}`); }
  if (action === "keep") flash("Memory saved for later");
  if (action === "open-preview-comment") { previewReactionOpen = false; previewCommentOpen = true; render(); }
  if (action === "close-preview-comment") { previewCommentOpen = false; render(); }
  if (action === "preview-react") reactFromPreview(value);
  if (action === "send-preview-comment") sendPreviewComment();
  if (action === "preview-item") { const count = moments[activeMoment].items.length; previewItem = value === "next" ? (previewItem + 1) % count : (previewItem + count - 1) % count; navigator.vibrate?.(6); render(); }
  if (action === "open-composer") { composerOpen = true; recipientOpen = false; error = ""; render(); }
  if (action === "close-composer") { composerOpen = false; recipientOpen = false; render(); }
  if (action === "toggle-recipient") { recipientOpen = !recipientOpen; render(); }
  if (action === "choose-recipient") { recipientCircleId = value; recipientOpen = false; render(); }
  if (action === "toggle-comments") { commentsVisible = !commentsVisible; render(); }
  if (action === "toggle-keep") { allowKeep = !allowKeep; render(); }
  if (action === "choose") document.querySelector("#file-input")?.click();
  if (action === "send") {
    if (!files.length) { error = "Add something worth sharing first."; return render(); }
    shareReady = true;
    demoLink = `${location.origin}${location.pathname}#drop`;
    history.replaceState({}, "", "#drop");
    render();
  }
  if (action === "copy") {
    await navigator.clipboard.writeText(demoLink);
    flash("Drop link copied");
  }
  if (action === "share") {
    if (navigator.share) await navigator.share({ title: "A Drop", text: note || "See this Drop", url: demoLink }).catch(() => {});
    else { await navigator.clipboard.writeText(demoLink); flash("Drop link copied"); }
  }
});

render();
window.setTimeout(() => { showSplash = false; render(); }, 3800);
