// Static public pages share the same organizational model, without a grammar runtime.
import {installInterfaceTool} from './interface_runtime.mjs?coreStem=20261023-1&v=20261012-interface-tool-3&ownerDecision=20261031-2';

const notFoundHome = document.getElementById('classical-not-found-home');
const legacyPath = notFoundHome && location.pathname.match(/^(\/classical-nahuatl-grammar)?\/r\/([1-9][0-9]*\/[A-Za-z0-9_/-]+)$/);
const incoming = new URL(location.href);
if (legacyPath && legacyPath[2].length <= 16000 && !incoming.searchParams.has('r')) {
  const destination = new URL(legacyPath[1] ? notFoundHome.href : '/', incoming);
  destination.search = incoming.search;
  destination.searchParams.set('r', legacyPath[2]);
  destination.hash = incoming.hash;
  location.replace(destination.href);
} else {
  installInterfaceTool(document).catch(error=>console.error('Interface organization tool:',error));
}
