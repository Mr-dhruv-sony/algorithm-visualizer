const BAR_COLORS = {
  default: "--bar",
  compare: "--compare",
  focus: "--focus",
  sorted: "--sorted",
};

let audioContext;
let audioEnabled = true;
let audioVolume = 0.4;

function getBars() {
  return document.getElementsByClassName("bar");
}

function getColorValue(state) {
  const variable = BAR_COLORS[state] || BAR_COLORS.default;
  return getComputedStyle(document.body).getPropertyValue(variable).trim();
}

function getDelay() {
  return 201 - Number(document.getElementById("speed").value);
}

function colorBar(index, state) {
  const bars = getBars();

  if (!bars[index]) {
    return;
  }

  bars[index].style.background = getColorValue(state);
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

function getAudioEnabled() {
  return audioEnabled;
}

function setAudioEnabled(enabled) {
  audioEnabled = enabled;
}

function setAudioVolume(volume) {
  audioVolume = Math.min(1, Math.max(0, volume));
}

function ensureAudio() {
  if (!audioEnabled) {
    return false;
  }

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

  return true;
}

function playTone(value, duration = 0.05, type = "sine", gainValue = 0.025) {
  if (!audioEnabled || !audioContext || audioVolume === 0) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  const frequency = 180 + (value / 420) * 620;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(gainValue * audioVolume, now);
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
  const showLabels = values.length <= 40;

  values.forEach((value) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${value}px`;
    bar.style.width = width;

    if (showLabels) {
      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = value;
      bar.appendChild(label);
    }

    container.appendChild(bar);
  });
}

async function finishAnimation() {
  for (let index = 0; index < array.length; index += 1) {
    resetBarColors([index]);
    colorBar(index, "sorted");
    playTone(array[index], 0.04, "triangle", 0.02);
    await sleep(Math.max(10, getDelay() / 2));
  }
}
