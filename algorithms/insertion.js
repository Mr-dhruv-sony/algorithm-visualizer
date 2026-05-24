async function insertionSort() {
  if (array.length > 0) {
    markSorted([0]);
  }

  for (let i = 1; i < array.length; i += 1) {
    const key = array[i];
    let j = i - 1;

    resetBarColors([...Array(i).keys()]);
    markSorted([...Array(i).keys()]);
    colorBar(i, "focus");
    playTone(key, 0.04, "triangle", 0.02);
    await sleep(getDelay());

    while (j >= 0) {
      colorBar(j, "compare");
      incrementComparisons();
      playTone(array[j], 0.035, "square", 0.018);
      await sleep(getDelay());

      if (array[j] <= key) {
        colorBar(j, "default");
        break;
      }

      array[j + 1] = array[j];
      incrementWrites();
      updateBar(j + 1, array[j + 1]);
      colorBar(j + 1, "focus");
      await sleep(getDelay());
      colorBar(j, "default");
      j -= 1;
    }

    array[j + 1] = key;
    incrementWrites();
    updateBar(j + 1, key);
    playTone(key, 0.05, "triangle", 0.03);
    markSorted([...Array(i + 1).keys()]);
  }
}
