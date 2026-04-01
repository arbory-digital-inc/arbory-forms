import {
  decorateBlock,
  decorateBlocks,
  decorateButtons,
  decorateIcons,
  decorateSections,
  loadBlock,
<<<<<<< HEAD
<<<<<<< HEAD
  loadScript,
=======
>>>>>>> d92b6b3 (Adding in files from forms demo project)
=======
  loadScript,
>>>>>>> 26d8c98 (Rebase onto latest Forms archetype (BP))
  loadSections,
} from './aem.js';
import { decorateRichtext } from './editor-support-rte.js';
import { decorateMain } from './scripts.js';

<<<<<<< HEAD
<<<<<<< HEAD
let promiseChanges$ = Promise.resolve();

async function applyChanges(event) {
  await promiseChanges$;

=======
async function applyChanges(event) {
>>>>>>> 5387c34 (Initial commit)
=======
async function applyChanges(event) {
>>>>>>> d92b6b3 (Adding in files from forms demo project)
  // redecorate default content and blocks on patches (in the properties rail)
  const { detail } = event;

  const resource = detail?.request?.target?.resource // update, patch components
    || detail?.request?.target?.container?.resource // update, patch, add to sections
    || detail?.request?.to?.container?.resource; // move in sections
  if (!resource) return false;
  const updates = detail?.response?.updates;
  if (!updates.length) return false;
  const { content } = updates[0];
  if (!content) return false;

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 26d8c98 (Rebase onto latest Forms archetype (BP))
  // load dompurify
  await loadScript(`${window.hlx.codeBasePath}/scripts/dompurify.min.js`);

  const sanitizedContent = window.DOMPurify.sanitize(content, { USE_PROFILES: { html: true } });
  const parsedUpdate = new DOMParser().parseFromString(sanitizedContent, 'text/html');
<<<<<<< HEAD
=======
  const parsedUpdate = new DOMParser().parseFromString(content, 'text/html');
>>>>>>> d92b6b3 (Adding in files from forms demo project)
=======
>>>>>>> 26d8c98 (Rebase onto latest Forms archetype (BP))
  const element = document.querySelector(`[data-aue-resource="${resource}"]`);

  if (element) {
    if (element.matches('main')) {
      const newMain = parsedUpdate.querySelector(`[data-aue-resource="${resource}"]`);
<<<<<<< HEAD
<<<<<<< HEAD
      if (!newMain) return false;
=======
>>>>>>> 5387c34 (Initial commit)
=======
>>>>>>> d92b6b3 (Adding in files from forms demo project)
      newMain.style.display = 'none';
      element.insertAdjacentElement('afterend', newMain);
      decorateMain(newMain);
      decorateRichtext(newMain);
      await loadSections(newMain);
      element.remove();
      newMain.style.display = null;
      // eslint-disable-next-line no-use-before-define
<<<<<<< HEAD
<<<<<<< HEAD
      attachEventListeners(newMain);
=======
      attachEventListners(newMain);
>>>>>>> 5387c34 (Initial commit)
=======
      attachEventListners(newMain);
>>>>>>> d92b6b3 (Adding in files from forms demo project)
      return true;
    }

    const block = element.parentElement?.closest('.block[data-aue-resource]') || element?.closest('.block[data-aue-resource]');
    if (block) {
      const blockResource = block.getAttribute('data-aue-resource');
      const newBlock = parsedUpdate.querySelector(`[data-aue-resource="${blockResource}"]`);
<<<<<<< HEAD
      if (newBlock) {
=======
      if (block.dataset.aueModel === 'form') {
        return true;
      } else if (newBlock) {
>>>>>>> d92b6b3 (Adding in files from forms demo project)
        newBlock.style.display = 'none';
        block.insertAdjacentElement('afterend', newBlock);
        decorateButtons(newBlock);
        decorateIcons(newBlock);
        decorateBlock(newBlock);
        decorateRichtext(newBlock);
        await loadBlock(newBlock);
        block.remove();
        newBlock.style.display = null;
        return true;
      }
    } else {
      // sections and default content, may be multiple in the case of richtext
      const newElements = parsedUpdate.querySelectorAll(`[data-aue-resource="${resource}"],[data-richtext-resource="${resource}"]`);
      if (newElements.length) {
        const { parentElement } = element;
        if (element.matches('.section')) {
          const [newSection] = newElements;
          newSection.style.display = 'none';
          element.insertAdjacentElement('afterend', newSection);
          decorateButtons(newSection);
          decorateIcons(newSection);
          decorateRichtext(newSection);
          decorateSections(parentElement);
          decorateBlocks(parentElement);
          await loadSections(parentElement);
          element.remove();
          newSection.style.display = null;
        } else {
          element.replaceWith(...newElements);
          decorateButtons(parentElement);
          decorateIcons(parentElement);
          decorateRichtext(parentElement);
        }
        return true;
      }
    }
  }

  return false;
}

<<<<<<< HEAD
<<<<<<< HEAD
function attachEventListeners(main) {
=======
function attachEventListners(main) {
>>>>>>> 5387c34 (Initial commit)
=======
async function attachEventListners(main) {
>>>>>>> d92b6b3 (Adding in files from forms demo project)
  [
    'aue:content-patch',
    'aue:content-update',
    'aue:content-add',
    'aue:content-move',
    'aue:content-remove',
    'aue:content-copy',
  ].forEach((eventType) => main?.addEventListener(eventType, async (event) => {
    event.stopPropagation();
<<<<<<< HEAD
<<<<<<< HEAD
    promiseChanges$ = applyChanges(event);
    const applied = await promiseChanges$;
=======
    const applied = await applyChanges(event);
>>>>>>> 5387c34 (Initial commit)
    if (!applied) window.location.reload();
  }));
}

<<<<<<< HEAD
attachEventListeners(document.querySelector('main'));
=======
attachEventListners(document.querySelector('main'));
>>>>>>> 5387c34 (Initial commit)

// decorate rich text
// this has to happen after decorateMain(), and everythime decorateBlocks() is called
decorateRichtext();
// in cases where the block decoration is not done in one synchronous iteration we need to listen
// for new richtext-instrumented elements. this happens for example when using experimentation.
const observer = new MutationObserver(() => decorateRichtext());
observer.observe(document, { attributeFilter: ['data-richtext-prop'], subtree: true });
=======
    const applied = await applyChanges(event);
    if (!applied) window.location.reload();
  }));
  const module = await import('./form-editor-support.js');
  module.attachEventListners(main);
}

attachEventListners(document.querySelector('main'));
<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> d92b6b3 (Adding in files from forms demo project)
=======
 
>>>>>>> dd66261 (Incrementing files (cdn hanging on))
=======

// decorate rich text
// this has to happen after decorateMain(), and everythime decorateBlocks() is called
decorateRichtext();
// in cases where the block decoration is not done in one synchronous iteration we need to listen
// for new richtext-instrumented elements. this happens for example when using experimentation.
const observer = new MutationObserver(() => decorateRichtext());
observer.observe(document, { attributeFilter: ['data-richtext-prop'], subtree: true });
>>>>>>> 26d8c98 (Rebase onto latest Forms archetype (BP))
