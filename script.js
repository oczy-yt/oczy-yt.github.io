// A video cover becomes the YouTube player only when clicked, so the pages stay light.
// Without JavaScript, or with Ctrl+click, the link opens the video on YouTube.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a.player');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();

  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.id}?autoplay=1`;
  frame.title = link.querySelector('.video-title').textContent;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allowFullscreen = true;

  const card = document.createElement('div');
  card.className = 'player';
  card.append(link.querySelector('.video'), link.querySelector('.video-title'));
  card.querySelector('.video').replaceChildren(frame);
  link.replaceWith(card);
});

// Copies the address and confirms it on the button for two seconds.
const copyButton = document.getElementById('copy-email');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = 'Copied!';
    } catch {
      copyButton.textContent = 'Could not copy';
    }
    setTimeout(() => { copyButton.textContent = 'Copy email'; }, 2000);
  });
}
