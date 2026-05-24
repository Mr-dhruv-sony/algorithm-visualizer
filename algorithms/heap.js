async function heapSort() {
  const length = array.length;

  for (let index = Math.floor(length / 2) - 1; index >= 0; index -= 1) {
    await heapify(length, index);
  }

  for (let end = length - 1; end > 0; end -= 1) {
    resetBarColors();
    colorBar(0, "focus");
    colorBar(end, "compare");
    await sleep(getDelay());

    swap(array, 0, end);
    incrementSwaps();
    incrementWrites(2);
    updateBar(0, array[0]);
    updateBar(end, array[end]);
    markSorted([end]);
    playTone(array[end], 0.05, "triangle", 0.03);
    await sleep(getDelay());

    await heapify(end, 0);
  }

  if (length > 0) {
    markSorted([0]);
  }
}

async function heapify(size, rootIndex) {
  let largest = rootIndex;
  const left = 2 * rootIndex + 1;
  const right = 2 * rootIndex + 2;

  resetBarColors();
  colorBar(rootIndex, "focus");

  if (left < size) {
    colorBar(left, "compare");
    incrementComparisons();
    playTone(array[left], 0.035, "square", 0.018);
    await sleep(getDelay());

    if (array[left] > array[largest]) {
      largest = left;
    }
  }

  if (right < size) {
    colorBar(right, "compare");
    incrementComparisons();
    playTone(array[right], 0.035, "square", 0.018);
    await sleep(getDelay());

    if (array[right] > array[largest]) {
      largest = right;
    }
  }

  if (largest !== rootIndex) {
    swap(array, rootIndex, largest);
    incrementSwaps();
    incrementWrites(2);
    updateBar(rootIndex, array[rootIndex]);
    updateBar(largest, array[largest]);
    playTone(array[rootIndex], 0.05, "triangle", 0.03);
    await sleep(getDelay());
    await heapify(size, largest);
  }
}
