async function insertionSort() {
  markSorted([0]);

  for (let i = 1; i < array.length; i += 1) {
    const key = array[i];
    let j = i - 1;

    resetBarColors([...Array(i).keys()]);
    markSorted([...Array(i).keys()]);
    colorBar(i, "focus");
    playTone(key, 0.04, "triangle", 0.02);
    await sleep(getDelay());

    while (j >= 0 && array[j] > key) {
      colorBar(j, "compare");
      playTone(array[j], 0.035, "square", 0.018);
      await sleep(getDelay());

      array[j + 1] = array[j];
      updateBar(j + 1, array[j + 1]);

      colorBar(j, "default");
      j -= 1;
    }

    array[j + 1] = key;
    updateBar(j + 1, key);
    playTone(key, 0.05, "triangle", 0.03);
    markSorted([...Array(i + 1).keys()]);
  }
}
