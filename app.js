const prompts = [
  "Read the verse aloud three times.",
  "Look away and try saying the verse from memory. Check any words you missed.",
  "Recite the verse and its reference from memory. Then review the previous verse if you have one."
];

const planSelect = document.querySelector("#plan");
const dayLabel = document.querySelector("#day");
const reference = document.querySelector("#reference");
const verse = document.querySelector("#verse");
const prompt = document.querySelector("#prompt");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");

let plan = plans[0];
let day = 0;

for (const item of plans) {
  const option = document.createElement("option");
  option.value = item.id;
  option.textContent = item.name;
  planSelect.append(option);
}

planSelect.addEventListener("change", () => {
  plan = plans.find(item => item.id === planSelect.value);
  day = 0;
  render();
});

function render() {
  const totalDays = plan.verses.length * prompts.length;
  const [verseReference, verseText] = plan.verses[Math.floor(day / prompts.length)];

  dayLabel.textContent = `Day ${day + 1} of ${totalDays}`;
  reference.textContent = verseReference;
  verse.textContent = verseText;
  prompt.textContent = prompts[day % prompts.length];
  previous.disabled = day === 0;
  next.disabled = day === totalDays - 1;
}

previous.addEventListener("click", () => {
  day -= 1;
  render();
});
next.addEventListener("click", () => {
  day += 1;
  render();
});

render();
