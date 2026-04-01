const DEFAULT_LANG = "en";
const availableLangs = Object.keys(window.AAF_CONTENT);

const dom = {
  page: document.querySelector(".page-content"),
  heroKicker: document.getElementById("hero-kicker"),
  heroTitle: document.getElementById("hero-title"),
  heroBody: document.getElementById("hero-body"),
  heroPrimary: document.getElementById("hero-primary"),
  heroSecondary: document.getElementById("hero-secondary"),
  heroManifesto: document.getElementById("hero-manifesto"),
  principlesKicker: document.getElementById("principles-kicker"),
  principlesTitle: document.getElementById("principles-title"),
  principlesList: document.getElementById("principles-list"),
  structureKicker: document.getElementById("structure-kicker"),
  structureTitle: document.getElementById("structure-title"),
  structureMainLabel: document.getElementById("structure-main-label"),
  structureMainPath: document.getElementById("structure-main-path"),
  structureSideLabel: document.getElementById("structure-side-label"),
  structureSidePath: document.getElementById("structure-side-path"),
  structureNote: document.getElementById("structure-note"),
  modulesKicker: document.getElementById("modules-kicker"),
  modulesTitle: document.getElementById("modules-title"),
  moduleGrid: document.getElementById("module-grid"),
  mechanismsKicker: document.getElementById("mechanisms-kicker"),
  mechanismsTitle: document.getElementById("mechanisms-title"),
  mechanismList: document.getElementById("mechanism-list"),
  metricsKicker: document.getElementById("metrics-kicker"),
  metricsTitle: document.getElementById("metrics-title"),
  metricsCoreTitle: document.getElementById("metrics-core-title"),
  metricsCore: document.getElementById("metrics-core"),
  metricsGoalTitle: document.getElementById("metrics-goal-title"),
  metricsGoal: document.getElementById("metrics-goal"),
  validationTitle: document.getElementById("validation-title"),
  validationList: document.getElementById("validation-list"),
  docsKicker: document.getElementById("docs-kicker"),
  docsTitle: document.getElementById("docs-title"),
  docLinks: document.getElementById("doc-links"),
  footerNote: document.getElementById("footer-note")
};

function resolveLang() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const storedLang = window.localStorage.getItem("aaf-lang");
  if (availableLangs.includes(urlLang)) return urlLang;
  if (availableLangs.includes(storedLang)) return storedLang;
  return DEFAULT_LANG;
}

function setText(node, value) {
  node.textContent = value;
}

function renderRuledList(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <article class="ruled-item">
          <div class="item-label">${item.label}</div>
          <div>
            <h3 class="item-title">${item.title}</h3>
            <p class="item-body">${item.body}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderPath(container, items) {
  container.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderModules(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <article class="module-item">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderMechanisms(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <article class="mechanism-item">
          <div class="item-label">${item.label}</div>
          <div class="mechanism-copy">
            <div>
              <h3 class="item-title">${item.title}</h3>
              <p class="item-body">${item.body}</p>
            </div>
            <pre class="code-block">${item.code}</pre>
          </div>
        </article>
      `
    )
    .join("");
}

function renderPlainList(container, items) {
  container.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderManifesto(container, items) {
  container.innerHTML = items.map((item) => `<p>${item}</p>`).join("");
}

function renderDocLinks(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <article class="doc-link">
          <div class="item-label">${item.label}</div>
          <div>
            <p class="item-title"><a href="${item.href}">${item.label}</a></p>
            <p class="item-body">${item.body}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function syncLanguageButtons(lang) {
  document.querySelectorAll("[data-lang-trigger]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langTrigger === lang));
  });
}

function updateUrl(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.history.replaceState({}, "", url);
}

function render(lang) {
  const content = window.AAF_CONTENT[lang];
  document.documentElement.lang = content.htmlLang;
  document.title = content.title;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute("content", content.description);

  dom.page.classList.add("is-switching");

  window.requestAnimationFrame(() => {
    setText(dom.heroKicker, content.hero.kicker);
    setText(dom.heroTitle, content.hero.title);
    setText(dom.heroBody, content.hero.body);
    setText(dom.heroPrimary, content.hero.primary);
    setText(dom.heroSecondary, content.hero.secondary);
    renderManifesto(dom.heroManifesto, content.hero.manifesto);
    dom.heroSecondary.setAttribute("href", "#docs");

    setText(dom.principlesKicker, content.principles.kicker);
    setText(dom.principlesTitle, content.principles.title);
    renderRuledList(dom.principlesList, content.principles.items);

    setText(dom.structureKicker, content.structure.kicker);
    setText(dom.structureTitle, content.structure.title);
    setText(dom.structureMainLabel, content.structure.mainLabel);
    renderPath(dom.structureMainPath, content.structure.mainPath);
    setText(dom.structureSideLabel, content.structure.sideLabel);
    renderPath(dom.structureSidePath, content.structure.sidePath);
    setText(dom.structureNote, content.structure.note);

    setText(dom.modulesKicker, content.modules.kicker);
    setText(dom.modulesTitle, content.modules.title);
    renderModules(dom.moduleGrid, content.modules.items);

    setText(dom.mechanismsKicker, content.mechanisms.kicker);
    setText(dom.mechanismsTitle, content.mechanisms.title);
    renderMechanisms(dom.mechanismList, content.mechanisms.items);

    setText(dom.metricsKicker, content.metrics.kicker);
    setText(dom.metricsTitle, content.metrics.title);
    setText(dom.metricsCoreTitle, content.metrics.coreTitle);
    renderPlainList(dom.metricsCore, content.metrics.core);
    setText(dom.metricsGoalTitle, content.metrics.goalTitle);
    setText(dom.metricsGoal, content.metrics.goal);
    setText(dom.validationTitle, content.metrics.validationTitle);
    renderPlainList(dom.validationList, content.metrics.validation);

    setText(dom.docsKicker, content.docs.kicker);
    setText(dom.docsTitle, content.docs.title);
    renderDocLinks(dom.docLinks, content.docs.links);

    setText(dom.footerNote, content.footer);

    syncLanguageButtons(lang);
    updateUrl(lang);
    window.localStorage.setItem("aaf-lang", lang);

    window.setTimeout(() => {
      dom.page.classList.remove("is-switching");
    }, 120);
  });
}

function setupLanguageSwitch() {
  document.querySelectorAll("[data-lang-trigger]").forEach((button) => {
    button.addEventListener("click", () => {
      render(button.dataset.langTrigger);
    });
  });
}

function setupReveal() {
  const sections = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((section) => observer.observe(section));
}

setupLanguageSwitch();
setupReveal();
render(resolveLang());
