const offers = [
  {
    id: "data-analyst",
    title: "Data Analyst — Insights & Impact",
    company: "Northstar Analytics",
    domain: "Data & IA",
    location: "Tunis",
    duration: 6,
    deadline: "2026-12-20",
    type: "PFE",
    description: "Transformez des données complexes en décisions éclairées. Vous rejoindrez une équipe produit qui construit des outils d’analyse pour accompagner la transition énergétique.",
    skills: ["SQL", "Python", "Data visualisation", "Esprit d’analyse"],
    missions: ["Explorer et fiabiliser des jeux de données.", "Construire des tableaux de bord utiles aux équipes.", "Partager vos analyses avec des interlocuteurs métier."]
  },
  {
    id: "ux-design",
    title: "UX/UI Designer — Expérience digitale",
    company: "Studio Mosaïque",
    domain: "Design & Produit",
    location: "Sousse",
    duration: 4,
    deadline: "2026-12-12",
    type: "Stage",
    description: "Imaginez des expériences numériques inclusives au sein d’un studio indépendant qui accompagne des produits à impact.",
    skills: ["Figma", "Prototypage", "Design system", "Curiosité"],
    missions: ["Mener des recherches utilisateur légères.", "Imaginer des parcours et prototypes interactifs.", "Collaborer avec les équipes produit et développement."]
  },
  {
    id: "cybersecurity",
    title: "Ingénieur·e cybersécurité",
    company: "Carthage Digital",
    domain: "Cybersécurité",
    location: "Tunis",
    duration: 6,
    deadline: "2027-01-15",
    type: "PFE",
    description: "Contribuez à renforcer la sécurité d’applications cloud et à diffuser les bons réflexes au sein d’une équipe engagée.",
    skills: ["Réseaux", "Linux", "Sécurité applicative", "Rigueur"],
    missions: ["Participer à des analyses de risques encadrées.", "Documenter des recommandations de sécurité.", "Automatiser des contrôles dans un environnement de test."]
  },
  {
    id: "marketing-digital",
    title: "Assistant·e marketing digital",
    company: "Dar Digital",
    domain: "Marketing",
    location: "Sfax",
    duration: 3,
    deadline: "2026-12-18",
    type: "Stage",
    description: "Aidez une équipe créative à raconter de belles histoires et à comprendre ce qui résonne auprès de sa communauté.",
    skills: ["Réseaux sociaux", "Rédaction", "Canva", "Créativité"],
    missions: ["Préparer un calendrier éditorial.", "Créer et suivre des contenus digitaux.", "Analyser les résultats des campagnes."]
  },
  {
    id: "frontend-dev",
    title: "Développeur·se Front-end",
    company: "Pixel & Code",
    domain: "Développement",
    location: "Monastir",
    duration: 5,
    deadline: "2027-01-08",
    type: "PFE",
    description: "Participez à la création d’interfaces web accessibles et rapides pour une plateforme qui facilite les services du quotidien.",
    skills: ["JavaScript", "HTML & CSS", "React", "Accessibilité"],
    missions: ["Développer des composants réutilisables.", "Améliorer l’accessibilité et les performances.", "Travailler en binôme avec le design et le back-end."]
  },
  {
    id: "business-analyst",
    title: "Business Analyst — Innovation",
    company: "Novation Consulting",
    domain: "Business",
    location: "Tunis",
    duration: 4,
    deadline: "2027-01-20",
    type: "Stage",
    description: "Accompagnez des équipes dans la compréhension de leurs enjeux et la conception de solutions réalistes et utiles.",
    skills: ["Analyse", "Excel", "Communication", "Synthèse"],
    missions: ["Recueillir et structurer les besoins.", "Contribuer à des ateliers de réflexion.", "Présenter des recommandations argumentées."]
  },
  {
    id: "iot-engineer",
    title: "Ingénieur·e IoT & systèmes embarqués",
    company: "BlueOlive Tech",
    domain: "Ingénierie",
    location: "Sousse",
    duration: 6,
    deadline: "2027-02-01",
    type: "PFE",
    description: "Prototypage, capteurs et énergie : donnez vie à des solutions connectées pensées pour les villes de demain.",
    skills: ["C / C++", "Électronique", "IoT", "Travail d’équipe"],
    missions: ["Tester des prototypes de capteurs.", "Intégrer les données à une plateforme de suivi.", "Documenter les essais et les résultats."]
  },
  {
    id: "hr-assistant",
    title: "Assistant·e ressources humaines",
    company: "People First",
    domain: "Ressources humaines",
    location: "Sfax",
    duration: 3,
    deadline: "2027-01-05",
    type: "Stage",
    description: "Découvrez les coulisses d’une équipe RH attentive à l’expérience des personnes et à la qualité de vie au travail.",
    skills: ["Organisation", "Communication", "Écoute", "Pack Office"],
    missions: ["Participer à la préparation des recrutements.", "Contribuer à l’accueil des nouveaux talents.", "Mettre à jour des supports et documents RH."]
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps — Automatisation",
    company: "NexaCloud",
    domain: "Développement",
    location: "Tunis",
    duration: 6,
    deadline: "2027-02-12",
    type: "PFE",
    description: "Explorez l’automatisation et le cloud auprès d’une équipe qui conçoit des services numériques fiables et évolutifs.",
    skills: ["Linux", "Docker", "Cloud", "Scripting"],
    missions: ["Améliorer des pipelines de déploiement.", "Écrire des scripts d’automatisation.", "Contribuer à la documentation des services."]
  },
  {
    id: "finance-analyst",
    title: "Analyste financier·ère junior",
    company: "Cap Finance",
    domain: "Finance",
    location: "Monastir",
    duration: 4,
    deadline: "2027-01-28",
    type: "Stage",
    description: "Aidez une équipe de conseil à rendre les données financières compréhensibles et à éclairer les décisions de ses clients.",
    skills: ["Excel", "Analyse financière", "Précision", "Présentation"],
    missions: ["Contribuer aux analyses de performance.", "Préparer des supports de synthèse.", "Participer à la veille sectorielle."]
  },
  {
    id: "industrial-process",
    title: "Amélioration des procédés industriels",
    company: "MecaNova",
    domain: "Ingénierie",
    location: "Sfax",
    duration: 5,
    deadline: "2027-02-05",
    type: "PFE",
    description: "Observez, mesurez et proposez des améliorations concrètes pour des processus de production plus fluides et responsables.",
    skills: ["Génie industriel", "Lean", "Analyse", "Communication"],
    missions: ["Cartographier un processus existant.", "Identifier des pistes d’amélioration.", "Évaluer et présenter les résultats."]
  },
  {
    id: "content-strategy",
    title: "Créateur·rice de contenu & stratégie",
    company: "Les Éclaireuses",
    domain: "Marketing",
    location: "Sousse",
    duration: 2,
    deadline: "2027-01-12",
    type: "Stage",
    description: "Aidez un média indépendant à imaginer des formats éditoriaux utiles, accessibles et proches de sa communauté.",
    skills: ["Rédaction", "Créativité", "Veille", "Réseaux sociaux"],
    missions: ["Proposer des idées de contenus et de formats.", "Participer à la rédaction et à la relecture.", "Suivre les retours de la communauté."]
  }
];

const storageKey = "stageconnect-applications";
const pages = ["accueil", "offres", "candidatures", "conseils", "contact"];
let activeOfferId = null;
let carouselIndex = 0;
let carouselTimer = null;
let pendingApplication = null;
let toastTimer = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getApplications() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return [];
    const applications = JSON.parse(saved);
    if (!Array.isArray(applications)) throw new Error("Les candidatures enregistrées sont dans un format inattendu.");
    return applications;
  } catch (error) {
    console.error("Impossible de lire les candidatures locales.", error);
    showToast("Impossible de lire les candidatures enregistrées dans ce navigateur.");
    return [];
  }
}

function saveApplications(applications) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(applications));
    return true;
  } catch (error) {
    console.error("Impossible d’enregistrer la candidature localement.", error);
    showToast("Enregistrement impossible. Vérifiez l’espace disponible dans votre navigateur.");
    return false;
  }
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4000);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    .format(new Date(`${dateString}T12:00:00`));
}

function durationLabel(months) {
  return `${months} mois`;
}

function offerCard(offer, compact = false) {
  return `<article class="offer-card${compact ? " offer-card-compact" : ""}">
    <div class="card-topline"><span class="offer-type">${escapeHTML(offer.type)}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
    <p class="card-domain">${escapeHTML(offer.domain)}</p>
    <h3>${escapeHTML(offer.title)}</h3>
    <p class="card-company">${escapeHTML(offer.company)}</p>
    <div class="card-meta"><span><span aria-hidden="true">⌖</span> ${escapeHTML(offer.location)}</span><span><span aria-hidden="true">◷</span> ${durationLabel(offer.duration)}</span></div>
    <div class="card-bottom"><span>Jusqu’au ${formatDate(offer.deadline)}</span><button type="button" class="card-link" data-offer-id="${escapeHTML(offer.id)}">Voir l’offre <span aria-hidden="true">→</span></button></div>
  </article>`;
}

function renderRecentOffers() {
  const recent = [...offers].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 3);
  $("#recent-offers").innerHTML = recent.map(offer => offerCard(offer, true)).join("");
}

function renderCarousel() {
  const featured = offers.slice(0, 4);
  const offer = featured[carouselIndex];
  $("#featured-offer").innerHTML = `<div class="featured-content">
    <div class="featured-label"><span class="featured-star">✳</span> NOTRE SÉLECTION DU MOMENT</div>
    <p class="card-domain">${escapeHTML(offer.domain)} <span class="featured-separator">·</span> ${escapeHTML(offer.type)}</p>
    <h3>${escapeHTML(offer.title)}</h3><p class="featured-company">${escapeHTML(offer.company)}</p>
    <div class="featured-meta"><span>⌖ ${escapeHTML(offer.location)}</span><span>◷ ${durationLabel(offer.duration)}</span><span>↗ Jusqu’au ${formatDate(offer.deadline)}</span></div>
    <button type="button" class="button button-dark" data-offer-id="${escapeHTML(offer.id)}">Découvrir l’offre <span aria-hidden="true">↗</span></button>
  </div><div class="featured-art" aria-hidden="true"><span class="art-orbit orbit-one"></span><span class="art-orbit orbit-two"></span><span class="art-center">✳</span><span class="art-dot dot-one"></span><span class="art-dot dot-two"></span><span class="art-dot dot-three"></span><span class="art-caption">La bonne<br>rencontre<br>au bon moment.</span></div>`;
  $("#carousel-position").textContent = `${String(carouselIndex + 1).padStart(2, "0")} / 04`;
}

function navigateTo(page) {
  if (!pages.includes(page)) page = "accueil";
  $$(".page").forEach(section => {
    const active = section.id === `page-${page}`;
    section.classList.toggle("is-active", active);
    section.hidden = !active;
  });
  $$("[data-page-link]").forEach(link => {
    if (link.dataset.pageLink === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  $("#main-nav").classList.remove("is-open");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (page === "candidatures") renderApplications();
}

function initNavigation() {
  window.addEventListener("hashchange", () => navigateTo(location.hash.slice(1)));
  navigateTo(location.hash.slice(1) || "accueil");
  $("#menu-toggle").addEventListener("click", () => {
    const open = $("#menu-toggle").getAttribute("aria-expanded") !== "true";
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
    $("#main-nav").classList.toggle("is-open", open);
  });
}

function populateFilters() {
  const domains = [...new Set(offers.map(offer => offer.domain))].sort((a, b) => a.localeCompare(b, "fr"));
  const locations = [...new Set(offers.map(offer => offer.location))].sort((a, b) => a.localeCompare(b, "fr"));
  $("#domain-filter").innerHTML += domains.map(domain => `<option value="${escapeHTML(domain)}">${escapeHTML(domain)}</option>`).join("");
  $("#location-filter").innerHTML += locations.map(location => `<option value="${escapeHTML(location)}">${escapeHTML(location)}</option>`).join("");
}

function filteredOffers() {
  const keyword = $("#search-input").value.trim().toLocaleLowerCase("fr");
  const domain = $("#domain-filter").value;
  const location = $("#location-filter").value;
  const duration = $("#duration-filter").value;
  const sortBy = $("#sort-filter").value;
  return offers.filter(offer => {
    const matchesKeyword = !keyword || [offer.title, offer.company, offer.domain, offer.location, offer.description, ...offer.skills].join(" ").toLocaleLowerCase("fr").includes(keyword);
    const matchesDomain = !domain || offer.domain === domain;
    const matchesLocation = !location || offer.location === location;
    const matchesDuration = !duration
      || (duration === "short" && offer.duration <= 3)
      || (duration === "medium" && offer.duration >= 4 && offer.duration <= 5)
      || (duration === "long" && offer.duration >= 6);
    return matchesKeyword && matchesDomain && matchesLocation && matchesDuration;
  }).sort((a, b) => sortBy === "duration" ? a.duration - b.duration || a.deadline.localeCompare(b.deadline) : a.deadline.localeCompare(b.deadline));
}

function renderOffers() {
  const filtered = filteredOffers();
  $("#results-count").textContent = String(filtered.length);
  $("#offers-grid").innerHTML = filtered.map(offer => offerCard(offer)).join("");
  $("#offers-grid").hidden = filtered.length === 0;
  $("#empty-state").hidden = filtered.length !== 0;
}

function resetOfferFilters() {
  $("#search-input").value = "";
  $("#domain-filter").value = "";
  $("#location-filter").value = "";
  $("#duration-filter").value = "";
  $("#sort-filter").value = "deadline";
  renderOffers();
}

function openOffer(offerId) {
  const offer = offers.find(item => item.id === offerId);
  if (!offer) return;
  activeOfferId = offer.id;
  pendingApplication = null;
  const alreadyApplied = getApplications().some(application => application.offerId === offer.id);
  $("#dialog-content").innerHTML = `<div class="dialog-offer">
    <p class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHTML(offer.domain)} · ${escapeHTML(offer.type)}</p>
    <h2 id="dialog-title">${escapeHTML(offer.title)}</h2>
    <p class="dialog-company">${escapeHTML(offer.company)} <span>·</span> ${escapeHTML(offer.location)} <span>·</span> ${durationLabel(offer.duration)}</p>
    <div class="dialog-deadline">Candidature avant le <strong>${formatDate(offer.deadline)}</strong></div>
    <h3>Le projet</h3><p>${escapeHTML(offer.description)}</p>
    <h3>Vos missions</h3><ul>${offer.missions.map(mission => `<li>${escapeHTML(mission)}</li>`).join("")}</ul>
    <h3>Compétences recherchées</h3><div class="skills-list">${offer.skills.map(skill => `<span>${escapeHTML(skill)}</span>`).join("")}</div>
    ${alreadyApplied
      ? `<div class="already-applied" role="status">Vous avez déjà candidaté à cette offre. Retrouvez-la dans <a href="#candidatures" class="text-link">Mes candidatures</a>.</div>`
      : `<form class="application-form" id="application-form" novalidate>
        <div class="form-divider"><span>À vous de jouer</span></div>
        <h3>Préparer ma candidature</h3>
        <p class="form-hint">Les champs marqués d’un astérisque sont obligatoires.</p>
        <div class="form-row">
          <label>Prénom *<input name="firstName" required minlength="2" autocomplete="given-name" placeholder="Votre prénom"><span class="field-error" aria-live="polite"></span></label>
          <label>Nom *<input name="lastName" required minlength="2" autocomplete="family-name" placeholder="Votre nom"><span class="field-error" aria-live="polite"></span></label>
        </div>
        <label>Adresse email *<input name="email" type="email" required autocomplete="email" placeholder="vous@exemple.tn"><span class="field-error" aria-live="polite"></span></label>
        <div class="form-row">
          <label>Filière *<input name="field" required minlength="2" placeholder="Ex. Génie informatique"><span class="field-error" aria-live="polite"></span></label>
          <label>Niveau d’études *<select name="level" required><option value="">Sélectionnez votre niveau</option><option>1ère année</option><option>2ème année</option><option>3ème année</option><option>4ème année</option><option>5ème année</option><option>Master</option><option>Autre</option></select><span class="field-error" aria-live="polite"></span></label>
        </div>
        <label>Votre motivation *<textarea name="motivation" rows="4" required minlength="50" maxlength="1200" placeholder="Pourquoi ce projet vous intéresse-t-il ? (50 caractères minimum)"></textarea><span class="field-hint">50 caractères minimum · 1 200 maximum</span><span class="field-error" aria-live="polite"></span></label>
        <label>Nom du fichier CV *<input name="cv" required placeholder="Ex. CV-Prenom-Nom.pdf"><span class="field-hint">Simulation uniquement : aucun fichier n’est téléversé.</span><span class="field-error" aria-live="polite"></span></label>
        <button class="button button-dark" type="submit">Vérifier ma candidature <span aria-hidden="true">→</span></button>
        <p class="form-feedback" id="application-feedback" role="status" aria-live="polite"></p>
      </form>`}
  </div>`;
  $("#offer-dialog").showModal();
  $("#dialog-close").focus();
  const form = $("#application-form");
  if (form) form.addEventListener("submit", reviewApplication);
}

function setFieldError(input, message) {
  const error = input.parentElement.querySelector(".field-error");
  if (error) error.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm(form, mode) {
  let valid = true;
  [...form.elements].filter(element => element.matches("input, textarea, select")).forEach(input => {
    let message = "";
    if (input.required && !input.value.trim()) message = "Ce champ est obligatoire.";
    else if (input.type === "email" && !input.validity.valid) message = "Saisissez une adresse email valide.";
    else if (input.minLength > 0 && input.value.trim().length < input.minLength) {
      message = mode === "application" && input.name === "motivation"
        ? "Votre motivation doit contenir au moins 50 caractères."
        : `Saisissez au moins ${input.minLength} caractères.`;
    } else if (input.maxLength > 0 && input.value.length > input.maxLength) message = `Ne dépassez pas ${input.maxLength} caractères.`;
    setFieldError(input, message);
    if (message) valid = false;
  });
  return valid;
}

function reviewApplication(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form, "application")) {
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) invalid.focus();
    return;
  }
  const formData = new FormData(form);
  pendingApplication = Object.fromEntries(formData.entries());
  const offer = offers.find(item => item.id === activeOfferId);
  const review = document.createElement("section");
  review.className = "application-review";
  review.setAttribute("aria-labelledby", "review-title");
  review.innerHTML = `<div class="review-heading"><span class="review-check">✓</span><div><p class="eyebrow">Dernière vérification</p><h3 id="review-title">Votre candidature est prête.</h3></div></div>
    <p>Vérifiez les informations avant de confirmer l’enregistrement local de votre candidature pour <strong>${escapeHTML(offer.title)}</strong>.</p>
    <dl>${[
      ["Prénom", pendingApplication.firstName],
      ["Nom", pendingApplication.lastName],
      ["Email", pendingApplication.email],
      ["Filière", pendingApplication.field],
      ["Niveau", pendingApplication.level],
      ["Fichier CV (nom)", pendingApplication.cv]
    ].map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}</dl>
    <div class="review-motivation"><strong>Votre motivation</strong><p>${escapeHTML(pendingApplication.motivation)}</p></div>
    <div class="review-actions"><button type="button" class="button button-outline" id="review-back">Modifier</button><button type="button" class="button button-dark" id="review-confirm">Confirmer ma candidature <span aria-hidden="true">↗</span></button></div>`;
  form.hidden = true;
  form.insertAdjacentElement("afterend", review);
  $("#review-back").addEventListener("click", () => {
    review.remove();
    form.hidden = false;
    form.querySelector("input").focus();
  });
  $("#review-confirm").addEventListener("click", confirmApplication);
}

function confirmApplication() {
  if (!pendingApplication || !activeOfferId) return;
  const applications = getApplications();
  if (applications.some(application => application.offerId === activeOfferId)) {
    showToast("Une candidature existe déjà pour cette offre.");
    $("#offer-dialog").close();
    return;
  }
  const offer = offers.find(item => item.id === activeOfferId);
  const application = {
    id: `${activeOfferId}-${Date.now()}`,
    offerId: activeOfferId,
    offerTitle: offer.title,
    company: offer.company,
    date: new Date().toISOString().slice(0, 10),
    status: "En attente",
    firstName: pendingApplication.firstName,
    lastName: pendingApplication.lastName,
    email: pendingApplication.email,
    field: pendingApplication.field,
    level: pendingApplication.level,
    motivation: pendingApplication.motivation,
    cv: pendingApplication.cv
  };
  if (!saveApplications([...applications, application])) return;
  pendingApplication = null;
  $("#offer-dialog").close();
  updateApplicationStats();
  showToast("Candidature enregistrée dans ce navigateur. Aucun envoi réel n’a été effectué.");
  if (location.hash === "#candidatures") renderApplications();
}

function updateApplicationStats() {
  const applications = getApplications();
  $("#nav-count").textContent = String(applications.length);
  $("#stat-applications").innerHTML = `${applications.length}<span></span>`;
  const counts = {
    "Toutes": applications.length,
    "En attente": applications.filter(item => item.status === "En attente").length,
    "Présélectionnées": applications.filter(item => item.status === "Présélectionnée").length,
    "Refusées": applications.filter(item => item.status === "Refusée").length
  };
  $("#application-stats").innerHTML = Object.entries(counts).map(([label, count], index) => `<article class="application-stat"><span class="stat-symbol">${["↗", "◷", "✳", "—"][index]}</span><span>${escapeHTML(label)}</span><strong>${count}</strong></article>`).join("");
}

function renderApplications() {
  const applications = getApplications();
  updateApplicationStats();
  const status = $("#status-filter").value;
  const filtered = applications.filter(application => !status || application.status === status)
    .sort((a, b) => b.date.localeCompare(a.date));
  $("#applications-subtitle").textContent = applications.length
    ? `${applications.length} candidature${applications.length > 1 ? "s" : ""} enregistrée${applications.length > 1 ? "s" : ""}`
    : "Aucune candidature pour le moment.";
  $("#applications-body").innerHTML = filtered.map(application => `<tr>
    <td data-label="Offre"><strong>${escapeHTML(application.offerTitle)}</strong></td>
    <td data-label="Entreprise">${escapeHTML(application.company)}</td>
    <td data-label="Date de candidature">${formatDate(application.date)}</td>
    <td data-label="Statut"><span class="status-badge status-${application.status === "Présélectionnée" ? "selected" : application.status === "Refusée" ? "rejected" : "pending"}"><span></span>${escapeHTML(application.status)}</span></td>
    <td data-label="Action"><button type="button" class="cancel-application" data-application-id="${escapeHTML(application.id)}" aria-label="Annuler la candidature pour ${escapeHTML(application.offerTitle)}">Annuler</button></td>
  </tr>`).join("");
  const hasApplications = filtered.length > 0;
  $(".table-wrap").classList.toggle("is-empty", !hasApplications);
  $("#applications-empty").hidden = applications.length > 0;
  if (applications.length > 0 && !hasApplications) {
    $("#applications-body").innerHTML = `<tr><td class="no-status-results" colspan="5">Aucune candidature avec ce statut.</td></tr>`;
    $(".table-wrap").classList.remove("is-empty");
  }
}

function cancelApplication(applicationId) {
  const applications = getApplications();
  const application = applications.find(item => item.id === applicationId);
  if (!application) return;
  if (!window.confirm(`Annuler votre candidature pour « ${application.offerTitle} » ?`)) return;
  if (!saveApplications(applications.filter(item => item.id !== applicationId))) return;
  updateApplicationStats();
  renderApplications();
  showToast("Candidature annulée dans ce navigateur.");
}

function wireContactForm() {
  const form = $("#contact-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = $("#contact-feedback");
    feedback.textContent = "";
    if (!validateForm(form, "contact")) {
      const invalid = form.querySelector('[aria-invalid="true"]');
      if (invalid) invalid.focus();
      return;
    }
    form.reset();
    $$(".field-error", form).forEach(error => { error.textContent = ""; });
    $$("[aria-invalid]", form).forEach(input => input.removeAttribute("aria-invalid"));
    feedback.textContent = "Merci ! Votre message a bien été préparé localement. Aucun envoi réel n’a été effectué.";
  });
}

function wireFAQ() {
  $$(".faq-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!open));
      trigger.closest(".faq-item").querySelector(".faq-answer").hidden = open;
    });
  });
}

function startCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => {
    if (document.hidden || $("#offer-dialog").open) return;
    carouselIndex = (carouselIndex + 1) % 4;
    renderCarousel();
  }, 6500);
}

function init() {
  $("#stat-offers").innerHTML = `${offers.length}<span>+</span>`;
  populateFilters();
  renderRecentOffers();
  renderCarousel();
  renderOffers();
  updateApplicationStats();
  initNavigation();
  wireContactForm();
  wireFAQ();

  ["search-input", "domain-filter", "location-filter", "duration-filter", "sort-filter"].forEach(id => {
    const control = $(`#${id}`);
    control.addEventListener(id === "search-input" ? "input" : "change", renderOffers);
  });
  $("#reset-filters").addEventListener("click", resetOfferFilters);
  $("#empty-reset").addEventListener("click", resetOfferFilters);
  $("#status-filter").addEventListener("change", renderApplications);
  $("#applications-body").addEventListener("click", event => {
    const button = event.target.closest("[data-application-id]");
    if (button) cancelApplication(button.dataset.applicationId);
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-offer-id]");
    if (button) openOffer(button.dataset.offerId);
  });
  $("#dialog-close").addEventListener("click", () => $("#offer-dialog").close());
  $("#offer-dialog").addEventListener("click", event => {
    if (event.target === $("#offer-dialog")) $("#offer-dialog").close();
  });
  $("#dialog-content").addEventListener("click", event => {
    if (event.target.closest('a[href="#candidatures"]')) $("#offer-dialog").close();
  });
  $("#carousel-prev").addEventListener("click", () => {
    carouselIndex = (carouselIndex + 3) % 4;
    renderCarousel();
  });
  $("#carousel-next").addEventListener("click", () => {
    carouselIndex = (carouselIndex + 1) % 4;
    renderCarousel();
  });
  startCarousel();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearInterval(carouselTimer);
      carouselTimer = null;
    } else {
      startCarousel();
    }
  });
}

init();
