const BAR_COLORS = {
  default: "linear-gradient(180deg, #6fe7ff 0%, #209cdd 100%)",
  compare: "#ff7a59",
  focus: "#ffd166",
  sorted: "#06d6a0",
};

let audioContext;
let audioEnabled = false;

function getBars() {
  return document.getElementsByClassName("bar");
}

function getDelay() {
  return 201 - Number(document.getElementById("speed").value);
}

function colorBar(index, state) {
  const bars = getBars();

  if (!bars[index]) {
    return;
  }

  bars[index].style.background = BAR_COLORS[state] || BAR_COLORS.default;
}

function resetBarColors(exceptions = []) {
  const keep = new Set(exceptions);

  Array.from(getBars()).forEach((_, index) => {
    if (!keep.has(index)) {
      colorBar(index, "default");
    }
  });
}

function markSorted(indices) {
  indices.forEach((index) => colorBar(index, "sorted"));
}

function updateBar(index, value, width) {
  const bars = getBars();
  const bar = bars[index];

  if (!bar) {
    return;
  }

  bar.style.height = `${value}px`;

  if (width) {
    bar.style.width = width;
  }

  const label = bar.querySelector(".bar-label");

  if (label) {
    label.textContent = value;
  }
}

function ensureAudio() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      return false;
    }

    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  audioEnabled = true;
  return true;
}

function playTone(value, duration = 0.05, type = "sine", gainValue = 0.025) {
  if (!audioEnabled || !audioContext) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  const frequency = 180 + (value / 420) * 620;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + duration);
}

function renderBars(values) {
  const container = document.getElementById("array-container");
  container.innerHTML = "";

  const width = `${Math.max(6, Math.floor(900 / values.length))}px`;

  values.forEach((value) => {
    const bar = document.createElement("div");
    const label = document.createElement("span");

    bar.className = "bar";
    bar.style.height = `${value}px`;
    bar.style.width = width;

    label.className = "bar-label";
    label.textContent = value;

    bar.appendChild(label);
    container.appendChild(bar);
  });
}

async function finishAnimation() {
  for (let i = 0; i < array.length; i += 1) {
    resetBarColors([i]);
    colorBar(i, "sorted");
    playTone(array[i], 0.04, "triangle", 0.02);
    await sleep(Math.max(10, getDelay() / 2));
  }
}
