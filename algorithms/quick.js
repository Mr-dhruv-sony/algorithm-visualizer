async function quickSort(arr, low, high) {
  if (low >= high) {
    return;
  }

  const pivotIndex = await partition(arr, low, high);
  await quickSort(arr, low, pivotIndex - 1);
  await quickSort(arr, pivotIndex + 1, high);
}

async function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  resetBarColors();
  colorBar(high, "focus");
  playTone(pivot, 0.05, "sawtooth", 0.022);

  for (let j = low; j < high; j += 1) {
    colorBar(j, "compare");
    incrementComparisons();
    playTone(arr[j], 0.035, "square", 0.018);
    await sleep(getDelay());

    if (arr[j] < pivot) {
      i += 1;

      if (i !== j) {
        swap(arr, i, j);
        incrementSwaps();
        incrementWrites(2);
        updateBar(i, arr[i]);
        updateBar(j, arr[j]);
        playTone(arr[i], 0.05, "triangle", 0.03);
        await sleep(getDelay());
      }

      colorBar(i, "sorted");
    }

    if (j !== high) {
      colorBar(j, "default");
    }
  }

  if (i + 1 !== high) {
    swap(arr, i + 1, high);
    incrementSwaps();
    incrementWrites(2);
    updateBar(i + 1, arr[i + 1]);
    updateBar(high, arr[high]);
    await sleep(getDelay());
  }

  playTone(arr[i + 1], 0.06, "triangle", 0.03);
  colorBar(high, "default");
  colorBar(i + 1, "sorted");

  return i + 1;
}
