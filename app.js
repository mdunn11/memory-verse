const prompts = [
  "Read the verse aloud three times.",
  "Hide the verse and try saying it from memory. Reveal it to check any words you missed.",
  "Recite the verse and its reference from memory. Then review the previous verse if you have one."
];

const planSelect = document.querySelector("#plan");
const dayLabel = document.querySelector("#day");
const reference = document.querySelector("#reference");
const verse = document.querySelector("#verse");
const readInBible = document.querySelector("#read-in-bible");
const prompt = document.querySelector("#prompt");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const toggleVerse = document.querySelector("#toggle-verse");

const storageKey = "memory-verse-progress-v1";
const progress = loadProgress();
let plan = plans.find(item => item.id === progress.selectedPlan) ?? plans[0];
let day = savedDay(plan);

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) return saved;
  } catch {
    // The app still works when browser storage is unavailable.
  }
  return {};
}

function savedDay(item) {
  const saved = progress[item.id];
  return Number.isInteger(saved) && saved >= 0 && saved < item.verses.length * prompts.length
    ? saved
    : 0;
}

function saveProgress() {
  progress.selectedPlan = plan.id;
  progress[plan.id] = day;
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep progress in memory for the current session.
  }
}

function showVerse(visible) {
  verse.hidden = !visible;
  toggleVerse.textContent = visible ? "Hide verse" : "Reveal verse";
  toggleVerse.setAttribute("aria-expanded", String(visible));
}

function render() {
  const totalDays = plan.verses.length * prompts.length;
  const [verseReference, verseText] = plan.verses[Math.floor(day / prompts.length)];

  dayLabel.textContent = `Day ${day + 1} of ${totalDays}`;
  reference.textContent = verseReference;
  verse.textContent = verseText;
  readInBible.href = "https://www.biblegateway.com/passage/?version=KJV&search=" +
    encodeURIComponent(verseReference);
  prompt.textContent = prompts[day % prompts.length];
  previous.disabled = day === 0;
  next.disabled = day === totalDays - 1;
  const meter = document.querySelector("#day-progress");
  meter.max = totalDays;
  meter.value = day + 1;
  meter.textContent = dayLabel.textContent;
  document.querySelector("#phase").textContent = ["Read & reflect", "Recall & practice", "Review & remember"][day % prompts.length];
  document.querySelectorAll("[data-step]").forEach((step, index) => {
    step.setAttribute("aria-pressed", String(index === day % prompts.length));
  });
  showVerse(day % prompts.length === 0);
}

for (const item of plans) {
  const option = document.createElement("option");
  option.value = item.id;
  option.textContent = item.name;
  planSelect.append(option);
}
planSelect.value = plan.id;

planSelect.addEventListener("change", () => {
  plan = plans.find(item => item.id === planSelect.value);
  day = savedDay(plan);
  saveProgress();
  render();
});

previous.addEventListener("click", () => {
  day -= 1;
  saveProgress();
  render();
});
next.addEventListener("click", () => {
  day += 1;
  saveProgress();
  render();
});
document.querySelectorAll("[data-step]").forEach((button, index) => {
  button.addEventListener("click", () => {
    day = Math.floor(day / prompts.length) * prompts.length + index;
    saveProgress();
    render();
  });
});
toggleVerse.addEventListener("click", () => showVerse(verse.hidden));

render();
