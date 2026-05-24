const STORAGE_KEY = "algorithm-visualizer-preferences";

const ALGORITHM_DETAILS = {
  bubble: {
    label: "Bubble Sort",
    family: "Exchange",
    stability: "Stable",
    storage: "In-place",
    summary:
      "Repeatedly compares adjacent values and swaps them until larger values bubble to the end.",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    theory: [
      "Adjacent comparisons make every movement easy to trace visually.",
      "Best for understanding swaps, inversions, and the idea of a sorted suffix.",
      "A useful baseline algorithm, but it scales poorly on larger inputs.",
    ],
  },
  selection: {
    label: "Selection Sort",
    family: "Selection",
    stability: "Usually unstable",
    storage: "In-place",
    summary:
      "Finds the minimum value in the unsorted region and places it into its final position on each pass.",
    best: "O(n^2)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    theory: [
      "Makes a small number of swaps, which is useful when writes are expensive.",
      "Each pass commits one element to its final position from left to right.",
      "Good for learning the difference between comparisons and swaps.",
    ],
  },
  insertion: {
    label: "Insertion Sort",
    family: "Insertion",
    stability: "Stable",
    storage: "In-place",
    summary:
      "Builds a sorted prefix by inserting each new value into the correct place among earlier elements.",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    theory: [
      "Performs very well on nearly sorted arrays because shifts stay small.",
      "Shows how local order can be preserved while growing a sorted prefix.",
      "Often used inside more advanced algorithms for tiny partitions.",
    ],
  },
  merge: {
    label: "Merge Sort",
    family: "Divide and Conquer",
    stability: "Stable",
    storage: "Extra memory",
    summary:
      "Splits the array into halves, sorts each half recursively, and merges them back in order.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    theory: [
      "Its runtime stays predictable because each level merges all items once.",
      "A good example of trading extra memory for consistent performance.",
      "The merge phase makes sorted runs and stability easy to observe.",
    ],
  },
  quick: {
    label: "Quick Sort",
    family: "Divide and Conquer",
    stability: "Unstable",
    storage: "In-place recursion",
    summary:
      "Chooses a pivot, partitions smaller and larger values around it, and recursively sorts both sides.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n^2)",
    space: "O(log n)",
    theory: [
      "Partitioning around a pivot creates two subproblems with no merge step.",
      "Great average-case performance, but pivot choice matters a lot.",
      "Useful for learning recursion depth and partition boundaries.",
    ],
  },
  heap: {
    label: "Heap Sort",
    family: "Heap-based",
    stability: "Unstable",
    storage: "In-place",
    summary:
      "Builds a max heap, repeatedly moves the largest value to the end, and restores heap order.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
    theory: [
      "Turns the array into a binary heap without allocating a second array.",
      "Its performance is reliable even when the input is already in a bad order.",
      "Helpful for understanding parent-child relationships in arrays.",
    ],
  },
  shell: {
    label: "Shell Sort",
    family: "Gap Insertion",
    stability: "Unstable",
    storage: "In-place",
    summary:
      "Sorts far-apart elements first with shrinking gaps so the final insertion pass becomes much faster.",
    best: "O(n log n)",
    average: "Depends on gap sequence",
    worst: "O(n^2)",
    space: "O(1)",
    theory: [
      "Uses gapped insertion passes to reduce large displacements early.",
      "Shows how preprocessing the array can improve a simple inner algorithm.",
      "Performance depends heavily on the chosen gap sequence.",
    ],
  },
  radix: {
    label: "Radix Sort",
    family: "Non-comparison",
    stability: "Stable",
    storage: "Extra buckets",
    summary:
      "Groups numbers by digit from least significant to most significant and rewrites the array after each pass.",
    best: "O(d(n + k))",
    average: "O(d(n + k))",
    worst: "O(d(n + k))",
    space: "O(n + k)",
    theory: [
      "Avoids direct comparisons by distributing values into digit buckets.",
      "Works especially well when keys are bounded integers with known digits.",
      "A strong contrast to comparison sorts because comparisons can stay at zero.",
    ],
  },
};

const THEME_LABELS = {
  ocean: "Ocean",
  sunset: "Sunset",
  forest: "Forest",
};

let array = [];
let isSorting = false;
let isPaused = false;
let stepRequested = false;
let currentAlgorithmKey = "bubble";
let timerIntervalId;
let sortStartTime = 0;
let pausedDuration = 0;
let pauseStartedAt = 0;
let stats = {
  comparisons: 0,
  swaps: 0,
  writes: 0,
};

const generateBtn = document.getElementById("generate");
const sizeSlider = document.getElementById("size");
const speedSlider = document.getElementById("speed");
const soundToggleBtn = document.getElementById("sound-toggle");
const volumeSlider = document.getElementById("volume");
const themeSelect = document.getElementById("theme");
const pauseToggleBtn = document.getElementById("pause-toggle");
const stepBtn = document.getElementById("step");
const sizeValue = document.getElementById("size-value");
const speedValue = document.getElementById("speed-value");
const volumeValue = document.getElementById("volume-value");
const themeValue = document.getElementById("theme-value");
const soundNote = document.getElementById("sound-note");
const algorithmName = document.getElementById("algorithm-name");
const algorithmSummary = document.getElementById("algorithm-summary");
const algorithmFamily = document.getElementById("algorithm-family");
const algorithmStability = document.getElementById("algorithm-stability");
const algorithmStorage = document.getElementById("algorithm-storage");
const theoryList = document.getElementById("theory-list");
const bestCase = document.getElementById("best-case");
const averageCase = document.getElementById("average-case");
const worstCase = document.getElementById("worst-case");
const spaceCase = document.getElementById("space-case");
const comparisonsCount = document.getElementById("comparisons-count");
const swapsCount = document.getElementById("swaps-count");
const writesCount = document.getElementById("writes-count");
const elapsedTime = document.getElementById("elapsed-time");
const algorithmButtons = {
  bubble: document.getElementById("bubble"),
  selection: document.getElementById("selection"),
  insertion: document.getElementById("insertion"),
  merge: document.getElementById("merge"),
  quick: document.getElementById("quick"),
  heap: document.getElementById("heap"),
  shell: document.getElementById("shell"),
  radix: document.getElementById("radix"),
};

function randomValue() {
  return Math.floor(Math.random() * 360) + 40;
}

function formatElapsed(milliseconds) {
  return `${(milliseconds / 1000).toFixed(2)}s`;
}

function rawDelay(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

window.waitForPlaybackTick = async function waitForPlaybackTick(milliseconds = 0) {
  let remaining = milliseconds;

  while (remaining > 0 || isPaused) {
    while (isPaused && !stepRequested) {
      await rawDelay(30);
    }

    if (stepRequested) {
      stepRequested = false;
      return;
    }

    if (remaining <= 0) {
      return;
    }

    const slice = Math.min(remaining, 20);
    await rawDelay(slice);
    remaining -= slice;
  }
};

function getElapsedMilliseconds() {
  const now = isPaused && pauseStartedAt ? pauseStartedAt : performance.now();
  return Math.max(0, now - sortStartTime - pausedDuration);
}

function savePreferences() {
  const preferences = {
    size: Number(sizeSlider.value),
    speed: Number(speedSlider.value),
    soundEnabled: getAudioEnabled(),
    volume: Number(volumeSlider.value),
    theme: themeSelect.value,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

function loadPreferences() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return;
  }

  try {
    const preferences = JSON.parse(raw);

    if (preferences.size) {
      sizeSlider.value = preferences.size;
    }

    if (preferences.speed) {
      speedSlider.value = preferences.speed;
    }

    if (typeof preferences.volume === "number") {
      volumeSlider.value = preferences.volume;
      setAudioVolume(preferences.volume / 100);
    }

    if (typeof preferences.soundEnabled === "boolean") {
      setAudioEnabled(preferences.soundEnabled);
    }

    if (preferences.theme && THEME_LABELS[preferences.theme]) {
      themeSelect.value = preferences.theme;
    }
  } catch (error) {
    console.error("Unable to load saved preferences.", error);
  }
}

function syncSliderLabels() {
  sizeValue.textContent = sizeSlider.value;
  speedValue.textContent = speedSlider.value;
  volumeValue.textContent = `${volumeSlider.value}%`;
  themeValue.textContent = THEME_LABELS[themeSelect.value] || "Ocean";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
}

function updateSoundUI() {
  const soundEnabled = getAudioEnabled();
  soundToggleBtn.textContent = soundEnabled ? "Sound On" : "Sound Off";
  soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
  soundNote.textContent = soundEnabled
    ? "Sound is enabled. Use the volume slider to reduce or mute playback."
    : "Sound is muted. Turn it on before a run if you want audio feedback.";
}

function updateAlgorithmInfo(algorithmKey) {
  const details = ALGORITHM_DETAILS[algorithmKey];

  if (!details) {
    return;
  }

  currentAlgorithmKey = algorithmKey;
  algorithmName.textContent = details.label;
  algorithmSummary.textContent = details.summary;
  algorithmFamily.textContent = details.family;
  algorithmStability.textContent = details.stability;
  algorithmStorage.textContent = details.storage;
  bestCase.textContent = details.best;
  averageCase.textContent = details.average;
  worstCase.textContent = details.worst;
  spaceCase.textContent = details.space;

  theoryList.innerHTML = "";
  details.theory.forEach((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    theoryList.appendChild(item);
  });
}

function renderStats() {
  comparisonsCount.textContent = stats.comparisons;
  swapsCount.textContent = stats.swaps;
  writesCount.textContent = stats.writes;
}

function resetStats() {
  stats = {
    comparisons: 0,
    swaps: 0,
    writes: 0,
  };
  renderStats();
  elapsedTime.textContent = "0.00s";
}

function incrementComparisons(count = 1) {
  stats.comparisons += count;
  renderStats();
}

function incrementSwaps(count = 1) {
  stats.swaps += count;
  renderStats();
}

function incrementWrites(count = 1) {
  stats.writes += count;
  renderStats();
}

function updatePlaybackUI() {
  pauseToggleBtn.disabled = !isSorting;
  stepBtn.disabled = !isSorting;
  pauseToggleBtn.textContent = isPaused ? "Resume" : "Pause";
}

function syncControlState() {
  generateBtn.disabled = isSorting;
  sizeSlider.disabled = isSorting;
  themeSelect.disabled = isSorting;
  Object.values(algorithmButtons).forEach((button) => {
    button.disabled = isSorting;
  });
  updatePlaybackUI();
}

function startTimer() {
  sortStartTime = performance.now();
  pausedDuration = 0;
  pauseStartedAt = 0;
  elapsedTime.textContent = "0.00s";
  timerIntervalId = window.setInterval(() => {
    if (!isPaused) {
      elapsedTime.textContent = formatElapsed(getElapsedMilliseconds());
    }
  }, 50);
}

function stopTimer() {
  if (timerIntervalId) {
    clearInterval(timerIntervalId);
    timerIntervalId = undefined;
  }

  if (isPaused && pauseStartedAt) {
    pausedDuration += performance.now() - pauseStartedAt;
    pauseStartedAt = 0;
  }

  isPaused = false;
  stepRequested = false;
  elapsedTime.textContent = formatElapsed(getElapsedMilliseconds());
}

function pauseSort() {
  if (!isSorting || isPaused) {
    return;
  }

  isPaused = true;
  pauseStartedAt = performance.now();
  updatePlaybackUI();
}

function resumeSort() {
  if (!isSorting || !isPaused) {
    return;
  }

  pausedDuration += performance.now() - pauseStartedAt;
  pauseStartedAt = 0;
  isPaused = false;
  updatePlaybackUI();
}

function stepSort() {
  if (!isSorting) {
    return;
  }

  if (!isPaused) {
    pauseSort();
  }

  stepRequested = true;
}

function generateArray() {
  if (isSorting) {
    return;
  }

  array = [];

  for (let index = 0; index < Number(sizeSlider.value); index += 1) {
    array.push(randomValue());
  }

  renderBars(array);
  resetStats();
}

async function runSort(algorithmKey, sortFn) {
  if (isSorting) {
    return;
  }

  updateAlgorithmInfo(algorithmKey);
  isSorting = true;
  isPaused = false;
  stepRequested = false;
  syncControlState();
  resetBarColors();
  resetStats();
  startTimer();

  if (getAudioEnabled()) {
    ensureAudio();
  }

  try {
    await sortFn();
    resetBarColors();
    await finishAnimation();
  } finally {
    stopTimer();
    isSorting = false;
    syncControlState();
    savePreferences();
  }
}

generateBtn.addEventListener("click", () => {
  generateArray();
  savePreferences();
});

sizeSlider.addEventListener("input", () => {
  syncSliderLabels();
  generateArray();
  savePreferences();
});

speedSlider.addEventListener("input", () => {
  syncSliderLabels();
  savePreferences();
});

volumeSlider.addEventListener("input", () => {
  syncSliderLabels();
  setAudioVolume(Number(volumeSlider.value) / 100);
  updateSoundUI();
  savePreferences();
});

themeSelect.addEventListener("change", () => {
  syncSliderLabels();
  applyTheme(themeSelect.value);
  resetBarColors();
  savePreferences();
});

soundToggleBtn.addEventListener("click", () => {
  const nextState = !getAudioEnabled();
  setAudioEnabled(nextState);

  if (nextState) {
    ensureAudio();
  }

  updateSoundUI();
  savePreferences();
});

pauseToggleBtn.addEventListener("click", () => {
  if (!isSorting) {
    return;
  }

  if (isPaused) {
    resumeSort();
  } else {
    pauseSort();
  }
});

stepBtn.addEventListener("click", stepSort);

Object.entries(algorithmButtons).forEach(([key, button]) => {
  button.addEventListener("mouseenter", () => updateAlgorithmInfo(key));
  button.addEventListener("focus", () => updateAlgorithmInfo(key));
});

algorithmButtons.bubble.addEventListener("click", () => runSort("bubble", bubbleSort));
algorithmButtons.selection.addEventListener("click", () => runSort("selection", selectionSort));
algorithmButtons.insertion.addEventListener("click", () => runSort("insertion", insertionSort));
algorithmButtons.merge.addEventListener("click", () =>
  runSort("merge", () => mergeSort(array, 0, array.length - 1)),
);
algorithmButtons.quick.addEventListener("click", () =>
  runSort("quick", () => quickSort(array, 0, array.length - 1)),
);
algorithmButtons.heap.addEventListener("click", () => runSort("heap", heapSort));
algorithmButtons.shell.addEventListener("click", () => runSort("shell", shellSort));
algorithmButtons.radix.addEventListener("click", () => runSort("radix", radixSort));

loadPreferences();
syncSliderLabels();
applyTheme(themeSelect.value);
updateAlgorithmInfo(currentAlgorithmKey);
updateSoundUI();
updatePlaybackUI();
generateArray();
