import logoUrl from "../assets/streamz-logo.svg";
import DOMPurify from "dompurify";
import { navigation, services } from "../data/content";
import { categories } from "../data/catalog";
import { stores, mapsUrl, mapsEmbedUrl } from "../data/stores";

const PLACEHOLDER_IMAGE = "/favicon.svg";

// Lien d'appel : uniquement le "+" et les chiffres (ex. tel:+27648287991).
const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// Les textes du catalogue sont soit une chaine, soit un objet { fr, en }.
const localize = (value, language) =>
  value && typeof value === "object" ? value[language] : value;

const productImage = (src, alt, className = "") =>
  `<img class="${className}${src ? "" : " is-placeholder"}" src="${src || PLACEHOLDER_IMAGE}" alt="${alt}" loading="lazy" />`;

const sectionTitle = (title) => `<h2 class="section-title">${title}</h2>`;

const normalize = (text) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const headerMarkup = (content, route) => `
  <header class="site-header">
    <a class="brand" href="#home" aria-label="STREAMZ"><img src="${logoUrl}" alt="STREAMZ – Water for life and living." width="220" height="42" /></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="main-navigation" aria-label="Navigation">${navigation
      .map(
        ({ key, href }) =>
          `<a href="${href}"${key === "contact" ? ' data-dialog="contact-dialog"' : ""}${key === "products" && route.page === "category" ? ' aria-current="page"' : ""}>${content.navigation[key]}</a>`,
      )
      .join("")}</nav>
    <button class="language-switch" type="button">${content.languageName}</button>
  </header>`;

const heroMarkup = (content) => `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title">${content.hero.title}</h1>
      <p class="hero-text">${content.hero.description}</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#products">${content.hero.cta}</a>
        <a class="button button-outline" href="#stores">${content.hero.secondary}</a>
      </div>
    </div>
    <div class="hero-photo"><img src="/images/photo-hero-bottle.jpg" alt="${content.hero.alt}" width="1193" height="1689" /></div>
  </section>
  <section class="stats" aria-label="STREAMZ">${content.stats
    .map(
      ([value, label]) =>
        `<div><strong>${value}</strong><span>${label}</span></div>`,
    )
    .join("")}</section>`;

// Bandeau #ChooseToRefill de l'accueil, comme la section #RefillRevolution d'Oasis.
const refillBannerMarkup = (content) => `
  <section class="refill-banner" aria-labelledby="refill-title">
    <div class="refill-photo"><img src="/images/photo-woman-drinking.jpg" alt="${content.refillBanner.alt}" width="672" height="860" loading="lazy" /></div>
    <div class="refill-copy">
      <p class="eyebrow">${content.refillBanner.eyebrow}</p>
      <h2 id="refill-title">${content.refillBanner.title.replace("#ChooseToRefill", "<span>#ChooseToRefill</span>")}</h2>
      ${content.refillBanner.paragraphs.map((text) => `<p>${text}</p>`).join("")}
      <div class="hero-actions">
        <a class="button button-light" href="#/products/refill">${content.refillBanner.cta}</a>
        <a class="button button-outline-light" href="#stores">${content.refillBanner.secondary}</a>
      </div>
    </div>
  </section>`;

const categoriesMarkup = (content, language) => `
  <section class="categories section-pad" id="products">
    <div class="section-heading">${sectionTitle(content.productSection.title)}<p>${content.productSection.description}</p></div>
    <div class="category-grid">${categories
      .map(
        ({ slug, image, title, tagline }) => `
        <a class="category-card" href="#/products/${slug}">
          <div class="category-image">${productImage(image, localize(title, language))}</div>
          <h3>${localize(title, language)}</h3>
          <p>${localize(tagline, language)}</p>
          <span class="category-link">${content.productSection.explore} <span aria-hidden="true">→</span></span>
        </a>`,
      )
      .join("")}</div>
  </section>`;

const productPageMarkup = (content, language, categorySlug, productSlug) => {
  const category = categories.find(({ slug }) => slug === categorySlug);
  const product =
    category?.products.find(({ slug }) => slug === productSlug) ??
    category?.products[0];
  if (!category || !product) {
    return `<section class="section-pad not-found"><p>${content.productPage.notFound}</p><a class="button button-primary" href="#products">${content.productPage.back}</a></section>`;
  }
  const categoryTitle = localize(category.title, language);
  const details = content.productPage.details[category.detailsType];
  const name = localize(product.name, language);
  return `
  <section class="product-page section-pad">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#products">${content.navigation.products}</a><span aria-hidden="true">/</span><a href="#/products/${category.slug}">${categoryTitle}</a></nav>
    <article class="product-sheet">
      <div class="product-sheet-image">${productImage(product.image, name, (category.blendPhotos || product.blendPhoto) && product.image ? "is-blended" : "")}</div>
      <div class="product-sheet-info">
        <p class="eyebrow">${categoryTitle}</p>
        <h1 class="section-title">${name}</h1>
        <p class="product-sheet-text">${localize(product.text, language)}</p>
        ${
          category.products.length > 1
            ? `<div class="variant-picker">
          <p class="variant-label">${content.productPage.variants}</p>
          <div class="variant-list">${category.products
            .map(
              (item) => `
            <a class="variant" href="#/products/${category.slug}/${item.slug}"${item === product ? ' aria-current="page"' : ""}>
              <span class="variant-image">${productImage(item.image, "", (category.blendPhotos || item.blendPhoto) && item.image ? "is-blended" : "")}</span>
              <span class="variant-name">${localize(item.name, language)}</span>
            </a>`,
            )
            .join("")}</div>
        </div>`
            : ""
        }
        ${product.composition.length ? `<button class="button button-primary" type="button" data-dialog="composition-dialog">${details.button}</button>` : ""}
      </div>
    </article>
    <dialog class="composition-dialog" id="composition-dialog" aria-labelledby="composition-title">
      <div class="composition-header">
        <div>
          <p class="eyebrow">${details.title}</p>
          <h2 id="composition-title">${name}</h2>
        </div>
        <button class="composition-close" type="button" aria-label="${content.productPage.close}">&times;</button>
      </div>
      <dl class="composition-grid">${product.composition
        .map(([label, value]) => {
          const text =
            value === null ? content.pending : localize(value, language);
          // Les valeurs longues (texte) sont affichees plus petit que les chiffres.
          const classes = [
            value === null && "is-pending",
            text.length > 12 && "is-text",
          ]
            .filter(Boolean)
            .join(" ");
          return `<div class="composition-tile"><dd${classes ? ` class="${classes}"` : ""}>${text}</dd><dt>${localize(label, language)}</dt></div>`;
        })
        .join("")}</dl>
    </dialog>
  </section>`;
};

const aboutMarkup = (content) => `
  <section class="about" id="about">
    <div class="about-text">
      ${sectionTitle(content.about.title)}
      <p>${content.about.story}</p>
      <h2>${content.about.commitmentTitle}</h2>
      <p>${content.about.commitment}</p>
      <div class="principles">${content.principles
        .map(
          ([title, text]) =>
            `<article><h3>${title}</h3><p>${text}</p></article>`,
        )
        .join("")}</div>
    </div>
    <div class="about-photo"><img src="/images/photo-glass-pouring.jpg" alt="${content.about.photoAlt}" width="712" height="1280" loading="lazy" /></div>
  </section>`;

// Icones des etapes de purification (traits, couleur heritee).
const PROCESS_ICONS = [
  // Pre-chloration : pipette de dosage
  '<path d="M14 3l7 7M16 5l-9 9-2 5 5-2 9-9"/><path d="M5 21h0"/>',
  // Filtration sur verre : cuve de filtration
  '<path d="M8 3h8M7 6a5 3 0 0 1 10 0v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z"/><path d="M9.5 12.5h.01M12 14.5h.01M14.5 12.5h.01M10.5 17h.01M13.5 17h.01"/>',
  // Osmose inverse : membrane
  '<path d="M12 3v18"/><path d="M3 8c2 0 3-2 5-2M3 12h7M3 16c2 0 3 2 5 2"/><path d="M14 12h7m-3-3 3 3-3 3"/>',
  // Ozonation : bulles
  '<circle cx="9" cy="14" r="4"/><circle cx="16" cy="8" r="3"/><circle cx="17.5" cy="16.5" r="2"/>',
  // Bloc carbone et filtre a sediments : filtres
  '<path d="M6 3h12M7 3v4l3 3v11h4V10l3-3V3"/><path d="M10 14h4"/>',
  // Desinfection UV : soleil
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  // Stockage et controle : bouclier valide
  '<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
];

const processMarkup = (content) => `
  <section class="process section-pad" id="process">
    <div class="section-heading">${sectionTitle(content.process.title)}<p>${content.process.description}</p></div>
    <ol class="process-steps">${content.process.steps
      .map(
        ([title, text], index) => `
      <li class="process-step">
        <button class="process-card" type="button" aria-label="${title}. ${text}">
          <span class="process-inner">
            <span class="process-face process-front">
              <span class="process-number">${String(index + 1).padStart(2, "0")}</span>
              <svg class="process-icon" viewBox="0 0 24 24" aria-hidden="true">${PROCESS_ICONS[index]}</svg>
              <span class="process-title">${title}</span>
            </span>
            <span class="process-face process-back"><span class="process-title">${title}</span>${text}</span>
          </span>
        </button>
      </li>`,
      )
      .join("")}</ol>
  </section>`;

const servicesMarkup = (content) => `
  <section class="services section-pad" id="services">
    <div class="section-heading">${sectionTitle(content.serviceSection.title)}</div>
    <div class="service-grid">${services
      .map(({ key, href, soon }) => {
        const [title, text] = content.services[key];
        const badge = soon
          ? `<span class="service-badge">${content.serviceSection.soon}</span>`
          : "";
        return `<a class="service" href="${href}"><h3>${title}${badge}</h3><p>${text}</p><span class="category-link" aria-hidden="true">→</span></a>`;
      })
      .join("")}</div>
  </section>`;

const storesMarkup = (content, language) => {
  const labels = content.stores;
  return `
  <section class="stores section-pad" id="stores">
    <div class="section-heading">${sectionTitle(labels.title)}<p>${labels.description}</p></div>
    <div class="locator">
      <div class="locator-panel">
        <label class="locator-search"><span>${labels.searchLabel}</span><input type="search" placeholder="${labels.search}" autocomplete="postal-code" /></label>
        <p class="locator-count" aria-live="polite">${labels.count(stores.length)}</p>
        <ul class="store-list">${stores
          .map(
            (store, index) => `
          <li class="store-card${index === 0 ? " is-selected" : ""}" data-store-id="${store.id}" data-search="${normalize([store.name, store.address].join(" "))}">
            <button class="store-select" type="button" data-map="${mapsEmbedUrl(store)}"><h3>${store.name}</h3></button>
            <p>${store.address}, ${content.country}</p>
            <ul class="store-services">${store.services.map((service) => `<li>${labels.serviceNames[service]}</li>`).join("")}</ul>
            <dl>
              <div><dt>${labels.hours}</dt><dd${store.hours ? "" : ' class="is-pending"'}>${store.hours ? store.hours[language].join("<br />") : content.pending}</dd></div>
            </dl>
            <div class="store-actions">
              <a class="button button-primary" href="${mapsUrl(store)}" target="_blank" rel="noopener noreferrer">${labels.directions}</a>
              ${store.gallery.length ? `<button class="button button-outline" type="button" data-dialog="gallery-${store.id}">${labels.gallery}</button>` : ""}
              <a class="button button-outline" href="${telHref(store.phone)}">${labels.call} ${store.phone}</a>
            </div>
          </li>`,
          )
          .join("")}</ul>
        <p class="locator-empty" hidden>${labels.noResult}</p>
      </div>
      <div class="locator-map"><iframe title="${labels.mapTitle}" src="${mapsEmbedUrl(stores[0])}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div>
    ${stores
      .filter(({ gallery }) => gallery.length)
      .map(
        (store) => `
    <dialog class="composition-dialog gallery-dialog" id="gallery-${store.id}" aria-labelledby="gallery-title-${store.id}">
      <div class="composition-header">
        <div>
          <p class="eyebrow">${labels.gallery}</p>
          <h2 id="gallery-title-${store.id}">${store.name}</h2>
        </div>
        <button class="composition-close" type="button" aria-label="${content.productPage.close}">&times;</button>
      </div>
      <div class="gallery-grid">${store.gallery.map((src, index) => `<img src="${src}" alt="${store.name} – ${index + 1}" loading="lazy" />`).join("")}</div>
    </dialog>`,
      )
      .join("")}
  </section>`;
};

const contactMarkup = (content) => `
  <section class="contact section-pad" id="contact">
    <div>
      ${sectionTitle(content.contact.title)}
      <p>${content.contact.description}</p>
      <button class="button button-light" type="button" data-dialog="contact-dialog">${content.contact.cta}</button>
    </div>
    <dl class="contact-details">
      <div><dt>${content.contact.emailLabel}</dt><dd><a href="mailto:${content.contact.email}">${content.contact.email}</a></dd></div>
      <div><dt>${content.contact.phoneLabel}</dt><dd><a href="${telHref(content.contact.phone)}">${content.contact.phone}</a></dd></div>
      <div><dt>${content.contact.addressLabel}</dt><dd>${stores[0].address}, ${content.country}</dd></div>
    </dl>
  </section>`;

const footerMarkup = (content) => `
  <footer class="site-footer">
    <div class="footer-brand"><img src="${logoUrl}" alt="STREAMZ" width="200" height="38" loading="lazy" /><p>${content.footer.tagline}</p></div>
    <nav aria-label="Footer">${navigation.map(({ key, href }) => `<a href="${href}"${key === "contact" ? ' data-dialog="contact-dialog"' : ""}>${content.navigation[key]}</a>`).join("")}</nav>
    <div class="footer-contact">
      <a href="mailto:${content.contact.email}">${content.contact.email}</a>
      <a href="${telHref(content.contact.phone)}">${content.contact.phone}</a>
      <span>${stores[0].address}, ${content.country}</span>
    </div>
    <small>© ${new Date().getFullYear()} ${content.company.name} · ${content.footer.registration} ${content.company.registration} · ${content.footer.vat} ${content.company.vat} · ${content.footer.rights}</small>
  </footer>`;

// Formulaire de contact, dans une fenetre ouverte par le lien "Contact" du menu et
// le bouton de la section Contact. L'envoi passe par Web3Forms, qui transmet le
// message par e-mail a info@swsnrg.co.za (cle dans VITE_WEB3FORMS_ACCESS_KEY).
// Sans cle, le formulaire ouvre la messagerie du visiteur (mailto) a la place.
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "";

const contactDialogMarkup = (content) => {
  const form = content.contact.form;
  const field = (
    name,
    label,
    type = "text",
    { required = true, autocomplete = "" } = {},
  ) => `
        <label class="form-field">
          <span>${label}${required ? "" : ` <small>(${form.optional})</small>`}</span>
          <input type="${type}" name="${name}"${required ? " required" : ""}${autocomplete ? ` autocomplete="${autocomplete}"` : ""} />
        </label>`;
  return `
  <dialog class="composition-dialog contact-dialog" id="contact-dialog" aria-labelledby="contact-dialog-title">
    <div class="composition-header">
      <div>
        <h2 id="contact-dialog-title">${form.title}</h2>
        <p class="contact-dialog-subtitle">${form.subtitle}</p>
      </div>
      <button class="composition-close" type="button" aria-label="${content.productPage.close}">&times;</button>
    </div>
    <div class="contact-dialog-body">
      <form class="contact-form">
        <div class="form-row">${field("first_name", form.firstName, "text", { autocomplete: "given-name" })}${field("last_name", form.lastName, "text", { autocomplete: "family-name" })}</div>
        <div class="form-row">${field("company", form.company, "text", { required: false, autocomplete: "organization" })}${field("job_title", form.role, "text", { required: false, autocomplete: "organization-title" })}</div>
        ${field("email", form.email, "email", { autocomplete: "email" })}
        <label class="form-field">
          <span>${form.message}</span>
          <textarea name="message" rows="5" required></textarea>
        </label>
        <input class="form-honeypot" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <label class="form-consent"><input type="checkbox" name="consent" required /><span>${form.consent}</span></label>
        <button class="button button-primary" type="submit">${form.submit} <span aria-hidden="true">→</span></button>
        <p class="form-status" role="status" hidden></p>
      </form>
      <aside class="contact-dialog-aside">
        <h3>${form.detailsTitle}</h3>
        <p><a href="mailto:${content.contact.email}">${content.contact.email}</a><br /><a href="${telHref(content.contact.phone)}">${content.contact.phone}</a></p>
        <h3>${form.locationTitle}</h3>
        <p>${stores[0].address}, ${content.country}</p>
      </aside>
    </div>
  </dialog>`;
};

function setupContactForm(root, content) {
  const form = root.querySelector(".contact-form");
  const status = form.querySelector(".form-status");
  const submit = form.querySelector('button[type="submit"]');
  const labels = content.contact.form;
  const showStatus = (text, isError) => {
    status.textContent = text;
    status.classList.toggle("is-error", isError);
    status.hidden = false;
  };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    const subject = `${labels.emailSubject} – ${data.first_name} ${data.last_name}`;
    const fields = [
      [labels.firstName, data.first_name],
      [labels.lastName, data.last_name],
      [labels.company, data.company || "—"],
      [labels.role, data.job_title || "—"],
      [labels.email, data.email],
    ];
    // Sans cle Web3Forms : la messagerie du visiteur s'ouvre avec l'e-mail pre-rempli.
    if (!WEB3FORMS_ACCESS_KEY) {
      const body = `${fields.map(([label, value]) => `${label} : ${value}`).join("\r\n")}\r\n\r\n${data.message}`;
      window.location.href = `mailto:${content.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showStatus(labels.mailtoOpened, false);
      return;
    }
    submit.disabled = true;
    submit.textContent = labels.sending;
    status.hidden = true;
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: "Site STREAMZ",
          // "email" sert d'adresse de reponse : "Repondre" ecrit directement au visiteur.
          email: data.email,
          ...Object.fromEntries(fields.slice(0, 4)),
          [labels.message]: data.message,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      showStatus(labels.success, false);
    } catch (error) {
      console.error(error);
      showStatus(labels.error, true);
    } finally {
      submit.disabled = false;
      submit.innerHTML = `${labels.submit} <span aria-hidden="true">→</span>`;
    }
  });
  // A la fermeture, on efface le message de confirmation ou d'erreur.
  form.closest("dialog").addEventListener("close", () => {
    status.hidden = true;
  });
}

// Tout le site tient sur l'accueil ; seules les fiches produit ont leur propre vue.
const pageMarkup = (content, language, route) =>
  route.page === "category"
    ? productPageMarkup(content, language, route.category, route.product)
    : [
        heroMarkup(content),
        refillBannerMarkup(content),
        categoriesMarkup(content, language),
        aboutMarkup(content),
        processMarkup(content),
        servicesMarkup(content),
        storesMarkup(content, language),
        contactMarkup(content),
      ].join("");

export function renderApp(root, content, language, route) {
  root.innerHTML = DOMPurify.sanitize(
    `${headerMarkup(content, route)}<main>${pageMarkup(content, language, route)}</main>${footerMarkup(content)}${contactDialogMarkup(content)}`,
    {
      ADD_TAGS: ["iframe", "dialog"],
      ADD_ATTR: ["target", "loading", "referrerpolicy"],
    },
  );

  document.documentElement.lang = language;
  document.title = `STREAMZ Water | ${content.documentTitle}`;

  const menuToggle = root.querySelector(".menu-toggle");
  const navigationElement = root.querySelector("#main-navigation");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigationElement.classList.toggle("is-open", !isOpen);
  });
  navigationElement.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigationElement.classList.remove("is-open");
    }
  });

  root
    .querySelectorAll("img.is-placeholder")
    .forEach((image) => image.removeAttribute("loading"));
  root.querySelectorAll("main img:not(.is-placeholder)").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        image.src = PLACEHOLDER_IMAGE;
        image.classList.add("is-placeholder");
      },
      { once: true },
    );
  });

  // Fenetres (composition, contact) : un bouton ou lien data-dialog="<id>"
  // ouvre la fenetre ; la croix ou un clic sur le fond flou la ferme.
  root.querySelectorAll("[data-dialog]").forEach((trigger) => {
    const dialog = root.querySelector(`#${trigger.dataset.dialog}`);
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      dialog.showModal();
    });
  });
  setupContactForm(root, content);
  root.querySelectorAll("dialog").forEach((dialog) => {
    dialog
      .querySelector(".composition-close")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // Cartes du processus : retournees au survol (CSS) ; sur ecran tactile, au toucher.
  if (window.matchMedia("(hover: none)").matches) {
    root.querySelectorAll(".process-card").forEach((card) => {
      card.addEventListener("click", () => card.classList.toggle("is-flipped"));
    });
  }

  const locator = root.querySelector(".locator");
  if (locator) {
    const cards = [...locator.querySelectorAll(".store-card")];
    const map = locator.querySelector(".locator-map iframe");
    const count = locator.querySelector(".locator-count");
    const empty = locator.querySelector(".locator-empty");
    locator
      .querySelector(".locator-search input")
      .addEventListener("input", (event) => {
        const query = normalize(event.target.value.trim());
        const visible = cards.filter((card) => {
          card.hidden = query !== "" && !card.dataset.search.includes(query);
          return !card.hidden;
        });
        count.textContent = content.stores.count(visible.length);
        empty.hidden = visible.length > 0;
      });
    locator.addEventListener("click", (event) => {
      const button =
        event.target instanceof Element &&
        event.target.closest(".store-select");
      if (!button) return;
      cards.forEach((card) =>
        card.classList.toggle("is-selected", card.contains(button)),
      );
      map.src = button.dataset.map;
    });
  }
}
