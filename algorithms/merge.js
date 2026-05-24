async function mergeSort(arr, left, right) {
  if (left >= right) {
    return;
  }

  const mid = Math.floor((left + right) / 2);
  await mergeSort(arr, left, mid);
  await mergeSort(arr, mid + 1, right);
  await merge(arr, left, mid, right);
}

async function merge(arr, left, mid, right) {
  const temp = [];
  let i = left;
  let j = mid + 1;

  while (i <= mid && j <= right) {
    resetBarColors();
    colorBar(i, "compare");
    colorBar(j, "focus");
    incrementComparisons();
    playTone(arr[i], 0.035, "square", 0.018);
    playTone(arr[j], 0.035, "sine", 0.018);
    await sleep(getDelay());

    if (arr[i] <= arr[j]) {
      temp.push(arr[i]);
      i += 1;
    } else {
      temp.push(arr[j]);
      j += 1;
    }
  }

  while (i <= mid) {
    temp.push(arr[i]);
    i += 1;
  }

  while (j <= right) {
    temp.push(arr[j]);
    j += 1;
  }

  for (let index = left; index <= right; index += 1) {
    arr[index] = temp[index - left];
    incrementWrites();
    updateBar(index, arr[index]);
    colorBar(index, "sorted");
    playTone(arr[index], 0.05, "triangle", 0.025);
    await sleep(getDelay());
  }
}
