// Année dynamique dans le pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Affiche le bouton de retour en haut après un léger défilement
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });
}

// Ferme le menu mobile après le choix d'une rubrique
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#mainNav");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

const whatsappNumber = "221784118117";

function createWhatsAppUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Le client vérifie puis envoie lui-même le message depuis WhatsApp.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = [
    "Bonjour JUMELLE QUINCAILLERIE,",
    `Nom : ${data.get("name")}`,
    `Téléphone : ${data.get("phone")}`,
    `Sujet : ${data.get("subject")}`,
    `Message : ${data.get("message")}`
  ].join("\n");

  const feedback = document.getElementById("formFeedback");
  window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  feedback.textContent = "WhatsApp s’ouvre avec votre message. Vérifiez-le puis appuyez sur Envoyer.";
});


// Filtres de la vitrine produits
document.querySelectorAll(".product-filter").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll(".product-filter").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderCatalogue(selected);
  });
});

const catalogue = [
  { category: "lamp", title: "Plafonnier LED moderne", type: "Éclairage intérieur", image: "lamp-01.jpg", description: "Modèles carrés et ronds, finition blanche, noire ou bois." },
  { category: "lamp", title: "Suspension anneaux LED", type: "Éclairage suspendu", image: "lamp-02.jpg", description: "Composition graphique idéale pour salon et séjour." },
  { category: "lamp", title: "lustre contemporain en cristal", type: "Lustre", image: "lamp-03.jpg", description: "Anneaux lumineux en cristal pour une décoration élégante." },
  { category: "lamp", title: "Suspension industrielle", type: "Suspension", image: "lamp-04.jpg", description: "Réflecteurs noirs et intérieur doré pour style industriel." },
  { category: "lamp", title: "lustre moderne bulles", type: "lustre", image: "lamp-05.jpg", description: "Structure métallique dorée avec globes en verre." },
  { category: "lamp", title: "Plafonnier en cristal", type: "Plafonnier", image: "lamp-06.jpg", description: "Diffuseur en cristal brillant pour éclairage décoratif." },
  { category: "lamp", title: "Rail de spots LED", type: "Spot & rail", image: "lamp-07.jpg", description: "Rail orientable noir pour éclairage ciblé des intérieurs." },
  { category: "fer", title: "Tubes métalliques", type: "Fer", image: "fer-01.jpg", description: "Barres et tubes pour serrurerie, construction et structure." },
  { category: "fer", title: "Tôles & plaques métalliques", type: "Métallerie", image: "fer-02.jpg", description: "Plaques pour fabrication, habillage et travaux métalliques." },
  { category: "fer", title: "Tôles ondulées", type: "Toiture", image: "fer-03.jpg", description: "Profilés métalliques pour couverture et bardage." },
  { category: "fer", title: "Pipes, profilés & barres", type: "Acier", image: "fer-04.jpg", description: "Produits métalliques variés pour gros œuvre et fabrication." },
  { category: "carreaux", title: "Collection de carreaux marbre", type: "Revêtement", image: "carreaux-01.jpg", description: "Grands formats aux motifs marbrés pour sols et murs." },
  { category: "carreaux", title: "Carrelage décoratif", type: "Faïence", image: "carreaux-02.jpg", description: "Décors muraux assortis pour cuisines, salles de bain et halls." },
  { category: "carreaux", title: "Échantillons de marbre", type: "Pierre naturelle", image: "carreaux-03.jpg", description: "Sélection de tons blanc, noir, beige et veiné." },
  { category: "ciment", title: "Blocs & briques creuses", type: "Maçonnerie", image: "carreaux-04.jpg", description: "Briques pour murs, cloisons et ouvrages courants." },
  { category: "ciment", title: "Senlac Glycéro Brillant", type: "Peinture", image: "ciment-01.jpg", description: "Peinture glycéro brillant pour travaux intérieurs et extérieurs." },
  { category: "ciment", title: "National Protective Coatings", type: "Peinture", image: "ciment-02.jpg", description: "Émail synthétique brillant pour supports intérieurs et extérieurs." },
  { category: "ciment", title: "Maestria Senac Enduit", type: "Peinture & enduit", image: "ciment-03.jpg", description: "Enduit de finition Maestria Senac pour préparation des surfaces." },
  { category: "ciment", title: "Ciment en sac", type: "Gros œuvre", image: "ciment-04.jpg", description: "Pour vos travaux de maçonnerie, de montage et de béton." },
  { category: "plomberie", title: "Outillage & robinetterie", type: "Plomberie", image: "plomberie-01.jpg", description: "Clés, raccords et pièces pour entretien et installation." },
  { category: "plomberie", title: "Tubes, raccords & sanitaire", type: "Installation", image: "plomberie-02.jpg", description: "Raccordements et accessoires pour réseaux d'eau." },
  { category: "plomberie", title: "Sanitaires & robinetterie", type: "Sanitaire", image: "plomberie-03.jpg", description: "Lavabos, toilettes, douches et robinets pour salle de bain." },
  { category: "electricite", title: "Tableau électrique", type: "Électricité", image: "electricite-01.jpg", description: "Disjoncteurs, borniers, câbles et équipements de distribution." },
  { category: "electricite", title: "Gaines & câblage", type: "Installation électrique", image: "electricite-02.jpg", description: "Gaines, fils, prises et accessoires pour réseau électrique." }
];

const revealObserver = "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

function observeRevealTargets(root = document) {
  if (!revealObserver) return;
  root.querySelectorAll(".category-card, .feature-image-wrap, .about-panel, .contact-form, .product-card")
    .forEach((element) => {
      element.classList.add("reveal-on-scroll");
      revealObserver.observe(element);
    });
}

observeRevealTargets();

function renderCatalogue(selected = "all") {
  const grid = document.getElementById("catalogueGrid");
  if (!grid) return;
  const categoryLabels = {
    lamp: "LAMPE",
    fer: "FER",
    carreaux: "CARREAUX",
    ciment: "CHANTIER",
    plomberie: "PLOMBERIE",
    electricite: "ÉLECTRICITÉ"
  };
  const visible = catalogue.filter((product) => selected === "all" || product.category === selected);
  const status = document.getElementById("catalogueStatus");
  if (status) {
    const categoryName = selected === "all" ? "toutes les catégories" : categoryLabels[selected].toLowerCase();
    status.textContent = `${visible.length} produit${visible.length > 1 ? "s" : ""} affiché${visible.length > 1 ? "s" : ""} pour ${categoryName}.`;
  }
  grid.innerHTML = visible.map((product) => `
    <div class="col-sm-6 col-lg-4 product-item">
      <article class="product-card">
        <div class="product-image">
          <img src="assets/catalogues/${product.image}" alt="${product.title}" loading="lazy" decoding="async">
          <span class="product-tag">${product.type}</span>
        </div>
        <div class="product-info">
          <span class="product-category">${categoryLabels[product.category]}</span>
          <h3>${product.title}</h3>
          <p>${product.description}</p>
          <a href="${createWhatsAppUrl(`Bonjour, je souhaite connaître le prix et la disponibilité de : ${product.title}.`)}" target="_blank" rel="noopener noreferrer">Demander le prix <i class="bi bi-whatsapp"></i></a>
        </div>
      </article>
    </div>
  `).join("");

  observeRevealTargets(grid);
}

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;
    const button = document.querySelector(`.product-filter[data-filter="${category}"]`);
    if (button) button.click();
  });
});

renderCatalogue();
