'use strict';

const recipes = [
  {
    title: 'Омлет с помидорами',
    minutes: 12,
    ingredients: ['яйца', 'помидор'],
    steps: [
      'Нарежь помидор и обжарь его пару минут на сковороде с каплей масла.',
      'Взбей яйца вилкой, добавь соль и перец по вкусу.',
      'Влей яйца к помидору и готовь под крышкой на слабом огне, пока омлет не схватится.'
    ]
  },
  {
    title: 'Паста с помидорами',
    minutes: 20,
    ingredients: ['макароны', 'помидор'],
    steps: [
      'Отвари макароны по инструкции на упаковке.',
      'Нарежь помидор и потуши его 5–7 минут на сковороде с каплей масла.',
      'Смешай макароны с помидором и приправь по вкусу.'
    ]
  },
  {
    title: 'Салат из помидоров и огурцов',
    minutes: 10,
    ingredients: ['помидор', 'огурец'],
    steps: [
      'Вымой и нарежь помидор и огурец.',
      'Переложи овощи в миску, добавь соль и перец по вкусу.',
      'Заправь маслом по желанию и перемешай.'
    ]
  },
  {
    title: 'Горячий бутерброд с сыром и помидором',
    minutes: 10,
    ingredients: ['хлеб', 'сыр', 'помидор'],
    steps: [
      'Нарежь помидор тонкими кружками, а сыр — ломтиками.',
      'Выложи на хлеб помидор и накрой его сыром.',
      'Прогрей бутерброд на сковороде под крышкой 4–5 минут, чтобы сыр расплавился.'
    ]
  },
  {
    title: 'Рис с яйцом',
    minutes: 25,
    ingredients: ['рис', 'яйца'],
    steps: [
      'Отвари рис по инструкции на упаковке.',
      'Взбей яйца вилкой и обжарь на сковороде с каплей масла, помешивая.',
      'Добавь рис, посоли и прогрей всё вместе пару минут.'
    ]
  },
  {
    title: 'Жареная картошка с луком',
    minutes: 30,
    ingredients: ['картофель', 'лук'],
    steps: [
      'Очисти картофель и нарежь тонкими брусочками. Лук нарежь полукольцами.',
      'Жарь картофель в разогретом масле на среднем огне около 15 минут, время от времени переворачивая.',
      'Добавь лук и готовь ещё 5–8 минут, пока картофель не станет мягким. Посоли по вкусу.'
    ]
  },
  {
    title: 'Салат с капустой и морковью',
    minutes: 12,
    ingredients: ['капуста', 'морковь'],
    steps: [
      'Тонко нашинкуй капусту и натри морковь.',
      'Помни капусту руками со щепоткой соли, чтобы она стала мягче.',
      'Добавь морковь, заправь маслом по желанию и перемешай.'
    ]
  },
  {
    title: 'Макароны с сыром',
    minutes: 15,
    ingredients: ['макароны', 'сыр'],
    steps: [
      'Отвари макароны и оставь немного воды от варки.',
      'Натри сыр и добавь его к горячим макаронам.',
      'Перемешай на слабом огне до расплавления сыра. При необходимости добавь ложку воды.'
    ]
  },
  {
    title: 'Яичные гренки',
    minutes: 10,
    ingredients: ['хлеб', 'яйца'],
    steps: [
      'Нарежь хлеб ломтиками.',
      'Взбей яйца вилкой с щепоткой соли и обмакни хлеб с обеих сторон.',
      'Обжарь гренки на смазанной маслом сковороде до золотистой корочки с каждой стороны.'
    ]
  },
  {
    title: 'Картофель с сыром в духовке',
    minutes: 45,
    ingredients: ['картофель', 'сыр'],
    steps: [
      'Разогрей духовку до 200 °C. Очисти картофель и нарежь тонкими кружками.',
      'Слегка смажь форму маслом, выложи картофель и посоли по вкусу.',
      'Запекай около 25–30 минут, пока картофель не станет мягким.',
      'Посыпь тёртым сыром и верни в духовку ещё на 5 минут.'
    ]
  }
];

const synonymGroups = {
  помидор: ['помидоры', 'томат', 'томаты'],
  яйца: ['яйцо', 'яички'],
  макароны: ['паста', 'спагетти', 'пенне', 'фузилли'],
  огурец: ['огурцы', 'огурчик', 'огурчики'],
  хлеб: ['батон', 'тостовый хлеб', 'белый хлеб', 'черный хлеб'],
  сыр: ['твердый сыр'],
  рис: ['белый рис', 'длиннозерный рис'],
  картофель: ['картошка', 'картошечка'],
  лук: ['репчатый лук', 'луковица', 'луковицы'],
  капуста: ['белокочанная капуста', 'белая капуста'],
  морковь: ['морковка', 'морковки']
};

const synonyms = new Map(
  Object.entries(synonymGroups).flatMap(([name, variants]) =>
    variants.map(variant => [variant, name])
  )
);

const storageKey = 'poka-ne-propalo.products';
const collator = new Intl.Collator('ru');
const dateFormat = new Intl.DateTimeFormat('ru', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
});
const pluralRules = new Intl.PluralRules('ru');
const productForms = { one: 'продукт', few: 'продукта', many: 'продуктов', other: 'продукта' };

const productForm = document.querySelector('#product-form');
const exampleButton = document.querySelector('#example-button');
const nameInput = document.querySelector('#product-name');
const dateInput = document.querySelector('#product-date');
const productError = document.querySelector('#product-error');
const productList = document.querySelector('#product-list');
const productEmpty = document.querySelector('#product-empty');
const productCount = document.querySelector('#product-count');
const storageError = document.querySelector('#storage-error');
const readyRecipes = document.querySelector('#ready-recipes');
const shoppingRecipes = document.querySelector('#shopping-recipes');
const readyCount = document.querySelector('#ready-count');
const shoppingCount = document.querySelector('#shopping-count');
const recipesEmpty = document.querySelector('#recipes-empty');
const recipesEmptyTitle = document.querySelector('#recipes-empty-title');
const recipesEmptyNote = document.querySelector('#recipes-empty-note');

const products = loadProducts();
let renderedDay;
let midnightTimer;

function cleanName(name) {
  return name.trim().replace(/\s+/gu, ' ');
}

function ingredientKey(name) {
  const normalized = cleanName(name).toLocaleLowerCase('ru').replaceAll('ё', 'е');
  return synonyms.get(normalized) ?? normalized;
}

function parseDate(value) {
  const parts = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(value);
  if (!parts) return null;
  const [, year, month, day] = parts.map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  if (year < 1 || date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date;
}

function localDay(date) {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

function loadProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(saved)) return [];

    const names = new Set();
    const loaded = [];
    for (const item of saved) {
      if (typeof item?.name !== 'string') continue;
      const name = cleanName(item.name);
      const key = ingredientKey(name);
      if (!key || names.has(key)) continue;
      names.add(key);
      loaded.push({ name, date: parseDate(item.date) ? item.date : '', spoiled: item.spoiled === true });
    }
    return loaded;
  } catch {
    storageError.hidden = false;
    return [];
  }
}

function saveProducts() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(products));
    storageError.hidden = true;
  } catch {
    storageError.hidden = false;
  }
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function button(label, className, action) {
  const control = element('button', className, label);
  control.type = 'button';
  if (action) control.addEventListener('click', action);
  return control;
}

function showProductError(input, message) {
  productError.textContent = message;
  input.setAttribute('aria-invalid', 'true');
  input.focus();
}

function clearProductError() {
  productError.textContent = '';
  nameInput.removeAttribute('aria-invalid');
  dateInput.removeAttribute('aria-invalid');
}

productForm.addEventListener('input', clearProductError);
productForm.addEventListener('submit', event => {
  event.preventDefault();
  clearProductError();

  const name = cleanName(nameInput.value);
  const key = ingredientKey(name);
  if (!name) return showProductError(nameInput, 'Введи название продукта');
  if (products.some(product => ingredientKey(product.name) === key)) {
    return showProductError(nameInput, 'Этот продукт уже добавлен');
  }
  if (dateInput.validity.badInput || (dateInput.value && !parseDate(dateInput.value))) {
    return showProductError(dateInput, 'Укажи корректную дату');
  }

  products.push({ name, date: dateInput.value, spoiled: false });
  saveProducts();
  productForm.reset();
  render();
  nameInput.focus();
});

exampleButton.addEventListener('click', () => {
  const today = new Date();
  const year = String(today.getFullYear()).padStart(4, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  const existing = new Set(products.map(product => ingredientKey(product.name)));
  const example = [
    { name: 'Помидор', date: `${year}-${month}-${day}`, spoiled: false },
    { name: 'Яйца', date: '', spoiled: false }
  ];
  const additions = example.filter(product => !existing.has(ingredientKey(product.name)));
  if (additions.length === 0) return;

  products.push(...additions);
  clearProductError();
  saveProducts();
  render();
});

function showDateEditor(row, product, editButton, index) {
  const current = row.querySelector('.date-editor');
  if (current) {
    current.querySelector('input').focus();
    return;
  }

  const editor = element('form', 'date-editor');
  editor.id = `date-editor-${index}`;
  editor.noValidate = true;
  editButton.setAttribute('aria-expanded', 'true');
  editButton.setAttribute('aria-controls', editor.id);

  const field = element('div', 'field');
  const label = element('label', '', 'Новая дата');
  const input = element('input');
  input.id = `edit-date-${index}`;
  input.type = 'date';
  input.value = product.date;
  label.htmlFor = input.id;
  field.append(label, input);

  const error = element('p', 'form-error');
  error.id = `date-error-${index}`;
  error.setAttribute('role', 'alert');
  input.setAttribute('aria-describedby', error.id);
  input.addEventListener('input', () => {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  });

  function updateDate(value) {
    product.date = value;
    saveProducts();
    render();
    productList.children[index].querySelector('.product-action-date').focus();
  }

  function closeEditor() {
    editor.remove();
    editButton.setAttribute('aria-expanded', 'false');
    editButton.removeAttribute('aria-controls');
    editButton.focus();
  }

  const actions = element('div', 'editor-actions');
  const save = button('Сохранить', 'button');
  save.type = 'submit';
  actions.append(save,
    button('Очистить дату', 'product-action', () => updateDate('')),
    button('Отмена', 'product-action', closeEditor));
  editor.append(field, actions, error);

  editor.addEventListener('submit', event => {
    event.preventDefault();
    if (input.validity.badInput || (input.value && !parseDate(input.value))) {
      error.textContent = 'Укажи корректную дату';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    updateDate(input.value);
  });
  editor.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeEditor();
    }
  });
  row.append(editor);
  input.focus();
}

function productRow(state, index) {
  const { product, date, soon, expired } = state;
  const row = element('li', 'product-row');
  const info = element('div', 'product-info');
  const heading = element('div', 'product-heading');
  heading.append(element('span', 'product-name', product.name));
  if (product.spoiled) heading.append(element('span', 'status status-spoiled', 'Испорчен'));
  if (soon) heading.append(element('span', 'status', 'Использовать скоро'));
  if (expired) heading.append(element('span', 'status status-expired', 'Дата прошла'));
  info.append(heading);

  if (date) {
    const time = element('time', 'product-date', `К ${dateFormat.format(date)}`);
    time.dateTime = product.date;
    info.append(time);
  } else {
    info.append(element('span', 'product-date', 'Без даты'));
  }

  const actions = element('div', 'product-actions');
  const edit = button('Изменить дату', 'product-action product-action-date', () => {
    showDateEditor(row, product, edit, index);
  });
  edit.setAttribute('aria-expanded', 'false');
  const spoil = button(product.spoiled ? 'Снять отметку' : 'Отметить как испорченный',
    'product-action product-action-spoil', () => {
      product.spoiled = !product.spoiled;
      saveProducts();
      render();
      productList.children[index].querySelector('.product-action-spoil').focus();
    });
  const remove = button('Удалить', 'product-action product-action-delete', () => {
    products.splice(index, 1);
    saveProducts();
    render();
    const nextRow = productList.children[index] ?? productList.lastElementChild;
    (nextRow?.querySelector('.product-action-delete') ?? nameInput).focus();
  });
  actions.append(edit, spoil, remove);
  row.append(info, actions);
  return row;
}

function matchRecipes(states) {
  const ready = [];
  const shopping = [];
  for (const recipe of recipes) {
    const ingredients = recipe.ingredients.map(name => states.get(name));
    if (ingredients.some(state => state?.product.spoiled || state?.expired)) continue;

    const missing = recipe.ingredients.filter((name, index) => !ingredients[index]);
    const soon = ingredients.filter(state => state?.soon).length;
    const match = { recipe, missing, soon };
    if (missing.length === 0) ready.push(match);
    else if (missing.length < ingredients.length && missing.length <= 2) shopping.push(match);
  }

  function compare(a, b) {
    return b.soon - a.soon || a.missing.length - b.missing.length ||
      collator.compare(a.recipe.title, b.recipe.title);
  }

  return { ready: ready.sort(compare), shopping: shopping.sort(compare) };
}

function recipeCard({ recipe, missing }, openTitles) {
  const card = element('article', 'recipe-card');
  card.dataset.recipe = recipe.title;
  const time = element('span', 'recipe-time');
  const clock = element('span', 'icon-clock');
  clock.setAttribute('aria-hidden', 'true');
  time.append(clock, `≈ ${recipe.minutes} мин`);
  card.append(element('h4', '', recipe.title), time,
    element('p', 'ingredients', `Ингредиенты: ${recipe.ingredients.join(', ')}`));
  if (missing.length) card.append(element('p', 'missing', `Не хватает: ${missing.join(', ')}`));

  const method = element('details', 'recipe-method');
  method.open = openTitles.has(recipe.title);
  const summary = element('summary', '', method.open ? 'Скрыть шаги' : 'Как приготовить');
  method.addEventListener('toggle', () => {
    summary.textContent = method.open ? 'Скрыть шаги' : 'Как приготовить';
  });
  const steps = element('ol');
  steps.append(...recipe.steps.map(step => element('li', '', step)));
  method.append(summary, steps);
  card.append(method);
  return card;
}

function render() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  renderedDay = localDay(today);
  const endOfSoon = localDay(tomorrow);

  const states = products.map(product => {
    const date = parseDate(product.date);
    const day = date && Number(product.date.replaceAll('-', ''));
    return { product, date, soon: day !== null && day >= renderedDay && day <= endOfSoon,
      expired: day !== null && day < renderedDay };
  });
  productList.replaceChildren(...states.map(productRow));
  productList.hidden = products.length === 0;
  productEmpty.hidden = products.length !== 0;
  productCount.hidden = products.length === 0;
  productCount.textContent = `${products.length} ${productForms[pluralRules.select(products.length)]}`;

  const indexedStates = new Map(states.map(state => [ingredientKey(state.product.name), state]));
  const { ready, shopping } = matchRecipes(indexedStates);
  const openTitles = new Set(Array.from(document.querySelectorAll('.recipe-method[open]'),
    method => method.closest('.recipe-card').dataset.recipe));
  readyRecipes.replaceChildren(...ready.map(match => recipeCard(match, openTitles)));
  shoppingRecipes.replaceChildren(...shopping.map(match => recipeCard(match, openTitles)));
  readyCount.textContent = ready.length;
  shoppingCount.textContent = shopping.length;
  recipesEmpty.hidden = ready.length + shopping.length > 0;
  recipesEmptyTitle.textContent = products.length === 0
    ? 'Добавь продукты, которые есть дома'
    : 'Пока нет подходящих рецептов';
  recipesEmptyNote.hidden = products.length === 0;
}

function watchLocalDay() {
  clearTimeout(midnightTimer);
  const now = new Date();
  if (renderedDay !== localDay(now)) render();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  midnightTimer = setTimeout(watchLocalDay, midnight - now + 50);
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) watchLocalDay();
});

render();
watchLocalDay();
