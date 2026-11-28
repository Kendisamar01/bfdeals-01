import { start } from './app.js';

const fatal = document.querySelector('#fatal');

start().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  if (fatal) {
    fatal.textContent = `The board could not load: ${message}`;
  }
  document.documentElement.dataset.ready = 'error';
});
