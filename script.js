let array = [];
let isSorting = false;

const generateBtn = document.getElementById("generate");
const sizeSlider = document.getElementById("size");
const speedSlider = document.getElementById("speed");
const sizeValue = document.getElementById("size-value");
const speedValue = document.getElementById("speed-value");
const algorithmButtons = {
  bubble: document.getElementById("bubble"),
  selection: document.getElementById("selection"),
  insertion: document.getElementById("insertion"),
  merge: document.getElementById("merge"),
  quick: document.getElementById("quick"),
};

function randomValue() {
  return Math.floor(Math.random() * 360) + 40;
}

function syncSliderLabels() {
  sizeValue.textContent = sizeSlider.value;
  speedValue.textContent = speedSlider.value;
}

function setControlsDisabled(disabled) {
  isSorting = disabled;
  generateBtn.disabled = disabled;
  sizeSlider.disabled = disabled;

  Object.values(algorithmButtons).forEach((button) => {
    button.disabled = disabled;
  });
}

function generateArray() {
  if (isSorting) {
    return;
  }

  array = [];

  for (let i = 0; i < Number(sizeSlider.value); i += 1) {
    array.push(randomValue());
  }

  renderBars(array);
}

async function runSort(sortFn) {
  if (isSorting) {
    return;
  }

  ensureAudio();
  setControlsDisabled(true);
  resetBarColors();

  try {
    await sortFn();
    resetBarColors();
    await finishAnimation();
  } finally {
    setControlsDisabled(false);
  }
}

generateBtn.addEventListener("click", generateArray);

sizeSlider.addEventListener("input", () => {
  syncSliderLabels();
  generateArray();
});

speedSlider.addEventListener("input", syncSliderLabels);

algorithmButtons.bubble.addEventListener("click", () => runSort(bubbleSort));
algorithmButtons.selection.addEventListener("click", () => runSort(selectionSort));
algorithmButtons.insertion.addEventListener("click", () => runSort(insertionSort));
algorithmButtons.merge.addEventListener("click", () => runSort(() => mergeSort(array, 0, array.length - 1)));
algorithmButtons.quick.addEventListener("click", () => runSort(() => quickSort(array, 0, array.length - 1)));

syncSliderLabels();
generateArray();
