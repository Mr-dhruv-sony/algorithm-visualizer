async function radixSort() {
  const max = Math.max(...array, 0);

  for (let exponent = 1; Math.floor(max / exponent) > 0; exponent *= 10) {
    await countingSortByDigit(exponent);
  }
}

async function countingSortByDigit(exponent) {
  const output = new Array(array.length).fill(0);
  const count = new Array(10).fill(0);

  for (let index = 0; index < array.length; index += 1) {
    resetBarColors();
    colorBar(index, "focus");
    const digit = Math.floor(array[index] / exponent) % 10;
    count[digit] += 1;
    playTone(array[index], 0.03, "sine", 0.016);
    await sleep(Math.max(12, Math.floor(getDelay() * 0.55)));
  }

  for (let index = 1; index < 10; index += 1) {
    count[index] += count[index - 1];
  }

  for (let index = array.length - 1; index >= 0; index -= 1) {
    const digit = Math.floor(array[index] / exponent) % 10;
    output[count[digit] - 1] = array[index];
    count[digit] -= 1;
  }

  for (let index = 0; index < array.length; index += 1) {
    array[index] = output[index];
    incrementWrites();
    updateBar(index, array[index]);
    colorBar(index, "sorted");
    playTone(array[index], 0.04, "triangle", 0.02);
    await sleep(Math.max(12, Math.floor(getDelay() * 0.55)));
  }
}
