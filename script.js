let flashcards = [];
let current = 0;
let flipped = false;

const container = document.getElementById("flashcard-container");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const flipBtn = document.getElementById("flip");
const shuffleBtn = document.getElementById("shuffle");
const darkmodeBtn = document.getElementById("darkmode");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

// Load CSV
fetch("flashcards.csv")
  .then(res => res.text())
  .then(data => {
    const parsed = Papa.parse(data, { header: false, skipEmptyLines: true });
    flashcards = parsed.data.map(row => ({ question: row[0], answer: row[1] }));
    if (flashcards.length === 0) container.textContent = "No flashcards found.";
    else showCard();
  })
  .catch(err => {
    container.textContent = "Error loading CSV file.";
    console.error(err);
  });

// Show card + progress
function showCard() {
  if (flashcards.length === 0) return;
  const card = flashcards[current];
  container.textContent = flipped ? card.answer : card.question;

  // Flip animation
  container.style.transform = "rotateY(180deg)";
  setTimeout(() => { container.style.transform = "rotateY(0deg)"; }, 100);

  // Progress bar + number
  const progress = ((current + 1) / flashcards.length) * 100;
  progressBar.style.width = progress + "%";
  progressText.textContent = `${current + 1}/${flashcards.length}`;
}

// Controls
flipBtn.onclick = () => { flipped = !flipped; showCard(); };
nextBtn.onclick = () => { current = (current + 1) % flashcards.length; flipped = false; showCard(); };
prevBtn.onclick = () => { current = (current - 1 + flashcards.length) % flashcards.length; flipped = false; showCard(); };
shuffleBtn.onclick = () => { flashcards = flashcards.sort(() => Math.random() - 0.5); current = 0; flipped = false; showCard(); };
container.onclick = () => { flipped = !flipped; showCard(); };

// Dark mode
darkmodeBtn.onclick = () => {
  document.body.classList.toggle("dark-mode");
};
