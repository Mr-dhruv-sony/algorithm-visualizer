# 🚀 Algorithm Visualizer

![HTML](https://img.shields.io/badge/Frontend-HTML5-orange)
![CSS](https://img.shields.io/badge/Styling-CSS3-blue)
![JavaScript](https://img.shields.io/badge/Logic-JavaScript-yellow)
![Sorting](https://img.shields.io/badge/Algorithms-5%20Sorting%20Algorithms-green)
![Audio](https://img.shields.io/badge/Effects-Web%20Audio-purple)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

A **frontend-only algorithm visualizer** that helps users understand how classic sorting algorithms work through animated bars, color-coded comparisons, adjustable speed controls, and lightweight sound effects.

---

# 🚀 Features

* 🎲 **Random Array Generation** — Create a new array instantly with one click
* 📏 **Adjustable Array Size** — Increase or decrease the number of bars using a slider
* ⚡ **Speed Control** — Tune the animation delay for slower learning or faster playback
* 🔁 **Five Sorting Algorithms** — Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort
* 🎨 **Color-Based Visualization** — Clear states for default, comparison, focus, pivot, and sorted bars
* 🔊 **Sound Effects** — Web Audio tones for comparisons, swaps, pivots, and completion
* 📱 **Responsive Layout** — Works on desktop and mobile browsers

---

# 🧠 System Architecture

```text
User clicks control
        ↓
DOM event listener triggers action
        ↓
Array state updates in script.js
        ↓
renderBars() / updateBar() refresh visual bars
        ↓
Sorting algorithm runs step-by-step with async/await
        ↓
sleep() controls animation timing
        ↓
Web Audio API plays short tones during key operations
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

---

# 🎮 Controls

| Control | Purpose |
|---|---|
| `Generate Array` | Creates a fresh random array |
| `Array Size` slider | Changes the number of bars |
| `Speed` slider | Adjusts animation speed |
| `Bubble Sort` | Starts Bubble Sort visualization |
| `Selection Sort` | Starts Selection Sort visualization |
| `Insertion Sort` | Starts Insertion Sort visualization |
| `Merge Sort` | Starts Merge Sort visualization |
| `Quick Sort` | Starts Quick Sort visualization |

---

# 📂 Project Structure

```text
algorithm-visualizer/
│
├── index.html                 # Main app markup
├── style.css                  # Visual design and responsive layout
├── script.js                  # App state, controls, and event wiring
│
├── algorithms/
│   ├── bubble.js              # Bubble Sort animation logic
│   ├── selection.js           # Selection Sort animation logic
│   ├── insertion.js           # Insertion Sort animation logic
│   ├── merge.js               # Merge Sort animation logic
│   └── quick.js               # Quick Sort animation logic
│
└── utils/
    ├── sleep.js               # Delay helper for animations
    ├── swap.js                # Array swap helper
    └── barUtils.js            # Bar rendering, coloring, and audio helpers
```

---

# ⚡ Getting Started

## Prerequisites
* Any modern browser

## Run Locally

```bash
git clone https://github.com/Mr-dhruv-sony/algorithm-visualizer.git
cd algorithm-visualizer
```

Then open `index.html` in your browser.

---

# 🔊 Sound Notes

* Browser audio starts only after a user gesture
* Click any sorting button once to enable sound
* Different tones are used for compare, swap, pivot, and completion events

---

# 📸 App Highlights

### Visualization Area
* Bars grow vertically based on value
* Numbers are displayed at the bottom of each bar for readability
* Colors update live while the algorithm runs

### Sorting Experience
* Controls lock during sorting to prevent state corruption
* Animation speed can be adjusted before each run
* Final sorted bars are highlighted clearly

---

# 🎯 Future Improvements

* 🔍 Add Heap Sort and Shell Sort
* 📊 Add complexity info cards for each algorithm
* 🎚 Add pause and resume controls
* 📈 Show comparison and swap counters in real time
* 🌙 Add alternate visual themes
* 🧪 Add automated browser tests

---

# 👨‍💻 Author

Built with **HTML, CSS, JavaScript, and Web Audio API**.

*Frontend algorithm visualizer focused on learning, animation clarity, and interactive feedback.*
