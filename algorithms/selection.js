async function selectionSort() {
  for (let i = 0; i < array.length; i += 1) {
    let minIndex = i;
    resetBarColors([...Array(i).keys()]);
    markSorted([...Array(i).keys()]);
    colorBar(i, "focus");

    for (let j = i + 1; j < array.length; j += 1) {
      colorBar(j, "compare");
      incrementComparisons();
      playTone(array[j], 0.035, "square", 0.018);
      await sleep(getDelay());

      if (array[j] < array[minIndex]) {
        if (minIndex !== i) {
          colorBar(minIndex, "default");
        }

        minIndex = j;
        colorBar(minIndex, "focus");
      } else {
        colorBar(j, "default");
      }
    }

    if (minIndex !== i) {
      swap(array, i, minIndex);
      incrementSwaps();
      incrementWrites(2);
      updateBar(i, array[i]);
      updateBar(minIndex, array[minIndex]);
      playTone(array[i], 0.05, "triangle", 0.03);
      await sleep(getDelay());
    }

    markSorted([i]);
  }
}
