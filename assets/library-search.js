(() => {
  'use strict';
  const finder = document.getElementById('library-search');
  const records = globalThis.lvLibraryRecords;
  if (!finder || !Array.isArray(records)) return;
  finder.innerHTML = `
    <div class="library-search-controls">
      <label class="library-query">
        <span class="library-search-icon" aria-hidden="true"></span>
        <input id="library-query" type="search" placeholder="Название, задача или технология…" aria-label="Поиск программ и инструментов" autocomplete="off">
      </label>
      <select id="library-access" aria-label="Источник или доступ к репозиторию">
        <option value="all">Все источники</option>
        <option value="public">Публичный репозиторий</option>
        <option value="private">Закрытый репозиторий</option>
        <option value="external">Сторонние программы</option>
      </select>
    </div>
    <div class="library-topic-chips" role="group" aria-label="Темы библиотеки"></div>
    <p id="library-search-status" class="library-search-status" role="status"></p>
    <ul class="library-search-results" id="library-search-results"></ul>
    <button class="library-more" id="library-more" type="button" hidden>Показать все результаты</button>`;
  const query = document.getElementById('library-query');
  const access = document.getElementById('library-access');
  const status = document.getElementById('library-search-status');
  const results = document.getElementById('library-search-results');
  const more = document.getElementById('library-more');
  const chipGroup = finder.querySelector('.library-topic-chips');
  const counts = new Map([['', records.length]]);
  for (const {topic} of records) counts.set(topic, (counts.get(topic) || 0) + 1);
  const chips = Array.from(counts, ([topic, count]) => {
    const chip = document.createElement('button');
    const counter = document.createElement('span');
    chip.type = 'button';
    chip.dataset.libraryTopic = topic;
    chip.setAttribute('aria-pressed', String(!topic));
    chip.textContent = topic || 'Все';
    counter.textContent = count;
    chip.append(counter);
    chipGroup.append(chip);
    return chip;
  });
  const normalize = text => text.toLowerCase().replaceAll('ё', 'е');
  const searchText = records.map(record => normalize(
    [record.title, record.description, record.slug, record.search, record.topic, record.section].join(' ')
  ));
  const previewCount = 8;
  let theme = '';
  let limit = previewCount;

  function render() {
    const words = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
    const selected = records.filter((record, index) =>
      (!theme || record.topic === theme) &&
      (access.value === 'all' || record.visibility === access.value) &&
      words.every(word => searchText[index].includes(word))
    );
    status.textContent = selected.length ? 'Найдено: ' + selected.length :
      access.value === 'external' && !records.some(record => record.visibility === 'external')
        ? 'Сторонние программы пока не добавлены.'
        : 'Ничего не найдено. Измените запрос или фильтры.';
    const entries = selected.slice(0, limit).map(record => {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = record.card;
      link.textContent = record.title + ' →';
      const description = document.createElement('p');
      description.textContent = record.description;
      const route = document.createElement('p');
      route.className = 'library-result-route';
      route.textContent = [record.section, record.topic,
        record.visibility === 'private' ? 'Закрытый репозиторий' : '',
        record.visibility === 'external' ? 'Сторонняя программа' : ''].filter(Boolean).join(' · ');
      row.append(link, description, route);
      return row;
    });
    results.replaceChildren(...entries);
    more.hidden = selected.length <= limit;
  }
  function applyFilters() {
    limit = previewCount;
    render();
  }
  query.addEventListener('input', applyFilters);
  access.addEventListener('change', applyFilters);
  chips.forEach(chip => chip.addEventListener('click', () => {
    theme = chip.dataset.libraryTopic;
    chips.forEach(button => button.setAttribute('aria-pressed', String(button === chip)));
    applyFilters();
  }));
  more.addEventListener('click', () => {
    limit = records.length;
    render();
    results.children[previewCount]?.querySelector('a')?.focus();
  });
  finder.hidden = false;
  if (finder.hasAttribute('data-show-initial')) render();
})();
