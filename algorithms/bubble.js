async function bubbleSort() {
  for (let i = 0; i < array.length - 1; i += 1) {
    for (let j = 0; j < array.length - i - 1; j += 1) {
      resetBarColors();
      colorBar(j, "compare");
      colorBar(j + 1, "compare");
      incrementComparisons();
      playTone(array[j], 0.035, "square", 0.018);
      playTone(array[j + 1], 0.035, "square", 0.018);
      await sleep(getDelay());

      if (array[j] > array[j + 1]) {
        swap(array, j, j + 1);
        incrementSwaps();
        incrementWrites(2);
        updateBar(j, array[j]);
        updateBar(j + 1, array[j + 1]);
        playTone(array[j], 0.05, "triangle", 0.03);
        await sleep(getDelay());
      }
    }

    markSorted([array.length - i - 1]);
  }

  if (array.length > 0) {
    markSorted([0]);
  }
}
