const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const repoRoot = path.resolve(__dirname, "..");

function loadScripts(context, relativePaths) {
  relativePaths.forEach((relativePath) => {
    const absolutePath = path.join(repoRoot, relativePath);
    const source = fs.readFileSync(absolutePath, "utf8");
    vm.runInContext(source, context, { filename: relativePath });
  });
}

function createContext(values) {
  const context = vm.createContext({
    array: [...values],
    console,
    Math,
    setTimeout,
    clearTimeout,
    sleep: async () => {},
    getDelay: () => 0,
    resetBarColors: () => {},
    colorBar: () => {},
    playTone: () => {},
    updateBar: () => {},
    markSorted: () => {},
    incrementComparisons: () => {},
    incrementSwaps: () => {},
    incrementWrites: () => {},
  });

  loadScripts(context, [
    "utils/swap.js",
    "algorithms/bubble.js",
    "algorithms/selection.js",
    "algorithms/insertion.js",
    "algorithms/merge.js",
    "algorithms/quick.js",
    "algorithms/heap.js",
    "algorithms/shell.js",
    "algorithms/radix.js",
  ]);

  return context;
}

async function runAlgorithm(name, values) {
  const context = createContext(values);

  if (name === "mergeSort" || name === "quickSort") {
    await context[name](context.array, 0, context.array.length - 1);
  } else {
    await context[name]();
  }

  return context.array;
}

async function main() {
  const cases = [
    [5, 3, 8, 4, 2, 7, 1, 6],
    [20, 5, 5, 1, 9, 3, 12, 8],
    [9, 8, 7, 6, 5, 4, 3, 2],
    [42],
    [],
  ];

  const algorithms = [
    "bubbleSort",
    "selectionSort",
    "insertionSort",
    "mergeSort",
    "quickSort",
    "heapSort",
    "shellSort",
    "radixSort",
  ];

  for (const algorithm of algorithms) {
    for (const values of cases) {
      const expected = [...values].sort((left, right) => left - right);
      const result = await runAlgorithm(algorithm, values);
      assert.deepEqual(result, expected, `${algorithm} failed for [${values.join(", ")}]`);
    }
  }

  console.log("Sorting algorithm tests passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
