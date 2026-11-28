const russian = {
  work: "Все работы",
  language: "Язык",
  sections: "Разделы кейса",
  intro: "Концепт мобильного приложения, где видно, сколько уходит на подписки и кто кому должен за общий план.",
  role: "Продуктовый дизайнер",
  dates: "Декабрь 2025 — апрель 2026",
  shared: "Совместные подписки",
  spending: "Расходы",
  research: "Исследование",
  heroAlt: "Экраны Tullysub с бюджетом, списком подписок и аналитикой расходов",
  sharedTitle: "Кто оплачивает подписку и кто уже вернул свою долю",
  sharedIntro: "Тот, кто оплачивает общую подписку, часто отслеживает переводы в переписке. В карточке подписки видны роль каждого участника и статус его оплаты.",
  roles1Alt: "Увеличить карточку совместной подписки с ролью владельца",
  roles2Alt: "Увеличить экран выбора роли и доли участника",
  roles3Alt: "Увеличить экран приглашения с суммой доли участника",
  roles4Alt: "Увеличить карточку подписки с ролями и статусами оплаты",
  repayTitle: "Как отметить, что доля возвращена",
  repayText: "Участник отмечает, что отправил свою долю. Владелец подтверждает получение, и в карточке появляется статус оплаты.",
  repayAlt: "Увеличить сценарий отметки и подтверждения перевода",
  spendTitle: "Сколько ушло на подписки за месяц",
  spendIntro: "Когда сервисы списывают деньги в разные дни, легко упустить общую сумму. На главном экране видны расходы относительно бюджета, ближайшие списания и самые дорогие подписки.",
  budgetAlt: "Увеличить макеты главного экрана и месячного бюджета",
  trendsTitle: "Где расходы выросли со временем",
  trendsText: "В аналитике можно посмотреть динамику за 1, 6 или 12 месяцев. Подсказки выделяют пиковые платежи и подписки с похожими функциями.",
  trendsAlt: "Увеличить макеты динамики расходов и подсказок",
  researchTitle: "Что повлияло на прототип",
  researchIntro: "Я изучила отзывы, обсуждения на форумах и документацию платформ, а также попробовала семь трекеров из App Store. Выделила две задачи: следить за регулярными списаниями и понимать, кто вернул свою долю в общей подписке.",
  researchMore: "Как выводы повлияли на решения",
  researchDetail: "Во многих трекерах подписки добавлялись вручную, а совместные планы отличались только пометкой. Поэтому я спроектировала роли и подтверждение перевода, а сводку за месяц вынесла на главный экран.",
  outcomeTitle: "Что получилось",
  outcomeText: "Я провела кабинетное исследование и анализ конкурентов, спроектировала мобильные сценарии и собрала UI-систему. В прототипе можно проверить расходы, разобраться в ролях участников общей подписки и зафиксировать возврат доли. Продуктовых замеров не было."
};

const languageKey = "liss-lang";
const languagePicker = document.querySelector(".lang");
const languageButtons = [...languagePicker.querySelectorAll("[data-lang]")];
const translations = [...document.querySelectorAll("[data-copy], [data-alt], [data-label]")].map((element) => {
  const { copy, alt, label } = element.dataset;
  const attribute = alt ? "alt" : label ? "aria-label" : null;
  return { element, attribute, en: attribute ? element.getAttribute(attribute) : element.textContent, ru: russian[copy || alt || label] };
});

function applyLanguage(language) {
  document.documentElement.lang = language;
  for (const { element, attribute, en, ru } of translations) {
    const value = language === "ru" ? ru : en;
    if (attribute) element.setAttribute(attribute, value);
    else element.textContent = value;
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  for (const link of document.querySelectorAll("[data-home]")) {
    link.href = `index.html?lang=${language}${link.hash}`;
  }
}

function initialLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "ru") return requested;
  try {
    const saved = localStorage.getItem(languageKey);
    if (saved === "en" || saved === "ru") return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    applyLanguage(language);
    try { localStorage.setItem(languageKey, language); } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try { history.replaceState(null, "", url); } catch {}
  });
}

applyLanguage(initialLanguage());
languagePicker.hidden = false;
