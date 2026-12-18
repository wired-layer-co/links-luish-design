const button = document.querySelector('footer button');
const dialog = document.querySelector('dialog');
const label = button.querySelector('span');
const initialLabel = label.textContent;
const icon = button.querySelector('img');
const url = document.querySelector('[rel=canonical]').href;
let reset;
button.hidden = false;
button.onclick = async () => {
  if (navigator.share) {
    try {
      await navigator.share({title: document.title, url});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  if (dialog.showModal) dialog.showModal();
  else window.prompt(button.dataset.prompt, url);
};
document.querySelector('#copy').onclick = async () => {
  dialog.close();
  try {
    await navigator.clipboard.writeText(url);
    icon.src = 'check.svg';
    label.textContent = button.dataset.copied;
    clearTimeout(reset);
    reset = setTimeout(() => {
      icon.src = 'share-network.svg';
      label.textContent = initialLabel;
    }, 2400);
  } catch {
    window.prompt(button.dataset.prompt, url);
  }
};
