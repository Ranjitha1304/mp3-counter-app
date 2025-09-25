let count = 0;
const countDisplay = document.getElementById("count");
const messageDisplay = document.getElementById("message");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  countDisplay.textContent = count;
  if (count < 0) {
    messageDisplay.textContent = "Currently the Count is less than 0, hence it is a Low Count";
  } else if (count > 10) {
    messageDisplay.textContent = "Currently the Count is more than 10, hence it is a High Count";
  } else {
    messageDisplay.textContent = "";
  }
}

incrementBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decrementBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
