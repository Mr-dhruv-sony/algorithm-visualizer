# 🚀 Algorithm Visualizer

![HTML](https://img.shields.io/badge/Frontend-HTML5-orange)
![CSS](https://img.shields.io/badge/Styling-CSS3-blue)
![JavaScript](https://img.shields.io/badge/Logic-JavaScript-yellow)
![Sorting](https://img.shields.io/badge/Algorithms-8%20Sorting%20Algorithms-green)
![Audio](https://img.shields.io/badge/Effects-Web%20Audio-purple)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

A **frontend-only algorithm visualizer** that helps users understand sorting through animated bars, guided playback, algorithm notes, live metrics, sound feedback, and themeable visuals.

---

# 🚀 Features

* 🎲 **Random Array Generation** — Create a new array instantly with one click
* 📏 **Adjustable Array Size** — Increase or decrease the number of bars using a slider
* ⚡ **Speed Control** — Tune the animation delay for slower learning or faster playback
* 🔁 **Eight Sorting Algorithms** — Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, and Radix Sort
* ⏯ **Playback Controls** — Pause, resume, and step through animations at your own pace
* 📊 **Live Metrics** — Track comparisons, swaps, writes, and elapsed time during each run
* 🧠 **Learning Notes** — View complexity data and concise theory notes for every algorithm
* 🎨 **Theme Presets** — Switch between Ocean, Sunset, and Forest visual themes
* 🔊 **Sound Controls** — Toggle sound and adjust playback volume
* 💾 **Saved Preferences** — Persist array size, speed, sound settings, and theme locally
* 📱 **Responsive Layout** — Works on desktop and mobile browsers
* 🧪 **Automated Tests** — Node-based correctness tests cover every sorting algorithm

---

# 🧠 System Architecture

```text
User updates controls or chooses an algorithm
        ↓
script.js syncs UI state, preferences, and playback controls
        ↓
renderBars() / updateBar() refresh the visual array
        ↓
Sorting algorithm runs step-by-step with async/await
        ↓
sleep() routes through playback gating for pause/resume/step
        ↓
Live counters and timer update during execution
        ↓
Web Audio API plays optional tones during key operations
        ↓
Final sorted state is highlighted in green
```

---

# 🏗 Tech Stack

## Frontend
* HTML5
* CSS3
* Vanilla JavaScript
* Web Audio API

## Algorithms Included
* Bubble Sort
* Selection Sort
* Insertion Sort
* Merge Sort
* Quick Sort
* Heap Sort
* Shell Sort
* Radix Sort

---

# 🎮 Controls

| Control | Purpose |
|---|---|
| `Generate Array` | Creates a fresh random array |
| `Array Size` slider | Changes the number of bars |
| `Speed` slider | Adjusts animation speed |
| `Sound On / Off` | Toggles audio feedback |
| `Volume` slider | Changes audio loudness |
| `Theme` select | Switches the color preset |
| `Pause / Resume` | Freezes or continues the active run |
| `Step` | Advances one animation checkpoint while paused |
| Algorithm buttons | Start the selected sorting visualization |

---

# 📂 Project Structure

```text
algorithm-visualizer/
│
├── index.html                 # Main app markup
├── style.css                  # Visual design, themes, and responsive layout
├── script.js                  # App state, controls, playback, and preferences
├── package.json               # Test script entry
│
├── algorithms/
│   ├── bubble.js              # Bubble Sort animation logic
│   ├── selection.js           # Selection Sort animation logic
│   ├── insertion.js           # Insertion Sort animation logic
│   ├── merge.js               # Merge Sort animation logic
│   ├── quick.js               # Quick Sort animation logic
│   ├── heap.js                # Heap Sort animation logic
│   ├── shell.js               # Shell Sort animation logic
│   └── radix.js               # Radix Sort animation logic
│
├── utils/
│   ├── sleep.js               # Delay helper wired to playback controls
│   ├── swap.js                # Array swap helper
│   └── barUtils.js            # Bar rendering, coloring, and audio helpers
│
└── tests/
    └── sorting.test.js        # Correctness tests for all algorithms
```

---

# ⚡ Getting Started

## Prerequisites
* Any modern browser
* Node.js, if you want to run the automated tests

## Run Locally

```bash
git clone https://github.com/Mr-dhruv-sony/algorithm-visualizer.git
cd algorithm-visualizer
```

Then open `index.html` in your browser.

## Run Tests

```bash
npm test
```

---

# 🔊 Sound Notes

* Browser audio starts only after a user gesture
* Click a sorting button or turn sound on once to enable browser audio
* Different tones are used for compare, swap, pivot, and completion events

---

# 📸 App Highlights

### Visualization Area
* Bars grow vertically based on value
* Labels stay visible for smaller arrays and collapse automatically for dense arrays
* Colors update live while the algorithm runs

### Sorting Experience
* Playback can be paused or stepped for slower inspection
* Live counters distinguish comparisons, swaps, writes, and elapsed time
* Final sorted bars are highlighted clearly

### Learning Support
* Complexity cards update with the selected algorithm
* Theory notes explain why each algorithm behaves the way it does
* Themes improve readability across different visual preferences

---

# 🎯 Future Improvements

* ♿ Add a dedicated high-contrast theme and keyboard shortcut hints
* 📉 Add input presets such as nearly sorted, reverse sorted, and duplicate-heavy arrays
* 📚 Show side-by-side comparisons between two algorithms on the same dataset
* 🧪 Expand automated coverage to UI interactions and playback control behavior
* ☁️ Add optional import/export for saved preferences and custom presets

---

# 👨‍💻 Author

Built with **HTML, CSS, JavaScript, and Web Audio API**.

*Frontend algorithm visualizer focused on learning, animation clarity, and interactive feedback.*
