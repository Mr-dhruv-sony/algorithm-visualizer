async function shellSort() {
  const length = array.length;

  for (let gap = Math.floor(length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < length; i += 1) {
      const temp = array[i];
      let j = i;

      resetBarColors();
      colorBar(i, "focus");
      playTone(temp, 0.04, "triangle", 0.02);
      await sleep(getDelay());

      while (j >= gap) {
        colorBar(j - gap, "compare");
        incrementComparisons();
        playTone(array[j - gap], 0.035, "square", 0.018);
        await sleep(getDelay());

        if (array[j - gap] <= temp) {
          colorBar(j - gap, "default");
          break;
        }

        array[j] = array[j - gap];
        incrementWrites();
        updateBar(j, array[j]);
        colorBar(j, "focus");
        await sleep(getDelay());
        j -= gap;
      }

      array[j] = temp;
      incrementWrites();
      updateBar(j, array[j]);
      playTone(temp, 0.05, "triangle", 0.025);
    }
  }
}
