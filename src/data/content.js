// Textes de l'interface. Le catalogue produits est dans catalog.js et les
// magasins dans stores.js, communs aux deux langues.

export const navigation = [
  { key: "products", href: "#products" },
  { key: "water", href: "#process" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "stores", href: "#stores" },
  { key: "contact", href: "#contact" },
];

export const services = [
  { key: "refill", href: "#/products/refill" },
  { key: "installation", href: "#contact" },
  { key: "customBottles", href: "#contact" },
  // Livraison pas encore lancee : affichee "Bientot disponible".
  { key: "delivery", href: "#contact", soon: true },
];

const shared = {
  contact: { email: "info@swsnrg.co.za", phone: "+27 (78) 123 1829" },
  company: {
    name: "STREAMZ",
    registration: "2023 / 642357 / 07",
    vat: "4230314678",
  },
};

export const translations = {
  fr: {
    ...shared,
    languageName: "English",
    country: "Afrique du Sud",
    documentTitle: "Votre source fiable pour une eau pure et rafraîchissante",
    navigation: {
      products: "Nos produits",
      water: "Notre eau",
      about: "À propos",
      services: "Services",
      stores: "Magasins",
      contact: "Contact",
    },
    pending: "À confirmer",
    hero: {
      title: "Votre source fiable pour une eau pure et rafraîchissante",
      description:
        "Chez STREAMZ, nous offrons aux communautés un accès à une eau propre, pure et rafraîchissante, ainsi que des produits et services de qualité supérieure.",
      cta: "Découvrir nos produits",
      secondary: "Trouver un magasin",
      alt: "Bouteille d’eau STREAMZ dans une éclaboussure d’eau",
    },
    stats: [
      ["2023", "Fondée en"],
      ["SANS 241", "Norme qualité"],
      ["Sans BPA", "Emballages"],
    ],
    refillBanner: {
      alt: "Femme buvant une bouteille d’eau STREAMZ",
      eyebrow: "STREAMZ REFILL",
      title: "Rejoignez le mouvement #ChooseToRefill",
      paragraphs: [
        "Pensée autour de la recharge, l’hydratation durable est devenue notre produit le plus vendu chez STREAMZ. Notre initiative vise à fournir une eau potable pure et sûre, tout en réduisant considérablement la pollution liée aux bouteilles en plastique. Votre soutien permet d’éviter que des millions de bouteilles en plastique ne finissent chaque année dans les décharges.",
        "Agissez durablement. Participez au changement et rejoignez le mouvement #ChooseToRefill.",
      ],
      cta: "Découvrir la recharge",
      secondary: "Trouver un magasin",
    },
    productSection: {
      title: "Nos produits",
      description:
        "Choisissez une gamme pour découvrir chaque produit et sa composition.",
      explore: "Découvrir",
      all: "Tous les produits",
    },
    productPage: {
      // Libelle de la fenetre de details selon la gamme (detailsType du catalogue).
      details: {
        composition: { title: "Composition", button: "Voir la composition" },
        specifications: {
          title: "Caractéristiques techniques",
          button: "Voir les caractéristiques",
        },
        features: {
          title: "Caractéristiques",
          button: "Voir les caractéristiques",
        },
      },
      close: "Fermer",
      variants: "Choisir un produit",
      back: "Toutes les gammes",
      notFound: "Ce produit est introuvable.",
    },
    about: {
      title: "À propos de STREAMZ",
      story:
        "Fondée en 2023, notre aventure a commencé avec une vision simple mais puissante : rendre l’eau potable de haute qualité accessible à tous. Au fil du temps, nous voulons que notre entreprise devienne un symbole de pureté et de fiabilité.",
      photoAlt: "Eau versée dans un verre",
      commitmentTitle: "Notre engagement",
      commitment:
        "Chez STREAMZ, nous comprenons l’importance de l’eau comme élément fondamental de la vie. Notre engagement repose sur trois principes essentiels :",
    },
    principles: [
      [
        "Assurance qualité",
        "Nous respectons les normes les plus élevées de purification et de traitement de l’eau. Nos infrastructures de pointe et nos contrôles qualité rigoureux vous assurent le meilleur. La qualité de notre eau est vérifiée par des laboratoires accrédités selon la norme SANS 241.",
      ],
      [
        "Satisfaction client",
        "Votre satisfaction est au cœur de nos activités. Nous écoutons vos besoins et proposons des solutions personnalisées. Notre équipe amicale et compétente est toujours prête à vous aider.",
      ],
      [
        "Impact communautaire",
        "Nous croyons en l’importance de redonner aux communautés que nous servons. Nos pratiques durables reflètent notre engagement à préserver la ressource la plus précieuse de notre planète : l’eau.",
      ],
    ],
    // Etapes du processus de purification, texte fourni par le client.
    process: {
      title: "Notre processus de purification",
      description:
        "Chaque goutte d’eau STREAMZ passe par sept étapes de traitement avant d’arriver jusqu’à vous. Passez sur une étape pour découvrir ce qui s’y passe.",
      steps: [
        [
          "Pré-chloration",
          "Un dosage précis de chlore désinfecte l’eau brute dès son arrivée.",
        ],
        [
          "Filtration sur verre",
          "Dans la cuve de filtration, l’eau entrante traverse un média filtrant en verre.",
        ],
        [
          "Osmose inverse",
          "L’unité d’osmose inverse utilise des membranes pour séparer l’eau de nombreuses substances dissoutes.",
        ],
        [
          "Ozonation",
          "Un équipement d’ozonation introduit de l’ozone dans l’eau comme étape de traitement.",
        ],
        [
          "Bloc carbone et filtre à sédiments",
          "L’eau traverse un filtre à bloc de carbone et un filtre à sédiments, pour les étapes de filtration qui suivent l’osmose inverse et l’ozonation.",
        ],
        [
          "Désinfection UV",
          "L’unité UV expose l’eau aux rayons ultraviolets pour la désinfecter.",
        ],
        [
          "Stockage & contrôle",
          "L’eau purifiée est stockée avant distribution, et sa qualité est contrôlée par des laboratoires accrédités selon la norme SANS 241.",
        ],
      ],
    },
    serviceSection: { title: "Nos services", soon: "Bientôt disponible" },
    services: {
      delivery: [
        "Livraison",
        "Nous préparons la livraison de vos produits STREAMZ. Contactez-nous pour être informé de son lancement.",
      ],
      refill: [
        "Recharge en magasin",
        "Rapportez vos bouteilles et bidons pour les remplir d’eau purifiée STREAMZ.",
      ],
      installation: [
        "Installation & maintenance",
        "Notre équipe installe et entretient vos distributeurs et systèmes de filtration.",
      ],
      customBottles: [
        "Bouteilles personnalisées",
        "Des bouteilles à votre image pour vos anniversaires, mariages et événements d’entreprise.",
      ],
    },
    stores: {
      title: "Nos magasins",
      description: "Trouvez le magasin STREAMZ le plus proche de chez vous.",
      search: "Ville, quartier ou code postal",
      searchLabel: "Rechercher un magasin",
      count: (n) => `${n} magasin${n > 1 ? "s" : ""}`,
      noResult:
        "Aucun magasin trouvé pour cette recherche. Contactez-nous, nous vous orienterons.",
      directions: "Localisation",
      gallery: "Galerie",
      call: "Appeler",
      hours: "Horaires",
      serviceNames: {
        shop: "Magasin",
        refill: "Recharge",
        installation: "Installation",
      },
      mapTitle: "Carte du magasin",
    },
    contact: {
      ...shared.contact,
      title: "Faites la différence avec STREAMZ",
      description: "Une question ou une commande ? Notre équipe vous répond.",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      addressLabel: "Adresse",
      cta: "Nous écrire",
      form: {
        title: "Contactez-nous",
        subtitle: "Écrivez à l’équipe STREAMZ, nous vous répondons rapidement.",
        firstName: "Prénom",
        lastName: "Nom",
        company: "Entreprise",
        role: "Fonction",
        email: "E-mail",
        message: "Votre message",
        optional: "facultatif",
        consent:
          "J’accepte que STREAMZ utilise ces informations pour répondre à ma demande.",
        submit: "Envoyer",
        sending: "Envoi en cours…",
        success:
          "Merci, votre message a bien été envoyé. Nous vous répondons rapidement.",
        error:
          "L’envoi n’a pas fonctionné. Réessayez, ou écrivez-nous directement par e-mail.",
        detailsTitle: "Coordonnées",
        locationTitle: "Adresse",
        emailSubject: "Nouveau message depuis le site STREAMZ",
        mailtoOpened:
          "Votre messagerie s’ouvre avec votre message prêt à partir : il ne vous reste qu’à cliquer sur Envoyer. Si rien ne s’ouvre, écrivez-nous à info@swsnrg.co.za.",
      },
    },
    footer: {
      tagline: "Quand pureté rime avec commodité.",
      registration: "N° d’enregistrement",
      vat: "N° TVA",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    ...shared,
    languageName: "Français",
    country: "South Africa",
    documentTitle: "Your Trusted Source for Pure, Refreshing Water",
    navigation: {
      products: "Our products",
      water: "Our water",
      about: "About",
      services: "Services",
      stores: "Stores",
      contact: "Contact",
    },
    pending: "To be confirmed",
    hero: {
      title: "Your Trusted Source for Pure, Refreshing Water",
      description:
        "At STREAMZ, we provide communities with access to clean, pure and refreshing water, with premium quality products and services.",
      cta: "Explore our products",
      secondary: "Find a store",
      alt: "STREAMZ water bottle in a water splash",
    },
    stats: [
      ["2023", "Established"],
      ["SANS 241", "Quality standard"],
      ["BPA free", "Packaging"],
    ],
    refillBanner: {
      alt: "Woman drinking from a STREAMZ water bottle",
      eyebrow: "STREAMZ REFILL",
      title: "Take Part in the #ChooseToRefill movement",
      paragraphs: [
        "Built around the power of refilling, STREAMZ has made sustainable hydration our top selling product. Our initiative is dedicated to providing pure, safe drinking water while significantly reducing plastic bottle pollution. Your support helps prevent millions of plastic bottles from reaching landfills annually.",
        "Make a lasting impact. Be part of the change and join the #ChooseToRefill movement.",
      ],
      cta: "Discover STREAMZ Refill",
      secondary: "Find a store",
    },
    productSection: {
      title: "Our products",
      description:
        "Choose a range to discover each product and its composition.",
      explore: "Explore",
      all: "All products",
    },
    productPage: {
      details: {
        composition: { title: "Composition", button: "View composition" },
        specifications: {
          title: "Specifications",
          button: "View specifications",
        },
        features: { title: "Features", button: "View features" },
      },
      close: "Close",
      variants: "Choose a product",
      back: "All ranges",
      notFound: "This product could not be found.",
    },
    about: {
      title: "About STREAMZ",
      story:
        "Established in 2023, our journey began with a simple yet powerful vision: to make high-quality drinking water accessible to everyone. Over the years, we want our company to stand as a symbol of purity and reliability.",
      photoAlt: "Water being poured into a glass",
      commitmentTitle: "Our Commitment",
      commitment:
        "At STREAMZ, we understand the significance of water as a fundamental element of life. Our commitment is built on three core principles:",
    },
    principles: [
      [
        "Quality Assurance",
        "We adhere to the highest standards of water purification and treatment. Our state-of-the-art facility and rigorous quality control processes guarantee that you receive nothing but the best. Our water quality is checked by accredited laboratories against SANS 241 requirements.",
      ],
      [
        "Customer Satisfaction",
        "Your satisfaction is at the heart of our operations. We listen to your needs and deliver personalised solutions. Our friendly and knowledgeable team is always ready to assist you.",
      ],
      [
        "Community Impact",
        "We believe in giving back to the communities we serve. Our sustainable practices reflect our commitment to preserving our planet’s most precious resource: water.",
      ],
    ],
    process: {
      title: "Our purification process",
      description:
        "Every drop of STREAMZ water goes through seven treatment steps before it reaches you. Hover over a step to see what happens.",
      steps: [
        [
          "Pre-chlorination",
          "A precise chlorine dose disinfects the raw water as soon as it arrives.",
        ],
        [
          "Glass media filtration",
          "In the filter vessel, incoming water passes through glass media.",
        ],
        [
          "Reverse osmosis",
          "The RO plant uses membranes to separate water from many dissolved substances.",
        ],
        [
          "Ozonation",
          "Ozonation equipment introduces ozone into the water as a treatment step.",
        ],
        [
          "Carbon block & sediment filters",
          "Water passes through a carbon block filter and a sediment filter for the filtration stages that follow RO and ozonation.",
        ],
        [
          "UV disinfection",
          "The UV unit exposes the water to ultraviolet light for disinfection.",
        ],
        [
          "Storage & testing",
          "The purified water is stored before distribution, and its quality is checked by accredited laboratories against SANS 241.",
        ],
      ],
    },
    serviceSection: { title: "Our services", soon: "Coming soon" },
    services: {
      delivery: [
        "Delivery",
        "We are preparing delivery of your STREAMZ products. Contact us to hear when it launches.",
      ],
      refill: [
        "In-store refill",
        "Bring back your bottles and containers to refill them with STREAMZ purified water.",
      ],
      installation: [
        "Installation & maintenance",
        "Our team installs and services your water dispensers and filtration systems.",
      ],
      customBottles: [
        "Personalised bottles",
        "Tailor-made bottles for birthdays, weddings and company events.",
      ],
    },
    stores: {
      title: "Our stores",
      description: "Find your nearest STREAMZ store.",
      search: "Town, suburb or postal code",
      searchLabel: "Search for a store",
      count: (n) => `${n} store${n > 1 ? "s" : ""}`,
      noResult:
        "No store found for this search. Contact us and we’ll point you in the right direction.",
      directions: "Location",
      gallery: "Gallery",
      call: "Call",
      hours: "Trading hours",
      serviceNames: {
        shop: "Shop",
        refill: "Refill",
        installation: "Installation",
      },
      mapTitle: "Store map",
    },
    contact: {
      ...shared.contact,
      title: "Discover the difference with STREAMZ",
      description: "A question or an order? Our team will get back to you.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      addressLabel: "Address",
      cta: "Email us",
      form: {
        title: "Contact us",
        subtitle: "Get in touch with STREAMZ, we’ll get back to you quickly.",
        firstName: "First name",
        lastName: "Last name",
        company: "Company",
        role: "Role",
        email: "Email",
        message: "Your message",
        optional: "optional",
        consent:
          "I agree that STREAMZ may use this information to respond to my enquiry.",
        submit: "Submit",
        sending: "Sending…",
        success:
          "Thank you, your message has been sent. We’ll get back to you soon.",
        error:
          "Your message could not be sent. Please try again, or email us directly.",
        detailsTitle: "Contact details",
        locationTitle: "Location",
        emailSubject: "New message from the STREAMZ website",
        mailtoOpened:
          "Your email app is opening with your message ready to go: just click Send. If nothing opens, email us at info@swsnrg.co.za.",
      },
    },
    footer: {
      tagline: "Where Purity Meets Convenience.",
      registration: "Reg no.",
      vat: "VAT no.",
      rights: "All rights reserved.",
    },
  },
};
