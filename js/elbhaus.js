// Anfragen werden als fertige E-Mail geöffnet: GitHub Pages kann keine Formulare verarbeiten.
window.elbhausMail = function (data, message, topic) {
  const address = String(data.get('objektadresse') || '').replace(/[\r\n]+/g, ' ');
  const body = [topic ? 'Anliegen: ' + topic : '', 'Objektadresse: ' + address, 'Name: ' + (data.get('name') || ''), 'Telefon: ' + (data.get('telefon') || 'nicht angegeben'), '', message].filter((line, i) => i || line).join('\r\n');
  window.location.href = 'mailto:info@elbhaus-projekt.de?subject=' + encodeURIComponent('Anfrage: ' + address) + '&body=' + encodeURIComponent(body);
};
(function () {
  const form = document.querySelector('[data-mail-form]');
  if (!form) return;
  const select = form.elements.anliegen;
  const wanted = new URLSearchParams(location.search).get('anliegen');
  if (Array.from(select.options).some(option => option.value === wanted)) select.value = wanted;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    window.elbhausMail(data, String(data.get('nachricht') || ''), select.options[select.selectedIndex].text);
    form.querySelector('.eb-status').textContent = 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Bitte senden Sie die Nachricht dort ab. Falls nichts passiert, schreiben Sie direkt an info@elbhaus-projekt.de.';
  });
})();
(function () {
  const root = document.getElementById('elbhaus-potential-finder');
  if (!root) return;

  const content = root.querySelector('[data-finder-content]');
  const progress = root.querySelector('[data-finder-progress]');
  const resultBack = root.querySelector('[data-finder-result-back]');
  const state = { step: 1, type: null, situation: null };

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
      ['Anbau oder Erweiterung', 'Zusätzliche Nutzfläche am bestehenden Gebäude untersuchen.', 'change'],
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

  const diagramBodies = {
    efhBase: '<path d="M40 106V51L90 18L140 51V106 M40 51H140 M81 106V78H99V106 M54 64H69V79H54Z M111 64H126V79H111Z M31 106H149"/>',
    mfhBase: '<path d="M35 20H145V105H35Z M27 105H153 M51 36H66V51H51Z M83 36H98V51H83Z M114 36H129V51H114Z M51 62H66V77H51Z M83 62H98V77H83Z M114 62H129V77H114Z M78 105V84H102V105"/>',
    landBase: '<path d="M15 100H165 M53 100V70 M127 100V62"/><path d="M53 70C37 70 35 50 47 45C44 31 63 24 70 37C82 34 88 50 79 58C81 67 68 74 61 68C59 70 56 70 53 70Z M127 62C113 62 110 45 120 40C117 27 135 21 142 33C153 30 160 45 151 53C153 61 140 68 134 61C132 62 129 62 127 62Z"/>',
    garageBase: '<path d="M18 101H162 M27 59H73V101H27Z M81 59H127V101H81Z M35 70H65V101 M89 70H119V101 M137 76H158L164 88V101H132V88Z M139 88H160 M139 101a6 6 0 0 0 12 0 M150 101a6 6 0 0 0 12 0"/>',
    otherBase: '<path d="M15 102H165 M22 43H84V102H22Z M36 58H50V72H36Z M57 58H71V72H57Z M42 102V81H64V102 M98 27H154V102H98Z M111 43H123V57H111Z M132 43H144V57H132Z M111 68H123V82H111Z M132 68H144V82H132Z"/>',
    unclearChoice: '<rect x="9" y="11" width="162" height="98"/><text class="finder-symbol" x="90" y="76" text-anchor="middle" fill="currentColor" stroke="none" font-family="Montserrat, Arial, sans-serif" font-size="45" font-weight="200">§</text>',
    unclearPotentialChoice: '<rect x="9" y="11" width="162" height="98"/><circle cx="84" cy="54" r="14"/><path d="M94 64L108 78"/>',
    sellChoice: '<rect x="9" y="11" width="162" height="98"/><text class="finder-symbol" x="90" y="76" text-anchor="middle" fill="currentColor" stroke="none" font-family="Montserrat, Arial, sans-serif" font-size="45" font-weight="200">€</text>',
    efh: '<path d="M9 11H171V109H9Z M20 69V43L47 24L74 43V69Z M20 43H74 M37 69V51H56V69 M16 76H79"/><path class="finder-potential" d="M105 34H157V82H105Z"/>',
    mfh: '<path d="M35 42H145V108H35Z M30 112H150 M51 57H65V71H51Z M83 57H97V71H83Z M115 57H129V71H115Z M51 82H65V96H51Z M115 82H129V96H115Z M82 108V83H98V108"/><path class="finder-potential" d="M35 42V23L90 11L145 23V42Z"/>',
    land: '<path d="M9 11H171V109H9Z M21 96H159 M29 20V100"/><path class="finder-potential" d="M78 31H141V78H78Z M91 44H106V59H91Z M116 44H131V59H116Z"/>',
    garage: '<path d="M9 11H171V109H9Z M20 64H47V91H20Z M55 64H82V91H55Z M90 64H117V91H90Z M26 72H41 M61 72H76 M96 72H111"/><path class="finder-potential" d="M61 24H152V56H61Z"/>',
    other: '<path d="M15 97H165 M23 45H85V97H23Z M38 60H51V74H38Z M58 60H71V74H58Z"/><path class="finder-potential" d="M85 60H153V97H85Z M101 71H116V84H101Z M126 71H141V84H126Z"/>',
    garden: '<path d="M9 11H171V109H9Z M20 76V43L47 25L74 43V76Z M16 76H80"/><path class="finder-potential" d="M111 27H157V68H111Z M9 84H171"/>',
    rear: '<path d="M9 11H171V109H9Z M20 71H70V97H20Z"/><path d="M81 88H150 M92 84l8 4-8 4"/><path class="finder-potential" d="M112 24H158V58H112Z"/>',
    attic: '<path d="M29 50H151V108H29Z M24 108H156 M47 66H62V81H47Z M82.5 66H97.5V81H82.5Z M118 66H133V81H118Z"/><path class="finder-potential" d="M29 50L90 14L151 50Z M76 36V23H104V36"/>',
    old: '<path d="M10 105H170 M22 58H75V105H22Z M34 72H48V86H34Z"/><path class="finder-potential" d="M98 24H158V105H98Z M111 39H126V54H111Z M135 39H150V54H135Z"/>',
    sell: '<path d="M9 11H171V109H9Z M22 69H76V97H22Z"/><path class="finder-potential" d="M105 29H158V71H105Z M15 82H165"/><path d="M138 17l7 7 14-16"/>',
    flat: '<path d="M22 50H158V108H22Z M17 108H163 M42 66H57V81H42Z M82.5 66H97.5V81H82.5Z M123 66H138V81H123Z"/><path class="finder-potential" d="M46 21H134V50H46Z"/>',
    yard: '<path d="M9 11H171V109H9Z M19 23H161V40H19Z M19 40H37V97H19Z M143 40H161V97H143Z"/><path class="finder-potential" d="M68 60H112V86H68Z"/>',
    gap: '<path d="M10 106H170 M17 41H62V106H17Z M119 27H164V106H119Z"/><path class="finder-potential" d="M68 54H113V106H68Z"/>',
    unclear: '<path d="M9 11H171V109H9Z M21 73H75V97H21Z"/><path class="finder-potential" d="M102 29H157V73H102Z M9 82H171"/><path d="M127 45v12 M127 65v1"/>',
    change: '<path d="M16 18H164V103H16Z M16 58H164 M70 18V58 M118 58V103"/><path class="finder-potential" d="M70 58H118V103H70Z M36 38H52 M88 38H104"/>',
    garages: '<path d="M9 11H171V109H9Z M18 70H49V97H18Z M56 70H87V97H56Z M94 70H125V97H94Z"/><path class="finder-potential" d="M45 24H151V61H45Z"/>',
    parking: '<path d="M9 11H171V109H9Z M18 72H158 M40 72V101 M72 72V101 M104 72V101 M136 72V101"/><path class="finder-potential" d="M47 23H144V61H47Z"/>',
    outbuildings: '<path d="M9 11H171V109H9Z M20 57H72V97H20Z"/><path class="finder-potential" d="M97 35H157V97H97Z"/>',
  };

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const diagram = key => `<div class="potential-finder-diagram" aria-hidden="true"><svg viewBox="0 0 180 120"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">${diagramBodies[key] || diagramBodies.unclear}</g></svg></div>`;
  const situationDiagram = key => diagram(key === 'unclear' ? 'unclearChoice' : key === 'unclearPotential' ? 'unclearPotentialChoice' : key === 'sell' ? 'sellChoice' : key);
  const selectedType = () => types.find(type => type[0] === state.type);
  const selectedSituation = () => (situations[state.type] || []).find(item => item[0] === state.situation);

  function setProgress() {
    resultBack.hidden = state.step === 1;
    resultBack.textContent = state.step === 2 ? 'Vorheriger Schritt' : 'Zurück';
    progress.setAttribute('aria-label', `Fortschritt: Schritt ${state.step} von 3`);
    progress.querySelectorAll('[data-stage]').forEach(button => {
      const stage = Number(button.dataset.stage);
      button.classList.toggle('is-active', stage <= state.step);
      button.disabled = (stage === 2 && !state.type) || (stage === 3 && !state.situation);
      if (stage === state.step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function bindTouchStates() {
    content.querySelectorAll('.potential-finder-option, .potential-finder-result').forEach(element => {
      let releaseTimer;
      const setGraphicActive = active => {
        element.classList.toggle('is-hover-active', active);
        element.querySelectorAll('.finder-potential').forEach(shape => {
          shape.style.fill = active ? '' : '';
          shape.style.strokeWidth = '';
          shape.style.strokeDasharray = '';
          shape.style.filter = '';
        });
        element.querySelectorAll('.finder-symbol').forEach(symbol => {
          symbol.style.fontWeight = active ? '400' : '';
          symbol.style.stroke = '';
          symbol.style.strokeWidth = '';
          symbol.style.paintOrder = '';
        });
      };
      element.addEventListener('mouseenter', () => setGraphicActive(true));
      element.addEventListener('mouseleave', () => setGraphicActive(false));
      element.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'touch') return;
        window.clearTimeout(releaseTimer);
        element.classList.add('is-touch-active');
        setGraphicActive(true);
      }, { passive: true });
      const release = event => {
        if (event.pointerType !== 'touch') return;
        releaseTimer = window.setTimeout(() => {
          element.classList.remove('is-touch-active');
          setGraphicActive(false);
        }, 650);
      };
      element.addEventListener('pointerup', release, { passive: true });
      element.addEventListener('pointercancel', release, { passive: true });
    });
  }

  function goToStep(step) {
    if (step < state.step) {
      state.situation = null;
      if (step === 1) state.type = null;
    }
    state.step = step;
    render();
  }

  function goBack() {
    goToStep(Math.max(1, state.step - 1));
  }

  function render() {
    setProgress();
    if (state.step === 1) {
      content.innerHTML = `<div class="potential-finder-options potential-finder-types">${types.map(type => `<button type="button" class="potential-finder-option" data-finder-type="${type[0]}">${diagram(`${type[0]}Base`)}<strong>${escapeHtml(type[1])}</strong></button>`).join('')}</div>`;
      content.querySelectorAll('[data-finder-type]').forEach(button => button.addEventListener('click', () => {
        state.type = button.dataset.finderType;
        state.situation = null;
        state.step = 2;
        render();
      }));
    } else if (state.step === 2) {
      const options = situations[state.type];
      content.innerHTML = `<div class="potential-finder-options potential-finder-situations">${options.map(item => `<button type="button" class="potential-finder-option" data-finder-situation="${item[0]}">${situationDiagram(item[0])}<strong>${escapeHtml(item[1])}</strong></button>`).join('')}</div>`;
      content.querySelectorAll('[data-finder-situation]').forEach(button => button.addEventListener('click', () => {
        state.situation = button.dataset.finderSituation;
        state.step = 3;
        render();
      }));
    } else {
      const type = selectedType();
      const situation = selectedSituation();
      const results = ideas[state.situation] || ideas.unclear;
      const inquiryText = `Anfrage über den Elbhaus-Potenzialfinder\nImmobilientyp: ${type[1]}\nAusgangssituation: ${situation[1]}\nMögliche Entwicklungsansätze: ${results.map(result => result[0]).join(', ')}`;
      content.innerHTML = `<div class="potential-finder-final"><div class="potential-finder-final-results"><div class="potential-finder-results${results.length === 1 ? ' is-single' : ''}">${results.map(result => `<article class="potential-finder-result">${diagram(result[2])}<div><h3>${escapeHtml(result[0])}</h3><p>${escapeHtml(result[1])}</p></div></article>`).join('')}</div><p class="potential-finder-notice">Unverbindliche Orientierung – objektspezifische Prüfung erforderlich.</p></div><form class="potential-finder-form" aria-label="Kontaktanfrage zum ermittelten Entwicklungspotenzial"><div class="potential-finder-form-title">Objekt prüfen lassen</div><div class="form-field"><label for="finder-contact-name">Name <span aria-hidden="true">*</span></label><input id="finder-contact-name" name="name" autocomplete="name" maxlength="160" required></div><div class="form-field"><label for="finder-contact-phone">Telefon <span aria-hidden="true">*</span></label><input id="finder-contact-phone" name="telefon" type="tel" autocomplete="tel" maxlength="80" required pattern=".*[0-9].*[0-9].*[0-9].*[0-9].*[0-9].*" title="Bitte geben Sie Ihre Telefonnummer ein."></div><div class="form-field"><label for="finder-contact-address">Objektadresse <span aria-hidden="true">*</span></label><input id="finder-contact-address" name="objektadresse" autocomplete="street-address" placeholder="Straße, Hausnummer, Ort" maxlength="300" required></div><input type="hidden" name="nachricht" value="${escapeHtml(inquiryText)}"><label class="potential-finder-consent"><input name="datenschutz" type="checkbox" required><span>Ich habe die <a href="/datenschutz/">Datenschutzerklärung</a> zur Kenntnis genommen. *</span></label><button class="submit potential-finder-submit" type="submit">E-Mail vorbereiten</button><p class="potential-finder-form-note">* Pflichtfelder. Sie senden die Nachricht selbst in Ihrem E-Mail-Programm ab.</p><p class="form-status" role="status" aria-live="polite"></p></form></div>`;
      const form = content.querySelector('.potential-finder-form');
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const status = form.querySelector('.form-status');
        const data = new FormData(form);
        window.elbhausMail(data, String(data.get('nachricht') || ''));
        status.classList.remove('is-error');
        status.classList.add('is-success');
        status.innerHTML = 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Bitte senden Sie die Nachricht dort ab. Falls nichts passiert, schreiben Sie an <a href="mailto:info@elbhaus-projekt.de">info@elbhaus-projekt.de</a>.';
      });
    }
    content.querySelectorAll('.potential-finder-option').forEach(button => {
      const selected = state.step === 1 ? button.dataset.finderType === state.type : button.dataset.finderSituation === state.situation;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    bindTouchStates();
  }

  resultBack.addEventListener('click', goBack);
  resultBack.addEventListener('click', () => resultBack.classList.add('ruhig'));
  ['pointerenter', 'pointerdown', 'pointerleave'].forEach(name => resultBack.addEventListener(name, () => resultBack.classList.remove('ruhig')));
  progress.querySelectorAll('[data-stage]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.disabled || Number(button.dataset.stage) === state.step) return;
      goToStep(Number(button.dataset.stage));
    });
  });
  render();
})();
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
  let active = 0, waiting = false;
  const update = () => {
    waiting = false;
    let next = 0;
    steps.forEach((step, index) => { if (step.getBoundingClientRect().top < window.innerHeight * .5) next = index; });
    if (next === active) return;
    active = next;
    steps.forEach((step, index) => step.classList.toggle('aktiv', index === active));
    scenes.forEach((scene, index) => scene.classList.toggle('aktiv', index === active));
  };
  const request = () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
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
// Referenzen: Titelblatt groß anzeigen
(function () {
  const sheets = document.querySelectorAll('.referenz-blatt');
  if (!sheets.length || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'referenz-gross';
  dialog.setAttribute('aria-label', 'Titelblatt');
  dialog.innerHTML = '<button type="button" aria-label="Schließen">×</button><img alt="">';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  sheets.forEach(sheet => sheet.addEventListener('click', event => {
    event.preventDefault();
    image.src = sheet.href; image.alt = sheet.querySelector('img').alt;
    dialog.showModal();
  }));
  dialog.addEventListener('click', event => { if (event.target !== image) dialog.close(); });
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
