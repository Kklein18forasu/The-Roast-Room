
// 🔥 Firebase Setup (Realtime Database Multiplayer)
// 🔥 Firebase Setup (Realtime Database Multiplayer)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase, ref, set, get, runTransaction, onValue } 
from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyADZrx36oil91a58Nzf7MjZ7_1uJD43Xdg",
  authDomain: "anonymous-roast-room-prototype.firebaseapp.com",
  databaseURL: "https://anonymous-roast-room-prototype-default-rtdb.firebaseio.com",
  projectId: "anonymous-roast-room-prototype",
  storageBucket: "anonymous-roast-room-prototype.firebasestorage.app",
  messagingSenderId: "227276252448",
  appId: "1:227276252448:web:08beea9f9f51a4fe0de345"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const HURRY_DURATION_MS = 120000;
const HURRY_GRACE_PERIOD_MS = 15000;
const LIVE_REACTIONS = [
  { id: "dead", emoji: "💀", label: "I'm Dead" },
  { id: "brutal", emoji: "🔥", label: "Absolutely Brutal" },
  { id: "personal", emoji: "😭", label: "Personal Attack" },
  { id: "specific", emoji: "👀", label: "Suspiciously Specific" },
  { id: "damage", emoji: "☢️", label: "Emotional Damage" },
  { id: "wellPlayed", emoji: "👏", label: "Well Played" },
  { id: "audacity", emoji: "🫢", label: "You Did NOT" }
];
const REACTION_CAPTIONS = [
  "React responsibly. Or don't.",
  "Please assess the emotional damage.",
  "The jury is still deliberating.",
  "Your judgment is encouraged.",
  "Tell us how you really feel.",
  "Words failed you. Fortunately, we have emojis.",
  "Please rate this personal attack.",
  "How much therapy will this require?",
  "Your silence would also be judgmental.",
  "Go ahead. Make it worse.",
  "Every questionable opinion counts.",
  "Choose your emotional response wisely.",
  "The damage is done. Now rate it.",
  "We listen and we absolutely judge.",
  "Express your disappointment digitally.",
  "No need to pretend you're offended.",
  "Please document this crime against friendship.",
  "Consider this your official witness statement.",
  "Let's quantify the disrespect.",
  "The audacity deserves acknowledgment."
];
const REACTION_COOLDOWN_MS = 1000;
const REACTION_EVENT_TTL_MS = 12000;
const MAX_REACTION_EVENTS = 40;
const AVERY_EXPIRATION_ROASTS = [
  { id: "avery-01", text: "Turns out two minutes wasn't enough for your creative genius." },
  { id: "avery-02", text: "We gave you two extra minutes. Apparently, we should've given you a business week." },
  { id: "avery-03", text: "We'd say nice try, but we're still waiting on the try." },
  { id: "avery-04", text: "Even the countdown got tired of waiting." },
  { id: "avery-05", text: "It's a party game, not a doctoral thesis." },
  { id: "avery-06", text: "Unfortunately, patience is not an unlimited resource." },
  { id: "avery-07", text: "We aged significantly waiting for you." },
  { id: "avery-08", text: "All that extra time and this is what we get?" },
  { id: "avery-09", text: "We've decided to move on with our lives." },
  { id: "avery-10", text: "Somewhere, a sloth is embarrassed for you." },
  { id: "avery-11", text: "We would've given you more time, but some of us have plans tomorrow." },
  { id: "avery-12", text: "Speed clearly isn't one of your strengths." },
  { id: "avery-13", text: "Congratulations on losing a race against a clock." },
  { id: "avery-14", text: "We admire your commitment to wasting everyone's time." },
  { id: "avery-15", text: "You had two minutes and somehow made it everyone's problem." },
  { id: "avery-16", text: "Were you typing your answers or carving them into stone?" },
  { id: "avery-17", text: "We've seen faster service at the DMV." },
  { id: "avery-18", text: "Breaking news: Local player discovers consequences." },
  { id: "avery-19", text: "At this rate, we'll finish the game by Christmas." },
  { id: "avery-20", text: "The clock had one job. So did you." },
  { id: "avery-21", text: "Even Internet Explorer would've finished by now." },
  { id: "avery-22", text: "We didn't realize you were being paid by the hour." },
  { id: "avery-23", text: "Did you have to get your answers notarized?" },
  { id: "avery-24", text: "Your time management skills are now officially part of the roast." },
  { id: "avery-25", text: "We asked for answers, not a five-year strategic plan." },
  { id: "avery-26", text: "Apparently, you were waiting for divine inspiration." },
  { id: "avery-27", text: "The suspense was significantly better than the results." },
  { id: "avery-28", text: "We considered filing a missing persons report." },
  { id: "avery-29", text: "Your dedication to procrastination is truly inspiring." },
  { id: "avery-30", text: "If taking forever was a competitive sport, you'd finally win something." }
];
const INVITATION_ROASTS = [
  { id: "invitation-01", text: "You've been personally selected for emotional damage. Join my Roast Room." },
  { id: "invitation-02", text: "Your presence is requested. Your dignity is optional." },
  { id: "invitation-03", text: "Come join my Roast Room. We've been talking about you anyway." },
  { id: "invitation-04", text: "You've been invited to a judgmental gathering disguised as a party game." },
  { id: "invitation-05", text: "Bring your sense of humor. Leave your feelings at the door." },
  { id: "invitation-06", text: "Come get roasted by the people who allegedly love you." },
  { id: "invitation-07", text: "Consider this your formal invitation to be publicly humbled." },
  { id: "invitation-08", text: "You've been summoned. Your reputation is no longer guaranteed." },
  { id: "invitation-09", text: "Come join us. We need more material." },
  { id: "invitation-10", text: "Your ego has had it too easy lately." },
  { id: "invitation-11", text: "We're holding a family-friendly character assassination. You're invited." },
  { id: "invitation-12", text: "Come make questionable statements about people you love." },
  { id: "invitation-13", text: "Free admission. Emotional damage sold separately." },
  { id: "invitation-14", text: "Congratulations! You've been nominated for verbal abuse with love." },
  { id: "invitation-15", text: "Let's find out who's funny and who's just loud." },
  { id: "invitation-16", text: "Come join the Roast Room. What could possibly go wrong?" },
  { id: "invitation-17", text: "You've been invited to a safe space for unsafe opinions." },
  { id: "invitation-18", text: "Friendship is temporary. A good roast is forever." },
  { id: "invitation-19", text: "Come join us before we start making assumptions about you." },
  { id: "invitation-20", text: "No talent required. Clearly, that's why you're invited." }
];

let serverTimeOffset = 0;
onValue(ref(db, ".info/serverTimeOffset"), snapshot => {
  const offset = Number(snapshot.val());
  if (Number.isFinite(offset)) {
    serverTimeOffset = offset;
    if (game) render();
  }
});


// ---------- Utilities ----------
const $ = (id) => document.getElementById(id);
const randId = () => Math.random().toString(36).slice(2, 9).toUpperCase();
const synchronizedNow = () => Date.now() + serverTimeOffset;

function safeShow(id) {
  const el = $(id);
  if (el) el.classList.remove("hidden");
  else console.warn("Missing element:", id);
}

function safeHide(id) {
  const el = $(id);
  if (el) el.classList.add("hidden");
  else console.warn("Missing element:", id);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[s]));
}

function truncate(str, n) {
  const s = String(str);
  return s.length <= n ? s : s.slice(0, n - 1) + "…";
}

function clampNumber(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function createStableId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  if (globalThis.crypto?.getRandomValues) {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
    return [...bytes].map(byte => byte.toString(16).padStart(2, "0")).join("");
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

function nextReactionCaptionId(gameState) {
  const validIds = new Set(REACTION_CAPTIONS.map((_, index) => `caption-${index}`));
  const history = gameState.reactionCaptionHistory ?? {};
  const usedIds = [...new Set(
    (Array.isArray(history.usedIds) ? history.usedIds : [])
      .filter(id => validIds.has(id))
  )];
  let candidates = REACTION_CAPTIONS
    .map((_, index) => `caption-${index}`)
    .filter(id => !usedIds.includes(id));
  let nextUsedIds = usedIds;

  if (candidates.length === 0) {
    candidates = [...validIds].filter(id => id !== history.lastId);
    if (candidates.length === 0) candidates = [...validIds];
    nextUsedIds = [];
  }

  const captionId = candidates[Math.floor(Math.random() * candidates.length)];
  gameState.reactionCaptionHistory = {
    usedIds: [...nextUsedIds, captionId],
    lastId: captionId
  };
  return captionId;
}

function reactionCaptionText(captionId) {
  const index = Number(String(captionId ?? "").replace("caption-", ""));
  return Number.isInteger(index) ? REACTION_CAPTIONS[index] ?? REACTION_CAPTIONS[0] : REACTION_CAPTIONS[0];
}

function assignRevealReactionCaptions(gameState, round, aboutId) {
  round.answerReactionCaptionIds ??= {};
  const questionIds = new Set(
    (round.submissions ?? [])
      .filter(submission => submission.aboutId === aboutId)
      .map(submission => submission.questionId)
  );
  for (const questionId of questionIds) {
    const key = `${aboutId}-${questionId}`;
    if (!round.answerReactionCaptionIds[key]) {
      round.answerReactionCaptionIds[key] = nextReactionCaptionId(gameState);
    }
  }
}

function currentRoundId(state = game) {
  return state?.round?.id ?? getRoundKey(state?.round);
}

function reactionStatsKey(event) {
  return [
    event.gameId,
    event.roundId,
    event.revealGroupId,
    event.questionId,
    event.answerId
  ].map(value => encodeURIComponent(String(value ?? ""))).join("~");
}

function reactionStatsMatchTarget(stats, target) {
  return !!stats &&
    (!stats.gameId || stats.gameId === target.gameId) &&
    (!stats.roundId || stats.roundId === target.roundId) &&
    (!stats.revealGroupId || stats.revealGroupId === target.revealGroupId) &&
    (!stats.questionId || stats.questionId === target.questionId) &&
    (!stats.answerId || stats.answerId === target.answerId);
}

function isActiveReactionPlayer(state, playerId) {
  const round = state?.round;
  const playerExists = (state?.players ?? []).some(player => player.id === playerId);
  if (!round || !playerExists) return false;
  const activeIds = round.activePlayerIds ?? state.players.map(player => player.id);
  return activeIds.includes(playerId) && !(round.leftPlayerIds ?? []).includes(playerId);
}

function isReactionTargetVisible(state, event, playerId) {
  const round = state?.round;
  const gameId = state?.gameId ?? me.room;
  if (!round || !isActiveReactionPlayer(state, playerId) ||
      event?.gameId !== gameId ||
      event?.roundId !== currentRoundId(state)) return false;
  if (event.targetType !== "answer" || state.phase !== "reveal") return false;
  const currentAboutId = round.revealQueue?.[round.revealIndex ?? 0];
  if (!currentAboutId || event.revealGroupId !== currentAboutId) return false;
  return (round.submissions ?? []).some(submission =>
    submission.id === event.answerId &&
    submission.aboutId === currentAboutId &&
    submission.questionId === event.questionId
  );
}

function reactionContextKey(state) {
  if (!state?.round) return "";
  const roundId = currentRoundId(state);
  if (state.phase === "reveal") {
    if (!isActiveReactionPlayer(state, me.id)) return "";
    const aboutId = state.round.revealQueue?.[state.round.revealIndex ?? 0] ?? "";
    return `${state.gameId ?? me.room}:${roundId}:answers:${aboutId}`;
  }
  return "";
}

function getRoundKey(r) {
  if (!r) return null;

  const ids = (Array.isArray(r.questions) ? r.questions : []).map(q => q?.id ?? "").join("|");
  const qpp = r.qPerPlayer ?? 0;

  return `${r.id ?? "legacy"}:${qpp}:${ids}`;
}

function getInvitationRoomFromUrl() {
  return new URL(window.location.href).searchParams.get("room")?.trim().toUpperCase() ?? "";
}

function buildInvitationUrl(roomCode) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("room", roomCode);
  return url.toString();
}

function getInvitationMessage(roomCode = me.room) {
  const selected = INVITATION_ROASTS.find(
    roast => roast.id === game?.invitation?.selectedRoastId
  );
  if (!selected || !roomCode) return "";

  const url = buildInvitationUrl(roomCode);
  return `🔥 You're Invited to The Roast Room!\n\n${selected.text}\n\nRoom Code: ${roomCode}\n\nJoin here:\n${url}\n\nBring your sense of humor. You're going to need it.`;
}

function activeRoundPlayerIds(round = game?.round, state = game) {
  const players = Array.isArray(state?.players) ? state.players : [];
  const activeIds = Array.isArray(round?.activePlayerIds)
    ? round.activePlayerIds
    : players.map(player => player.id);
  const leftIds = new Set(Array.isArray(round?.leftPlayerIds) ? round.leftPlayerIds : []);
  const playerIds = new Set(players.map(player => player.id));
  return activeIds.filter(id => playerIds.has(id) && !leftIds.has(id));
}

function eligibleHurryVoters(targetId, round = game?.round) {
  const submittedIds = new Set(round?.submittedPlayerIds ?? []);
  return activeRoundPlayerIds(round)
    .filter(id => id !== targetId && submittedIds.has(id));
}

function hurryTargetId(round = game?.round) {
  if (!round || game?.phase !== "answering") return null;
  const submittedIds = new Set(round.submittedPlayerIds ?? []);
  const unansweredIds = activeRoundPlayerIds(round).filter(id => !submittedIds.has(id));
  return unansweredIds.length === 1 ? unansweredIds[0] : null;
}

function formatHurryCountdown(deadline) {
  const seconds = Math.max(0, Math.ceil((deadline - synchronizedNow()) / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function updateAnswerEditingState() {
  const deadline = game?.round?.hurryDeadlines?.[me.id];
  const expired = game?.phase === "answering" &&
    !!deadline &&
    synchronizedNow() >= deadline &&
    !game.round.submittedPlayerIds?.includes(me.id);

  document.querySelectorAll("#questionGrid select, #questionGrid textarea")
    .forEach(input => { input.disabled = expired; });
  $("btnSubmitAnswers").disabled = expired;
}

function selectExpirationRoast(cur) {
  const roastIds = new Set(AVERY_EXPIRATION_ROASTS.map(roast => roast.id));
  const usedIds = [...new Set(
    (Array.isArray(cur.usedExpirationRoastIds) ? cur.usedExpirationRoastIds : [])
      .filter(id => roastIds.has(id))
  )];
  let candidates = AVERY_EXPIRATION_ROASTS.filter(roast => !usedIds.includes(roast.id));
  let nextUsedIds = usedIds;

  if (candidates.length === 0) {
    candidates = AVERY_EXPIRATION_ROASTS.filter(
      roast => roast.id !== cur.lastExpirationRoastId
    );
    if (candidates.length === 0) candidates = AVERY_EXPIRATION_ROASTS;
    nextUsedIds = [];
  }

  const roast = candidates[Math.floor(Math.random() * candidates.length)];
  cur.usedExpirationRoastIds = [...nextUsedIds, roast.id];
  cur.lastExpirationRoastId = roast.id;
  return roast;
}

function nextInvitationState(invitation = {}) {
  const validIds = new Set(INVITATION_ROASTS.map(roast => roast.id));
  const usedRoastIds = [...new Set(
    (Array.isArray(invitation.usedRoastIds) ? invitation.usedRoastIds : [])
      .filter(id => validIds.has(id))
  )];
  let candidates = INVITATION_ROASTS.filter(roast => !usedRoastIds.includes(roast.id));
  let nextUsedRoastIds = usedRoastIds;

  if (candidates.length === 0) {
    candidates = INVITATION_ROASTS.filter(roast => roast.id !== invitation.lastRoastId);
    if (candidates.length === 0) candidates = INVITATION_ROASTS;
    nextUsedRoastIds = [];
  }

  const roast = candidates[Math.floor(Math.random() * candidates.length)];
  return {
    selectedRoastId: roast.id,
    usedRoastIds: [...nextUsedRoastIds, roast.id],
    lastRoastId: roast.id
  };
}

// ---------- Question Bank ----------
const QUESTION_BANK = [

 { id: "q1", text: "Who would be their dream teacher (and what would they teach)?" },
  { id: "q2", text: "What’s their superpower, but make it inconvenient?" },
  { id: "q3", text: "What’s their most useless talent?" },
  { id: "q4", text: "What’s their signature move in a crisis?" },
  { id: "q5", text: "If they had a warning label, what would it say?" },
  { id: "q6", text: "What do they never apologize for?" },
  { id: "q7", text: "What do they avoid dealing with?" },
  { id: "q8", text: "What do they swear they're good at but absolutely aren't?" },
  { id: "q9", text: "What’s their most chaotic habit?" },
  { id: "q10", text: "What’s the weirdest hill they would die on?" },
  { id: "q11", text: "What conspiracy would others have about them?"},
  { id: "q12", text: "What’s something they do that makes everyone quietly judge them?" },
  { id: "q13", text: "What’s something they take way too seriously?" },
  { id: "q14", text: "What has been the highlight of their year so far?" },
  { id: "q15", text: "What would their reality TV show be called?" },
  { id: "q16", text: "What would their autobiography be titled?" },
  { id: "q17", text: "When this person walks in, what shifts?" },
  { id: "q18", text: "What would their personal catchphrase be?" },
  { id: "q19", text: "What do they think is subtle but isn't?" },
  { id: "q20", text: "If they were president, what would their campaign slogan be?" },
  { id: "q21", text: "What would their motivational seminar be called?" },
  { id: "q22", text: "If they opened a restaurant, what would it be famous for?" },
  { id: "q23", text: "What would their podcast be about?" },
  { id: "q24", text: "What product would they accidentally invent?" },
  { id: "q25", text: "What’s the worst excuse they would use to get out of something?" },
  { id: "q26", text: "What’s something they always overreact to?" },
  { id: "q27", text: "If they started a religion, what would it be called?" },
  { id: "q28", text: "What’s their villain origin story?" },
  { id: "q29", text: "If they had a cult, what would the first rule be?" },
  { id: "q30", text: "What crime would they be most likely to commit?" },
  { id: "q31", text: "What about them would HR quietly document?" },
  { id: "q32", text: "If they were to fake an illness, what would it be?" },
  { id: "q33", text: "What rumor would spread about them at work?" },
  { id: "q34", text: "What crime would they be terrible at committing?" },
  { id: "q35", text: "What would their supervillain costume look like?" },
  { id: "q36", text: "What headline would they accidentally make?" },
  { id: "q37", text: "What would be the most dramatic reason they’d quit a job?" },
  { id: "q38", text: "What would they get banned from doing?" },
  { id: "q39", text: "What’s the most on-brand mistake they would make?" },
  { id: "q40", text: "If they’d been dumped, how would you cheer them up?" },
  { id: "q41", text: "What would you text them after they bombed a first date?" },
  { id: "q42", text: "If you had to find them in a crowded room but couldn't use their name, what would you call?" },
  { id: "q43", text: "What compliment would secretly roast them?" },
  { id: "q44", text: "What’s the most ridiculous thing they’ve ever gotten away with?" },
  { id: "q45", text: "If you lost them in a grocery store, what aisle would you find them in?" },
  { id: "q46", text: "How would you introduce them on a talk show?" },
  { id: "q47", text: "What would you write in their yearbook?" },
  { id: "q48", text: "What’s something they brag about way too much?" },
  { id: "q49", text: "What compliment would confuse them the most?" },
  { id: "q50", text: "What would their villain nickname be?" },
  { id: "q51", text: "What’s the most embarrassing thing they’d go viral for?" },
  { id: "q52", text: "What’s the most predictable thing they do?" },
{ id: "q53", text: "What fictional character do they remind you most of?" },
{ id: "q54", text: "What is their most irrational fear?" },
{ id: "q55", text: "What is the worst fashion choice they have ever made?" },
{ id: "q56", text: "What is something they constantly misplace?" },
{ id: "q57", text: "What is something they'd want to be known for but won't be?" },
{ id: "q58", text: "What would their secret talent be if they had one?" },
{ id: "q59", text: "What’s their most ridiculous conspiracy theory?" },
{ id: "q60", text: "What’s a rumor they secretly wish was true?" },
{ id: "q61", text: "If they were a fast food restaurant, which one would they be?" },
{ id: "q62", text: "What about them makes them seem like they'd lose a fight with a chair?" },
{ id: "q63", text: "If they could only eat one food for the rest of their life, what would it be?" },
{ id: "q64", text: "What’s the most unusual place they’ve fallen asleep?" },
{ id: "q65", text: "What’s their go-to excuse for being late?" },
{ id: "q66", text: "What’s the most cringe-worthy thing they do when they think no one is watching?" },
{ id: "q67", text: "What’s something they’d completely overthink?" },
{ id: "q68", text: "What’s the most embarrassing thing they’ve done to impress someone?" },
{ id: "q69", text: "What’s the worst thing they’ve done to get back at someone?" },
{ id: "q70", text: "What’s the biggest lie they tell themselves?" },
{ id: "q71", text: "What’s something they do that makes everyone around them want to roll their eyes?" },
{ id: "q72", text: "What’s something they’ve done that even their friends would disown them for?" },
{ id: "q73", text: "What’s the most ridiculous thing they’d argue about just to be contrary?" },
{ id: "q74", text: "If they were a school subject, which subject would they be?" },
{ id: "q75", text: "If they were a genre of music, what genre would they be?" },
{ id: "q76", text: "What is their favorite thing to do when they are alone?" },
{ id: "q77", text: "If they had $100 right now, what would they spend it on?" },
{ id: "q78", text: "What’s something they’d 100% cry over?" },
{ id: "q79", text: "What’s the worst thing they could bring to a potluck?" },
{ id: "q80", text: "What’s something they’d absolutely get addicted to?" },
{ id: "q81", text: "If they were a snack, what snack would they be?" },
{ id: "q82", text: "Who would play them in the movie of their life?" },
{ id: "q83", text: "What animal would match their energy?" },
{ id: "q84", text: "What word do they misspell every time?" },
{ id: "q85", text: "What song would be their theme song?" },
{ id: "q86", text: "If they were to create a new holiday, what would people celebrate?" },
{ id: "q87", text: "If they were to break a world record, what would it be?" },
{ id: "q88", text: "If they could be anywhere in the world right now, where would they be?" },
{ id: "q89", text: "If they were to kill somebody, who would it be and how would they do it?" },
{ id: "q90", text: "What are they attracted to?" },
{ id: "q91", text: "What is next on their to-do list?" },
{ id: "q92", text: "What would they most want to hide from their parents?" },
{ id: "q93", text: "If they had an army of followers, what would they be called?" },
{ id: "q94", text: "What will their last words be?" },
{ id: "q95", text: "What question would they hate to answer?" },
{ id: "q96", text: "If they were to get a secret tattoo, what would it be?" },
{ id: "q97", text: "Who did they last message and what did it say?" },
{ id: "q98", text: "What is the strangest thing they have in their house?" },
{ id: "q99", text: "If they were flirting with someone, what's the first thing they would say?" },
{ id: "q100", text: "What do they say to themselves before they go to sleep?" },
{ id: "q101", text: "If they were calling in sick, what would their excuse be?" },
{ id: "q102", text: "Describe them in three words." },
{ id: "q103", text: "What was the last thing they searched on the internet?" },
{ id: "q104", text: "If they did commercials, what would they be for?" },
];

// ---------- App State ----------
const ME_KEY = "arb_me_id"; // Anonymous Roast Burnbook
const ME_ROOM_KEY = "arb_me_room"; // last room joined (for reconnect)
const ME_NAME_KEY = "arb_me_name"; // persisted display name

const me = {
  id: localStorage.getItem(ME_KEY) || randId(),
  name: localStorage.getItem(ME_NAME_KEY) || "",
  role: "none",
  room: localStorage.getItem(ME_ROOM_KEY) || ""
};

// persist id immediately
localStorage.setItem(ME_KEY, me.id);

let game = null;
let gameRef = null;
let unsubscribe = null;
let reactionCleanupInterval = null;
let reactionCooldownTimer = null;
let localReactionCooldownUntil = 0;
let reactionEventsInitialized = false;
let reactionEventContext = "";
let reactionBubbleSequence = 0;
let openReactionControls = null;
const seenReactionEventIds = new Set();
const reactionBubbleTimers = new WeakMap();

let answeringUiRoundKey = null;
let draftAnswersByQid = new Map();
let draftStorageKey = null;
let beginRevealPending = false;
let nextRevealPending = false;
let showFinalScorecard = false;
let dismissedExpirationResultKey = null;
let pendingInvitationRoom = null;
let invitationSwitchHandled = false;
let invitationInitializationPending = false;
let invitationCopyResetTimer = null;

// Global variables for reveal selections
let favPickId = null;
let crePickId = null;

// ---------- Screens + Header UI (matches your HTML) ----------
const screens = {
  room: $("screenRoom"),
  lobby: $("screenLobby"),
  answer: $("screenAnswer"),
  wait: $("screenWait"),
  reveal: $("screenReveal"),
  score: $("screenScore"),
  gameover: $("screenGameOver")
};

const roomLabel = $("roomLabel");
const phaseLabel = $("phaseLabel");
const meLabel = $("meLabel");

function showScreen(which) {
  Object.values(screens).forEach(s => s?.classList.add("hidden"));
  // If switching away from the gameover screen, ensure any winner overlay is hidden
  if (which !== "gameover") hideWinnerOverlay();
  screens[which]?.classList.remove("hidden");
}

function setTopStatus() {
  roomLabel.textContent = me.room || "—";
  phaseLabel.textContent = game?.phase || "—";
  meLabel.textContent = me.role === "none" ? "—" : `${me.role.toUpperCase()} (${me.name || me.id})`;
}

function hideWinnerOverlay() {
  const overlay = $("winnerOverlay");
  if (!overlay) return;
  overlay.classList.add("hidden");
  $("winnerName").textContent = "";
  // clear other winner-specific text to avoid stale UI showing for new joiners
  const champ = $("championName");
  if (champ) champ.textContent = "";
}

function isHost() {
  return !!game && me.role === "host" && game.hostId === me.id;
}

async function ensureHostInvitationState() {
  const selectedRoastExists = INVITATION_ROASTS.some(
    roast => roast.id === game?.invitation?.selectedRoastId
  );
  if (!gameRef || !isHost() || game.phase !== "lobby" ||
      selectedRoastExists || invitationInitializationPending) return;

  invitationInitializationPending = true;
  try {
    await runTransaction(gameRef, cur => {
      if (!cur || cur.hostId !== me.id || cur.phase !== "lobby") return cur;
      if (INVITATION_ROASTS.some(roast => roast.id === cur.invitation?.selectedRoastId)) {
        return cur;
      }
      cur.invitation = nextInvitationState(cur.invitation ?? {});
      return cur;
    });
  } catch (err) {
    console.error("Failed to initialize the room invitation", err);
  } finally {
    invitationInitializationPending = false;
  }
}

function currentRevealPlayerId() {
  const r = game?.round;
  if (!r) return null;
  const queue = Array.isArray(r.revealQueue) ? r.revealQueue : [];
  const idx = Number.isInteger(r.revealIndex) ? r.revealIndex : 0;
  if (idx < 0 || idx >= queue.length) return null;
  return queue[idx] ?? null;
}

function pickQuestions(qPerPlayer) {
  const used = game.usedQuestionIds ?? [];
  let available = QUESTION_BANK.filter(q => !used.includes(q.id));

  if (available.length < qPerPlayer) {
    // Not enough unused questions remain, reset the full history and start fresh.
    game.usedQuestionIds = [];
    available = [...QUESTION_BANK];
  }

  const picked = shuffle(available).slice(0, qPerPlayer);

  game.usedQuestionIds = [
    ...(game.usedQuestionIds ?? []),
    ...picked.map(q => q.id)
  ];

  return picked;
}

function getDraftStorageKey(round = game?.round) {
  if (!round || !me.room) return null;
  return `roast-room-draft:${me.room}:${round.id ?? getRoundKey(round)}:${me.id}`;
}

function persistDraftAnswers() {
  if (!draftStorageKey) return;
  localStorage.setItem(draftStorageKey, JSON.stringify([...draftAnswersByQid.entries()]));
}

function loadDraftAnswers(round) {
  const key = getDraftStorageKey(round);
  draftStorageKey = key;
  draftAnswersByQid = new Map();
  if (!key) return;

  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(saved)) return;
    draftAnswersByQid = new Map(saved.filter(
      entry => Array.isArray(entry) && typeof entry[0] === "string"
    ));
  } catch (err) {
    console.warn("Could not restore saved answer drafts", err);
    draftAnswersByQid = new Map();
  }
}

function clearDraftAnswers() {
  if (draftStorageKey) localStorage.removeItem(draftStorageKey);
  draftStorageKey = null;
  draftAnswersByQid.clear();
}

function markReactionEventSeen(eventId) {
  seenReactionEventIds.add(eventId);
  while (seenReactionEventIds.size > 200) {
    seenReactionEventIds.delete(seenReactionEventIds.values().next().value);
  }
}

function clearReactionBubbles() {
  reactionBubbleSequence = 0;
  const list = $("revealList");
  if (!list) return;
  for (const bubble of list.querySelectorAll(".reactionBubble")) {
    clearTimeout(reactionBubbleTimers.get(bubble));
    bubble.remove();
  }
}

function showReactionBubble(reactionId, eventId, answerId) {
  const reaction = LIVE_REACTIONS.find(item => item.id === reactionId);
  const list = game?.phase === "reveal" ? $("revealList") : null;
  const answerBlock = list && [...list.querySelectorAll(".answerBlock")]
    .find(block => block.dataset.submissionId === answerId);
  if (!reaction || !answerBlock) return null;

  const bubble = document.createElement("div");
  bubble.className = "reactionBubble";
  bubble.dataset.eventId = eventId;
  bubble.dataset.answerId = answerId;
  const emoji = document.createElement("span");
  emoji.className = "reactionBubbleEmoji";
  emoji.textContent = reaction.emoji;
  const label = document.createElement("span");
  label.textContent = reaction.label;
  bubble.append(emoji, label);

  const bubbleSlot = reactionBubbleSequence++;
  const offset = (bubbleSlot % 3 - 1) * 22;
  const lane = Math.floor((bubbleSlot % 6) / 3) * 18;
  bubble.style.setProperty("--reaction-offset", `${offset}px`);
  bubble.style.setProperty("--reaction-lane", `${lane}px`);
  bubble.style.animationDelay = `${bubbleSlot % 4 * 35}ms`;
  answerBlock.appendChild(bubble);

  const removeBubble = () => {
    clearTimeout(reactionBubbleTimers.get(bubble));
    bubble.remove();
  };
  bubble.addEventListener("animationend", removeBubble, { once: true });
  reactionBubbleTimers.set(bubble, setTimeout(removeBubble, 2700));
  return bubble;
}

function closeReactionMenu(restoreFocus = false) {
  if (!openReactionControls) return;
  const trigger = openReactionControls.querySelector(".reactionTrigger");
  const menu = openReactionControls.querySelector(".reactionMenu");
  if (menu) menu.hidden = true;
  trigger?.setAttribute("aria-expanded", "false");
  openReactionControls.closest(".answerBlock")?.classList.remove("reactionMenuOpen");
  openReactionControls = null;
  if (restoreFocus) trigger?.focus();
}

function openReactionMenu(controls) {
  if (openReactionControls === controls) {
    closeReactionMenu();
    return;
  }
  closeReactionMenu();
  const menu = controls.querySelector(".reactionMenu");
  const trigger = controls.querySelector(".reactionTrigger");
  if (!menu || !trigger) return;
  menu.hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  openReactionControls = controls;
  controls.closest(".answerBlock")?.classList.add("reactionMenuOpen");
  positionOpenReactionMenu();
}

function positionOpenReactionMenu() {
  if (!openReactionControls) return;
  const trigger = openReactionControls.querySelector(".reactionTrigger");
  const menu = openReactionControls.querySelector(".reactionMenu");
  if (!trigger || !menu || menu.hidden) return;

  const triggerRect = trigger.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  const controlsRect = openReactionControls.getBoundingClientRect();
  const topAbove = triggerRect.top - menuRect.height - 8;
  const desiredTop = topAbove >= 8
    ? topAbove
    : triggerRect.bottom + 8;
  const top = Math.max(8, Math.min(
    desiredTop,
    window.innerHeight - menuRect.height - 8
  ));
  const maxLeft = window.innerWidth - menuRect.width - 8;
  const left = Math.max(8, Math.min(triggerRect.right - menuRect.width, maxLeft));
  menu.style.left = `${left - controlsRect.left}px`;
  menu.style.right = "auto";
  menu.style.top = `${top - controlsRect.top}px`;
  menu.style.bottom = "auto";
}

function updateReactionButtons() {
  const databaseCooldownUntil = Number(game?.reactionCooldowns?.[me.id]) || 0;
  const cooldownUntil = Math.max(localReactionCooldownUntil, databaseCooldownUntil);
  const coolingDown = synchronizedNow() < cooldownUntil;
  document.querySelectorAll(".reactionOption").forEach(button => {
    button.disabled = coolingDown;
  });

  if (reactionCooldownTimer) clearTimeout(reactionCooldownTimer);
  if (coolingDown) {
    reactionCooldownTimer = setTimeout(() => {
      reactionCooldownTimer = null;
      updateReactionButtons();
    }, Math.max(0, cooldownUntil - synchronizedNow()));
  }
}

function createReactionControls(target) {
  const controls = document.createElement("div");
  controls.className = "reactionControls";
  controls.dataset.answerId = target.answerId;
  controls.addEventListener("pointerdown", event => event.stopPropagation());

  const caption = document.createElement("p");
  caption.className = "reactionCaption";
  caption.textContent = reactionCaptionText(target.captionId);

  const menu = document.createElement("div");
  menu.className = "reactionMenu";
  menu.hidden = true;
  menu.setAttribute("role", "group");
  menu.setAttribute("aria-label", "Choose a reaction");
  menu.appendChild(caption);

  const options = document.createElement("div");
  options.className = "reactionOptions";
  for (const reaction of LIVE_REACTIONS) {
    const button = document.createElement("button");
    button.className = "reactionOption";
    button.type = "button";
    button.textContent = reaction.emoji;
    button.setAttribute("aria-label", `${reaction.emoji} ${reaction.label}`);
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      closeReactionMenu(true);
      void sendLiveReaction(target, reaction.id);
    });
    options.appendChild(button);
  }

  menu.appendChild(options);
  const trigger = document.createElement("button");
  trigger.className = "reactionTrigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "true");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="7"></circle>
      <path d="M7.5 12.5c1.4 1.5 3.6 1.5 5 0M7.5 8.5h.01M12.5 8.5h.01M19 14v7M15.5 17.5h7"></path>
    </svg>
    <span>React</span>
  `;
  trigger.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    openReactionMenu(controls);
  });
  controls.append(menu, trigger);
  return controls;
}

function createReactionSummary(submission, aboutId) {
  const gameId = game.gameId ?? me.room;
  const roundId = currentRoundId(game);
  const statsKey = reactionStatsKey({
    gameId,
    roundId,
    revealGroupId: aboutId,
    questionId: submission.questionId,
    answerId: submission.id
  });
  const legacyStats = game.reactionStats?.answers?.[submission.id];
  const stats = game.reactionStats?.answers?.[statsKey] ??
    (reactionStatsMatchTarget(legacyStats, {
      gameId,
      roundId,
      revealGroupId: aboutId,
      questionId: submission.questionId,
      answerId: submission.id
    }) ? legacyStats : null);
  const summary = document.createElement("div");
  summary.className = "reactionSummary";

  for (const reaction of LIVE_REACTIONS) {
    const count = Math.max(0, Number(stats?.counts?.[reaction.id]) || 0);
    if (count === 0) continue;
    const indicator = document.createElement("span");
    indicator.className = "reactionIndicator";
    indicator.textContent = count >= 2 ? `${reaction.emoji} ${count}` : reaction.emoji;
    summary.appendChild(indicator);
  }

  if (summary.childElementCount > 0) {
    summary.setAttribute("aria-label", "Answer reactions");
  } else {
    summary.setAttribute("aria-hidden", "true");
  }
  return summary;
}

function pruneTransientReactionData(state, now) {
  let changed = false;
  const events = state.liveReactions && typeof state.liveReactions === "object"
    ? state.liveReactions
    : {};
  const eventIds = Object.keys(events);
  for (const eventId of eventIds) {
    const timestamp = Number(events[eventId]?.timestamp);
    if (!Number.isFinite(timestamp) || now - timestamp > REACTION_EVENT_TTL_MS) {
      delete events[eventId];
      changed = true;
    }
  }

  const remainingIds = Object.keys(events).sort((a, b) =>
    (Number(events[a]?.timestamp) || 0) - (Number(events[b]?.timestamp) || 0)
  );
  while (remainingIds.length > MAX_REACTION_EVENTS) {
    delete events[remainingIds.shift()];
    changed = true;
  }
  if (Object.keys(events).length > 0 || state.liveReactions) {
    state.liveReactions = events;
  }

  const cooldowns = state.reactionCooldowns;
  if (cooldowns && typeof cooldowns === "object") {
    for (const [playerId, timestamp] of Object.entries(cooldowns)) {
      if (!Number.isFinite(Number(timestamp)) || now - Number(timestamp) > REACTION_EVENT_TTL_MS) {
        delete cooldowns[playerId];
        changed = true;
      }
    }
  }
  return changed;
}

function processIncomingReactionEvents(state) {
  const context = reactionContextKey(state);
  const events = state?.liveReactions ?? {};
  if (!reactionEventsInitialized || context !== reactionEventContext) {
    for (const eventId of Object.keys(events)) markReactionEventSeen(eventId);
    reactionEventsInitialized = true;
    reactionEventContext = context;
    clearReactionBubbles();
    return;
  }

  const now = synchronizedNow();
  for (const [eventId, event] of Object.entries(events)) {
    if (seenReactionEventIds.has(eventId)) continue;
    markReactionEventSeen(eventId);
    const timestamp = Number(event?.timestamp);
    if (!Number.isFinite(timestamp) ||
        now - timestamp > REACTION_EVENT_TTL_MS ||
        timestamp - now > 5000 ||
        !LIVE_REACTIONS.some(reaction => reaction.id === event?.reactionId) ||
        !isReactionTargetVisible(state, event, me.id)) continue;
    showReactionBubble(event.reactionId, eventId, event.answerId);
  }
}

function updateReactionStatistics(state, event, playerId, now) {
  const submission = (state.round?.submissions ?? [])
    .find(answer => answer.id === event.answerId);
  if (!submission || submission.authorId === playerId) return;

  state.reactionStats ??= { answers: {} };
  state.reactionStats.answers ??= {};
  const bucket = state.reactionStats.answers;
  const statsKey = reactionStatsKey(event);
  let stats = bucket[statsKey];
  if (!stats && reactionStatsMatchTarget(bucket[event.answerId], event)) {
    stats = bucket[event.answerId];
    bucket[statsKey] = stats;
    delete bucket[event.answerId];
  }
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) {
    stats = {
      gameId: event.gameId,
      roundId: event.roundId,
      questionId: event.questionId,
      revealGroupId: event.revealGroupId,
      counts: Object.fromEntries(LIVE_REACTIONS.map(reaction => [reaction.id, 0])),
      uniqueReactorsByType: {},
      uniqueReactingPlayers: {}
    };
    bucket[statsKey] = stats;
  }

  stats.answerId = submission.id;
  stats.counts ??= {};
  stats.uniqueReactorsByType ??= {};
  stats.uniqueReactingPlayers ??= {};
  const reactors = stats.uniqueReactorsByType[event.reactionId] ?? {};
  if (reactors[playerId]) return;

  reactors[playerId] = true;
  stats.uniqueReactorsByType[event.reactionId] = reactors;
  stats.counts[event.reactionId] = (Number(stats.counts[event.reactionId]) || 0) + 1;
  stats.uniqueReactingPlayers[playerId] = true;
  stats.totalUniqueReactingPlayers = Object.keys(stats.uniqueReactingPlayers).length;
  stats.lastReactionAt = now;
}

async function sendLiveReaction(target, reactionId) {
  if (!gameRef || !game?.round ||
      !LIVE_REACTIONS.some(reaction => reaction.id === reactionId)) return;

  const now = synchronizedNow();
  const cooldownUntil = Math.max(
    localReactionCooldownUntil,
    Number(game.reactionCooldowns?.[me.id]) || 0
  );
  if (now < cooldownUntil) {
    updateReactionButtons();
    return;
  }

  const eventId = createStableId();
  const event = {
    id: eventId,
    gameId: game.gameId ?? me.room,
    roundId: currentRoundId(game),
    questionId: target.questionId,
    revealGroupId: target.revealGroupId,
    targetType: target.targetType,
    reactionId,
    timestamp: now
  };
  if (target.targetType === "answer") event.answerId = target.answerId;
  if (!isReactionTargetVisible(game, event, me.id)) return;

  localReactionCooldownUntil = now + REACTION_COOLDOWN_MS;
  updateReactionButtons();

  try {
    const result = await runTransaction(gameRef, state => {
      if (!isReactionTargetVisible(state, event, me.id)) return;
      const transactionNow = synchronizedNow();
      if (transactionNow - now > REACTION_EVENT_TTL_MS) return;
      const lastReactionAt = Number(state.reactionCooldowns?.[me.id]) || 0;
      if (transactionNow - lastReactionAt < REACTION_COOLDOWN_MS) return;

      pruneTransientReactionData(state, transactionNow);
      state.reactionCooldowns ??= {};
      state.reactionCooldowns[me.id] = transactionNow;
      state.liveReactions ??= {};
      const storedEvent = { ...event, timestamp: transactionNow };
      state.liveReactions[eventId] = storedEvent;
      const eventIds = Object.keys(state.liveReactions).sort((a, b) =>
        (Number(state.liveReactions[a]?.timestamp) || 0) -
        (Number(state.liveReactions[b]?.timestamp) || 0)
      );
      while (eventIds.length > MAX_REACTION_EVENTS) {
        delete state.liveReactions[eventIds.shift()];
      }
      updateReactionStatistics(state, storedEvent, me.id, transactionNow);
      return state;
    });

    if (!result.snapshot.val()?.liveReactions?.[eventId]) {
      localReactionCooldownUntil = Number(result.snapshot.val()?.reactionCooldowns?.[me.id]) || 0;
      updateReactionButtons();
      return;
    }
    if (!seenReactionEventIds.has(eventId) &&
        isReactionTargetVisible(game, event, me.id)) {
      markReactionEventSeen(eventId);
      showReactionBubble(reactionId, eventId, event.answerId);
    }
  } catch (err) {
    console.error("Failed to send live reaction", err);
  }
}

async function cleanExpiredReactionData() {
  if (!gameRef) return;
  try {
    await runTransaction(gameRef, state => {
      if (!state || !pruneTransientReactionData(state, synchronizedNow())) return;
      return state;
    });
  } catch (err) {
    console.error("Failed to clean expired reaction events", err);
  }
}

// ---------- Firebase Room ----------
function openRoom(roomCode) {
  me.room = roomCode;
  gameRef = ref(db, `rooms/${roomCode}/game`);

  if (unsubscribe) unsubscribe();
  if (reactionCleanupInterval) clearInterval(reactionCleanupInterval);
  reactionEventsInitialized = false;
  reactionEventContext = "";
  seenReactionEventIds.clear();
  clearReactionBubbles();

  unsubscribe = onValue(gameRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      leaveRoom();
      return;
    }

    game = data;
    // Set role based on persisted ID
    me.role = game.hostId === me.id ? "host" : "player";
    setTopStatus();

    // ✅ Single routing logic (no conflicting overrides)
    if (!game.phase) return;

    if (game.phase === "answering") {
      const hasSubmitted =
        game.round?.submittedPlayerIds?.includes(me.id);

      showScreen(hasSubmitted ? "wait" : "answer");
    } else {
      switch (game.phase) {
        case "lobby":
          showScreen("lobby");
          break;
        case "reveal":
          showScreen("reveal");
          break;
        case "score":
          showScreen("score");
          break;
        case "gameover":
          showScreen("gameover");
          renderGameOver();
          break;
      }
    }

    // 🔥 THEN render
    render();
    processIncomingReactionEvents(game);
    handlePendingInvitationRoomSwitch();
  });

  reactionCleanupInterval = setInterval(() => {
    void cleanExpiredReactionData();
  }, 10000);
}

function removeInvitationRoomParam() {
  const url = new URL(window.location.href);
  url.searchParams.delete("room");
  window.history.replaceState(window.history.state, "", url);
}

function handlePendingInvitationRoomSwitch() {
  if (!pendingInvitationRoom || invitationSwitchHandled || !game) return;
  invitationSwitchHandled = true;

  const inviteRoom = pendingInvitationRoom;
  pendingInvitationRoom = null;
  if (inviteRoom === me.room) return;

  const confirmed = window.confirm(
    `You're currently in room ${me.room}. Leave it and continue with room ${inviteRoom}?`
  );
  if (!confirmed) {
    removeInvitationRoomParam();
    return;
  }

  void leaveRoom().then(left => {
    if (!left) return;
    $("roomInput").value = inviteRoom;
    removeInvitationRoomParam();
    showScreen("room");
  });
}

async function writeGame(resetReactionState = false) {
  if (!gameRef) return;
  const nextGame = game;
  const result = await runTransaction(gameRef, current => {
    if (!current) return nextGame;
    const preserveReactionState = !resetReactionState &&
      (!current.gameId || current.gameId === nextGame.gameId);
    return {
      ...current,
      ...nextGame,
      reactionStats: preserveReactionState ? current.reactionStats ?? nextGame.reactionStats : nextGame.reactionStats,
      liveReactions: preserveReactionState ? current.liveReactions ?? nextGame.liveReactions : nextGame.liveReactions,
      reactionCooldowns: preserveReactionState ? current.reactionCooldowns ?? nextGame.reactionCooldowns : nextGame.reactionCooldowns
    };
  });
  game = result.snapshot.val();
}

async function generateAnotherInvitationRoast() {
  if (!isHost() || game?.phase !== "lobby" || !gameRef) return;

  try {
    const result = await runTransaction(gameRef, cur => {
      if (!cur || cur.hostId !== me.id || cur.phase !== "lobby") return cur;
      cur.invitation = nextInvitationState(cur.invitation ?? {});
      return cur;
    });
    const updatedGame = result.snapshot.val();
    if (updatedGame?.hostId === me.id && updatedGame.phase === "lobby") {
      game = updatedGame;
      render();
    }
  } catch (err) {
    console.error("Failed to generate another invitation roast", err);
    alert("Could not update the invitation. Please try again.");
  }
}

function copyWithExecCommand(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    textarea.remove();
  }
  return copied;
}

async function copyInvitationText(text) {
  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (err) {
      console.warn("Clipboard API could not copy the invitation; trying fallback", err);
    }
  }

  if (!copied) {
    try {
      copied = copyWithExecCommand(text);
    } catch (err) {
      console.warn("Clipboard fallback could not copy the invitation", err);
    }
  }

  const manualPanel = $("invitationManualCopyPanel");
  const manualText = $("invitationMessageText");
  if (copied) {
    manualPanel.classList.add("hidden");
    $("invitationCopyStatus").textContent = "";
    const button = $("btnCopyInvitation");
    button.textContent = "✓ Invitation Copied!";
    if (invitationCopyResetTimer) clearTimeout(invitationCopyResetTimer);
    invitationCopyResetTimer = setTimeout(() => {
      button.textContent = "Copy Invitation";
      invitationCopyResetTimer = null;
    }, 2000);
    return true;
  }

  manualText.value = text;
  manualPanel.classList.remove("hidden");
  $("invitationCopyStatus").textContent =
    "Automatic copying failed. Select the invitation below and copy it manually.";
  manualText.focus();
  manualText.select();
  return false;
}

async function sendInvitation() {
  const message = getInvitationMessage();
  if (!message) {
    alert("The invitation is not ready yet. Please try again.");
    return;
  }

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: "You're Invited to The Roast Room!",
        text: message
      });
      return;
    } catch (err) {
      if (err?.name === "AbortError") return;
      console.error("Native invitation sharing failed; trying clipboard", err);
    }
  }

  await copyInvitationText(message);
}

// ---------- Host Actions ----------
async function createRoomAsHost() {

  const name = $("hostNameInput").value.trim();

  if (!name) {
    alert("Enter your name first!");
    return;
  }

  me.name = name;

  const room = randId();

  me.role = "host";
  // persist room + name for reconnects
  localStorage.setItem(ME_ROOM_KEY, room);
  localStorage.setItem(ME_NAME_KEY, me.name);

  openRoom(room);

  const now = Date.now();
  console.log("Host created:", me.id, me.name);

  game = {
    phase: "lobby",
    hostId: me.id,
    gameId: createStableId(),
    players: [
      {
        id: me.id,
        name: me.name,
        joinedAt: now,
        roastMeter: 0
      }
    ],
    round: null,
    scores: { [me.id]: 0 },
    usedQuestionIds: [],
    usedExpirationRoastIds: [],
    lastExpirationRoastId: null,
    invitation: nextInvitationState(),
    reactionCaptionHistory: { usedIds: [], lastId: null },
    reactionStats: { questions: {}, answers: {} },
    liveReactions: {},
    reactionCooldowns: {},
    winnerId: null
  };

  await writeGame(true);

  await runTransaction(gameRef, (cur) => {
    if (!cur) return cur;

    cur.players ??= [];
    cur.scores ??= {};

    const exists = cur.players.some((p) => p.id === me.id);
    if (!exists) {
      cur.players.push({
        id: me.id,
        name: me.name,
        joinedAt: Date.now(),
        roastMeter: 0
      });
    }

    cur.hostId = me.id;
    cur.scores[me.id] = cur.scores[me.id] ?? 0;

    return cur;
  });

  console.log("PLAYERS AFTER CREATE:", game.players);
  setTopStatus();

  // helpful UX
  alert(`Room created! Code: ${room}`);
}

async function hostStartRound() {
  console.log("Start round clicked");
  if (!isHost()) return;

  const qPerPlayer = clampNumber($("qPerPlayer").value, 1, 10);
  const order = $("revealOrder").value;

  const picked = pickQuestions(qPerPlayer);
  const players = game.players ?? [];
  console.log("Players:", game.players);

  const hostExists = players.some((p) => p.id === game.hostId);
  if (!hostExists) {
    alert("Host is missing from players. Fix room setup before starting.");
    return;
  }

  if (players.length < 2) {
    alert("Need at least 2 players to start.");
    return;
  }

  const queue = order === "random"
    ? shuffle(players.map(p => p.id))
    : players.map(p => p.id);

  game.gameId ??= createStableId();
  game.round = {
    id: createStableId(),
    qPerPlayer,
    questions: picked,
    submissions: [],
    submittedPlayerIds: [],
    revealQueue: queue,
    revealIndex: 0,
    locks: {},
    activePlayerIds: players.map(p => p.id),
    // shared marker for the currently selected winning answer (cleared each reveal/page)
    winningAnswerId: null,
    favoriteAnswerId: null,
    creativeAnswerId: null,
    // Avery Clause round state
    hurryVotes: {},
    hurryDeadlines: {},
    hurryExpirationResults: {},
    leftPlayerIds: [],
  };
  console.log("Round created:", game.round);

  game.phase = "answering";
  game.winnerId = null;
  hideWinnerOverlay();
  await writeGame();
}

async function hostBeginReveal() {
  if (beginRevealPending) return;
  if (!isHost() || !gameRef || !game?.round) {
    alert("The round is not ready to reveal. Please refresh and try again.");
    return;
  }

  const expectedGameId = game.gameId;
  const expectedRoundId = currentRoundId(game);
  const expectedRoom = me.room;
  const expectedRef = gameRef;
  let refusalReason = "The game changed before the reveal could begin. Please try again.";
  beginRevealPending = true;
  $("btnBeginReveal").disabled = true;

  try {
    const result = await runTransaction(expectedRef, current => {
      if (!current) {
        refusalReason = "The room is no longer available.";
        return;
      }
      if (current.hostId !== me.id) {
        refusalReason = "Only the host can begin the reveal.";
        return;
      }
      if (current.gameId !== expectedGameId ||
          currentRoundId(current) !== expectedRoundId) {
        refusalReason = "The round changed before the reveal could begin. Please refresh and try again.";
        return;
      }
      if (current.phase === "reveal") return current;
      if (current.phase !== "answering") {
        refusalReason = "The game is no longer waiting for submissions.";
        return;
      }

      const round = current.round;
      if (!Array.isArray(round.questions) || round.questions.length === 0) {
        refusalReason = "This round has no valid questions to reveal. Please return to the lobby and start a new round.";
        return;
      }
      const activeIds = activeRoundPlayerIds(round, current);
      if (activeIds.length === 0) {
        refusalReason = "There are no active players in this round.";
        return;
      }

      const submittedIds = new Set(
        Array.isArray(round.submittedPlayerIds) ? round.submittedPlayerIds : []
      );
      const submitted = activeIds.filter(id => submittedIds.has(id)).length;
      if (submitted < activeIds.length) {
        refusalReason = `Not everyone has finished yet (${submitted}/${activeIds.length}).`;
        return;
      }

      const playerIds = new Set(
        (Array.isArray(current.players) ? current.players : []).map(player => player.id)
      );
      const activePlayerIds = new Set(activeIds);
      const revealQueue = [];
      for (const playerId of Array.isArray(round.revealQueue) ? round.revealQueue : []) {
        if (playerIds.has(playerId) && activePlayerIds.has(playerId) &&
            !revealQueue.includes(playerId)) {
          revealQueue.push(playerId);
        }
      }
      for (const playerId of activeIds) {
        if (!revealQueue.includes(playerId)) revealQueue.push(playerId);
      }
      if (revealQueue.length === 0) {
        refusalReason = "No players are available to reveal. Please return to the lobby and start a new round.";
        return;
      }

      round.revealQueue = revealQueue;
      round.revealIndex = 0;
      if (!Array.isArray(round.submissions)) round.submissions = [];
      if (!round.locks || typeof round.locks !== "object" || Array.isArray(round.locks)) {
        round.locks = {};
      }
      try {
        assignRevealReactionCaptions(current, round, revealQueue[0]);
      } catch (err) {
        console.error("Could not initialize optional reveal reaction captions", err);
      }
      current.phase = "reveal";
      return current;
    });

    if (gameRef !== expectedRef || me.room !== expectedRoom) return;
    const updatedGame = result.snapshot.val();
    const transitioned = updatedGame?.phase === "reveal" &&
      updatedGame.gameId === expectedGameId &&
      currentRoundId(updatedGame) === expectedRoundId;
    if (!transitioned) {
      game = updatedGame ?? game;
      console.warn("Begin Reveal was not committed", {
        room: me.room,
        gameId: expectedGameId,
        roundId: expectedRoundId,
        phase: updatedGame?.phase,
        reason: refusalReason
      });
      alert(refusalReason);
      return;
    }

    game = updatedGame;
    showScreen("reveal");
    render();
  } catch (err) {
    if (gameRef !== expectedRef || me.room !== expectedRoom) return;
    console.error("Failed to begin reveal", {
      room: me.room,
      gameId: expectedGameId,
      roundId: expectedRoundId,
      phase: game?.phase
    }, err);
    alert("The reveal could not be started because the room update failed. Your answers are safe; check your connection and try again.");
  } finally {
    if (gameRef === expectedRef && me.room === expectedRoom) {
      beginRevealPending = false;
      if (game?.phase === "answering") renderWaiting();
    }
  }
}

async function hostNextReveal() {
  if (nextRevealPending || !isHost() || !gameRef || game?.phase !== "reveal" || !game.round) return;

  const expectedGameId = game.gameId;
  const expectedRoundId = currentRoundId(game);
  const expectedRoom = me.room;
  const expectedRef = gameRef;
  const expectedIndex = game.round.revealIndex ?? 0;
  const aboutId = currentRevealPlayerId();
  if (!aboutId) {
    console.error("Cannot advance reveal with an invalid reveal index", {
      room: me.room,
      gameId: expectedGameId,
      roundId: expectedRoundId,
      revealIndex: expectedIndex,
      revealQueueLength: Array.isArray(game.round.revealQueue)
        ? game.round.revealQueue.length
        : null
    });
    alert("The reveal state is incomplete. Please refresh and try again.");
    return;
  }

  let refusalReason = "The reveal changed before it could advance. Please try again.";
  nextRevealPending = true;
  $("btnNextReveal").disabled = true;
  try {
    const result = await runTransaction(expectedRef, current => {
      if (!current || current.hostId !== me.id ||
          current.gameId !== expectedGameId ||
          currentRoundId(current) !== expectedRoundId) {
        refusalReason = "The game or round changed before the reveal could advance.";
        return;
      }
      if (current.phase !== "reveal") {
        refusalReason = "The game is no longer in the reveal phase.";
        return;
      }

      const round = current.round;
      const queue = Array.isArray(round.revealQueue) ? round.revealQueue : [];
      const index = Number.isInteger(round.revealIndex) ? round.revealIndex : 0;
      if (index > expectedIndex) return current;
      if (index !== expectedIndex || queue[index] !== aboutId) {
        refusalReason = "The reveal page changed. Please refresh and try again.";
        return;
      }

      const pageSubs = (Array.isArray(round.submissions) ? round.submissions : [])
        .filter(submission => submission.aboutId === aboutId);
      const pageOwnerActive = activeRoundPlayerIds(round, current).includes(aboutId);
      if (pageSubs.length > 0 &&
          !round.locks?.[aboutId]?.resolved &&
          pageOwnerActive) {
        refusalReason = "Waiting for the page owner to lock in first.";
        return;
      }

      const nextIndex = index + 1;
      round.revealIndex = nextIndex;
      if (nextIndex >= queue.length) {
        current.phase = current.winnerId ? "gameover" : "score";
      } else {
        try {
          assignRevealReactionCaptions(current, round, queue[nextIndex]);
        } catch (err) {
          console.error("Could not initialize optional reveal reaction captions", err);
        }
      }
      return current;
    });

    if (gameRef !== expectedRef || me.room !== expectedRoom) return;
    const updatedGame = result.snapshot.val();
    const progressed = updatedGame?.gameId === expectedGameId &&
      currentRoundId(updatedGame) === expectedRoundId &&
      (updatedGame.phase === "score" ||
        updatedGame.phase === "gameover" ||
        (updatedGame.phase === "reveal" &&
          (updatedGame.round?.revealIndex ?? 0) > expectedIndex));
    if (!progressed) {
      game = updatedGame ?? game;
      console.warn("Reveal advance was not committed", {
        room: me.room,
        gameId: expectedGameId,
        roundId: expectedRoundId,
        revealIndex: updatedGame?.round?.revealIndex,
        phase: updatedGame?.phase,
        reason: refusalReason
      });
      alert(refusalReason);
      return;
    }

    game = updatedGame;
    showScreen(game.phase === "gameover" ? "gameover" : game.phase);
    render();
  } catch (err) {
    if (gameRef !== expectedRef || me.room !== expectedRoom) return;
    console.error("Failed to advance reveal", {
      room: me.room,
      gameId: expectedGameId,
      roundId: expectedRoundId,
      revealIndex: expectedIndex
    }, err);
    alert("The reveal could not advance because the room update failed. Please check your connection and try again.");
  } finally {
    if (gameRef === expectedRef && me.room === expectedRoom) {
      nextRevealPending = false;
      if (game?.phase === "reveal") renderReveal();
    }
  }
}

async function setPhase(phase) {
  if (!isHost()) return;
  game.phase = phase;
  await writeGame();
}

// ---------- Player Actions ----------
async function joinRoomAsPlayer() {
  const room = $("roomInput").value.trim().toUpperCase();
  const name = $("nameInput").value.trim();

  if (!room) return alert("Enter a room code");
  if (!name) return alert("Enter your name");
  const currentRoom = localStorage.getItem(ME_ROOM_KEY);
  if (currentRoom && currentRoom.toUpperCase() !== room) {
    return alert(`Leave room ${currentRoom} before joining another room.`);
  }

  me.role = "player";
  me.name = name;
  // persist room + name for reconnects
  localStorage.setItem(ME_ROOM_KEY, room);
  localStorage.setItem(ME_NAME_KEY, me.name);

  openRoom(room);

  // confirm room exists
  const snap = await get(ref(db, `rooms/${room}/game`));
  const data = snap.val();
  if (!data) {
    alert("Room not found.");
    leaveRoom(); // reset UI
    return;
  }

  // transaction: add player safely
  await runTransaction(ref(db, `rooms/${room}/game`), (cur) => {
    if (!cur) return cur;

    cur.players ??= [];
    cur.scores ??= {};

    console.log("Before join players:", cur.players);

    const existingPlayer = cur.players.find(p => p.id === me.id);
    if (existingPlayer) {
      existingPlayer.name = me.name;
      existingPlayer.roastMeter = existingPlayer.roastMeter ?? 0;
    } else {
      cur.players.push({
        id: me.id,
        name: me.name,
        joinedAt: Date.now(),
        roastMeter: 0
      });
    }

    cur.scores[me.id] = cur.scores[me.id] ?? 0;

    console.log("After join players:", cur.players);
    return cur;
  });

  removeInvitationRoomParam();
  setTopStatus();
}

async function leaveRoom() {
  beginRevealPending = false;
  nextRevealPending = false;
  if (gameRef && game?.round) {
    const gameId = game.gameId;
    const roundId = game.round.id ?? getRoundKey(game.round);
    try {
      await runTransaction(gameRef, cur => {
        if (cur?.gameId !== gameId) return cur;
        if (!cur?.round || (cur.round.id ?? getRoundKey(cur.round)) !== roundId) return cur;
        const players = Array.isArray(cur.players) ? cur.players : [];
        cur.round.activePlayerIds = Array.isArray(cur.round.activePlayerIds)
          ? cur.round.activePlayerIds
          : players.map(player => player.id);
        cur.round.leftPlayerIds = Array.isArray(cur.round.leftPlayerIds)
          ? cur.round.leftPlayerIds
          : [];
        if (!cur.round.leftPlayerIds.includes(me.id)) cur.round.leftPlayerIds.push(me.id);
        cur.round.activePlayerIds = cur.round.activePlayerIds.filter(id => id !== me.id);

        if (cur.phase !== "answering") return cur;

        cur.round.hurryVotes ??= {};
        cur.round.hurryDeadlines ??= {};
        delete cur.round.hurryDeadlines[me.id];

        const activeIds = cur.round.activePlayerIds.filter(id =>
          players.some(player => player.id === id) &&
          !cur.round.leftPlayerIds.includes(id)
        );
        const submittedIds = new Set(cur.round.submittedPlayerIds ?? []);
        const unansweredIds = activeIds.filter(id => !submittedIds.has(id));
        if (unansweredIds.length === 1 && !cur.round.hurryDeadlines[unansweredIds[0]]) {
          const targetId = unansweredIds[0];
          const eligibleIds = activeIds.filter(id => id !== targetId && submittedIds.has(id));
          const votes = cur.round.hurryVotes[targetId] ?? {};
          const count = Object.keys(votes)
            .filter(id => eligibleIds.includes(id) && votes[id]).length;
          if (count >= Math.floor(eligibleIds.length / 2) + 1) {
            cur.round.hurryDeadlines[targetId] = synchronizedNow() + HURRY_DURATION_MS;
          }
        }
        return cur;
      });
    } catch (err) {
      console.error("Failed to record player leaving the round", err);
      alert("Could not update the room before leaving. Please try again.");
      return false;
    }
  } else if (gameRef && game?.phase === "lobby" && me.role === "player") {
    try {
      await runTransaction(gameRef, cur => {
        if (!cur || cur.phase !== "lobby" || cur.hostId === me.id) return cur;
        cur.players = (Array.isArray(cur.players) ? cur.players : [])
          .filter(player => player.id !== me.id);
        if (cur.scores) delete cur.scores[me.id];
        return cur;
      });
    } catch (err) {
      console.error("Failed to remove player from the lobby", err);
      alert("Could not update the room before leaving. Please try again.");
      return false;
    }
  }

  clearHurryCountdownInterval();
  if (reactionCleanupInterval) clearInterval(reactionCleanupInterval);
  reactionCleanupInterval = null;
  if (reactionCooldownTimer) clearTimeout(reactionCooldownTimer);
  reactionCooldownTimer = null;
  clearReactionBubbles();
  reactionEventsInitialized = false;
  reactionEventContext = "";
  seenReactionEventIds.clear();
  localReactionCooldownUntil = 0;
  clearDraftAnswers();
  localStorage.removeItem(ME_ROOM_KEY);
  localStorage.removeItem(ME_NAME_KEY);
  if (unsubscribe) unsubscribe();
  unsubscribe = null;

  me.role = "none";
  me.name = "";
  me.room = "";
  game = null;
  gameRef = null;

  setTopStatus();
  showScreen("room");
  return true;
}

// Ensure a player entry exists (or is updated) for this persistent id
async function ensurePlayerPresence(room) {
  if (!room) return;
  try {
    await runTransaction(ref(db, `rooms/${room}/game`), (cur) => {
      if (!cur) return cur;
      cur.players ??= [];
      cur.scores ??= {};

      const exists = cur.players.some(p => p.id === me.id);
      if (!exists) {
        cur.players.push({ id: me.id, name: me.name || "", joinedAt: Date.now(), roastMeter: 0 });
        cur.scores[me.id] = cur.scores[me.id] ?? 0;
      } else {
        const p = cur.players.find(p => p.id === me.id);
        if (p && me.name) p.name = me.name;
      }

      return cur;
    });
  } catch (err) {
    console.warn("ensurePlayerPresence failed", err);
  }
}

// ---------- Submissions ----------
async function submitMyAnswers() {
  if (!game?.round) return;

  const activeDeadline = game.round.hurryDeadlines?.[me.id];
  if (activeDeadline && synchronizedNow() >= activeDeadline) {
    try {
      await submitPartialAnswers(me.id);
    } catch (err) {
      console.error("Failed to auto-submit expired Avery Clause", err);
      alert("Your answers could not be submitted yet. Please stay connected and try again.");
    }
    return;
  }

  const my = [];
  for (const q of (game.round.questions ?? [])) {
    const draft = draftAnswersByQid.get(q.id);
    const aboutId = draft?.aboutId;
    const text = draft?.text?.trim();
    if (!aboutId || !text) {
      return alert("Please fill every prompt before submitting.");
    }
    if (!(game.players ?? []).some(player => player.id === aboutId)) {
      return alert("Choose a valid player for every prompt.");
    }
    my.push({
      id: createStableId(),
      authorId: me.id,
      aboutId,
      questionId: q.id,
      text
    });
  }

  const roundId = game.round.id ?? getRoundKey(game.round);
  try {
    const result = await runTransaction(gameRef, cur => {
      if (!cur?.round || (cur.round.id ?? getRoundKey(cur.round)) !== roundId) return cur;
      if (cur.phase !== "answering") return cur;

      cur.round.submissions ??= [];
      cur.round.submittedPlayerIds ??= [];
      if (cur.round.submittedPlayerIds.includes(me.id)) return cur;
      cur.round.activePlayerIds ??= cur.players?.map(player => player.id) ?? [];
      cur.round.leftPlayerIds ??= [];
      if (!cur.round.activePlayerIds.includes(me.id) ||
          cur.round.leftPlayerIds.includes(me.id)) return cur;

      const deadline = cur.round.hurryDeadlines?.[me.id];
      if (deadline && synchronizedNow() >= deadline) return cur;

      cur.round.submissions.push(...my);
      cur.round.submittedPlayerIds.push(me.id);
      delete cur.round.hurryVotes?.[me.id];
      delete cur.round.hurryDeadlines?.[me.id];
      return cur;
    });

    if (result.snapshot.val()?.round?.submittedPlayerIds?.includes(me.id)) {
      clearDraftAnswers();
      return;
    }
    const latestRound = result.snapshot.val()?.round;
    const deadline = latestRound?.hurryDeadlines?.[me.id];
    if (latestRound && (latestRound.id ?? getRoundKey(latestRound)) === roundId &&
        deadline && synchronizedNow() >= deadline) {
      await submitPartialAnswers(me.id);
    }
  } catch (err) {
    console.error("Failed to submit answers", err);
    alert("Your answers could not be submitted. Please try again.");
  }
}

// ---------- Owner Selection Logic ----------
async function ownerSelectAnswer(submissionId) {
  // 🔒 Guard: only the reveal player (aboutId) may select answers, and only if
  // the page isn't already locked. Hosts and other players are blocked.
  const aboutId = currentRevealPlayerId();
  const expectedGameId = game?.gameId;
  const expectedRoundId = currentRoundId(game);
  const expectedRoom = me.room;
  const expectedRef = gameRef;
  const isLocked = !!game?.round?.locks?.[aboutId]?.resolved;

  const revealPlayer = game.players.find(p => p.id === aboutId);

  if (!revealPlayer || revealPlayer.id !== me.id || isLocked) {
    console.warn("Only the reveal player can select answers.");
    return;
  }

  // Get current shared selections
  const currentFav = game?.round?.favoriteAnswerId ?? null;
  const currentCre = game?.round?.creativeAnswerId ?? null;

  console.log(`ownerSelectAnswer: submissionId=${submissionId}, currentFav=${currentFav}, currentCre=${currentCre}`);

  let newFav = currentFav;
  let newCre = currentCre;

  if (currentFav === submissionId) {
    // unselect favorite
    newFav = null;
  } else if (currentCre === submissionId) {
    // unselect creative
    newCre = null;
  } else if (currentFav === null) {
    newFav = submissionId;
  } else if (currentCre === null) {
    newCre = submissionId;
  } else {
    // both set, reset and set favorite
    newFav = submissionId;
    newCre = null;
  }

  // Update shared state
  let updatedGame;
  try {
    const result = await runTransaction(expectedRef, cur => {
      if (!cur?.round) return cur;
      const r = cur.round;
      const currentAboutId = r.revealQueue?.[r.revealIndex ?? 0];
      if (cur.gameId !== expectedGameId ||
          currentRoundId(cur) !== expectedRoundId ||
          cur.phase !== "reveal" ||
          currentAboutId !== aboutId ||
          me.id !== aboutId ||
          !activeRoundPlayerIds(r, cur).includes(aboutId)) return cur;
      if (r.locks?.[aboutId]?.resolved) return cur;
      if (!(r.submissions ?? []).some(
        submission => submission.id === submissionId && submission.aboutId === aboutId
      )) return cur;
      r.favoriteAnswerId = newFav;
      r.creativeAnswerId = newCre;
      return cur;
    });
    updatedGame = result.snapshot.val();
  } catch (err) {
    console.error("Failed to save reveal selections", err);
    alert("Your selection could not be saved. Please check your connection and try again.");
    return;
  }

  if (gameRef !== expectedRef || me.room !== expectedRoom) return;
  const updatedRound = updatedGame?.round;
  if (updatedGame?.gameId !== expectedGameId ||
      currentRoundId(updatedGame) !== expectedRoundId ||
      updatedGame.phase !== "reveal" ||
      updatedRound?.favoriteAnswerId !== newFav ||
      updatedRound?.creativeAnswerId !== newCre) {
    game = updatedGame ?? game;
    render();
    return;
  }

  // Update local state
  favPickId = newFav;
  crePickId = newCre;

  // Update local copy
  if (game?.round) {
    game.round.favoriteAnswerId = newFav;
    game.round.creativeAnswerId = newCre;
  }

  // Re-render
  render();
}


// ---------- Roast Meter Logic ----------
async function increaseRoastMeter(playerId) {
  if (!game?.players) return;

  const player = game.players.find(p => p.id === playerId);
  if (!player) return;

  // 🔥 FIX: Do NOT increment here - the transaction in ownerLockIn() already incremented roastMeter
  // This function only checks if the player reached 10 and triggers game over
  // The actual increment happens in the transaction within ownerLockIn()

  // Check if reached 10 (Roast Champion)
  if (player.roastMeter >= 10) {
    if (!game.winnerId) {
      game.winnerId = playerId;
    }
    return true;
  }

  return false;
}

// ---------- Owner Lock-In ----------
async function ownerLockIn() {
  if (!game?.round) return;

  // 🔥 FIX: Only the reveal player should update scores to prevent duplicate scoring
  const aboutId = currentRevealPlayerId();
  if (me.id !== aboutId) return;
  const expectedGameId = game.gameId;
  const expectedRoundId = currentRoundId(game);
  const expectedRoom = me.room;
  const expectedRef = gameRef;

  const favoriteSubmissionId = favPickId;
  const creativeSubmissionId = crePickId;

  console.log(`ownerLockIn: favoriteSubmissionId=${favoriteSubmissionId}, creativeSubmissionId=${creativeSubmissionId}`);

  // determine how many answers are on this page so we can relax the rules
  const subs = (game.round.submissions ?? []).filter(s => s.aboutId === aboutId);
  const answerCount = subs.length;

  if (!favoriteSubmissionId || (answerCount > 1 && !creativeSubmissionId)) {
    // message varies depending on count
    const msg = answerCount === 1
      ? "Pick a favorite submission."
      : "Pick a favorite and a creative submission.";
    return alert(msg);
  }

  let favAuthorId = null;
  let creAuthorId = null;

  console.log("ownerLockIn: Starting transaction");
  let result;
  try {
    result = await runTransaction(expectedRef, (cur) => {
      if (!cur?.round) return cur;

      const r = cur.round;
      r.locks ??= {};
      cur.scores ??= {};

      if (cur.gameId !== expectedGameId ||
          currentRoundId(cur) !== expectedRoundId ||
          cur.phase !== "reveal" ||
          r.revealQueue?.[r.revealIndex ?? 0] !== aboutId ||
          !activeRoundPlayerIds(r, cur).includes(aboutId)) return cur;

      if (r.locks[aboutId]?.resolved) return cur;
      if (me.id !== aboutId) return cur;

      const fav = (r.submissions ?? []).find(s => s.id === favoriteSubmissionId);
      const creative = creativeSubmissionId
        ? (r.submissions ?? []).find(s => s.id === creativeSubmissionId)
        : null;
      const subsInside = (r.submissions ?? []).filter(s => s.aboutId === aboutId);
      const answerCountInside = subsInside.length;
      if (!fav || fav.aboutId !== aboutId ||
          (answerCountInside > 1 && (!creative || creative.aboutId !== aboutId))) return cur;

      const favPlayer = cur.players.find(p => p.id === fav.authorId);
      if (favPlayer && fav.authorId !== aboutId) {
        favPlayer.roastMeter = (favPlayer.roastMeter ?? 0) + 1;
        favAuthorId = fav.authorId;

        if (favPlayer.roastMeter >= 10 && !cur.winnerId) {
          cur.winnerId = favPlayer.id;
        }
      }

      if (creative) {
        const crePlayer = cur.players.find(p => p.id === creative.authorId);
        if (crePlayer && creative.authorId !== aboutId) {
          crePlayer.roastMeter = (crePlayer.roastMeter ?? 0) + 1;
          creAuthorId = creative.authorId;

          if (crePlayer.roastMeter >= 10 && !cur.winnerId) {
            cur.winnerId = crePlayer.id;
          }
        }
      }

      r.locks[aboutId] = {
        favoriteSubmissionId,
        creativeSubmissionId,
        resolved: true
      };

      return cur;
    });
  } catch (err) {
    if (gameRef !== expectedRef || me.room !== expectedRoom) return;
    console.error("Failed to lock in reveal selections", {
      room: me.room,
      gameId: expectedGameId,
      roundId: expectedRoundId,
      aboutId
    }, err);
    alert("The selections could not be locked in. Please check your connection and try again.");
    return;
  }

  if (gameRef !== expectedRef || me.room !== expectedRoom) return;

  console.log("ownerLockIn: Transaction completed");
  const updatedGame = result.snapshot.val();
  const lock = updatedGame?.round?.locks?.[aboutId];
  if (!lock?.resolved ||
      lock.favoriteSubmissionId !== favoriteSubmissionId ||
      (lock.creativeSubmissionId ?? null) !== (creativeSubmissionId ?? null)) {
    game = updatedGame ?? game;
    console.warn("Reveal selections were not locked", {
      room: me.room,
      gameId: expectedGameId,
      roundId: expectedRoundId,
      aboutId
    });
    alert("The reveal state changed before your selections were saved. Please review the page and try again.");
    render();
    return;
  }
  game = updatedGame;

  // ✅ After transaction, increment roast meters and check for winner
  if (favAuthorId) {
    const gameOver = await increaseRoastMeter(favAuthorId);
    if (gameOver) {
      game.round.favoriteAnswerId = null;
      game.round.creativeAnswerId = null;
      return; // Game over, stop processing
    }
  }

  if (creAuthorId && creAuthorId !== favAuthorId) {
    const gameOver = await increaseRoastMeter(creAuthorId);
    if (gameOver) {
      game.round.favoriteAnswerId = null;
      game.round.creativeAnswerId = null;
      return; // Game over, stop processing
    }
  }

  // ✅ Reset local UI state AFTER transaction completes
  game.round.favoriteAnswerId = null;
  game.round.creativeAnswerId = null;
  favPickId = null;
  crePickId = null;

  // 🔥 Immediately render to show highlights for all clients (including host)
  render();
}

function renderReveal() {
  if (!game?.round) return;

  const r = game.round;
  const aboutId = currentRevealPlayerId();
  if (!aboutId) return;

  // Set local selection state from shared Firebase state
  favPickId = r.favoriteAnswerId ?? null;
  crePickId = r.creativeAnswerId ?? null;

  const isLocked = !!r.locks?.[aboutId]?.resolved;
  // only the reveal player may pick and only before the page is locked
  const revealPlayer = game.players.find(p => p.id === aboutId);
  const canPick = revealPlayer && revealPlayer.id === me.id && !isLocked;
  // (debugging left intact if needed)
  console.log(`renderReveal: me.id=${me.id}, aboutId=${aboutId}`);
  console.log({ meId: me.id, revealId: aboutId, locked: isLocked, canPick });

  if (isHost()) {
    const locked = r.locks?.[aboutId]?.resolved;
    // enable for host if either page is locked or there are no submissions
    const noSubs = (r.submissions ?? []).filter(s => s.aboutId === aboutId).length === 0;
    const pageOwnerActive = activeRoundPlayerIds(r).includes(aboutId);
    $("btnNextReveal").disabled =
      nextRevealPending || !(locked || noSubs || !pageOwnerActive);
  }

  const aboutPlayer = game.players.find(p => p.id === aboutId);
  $("revealName").textContent = aboutPlayer?.name ?? "—";

  const list = $("revealList");
  const activeElement = document.activeElement;
  const activeReactionControls = list.contains(activeElement)
    ? activeElement.closest(".reactionControls")
    : null;
  const activeAnswerId = activeReactionControls?.dataset.answerId ?? null;
  const activeOptionIndex = activeReactionControls && activeElement.classList.contains("reactionOption")
    ? [...activeReactionControls.querySelectorAll(".reactionOption")].indexOf(activeElement)
    : -1;
  const openAnswerId = game.phase === "reveal"
    ? openReactionControls?.dataset.answerId ?? null
    : null;
  closeReactionMenu();
  const activeBubbles = new Map();
  for (const bubble of list.querySelectorAll(".reactionBubble")) {
    const answerId = bubble.dataset.answerId;
    if (!activeBubbles.has(answerId)) activeBubbles.set(answerId, []);
    const animation = bubble.getAnimations()[0];
    const currentTime = animation?.currentTime;
    animation?.pause();
    activeBubbles.get(answerId).push({ bubble, currentTime });
    bubble.remove();
  }
  list.innerHTML = "";

   // Only answers ABOUT this player
  const subs = (r.submissions ?? []).filter(s => s.aboutId === aboutId);
  const qById = new Map((r.questions ?? []).map(q => [q.id, q]));

  // If only one submission exists and I'm the reveal player, preselect it as the favorite
  if (subs.length === 1 && me.id === aboutId) {
    favPickId = subs[0].id;
    // note: we don't persist to Firebase here; the local state ensures the button
    // enables immediately and the selection is visible to the current client.
  }

  // If there are no answers for this player, show a message and adjust controls
  if (subs.length === 0) {
    list.innerHTML = `
      <p class="hint">No answers were submitted for this player.</p>
    `;

    // owner actions should be hidden regardless of owner status
    $("ownerActions").classList.add("hidden");

    // result panel should not show anything
    $("revealResult").classList.add("hidden");
    $("resultText").textContent = "—";

    // enable next button for host (skip lock requirement)
    if (isHost()) {
      $("btnNextReveal").disabled = nextRevealPending;
    }

    // nothing else to render
    return;
  }

  const grouped = {};

  subs.forEach(s => {
    if (!grouped[s.questionId]) {
      grouped[s.questionId] = [];
    }
    grouped[s.questionId].push(s);
  });

  Object.entries(grouped).forEach(([questionId, answers]) => {

    const q = qById.get(questionId);

    const groupDiv = document.createElement("div");
    groupDiv.className = "questionGroup";

    const title = document.createElement("div");
    title.className = "questionTitle qColor-" + (q?.color?.toLowerCase() ?? "red");
    title.textContent = `${q?.color ?? "Prompt"} — ${q?.text ?? ""}`;

    groupDiv.appendChild(title);

    answers.forEach(s => {

      const block = document.createElement("div");

      block.className = "answerBlock";
      block.dataset.submissionId = s.id;

      block.innerHTML = `
  <div class="answerText">${escapeHtml(s.text)}</div>
`;

      if (canPick) {
  block.style.cursor = "pointer";

  const handleSelect = (e) => {
    e.preventDefault();
    ownerSelectAnswer(s.id);
  };

  block.addEventListener("pointerdown", handleSelect);
}

      const reactionTarget = {
        targetType: "answer",
        questionId: s.questionId,
        revealGroupId: aboutId,
        answerId: s.id
      };
      if (isReactionTargetVisible(game, {
        ...reactionTarget,
        gameId: game.gameId ?? me.room,
        roundId: currentRoundId(game)
      }, me.id)) {
        const footer = document.createElement("div");
        footer.className = "answerReactionFooter";
        footer.append(
          createReactionSummary(s, aboutId),
          createReactionControls({
            ...reactionTarget,
            captionId: r.answerReactionCaptionIds?.[`${aboutId}-${questionId}`]
          })
        );
        block.appendChild(footer);
      }

      for (const { bubble, currentTime } of activeBubbles.get(s.id) ?? []) {
        block.appendChild(bubble);
        const animation = bubble.getAnimations()[0];
        if (animation && Number.isFinite(currentTime)) animation.currentTime = currentTime;
        animation?.play();
      }

      groupDiv.appendChild(block);

    });

    list.appendChild(groupDiv);

  });
  if (openAnswerId) {
    const openBlock = [...list.querySelectorAll(".answerBlock")]
      .find(block => block.dataset.submissionId === openAnswerId);
    const controls = openBlock?.querySelector(".reactionControls");
    if (controls) openReactionMenu(controls);
  }
  if (activeAnswerId) {
    const activeBlock = [...list.querySelectorAll(".answerBlock")]
      .find(block => block.dataset.submissionId === activeAnswerId);
    const controls = activeBlock?.querySelector(".reactionControls");
    const focusedControl = openAnswerId && activeOptionIndex >= 0
      ? controls?.querySelectorAll(".reactionOption")[activeOptionIndex]
      : controls?.querySelector(".reactionTrigger");
    focusedControl?.focus({ preventScroll: true });
  }

  // highlight the shared winning answer if one has been recorded
  const winId = r.winningAnswerId;
  if (winId) {
    const blocks = list.querySelectorAll('.answerBlock');
    blocks.forEach(block => {
      const sid = block.dataset.submissionId;
      if (sid === winId) {
        block.classList.add('winningAnswer');
      } else {
        block.classList.remove('winningAnswer');
      }
    });
  }

  // highlight favorite and creative selections (use local picks if available so auto-selection shows up)
  const favId = favPickId ?? r.favoriteAnswerId;
  const creId = crePickId ?? r.creativeAnswerId;
  const blocks = list.querySelectorAll('.answerBlock');
  blocks.forEach(block => {
    const sid = block.dataset.submissionId;
    if (sid === favId) {
      block.classList.add('pickedFav');
    } else {
      block.classList.remove('pickedFav');
    }
    if (sid === creId) {
      block.classList.add('pickedCreative');
    } else {
      block.classList.remove('pickedCreative');
    }
  });

  // If this page is locked, mark the winning submissions for everyone (no names)
  const lock = r.locks?.[aboutId];
  if (lock?.resolved) {
    const lockFavId = lock.favoriteSubmissionId;
    const lockCreId = lock.creativeSubmissionId;

    blocks.forEach(block => {
      const sid = block.dataset.submissionId;

      // remove any existing inline badges we might have added previously
      const prev = block.querySelectorAll('.winnerBadge');
      prev.forEach(n => n.remove());

      if (sid === lockFavId) {
        block.classList.add('pickedFav');
        const span = document.createElement('span');
        span.className = 'winnerBadge';
        span.textContent = '⭐ Favorite';
        block.appendChild(span);
      }

      if (sid === lockCreId) {
        block.classList.add('pickedCreative');
        const span = document.createElement('span');
        span.className = 'winnerBadge';
        span.textContent = '🎨 Most Creative';
        block.appendChild(span);
      }
    });
  }

  // Owner controls visibility - hide for everyone except the reveal player
  // (locked state doesn't affect visibility here; only the correct player sees it)
  $("ownerActions").classList.toggle("hidden", !canPick);

  // Update owner action labels and button
  if (canPick) {
    const favSub = r.submissions.find(s => s.id === favPickId);
    const creSub = r.submissions.find(s => s.id === crePickId);
    $("favPickLabel").textContent = favSub ? truncate(favSub.text, 50) : "—";
    $("crePickLabel").textContent = creSub ? truncate(creSub.text, 50) : "—";

    // button enabled logic varies based on number of answers
    const answerCount = subs.length;
    if (answerCount === 1) {
      $("btnLockIn").disabled = !favPickId;
    } else {
      $("btnLockIn").disabled = !(favPickId && crePickId);
    }
  }

 // Result display
  const lock2 = r.locks?.[aboutId];
  const resultPanel = $("revealResult");

  if (lock2?.resolved) {
    const fav = r.submissions.find(s => s.id === lock2.favoriteSubmissionId);
    const creative = r.submissions.find(s => s.id === lock2.creativeSubmissionId);
    const answerCount = subs.length;

    let message = "";

    if (fav) {
      message += `⭐ Favorite: ${truncate(fav.text, 200)}\n`;
    } else {
      message += `⭐ Favorite selected\n`;
    }

    if (creative) {
      message += `🎨 Most Creative: ${truncate(creative.text, 200)}\n`;
    } else if (answerCount > 1) {
      // only show generic creative message when there was more than one answer
      message += `🎨 Most Creative selected\n`;
    }

    if (fav?.authorId === me.id || creative?.authorId === me.id) {
      message += `\nYou earned point(s)! 🎉`;
    }

    $("resultText").textContent = message;
    resultPanel.classList.remove("hidden");
  } else {
    resultPanel.classList.add("hidden");
    $("resultText").textContent = "—";
  }
}
function renderLobby() {
  if (!game) return;

  const ul = $("playerList");
  ul.innerHTML = "";

  game.players
    .slice()
    .sort((a, b) => a.joinedAt - b.joinedAt)
    .forEach((p, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${idx + 1}. ${escapeHtml(p.name)}</span>`;
      ul.appendChild(li);
    });
}

function renderInvitationPanel() {
  const panel = $("invitationPanel");
  if (!panel) return;

  const visible = game?.phase === "lobby" && isHost();
  panel.classList.toggle("hidden", !visible);
  if (!visible) return;

  void ensureHostInvitationState();
  const selected = INVITATION_ROASTS.find(
    roast => roast.id === game?.invitation?.selectedRoastId
  );
  const invitationUrl = me.room ? buildInvitationUrl(me.room) : "";

  $("invitationRoomCode").textContent = me.room || "—";
  $("invitationRoast").textContent = selected?.text ?? "Preparing your invitation roast…";
  const link = $("invitationUrl");
  link.href = invitationUrl || "#";
  link.textContent = invitationUrl || "Preparing invitation link…";
  const invitationMessage = getInvitationMessage();
  const messageText = $("invitationMessageText");
  if (messageText.value !== invitationMessage) {
    messageText.value = invitationMessage;
  }
}

function renderAnswering() {
  if (!game?.round) return;
  if (game.phase !== "answering") return;

  const r = game.round;
  const grid = $("questionGrid");

  const roundKey = getRoundKey(r);

  const isBeingHurried = !r.submittedPlayerIds?.includes(me.id) &&
    !!r.hurryDeadlines?.[me.id];
  const hurryLabel = $("hurryWarning");
  if (hurryLabel) {
    hurryLabel.classList.toggle("hidden", !isBeingHurried);
    if (isBeingHurried) {
      $("hurryRemaining").textContent = formatHurryCountdown(r.hurryDeadlines[me.id]);
    }
  }

  if (answeringUiRoundKey === roundKey) {
    return;
  }

  if (draftStorageKey && draftStorageKey !== getDraftStorageKey(r)) {
    localStorage.removeItem(draftStorageKey);
  }
  answeringUiRoundKey = roundKey;
  loadDraftAnswers(r);

  grid.innerHTML = "";

  const targetOptions = game.players
    .map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`)
    .join("");

  r.questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "qCard";
    div.setAttribute("data-qblock", "true");
    div.setAttribute("data-questionid", q.id);

    const questionColor = typeof q.color === "string" &&
      q.color.trim() &&
      !["undefined", "null"].includes(q.color.trim().toLowerCase())
      ? `<span class="badge">${escapeHtml(q.color.trim())}</span>`
      : "";
    const questionText = typeof q.text === "string" ? q.text : "";
    div.innerHTML = `
      <div class="qMeta">
        <strong>Prompt ${i + 1}</strong>
        ${questionColor}
      </div>
      <p>${escapeHtml(questionText)}</p>

      <label class="field">
        <span>Answer about</span>
        <select>${targetOptions}</select>
      </label>

      <label class="field">
        <span>Anonymous answer</span>
        <textarea placeholder="Type your answer…"></textarea>
      </label>
    `;

    const select = div.querySelector("select");
    const textarea = div.querySelector("textarea");
    const savedDraft = draftAnswersByQid.get(q.id);
    const selectedAboutId = (game.players ?? []).some(player => player.id === savedDraft?.aboutId)
      ? savedDraft.aboutId
      : select.value;
    select.value = selectedAboutId;
    textarea.value = typeof savedDraft?.text === "string" ? savedDraft.text : "";
    draftAnswersByQid.set(q.id, { aboutId: select.value, text: textarea.value });

    select.addEventListener("change", () => {
      const cur = draftAnswersByQid.get(q.id) ?? { aboutId: "", text: "" };
      const deadline = game?.round?.hurryDeadlines?.[me.id];
      if (deadline && synchronizedNow() >= deadline) {
        select.value = cur.aboutId;
        updateAnswerEditingState();
        return;
      }
      cur.aboutId = select.value;
      draftAnswersByQid.set(q.id, cur);
      persistDraftAnswers();
    });

    textarea.addEventListener("input", () => {
      const cur = draftAnswersByQid.get(q.id) ?? { aboutId: "", text: "" };
      const deadline = game?.round?.hurryDeadlines?.[me.id];
      if (deadline && synchronizedNow() >= deadline) {
        textarea.value = cur.text;
        updateAnswerEditingState();
        return;
      }
      cur.text = textarea.value;
      draftAnswersByQid.set(q.id, cur);
      persistDraftAnswers();
    });

    grid.appendChild(div);
  });
}


let hurryCountdownInterval = null;
let hurryCountdownKey = null;
const pendingHurryFinalizations = new Set();

function requiredHurryVotes(targetId) {
  const eligibleVoters = eligibleHurryVoters(targetId);
  return Math.floor(eligibleVoters.length / 2) + 1;
}

function hasSubmitted() {
  return !!game?.round?.submittedPlayerIds?.includes(me.id);
}

function clearHurryCountdownInterval() {
  if (hurryCountdownInterval) {
    clearInterval(hurryCountdownInterval);
    hurryCountdownInterval = null;
  }
  hurryCountdownKey = null;
}

function watchHurryCountdown() {
  if (game?.phase !== "answering" || !game?.round) {
    clearHurryCountdownInterval();
    return;
  }

  const targetId = activeRoundPlayerIds().find(id =>
    !game.round.submittedPlayerIds?.includes(id) && game.round.hurryDeadlines?.[id]
  );
  const deadline = targetId ? game.round.hurryDeadlines[targetId] : null;
  if (!deadline) {
    clearHurryCountdownInterval();
    return;
  }

  const roundId = game.round.id ?? getRoundKey(game.round);
  const timerKey = `${roundId}:${targetId}:${deadline}`;
  const update = () => {
    if (!game?.round || (game.round.id ?? getRoundKey(game.round)) !== roundId) {
      clearHurryCountdownInterval();
      return;
    }

    document.querySelectorAll("[data-hurry-countdown]").forEach(label => {
      label.textContent = formatHurryCountdown(deadline);
    });
    const graceStarted = synchronizedNow() >= deadline;
    document.querySelectorAll("[data-hurry-grace]").forEach(grace => {
      grace.classList.toggle(
        "hidden",
        !graceStarted || synchronizedNow() >= deadline + HURRY_GRACE_PERIOD_MS
      );
      const label = grace.querySelector("[data-hurry-grace-countdown]");
      if (label) {
        label.textContent = formatHurryCountdown(deadline + HURRY_GRACE_PERIOD_MS);
      }
    });
    updateAnswerEditingState();

    if (synchronizedNow() >= deadline && me.id === targetId) {
      const finalizationKey = `${roundId}:${targetId}`;
      if (!pendingHurryFinalizations.has(finalizationKey)) {
        pendingHurryFinalizations.add(finalizationKey);
        submitPartialAnswers(targetId)
          .catch(err => console.error("Failed to auto-submit expired Avery Clause", err))
          .finally(() => pendingHurryFinalizations.delete(finalizationKey));
      }
    } else if (
      isHost() &&
      synchronizedNow() >= deadline + HURRY_GRACE_PERIOD_MS
    ) {
      const finalizationKey = `${roundId}:${targetId}`;
      if (!pendingHurryFinalizations.has(finalizationKey)) {
        pendingHurryFinalizations.add(finalizationKey);
        finalizeExpiredHurryAsHost(targetId, roundId)
          .catch(err => console.error("Failed to finalize disconnected Avery Clause player", err))
          .finally(() => pendingHurryFinalizations.delete(finalizationKey));
      }
    }
  };

  if (hurryCountdownKey === timerKey && hurryCountdownInterval) {
    update();
    return;
  }
  clearHurryCountdownInterval();
  hurryCountdownKey = timerKey;
  update();
  hurryCountdownInterval = setInterval(update, 1000);
}

function getHurryVoteCount(targetId) {
  const eligibleIds = new Set(eligibleHurryVoters(targetId));
  const votes = game?.round?.hurryVotes?.[targetId] ?? {};
  return Object.keys(votes).filter(id => eligibleIds.has(id) && votes[id]).length;
}

function hasVotedHurryThisRound(playerId) {
  const allVotes = Object.values(game?.round?.hurryVotes ?? {});
  return allVotes.some(votes =>
    votes && typeof votes === "object" && !!votes[playerId]
  );
}

function voteHurry(targetId) {
  if (!game?.round) return;
  const roundId = game.round.id ?? getRoundKey(game.round);

  runTransaction(gameRef, cur => {
    if (!cur?.round || (cur.round.id ?? getRoundKey(cur.round)) !== roundId) return cur;
    if (cur.phase !== "answering") return cur;

    cur.round.submittedPlayerIds ??= [];
    cur.round.leftPlayerIds ??= [];
    cur.round.activePlayerIds ??= cur.players?.map(player => player.id) ?? [];
    const players = new Set((cur.players ?? []).map(player => player.id));
    const leftIds = new Set(cur.round.leftPlayerIds);
    const activeIds = cur.round.activePlayerIds.filter(id => players.has(id) && !leftIds.has(id));
    const submittedIds = new Set(cur.round.submittedPlayerIds);
    const unansweredIds = activeIds.filter(id => !submittedIds.has(id));
    if (unansweredIds.length !== 1 || unansweredIds[0] !== targetId) return cur;
    if (targetId === me.id || !submittedIds.has(me.id)) return cur;
    if (!activeIds.includes(me.id) || cur.round.hurryDeadlines?.[targetId]) return cur;

    const eligibleIds = activeIds.filter(id => id !== targetId && submittedIds.has(id));
    if (!eligibleIds.includes(me.id)) return cur;

    cur.round.hurryVotes ??= {};
    const alreadyVotedThisRound = Object.values(cur.round.hurryVotes).some(votes =>
      votes && typeof votes === "object" && !!votes[me.id]
    );
    if (alreadyVotedThisRound) return cur;

    const storedVotes = cur.round.hurryVotes[targetId];
    const votesForTarget = storedVotes && typeof storedVotes === "object" &&
      !Array.isArray(storedVotes) ? storedVotes : {};
    if (votesForTarget[me.id]) return cur;
    votesForTarget[me.id] = true;
    cur.round.hurryVotes[targetId] = votesForTarget;

    const count = Object.keys(votesForTarget)
      .filter(id => eligibleIds.includes(id) && votesForTarget[id]).length;
    const required = Math.floor(eligibleIds.length / 2) + 1;
    if (count >= required) {
      cur.round.hurryDeadlines ??= {};
      if (!cur.round.hurryDeadlines[targetId]) {
        cur.round.hurryDeadlines[targetId] = synchronizedNow() + HURRY_DURATION_MS;
      }
    }
    return cur;
  }).catch(err => {
    console.error("Failed to invoke the Avery Clause", err);
  });
}

async function submitPartialAnswers(targetId) {
  if (!game?.round || !game.round.questions || me.id !== targetId) return;

  const roundId = game.round.id ?? getRoundKey(game.round);
  const validPlayerIds = new Set((game.players ?? []).map(player => player.id));
  const partial = [];
  for (const q of game.round.questions) {
    const draft = draftAnswersByQid.get(q.id);
    const text = draft?.text?.trim();
    const aboutId = draft?.aboutId;
    if (!text || !aboutId || !validPlayerIds.has(aboutId)) continue;
    partial.push({
      id: createStableId(),
      authorId: me.id,
      aboutId,
      questionId: q.id,
      text
    });
  }

  const result = await runTransaction(gameRef, cur => {
    if (!cur?.round || (cur.round.id ?? getRoundKey(cur.round)) !== roundId) return cur;
    if (cur.phase !== "answering") return cur;

    cur.round.submissions ??= [];
    cur.round.submittedPlayerIds ??= [];
    cur.round.hurryVotes ??= {};
    cur.round.hurryDeadlines ??= {};
    cur.round.hurryExpirationResults ??= {};
    if (cur.round.submittedPlayerIds.includes(targetId)) return cur;
    cur.round.leftPlayerIds ??= [];
    cur.round.activePlayerIds ??= cur.players?.map(player => player.id) ?? [];
    const activeIds = cur.round.activePlayerIds.filter(id =>
      (cur.players ?? []).some(player => player.id === id) &&
      !cur.round.leftPlayerIds.includes(id)
    );
    if (!activeIds.includes(targetId)) return cur;
    const submittedIds = new Set(cur.round.submittedPlayerIds);
    const unansweredIds = activeIds.filter(id => !submittedIds.has(id));
    if (unansweredIds.length !== 1 || unansweredIds[0] !== targetId) return cur;
    const deadline = cur.round.hurryDeadlines[targetId];
    if (!deadline || synchronizedNow() < deadline) return cur;
    if (cur.round.hurryExpirationResults[targetId]?.roundId === roundId) return cur;

    cur.round.submissions.push(...partial);
    cur.round.submittedPlayerIds.push(targetId);
    const roast = selectExpirationRoast(cur);
    cur.round.hurryExpirationResults[targetId] = {
      roundId,
      roastId: roast.id,
      answersSubmitted: true
    };

    return cur;
  });

  const updatedRound = result.snapshot.val()?.round;
  if (updatedRound?.hurryExpirationResults?.[targetId]?.roundId === roundId &&
      updatedRound.submittedPlayerIds?.includes(targetId)) {
    clearDraftAnswers();
  }
}

function scheduleHurryTimeouts() {
  watchHurryCountdown();
}

async function finalizeExpiredHurryAsHost(targetId, roundId) {
  if (!isHost() || !gameRef || me.id === targetId) return;

  await runTransaction(gameRef, cur => {
    if (!cur?.round || (cur.round.id ?? getRoundKey(cur.round)) !== roundId) return cur;
    if (cur.phase !== "answering" || cur.hostId !== me.id) return cur;

    cur.round.submittedPlayerIds ??= [];
    cur.round.leftPlayerIds ??= [];
    cur.round.activePlayerIds ??= cur.players?.map(player => player.id) ?? [];
    cur.round.hurryDeadlines ??= {};
    cur.round.hurryExpirationResults ??= {};
    if (cur.round.submittedPlayerIds.includes(targetId)) return cur;

    const players = new Set((cur.players ?? []).map(player => player.id));
    const activeIds = cur.round.activePlayerIds.filter(id =>
      players.has(id) && !cur.round.leftPlayerIds.includes(id)
    );
    const submittedIds = new Set(cur.round.submittedPlayerIds);
    const unansweredIds = activeIds.filter(id => !submittedIds.has(id));
    if (unansweredIds.length !== 1 || unansweredIds[0] !== targetId) return cur;
    if (!activeIds.includes(me.id) || !submittedIds.has(me.id)) return cur;

    const deadline = cur.round.hurryDeadlines[targetId];
    if (!deadline || synchronizedNow() < deadline + HURRY_GRACE_PERIOD_MS) return cur;
    if (cur.round.hurryExpirationResults[targetId]?.roundId === roundId) return cur;

    // The host cannot access the target's local drafts, so keep submissions untouched.
    cur.round.submittedPlayerIds.push(targetId);
    const roast = selectExpirationRoast(cur);
    cur.round.hurryExpirationResults[targetId] = {
      roundId,
      roastId: roast.id,
      answersSubmitted: false
    };
    return cur;
  });
}

function renderWaiting() {
  if (!game?.round) return;

  const activeIds = activeRoundPlayerIds();
  const submittedIds = new Set(game.round.submittedPlayerIds ?? []);
  const submitted = activeIds.filter(id => submittedIds.has(id)).length;
  const total = activeIds.length;
  const targetId = hurryTargetId();
  const eligibleVoters = targetId ? eligibleHurryVoters(targetId) : [];
  const showHurry = game.phase === "answering" && !!targetId &&
    eligibleVoters.includes(me.id);

  $("submittedCount").textContent = submitted;
  $("totalCount").textContent = total;

  const progressPercent = total > 0 ? Math.round((submitted / total) * 100) : 0;
  const progress = document.querySelector(".submissionProgress");
  progress.setAttribute("aria-valuenow", String(progressPercent));
  $("submissionProgressFill").style.width = `${progressPercent}%`;

  const playersById = new Map((game.players ?? []).map(player => [player.id, player]));
  const statusList = $("playerSubmissionStatus");
  statusList.innerHTML = "";
  activeIds.forEach(playerId => {
    const player = playersById.get(playerId);
    if (!player) return;

    const expiration = game.round.hurryExpirationResults?.[playerId];
    const expiredWithoutSubmission =
      expiration?.roundId === (game.round.id ?? getRoundKey(game.round)) &&
      expiration.answersSubmitted !== true;
    const status = expiredWithoutSubmission
      ? { text: "Time Expired", className: "timeExpired" }
      : submittedIds.has(playerId)
        ? { text: "✓ Submitted", className: "submissionComplete" }
        : { text: "✍️ Still Writing...", className: "submissionPending" };

    const item = document.createElement("li");
    item.className = "submissionStatusRow";
    const name = document.createElement("span");
    name.className = "submissionPlayerName";
    name.textContent = player.name || "Player";
    const label = document.createElement("span");
    label.className = `submissionStatus ${status.className}`;
    label.textContent = status.text;
    item.append(name, label);
    statusList.appendChild(item);
  });

  $("hostControlsWait").classList.toggle("hidden", !isHost());
  $("btnBeginReveal").disabled =
    beginRevealPending || total === 0 || !(isHost() && submitted >= total);

  $("hurryUpPanel").classList.toggle("hidden", !showHurry);

  const hurryList = $("hurryUpList");
  hurryList.innerHTML = "";

  if (showHurry) {
    const votes = getHurryVoteCount(targetId);
    const required = requiredHurryVotes(targetId);
    const deadline = game.round.hurryDeadlines?.[targetId];
    const alreadyVoted = hasVotedHurryThisRound(me.id);
    const block = document.createElement("div");
    block.className = "answerBlock averyVoteCard";
    block.innerHTML = `
      <h3>Someone's Pulling an Avery...</h3>
      <p class="hint">Everyone else has finished. We're starting to wonder if they're writing a dissertation.</p>
      <div class="hint">Votes: ${votes} / ${required}</div>
      ${deadline
        ? `<p class="averyCountdownLine">Countdown: <strong data-hurry-countdown>${formatHurryCountdown(deadline)}</strong></p>`
        : `<p class="hint">Waiting for a majority vote...</p>`}
      ${deadline
        ? `<p class="hint hidden" data-hurry-grace>Reconnection grace: <strong data-hurry-grace-countdown>0:15</strong></p>`
        : ""}
      <div class="row averyVoteActions">
        ${deadline ? "" : `<button class="primary" ${alreadyVoted ? "disabled" : ""}>
          ${alreadyVoted ? "✓ Vote Cast" : "Invoke the Avery Clause"}
        </button>`}
      </div>
    `;

    const btn = block.querySelector("button");
    if (btn) btn.addEventListener("click", () => voteHurry(targetId));
    hurryList.appendChild(block);
  }
}

function renderScore() {
  if (!game) return;

  const ul = $("scoreList");
  ul.innerHTML = "";

  const rows = game.players
    .map(p => ({
      id: p.id,
      name: p.name,
      score: game.scores?.[p.id] ?? 0,
      roastMeter: p.roastMeter ?? 0
    }))
    .sort((a, b) => b.score - a.score);

  rows.forEach((r, idx) => {
    const li = document.createElement("li");
    
    // Create roast meter bar (10 fire emojis)
    const meterBar = "🔥".repeat(r.roastMeter) + "▫️".repeat(10 - r.roastMeter);

    li.innerHTML = `
      <div style="flex-grow: 1;">
        <span>${idx + 1}. ${escapeHtml(r.name)}</span>
        <div class="scoreMeter">
          ${meterBar}
        </div>
      </div>
      <span><strong>${r.roastMeter}</strong></span>
    `;
    ul.appendChild(li);
  });
}

function renderGameOver() {
  if (!game) return;

  // Render the gameover UI whenever the phase is gameover.
  if (game.phase !== "gameover") {
    hideWinnerOverlay();
    return;
  }

  const ul = $("finalScoreList");
  if (!ul) {
    console.warn("Missing element: finalScoreList");
    return;
  }
  ul.innerHTML = "";

  const rows = game.players
    .map(p => ({
      id: p.id,
      name: p.name,
      roastMeter: p.roastMeter ?? 0
    }))
    .sort((a, b) => b.roastMeter - a.roastMeter);

  // Decide champion: prefer explicit winnerId, otherwise take the top-ranked player.
  const winner = game.players.find(p => p.id === game.winnerId) || rows[0] || null;

  if (winner) {
    safeShow("winnerOverlay");
    $("winnerName").textContent = winner.name || "Champion";
    $("championName").textContent = winner.name || "Champion";
  } else {
    hideWinnerOverlay();
  }

  if (rows.length === 0) {
    const li = document.createElement("li");
    li.innerHTML = `<span style="color: var(--muted);">No player scores available.</span>`;
    ul.appendChild(li);
  } else {
    rows.forEach((r, idx) => {
      const li = document.createElement("li");
      
      // Create roast meter bar (10 fire emojis)
      const meterBar = "🔥".repeat(r.roastMeter) + "▫️".repeat(10 - r.roastMeter);

      li.innerHTML = `
        <div style="flex-grow: 1;">
          <span>${idx + 1}. ${escapeHtml(r.name)} — <strong>${r.roastMeter}</strong> 🔥</span>
          <div style="font-size: 12px; margin-top: 6px; letter-spacing: 2px; opacity: 0.8;">
            ${meterBar}
          </div>
        </div>
      `;
      ul.appendChild(li);
    });
  }

  if (showFinalScorecard) {
    safeShow("finalScorePanel");
    safeHide("winnerOverlay");
    if (isHost()) {
      safeShow("hostFinalControls");
    } else {
      safeHide("hostFinalControls");
    }
  } else {
    safeHide("finalScorePanel");
    safeShow("hostFinalControls", false); // hide by default
  }
}

function renderExpirationOverlay() {
  const overlay = $("expirationOverlay");
  const round = game?.round;
  const result = round?.hurryExpirationResults?.[me.id];
  if (!overlay || !round || result?.roundId !== (round.id ?? getRoundKey(round))) {
    safeHide("expirationOverlay");
    return;
  }

  const roast = AVERY_EXPIRATION_ROASTS.find(item => item.id === result.roastId);
  if (!roast) {
    safeHide("expirationOverlay");
    return;
  }

  const resultKey = `${result.roundId}:${me.id}:${result.roastId}`;
  if (dismissedExpirationResultKey === resultKey) {
    safeHide("expirationOverlay");
    return;
  }

  $("expirationCountdown").textContent = "0:00";
  $("expirationRoast").textContent = roast.text;
  if (result.answersSubmitted === false) {
    clearDraftAnswers();
    $("questionGrid").innerHTML = "";
  }
  $("expirationConfirmation").textContent = result.answersSubmitted === false
    ? "Any unsaved answers have been discarded."
    : "Your completed answers have been automatically submitted.";
  safeShow("expirationOverlay");
}

function render() {
  if (!game) return;

  if (game.phase !== "gameover") {
    showFinalScorecard = false;
  }

  renderLobby();
  renderInvitationPanel();
  renderAnswering();
  renderWaiting();
  renderReveal();
  renderScore();
  renderExpirationOverlay();

  // Keep the shared Avery Clause countdown synchronized on this client.
  scheduleHurryTimeouts();

  // Only render the gameover UI when the game is actually over AND a winner is set.
  if (game.phase === "gameover" && game.winnerId) {
    renderGameOver();
  } else {
    hideWinnerOverlay();
  }

  $("btnStartRound").classList.toggle("hidden", !isHost());
  $("hostSetup").classList.toggle("hidden", !isHost());
  $("hostControlsWait").classList.toggle("hidden", !isHost());
  $("btnNextReveal").classList.toggle("hidden", !isHost());
  $("btnBackToReveal").classList.toggle("hidden", !isHost());
  $("btnNewRound").classList.toggle("hidden", !isHost());
  updateReactionButtons();
}
// ---------- Buttons ----------
document.addEventListener("pointerdown", event => {
  if (openReactionControls && !openReactionControls.contains(event.target)) {
    closeReactionMenu();
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !openReactionControls) return;
  const trigger = openReactionControls.querySelector(".reactionTrigger");
  closeReactionMenu();
  trigger?.focus();
});
document.addEventListener("scroll", positionOpenReactionMenu, true);
window.addEventListener("resize", positionOpenReactionMenu);

$("btnCreateRoom").addEventListener("click", createRoomAsHost);
$("btnJoinRoom").addEventListener("click", joinRoomAsPlayer);
$("btnGenerateInvitationRoast").addEventListener("click", generateAnotherInvitationRoast);
$("btnSendInvitation").addEventListener("click", sendInvitation);
$("btnCopyInvitation").addEventListener("click", async () => {
  const message = getInvitationMessage();
  if (!message) {
    alert("The invitation is not ready yet. Please try again.");
    return;
  }
  await copyInvitationText(message);
});

// Attach leave listeners to all Leave Game buttons
document.querySelectorAll(".leaveBtn").forEach(btn => {
  btn.addEventListener("click", leaveRoom);
});

$("btnStartRound").addEventListener("click", hostStartRound);
$("btnBackToLobby").addEventListener("click", () => setPhase("lobby"));
$("btnSubmitAnswers").addEventListener("click", submitMyAnswers);
$("btnContinueAfterExpiration").addEventListener("click", () => {
  const result = game?.round?.hurryExpirationResults?.[me.id];
  if (result) {
    dismissedExpirationResultKey = `${result.roundId}:${me.id}:${result.roastId}`;
  }
  safeHide("expirationOverlay");
});

$("btnBeginReveal").addEventListener("click", hostBeginReveal);
$("btnNextReveal").addEventListener("click", hostNextReveal);

$("btnLockIn").addEventListener("click", ownerLockIn);
$("btnNewRound").addEventListener("click", hostStartRound);
$("btnBackToReveal").addEventListener("click", () => setPhase("reveal"));

$("btnPlayAgain").addEventListener("click", async () => {
  if (!isHost() || !gameRef) return;

  const nextGameId = createStableId();
  await runTransaction(gameRef, (cur) => {
    if (!cur) return cur;

    const departedIds = new Set(
      Array.isArray(cur.round?.leftPlayerIds) ? cur.round.leftPlayerIds : []
    );
    cur.players = (Array.isArray(cur.players) ? cur.players : [])
      .filter(player => player.id === cur.hostId || !departedIds.has(player.id));
    cur.phase = "lobby";
    cur.gameId = nextGameId;
    cur.winnerId = null;
    cur.round = null;
    cur.reactionStats = { questions: {}, answers: {} };
    cur.liveReactions = {};
    cur.reactionCooldowns = {};

    cur.players ??= [];
    cur.players.forEach(p => {
      p.roastMeter = 0;
    });

    cur.scores = Object.fromEntries(cur.players.map(player => [player.id, 0]));

    return cur;
  });
});

$("btnShowFinalScores").addEventListener("click", () => {
  showFinalScorecard = true;
  // Hide the winner overlay to reveal the final scorecard
  const overlay = $("winnerOverlay");
  if (overlay) overlay.classList.add("hidden");
  // Show the final score panel
  $("finalScorePanel").classList.remove("hidden");
  $("hostFinalControls").classList.toggle("hidden", !isHost());
});

$("btnEndGame").addEventListener("click", async () => {
  if (!isHost() || !gameRef) return;
  await set(gameRef, null);
  leaveRoom();
});

function boot() {
  // Attempt automatic reconnect if we have a persisted room
  setTopStatus();

  const invitationRoom = getInvitationRoomFromUrl();
  if (invitationRoom) $("roomInput").value = invitationRoom;

  const savedRoom = localStorage.getItem(ME_ROOM_KEY);
  if (savedRoom) {
    if (invitationRoom && invitationRoom !== savedRoom.toUpperCase()) {
      pendingInvitationRoom = invitationRoom;
      invitationSwitchHandled = false;
    }

    // verify room exists then join silently
    get(ref(db, `rooms/${savedRoom}/game`)).then(snap => {
      const data = snap.val();
      if (!data) {
        // room no longer exists
        localStorage.removeItem(ME_ROOM_KEY);
        localStorage.removeItem(ME_NAME_KEY);
        pendingInvitationRoom = null;
        showScreen("room");
        return;
      }

      // restore local state and ensure player object exists
      me.room = savedRoom;
      me.name = localStorage.getItem(ME_NAME_KEY) || me.name;
      me.role = data.hostId === me.id ? "host" : "player";
      // ensure entry exists in players array (no duplicates)
      ensurePlayerPresence(savedRoom).then(() => {
        openRoom(savedRoom);
        showScreen(data.phase || "lobby");
      });
    }).catch(() => {
      showScreen("room");
    });
    return;
  }

  showScreen("room");
}
boot();
