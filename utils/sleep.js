function sleep(ms) {
  if (typeof window.waitForPlaybackTick === "function") {
    return window.waitForPlaybackTick(ms);
  }

  return new Promise((resolve) => setTimeout(resolve, ms));
}
