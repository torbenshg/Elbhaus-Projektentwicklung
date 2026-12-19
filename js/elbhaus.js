// Anfragen werden als fertige E-Mail geöffnet: GitHub Pages kann keine Formulare verarbeiten.
window.elbhausMail = function (data, message, topic) {
  const address = String(data.get('objektadresse') || '').replace(/[\r\n]+/g, ' ');
  const body = [topic ? 'Anliegen: ' + topic : '', 'Objektadresse: ' + address, 'Name: ' + (data.get('name') || ''), 'Telefon: ' + (data.get('telefon') || 'nicht angegeben'), data.get('email') ? 'E-Mail: ' + data.get('email') : '', '', message].filter((line, i, all) => line || !(i && all[i - 1] === '' ) ).filter((line, i) => i || line).join('\r\n');
  window.location.href = 'mailto:info@elbhaus-projekt.de?subject=' + encodeURIComponent('Anfrage: ' + address) + '&body=' + encodeURIComponent(body);
};
(function () {
  const form = document.querySelector('[data-mail-form]');
  if (!form) return;
  // Anliegen kommt nur noch über den Link, zum Beispiel ?anliegen=schnellcheck
  const topics = { erstgespraech: 'Erstgespräch', schnellcheck: 'Schnellcheck', machbarkeitsstudie: 'Machbarkeitsstudie', begleitung: 'Individuelle Begleitung' };
  const topic = topics[new URLSearchParams(location.search).get('anliegen')] || '';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    data.set('objektadresse', data.get('strasse') + ', ' + data.get('plz') + ' ' + data.get('ort'));
    if (data.has('vorname')) data.set('name', (String(data.get('vorname')).trim() + ' ' + String(data.get('nachname')).trim()).trim());
    window.elbhausMail(data, String(data.get('nachricht') || ''), topic);
    form.querySelector('.eb-status').textContent = 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Bitte senden Sie die Nachricht dort ab. Falls nichts passiert, schreiben Sie direkt an info@elbhaus-projekt.de.';
  });
})();
(function () {
  if (!document.getElementById('pf2')) return;

  const types = [
    ['efh', 'Einfamilienhaus', 'Haus mit eigenem Grundstück'],
    ['mfh', 'Mehrfamilienhaus', 'Gebäude mit mehreren Wohnungen'],
    ['land', 'Unbebautes Grundstück', 'Baulücke oder freie Fläche'],
    ['other', 'Sonstige Immobilie', 'Besondere oder gemischte Nutzung'],
  ];

  const situations = {
    efh: [
      ['garden', 'Großer Garten oder großes Grundstück', 'Freie Fläche hinter oder neben dem Haus'],
      ['attic', 'Unausgebautes Dachgeschoss', 'Dachraum könnte zusätzliche Fläche bieten'],
      ['old', 'Kleiner oder älterer Bestand', 'Bessere Grundstücksausnutzung denkbar'],
      ['sell', 'Verkauf wird erwogen', 'Potenzial vor der Vermarktung klären'],
    ],
    mfh: [
      ['attic', 'Ungenutztes Dachgeschoss', 'Dachraum könnte ausgebaut werden'],
      ['flat', 'Flachdach oder niedriger Gebäudeteil', 'Aufstockung könnte möglich sein'],
      ['yard', 'Großer Hof oder freie Fläche', 'Zusätzlicher Baukörper denkbar'],
      ['sell', 'Verkauf wird erwogen', 'Potenzial vor der Vermarktung klären'],
    ],
    land: [
      ['gap', 'Baulücke', 'Freie Fläche zwischen bestehender Bebauung'],
      ['rear', 'Rückwärtiges Grundstück', 'Bauplatz im hinteren Bereich denkbar'],
      ['unclear', 'Baurecht unklar', 'Planungsrecht zuerst belastbar prüfen'],
      ['sell', 'Verkauf wird erwogen', 'Potenzial vor der Vermarktung klären'],
    ],
    garage: [
      ['garages', 'Garagenhof', 'Neuordnung oder andere Bebauung prüfen'],
      ['parking', 'Größere Stellplatzfläche', 'Fläche könnte mehrfach genutzt werden'],
      ['outbuildings', 'Nebengebäude oder Lagerfläche', 'Bestand neu ordnen oder ersetzen'],
      ['sell', 'Verkauf wird erwogen', 'Potenzial vor der Vermarktung klären'],
    ],
    other: [
      ['garages', 'Stellplatz- und Garagenflächen', 'Flächen neu ordnen oder entwickeln'],
      ['unclearPotential', 'Potenzial noch unklar', 'Erste Einordnung möglicher Potenziale'],
      ['change', 'Nutzung soll geändert werden', 'Alternative Nutzungsmöglichkeiten prüfen'],
      ['sell', 'Verkauf wird erwogen', 'Potenzial vor der Vermarktung klären'],
    ],
  };

  const ideas = {
    garden: [
      ['Grundstücksteilung', 'Prüfung, ob eine Teilfläche als eigenständiger Bauplatz entwickelt werden kann.', 'garden'],
      ['Hinterlandbebauung', 'Untersuchung eines zusätzlichen Wohngebäudes im rückwärtigen Grundstücksbereich.', 'rear'],
    ],
    attic: [['Dachgeschossausbau', 'Prüfung zusätzlicher Wohnfläche oder neuer Wohneinheiten im Dachraum.', 'attic']],
    old: [
      ['Anbau oder Erweiterung', 'Zusätzliche Nutzfläche am bestehenden Gebäude untersuchen.', 'extension'],
      ['Ersatzneubau', 'Prüfen, ob ein Neubau eine sinnvollere Flächennutzung ermöglichen kann.', 'old'],
    ],
    sell: [
      ['Baurecht vor dem Verkauf klären', 'Mögliche Bebauung konkretisieren und als Mehrwert im Verkauf sichtbar machen.', 'sell'],
      ['Entwicklungsstrategie vorbereiten', 'Entwicklungs- und Verkaufswege wirtschaftlich miteinander vergleichen.', 'unclear'],
    ],
    flat: [['Aufstockung', 'Prüfung eines zusätzlichen Geschosses oder einer zurückgesetzten Ergänzung.', 'flat']],
    yard: [['Innenhofbebauung', 'Zusätzliche Bebauung auf freien Hof- oder Grundstücksflächen untersuchen.', 'yard']],
    gap: [['Baulückenbebauung', 'Mögliche Baukörper und Nutzungen für die freie Fläche entwickeln.', 'gap']],
    rear: [['Hinterlandbebauung', 'Eigenständigen Bauplatz im rückwärtigen Bereich des Grundstücks prüfen.', 'rear']],
    unclear: [['Baurechtsprüfung', 'Planungsrechtliche Rahmenbedingungen und realistische Bebauungsoptionen klären.', 'unclear']],
    unclearPotential: [['Potenzialprüfung', 'Mögliche Entwicklungsansätze für die Immobilie systematisch untersuchen.', 'unclear']],
    change: [['Nutzungsänderung', 'Neue Nutzungskonzepte und die dafür erforderlichen Genehmigungen prüfen.', 'change']],
    garages: [
      ['Garagenhofentwicklung', 'Alternative Bebauung unter Berücksichtigung des Stellplatzbedarfs untersuchen.', 'garages'],
      ['Stellplatzfläche entwickeln', 'Zusätzliche Nutzung bei einer möglichen Neuordnung der Stellplätze prüfen.', 'parking'],
    ],
    parking: [['Stellplatzfläche entwickeln', 'Zusätzliche Nutzung bei einer möglichen Neuordnung der Stellplätze prüfen.', 'parking']],
    outbuildings: [['Nebengebäude neu ordnen', 'Ersatz, Umbau oder alternative Nutzung der Fläche untersuchen.', 'outbuildings']],
  };

  const diagramBodies = {"efhBase": "<svg class=\"iso\" viewBox=\"-86.5 -60.4 180 118\" aria-hidden=\"true\"><path class=\"b l\" d=\"M-35.2 20.4L7 44.8L7 5.7L-35.2 -18.7Z\"/><path class=\"b r\" d=\"M42.3 24.4L7 44.8L7 5.7L42.3 -14.7Z\"/><path class=\"f\" d=\"M-31.4 17.9L-25 21.6L-25 11.4L-31.4 7.7ZM-17.3 30.7L-10.9 34.4L-10.9 19.5L-17.3 15.9ZM-3.2 34.2L3.2 37.9L3.2 27.7L-3.2 24Z\"/><path class=\"f\" d=\"M36.7 23L30.3 26.7L30.3 16.5L36.7 12.8ZM19 33.2L12.7 36.8L12.7 26.7L19 23Z\"/><path class=\"f\" d=\"M-31.4 -1.6L-25 2L-25 -8.1L-31.4 -11.8ZM-17.3 6.5L-10.9 10.2L-10.9 0L-17.3 -3.7ZM-3.2 14.7L3.2 18.3L3.2 8.1L-3.2 4.5Z\"/><path class=\"f\" d=\"M36.7 3.5L30.3 7.1L30.3 -3.1L36.7 -6.7ZM19 13.6L12.7 17.3L12.7 7.1L19 3.5Z\"/><path class=\"b o\" d=\"M0 -39.1L42.3 -14.7L24.7 -22.4L-17.6 -46.8Z\"/><path class=\"b r\" d=\"M42.3 -14.7L7 5.7L24.7 -22.4Z\"/><path class=\"b l\" d=\"M-35.2 -18.7L7 5.7L24.7 -22.4L-17.6 -46.8Z\"/><path class=\"f\" d=\"M27.8 -9.5L21.5 -5.9L21.5 -14.4L27.8 -18.1Z\"/><path class=\"b o\" d=\"M-5 -47.7L-0.1 -44.8L-5 -42L-9.9 -44.8Z\"/><path class=\"b l\" d=\"M-9.9 -36.7L-5 -33.8L-5 -42L-9.9 -44.8Z\"/><path class=\"b r\" d=\"M-0.1 -36.7L-5 -33.8L-5 -42L-0.1 -44.8Z\"/></svg>", "mfhBase": "<svg class=\"iso\" viewBox=\"-81 -56.4 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -46.6L53.8 -15.5L17.9 5.2L-35.9 -25.9Z\"/><path class=\"b l\" d=\"M-35.9 20.7L17.9 51.8L17.9 5.2L-35.9 -25.9Z\"/><path class=\"b r\" d=\"M53.8 31.1L17.9 51.8L17.9 5.2L53.8 -15.5Z\"/><path class=\"f\" d=\"M-30.3 21L-23.6 24.9L-23.6 15.3L-30.3 11.4ZM-12.3 34.3L-5.6 38.2L-5.6 25.6L-12.3 21.7ZM5.6 41.7L12.3 45.6L12.3 36L5.6 32.1Z\"/><path class=\"f\" d=\"M48.2 31.4L41.5 35.2L41.5 25.6L48.2 21.7ZM30.3 41.7L23.6 45.6L23.6 36L30.3 32.1Z\"/><path class=\"f\" d=\"M-30.3 5.5L-23.6 9.3L-23.6 -0.3L-30.3 -4.2ZM-12.3 15.8L-5.6 19.7L-5.6 10.1L-12.3 6.2ZM5.6 26.2L12.3 30.1L12.3 20.4L5.6 16.6Z\"/><path class=\"f\" d=\"M48.2 15.8L41.5 19.7L41.5 10.1L48.2 6.2ZM30.3 26.2L23.6 30.1L23.6 20.4L30.3 16.6Z\"/><path class=\"f\" d=\"M-30.3 -10.1L-23.6 -6.2L-23.6 -15.8L-30.3 -19.7ZM-12.3 0.3L-5.6 4.2L-5.6 -5.5L-12.3 -9.3ZM5.6 10.6L12.3 14.5L12.3 4.9L5.6 1Z\"/><path class=\"f\" d=\"M48.2 0.3L41.5 4.2L41.5 -5.5L48.2 -9.3ZM30.3 10.6L23.6 14.5L23.6 4.9L30.3 1Z\"/></svg>", "landBase": "<svg class=\"iso\" viewBox=\"-83.6 -25.1 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L70.5 40.7L12.8 74L-57.7 33.3Z\"/><path class=\"b l\" d=\"M-9.8 5a11.1 11.1 0 1 0 22.2 0a11.1 11.1 0 1 0 -22.2 0Z\"/><path class=\"li\" d=\"M1.3 24.4L1.3 6.1\"/><path class=\"b l\" d=\"M5.8 32.3a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0Z\"/><path class=\"li\" d=\"M15.4 50.3L15.4 33.3\"/></svg>", "garageBase": "<svg class=\"iso\" viewBox=\"-71.7 -39.5 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -17.9L67.7 21.2L36.7 39.1L-31 0Z\"/><path class=\"b l\" d=\"M-31 17.9L36.7 57L36.7 39.1L-31 0Z\"/><path class=\"b r\" d=\"M67.7 39.1L36.7 57L36.7 39.1L67.7 21.2Z\"/><path class=\"f\" d=\"M-28.2 19.5L-11.3 29.3L-11.3 15.5L-28.2 5.7ZM-5.6 32.6L11.3 42.3L11.3 28.5L-5.6 18.7ZM16.9 45.6L33.8 55.4L33.8 41.5L16.9 31.7Z\"/></svg>", "otherBase": "<svg class=\"iso\" viewBox=\"-73.8 -46 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -27.7L32.4 -9L-2.8 11.4L-35.2 -7.3Z\"/><path class=\"b l\" d=\"M-35.2 20.4L-2.8 39.1L-2.8 11.4L-35.2 -7.3Z\"/><path class=\"b r\" d=\"M32.4 18.7L-2.8 39.1L-2.8 11.4L32.4 -9Z\"/><path class=\"f\" d=\"M-30.7 14.9L-23.6 18.9L-23.6 7.5L-30.7 3.5ZM-14.5 24.2L-7.4 28.3L-7.4 16.9L-14.5 12.8Z\"/><path class=\"b o\" d=\"M32.4 -33.4L67.7 -13L32.4 7.3L-2.8 -13Z\"/><path class=\"b l\" d=\"M-2.8 39.1L32.4 59.4L32.4 7.3L-2.8 -13Z\"/><path class=\"b r\" d=\"M67.7 39.1L32.4 59.4L32.4 7.3L67.7 -13Z\"/><path class=\"f\" d=\"M2.5 35.2L9.5 39.3L9.5 27.1L2.5 23ZM20.1 45.4L27.1 49.5L27.1 37.2L20.1 33.2Z\"/><path class=\"f\" d=\"M62.4 35.2L55.3 39.3L55.3 27.1L62.4 23ZM44.8 45.4L37.7 49.5L37.7 37.2L44.8 33.2Z\"/><path class=\"f\" d=\"M2.5 9.2L9.5 13.2L9.5 1L2.5 -3.1ZM20.1 19.3L27.1 23.4L27.1 11.2L20.1 7.1Z\"/><path class=\"f\" d=\"M62.4 9.2L55.3 13.2L55.3 1L62.4 -3.1ZM44.8 19.3L37.7 23.4L37.7 11.2L44.8 7.1Z\"/></svg>", "unclearChoice": "<svg class=\"iso\" viewBox=\"-85.5 -24.6 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L64.1 37L9 68.8L-55.1 31.8Z\"/><text class=\"tx\" transform=\"matrix(0.866025 0.5 -0.866025 0.5 4.5 34.4)\" font-size=\"45.88\" text-anchor=\"middle\" y=\"16.5168\">§</text></svg>", "unclearPotentialChoice": "<svg class=\"iso\" viewBox=\"-85.5 -24.6 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L64.1 37L9 68.8L-55.1 31.8Z\"/><text class=\"tx\" transform=\"matrix(0.866025 0.5 -0.866025 0.5 4.5 34.4)\" font-size=\"45.88\" text-anchor=\"middle\" y=\"16.5168\">?</text></svg>", "sellChoice": "<svg class=\"iso\" viewBox=\"-85.5 -24.6 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L64.1 37L9 68.8L-55.1 31.8Z\"/><text class=\"tx\" transform=\"matrix(0.866025 0.5 -0.866025 0.5 4.5 34.4)\" font-size=\"45.88\" text-anchor=\"middle\" y=\"16.5168\">€</text></svg>", "efh": "<svg class=\"iso\" viewBox=\"-74 -28.5 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L96.1 55.5L32 92.5L-64.1 37Z\"/><path class=\"b l\" d=\"M-42.3 30.3L-3.8 52.5L-3.8 17L-42.3 -5.2Z\"/><path class=\"b r\" d=\"M28.2 34L-3.8 52.5L-3.8 17L28.2 -1.5Z\"/><path class=\"f\" d=\"M-38.8 28.1L-33 31.5L-33 22.2L-38.8 18.9ZM-26 39.8L-20.2 43.1L-20.2 29.6L-26 26.3ZM-13.1 42.9L-7.4 46.2L-7.4 37L-13.1 33.7Z\"/><path class=\"f\" d=\"M23.1 32.7L17.3 36.1L17.3 26.8L23.1 23.5ZM7 42L1.3 45.3L1.3 36.1L7 32.7Z\"/><path class=\"f\" d=\"M-38.8 10.4L-33 13.7L-33 4.4L-38.8 1.1ZM-26 17.8L-20.2 21.1L-20.2 11.8L-26 8.5ZM-13.1 25.2L-7.4 28.5L-7.4 19.2L-13.1 15.9Z\"/><path class=\"f\" d=\"M23.1 15L17.3 18.3L17.3 9.1L23.1 5.7ZM7 24.2L1.3 27.6L1.3 18.3L7 15Z\"/><path class=\"b o\" d=\"M-10.3 -23.7L28.2 -1.5L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"b r\" d=\"M28.2 -1.5L-3.8 17L12.2 -8.5Z\"/><path class=\"b l\" d=\"M-42.3 -5.2L-3.8 17L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"f\" d=\"M15.1 3.2L9.3 6.5L9.3 -1.3L15.1 -4.6Z\"/><path class=\"b o\" d=\"M-14.8 -31.5L-10.3 -28.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b l\" d=\"M-19.3 -21.5L-14.8 -18.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b r\" d=\"M-10.3 -21.5L-14.8 -18.9L-14.8 -26.3L-10.3 -28.9Z\"/><path class=\"st\" d=\"M51.3 29.6L-12.8 66.6\"/><path class=\"n o\" d=\"M45.5 7L75 24.1L41.7 43.3L12.2 26.3Z\"/><path class=\"n l\" d=\"M12.2 61.8L41.7 78.8L41.7 43.3L12.2 26.3Z\"/><path class=\"n r\" d=\"M75 59.6L41.7 78.8L41.7 43.3L75 24.1Z\"/><path class=\"nf\" d=\"M15.5 59.8L23.6 64.5L23.6 54.5L15.5 49.9ZM30.3 68.4L38.3 73L38.3 63L30.3 58.4Z\"/><path class=\"nf\" d=\"M70.7 58.2L62.6 62.8L62.6 52.8L70.7 48.2ZM54 67.8L46 72.4L46 62.4L54 57.8Z\"/><path class=\"nf\" d=\"M15.5 42.1L23.6 46.7L23.6 36.7L15.5 32.1ZM30.3 50.6L38.3 55.2L38.3 45.2L30.3 40.6Z\"/><path class=\"nf\" d=\"M70.7 40.4L62.6 45L62.6 35.1L70.7 30.4ZM54 50L46 54.7L46 44.7L54 40.1Z\"/></svg>", "mfh": "<svg class=\"iso\" viewBox=\"-77.2 -50.5 180 118\" aria-hidden=\"true\"><path class=\"b l\" d=\"M-38.5 22.2L25.6 59.2L25.6 26.6L-38.5 -10.4Z\"/><path class=\"b r\" d=\"M64.1 37L25.6 59.2L25.6 26.6L64.1 4.4Z\"/><path class=\"f\" d=\"M-33.6 21.3L-27.2 25L-27.2 16.1L-33.6 12.4ZM-17.6 34.2L-11.2 37.9L-11.2 25.3L-17.6 21.6ZM-1.6 39.8L4.8 43.5L4.8 34.6L-1.6 30.9ZM14.4 49L20.8 52.7L20.8 43.8L14.4 40.1Z\"/><path class=\"f\" d=\"M57.7 37L51.3 40.7L51.3 31.8L57.7 28.1ZM38.5 48.1L32 51.8L32 42.9L38.5 39.2Z\"/><path class=\"f\" d=\"M-33.6 5L-27.2 8.7L-27.2 -0.2L-33.6 -3.9ZM-17.6 14.2L-11.2 17.9L-11.2 9.1L-17.6 5.4ZM-1.6 23.5L4.8 27.2L4.8 18.3L-1.6 14.6ZM14.4 32.7L20.8 36.4L20.8 27.6L14.4 23.9Z\"/><path class=\"f\" d=\"M57.7 20.7L51.3 24.4L51.3 15.5L57.7 11.8ZM38.5 31.8L32 35.5L32 26.6L38.5 22.9Z\"/><path class=\"n o\" d=\"M0 -32.6L64.1 4.4L44.9 -5.2L-19.2 -42.2Z\"/><path class=\"n r\" d=\"M64.1 4.4L25.6 26.6L44.9 -5.2Z\"/><path class=\"n l\" d=\"M-38.5 -10.4L25.6 26.6L44.9 -5.2L-19.2 -42.2Z\"/><path class=\"nf\" d=\"M48.7 8.1L41 12.6L41 4.4L48.7 0Z\"/><path class=\"nf\" d=\"M-23.1 -15.8L-16.7 -12.1L-9.6 -23.8L-16 -27.5ZM-3.2 -4.3L3.2 -0.6L10.3 -12.3L3.8 -16ZM16.7 7.2L23.1 10.9L30.1 -0.8L23.7 -4.5Z\"/></svg>", "land": "<svg class=\"iso\" viewBox=\"-83.6 -31.2 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L70.5 40.7L12.8 74L-57.7 33.3Z\"/><path class=\"n o\" d=\"M6.4 -18.5L42.3 2.2L9 21.5L-26.9 0.7Z\"/><path class=\"n l\" d=\"M-26.9 36.3L9 57L9 21.5L-26.9 0.7Z\"/><path class=\"n r\" d=\"M42.3 37.7L9 57L9 21.5L42.3 2.2Z\"/><path class=\"nf\" d=\"M-21.9 35.2L-13.9 39.9L-13.9 29.9L-21.9 25.3ZM-4 45.6L4 50.2L4 40.2L-4 35.6Z\"/><path class=\"nf\" d=\"M38 36.4L30 41L30 31L38 26.4ZM21.3 46L13.3 50.6L13.3 40.6L21.3 36Z\"/><path class=\"nf\" d=\"M-21.9 17.5L-13.9 22.1L-13.9 12.1L-21.9 7.5ZM-4 27.8L4 32.5L4 22.5L-4 17.9Z\"/><path class=\"nf\" d=\"M38 18.6L30 23.2L30 13.2L38 8.6ZM21.3 28.2L13.3 32.8L13.3 22.8L21.3 18.2Z\"/></svg>", "garage": "<svg class=\"iso\" viewBox=\"-82 -17 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L89.7 51.8L16 94.4L-73.7 42.6Z\"/><path class=\"n o\" d=\"M28.2 -10.4L74.3 16.3L42.3 34.8L-3.8 8.1Z\"/><path class=\"n l\" d=\"M-3.8 42.2L42.3 68.8L42.3 34.8L-3.8 8.1Z\"/><path class=\"n r\" d=\"M74.3 50.3L42.3 68.8L42.3 34.8L74.3 16.3Z\"/><path class=\"nf\" d=\"M0 40.7L7.7 45.1L7.7 35.5L0 31.1ZM15.4 49.6L23.1 54L23.1 44.4L15.4 40ZM30.8 58.5L38.5 62.9L38.5 53.3L30.8 48.8Z\"/><path class=\"nf\" d=\"M70.2 49L62.5 53.5L62.5 43.8L70.2 39.4ZM54.2 58.3L46.5 62.7L46.5 53.1L54.2 48.7Z\"/><path class=\"nf\" d=\"M0 23.7L7.7 28.1L7.7 18.5L0 14.1ZM15.4 32.6L23.1 37L23.1 27.4L15.4 22.9ZM30.8 41.4L38.5 45.9L38.5 36.3L30.8 31.8Z\"/><path class=\"nf\" d=\"M70.2 32L62.5 36.4L62.5 26.8L70.2 22.4ZM54.2 41.3L46.5 45.7L46.5 36.1L54.2 31.6Z\"/><path class=\"b o\" d=\"M-42.3 17L15.4 50.3L-3.8 61.4L-61.5 28.1Z\"/><path class=\"b l\" d=\"M-61.5 42.9L-3.8 76.2L-3.8 61.4L-61.5 28.1Z\"/><path class=\"b r\" d=\"M15.4 65.1L-3.8 76.2L-3.8 61.4L15.4 50.3Z\"/><path class=\"f\" d=\"M-59.3 44.2L-44.5 52.7L-44.5 41.3L-59.3 32.7ZM-40.1 55.3L-25.3 63.8L-25.3 52.4L-40.1 43.8ZM-20.8 66.4L-6.1 74.9L-6.1 63.5L-20.8 54.9Z\"/></svg>", "other": "<svg class=\"iso\" viewBox=\"-65.6 -50.9 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -45.9L24.4 -31.8L-5.1 -14.8L-29.5 -28.9Z\"/><path class=\"b l\" d=\"M-29.5 17L-5.1 31.1L-5.1 -14.8L-29.5 -28.9Z\"/><path class=\"b r\" d=\"M24.4 14.1L-5.1 31.1L-5.1 -14.8L24.4 -31.8Z\"/><path class=\"f\" d=\"M-26.3 15.3L-20.5 18.6L-20.5 10.5L-26.3 7.2ZM-14.1 22.3L-8.3 25.7L-8.3 17.5L-14.1 14.2Z\"/><path class=\"f\" d=\"M-26.3 0.1L-20.5 3.4L-20.5 -4.7L-26.3 -8.1ZM-14.1 7.1L-8.3 10.4L-8.3 2.3L-14.1 -1Z\"/><path class=\"f\" d=\"M-26.3 -15.2L-20.5 -11.8L-20.5 -20L-26.3 -23.3ZM-14.1 -8.1L-8.3 -4.8L-8.3 -12.9L-14.1 -16.3Z\"/><path class=\"n o\" d=\"M24.4 -28.1L53.8 -11.1L24.4 5.9L-5.1 -11.1Z\"/><path class=\"n l\" d=\"M-5.1 31.1L24.4 48.1L24.4 5.9L-5.1 -11.1Z\"/><path class=\"n r\" d=\"M53.8 31.1L24.4 48.1L24.4 5.9L53.8 -11.1Z\"/><path class=\"nf\" d=\"M-0.8 30.6L5.3 34.1L5.3 26L-0.8 22.5ZM13.9 39.1L20 42.6L20 34.5L13.9 31Z\"/><path class=\"nf\" d=\"M-0.8 16.6L5.3 20.1L5.3 11.9L-0.8 8.4ZM13.9 25.1L20 28.6L20 20.4L13.9 16.9Z\"/><path class=\"nf\" d=\"M-0.8 2.5L5.3 6L5.3 -2.1L-0.8 -5.6ZM13.9 11L20 14.5L20 6.4L13.9 2.9Z\"/><path class=\"b o\" d=\"M53.8 -18.5L78.2 -4.4L48.7 12.6L24.4 -1.5Z\"/><path class=\"b l\" d=\"M24.4 48.1L48.7 62.2L48.7 12.6L24.4 -1.5Z\"/><path class=\"b r\" d=\"M78.2 45.1L48.7 62.2L48.7 12.6L78.2 -4.4Z\"/><path class=\"f\" d=\"M27.6 45.9L33.3 49.2L33.3 41.1L27.6 37.7ZM39.7 52.9L45.5 56.2L45.5 48.1L39.7 44.8Z\"/><path class=\"f\" d=\"M73.7 43.7L67.9 47L67.9 38.8L73.7 35.5ZM59 52.2L53.2 55.5L53.2 47.4L59 44Z\"/><path class=\"f\" d=\"M27.6 29.6L33.3 32.9L33.3 24.8L27.6 21.5ZM39.7 36.6L45.5 40L45.5 31.8L39.7 28.5Z\"/><path class=\"f\" d=\"M73.7 27.4L67.9 30.7L67.9 22.6L73.7 19.2ZM59 35.9L53.2 39.2L53.2 31.1L59 27.7Z\"/><path class=\"f\" d=\"M27.6 13.3L33.3 16.6L33.3 8.5L27.6 5.2ZM39.7 20.4L45.5 23.7L45.5 15.5L39.7 12.2Z\"/><path class=\"f\" d=\"M73.7 11.1L67.9 14.4L67.9 6.3L73.7 3ZM59 19.6L53.2 22.9L53.2 14.8L59 11.5Z\"/></svg>", "garden": "<svg class=\"iso\" viewBox=\"-74 -28.5 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L96.1 55.5L32 92.5L-64.1 37Z\"/><path class=\"b l\" d=\"M-42.3 30.3L-3.8 52.5L-3.8 17L-42.3 -5.2Z\"/><path class=\"b r\" d=\"M28.2 34L-3.8 52.5L-3.8 17L28.2 -1.5Z\"/><path class=\"f\" d=\"M-38.8 28.1L-33 31.5L-33 22.2L-38.8 18.9ZM-26 39.8L-20.2 43.1L-20.2 29.6L-26 26.3ZM-13.1 42.9L-7.4 46.2L-7.4 37L-13.1 33.7Z\"/><path class=\"f\" d=\"M23.1 32.7L17.3 36.1L17.3 26.8L23.1 23.5ZM7 42L1.3 45.3L1.3 36.1L7 32.7Z\"/><path class=\"f\" d=\"M-38.8 10.4L-33 13.7L-33 4.4L-38.8 1.1ZM-26 17.8L-20.2 21.1L-20.2 11.8L-26 8.5ZM-13.1 25.2L-7.4 28.5L-7.4 19.2L-13.1 15.9Z\"/><path class=\"f\" d=\"M23.1 15L17.3 18.3L17.3 9.1L23.1 5.7ZM7 24.2L1.3 27.6L1.3 18.3L7 15Z\"/><path class=\"b o\" d=\"M-10.3 -23.7L28.2 -1.5L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"b r\" d=\"M28.2 -1.5L-3.8 17L12.2 -8.5Z\"/><path class=\"b l\" d=\"M-42.3 -5.2L-3.8 17L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"f\" d=\"M15.1 3.2L9.3 6.5L9.3 -1.3L15.1 -4.6Z\"/><path class=\"b o\" d=\"M-14.8 -31.5L-10.3 -28.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b l\" d=\"M-19.3 -21.5L-14.8 -18.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b r\" d=\"M-10.3 -21.5L-14.8 -18.9L-14.8 -26.3L-10.3 -28.9Z\"/><path class=\"st\" d=\"M51.3 29.6L-12.8 66.6\"/><path class=\"n o\" d=\"M45.5 7L75 24.1L41.7 43.3L12.2 26.3Z\"/><path class=\"n l\" d=\"M12.2 61.8L41.7 78.8L41.7 43.3L12.2 26.3Z\"/><path class=\"n r\" d=\"M75 59.6L41.7 78.8L41.7 43.3L75 24.1Z\"/><path class=\"nf\" d=\"M15.5 59.8L23.6 64.5L23.6 54.5L15.5 49.9ZM30.3 68.4L38.3 73L38.3 63L30.3 58.4Z\"/><path class=\"nf\" d=\"M70.7 58.2L62.6 62.8L62.6 52.8L70.7 48.2ZM54 67.8L46 72.4L46 62.4L54 57.8Z\"/><path class=\"nf\" d=\"M15.5 42.1L23.6 46.7L23.6 36.7L15.5 32.1ZM30.3 50.6L38.3 55.2L38.3 45.2L30.3 40.6Z\"/><path class=\"nf\" d=\"M70.7 40.4L62.6 45L62.6 35.1L70.7 30.4ZM54 50L46 54.7L46 44.7L54 40.1Z\"/></svg>", "rear": "<svg class=\"iso\" viewBox=\"-111.7 -26.3 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L53.7 31L-43.4 87.1L-97.2 56.1Z\"/><path class=\"n o\" d=\"M1.1 -21.8L32 -4L3.4 12.5L-27.4 -5.3Z\"/><path class=\"n l\" d=\"M-27.4 26.4L3.4 44.2L3.4 12.5L-27.4 -5.3Z\"/><path class=\"n r\" d=\"M32 27.7L3.4 44.2L3.4 12.5L32 -4Z\"/><path class=\"nf\" d=\"M-23.3 25.3L-16.1 29.5L-16.1 20.5L-23.3 16.4ZM-7.9 34.2L-0.7 38.4L-0.7 29.5L-7.9 25.3Z\"/><path class=\"nf\" d=\"M28.4 26.3L21.3 30.4L21.3 21.5L28.4 17.4ZM14.1 34.6L7 38.7L7 29.8L14.1 25.7Z\"/><path class=\"nf\" d=\"M-23.3 9.5L-16.1 13.6L-16.1 4.7L-23.3 0.6ZM-7.9 18.4L-0.7 22.5L-0.7 13.6L-7.9 9.5Z\"/><path class=\"nf\" d=\"M28.4 10.5L21.3 14.6L21.3 5.7L28.4 1.6ZM14.1 18.7L7 22.9L7 13.9L14.1 9.8Z\"/><path class=\"b l\" d=\"M-81.2 54.8L-46.9 74.6L-46.9 42.9L-81.2 23.1Z\"/><path class=\"b r\" d=\"M-18.3 58.1L-46.9 74.6L-46.9 42.9L-18.3 26.4Z\"/><path class=\"f\" d=\"M-78 52.8L-72.9 55.8L-72.9 47.5L-78 44.6ZM-66.6 63.2L-61.4 66.2L-61.4 54.1L-66.6 51.1ZM-55.2 66L-50 69L-50 60.7L-55.2 57.8Z\"/><path class=\"f\" d=\"M-22.9 56.9L-28 59.9L-28 51.6L-22.9 48.7ZM-37.2 65.2L-42.3 68.1L-42.3 59.9L-37.2 56.9Z\"/><path class=\"f\" d=\"M-78 37L-72.9 39.9L-72.9 31.7L-78 28.7ZM-66.6 43.6L-61.4 46.5L-61.4 38.3L-66.6 35.3ZM-55.2 50.2L-50 53.1L-50 44.9L-55.2 41.9Z\"/><path class=\"f\" d=\"M-22.9 41.1L-28 44.1L-28 35.8L-22.9 32.8ZM-37.2 49.3L-42.3 52.3L-42.3 44.1L-37.2 41.1Z\"/><path class=\"b o\" d=\"M-52.6 6.6L-18.3 26.4L-32.6 20.1L-66.9 0.3Z\"/><path class=\"b r\" d=\"M-18.3 26.4L-46.9 42.9L-32.6 20.1Z\"/><path class=\"b l\" d=\"M-81.2 23.1L-46.9 42.9L-32.6 20.1L-66.9 0.3Z\"/><path class=\"f\" d=\"M-30 30.6L-35.2 33.5L-35.2 26.6L-30 23.6Z\"/><path class=\"b o\" d=\"M-56.6 -0.4L-52.6 1.9L-56.6 4.3L-60.6 1.9Z\"/><path class=\"b l\" d=\"M-60.6 8.5L-56.6 10.9L-56.6 4.3L-60.6 1.9Z\"/><path class=\"b r\" d=\"M-52.6 8.5L-56.6 10.9L-56.6 4.3L-52.6 1.9Z\"/></svg>", "attic": "<svg class=\"iso\" viewBox=\"-77.2 -50.5 180 118\" aria-hidden=\"true\"><path class=\"b l\" d=\"M-38.5 22.2L25.6 59.2L25.6 26.6L-38.5 -10.4Z\"/><path class=\"b r\" d=\"M64.1 37L25.6 59.2L25.6 26.6L64.1 4.4Z\"/><path class=\"f\" d=\"M-33.6 21.3L-27.2 25L-27.2 16.1L-33.6 12.4ZM-17.6 34.2L-11.2 37.9L-11.2 25.3L-17.6 21.6ZM-1.6 39.8L4.8 43.5L4.8 34.6L-1.6 30.9ZM14.4 49L20.8 52.7L20.8 43.8L14.4 40.1Z\"/><path class=\"f\" d=\"M57.7 37L51.3 40.7L51.3 31.8L57.7 28.1ZM38.5 48.1L32 51.8L32 42.9L38.5 39.2Z\"/><path class=\"f\" d=\"M-33.6 5L-27.2 8.7L-27.2 -0.2L-33.6 -3.9ZM-17.6 14.2L-11.2 17.9L-11.2 9.1L-17.6 5.4ZM-1.6 23.5L4.8 27.2L4.8 18.3L-1.6 14.6ZM14.4 32.7L20.8 36.4L20.8 27.6L14.4 23.9Z\"/><path class=\"f\" d=\"M57.7 20.7L51.3 24.4L51.3 15.5L57.7 11.8ZM38.5 31.8L32 35.5L32 26.6L38.5 22.9Z\"/><path class=\"n o\" d=\"M0 -32.6L64.1 4.4L44.9 -5.2L-19.2 -42.2Z\"/><path class=\"n r\" d=\"M64.1 4.4L25.6 26.6L44.9 -5.2Z\"/><path class=\"n l\" d=\"M-38.5 -10.4L25.6 26.6L44.9 -5.2L-19.2 -42.2Z\"/><path class=\"nf\" d=\"M48.7 8.1L41 12.6L41 4.4L48.7 0Z\"/><path class=\"nf\" d=\"M-23.1 -15.8L-16.7 -12.1L-9.6 -23.8L-16 -27.5ZM-3.2 -4.3L3.2 -0.6L10.3 -12.3L3.8 -16ZM16.7 7.2L23.1 10.9L30.1 -0.8L23.7 -4.5Z\"/></svg>", "old": "<svg class=\"iso\" viewBox=\"-90 -37.9 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L66.6 38.5L0 77L-66.6 38.5Z\"/><path class=\"n o\" d=\"M0 -34.8L42.3 -10.4L0 14.1L-42.3 -10.4Z\"/><path class=\"n l\" d=\"M-42.3 38.5L0 62.9L0 14.1L-42.3 -10.4Z\"/><path class=\"n r\" d=\"M42.3 38.5L0 62.9L0 14.1L42.3 -10.4Z\"/><path class=\"nf\" d=\"M-38.8 37L-31.7 41.1L-31.7 31.8L-38.8 27.7ZM-24.7 48.7L-17.6 52.7L-17.6 40L-24.7 35.9ZM-10.6 53.3L-3.5 57.4L-3.5 48.1L-10.6 44Z\"/><path class=\"nf\" d=\"M38.8 37L31.7 41.1L31.7 31.8L38.8 27.7ZM24.7 45.1L17.6 49.2L17.6 40L24.7 35.9ZM10.6 53.3L3.5 57.4L3.5 48.1L10.6 44Z\"/><path class=\"nf\" d=\"M-38.8 20.7L-31.7 24.8L-31.7 15.5L-38.8 11.5ZM-24.7 28.9L-17.6 32.9L-17.6 23.7L-24.7 19.6ZM-10.6 37L-3.5 41.1L-3.5 31.8L-10.6 27.7Z\"/><path class=\"nf\" d=\"M38.8 20.7L31.7 24.8L31.7 15.5L38.8 11.5ZM24.7 28.9L17.6 32.9L17.6 23.7L24.7 19.6ZM10.6 37L3.5 41.1L3.5 31.8L10.6 27.7Z\"/><path class=\"nf\" d=\"M-38.8 4.4L-31.7 8.5L-31.7 -0.7L-38.8 -4.8ZM-24.7 12.6L-17.6 16.7L-17.6 7.4L-24.7 3.3ZM-10.6 20.7L-3.5 24.8L-3.5 15.5L-10.6 11.5Z\"/><path class=\"nf\" d=\"M38.8 4.4L31.7 8.5L31.7 -0.7L38.8 -4.8ZM24.7 12.6L17.6 16.7L17.6 7.4L24.7 3.3ZM10.6 20.7L3.5 24.8L3.5 15.5L10.6 11.5Z\"/></svg>", "sell": "<svg class=\"iso\" viewBox=\"-74 -28.5 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L96.1 55.5L32 92.5L-64.1 37Z\"/><path class=\"b l\" d=\"M-42.3 30.3L-3.8 52.5L-3.8 17L-42.3 -5.2Z\"/><path class=\"b r\" d=\"M28.2 34L-3.8 52.5L-3.8 17L28.2 -1.5Z\"/><path class=\"f\" d=\"M-38.8 28.1L-33 31.5L-33 22.2L-38.8 18.9ZM-26 39.8L-20.2 43.1L-20.2 29.6L-26 26.3ZM-13.1 42.9L-7.4 46.2L-7.4 37L-13.1 33.7Z\"/><path class=\"f\" d=\"M23.1 32.7L17.3 36.1L17.3 26.8L23.1 23.5ZM7 42L1.3 45.3L1.3 36.1L7 32.7Z\"/><path class=\"f\" d=\"M-38.8 10.4L-33 13.7L-33 4.4L-38.8 1.1ZM-26 17.8L-20.2 21.1L-20.2 11.8L-26 8.5ZM-13.1 25.2L-7.4 28.5L-7.4 19.2L-13.1 15.9Z\"/><path class=\"f\" d=\"M23.1 15L17.3 18.3L17.3 9.1L23.1 5.7ZM7 24.2L1.3 27.6L1.3 18.3L7 15Z\"/><path class=\"b o\" d=\"M-10.3 -23.7L28.2 -1.5L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"b r\" d=\"M28.2 -1.5L-3.8 17L12.2 -8.5Z\"/><path class=\"b l\" d=\"M-42.3 -5.2L-3.8 17L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"f\" d=\"M15.1 3.2L9.3 6.5L9.3 -1.3L15.1 -4.6Z\"/><path class=\"b o\" d=\"M-14.8 -31.5L-10.3 -28.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b l\" d=\"M-19.3 -21.5L-14.8 -18.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b r\" d=\"M-10.3 -21.5L-14.8 -18.9L-14.8 -26.3L-10.3 -28.9Z\"/><path class=\"n st o\" d=\"M43.6 5.9L75.6 24.4L42.3 43.7L10.3 25.2Z\"/><path class=\"n st l\" d=\"M10.3 60.7L42.3 79.2L42.3 43.7L10.3 25.2Z\"/><path class=\"n st r\" d=\"M75.6 59.9L42.3 79.2L42.3 43.7L75.6 24.4Z\"/><text class=\"tx neu\" transform=\"matrix(0.866025 0.5 -0.866025 0.5 42.9 24.8)\" font-size=\"25.16\" text-anchor=\"middle\" y=\"9.0576\">€</text></svg>", "flat": "<svg class=\"iso\" viewBox=\"-77.2 -50.9 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -32.6L64.1 4.4L25.6 26.6L-38.5 -10.4Z\"/><path class=\"b l\" d=\"M-38.5 22.2L25.6 59.2L25.6 26.6L-38.5 -10.4Z\"/><path class=\"b r\" d=\"M64.1 37L25.6 59.2L25.6 26.6L64.1 4.4Z\"/><path class=\"f\" d=\"M-33.6 21.3L-27.2 25L-27.2 16.1L-33.6 12.4ZM-17.6 34.2L-11.2 37.9L-11.2 25.3L-17.6 21.6ZM-1.6 39.8L4.8 43.5L4.8 34.6L-1.6 30.9ZM14.4 49L20.8 52.7L20.8 43.8L14.4 40.1Z\"/><path class=\"f\" d=\"M57.7 37L51.3 40.7L51.3 31.8L57.7 28.1ZM38.5 48.1L32 51.8L32 42.9L38.5 39.2Z\"/><path class=\"f\" d=\"M-33.6 5L-27.2 8.7L-27.2 -0.2L-33.6 -3.9ZM-17.6 14.2L-11.2 17.9L-11.2 9.1L-17.6 5.4ZM-1.6 23.5L4.8 27.2L4.8 18.3L-1.6 14.6ZM14.4 32.7L20.8 36.4L20.8 27.6L14.4 23.9Z\"/><path class=\"f\" d=\"M57.7 20.7L51.3 24.4L51.3 15.5L57.7 11.8ZM38.5 31.8L32 35.5L32 26.6L38.5 22.9Z\"/><path class=\"n o\" d=\"M5.1 -42.9L53.8 -14.8L25.6 1.5L-23.1 -26.6Z\"/><path class=\"n l\" d=\"M-23.1 -10.4L25.6 17.8L25.6 1.5L-23.1 -26.6Z\"/><path class=\"n r\" d=\"M53.8 1.5L25.6 17.8L25.6 1.5L53.8 -14.8Z\"/><path class=\"nf\" d=\"M-20.1 -12L-9.8 -6L-9.8 -15.7L-20.1 -21.6ZM-3.8 -2.6L6.4 3.3L6.4 -6.3L-3.8 -12.2ZM12.4 6.8L22.6 12.7L22.6 3.1L12.4 -2.8Z\"/><path class=\"nf\" d=\"M44.9 3.3L34.6 9.2L34.6 -0.4L44.9 -6.3Z\"/></svg>", "yard": "<svg class=\"iso\" viewBox=\"-90 -21.7 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -16L78.4 29.3L63.7 37.8L-14.8 -7.5Z\"/><path class=\"b l\" d=\"M-14.8 8.5L63.7 53.8L63.7 37.8L-14.8 -7.5Z\"/><path class=\"b r\" d=\"M78.4 45.3L63.7 53.8L63.7 37.8L78.4 29.3Z\"/><path class=\"b o\" d=\"M-14.8 -7.5L0 1.1L-63.7 37.8L-78.4 29.3Z\"/><path class=\"b l\" d=\"M-78.4 45.3L-63.7 53.8L-63.7 37.8L-78.4 29.3Z\"/><path class=\"b r\" d=\"M0 17L-63.7 53.8L-63.7 37.8L0 1.1Z\"/><path class=\"n o\" d=\"M0 13.9L24.9 28.2L0 42.6L-24.9 28.2Z\"/><path class=\"n l\" d=\"M-24.9 47.4L0 61.8L0 42.6L-24.9 28.2Z\"/><path class=\"n r\" d=\"M24.9 47.4L0 61.8L0 42.6L24.9 28.2Z\"/><path class=\"nf\" d=\"M-21.6 48.2L-15.8 51.5L-15.8 44.3L-21.6 41ZM-9.1 55.3L-3.3 58.7L-3.3 51.5L-9.1 48.2Z\"/><path class=\"nf\" d=\"M21.6 48.2L15.8 51.5L15.8 44.3L21.6 41ZM9.1 55.3L3.3 58.7L3.3 51.5L9.1 48.2Z\"/><path class=\"nf\" d=\"M-21.6 38.6L-15.8 41.9L-15.8 34.7L-21.6 31.4ZM-9.1 45.8L-3.3 49.1L-3.3 41.9L-9.1 38.6Z\"/><path class=\"nf\" d=\"M21.6 38.6L15.8 41.9L15.8 34.7L21.6 31.4ZM9.1 45.8L3.3 49.1L3.3 41.9L9.1 38.6Z\"/><path class=\"b o\" d=\"M48.9 29.3L63.7 37.8L14.8 66.1L0 57.5Z\"/><path class=\"b l\" d=\"M0 73.5L14.8 82.1L14.8 66.1L0 57.5Z\"/><path class=\"b r\" d=\"M63.7 53.8L14.8 82.1L14.8 66.1L63.7 37.8Z\"/><path class=\"b o\" d=\"M-48.9 29.3L14.8 66.1L0 74.6L-63.7 37.8Z\"/><path class=\"b l\" d=\"M-63.7 53.8L0 90.6L0 74.6L-63.7 37.8Z\"/><path class=\"b r\" d=\"M14.8 82.1L0 90.6L0 74.6L14.8 66.1Z\"/><path class=\"f\" d=\"M75.1 42.4L70.5 45.1L70.5 38.7L75.1 36ZM63.9 48.9L59.3 51.5L59.3 45.1L63.9 42.5ZM52.7 55.3L48.1 58L48.1 51.6L52.7 48.9ZM41.5 61.8L36.9 64.5L36.9 58.1L41.5 55.4ZM30.3 68.3L25.7 70.9L25.7 64.5L30.3 61.9ZM19.1 74.7L14.5 77.4L14.5 71L19.1 68.4ZM7.9 81.2L3.3 83.9L3.3 77.5L7.9 74.8Z\"/><path class=\"f\" d=\"M-75.1 42.4L-70.5 45.1L-70.5 38.7L-75.1 36ZM-63.9 48.9L-59.3 51.5L-59.3 45.1L-63.9 42.5ZM-52.7 55.3L-48.1 58L-48.1 51.6L-52.7 48.9ZM-41.5 61.8L-36.9 64.5L-36.9 58.1L-41.5 55.4ZM-30.3 68.3L-25.7 70.9L-25.7 64.5L-30.3 61.9ZM-19.1 74.7L-14.5 77.4L-14.5 71L-19.1 68.4ZM-7.9 81.2L-3.3 83.9L-3.3 77.5L-7.9 74.8Z\"/></svg>", "gap": "<svg class=\"iso\" viewBox=\"-65.6 -50.9 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -45.9L24.4 -31.8L-5.1 -14.8L-29.5 -28.9Z\"/><path class=\"b l\" d=\"M-29.5 17L-5.1 31.1L-5.1 -14.8L-29.5 -28.9Z\"/><path class=\"b r\" d=\"M24.4 14.1L-5.1 31.1L-5.1 -14.8L24.4 -31.8Z\"/><path class=\"f\" d=\"M-26.3 15.3L-20.5 18.6L-20.5 10.5L-26.3 7.2ZM-14.1 22.3L-8.3 25.7L-8.3 17.5L-14.1 14.2Z\"/><path class=\"f\" d=\"M-26.3 0.1L-20.5 3.4L-20.5 -4.7L-26.3 -8.1ZM-14.1 7.1L-8.3 10.4L-8.3 2.3L-14.1 -1Z\"/><path class=\"f\" d=\"M-26.3 -15.2L-20.5 -11.8L-20.5 -20L-26.3 -23.3ZM-14.1 -8.1L-8.3 -4.8L-8.3 -12.9L-14.1 -16.3Z\"/><path class=\"n o\" d=\"M24.4 -28.1L53.8 -11.1L24.4 5.9L-5.1 -11.1Z\"/><path class=\"n l\" d=\"M-5.1 31.1L24.4 48.1L24.4 5.9L-5.1 -11.1Z\"/><path class=\"n r\" d=\"M53.8 31.1L24.4 48.1L24.4 5.9L53.8 -11.1Z\"/><path class=\"nf\" d=\"M-0.8 30.6L5.3 34.1L5.3 26L-0.8 22.5ZM13.9 39.1L20 42.6L20 34.5L13.9 31Z\"/><path class=\"nf\" d=\"M-0.8 16.6L5.3 20.1L5.3 11.9L-0.8 8.4ZM13.9 25.1L20 28.6L20 20.4L13.9 16.9Z\"/><path class=\"nf\" d=\"M-0.8 2.5L5.3 6L5.3 -2.1L-0.8 -5.6ZM13.9 11L20 14.5L20 6.4L13.9 2.9Z\"/><path class=\"b o\" d=\"M53.8 -18.5L78.2 -4.4L48.7 12.6L24.4 -1.5Z\"/><path class=\"b l\" d=\"M24.4 48.1L48.7 62.2L48.7 12.6L24.4 -1.5Z\"/><path class=\"b r\" d=\"M78.2 45.1L48.7 62.2L48.7 12.6L78.2 -4.4Z\"/><path class=\"f\" d=\"M27.6 45.9L33.3 49.2L33.3 41.1L27.6 37.7ZM39.7 52.9L45.5 56.2L45.5 48.1L39.7 44.8Z\"/><path class=\"f\" d=\"M73.7 43.7L67.9 47L67.9 38.8L73.7 35.5ZM59 52.2L53.2 55.5L53.2 47.4L59 44Z\"/><path class=\"f\" d=\"M27.6 29.6L33.3 32.9L33.3 24.8L27.6 21.5ZM39.7 36.6L45.5 40L45.5 31.8L39.7 28.5Z\"/><path class=\"f\" d=\"M73.7 27.4L67.9 30.7L67.9 22.6L73.7 19.2ZM59 35.9L53.2 39.2L53.2 31.1L59 27.7Z\"/><path class=\"f\" d=\"M27.6 13.3L33.3 16.6L33.3 8.5L27.6 5.2ZM39.7 20.4L45.5 23.7L45.5 15.5L39.7 12.2Z\"/><path class=\"f\" d=\"M73.7 11.1L67.9 14.4L67.9 6.3L73.7 3ZM59 19.6L53.2 22.9L53.2 14.8L59 11.5Z\"/></svg>", "unclear": "<svg class=\"iso\" viewBox=\"-74 -28.5 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L96.1 55.5L32 92.5L-64.1 37Z\"/><path class=\"b l\" d=\"M-42.3 30.3L-3.8 52.5L-3.8 17L-42.3 -5.2Z\"/><path class=\"b r\" d=\"M28.2 34L-3.8 52.5L-3.8 17L28.2 -1.5Z\"/><path class=\"f\" d=\"M-38.8 28.1L-33 31.5L-33 22.2L-38.8 18.9ZM-26 39.8L-20.2 43.1L-20.2 29.6L-26 26.3ZM-13.1 42.9L-7.4 46.2L-7.4 37L-13.1 33.7Z\"/><path class=\"f\" d=\"M23.1 32.7L17.3 36.1L17.3 26.8L23.1 23.5ZM7 42L1.3 45.3L1.3 36.1L7 32.7Z\"/><path class=\"f\" d=\"M-38.8 10.4L-33 13.7L-33 4.4L-38.8 1.1ZM-26 17.8L-20.2 21.1L-20.2 11.8L-26 8.5ZM-13.1 25.2L-7.4 28.5L-7.4 19.2L-13.1 15.9Z\"/><path class=\"f\" d=\"M23.1 15L17.3 18.3L17.3 9.1L23.1 5.7ZM7 24.2L1.3 27.6L1.3 18.3L7 15Z\"/><path class=\"b o\" d=\"M-10.3 -23.7L28.2 -1.5L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"b r\" d=\"M28.2 -1.5L-3.8 17L12.2 -8.5Z\"/><path class=\"b l\" d=\"M-42.3 -5.2L-3.8 17L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"f\" d=\"M15.1 3.2L9.3 6.5L9.3 -1.3L15.1 -4.6Z\"/><path class=\"b o\" d=\"M-14.8 -31.5L-10.3 -28.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b l\" d=\"M-19.3 -21.5L-14.8 -18.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b r\" d=\"M-10.3 -21.5L-14.8 -18.9L-14.8 -26.3L-10.3 -28.9Z\"/><path class=\"n st o\" d=\"M43.6 5.9L75.6 24.4L42.3 43.7L10.3 25.2Z\"/><path class=\"n st l\" d=\"M10.3 60.7L42.3 79.2L42.3 43.7L10.3 25.2Z\"/><path class=\"n st r\" d=\"M75.6 59.9L42.3 79.2L42.3 43.7L75.6 24.4Z\"/><text class=\"tx neu\" transform=\"matrix(0.866025 0.5 -0.866025 0.5 42.9 24.8)\" font-size=\"25.16\" text-anchor=\"middle\" y=\"9.0576\">?</text></svg>", "change": "<svg class=\"iso\" viewBox=\"-77.2 -53.8 180 118\" aria-hidden=\"true\"><path class=\"b o\" d=\"M0 -48.8L64.1 -11.8L25.6 10.4L-38.5 -26.6Z\"/><path class=\"b l\" d=\"M-38.5 22.2L25.6 59.2L25.6 10.4L-38.5 -26.6Z\"/><path class=\"b r\" d=\"M64.1 37L25.6 59.2L25.6 10.4L64.1 -11.8Z\"/><path class=\"n l\" d=\"M-38.5 5.9L25.6 42.9L25.6 26.6L-38.5 -10.4Z\"/><path class=\"n r\" d=\"M64.1 20.7L25.6 42.9L25.6 26.6L64.1 4.4Z\"/><path class=\"f\" d=\"M-33.6 21.3L-27.2 25L-27.2 16.1L-33.6 12.4ZM-17.6 30.5L-11.2 34.2L-11.2 25.3L-17.6 21.6ZM-1.6 39.8L4.8 43.5L4.8 34.6L-1.6 30.9ZM14.4 49L20.8 52.7L20.8 43.8L14.4 40.1Z\"/><path class=\"f\" d=\"M57.7 37L51.3 40.7L51.3 31.8L57.7 28.1ZM38.5 48.1L32 51.8L32 42.9L38.5 39.2Z\"/><path class=\"nf\" d=\"M-33.6 5L-27.2 8.7L-27.2 -0.2L-33.6 -3.9ZM-17.6 14.2L-11.2 17.9L-11.2 9.1L-17.6 5.4ZM-1.6 23.5L4.8 27.2L4.8 18.3L-1.6 14.6ZM14.4 32.7L20.8 36.4L20.8 27.6L14.4 23.9Z\"/><path class=\"nf\" d=\"M57.7 20.7L51.3 24.4L51.3 15.5L57.7 11.8ZM38.5 31.8L32 35.5L32 26.6L38.5 22.9Z\"/><path class=\"f\" d=\"M-33.6 -11.3L-27.2 -7.6L-27.2 -16.5L-33.6 -20.2ZM-17.6 -2L-11.2 1.7L-11.2 -7.2L-17.6 -10.9ZM-1.6 7.2L4.8 10.9L4.8 2L-1.6 -1.7ZM14.4 16.5L20.8 20.2L20.8 11.3L14.4 7.6Z\"/><path class=\"f\" d=\"M57.7 4.4L51.3 8.1L51.3 -0.7L57.7 -4.4ZM38.5 15.5L32 19.2L32 10.4L38.5 6.7Z\"/></svg>", "garages": "<svg class=\"iso\" viewBox=\"-82 -17 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L89.7 51.8L16 94.4L-73.7 42.6Z\"/><path class=\"n o\" d=\"M28.2 -10.4L74.3 16.3L42.3 34.8L-3.8 8.1Z\"/><path class=\"n l\" d=\"M-3.8 42.2L42.3 68.8L42.3 34.8L-3.8 8.1Z\"/><path class=\"n r\" d=\"M74.3 50.3L42.3 68.8L42.3 34.8L74.3 16.3Z\"/><path class=\"nf\" d=\"M0 40.7L7.7 45.1L7.7 35.5L0 31.1ZM15.4 49.6L23.1 54L23.1 44.4L15.4 40ZM30.8 58.5L38.5 62.9L38.5 53.3L30.8 48.8Z\"/><path class=\"nf\" d=\"M70.2 49L62.5 53.5L62.5 43.8L70.2 39.4ZM54.2 58.3L46.5 62.7L46.5 53.1L54.2 48.7Z\"/><path class=\"nf\" d=\"M0 23.7L7.7 28.1L7.7 18.5L0 14.1ZM15.4 32.6L23.1 37L23.1 27.4L15.4 22.9ZM30.8 41.4L38.5 45.9L38.5 36.3L30.8 31.8Z\"/><path class=\"nf\" d=\"M70.2 32L62.5 36.4L62.5 26.8L70.2 22.4ZM54.2 41.3L46.5 45.7L46.5 36.1L54.2 31.6Z\"/><path class=\"b o\" d=\"M-42.3 17L15.4 50.3L-3.8 61.4L-61.5 28.1Z\"/><path class=\"b l\" d=\"M-61.5 42.9L-3.8 76.2L-3.8 61.4L-61.5 28.1Z\"/><path class=\"b r\" d=\"M15.4 65.1L-3.8 76.2L-3.8 61.4L15.4 50.3Z\"/><path class=\"f\" d=\"M-59.3 44.2L-44.5 52.7L-44.5 41.3L-59.3 32.7ZM-40.1 55.3L-25.3 63.8L-25.3 52.4L-40.1 43.8ZM-20.8 66.4L-6.1 74.9L-6.1 63.5L-20.8 54.9Z\"/></svg>", "parking": "<svg class=\"iso\" viewBox=\"-82 -19.6 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L89.7 51.8L16 94.4L-73.7 42.6Z\"/><path class=\"n o\" d=\"M19.2 -15.5L74.3 16.3L41 35.5L-14.1 3.7Z\"/><path class=\"n l\" d=\"M-14.1 37.7L41 69.6L41 35.5L-14.1 3.7Z\"/><path class=\"n r\" d=\"M74.3 50.3L41 69.6L41 35.5L74.3 16.3Z\"/><path class=\"nf\" d=\"M-8.8 37.1L-1.1 41.6L-1.1 31.9L-8.8 27.5ZM9.6 47.7L17.3 52.2L17.3 42.6L9.6 38.1ZM28 58.3L35.7 62.8L35.7 53.2L28 48.7Z\"/><path class=\"nf\" d=\"M69.9 49.2L62.2 53.7L62.2 44L69.9 39.6ZM53.2 58.8L45.5 63.3L45.5 53.7L53.2 49.2Z\"/><path class=\"nf\" d=\"M-8.8 20.1L-1.1 24.5L-1.1 14.9L-8.8 10.5ZM9.6 30.7L17.3 35.2L17.3 25.5L9.6 21.1ZM28 41.3L35.7 45.8L35.7 36.1L28 31.7Z\"/><path class=\"nf\" d=\"M69.9 32.2L62.2 36.6L62.2 27L69.9 22.6ZM53.2 41.8L45.5 46.3L45.5 36.6L53.2 32.2Z\"/><path class=\"li\" d=\"M-41 35.5L-63.4 48.5M-23.7 45.5L-46.1 58.5M-6.4 55.5L-28.8 68.5M10.9 65.5L-11.5 78.4M28.2 75.5L5.8 88.4\"/></svg>", "outbuildings": "<svg class=\"iso\" viewBox=\"-74 -28.5 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M0 0L96.1 55.5L32 92.5L-64.1 37Z\"/><path class=\"b l\" d=\"M-42.3 30.3L-3.8 52.5L-3.8 17L-42.3 -5.2Z\"/><path class=\"b r\" d=\"M28.2 34L-3.8 52.5L-3.8 17L28.2 -1.5Z\"/><path class=\"f\" d=\"M-38.8 28.1L-33 31.5L-33 22.2L-38.8 18.9ZM-26 39.8L-20.2 43.1L-20.2 29.6L-26 26.3ZM-13.1 42.9L-7.4 46.2L-7.4 37L-13.1 33.7Z\"/><path class=\"f\" d=\"M23.1 32.7L17.3 36.1L17.3 26.8L23.1 23.5ZM7 42L1.3 45.3L1.3 36.1L7 32.7Z\"/><path class=\"f\" d=\"M-38.8 10.4L-33 13.7L-33 4.4L-38.8 1.1ZM-26 17.8L-20.2 21.1L-20.2 11.8L-26 8.5ZM-13.1 25.2L-7.4 28.5L-7.4 19.2L-13.1 15.9Z\"/><path class=\"f\" d=\"M23.1 15L17.3 18.3L17.3 9.1L23.1 5.7ZM7 24.2L1.3 27.6L1.3 18.3L7 15Z\"/><path class=\"b o\" d=\"M-10.3 -23.7L28.2 -1.5L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"b r\" d=\"M28.2 -1.5L-3.8 17L12.2 -8.5Z\"/><path class=\"b l\" d=\"M-42.3 -5.2L-3.8 17L12.2 -8.5L-26.3 -30.7Z\"/><path class=\"f\" d=\"M15.1 3.2L9.3 6.5L9.3 -1.3L15.1 -4.6Z\"/><path class=\"b o\" d=\"M-14.8 -31.5L-10.3 -28.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b l\" d=\"M-19.3 -21.5L-14.8 -18.9L-14.8 -26.3L-19.3 -28.9Z\"/><path class=\"b r\" d=\"M-10.3 -21.5L-14.8 -18.9L-14.8 -26.3L-10.3 -28.9Z\"/><path class=\"n o\" d=\"M39.7 25.9L70.5 43.7L41 60.7L10.3 42.9Z\"/><path class=\"n l\" d=\"M10.3 62.2L41 79.9L41 60.7L10.3 42.9Z\"/><path class=\"n r\" d=\"M70.5 62.9L41 79.9L41 60.7L70.5 43.7Z\"/><path class=\"nf\" d=\"M13.9 59.7L21.9 64.3L21.9 54.3L13.9 49.7ZM29.3 68.5L37.3 73.2L37.3 63.2L29.3 58.6Z\"/><path class=\"nf\" d=\"M67.1 60.2L59.1 64.8L59.1 54.9L67.1 50.2ZM52.4 68.7L44.4 73.4L44.4 63.4L52.4 58.7Z\"/></svg>", "atticEfh": "<svg class=\"iso\" viewBox=\"-86.5 -60.4 180 118\" aria-hidden=\"true\"><path class=\"b l\" d=\"M-35.2 20.4L7 44.8L7 5.7L-35.2 -18.7Z\"/><path class=\"b r\" d=\"M42.3 24.4L7 44.8L7 5.7L42.3 -14.7Z\"/><path class=\"f\" d=\"M-31.4 17.9L-25 21.6L-25 11.4L-31.4 7.7ZM-17.3 30.7L-10.9 34.4L-10.9 19.5L-17.3 15.9ZM-3.2 34.2L3.2 37.9L3.2 27.7L-3.2 24Z\"/><path class=\"f\" d=\"M36.7 23L30.3 26.7L30.3 16.5L36.7 12.8ZM19 33.2L12.7 36.8L12.7 26.7L19 23Z\"/><path class=\"f\" d=\"M-31.4 -1.6L-25 2L-25 -8.1L-31.4 -11.8ZM-17.3 6.5L-10.9 10.2L-10.9 0L-17.3 -3.7ZM-3.2 14.7L3.2 18.3L3.2 8.1L-3.2 4.5Z\"/><path class=\"f\" d=\"M36.7 3.5L30.3 7.1L30.3 -3.1L36.7 -6.7ZM19 13.6L12.7 17.3L12.7 7.1L19 3.5Z\"/><path class=\"n o\" d=\"M0 -39.1L42.3 -14.7L24.7 -22.4L-17.6 -46.8Z\"/><path class=\"n r\" d=\"M42.3 -14.7L7 5.7L24.7 -22.4Z\"/><path class=\"n l\" d=\"M-35.2 -18.7L7 5.7L24.7 -22.4L-17.6 -46.8Z\"/><path class=\"nf\" d=\"M27.8 -9.6L21.5 -5.9L21.5 -14.4L27.8 -18.1Z\"/><path class=\"nf\" d=\"M-14.1 -20.3L-7.8 -16.6L-1.4 -26.7L-7.8 -30.4ZM0 -12.1L6.3 -8.5L12.7 -18.6L6.3 -22.3Z\"/><path class=\"b o\" d=\"M-5 -47.7L-0.1 -44.8L-5 -42L-9.9 -44.8Z\"/><path class=\"b l\" d=\"M-9.9 -36.7L-5 -33.8L-5 -42L-9.9 -44.8Z\"/><path class=\"b r\" d=\"M-0.1 -36.7L-5 -33.8L-5 -42L-0.1 -44.8Z\"/></svg>", "oldChoice": "<svg class=\"iso\" viewBox=\"-86.5 -52.3 180 118\" aria-hidden=\"true\"><path class=\"b l\" d=\"M-35.2 20.4L7 44.8L7 22.8L-35.2 -1.6Z\"/><path class=\"b r\" d=\"M42.3 24.4L7 44.8L7 22.8L42.3 2.4Z\"/><path class=\"f\" d=\"M-31.4 16.7L-25 20.4L-25 10.2L-31.4 6.5ZM-17.3 30.7L-10.9 34.4L-10.9 18.3L-17.3 14.7ZM-3.2 33L3.2 36.6L3.2 26.5L-3.2 22.8Z\"/><path class=\"f\" d=\"M36.7 21.8L30.3 25.4L30.3 15.3L36.7 11.6ZM19 31.9L12.7 35.6L12.7 25.4L19 21.8Z\"/><path class=\"b o\" d=\"M0 -22L42.3 2.4L24.7 -6.1L-17.6 -30.5Z\"/><path class=\"b r\" d=\"M42.3 2.4L7 22.8L24.7 -6.1Z\"/><path class=\"b l\" d=\"M-35.2 -1.6L7 22.8L24.7 -6.1L-17.6 -30.5Z\"/><path class=\"f\" d=\"M27.8 7.4L21.5 11.1L21.5 2.5L27.8 -1.1Z\"/><path class=\"b o\" d=\"M-5 -31.4L-0.1 -28.5L-5 -25.7L-9.9 -28.5Z\"/><path class=\"b l\" d=\"M-9.9 -20.4L-5 -17.5L-5 -25.7L-9.9 -28.5Z\"/><path class=\"b r\" d=\"M-0.1 -20.4L-5 -17.5L-5 -25.7L-0.1 -28.5Z\"/></svg>", "extension": "<svg class=\"iso\" viewBox=\"-72.1 -37 180 118\" aria-hidden=\"true\"><path class=\"g\" d=\"M2.6 -10.4L89.7 40L33.3 72.5L-53.8 22.2Z\"/><path class=\"b l\" d=\"M-32 18.5L6.4 40.7L6.4 20.7L-32 -1.5Z\"/><path class=\"b r\" d=\"M38.5 22.2L6.4 40.7L6.4 20.7L38.5 2.2Z\"/><path class=\"f\" d=\"M-28.5 15.2L-22.8 18.5L-22.8 9.2L-28.5 5.9ZM-15.7 27.9L-9.9 31.3L-9.9 16.6L-15.7 13.3ZM-2.9 30L2.9 33.3L2.9 24L-2.9 20.7Z\"/><path class=\"f\" d=\"M33.3 19.8L27.6 23.1L27.6 13.9L33.3 10.5ZM17.3 29L11.5 32.4L11.5 23.1L17.3 19.8Z\"/><path class=\"b o\" d=\"M0 -20L38.5 2.2L22.4 -5.6L-16 -27.8Z\"/><path class=\"b r\" d=\"M38.5 2.2L6.4 20.7L22.4 -5.6Z\"/><path class=\"b l\" d=\"M-32 -1.5L6.4 20.7L22.4 -5.6L-16 -27.8Z\"/><path class=\"f\" d=\"M25.3 6.7L19.5 10.1L19.5 2.3L25.3 -1Z\"/><path class=\"b o\" d=\"M-4.6 -28.5L-0.1 -25.9L-4.6 -23.3L-9 -25.9Z\"/><path class=\"b l\" d=\"M-9 -18.5L-4.6 -15.9L-4.6 -23.3L-9 -25.9Z\"/><path class=\"b r\" d=\"M-0.1 -18.5L-4.6 -15.9L-4.6 -23.3L-0.1 -25.9Z\"/><path class=\"n o\" d=\"M35.2 4.1L64.7 21.1L39.1 35.9L9.6 18.9Z\"/><path class=\"n l\" d=\"M9.6 38.9L39.1 55.9L39.1 35.9L9.6 18.9Z\"/><path class=\"n r\" d=\"M64.7 41.1L39.1 55.9L39.1 35.9L64.7 21.1Z\"/><path class=\"nf\" d=\"M13.1 36.1L20.8 40.5L20.8 30.2L13.1 25.7ZM27.9 44.6L35.6 49L35.6 38.7L27.9 34.2Z\"/><path class=\"nf\" d=\"M62.2 37.7L54.5 42.2L54.5 31.8L62.2 27.4ZM49.3 45.1L41.7 49.6L41.7 39.2L49.3 34.8Z\"/></svg>"};

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const diagram = key => `<div class="potential-finder-diagram" aria-hidden="true">${diagramBodies[key] || diagramBodies.unclear}</div>`;
  const houseDiagram = (key, type) => diagram(type === 'efh' && key === 'attic' ? 'atticEfh' : key);
  const situationDiagram = (key, type) => type === 'efh' && key === 'attic' ? diagram('atticEfh') : diagram(key === 'old' ? 'oldChoice' : key === 'unclear' ? 'unclearChoice' : key === 'unclearPotential' ? 'unclearPotentialChoice' : key === 'sell' ? 'sellChoice' : key);

  // Potenzialfinder der Startseite
  (function () {
    const box = document.getElementById('pf2');
    if (!box) return;
    const area = box.querySelector('.pf2-inhalt'), stages = box.querySelectorAll('[data-pf2-stufe]');
    const now = { step: 1, type: null, situation: null };
    const option = (key, label, picture) => `<button type="button" class="pf2-option" data-key="${key}">${picture}<strong>${escapeHtml(label)}</strong></button>`;
    const actions = next => `<div class="pf2-knoepfe"><button type="button" class="pf2-knopf" data-pf2-zurueck>Vorheriger Schritt</button>${next}</div>`;
    const go = step => {
      now.step = step;
      if (step < 3) now.situation = null;
      if (step < 2) now.type = null;
      if (step === 4 && !now.daten) now.step = 3;
      draw();
    };
    // Schrittwechsel: alter Inhalt blendet kurz aus, der neue gleitet herein.
    // Vorwärts von rechts, zurück von links.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let last = now.step, turn = 0;
    function draw(quiet) {
      const dir = Math.sign(now.step - last);
      last = now.step;
      if (quiet || !dir || calm.matches || !area.animate) { render(quiet); return; }
      const mine = ++turn;
      const out = area.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * 24) + 'px)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
      out.onfinish = () => {
        if (mine !== turn) return;
        render(quiet);
        out.cancel();
        area.animate([{ opacity: 0, transform: 'translateX(' + (dir * 55) + '%)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,.84,.24,1)' });
      };
    }
    function render(quiet) {
      stages.forEach((stage, index) => {
        const number = index + 1;
        stage.classList.toggle('ist-voll', number <= now.step);
        stage.disabled = number >= now.step;
        if (number === now.step) stage.setAttribute('aria-current', 'step'); else stage.removeAttribute('aria-current');
      });
      const type = types.find(item => item[0] === now.type);
      const situation = type && situations[now.type].find(item => item[0] === now.situation);
      const results = situation ? ideas[now.situation] || ideas.unclear : [];
      if (now.step === 1) {
        area.innerHTML = `<div class="pf2-auswahl">${types.map(item => option(item[0], item[1], diagram(item[0] + 'Base'))).join('')}</div>`;
      } else if (now.step === 2) {
        area.innerHTML = `<div class="pf2-auswahl">${situations[now.type].map(item => option(item[0], item[1], situationDiagram(item[0], now.type))).join('')}</div>${actions('')}`;
      } else if (now.step === 3) {
        const d = now.daten || {};
        const feld = (name, label, extra, klasse) => `<label${klasse ? ` class="${klasse}"` : ''}><input placeholder=" " name="${name}" value="${escapeHtml(d[name] || '')}" ${extra}><span>${label}</span></label>`;
        area.innerHTML = `<form class="pf2-formular pf2-angaben"><p class="pf2-einleitung">Fast geschafft: Wo liegt Ihr Grundstück und wie erreichen wir Sie?</p>`
          + feld('vorname', 'Vorname *', 'autocomplete="given-name" required maxlength="80"')
          + feld('nachname', 'Nachname *', 'autocomplete="family-name" required maxlength="80"')
          + feld('strasse', 'Straße und Hausnummer des Objekts *', 'required maxlength="200"', 'pf2-breit')
          + feld('plz', 'Postleitzahl *', 'inputmode="numeric" required maxlength="10"')
          + feld('ort', 'Ort *', 'required maxlength="120"')
          + feld('email', 'E-Mail *', 'type="email" autocomplete="email" required maxlength="160"')
          + feld('telefon', 'Telefon *', 'type="tel" autocomplete="tel" required maxlength="80" pattern=".*[0-9].*[0-9].*[0-9].*[0-9].*[0-9].*" title="Bitte geben Sie Ihre Telefonnummer ein."')
          + `<label class="pf2-zustimmung pf2-abweichend"><input type="checkbox" name="abweichend"${d.abweichend ? ' checked' : ''}><span>Die Objektanschrift ist nicht meine Wohnanschrift.</span></label>`
          + feld('wohnanschrift', 'Ihre Anschrift (Straße, PLZ, Ort) *', 'autocomplete="street-address" maxlength="240"', 'pf2-breit pf2-wohnanschrift')
          + `<label class="pf2-zustimmung"><input type="checkbox" required${d.zustimmung ? ' checked' : ''} name="zustimmung"><span>Ich habe die <a href="/datenschutz/">Datenschutzerklärung</a> zur Kenntnis genommen. *</span></label>${actions('<button type="submit" class="pf2-knopf pf2-weiter">Potenziale anzeigen</button>')}<p class="pf2-hinweis">* Pflichtfelder. Mit „Potenziale anzeigen“ öffnet sich zusätzlich Ihr E-Mail-Programm mit Ihrer Anfrage.</p></form>`;
        const form = area.querySelector('form'), schalter = form.elements.abweichend, wohn = form.querySelector('.pf2-wohnanschrift');
        const zeigen = () => { wohn.hidden = !schalter.checked; form.elements.wohnanschrift.required = schalter.checked; };
        schalter.addEventListener('change', zeigen); zeigen();
        form.addEventListener('submit', event => {
          event.preventDefault();
          const data = new FormData(form);
          now.daten = Object.fromEntries(data.entries());
          data.set('name', (String(data.get('vorname')).trim() + ' ' + String(data.get('nachname')).trim()).trim());
          data.set('objektadresse', data.get('strasse') + ', ' + data.get('plz') + ' ' + data.get('ort'));
          const zeilen = ['Anfrage über den Elbhaus-Potenzialfinder', 'Immobilientyp: ' + type[1], 'Ausgangssituation: ' + situation[1], 'Mögliche Entwicklungsansätze: ' + results.map(item => item[0]).join(', ')];
          if (schalter.checked) zeilen.push('Wohnanschrift: ' + data.get('wohnanschrift'));
          now.mail = () => window.elbhausMail(data, zeilen.join('\n'));
          now.mail();
          go(4);
        });
      } else {
        const d = now.daten || {};
        const adresse = escapeHtml((d.strasse || '') + ', ' + (d.plz || '') + ' ' + (d.ort || ''));
        area.innerHTML = `<div class="pf2-ergebnisse">${results.map(item => `<article>${houseDiagram(item[2], now.type)}<h3 class="pf2-titel">${escapeHtml(item[0])}</h3><p>${escapeHtml(item[1])}</p></article>`).join('')}</div><p class="pf2-hinweis">Unverbindliche Orientierung für ${adresse}. Was auf Ihrem Grundstück möglich ist, zeigt erst die Prüfung.</p><p class="pf2-hinweis pf2-mailhinweis" role="status">Ihr E-Mail-Programm hat sich mit Ihrer Anfrage geöffnet. Bitte senden Sie die E-Mail ab, damit wir uns bei Ihnen melden können.</p>${actions('<button type="button" class="pf2-knopf pf2-weiter" data-pf2-mail>Anfrage per E-Mail senden</button>')}`;
        const mail = area.querySelector('[data-pf2-mail]');
        if (mail) mail.addEventListener('click', () => { if (now.mail) now.mail(); });
      }
      area.querySelectorAll('.pf2-option').forEach(button => button.addEventListener('click', () => {
        if (now.step === 1) now.type = button.dataset.key; else now.situation = button.dataset.key;
        now.step += 1;
        draw();
      }));
      const back = area.querySelector('[data-pf2-zurueck]'), next = area.querySelector('[data-pf2-weiter]');
      if (back) back.addEventListener('click', () => go(now.step - 1));
      if (next) next.addEventListener('click', () => go(now.step + 1));
      if (!quiet && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    }
    stages.forEach(stage => stage.addEventListener('click', () => go(Number(stage.dataset.pf2Stufe))));
    draw(true);
  })();
})();

// Schritte und Schwerpunkte kombiniert: der aktive Schritt bestimmt das große Bild
document.querySelectorAll('.kombi-liste, .sp-liste').forEach(list => {
  const steps = Array.from(list.children);
  const show = step => steps.forEach(item => item.classList.toggle('aktiv', item === step));
  steps.forEach(step => {
    const text = step.querySelector('.kombi-text') || step;
    text.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') show(step); });
    text.addEventListener('click', () => { list.classList.add('bedient'); show(step); });
    text.addEventListener('focusin', () => show(step));
  });
});

// Kopfzeile wird beim Scrollen etwas schmaler
(function () {
  const header = document.querySelector('header');
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();
// Unterseiten: Die Scrollposition steuert Bildausschnitt und Balken in beide Richtungen
(function () {
  const section = document.querySelector('[data-scroll-header]'), bar = document.querySelector('header');
  if (!section || !bar) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)'), phone = window.matchMedia('(max-width:760px)');
  let scheduled = false;
  const render = () => {
    scheduled = false;
    const barHeight = bar.getBoundingClientRect().height;
    section.style.setProperty('--stage-height', Math.max(1, window.innerHeight - barHeight) + 'px');
    const bounds = section.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (barHeight - bounds.top) / Math.max(260, bounds.height * .65)));
    const smooth = reduced.matches ? (progress > 0 ? 1 : 0) : progress * progress * (3 - 2 * progress);
    section.style.setProperty('--crop', smooth * (phone.matches ? 20 : 36) + 'px');
    section.style.setProperty('--rule-progress', String(smooth));
  };
  const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(render); } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  reduced.addEventListener('change', schedule);
  render();
})();
// Mobiles Menü
(function () {
  const button = document.querySelector('header .menu'), nav = document.getElementById('primary-nav');
  if (!button || !nav) return;
  const set = open => {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    document.querySelector('header').classList.toggle('menu-open', open);
    button.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { set(false); button.focus(); } });
  window.matchMedia('(min-width:1101px)').addEventListener('change', () => set(false));
})();
// Szenarien weiterschalten
document.querySelectorAll('.scenario-slider').forEach(slider => {
  // Endlos: die Kacheln liegen dreimal hintereinander, nach jedem Wischen springt die Ansicht unsichtbar in den mittleren Satz zurück
  const track = slider.querySelector('.scenario-slider-track'), section = slider.closest('section');
  const cards = Array.from(track.children), count = cards.length;
  const copy = card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true'); clone.setAttribute('tabindex', '-1');
    return clone;
  };
  track.prepend(...cards.map(copy)); track.append(...cards.map(copy));
  const step = () => cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  let frame = 0;
  const jump = left => { track.style.scrollSnapType = 'none'; track.scrollLeft = left; if (!frame) track.style.scrollSnapType = ''; };
  // Eigene Gleitbewegung für die Pfeile: läuft in jedem Browser flüssig, auch in älterem Safari
  const stop = () => { if (frame) { cancelAnimationFrame(frame); frame = 0; track.style.scrollSnapType = ''; } };
  const glide = (target, done) => {
    if (frame) cancelAnimationFrame(frame);
    const from = track.scrollLeft, began = performance.now(), duration = 520;
    track.style.scrollSnapType = 'none';
    const tick = now => {
      const part = Math.min(1, Math.max(0, (now - began) / duration)), eased = 1 - Math.pow(1 - part, 3);
      track.scrollLeft = from + (target - from) * eased;
      if (part < 1) { frame = requestAnimationFrame(tick); return; }
      track.scrollLeft = target; frame = 0; track.style.scrollSnapType = ''; done();
    };
    frame = requestAnimationFrame(tick);
  };
  let index = count, settle = 0;
  // Angezeigte Kachel blau: mobil die einzige, am Computer die mittlere von dreien. Die Kopien werden mitmarkiert
  const middle = () => Math.floor(Math.round(track.clientWidth / step()) / 2);
  const all = Array.from(track.children);
  const aligned = () => Math.abs(track.scrollLeft - Math.round(track.scrollLeft / step()) * step()) < 4;
  const mark = current => all.forEach((card, i) => card.classList.toggle('aktuell', current !== null && i % count === (current + middle()) % count));
  const recentre = () => {
    const set = step() * count;
    if (!set) return;
    if (track.scrollLeft < set - 2) jump(track.scrollLeft + set);
    else if (track.scrollLeft >= 2 * set - 2) jump(track.scrollLeft - set);
    index = Math.round(track.scrollLeft / step());
    if (aligned()) mark(index);
  };
  const move = direction => {
    clearTimeout(settle);
    const set = step() * count;
    if (index + direction < 1) { index += count; jump(track.scrollLeft + set); }
    else if (index + direction > 2 * count) { index -= count; jump(track.scrollLeft - set); }
    index += direction;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { jump(index * step()); recentre(); return; }
    mark(null);
    glide(index * step(), recentre);
  };
  ['pointerdown', 'touchstart', 'wheel'].forEach(name => track.addEventListener(name, stop, { passive: true }));
  track.addEventListener('scroll', () => {
    if (frame) return;
    clearTimeout(settle);
    mark(aligned() ? Math.round(track.scrollLeft / step()) : null);
    const set = step() * count;
    if (track.scrollLeft < step() * .5) jump(track.scrollLeft + set);
    else if (track.scrollLeft > track.scrollWidth - track.clientWidth - step() * .5) jump(track.scrollLeft - set);
    settle = setTimeout(recentre, 110);
  }, { passive: true });
  const place = () => { stop(); jump(index * step()); mark(index); };
  place(); window.addEventListener('resize', place);
  section.querySelector('.scenario-prev').addEventListener('click', () => move(-1));
  section.querySelector('.scenario-next').addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);
  });
});
// Wertbeispiele: auf kleinen Bildschirmen ist nur das erste geöffnet
if (matchMedia('(max-width:850px)').matches) document.querySelectorAll('.value-case').forEach((card, index) => { if (index) card.open = false; });
// Wertbeispiele zählen hoch, sobald sie sichtbar sind oder geöffnet werden
document.querySelectorAll('.value-case').forEach(card => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const format = new Intl.NumberFormat('de-DE');
  const values = Array.from(card.querySelectorAll('[data-count-euro]')).map(element => ({ element, text: element.textContent.trim(), target: Number(element.textContent.replace(/\D/g, '')) }));
  let frame = 0, seen = false;
  const run = () => {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, Math.max(0, now - start) / 2400), eased = 1 - Math.pow(1 - t, 3);
      values.forEach(item => { item.element.textContent = t === 1 ? item.text : (item.text.startsWith('+') ? '+' : '') + format.format(Math.round(item.target * eased)) + ' €'; });
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver((entries, observer) => {
    if (!entries.some(entry => entry.isIntersecting) || !card.open) return;
    observer.disconnect(); seen = true; run();
  }, { threshold: .35 }).observe(card);
  card.querySelector('summary').addEventListener('click', () => { if (!card.open) { seen = true; run(); } });
});
// Angebote: gleiche Zeilenhöhen in allen drei Spalten, auch in Browsern ohne CSS-Subgrid
(function () {
  const cards = Array.from(document.querySelectorAll('.eb-package'));
  if (!cards.length || (window.CSS && CSS.supports('grid-template-rows', 'subgrid'))) return;
  const align = () => {
    cards.forEach(card => Array.from(card.children).forEach(row => { row.style.minHeight = ''; }));
    if (window.innerWidth <= 800) return;
    for (let i = 0; i < cards[0].children.length - 1; i++) {
      const rows = cards.map(card => card.children[i]);
      const height = Math.max(...rows.map(row => row.getBoundingClientRect().height));
      rows.forEach(row => { row.style.minHeight = height + 'px'; });
    }
  };
  align();
  window.addEventListener('resize', align);
  window.addEventListener('load', align);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
})();
// Ablauf: Bodenlinie läuft durch, das neue Gebäude wächst von Schritt zu Schritt
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.home-process-feature .home-process-steps, .verkauf-folge').forEach(list => {
    list.classList.add('vorbereitet');
    new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect(); list.classList.add('gestartet');
    }, { threshold: .3 }).observe(list);
  });
})();
// Projektentwicklung: Zeichnung zeigt immer den Schritt, der gerade gelesen wird
(function () {
  const section = document.querySelector('.project-process-timeline');
  if (!section) return;
  const steps = Array.from(section.querySelectorAll('.home-process-step')), scenes = Array.from(section.querySelectorAll('.ablauf-buehne .szene'));
  let derived = 0, waiting = false;
  const show = active => {
    steps.forEach((step, index) => step.classList.toggle('aktiv', index === active));
    scenes.forEach((scene, index) => scene.classList.toggle('aktiv', index === active));
  };
  const update = () => {
    waiting = false;
    let next = 0;
    steps.forEach((step, index) => { if (step.getBoundingClientRect().top < window.innerHeight * .38) next = index; });
    if (next === derived) return;
    derived = next;
    show(next);
  };
  const request = () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  // Klapptext und Zeichnung gehören zusammen: auch beim Darübergehen und Aufklappen
  steps.forEach((step, index) => {
    const summary = step.querySelector('summary');
    if (!summary) return;
    summary.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') show(index); });
    summary.addEventListener('click', () => show(index));
  });
  update();
})();
// Umrandung nur zeigen, wenn mit der Tastatur navigiert wird
document.addEventListener('keydown', event => { if (event.key === 'Tab') document.documentElement.classList.add('tastatur'); }, true);
['pointerdown', 'mousedown', 'touchstart'].forEach(name => document.addEventListener(name, () => document.documentElement.classList.remove('tastatur'), { capture: true, passive: true }));
// Klapptexte am Handy: das Feld unter dem Finger wird blau, auch beim Darüberstreichen
(function () {
  let current = null;
  const mark = summary => {
    if (summary === current) return;
    if (current) current.classList.remove('beruehrt');
    current = summary;
    if (current) current.classList.add('beruehrt');
  };
  const follow = event => {
    const touch = event.touches[0], element = touch && document.elementFromPoint(touch.clientX, touch.clientY);
    mark(element ? element.closest('.scope-item > summary') : null);
  };
  document.addEventListener('touchstart', follow, { passive: true });
  document.addEventListener('touchmove', follow, { passive: true });
  ['touchend', 'touchcancel'].forEach(name => document.addEventListener(name, () => mark(null), { passive: true }));
})();
// Mietdiagramm: Linien wachsen und Werte zählen hoch, sobald das Diagramm sichtbar ist
document.querySelectorAll('.rent-chart-horizontal').forEach(chart => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rows = Array.from(chart.querySelectorAll('.rent-horizontal-row')).map(row => {
    const bar = row.querySelector('.rent-horizontal-bar'), label = row.querySelector('.rent-horizontal-amount');
    return { bar, label, length: Number(bar.style.getPropertyValue('--rent-length')), value: Number(label.textContent.replace(',', '.')) };
  });
  const paint = progress => rows.forEach(row => {
    row.bar.style.setProperty('--rent-length', String(row.length * progress));
    row.label.textContent = (row.value * progress).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  });
  paint(0);
  new IntersectionObserver((entries, observer) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, Math.max(0, now - start) / 2400);
      paint(t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: .3 }).observe(chart);
});
// Referenzen am Handy: endlos wischen. Die Titelblätter liegen dreimal hintereinander,
// sobald das Wischen ausläuft, springt die Ansicht unsichtbar in den mittleren Satz zurück
(function () {
  const track = document.querySelector('.referenz-reihe');
  if (!track) return;
  const cards = Array.from(track.children), count = cards.length, small = window.matchMedia('(max-width:900px)');
  const copy = card => {
    const clone = card.cloneNode(true);
    clone.className = 'kopie'; clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a').forEach(link => link.setAttribute('tabindex', '-1'));
    return clone;
  };
  track.prepend(...cards.map(copy)); track.append(...cards.map(copy));
  const step = () => cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  const jump = left => { track.style.scrollSnapType = 'none'; track.scrollLeft = left; track.style.scrollSnapType = ''; };
  let timer = 0, touching = false, index = count;
  const recentre = () => {
    if (!small.matches || touching) return;
    const set = step() * count;
    if (!set) return;
    if (track.scrollLeft < set - 2) jump(track.scrollLeft + set);
    else if (track.scrollLeft >= 2 * set - 2) jump(track.scrollLeft - set);
    index = Math.round(track.scrollLeft / step());
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(recentre, 120); };
  track.addEventListener('scroll', later, { passive: true });
  track.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(name => track.addEventListener(name, () => { touching = false; later(); }, { passive: true }));
  const place = () => { if (small.matches) jump(index * step()); };
  let width = 0;
  const resized = () => { if (track.clientWidth !== width) { width = track.clientWidth; place(); } };
  resized(); window.addEventListener('resize', resized);
  // Alle Titelblätter laden, bevor man dort ist: dann blitzt beim Durchwischen nichts auf
  const load = () => { if (small.matches) track.querySelectorAll('img').forEach(image => { image.decoding = 'sync'; image.loading = 'eager'; }); };
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { watch.disconnect(); load(); } }, { rootMargin: '900px 0px' });
    watch.observe(track);
  } else load();
})();
// Referenzen: Titelblatt groß anzeigen
(function () {
  const sheets = document.querySelectorAll('.referenz-blatt');
  if (!sheets.length) return;
  // Eigenes Fenster statt <dialog>: läuft auch in älterem Safari, das Kreuz steht immer oben rechts
  const view = document.createElement('div');
  view.className = 'blatt-gross';
  view.setAttribute('role', 'dialog'); view.setAttribute('aria-modal', 'true'); view.setAttribute('aria-label', 'Titelblatt');
  view.innerHTML = '<button type="button" aria-label="Schließen und zurück"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4L20 20M20 4L4 20"></path></svg></button><img alt="">';
  document.body.appendChild(view);
  const image = view.querySelector('img'), cross = view.querySelector('button');
  let opener = null;
  const hide = () => {
    if (!opener) return;
    view.classList.remove('offen');
    document.body.style.overflow = '';
    opener.focus({ preventScroll: true });
    opener = null;
  };
  // Auch die Zurück-Taste des Browsers führt zurück zu den Referenzen
  const leave = () => { if (window.history.state && window.history.state.blatt) window.history.back(); else hide(); };
  sheets.forEach(sheet => sheet.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    opener = sheet;
    image.src = sheet.href; image.alt = sheet.querySelector('img').alt;
    view.classList.add('offen');
    document.body.style.overflow = 'hidden';
    cross.focus({ preventScroll: true });
    try { window.history.pushState({ blatt: true }, ''); } catch (error) { /* ohne Verlauf schließt das Kreuz direkt */ }
  }));
  view.addEventListener('click', event => { if (event.target !== image) leave(); });
  window.addEventListener('popstate', hide);
  document.addEventListener('keydown', event => {
    if (!opener) return;
    if (event.key === 'Escape') leave();
    if (event.key === 'Tab') { event.preventDefault(); cross.focus(); }
  });
})();
// Wissen filtern
(function () {
  const form = document.querySelector('[data-knowledge-filter]');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const topic = form.elements.thema.value;
    let count = 0;
    document.querySelectorAll('[data-knowledge-topic]').forEach(entry => { entry.hidden = Boolean(topic) && entry.dataset.knowledgeTopic !== topic; if (!entry.hidden) count += 1; });
    document.querySelector('[data-knowledge-filter-status]').textContent = topic ? (count === 1 ? '1 Artikel' : count + ' Artikel') + ' zu ' + topic : '';
  });
})();

(function () {
  const form = document.querySelector('[data-anfrage]');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form), get = key => String(data.get(key) || '').trim();
    const lines = ['Objektart: ' + (data.getAll('objektart').join(', ') || 'nicht angegeben'), 'E-Mail: ' + get('email')];
    if (get('anschrift')) lines.push('Anschrift: ' + get('anschrift'));
    if (get('sonstiges')) lines.push('Sonstige Angaben: ' + get('sonstiges'));
    window.elbhausMail(data, lines.join('\r\n'));
    form.querySelector('.anfrage-status').textContent = 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Bitte senden Sie die Nachricht dort ab. Falls nichts passiert, schreiben Sie direkt an info@elbhaus-projekt.de.';
  });
})();

// Navigation mit aufklappenden Bereichen (Computer: Hover oder Klick, Handy: Pfeil)
(function () {
  const nav = document.getElementById('primary-nav');
  if (!nav) return;
  const groups = Array.from(nav.querySelectorAll('.nav-gruppe'));
  const wide = window.matchMedia('(min-width:1101px)');
  const set = (group, open) => {
    group.classList.toggle('offen', open);
    group.querySelector('.nav-knopf').setAttribute('aria-expanded', String(open));
  };
  const only = group => {
    groups.forEach(other => set(other, other === group));
    nav.classList.toggle('hat-offen', Boolean(group));
  };
  groups.forEach(group => {
    const button = group.querySelector('.nav-knopf');
    button.addEventListener('click', () => only(group.classList.contains('offen') ? null : group));
    group.addEventListener('mouseenter', () => { if (wide.matches && !group.classList.contains('offen')) only(null); });
  });
  document.addEventListener('click', event => { if (wide.matches && !nav.contains(event.target)) only(null); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = groups.find(group => group.classList.contains('offen'));
    if (open) { only(null); open.querySelector('.nav-knopf').focus(); }
  });
  // Beim Öffnen und Schließen des Handy-Menüs sind alle Bereiche zugeklappt
  const menu = document.querySelector('header .menu');
  if (menu) menu.addEventListener('click', () => {
    only(null);
  });
  wide.addEventListener('change', () => only(null));
})();

// Handy-Menü: angetippter Punkt bleibt kurz hell, der Rest tritt zurück, dann öffnet die Seite
(function () {
  const nav = document.getElementById('primary-nav'), button = document.querySelector('header .menu');
  if (!nav || !button) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('click', event => {
    const link = event.target.closest('#primary-nav a');
    if (!link || !nav.classList.contains('is-open')) return;
    if (link.matches('.menu-direkt, .menu-instagram') || link.target === '_blank') return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); event.stopPropagation();
    nav.querySelectorAll('a.gewaehlt').forEach(a => a.classList.remove('gewaehlt'));
    link.classList.add('gewaehlt'); nav.classList.add('hat-gewaehlt');
    const ziel = link.href;
    setTimeout(() => { location.href = ziel; }, reduce.matches ? 0 : 320);
  }, true);
  // Zurück-Taste: Seite kommt aus dem Zwischenspeicher, Menü wieder zu und ohne Markierung
  window.addEventListener('pageshow', () => {
    nav.classList.remove('hat-gewaehlt');
    nav.querySelectorAll('a.gewaehlt').forEach(a => a.classList.remove('gewaehlt'));
    if (button.getAttribute('aria-expanded') === 'true') button.click();
  });
})();

// Potenzialfinder: Zeichnungen der Optionen, über denen die Maus gerade nicht ist, treten zurück
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const clear = list => {
    list.classList.remove('pf2-hat-zeiger');
    list.querySelectorAll('.pf2-zeiger').forEach(option => option.classList.remove('pf2-zeiger'));
  };
  document.addEventListener('mouseover', event => {
    const option = event.target.closest('.pf2-option');
    document.querySelectorAll('.pf2-auswahl.pf2-hat-zeiger').forEach(list => { if (!option || !list.contains(option)) clear(list); });
    if (!option) return;
    const list = option.closest('.pf2-auswahl');
    if (!list) return;
    list.querySelectorAll('.pf2-zeiger').forEach(other => { if (other !== option) other.classList.remove('pf2-zeiger'); });
    option.classList.add('pf2-zeiger');
    list.classList.add('pf2-hat-zeiger');
  });
  document.addEventListener('mouseleave', () => document.querySelectorAll('.pf2-auswahl.pf2-hat-zeiger').forEach(clear));
})();
