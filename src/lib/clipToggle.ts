/** 動画を止める・動かすボタンをつなぐ。絵と読み上げの名前は、いつも動画の今の状態に合わせる */
export const bindToggle = (video: HTMLVideoElement, button: HTMLButtonElement, onToggle?: (stopped: boolean) => void) => {
  const show = () => {
    button.classList.toggle('is-playing', !video.paused);
    button.setAttribute('aria-label', video.paused ? '動画を再生する' : '動画を止める');
  };
  video.addEventListener('play', show);
  video.addEventListener('pause', show);
  button.addEventListener('click', () => {
    const stop = !video.paused;
    onToggle?.(stop);
    if (stop) video.pause();
    else video.play().catch(() => {});
  });
};
