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
  { image: "drop-media/photo-4519.jpg", person: "Family Moment", time: "LIVE", caption: "Sunday, together", group: "Family · 4 contributing", tint: "pink", keepAllowed: true, contributors: ["niall", "rae", "jules", "ari"], sharedMoment: true, items: [
    { image: "drop-media/photo-4519.jpg", alt: "A family moment gathered around the dog", from: "ari" },
    { image: "drop-media/coast.jpg", alt: "A coastal view shared into the family moment", from: "niall" },
    { image: "drop-media/night.jpg", alt: "A late photo shared into the family moment", from: "rae" },
    { image: "drop-media/photo-4514.jpg", alt: "A relaxed moment at home with two dogs", from: "jules" },
  ] },
];

const reactionEmojis = ["❤️", "😂", "😍", "😮", "🔥", "👏"];
const threadNotes = {
  9: [{ author: "Rae", text: "adding mine after lunch" }, { author: "Jules", text: "❤️ Sunday" }],
  2: [{ author: "Jules", text: "the light was perfect" }],
  6: [{ author: "Ari", text: "saving this one" }],
  4: [{ author: "Maya", text: "the dogs won" }],
  0: [{ author: "Dev", text: "still laughing about this" }],
  1: [{ author: "Finn", text: "the second track was the one" }],
  3: [{ author: "Sol", text: "airport energy 😂" }],
  7: [{ author: "Niall", text: "play it again" }],
};
const threadRepliesStorageKey = "drop-post-replies-v1";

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
  moments: [
    { image: "drop-media/photo-4519.jpg", alt: "Family gathered together", title: "Sunday together", meta: "FAMILY MOMENT", className: "memory-tall", dropIndex: 9, unread: true },
    { image: "drop-media/coast.jpg", alt: "A coastal sunset", title: "After work", meta: "WORK FRIENDS", className: "memory-wide", dropIndex: 6, unread: false },
    { image: "drop-media/friends.jpg", alt: "Friends laughing together", title: "Pink room", meta: "INNER LOOP", className: "memory-small", dropIndex: 0, unread: true },
    { image: "drop-media/photo-4514.jpg", alt: "A friend relaxing with two dogs", title: "At Dev’s", meta: "INNER LOOP", className: "memory-face", dropIndex: 4, unread: false },
    { image: "drop-media/live.jpg", alt: "A live DJ set", title: "Tuesday live", meta: "WORK FRIENDS", className: "memory-small", dropIndex: 1, unread: true },
    { image: "drop-media/night.jpg", alt: "Friends in a red-lit room", title: "Late one", meta: "FAMILY", className: "memory-wide", dropIndex: 2, unread: false },
  ],
};

const paths = {
  now: '<circle cx="12" cy="12" r="2.2"/><path d="M5.2 12a6.8 6.8 0 0 1 11.6-4.8M18.8 12a6.8 6.8 0 0 1-11.6 4.8"/><path d="m15.7 5.3 1.1 1.9-2.2.1M8.3 18.7l-1.1-1.9 2.2-.1"/>',
  people: '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10.5" r="2.5"/><path d="M3.5 20c.5-4 2.4-6 5.5-6s5 2 5.5 6M14.5 15c3.4-.7 5.4 1 6 4"/>',
  memories: '<path d="M5 3.5h12.5L20 6v14.5H4V3.5h1Z"/><path d="M7 3.5v6h9v-6M7 20.5v-7h10v7M14 5.5v2"/>',
  sparkle: '<path d="m12 2 1.4 5.1L18 9l-4.6 1.9L12 16l-1.4-5.1L6 9l4.6-1.9L12 2Z"/><path d="m18.5 15 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z"/>',
  arrow: '<path d="m5 12 14 0M14 7l5 5-5 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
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
let composerMode = "choose";
let momentStage = "setup";
let momentCircleIds = ["family"];
let momentChannel = "whatsapp";
let momentInvite = "";
let momentInvites = [];
let momentCaptures = [];
let momentOngoing = false;
let momentRecording = false;
let cameraError = "";
let cameraStream = null;
let momentRecorder = null;
let recorderChunks = [];
let shutterTimer = null;
let shutterHolding = false;
let railGesture = null;
let railFlightPending = false;
let suppressRailClick = false;
let flickedMoment = false;
let viewerOpen = false;
let viewerItem = 0;
let viewerReaction = "";
let viewerComment = "";
let viewerComments = { 0: ["Maya · still laughing about this"], 1: ["Kez · the second track was the one"], 2: ["Rae · take the long way again"] };
let viewerPanel = "closed";
let viewerImageWide = false;
let viewerRotated = false;
let viewerSwitching = false;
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
let threadReactions = {};
const threadReplies = readThreadReplies();
const threadDrafts = {};

function readThreadReplies() {
  try {
    const saved = JSON.parse(localStorage.getItem(threadRepliesStorageKey) ?? "{}");
    return Object.fromEntries(Object.entries(saved).filter(([, replies]) =>
      Array.isArray(replies) && replies.every(reply => typeof reply === "string")
    ));
  } catch {
    return {};
  }
}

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
const contributorStack = (ids, className = "moment-contributors") => `<span class="${className}">${(ids || []).slice(0, 3).map(id => { const person = people.find(item => item.id === id); return `<i>${person ? avatar(person) : "?"}</i>`; }).join("")}</span>`;

function railContributorStack(ids) {
  const avatars = ids.slice(0, 4).map((id, index) => {
    const person = people.find(item => item.id === id);
    const color = membershipsFor(id)[0]?.color ?? person?.color ?? "#fff";
    return `<span style="--orb-index:${index};--person-color:${color}">${person ? avatar(person) : "<i>?</i>"}</span>`;
  });
  return `<span class="orb-avatar-stack">${avatars.join("")}</span>`;
}

function flyRailAvatar(button, onLand) {
  const avatar = button.querySelector(".avatar-ring, .orb-avatar-stack");
  const preview = document.querySelector(".moment-card");
  if (!avatar || !preview || !avatar.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onLand();
    return;
  }

  const source = avatar.getBoundingClientRect();
  const target = preview.getBoundingClientRect();
  const dx = target.left + target.width / 2 - source.left - source.width / 2;
  const dy = target.top + target.height / 2 - source.top - source.height / 2;
  const flight = document.createElement("span");
  flight.className = "rail-flight";
  flight.setAttribute("aria-hidden", "true");
  Object.assign(flight.style, {
    left: `${source.left}px`, top: `${source.top}px`,
    width: `${source.width}px`, height: `${source.height}px`,
  });
  const appearance = getComputedStyle(avatar);
  for (const name of ["--bg", "--fg", "--surface-solid"]) {
    flight.style.setProperty(name, appearance.getPropertyValue(name));
  }
  flight.append(avatar.cloneNode(true));
  document.body.append(flight);
  avatar.classList.add("rail-flight-source");
  const animation = flight.animate([
    { transform: "translate3d(0,0,0) scale(1)" },
    { transform: `translate3d(${dx * .35}px,${dy * .66}px,0) scale(1.16)`, offset: .66 },
    { transform: `translate3d(${dx}px,${dy}px,0) scale(.72)` },
  ], { duration: 320, easing: "cubic-bezier(.18,.65,.3,1)", fill: "forwards" });
  void animation.finished.then(onLand).finally(() => {
    avatar.classList.remove("rail-flight-source");
    flight.remove();
  }).catch(() => undefined);
}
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
    <button class="person-orb shared-moment-orb ${activeMoment === 9 ? "active" : ""}" data-action="active-moment" data-value="9" aria-label="Preview the active Family Moment. Flick up to pop it into view.">${railContributorStack(moments[9].contributors)}<span class="person-name">Moment<small>4 together</small></span></button>
    ${people.map((person, index) => ({ person, index })).filter(({ person }) => person.activeDrop).map(({ person, index }) => `<button class="person-orb ${activeMoment === (person.dropIndex ?? index % moments.length) ? "active" : ""}" data-action="active-drop" data-value="${index}" data-moment="${person.dropIndex ?? index % moments.length}" aria-label="Preview ${person.name}’s active Drop, ${person.status}. Flick up to pop it into view."><span class="avatar-ring" style="--person-color:${membershipsFor(person.id)[0]?.color || person.color};--person-ring:${personRing(person.id)}">${avatar(person)}</span><span class="person-name">${person.name}<small>${person.status}</small></span></button>`).join("")}
  </aside>`;
}

function nowView() {
  const moment = moments[activeMoment];
  const item = moment.items[previewItem] || moment.items[0];
  const person = people.find(item => item.name === moment.person) || people[0];
  return `<div class="now-space">
    <div class="moment-deck"><div class="deck-ghost ghost-one"></div><div class="deck-ghost ghost-two"></div>
      <article class="moment-card tint-${moment.tint} ${previewReaction ? "preview-reaction-glow" : ""} ${flickedMoment ? "flick-pop" : ""}"><div class="moment-open"><img src="${item.image}" alt="${esc(item.alt)}" draggable="false"></div><button class="glass-caption" data-action="open-preview-comment" aria-label="Reply to ${esc(moment.person)} about ${esc(moment.caption)}"><div class="moment-who">${moment.sharedMoment ? contributorStack(moment.contributors) : `<span class="moment-person-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span>`}<div><strong>${moment.person}</strong><span>${moment.group}</span></div></div><p>${moment.caption}</p><span class="moment-time">${moment.time}</span></button><span class="moment-count">${moment.items.length} moments</span><button class="deck-zone previous" data-action="preview-item" data-value="prev" aria-label="Previous photo">‹</button><button class="deck-zone next" data-action="preview-item" data-value="next" aria-label="Next photo">›</button>${previewReactionOpen ? `<div class="preview-reaction-pane" role="dialog" aria-label="React privately to ${esc(moment.person)}"><span>React to ${esc(moment.person)}</span><div>${reactionEmojis.map(emoji => `<button data-action="preview-react" data-value="${emoji}" aria-label="React ${emoji}">${emoji}</button>`).join("")}</div><small>Hold the photo anytime</small></div>` : ""}${previewCommentOpen ? `<div class="preview-comment-pane" role="dialog" aria-label="Reply privately to ${esc(moment.person)}"><button class="preview-comment-close" data-action="close-preview-comment" aria-label="Close reply">×</button><span>Reply to “${esc(moment.caption)}”</span><textarea id="preview-comment" maxlength="140" placeholder="Write to ${esc(moment.person)}…" rows="2">${esc(previewComment)}</textarea><button class="preview-comment-send" data-action="send-preview-comment" ${previewComment.trim() ? "" : "disabled"}>Send privately</button></div>` : ""}</article>
    </div>
  </div>`;
}

function circleThread(selectedCircle) {
  if (!selectedCircle) return "";
  const indexes = activeCircle === "family" ? [9, 2, 6] : activeCircle === "inner-loop" ? [4, 0] : activeCircle === "work-friends" ? [1, 3, 7] : [];
  return `<section class="circle-thread" aria-label="${esc(selectedCircle.name)} shared thread">
    <h2 class="micro thread-heading">Shared thread</h2>
    ${indexes.length ? "" : '<p class="thread-empty">No Drops in this circle yet.</p>'}
    <div class="circle-thread-list">${indexes.map(threadCard).join("")}</div>
  </section>`;
}

function threadResponse(author, text) {
  return `<li><strong>${esc(author)}</strong><span>${esc(text)}</span></li>`;
}

function threadCard(momentIndex) {
  const entry = moments[momentIndex];
  const threadKey = `${activeCircle}-${momentIndex}`;
  const postLabel = esc(entry.sharedMoment ? entry.person : `${entry.person}’s Drop`);
  const draft = threadDrafts[threadKey] ?? "";
  const originalResponses = (threadNotes[momentIndex] ?? []).map(({ author, text }) => threadResponse(author, text));
  const newResponses = (threadReplies[threadKey] ?? []).map(reply => threadResponse("You", reply));
  return `<article class="thread-card" aria-label="${postLabel}">
    <div class="thread-post">
      <button class="thread-media" data-action="open-memory" data-value="${momentIndex}" aria-label="Open ${postLabel}">
        <img src="${entry.image}" alt=""><span class="thread-author">${esc(entry.person)}</span>
      </button>
      <div class="thread-copy">
        <span>${entry.sharedMoment ? "Moment" : "Drop"} · ${esc(entry.time)}</span>
        <p>“${esc(entry.caption)}”</p>
        <div class="thread-actions" role="group" aria-label="Reactions">
          ${["❤️", "😂", "👏"].map(emoji => `<button type="button" aria-label="React ${emoji}" aria-pressed="${threadReactions[threadKey] === emoji}" data-action="thread-react" data-value="${emoji}" data-thread="${esc(threadKey)}">${emoji}</button>`).join("")}
        </div>
      </div>
    </div>
    <ul class="thread-card-comments" aria-label="Responses to ${postLabel}" aria-live="polite">${[...originalResponses, ...newResponses].join("")}</ul>
    <form class="thread-reply" data-thread="${esc(threadKey)}">
      <input name="reply" aria-label="Reply to ${postLabel}" placeholder="Reply to ${esc(entry.person)}…" maxlength="140" value="${esc(draft)}">
      <button type="submit" ${draft.trim() ? "" : "disabled"}>Reply</button>
    </form>
  </article>`;
}

function peopleView() {
  const selectedCircle = circles.find(circle => circle.id === activeCircle);
  const visiblePeople = activeCircle === "all" ? people : people.filter(person => selectedCircle?.members.includes(person.id));
  const person = people.find(item => item.id === activePersonId) || visiblePeople[0] || people[0];
  return `<div class="people-space"><div class="section-intro compact"><h1>Your circles,<br><em>your people.</em></h1><p>Color-code the people you share with, then choose exactly where each Drop goes.</p><div class="circle-list" aria-label="Your circles"><button class="${activeCircle === "all" ? "active" : ""}" data-action="circle" data-value="all"><span><i class="circle-dot all"></i>All people</span><small>${people.length}</small></button>${circles.map(circle => `<button class="${activeCircle === circle.id ? "active" : ""}" style="--circle-color:${circle.color}" data-action="circle" data-value="${circle.id}"><span><i class="circle-dot"></i>${esc(circle.name)}</span><small>${circle.members.length}</small></button>`).join("")}<button class="new-circle" data-action="open-circle"><span>＋ New circle</span><small>name it yourself</small></button></div></div>
    <div class="people-main" style="--directory-color:${selectedCircle?.color || "var(--lime)"}">${circleThread(selectedCircle)}<div class="people-directory"><header class="directory-guide"><div><span class="micro">${activeCircle === "all" ? "ALL PEOPLE" : esc(selectedCircle.name.toUpperCase())}</span><h2>${activeCircle === "all" ? "Everyone, in their circles." : `Inside ${esc(selectedCircle.name)}.`}</h2></div><p>Pick a circle to filter. Tap a person to see their contact and every circle they’re in.</p></header>
      <div class="people-cloud" aria-label="${activeCircle === "all" ? "All people" : `${esc(selectedCircle.name)} members`}">${visiblePeople.map(item => { const memberships = membershipsFor(item.id); return `<button class="people-node ${activePersonId === item.id ? "active" : ""}" style="--person-ring:${personRing(item.id)};--person-glow:${memberships[0]?.color || item.color}" data-action="person" data-value="${item.id}"><span class="people-avatar">${avatar(item)}</span><strong>${esc(item.name)}</strong><span class="membership-dots" aria-label="${esc(memberships.map(circle => circle.name).join(", ") || "No circle")}">${memberships.map(circle => `<i style="background:${circle.color}"></i>`).join("")}</span></button>`; }).join("")}</div>
      <article class="person-profile"><span class="profile-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span><div class="profile-copy"><span>${person.hasAccount ? "DROP CONTACT" : "INVITED CONTACT"}</span><h3>${esc(person.name)}</h3><p>${esc(person.contact)}</p></div><div class="profile-circles">${membershipsFor(person.id).map(circle => `<span style="--circle-color:${circle.color}"><i></i>${esc(circle.name)}</span>`).join("")}</div></article>
    </div></div></div>`;
}

function memoriesView() {
  return `<div class="memories-space"><div class="section-intro compact"><span class="micro">MEMORIES</span><h1>The good bits,<br><em>kept in place.</em></h1><p>Move between the moments you posted and the ones friends shared with you.</p><div class="memory-tabs" aria-label="Memory type"><button class="${memoryFilter === "yours" ? "active" : ""}" data-action="memory-filter" data-value="yours">Your posts</button><button class="${memoryFilter === "shared" ? "active" : ""}" data-action="memory-filter" data-value="shared">Shared with you</button><button class="${memoryFilter === "moments" ? "active" : ""}" data-action="memory-filter" data-value="moments">Moments</button></div></div>
    <div class="memory-ribbon ${memoryFilter !== "yours" ? "living" : ""} ${memoryFilter === "moments" ? "moment-memories" : ""}">${memorySets[memoryFilter].map((memory, index) => { const memoryKey = `${memoryFilter}-${memory.title}-${index}`; const unread = memory.unread && !readMemories.includes(memoryKey); const dropItems = moments[memory.dropIndex]?.items || [{ image: memory.image, alt: memory.alt }]; return `<button class="memory ${unread ? "has-unread" : ""}" data-action="open-memory" data-value="${memory.dropIndex}" data-memory-key="${esc(memoryKey)}" aria-label="Open ${esc(memory.title)}${unread ? ", new private comment" : ""}"><span class="memory-stack">${dropItems.map((item, itemIndex) => `<img src="${item.image}" alt="${itemIndex === 0 ? esc(memory.alt) : ""}" style="--cycle-delay:${-((itemIndex * 3.8) + (index * 1.7))}s">`).join("")}</span>${unread ? '<span class="memory-unread"><i></i>New comment</span>' : ""}</button>`; }).join("")}</div>
  </div>`;
}

function dock() {
  const item = (name, label) => `<button class="${space === name ? "active" : ""}" data-action="space" data-value="${name}"><span class="dock-icon">${icon(name)}</span><span>${label}</span>${name === "memories" && unreadMemoryCount() ? `<strong class="dock-alert" aria-label="${unreadMemoryCount()} unread memory comments">${unreadMemoryCount()} new</strong>` : ""}</button>`;
  return `<nav class="liquid-dock" aria-label="Drop spaces">${item("now", "Now")}${item("people", "Circles")}<button class="drop-trigger ${momentOngoing ? "moment-live" : ""}" data-action="open-composer" aria-label="${momentOngoing ? "Return to your live Moment" : "Make a Drop or start a Moment"}"><span class="drop-object"><img src="${wordmark()}" alt=""></span>${momentOngoing ? '<span class="moment-live-label">Live</span>' : ""}</button>${item("memories", "Memory")}<button class="${premiumPlan ? "premium-active" : ""}" data-action="open-premium"><span class="dock-icon">${icon("sparkle")}</span><span>Premium</span></button></nav>`;
}

function mediaPicker() {
  if (!files.length) return `<div class="dropzone" id="dropzone"><span class="camera-object">${icon("camera", 30)}</span><h3>Choose from your device</h3><p>Tap for your library · or drop files anywhere</p><span class="format-note">1–10 pieces of content · videos up to 30 sec</span></div>`;
  return `<div class="media-grid ${files.length === 1 ? "single" : ""}">${files.map((file, index) => `<figure>${file.type.startsWith("video/") ? `<video src="${previews[index]}" controls></video>` : `<img src="${previews[index]}" alt="Selected upload ${index + 1}">`}<figcaption>${bytes(file.size)}</figcaption></figure>`).join("")}${files.length < 10 ? '<button class="add-more" data-action="choose" aria-label="Add more photos or videos">+</button>' : ""}</div>`;
}

function momentSetupView() {
  return `<div class="moment-setup"><div class="moment-promise"><span class="live-ring">${icon("camera", 30)}</span><div><strong>Capture it as it happens.</strong><p>Everyone you invite can add their live view. Publish the best 15 when the Moment ends.</p></div></div><section class="moment-recipients"><header><span>SHARE THE MOMENT WITH</span><small>Select one or more circles</small></header><div><button class="all ${momentCircleIds.length === circles.length ? "active" : ""}" data-action="moment-all"><i></i>All circles<b>${momentCircleIds.length === circles.length ? "✓" : "+"}</b></button>${circles.map(circle => `<button class="${momentCircleIds.includes(circle.id) ? "active" : ""}" style="--circle-color:${circle.color}" data-action="moment-circle" data-value="${circle.id}"><i></i>${esc(circle.name)}<small>${circle.members.length}</small><b>${momentCircleIds.includes(circle.id) ? "✓" : "+"}</b></button>`).join("")}</div></section><section class="moment-invite"><header><span>ADD SOMEONE ELSE</span><small>They’ll get a private invite link</small></header><div class="channel-tabs">${["whatsapp", "imessage", "email"].map(channel => `<button class="${momentChannel === channel ? "active" : ""}" data-action="moment-channel" data-value="${channel}">${channel === "whatsapp" ? "WhatsApp" : channel === "imessage" ? "iMessage" : "Email"}</button>`).join("")}</div><div class="moment-invite-row"><input id="moment-invite" value="${esc(momentInvite)}" placeholder="${momentChannel === "email" ? "friend@email.com" : "+353…"}"><button data-action="moment-add-invite">Add</button></div>${momentInvites.length ? `<div class="moment-invite-chips">${momentInvites.map((invite, index) => `<span>${invite.channel === "whatsapp" ? "WA" : invite.channel === "imessage" ? "iM" : "@"} ${esc(invite.value)}<button data-action="moment-remove-invite" data-value="${index}">×</button></span>`).join("")}</div>` : ""}</section>${cameraError ? `<p class="error" role="alert">${esc(cameraError)}</p>` : ""}<button class="start-moment" data-action="moment-start"><span class="record-dot"></span>Open camera and start</button></div>`;
}

function momentCameraView() {
  return `<div class="moment-camera" role="dialog" aria-modal="true" aria-label="Moment camera">
    <video id="moment-camera" muted playsinline autoplay></video>
    <p class="camera-message" role="alert" ${cameraError ? "" : "hidden"}>${esc(cameraError)}</p>
    <button class="shutter ${momentRecording ? "recording" : ""}" id="moment-shutter" aria-label="Tap for a photo. Hold to record video."><span></span></button>
    <button class="end-moment" data-action="moment-end" aria-label="End Moment and review captures" title="End Moment and review captures">${icon("check", 20)}</button>
    <span class="sr-only" id="camera-status" role="status">${momentCaptures.length} captured</span>
  </div>`;
}

function momentReviewView() {
  const selected = momentCaptures.filter(item => item.selected).length;
  return `<div class="moment-review"><header><div><strong>${selected} selected</strong><span>Choose up to 15 to publish</span></div><button data-action="moment-start">${icon("camera", 18)}Keep capturing</button></header>${momentCaptures.length ? `<div class="moment-review-grid">${momentCaptures.map((item, index) => `<button class="${item.selected ? "selected" : ""}" data-action="moment-capture" data-value="${item.id}">${item.type === "video" ? `<video src="${item.url}" muted playsinline></video>` : `<img src="${item.url}" alt="Moment capture ${index + 1}">`}<span>${item.selected ? "✓" : index + 1}</span>${item.type === "video" ? "<i>Video</i>" : ""}</button>`).join("")}</div>` : `<div class="moment-empty"><span>${icon("camera", 30)}</span><strong>Nothing captured yet</strong><p>Open the camera and take the first photo in this Moment.</p></div>`}${cameraError ? `<p class="error" role="alert">${esc(cameraError)}</p>` : ""}<button class="publish-moment" data-action="moment-publish" ${selected ? "" : "disabled"}>Publish to your circles</button></div>`;
}

function composer() {
  if (!composerOpen) return "";
  if (composerMode === "moment" && momentStage === "camera") return momentCameraView();
  const allRecipient = { id: "all", name: "All circles", color: "#caff27", members: [...new Set(circles.flatMap(circle => circle.members))] };
  const recipient = recipientCircleId === "all" ? allRecipient : circles.find(circle => circle.id === recipientCircleId) || circles[0];
  const title = composerMode === "choose" ? "Make something" : composerMode === "drop" ? "Leave a Drop" : momentStage === "review" ? "Pick the good bits" : "Start a Moment";
  const chooser = `<div class="composer-choice"><button data-action="composer-mode" data-value="drop"><span class="choice-icon library">${icon("camera", 28)}</span><div><strong>Make a Drop</strong><p>Share up to 10 photos or videos already on your device.</p></div><b>Library</b></button><button class="moment-choice" data-action="composer-mode" data-value="moment"><span class="choice-icon live"><i></i></span><div><strong>${momentOngoing ? "Continue your Moment" : "Start a Moment"}</strong><p>Capture photos and videos live, together with a circle.</p></div><b>${momentOngoing ? "Live" : "Camera"}</b></button></div>`;
  const dropComposer = `<div class="composer-body"><div class="media-compose">${mediaPicker()}<input id="file-input" class="sr-only" type="file" accept="image/*,video/*" multiple></div><div class="drop-settings"><div class="recipient-row"><span class="setting-label">TO</span><div class="recipient-picker"><button class="recipient-pill" data-action="toggle-recipient" aria-haspopup="listbox" aria-expanded="${recipientOpen}"><i class="recipient-color ${recipient.id === "all" ? "all" : ""}" style="${recipient.id === "all" ? "" : `background:${recipient.color}`}"></i><span class="avatar-stack">${recipient.members.slice(0, 3).map(memberId => `<i>${initials(people.find(person => person.id === memberId)?.name || "?")}</i>`).join("")}</span><strong>${esc(recipient.name)}</strong><small>${recipient.members.length}</small><span class="recipient-chevron">⌄</span></button>${recipientOpen ? `<div class="recipient-menu" role="listbox" aria-label="Choose a circle">${[allRecipient, ...circles].map(circle => `<button role="option" aria-selected="${circle.id === recipient.id}" class="${circle.id === recipient.id ? "active" : ""}" data-action="choose-recipient" data-value="${circle.id}"><i class="${circle.id === "all" ? "all" : ""}" style="${circle.id === "all" ? "" : `background:${circle.color}`}"></i><span><strong>${esc(circle.name)}</strong><small>${circle.id === "all" ? "Everyone you share with" : `${circle.members.length} people`}</small></span><b>${circle.id === recipient.id ? "✓" : ""}</b></button>`).join("")}</div>` : ""}</div></div><label class="note-field"><span>SAY SOMETHING <small>OPTIONAL</small></span><textarea id="note" maxlength="180" placeholder="the context, the gossip, the bit…" rows="3">${esc(note)}</textarea><i id="note-count">${note.length}/180</i></label><div class="trust-panel"><div><span class="trust-icon">◎</span><p><strong>Anyone with the link</strong><small>can open this Drop</small></p></div><div><span class="trust-icon">◴</span><p><strong>30 days</strong><small>then it disappears</small></p></div><div><span class="trust-icon">↓</span><p><strong>Original quality</strong><small>no public profile attached</small></p></div></div><div class="boundary-controls" aria-label="Drop permissions"><button class="${commentsVisible ? "active" : ""}" data-action="toggle-comments"><span>Comments visible</span><small>${commentsVisible ? "Friends can reply privately" : "Only you can see replies"}</small><i></i></button><button class="${allowKeep ? "active" : ""}" data-action="toggle-keep"><span>Allow recipients to keep it</span><small>Keeping always needs permission</small><i></i></button></div>${error ? `<p class="error" role="alert">${esc(error)}</p>` : ""}${shareReady ? `<div class="share-result"><div class="success-orb">✓</div><div><strong>Your Drop is ready</strong><span>Ready to share from this device</span></div><div class="share-actions"><button data-action="copy">${icon("copy")}Copy link</button><button data-action="share">${icon("share")}Share</button><button data-action="close-composer">Done</button></div></div>` : `<button class="send-drop" data-action="send"><span>Drop it</span>${icon("arrow")}</button>`}</div></div>`;
  const momentComposer = momentStage === "review" ? momentReviewView() : momentSetupView();
  return `<div class="composer-layer" role="dialog" aria-modal="true" aria-label="Make a Drop or start a Moment"><button class="composer-scrim" data-action="close-composer" aria-label="Close composer"></button><section class="composer-sheet composer-${composerMode} moment-${momentStage}"><header class="composer-head"><div>${composerMode !== "choose" ? '<button class="composer-back" data-action="composer-back" aria-label="Back to creation choices">‹</button>' : ""}<span class="micro">${composerMode === "moment" ? "LIVE WITH THE PEOPLE YOU CHOOSE" : "PRIVATE BY DEFAULT"}</span><h2>${title}</h2></div><button class="close-sheet" data-action="close-composer" aria-label="Close">${icon("close")}</button></header>${composerMode === "choose" ? chooser : composerMode === "drop" ? dropComposer : momentComposer}</section></div>`;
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
  const itemPerson = item.from ? people.find(entry => entry.id === item.from) : null;
  const nextItem = moment.sharedMoment && viewerItem < moment.items.length - 1 ? moment.items[viewerItem + 1] : null;
  const nextPerson = nextItem?.from ? people.find(entry => entry.id === nextItem.from) : null;
  return `<div class="moment-viewer panel-${viewerPanel} ${viewerImageWide ? "image-wide" : ""} ${viewerRotated ? "is-landscape" : ""} ${viewerBurst ? "reaction-glow" : ""} ${viewerSwitching ? "switching-person" : ""}" role="dialog" aria-modal="true" aria-label="${esc(moment.person)}’s Drop">
    <button class="viewer-close" data-action="close-viewer" aria-label="Close full-screen Drop">${icon("close")}</button>
    ${viewerImageWide ? `<button class="viewer-rotate" data-action="toggle-viewer-rotate" aria-label="${viewerRotated ? "Return to portrait view" : "Expand photo sideways"}"><span>${viewerRotated ? "↺" : "↻"}</span><small>${viewerRotated ? "Portrait" : "Turn"}</small></button>` : ""}
    <section class="viewer-stage"><figure><img id="viewer-image" src="${item.image}" alt="${esc(item.alt)}" draggable="false">${moment.sharedMoment && itemPerson ? `<div class="viewer-source-chip" style="--person-ring:${personRing(itemPerson.id)}"><span class="viewer-person-avatar">${avatar(itemPerson)}</span><p><small>PHOTO FROM</small><strong>${esc(itemPerson.name)}</strong></p></div>` : ""}<figcaption role="button" tabindex="0" aria-label="Open comments for ${esc(moment.caption)}" aria-expanded="${viewerPanel === "conversation"}"><div><span class="viewer-person-avatar" style="--person-ring:${personRing(person.id)}">${avatar(person)}</span><p><strong>${esc(moment.person)}</strong><small>${esc(moment.group)}</small></p></div><blockquote>“${esc(moment.caption)}”</blockquote><span>${esc(moment.time)}</span></figcaption></figure><div class="viewer-progress"><strong>${viewerItem + 1} of ${moment.items.length}</strong><span>${moment.items.map((entry, index) => `<button class="${viewerItem === index ? "active" : ""}" data-action="viewer-item" data-value="${index}" aria-label="Open moment ${index + 1}"></button>`).join("")}</span></div><div class="viewer-gesture-guide" aria-label="Viewer gestures"><button data-action="open-reactions">↓ React</button><i>Swipe</i><button data-action="next-drop">↑ ${nextPerson ? "Next person" : "Next Drop"}</button></div></section>
    <button class="viewer-step viewer-prev" data-action="viewer-moment" data-value="prev" aria-label="Previous moment">‹</button><button class="viewer-step viewer-next" data-action="viewer-moment" data-value="next" aria-label="Next moment">›</button>
    <aside class="viewer-conversation" aria-label="Private reactions and comments"><button class="viewer-sheet-handle" data-action="close-viewer-panel" aria-label="Close reactions and conversation"><span></span></button><div class="viewer-reaction-pane"><span class="viewer-private">PRIVATE TO ${esc(moment.person.toUpperCase())}</span><div class="viewer-reactions">${reactionEmojis.map(emoji => `<button class="${viewerReaction === emoji ? "active" : ""}" data-action="viewer-react" data-value="${emoji}" aria-label="React ${emoji}">${emoji}</button>`).join("")}</div></div><div class="viewer-thread-pane"><span class="viewer-thread-title">Conversation with ${esc(moment.person)}</span><div class="viewer-comments">${(viewerComments[activeMoment] || []).slice(-3).map(comment => `<p><i></i>${esc(comment)}</p>`).join("")}</div><label class="viewer-comment-input"><span>Reply privately</span><textarea id="viewer-comment" maxlength="140" placeholder="Write to ${esc(moment.person)}…" rows="2">${esc(viewerComment)}</textarea><button data-action="send-viewer-comment" ${viewerComment.trim() ? "" : "disabled"}>Send</button></label><div class="viewer-permissions"><button data-action="keep-viewer">${moment.keepAllowed ? "Keep with permission" : "Keeping not allowed"}</button>${viewerItem === moment.items.length - 1 ? `<button class="subscribe-action" data-action="subscribe">Ask for the next Drop</button>` : ""}</div></div></aside>${viewerSwitching ? `<div class="viewer-switch-backdrop" aria-hidden="true"><div class="viewer-switch-square"><img src="${item.image}" alt=""><span>${nextPerson ? `Next · ${esc(nextPerson.name)}` : "Next Drop"}</span></div></div>` : ""}${viewerBurst ? `<div class="viewer-reaction-burst" aria-live="polite">${viewerBurst}</div>` : ""}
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

function advanceViewerPersonOrDrop() {
  if (viewerSwitching) return;
  const moment = moments[activeMoment];
  viewerSwitching = true;
  navigator.vibrate?.(8);
  render();
  window.setTimeout(() => {
    if (moment.sharedMoment && viewerItem < moment.items.length - 1) {
      viewerItem += 1;
      viewerPanel = "closed";
      viewerImageWide = false;
      viewerRotated = false;
      resetViewerZoom();
    } else {
      showNextActiveDrop();
    }
    viewerSwitching = false;
    render();
  }, 330);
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

function stopMomentCamera() {
  cameraStream?.getTracks().forEach(track => track.stop());
  cameraStream = null;
  momentRecording = false;
}

function updateCameraControls() {
  const shutter = document.querySelector("#moment-shutter");
  if (!shutter) return;
  shutter.classList.toggle("recording", momentRecording);
  document.querySelector("#camera-status").textContent = momentRecording ? "Recording" : `${momentCaptures.length} captured`;
  const message = document.querySelector(".moment-camera .camera-message");
  message.textContent = cameraError;
  message.hidden = !cameraError;
}

async function startMomentCamera() {
  if (!momentCircleIds.length && !momentInvites.length) {
    cameraError = "Choose a circle or add someone first.";
    return render();
  }
  cameraError = "";
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: true });
    momentOngoing = true;
    momentStage = "camera";
    render();
  } catch {
    cameraError = "Camera access is needed to start a live Moment. Allow it in your browser and try again.";
    render();
  }
}

function addMomentCapture(url, type) {
  momentCaptures = [...momentCaptures, { id: `${Date.now()}-${momentCaptures.length}`, url, type, selected: momentCaptures.length < 15 }];
}

function takeMomentPhoto() {
  const video = document.querySelector("#moment-camera");
  if (!video?.videoWidth || !video?.videoHeight) {
    cameraError = "The camera is still waking up. Try again in a moment.";
    return updateCameraControls();
  }
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
  canvas.toBlob(blob => {
    if (!blob) return;
    addMomentCapture(URL.createObjectURL(blob), "image");
    cameraError = "";
    navigator.vibrate?.(10);
    if (momentStage === "camera") updateCameraControls();
    else render();
  }, "image/jpeg", .9);
}

function startMomentVideo() {
  if (!cameraStream || typeof MediaRecorder === "undefined") {
    cameraError = "Video recording is not supported in this browser.";
    return updateCameraControls();
  }
  try {
    recorderChunks = [];
    momentRecorder = new MediaRecorder(cameraStream);
    momentRecorder.ondataavailable = event => { if (event.data.size) recorderChunks.push(event.data); };
    momentRecorder.onstop = () => {
      const blob = new Blob(recorderChunks, { type: momentRecorder.mimeType || "video/webm" });
      if (blob.size) addMomentCapture(URL.createObjectURL(blob), "video");
      recorderChunks = [];
      if (momentStage === "camera") updateCameraControls();
      else render();
    };
    momentRecorder.start();
    momentRecording = true;
    cameraError = "";
    navigator.vibrate?.(18);
    updateCameraControls();
  } catch {
    cameraError = "Video could not start. Try a quick photo instead.";
    updateCameraControls();
  }
}

function finishMomentCapture(cancelled = false) {
  if (!shutterTimer && !shutterHolding) return;
  clearTimeout(shutterTimer);
  shutterTimer = null;
  if (shutterHolding) {
    if (momentRecorder?.state === "recording") momentRecorder.stop();
    momentRecording = false;
    updateCameraControls();
  } else if (!cancelled) takeMomentPhoto();
  shutterHolding = false;
}

function endMoment() {
  finishMomentCapture(true);
  stopMomentCamera();
  cameraError = "";
  momentStage = "review";
  render();
}

function publishMoment() {
  const selected = momentCaptures.filter(item => item.selected);
  if (!selected.length) {
    cameraError = "Choose at least one photo or video to publish.";
    return render();
  }
  momentOngoing = false;
  momentStage = "setup";
  momentCaptures = [];
  composerOpen = false;
  space = "now";
  activeMoment = 9;
  previewItem = 0;
  flash(`${selected.length} piece${selected.length === 1 ? "" : "s"} published to your Moment`);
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
  document.querySelectorAll(".thread-reply").forEach(form => {
    const key = form.dataset.thread;
    const field = form.elements.namedItem("reply");
    const button = form.querySelector('button[type="submit"]');
    const responses = form.closest(".thread-card").querySelector(".thread-card-comments");
    field.oninput = () => {
      threadDrafts[key] = field.value;
      button.disabled = !field.value.trim();
    };
    form.onsubmit = event => {
      event.preventDefault();
      const reply = field.value.trim();
      if (!reply) return;
      threadReplies[key] = [...(threadReplies[key] ?? []), reply];
      try {
        localStorage.setItem(threadRepliesStorageKey, JSON.stringify(threadReplies));
      } catch { /* The reply remains available during this session. */ }
      responses.insertAdjacentHTML("beforeend", threadResponse("You", reply));
      threadDrafts[key] = "";
      field.value = "";
      button.disabled = true;
      field.focus({ preventScroll: true });
    };
  });
  const momentInviteField = document.querySelector("#moment-invite");
  if (momentInviteField) {
    momentInviteField.oninput = event => { momentInvite = event.target.value; };
    momentInviteField.onkeydown = event => { if (event.key === "Enter") { event.preventDefault(); document.querySelector('[data-action="moment-add-invite"]')?.click(); } };
  }
  const momentCamera = document.querySelector("#moment-camera");
  if (momentCamera && cameraStream) {
    momentCamera.srcObject = cameraStream;
    void momentCamera.play().catch(() => undefined);
  }
  const momentShutter = document.querySelector("#moment-shutter");
  if (momentShutter) {
    momentShutter.onpointerdown = event => {
      momentShutter.setPointerCapture(event.pointerId);
      shutterHolding = false;
      shutterTimer = window.setTimeout(() => { shutterHolding = true; startMomentVideo(); }, 320);
    };
    momentShutter.onpointerup = () => finishMomentCapture();
    momentShutter.onpointercancel = () => finishMomentCapture(true);
    momentShutter.onlostpointercapture = () => finishMomentCapture(true);
    momentShutter.onclick = event => { if (event.detail === 0) takeMomentPhoto(); };
    momentShutter.oncontextmenu = event => event.preventDefault();
    momentShutter.closest(".moment-camera").onkeydown = event => { if (event.key === "Escape") endMoment(); };
  }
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
    peopleRail.ondragstart = event => event.preventDefault();
    peopleRail.scrollLeft = railScrollLeft;
    if (railRevealActive) {
      const activeDrop = peopleRail.querySelector(".person-orb.active");
      if (activeDrop) peopleRail.scrollLeft = Math.max(0, activeDrop.offsetLeft + (activeDrop.offsetWidth / 2) - (peopleRail.clientWidth / 2));
      railScrollLeft = peopleRail.scrollLeft;
      railRevealActive = false;
    }
    peopleRail.onscroll = () => { railScrollLeft = peopleRail.scrollLeft; };
    peopleRail.querySelectorAll(".person-orb").forEach(button => {
      button.onpointerdown = event => {
        button.setPointerCapture(event.pointerId);
        railGesture = { x: event.clientX, y: event.clientY };
        suppressRailClick = false;
      };
      const detectFlick = event => {
        if (!railGesture) return;
        const distanceX = event.clientX - railGesture.x;
        const distanceY = event.clientY - railGesture.y;
        if (distanceY < -34 && Math.abs(distanceY) > Math.abs(distanceX)) {
          railGesture = null;
          suppressRailClick = true;
          if (railFlightPending) return;
          railFlightPending = true;
          flyRailAvatar(button, () => {
            railFlightPending = false;
            if (space !== "now" || viewerOpen || composerOpen) return;
            activeMoment = Number(button.dataset.moment ?? button.dataset.value);
            previewItem = 0;
            previewReactionOpen = false;
            previewCommentOpen = false;
            flickedMoment = true;
            navigator.vibrate?.(8);
            render();
          });
        }
      };
      button.onpointermove = detectFlick;
      button.onpointerup = event => { detectFlick(event); railGesture = null; };
      button.onpointercancel = () => { railGesture = null; };
    });
  }
  const previewCard = document.querySelector(".moment-card.flick-pop");
  if (previewCard) previewCard.onanimationend = event => {
    if (event.animationName !== "flick-pop") return;
    flickedMoment = false;
    previewCard.classList.remove("flick-pop");
  };
  const viewerStage = document.querySelector(".viewer-stage");
  if (viewerStage) {
    document.querySelectorAll(".viewer-progress,.viewer-gesture-guide").forEach(control => {
      control.onpointerdown = event => event.stopPropagation();
      control.onpointermove = event => event.stopPropagation();
      control.onpointerup = event => event.stopPropagation();
    });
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
      if (distanceY < -48) return advanceViewerPersonOrDrop();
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
  if (action === "active-drop") { if (suppressRailClick) { suppressRailClick = false; return; } if (railFlightPending) return; const rail = document.querySelector(".people-rail"); if (rail) railScrollLeft = rail.scrollLeft; const person = people[Number(value)]; activeMoment = person.dropIndex ?? Number(value) % moments.length; previewItem = 0; previewReactionOpen = false; previewCommentOpen = false; railRevealActive = true; space = "now"; viewerOpen = false; navigator.vibrate?.(8); render(); }
  if (action === "active-moment") { if (suppressRailClick) { suppressRailClick = false; return; } if (railFlightPending) return; activeMoment = Number(value); previewItem = 0; previewReactionOpen = false; previewCommentOpen = false; space = "now"; viewerOpen = false; navigator.vibrate?.(8); render(); }
  if (action === "circle") { activeCircle = value; const circle = circles.find(item => item.id === value); activePersonId = value === "all" ? people[0].id : (people.find(person => circle?.members.includes(person.id))?.id || activePersonId); render(); }
  if (action === "open-circle") { circleOpen = true; render(); }
  if (action === "close-circle") { circleOpen = false; render(); }
  if (action === "add-member") addCircleMember();
  if (action === "circle-color") { circleColor = value; render(); }
  if (action === "toggle-circle-member") { draftMembers = draftMembers.includes(value) ? draftMembers.filter(id => id !== value) : [...draftMembers, value]; render(); }
  if (action === "remove-member") { pendingMembers = pendingMembers.filter((_, index) => index !== Number(value)); render(); }
  if (action === "create-circle") createCircle();
  if (action === "thread-react") { threadReactions = { ...threadReactions, [button.dataset.thread]: value }; render(); }
  if (action === "memory-filter") { memoryFilter = value; render(); }
  if (action === "open-memory") openDrop(Number(value), button.dataset.memoryKey);
  if (action === "open-viewer") openDrop(activeMoment, undefined, previewItem);
  if (action === "close-viewer") { viewerOpen = false; viewerPanel = "closed"; viewerRotated = false; render(); }
  if (action === "viewer-item") { viewerItem = Number(value); viewerImageWide = false; viewerRotated = false; resetViewerZoom(); render(); }
  if (action === "viewer-moment") { const count = moments[activeMoment].items.length; viewerItem = value === "next" ? (viewerItem + 1) % count : (viewerItem + count - 1) % count; viewerImageWide = false; viewerRotated = false; resetViewerZoom(); render(); }
  if (action === "toggle-viewer-rotate") { viewerRotated = !viewerRotated; render(); }
  if (action === "open-reactions") { viewerPanel = "reactions"; render(); }
  if (action === "open-conversation") { viewerPanel = "conversation"; render(); }
  if (action === "next-drop") advanceViewerPersonOrDrop();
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
  if (action === "open-composer") { composerOpen = true; composerMode = momentOngoing ? "moment" : "choose"; momentStage = momentOngoing ? (momentCaptures.length ? "review" : "setup") : "setup"; recipientOpen = false; error = ""; render(); }
  if (action === "close-composer") { if (momentStage === "camera") { stopMomentCamera(); momentStage = momentCaptures.length ? "review" : "setup"; } composerOpen = false; recipientOpen = false; render(); }
  if (action === "composer-mode") { composerMode = value; if (value === "moment") momentStage = momentOngoing && momentCaptures.length ? "review" : "setup"; render(); }
  if (action === "composer-back") { if (momentStage === "camera") stopMomentCamera(); composerMode = "choose"; momentStage = "setup"; render(); }
  if (action === "toggle-recipient") { recipientOpen = !recipientOpen; render(); }
  if (action === "choose-recipient") { recipientCircleId = value; recipientOpen = false; render(); }
  if (action === "toggle-comments") { commentsVisible = !commentsVisible; render(); }
  if (action === "toggle-keep") { allowKeep = !allowKeep; render(); }
  if (action === "moment-circle") { momentCircleIds = momentCircleIds.includes(value) ? momentCircleIds.filter(id => id !== value) : [...momentCircleIds, value]; render(); }
  if (action === "moment-all") { momentCircleIds = momentCircleIds.length === circles.length ? [] : circles.map(circle => circle.id); render(); }
  if (action === "moment-channel") { momentChannel = value; render(); }
  if (action === "moment-add-invite") { const invite = momentInvite.trim(); if (invite) { momentInvites = [...momentInvites, { channel: momentChannel, value: invite }]; momentInvite = ""; render(); } }
  if (action === "moment-remove-invite") { momentInvites = momentInvites.filter((_, index) => index !== Number(value)); render(); }
  if (action === "moment-start") await startMomentCamera();
  if (action === "moment-end") endMoment();
  if (action === "moment-capture") { const selectedCount = momentCaptures.filter(item => item.selected).length; momentCaptures = momentCaptures.map(item => item.id === value ? { ...item, selected: item.selected ? false : selectedCount < 15 } : item); render(); }
  if (action === "moment-publish") publishMoment();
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
window.setTimeout(() => {
  showSplash = false;
  document.querySelector(".launch-splash")?.remove();
}, 3800);
