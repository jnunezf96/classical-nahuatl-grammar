const icon = (path) => Object.freeze({
  viewBox: '0 0 24 24',
  path,
  strokeWidth: 1.8,
});

export const CLASSICAL_ACTION_ICONS = Object.freeze({
  apply: icon('M5 12.5 9.2 17 19 7'),
  clear: icon('M6 6 18 18 M18 6 6 18'),
  previous: icon('M15 5 8 12 15 19'),
  next: icon('M9 5 16 12 9 19'),
  expand: icon('M8 3H3v5 M3 3l7 7 M16 21h5v-5 M21 21l-7-7'),
  collapse: icon('M10 3v7H3 M3 10l7-7 M14 21v-7h7 M21 14l-7 7'),
  settings: icon('M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.6 5.6 7 7 M17 17l1.4 1.4 M18.4 5.6 17 7 M7 17l-1.4 1.4'),
  download: icon('M12 3v11 M7.5 10.5 12 15l4.5-4.5 M5 20h14'),
  history: icon('M4 12a8 8 0 1 0 2.3-5.6 M4 5v4h4 M12 7v5l3 2'),
  choose: icon('M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5'),
  toggle: icon('M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7Z M16 12h.01'),
  edit: icon('M5 19h4L19 9l-4-4L5 15v4Z M13.5 6.5l4 4'),
  add: icon('M12 5v14 M5 12h14'),
  remove: icon('M5 12h14'),
  lock: icon('M6 10h12v10H6z M8 10V7a4 4 0 0 1 8 0v3'),
  info: icon('M12 10v6 M12 7h.01 M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z'),
  copy: icon('M8 8h11v12H8z M5 16H4V4h12v1'),
  sourceVnc: icon('M4 5h16v14H4z M8 9h8 M8 13h5'),
  sourceNnc: icon('M4 5h16v14H4z M7 9h10 M7 13h10'),
  stem: icon('M4 7h16 M7 4v16 M12 4v16 M17 4v16'),
  embed: icon('M5 5h6v6H5z M13 13h6v6h-6z M11 8h3v3'),
  transitive: icon('M5 7h14 M15 3l4 4-4 4 M19 17H5 M9 13l-4 4 4 4'),
  derivation: icon('M5 5h5v5H5z M14 14h5v5h-5z M10 7h4v10h-4'),
  support: icon('M12 4v16 M4 12h16 M7 7l10 10 M17 7 7 17'),
  result: icon('M4 5h16v14H4z M7 9h10 M7 13h6'),
  direct: icon('M5 12h14 M15 7l5 5-5 5'),
  causative: icon('M5 12h9 M11 7l5 5-5 5 M16 12h3'),
  applicative: icon('M5 12h14 M12 5v14'),
  addObject: icon('M5 6h8v8H5z M17 13v6 M14 16h6'),
  removeObject: icon('M5 6h8v8H5z M14 16h6'),
  positive: icon('M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M8 12h8 M12 8v8'),
  negative: icon('M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M8 12h8'),
  fact: icon('M6 4h12v16H6z M9 8h6 M9 12h6 M9 16h4'),
  scope: icon('M4 7h16 M4 12h16 M4 17h16'),
  data: icon('M5 5h14v14H5z M8 8h8 M8 12h8 M8 16h5'),
  unlock: icon('M6 10h12v10H6z M8 10V7a4 4 0 0 1 7-2'),
  undo: icon('M9 7 4 12l5 5 M5 12h8a6 6 0 0 1 6 6'),
  fork: icon('M7 5v6a5 5 0 0 0 5 5h5 M17 13l3 3-3 3 M7 5h.01'),
  continue: icon('M7 5v14l11-7z'),
  pathway: icon('M5 6h14 M5 12h14 M5 18h14 M8 4v4 M16 10v4 M10 16v4'),
  compare: icon('M4 6h7v12H4z M13 6h7v12h-7z M11 12h2'),
  record: icon('M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z'),
  stop: icon('M6 6h12v12H6z'),
  discard: icon('M6 6h12 M9 6V4h6v2 M8 9v7 M12 9v7 M16 9v7 M6 6l1 14h10l1-14'),
  concern: icon('M12 4 3 20h18L12 4Z M12 10v4 M12 17h.01'),
  operation: icon('M4 6h16v12H4z M8 10h8 M8 14h5'),
  voice: icon('M5 12h14 M15 7l4 5-4 5 M5 7h5'),
  mood: icon('M6 7h12 M6 12h12 M6 17h7'),
  tense: icon('M12 5v7l4 3 M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z'),
  number: icon('M7 4v16 M17 4v16 M4 8h16 M4 16h16'),
  person: icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21a7 7 0 0 1 14 0'),
  participant: icon('M5 6h14v12H5z M8 10h8 M8 14h5'),
  relation: icon('M5 12h5 M14 12h5 M10 8l4 4-4 4'),
  order: icon('M5 6h14 M5 12h10 M5 18h6'),
  writing: icon('M5 19h4L19 9l-4-4L5 15v4Z M13.5 6.5l4 4'),
  preview: icon('M3 12s3-5 9-5 9 5 9 5-3 5-9 5-9-5-9-5Z M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z'),
  save: icon('M5 4h12l2 2v14H5z M8 4v5h8V4 M9 20v-6h6v6'),
  restore: icon('M5 12a7 7 0 1 0 2-5 M5 5v5h5'),
  particle: icon('M5 7h14 M5 12h14 M5 17h14'),
  modifier: icon('M4 12h16 M8 8l-4 4 4 4 M16 8l4 4-4 4'),
  compound: icon('M4 7h6v10H4z M14 7h6v10h-6z M10 12h4'),
  name: icon('M5 5h14v14H5z M8 9h8 M8 13h5'),
  place: icon('M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'),
  calendar: icon('M5 5h14v14H5z M8 3v4 M16 3v4 M5 9h14'),
  attitude: icon('M5 8h14 M5 12h10 M5 16h7'),
  quality: icon('M12 4l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.3-4.5 2.3.9-5-3.6-3.5 5-.7Z'),
  quantity: icon('M5 5h14v14H5z M8 9h8 M8 13h8 M8 17h5'),
  direction: icon('M4 12h16 M15 7l5 5-5 5'),
  sentence: icon('M4 6h16 M4 12h16 M4 18h10'),
});

export function getClassicalActionIconDefinition(actionName) {
  const definition = CLASSICAL_ACTION_ICONS[actionName];
  if (!definition) throw new Error(`Unknown classical action icon: ${actionName}`);
  return definition;
}

export function createClassicalActionIcon(actionName, documentObject = globalThis.document) {
  const definition = getClassicalActionIconDefinition(actionName);
  if (!documentObject?.createElementNS) throw new Error('A document is required to create an action icon');
  const svg = documentObject.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'classical-action-icon');
  svg.setAttribute('viewBox', definition.viewBox);
  svg.setAttribute('width', '1em');
  svg.setAttribute('height', '1em');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = documentObject.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', definition.path);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', String(definition.strokeWidth));
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

export function appendClassicalActionIcon(button, actionName, documentObject = button?.ownerDocument) {
  const svg = createClassicalActionIcon(actionName, documentObject);
  button.prepend(svg);
  button.classList.add('classical-action-button');
  return svg;
}

export function renderClassicalActionIconMarkup(actionName) {
  const definition = getClassicalActionIconDefinition(actionName);
  return `<svg class="classical-action-icon" viewBox="${definition.viewBox}" width="1em" height="1em" aria-hidden="true" focusable="false"><path d="${definition.path}" fill="none" stroke="currentColor" stroke-width="${definition.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
}
