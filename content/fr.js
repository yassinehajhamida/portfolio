/*
  Version française. Elle remplace les textes anglais de content.js, champ par champ.
  Un champ absent ici reste en anglais.
  captions / links / proofs : dans le même ordre que dans content.js.
*/
window.PORTFOLIO_I18N = window.PORTFOLIO_I18N || {};
window.PORTFOLIO_I18N.fr = {
  person: {
    role: "Élève ingénieur, Instrumentation et Maintenance Industrielle",
    school: "INSAT, Tunis",
    status: "Je cherche un stage d'été de 2 mois, 2027",
    intro: "Je construis des projets qui mêlent matériel et logiciel : un moniteur de CO2 avec son propre outil d'étalonnage et d'incertitude, une application de conduite reliée à l'OBD-II, et les enseignes néon et le site de ma petite entreprise, Dhawily.",
    languages: "Arabe (langue maternelle) · Français (B1–B2) · Anglais (B1–B2) · Espagnol (A2)"
  },

  ui: {
    nav: {
      work: "Travaux",
      journey: "Parcours",
      skills: "Compétences",
      contact: "Contact",
      cv: "Télécharger le CV"
    },
    heroCv: "Télécharger le CV",
    heroContact: "Me contacter",
    foldersEyebrow: "Mes travaux",
    foldersTitle: "Parcourez mes travaux",
    foldersLead: "Tout ce que j'ai construit, étudié et obtenu, classé par thème. Cliquez sur une carte pour voir les détails, les photos, les vidéos et les attestations.",
    item: "élément",
    items: "éléments",
    open: "Ouvrir",
    allFolders: "Tous les travaux",
    sideTitle: "En dehors de l'ingénierie",
    viewProject: "Voir",
    myPart: "Mon rôle",
    media: "Photos et vidéos",
    proof: "Justificatifs",
    openPdf: "Ouvrir le PDF",
    previous: "Précédent",
    next: "Suivant",
    footer: "Conçu et développé par Yassine."
  },

  home: {
    stats: [
      { n: "72e", l: "Baccalauréat, rang national" },
      { n: "Top 4", l: "Hackathon JE INSAT, 50+ équipes" },
      { n: "1er", l: "GenAIxRobotics Challenge (équipe)" }
    ],
    floatCards: [
      { t: "Embarqué et instrumentation", s: "Arduino · capteurs · étalonnage" },
      { t: "Dhawily", s: "CNC · néon · web" }
    ],
    marquee: [
      "Instrumentation",
      "Systèmes embarqués",
      "Étalonnage et métrologie",
      "IoT",
      "Robotique",
      "Applications mobiles",
      "CNC et fabrication numérique",
      "UI/UX et médias"
    ],
    about: {
      eyebrow: "À propos",
      title: "Le matériel, le logiciel, et le produit autour.",
      lead: "Je suis en quatrième année à l'INSAT, en cycle ingénieur Instrumentation et Maintenance Industrielle. Je construis des choses depuis l'enfance : un bras robotique à 13 ans, des compétitions de robotique, des applications mobiles, et aujourd'hui Dhawily, la petite entreprise d'enseignes néon que je gère avec un ami. J'aime les projets où un capteur, du code et un vrai utilisateur se rencontrent.",
      pillars: [
        {
          h: "Ce que je construis",
          p: "Des appareils embarqués et des outils de mesure, des applications mobiles et des tableaux de bord, et la production CNC de vrais produits."
        },
        {
          h: "Ma façon de travailler",
          p: "Du câblage à l'interface, jusqu'à la vidéo qui présente le projet. En équipe, je précise toujours ce que j'ai fait moi-même."
        },
        {
          h: "Ce que je cherche",
          p: "Un stage de 2 mois à l'été 2027, en instrumentation, systèmes embarqués, automatisme, robotique ou Industrie 4.0."
        }
      ]
    },
    journey: {
      eyebrow: "Parcours",
      title: "D'un bras robotique à 13 ans à l'école d'ingénieurs",
      lead: "Les grandes étapes, dans l'ordre.",
      steps: [
        {
          tag: "2015 – 2018",
          h: "FabLab Jeunes Science",
          p: "Formations en électronique et en Arduino au FabLab Jeunes Science, dès 11 ans.",
          word: "FabLab",
          img: "media/certificates/jeunes-science-fablab-2.jpg",
          link: "#/studies/fablab"
        },
        {
          tag: "Juillet 2017",
          h: "Échange scientifique en Allemagne",
          p: "À 13 ans, une semaine à Weißwasser, en Allemagne, avec le deuxième échange scientifique germano-tunisien de jeunes (LJBW Dresde).",
          word: "Allemagne",
          img: "media/journey/509360412-3248875098608550-1656829877223269357-n.jpg",
          link: "#/awards/ljbw"
        },
        {
          tag: "2018",
          h: "Mon bras robotique à la télévision nationale",
          p: "Après une formation « Robot ARM » au FabLab, j'ai construit un bras robotique Arduino à 13 ans et je l'ai présenté à la télévision nationale. La même année : TUNIROBOTS avec l'équipe Black Bot.",
          word: "TV",
          img: "media/robotic-arm/tv-wide.jpg",
          link: "#/awards/tv"
        },
        {
          tag: "2023",
          h: "Baccalauréat et INSAT",
          p: "Baccalauréat Technique, mention Très Bien (17,93/20, 72e au niveau national), puis le cycle préparatoire de l'INSAT.",
          word: "Bac",
          icon: "cap",
          link: "#/studies/bac",
          img: "media/journey/957928182-1164986603071082-2289435250109915309-n.jpg"
        },
        {
          tag: "2023 – 2024",
          h: "Première application",
          p: "Winou, une plateforme de services développée avec Aziz Bounhas sous FlutterFlow et Flutter.",
          word: "Winou",
          img: "media/winou/logo.jpg",
          link: "#/projects/winou"
        },
        {
          tag: "2024",
          h: "Dhawily",
          p: "Lancement d'une petite entreprise d'enseignes néon sur mesure : production CNC, design et médias, puis le site web.",
          word: "Dhawily",
          img: "media/dhawily/neon-logo-held.jpg",
          link: "#/experience/dhawily"
        },
        {
          tag: "2025 – 2026",
          h: "Cycle ingénieur IMI",
          p: "Haniny au Hackathon JE INSAT (top 4 sur 50+), le Smart Air Quality Monitor et le tableau de bord du risque d'inondation.",
          word: "INSAT",
          img: "media/haniny/stage.jpg",
          link: "#/studies/insat"
        },
        {
          tag: "2026",
          h: "Premier stage",
          p: "SIMOP Tunisie : modélisation 3D des outils de désherbage d'un robot agricole sous Fusion 360.",
          word: "SIMOP",
          icon: "briefcase",
          link: "#/experience/simop"
        },
        {
          tag: "2027",
          h: "Prochaine étape : un stage d'été",
          p: "Je cherche un stage d'été de 2 mois entre IMI 4 et IMI 5.",
          word: "Maintenant",
          now: true,
          img: "media/profile/portrait.jpg",
          link: "#/contact"
        }
      ]
    },
    skills: {
      eyebrow: "Boîte à outils",
      title: "Les outils que j'utilise",
      lead: "Classés selon ce que j'en ai réellement fait.",
      groups: [
        {
          h: "Embarqué et instrumentation",
          icon: "chip",
          chips: [
            "Arduino (Nano, Uno)",
            "Sensirion SCD40",
            "OLED, I2C",
            "OBD-II",
            "Modules GPS",
            "Soudure, plaques d'essai",
            "Étalonnage, incertitude (GUM)"
          ]
        },
        {
          h: "Programmation",
          icon: "code",
          chips: ["C (Arduino)", "Dart / Flutter", "JavaScript", "React", "Next.js", "HTML / CSS"]
        },
        {
          h: "CAO et fabrication",
          icon: "tool",
          chips: ["Fusion 360", "Découpe et gravure CNC", "LED Neon Flex", "Illustrator pour fichiers CNC"]
        },
        {
          h: "Applications et tableaux de bord",
          icon: "phone",
          chips: ["Flutter", "FlutterFlow", "Tableaux de bord React", "Sites Next.js"]
        },
        {
          h: "Design et médias",
          icon: "pen",
          chips: ["UI/UX", "Photoshop", "Illustrator", "After Effects", "Premiere Pro"]
        },
        {
          h: "Langues",
          icon: "globe",
          chips: ["Arabe (maternelle)", "Français B1–B2", "Anglais B1–B2", "Espagnol A2"]
        }
      ]
    },
    numbers: {
      eyebrow: "En chiffres",
      title: "Quelques chiffres",
      items: [
        { big: "17,93", small: "/20", l: "Moyenne au baccalauréat", s: "72e au niveau national" },
        { big: "Top 4", l: "Hackathon JE INSAT", s: "Sur 50+ équipes, avec Haniny" },
        { big: "1er", l: "GenAIxRobotics Challenge", s: "IEEE NRW, prix de 1 000 DT (équipe)" }
      ]
    },
    contact: {
      title: "Parlons-en.",
      lead: "Je cherche un stage de 2 mois à l'été 2027, en instrumentation, systèmes embarqués, automatisme, robotique ou Industrie 4.0. Je suis aussi ouvert au travail à distance."
    }
  },

  folders: {
    projects: {
      title: "Projets",
      note: "Matériel, logiciel et applications",
      tags: ["Embarqué", "Instrumentation", "Applis", "Robotique"]
    },
    experience: {
      title: "Expérience",
      note: "Stage, entreprise, clubs",
      tags: ["Stage", "Fondateur", "Médias"]
    },
    studies: {
      title: "Études",
      note: "L'INSAT et avant",
      tags: ["Ingénieur", "Baccalauréat", "Formations"]
    },
    design: {
      title: "Design et visuels",
      note: "Identité, UI, vidéo",
      tags: ["Identité", "UI/UX", "Motion", "Photo"]
    },
    awards: {
      title: "Prix et attestations",
      note: "Compétitions et justificatifs",
      tags: ["Compétitions", "Attestations", "TV"]
    },
    sports: {
      title: "Sport",
      note: "Kickboxing, karaté",
      tags: ["Kickboxing", "Karaté", "Ceintures"]
    }
  },

  items: {
    "air-quality": {
      kind: "Instrumentation · Embarqué",
      context: "Projet personnel INSAT (PPP)",
      summary: "Un Arduino Nano avec un capteur Sensirion SCD40 et un écran OLED qui mesure le CO2, la température et l'humidité, avec un assistant d'étalonnage qui calcule l'incertitude de mesure.",
      role: "J'ai tout réalisé : matériel, firmware et tableau de bord. Oussema Joudi a aidé à rédiger le rapport et à présenter le pitch.",
      facts: [
        ["Carte", "Arduino Nano"],
        ["Capteur", "Sensirion SCD40 (CO2, température, humidité)"],
        ["Affichage", "OLED, I2C"],
        ["Logiciel", "Tableau de bord web local avec un mode étalonnage"],
        ["Méthode", "Budget d'incertitude GUM, k = 2"]
      ],
      body: [
        "Tout est parti d'un besoin personnel : je suis allergique à la poussière et je voulais surveiller l'air de ma chambre. L'appareil affiche ses mesures sur l'écran OLED et les envoie à un tableau de bord sur l'ordinateur.",
        "La partie sur laquelle j'ai passé le plus de temps est le mode étalonnage. Une session enregistre les conditions initiales et finales, construit P séries de N mesures et calcule la moyenne, la répétabilité (sr) et la reproductibilité (sR). Elle applique ensuite les corrections (dérive, résolution, certificat, température, humidité, interpolation entre deux points d'étalonnage) et construit le budget d'incertitude : composantes de type A et de type B, incertitude composée et incertitude élargie avec k = 2. Les résultats s'exportent en CSV.",
        "C'est un prototype pédagogique, pas un logiciel d'étalonnage certifié. La vidéo ci-dessous montre le mode étalonnage sur des données simulées."
      ],
      captions: [
        "L'appareil en marche : 21,0 °C, 65,3 %HR et 908 ppm de CO2 sur l'OLED",
        "Câblage : Arduino Nano, SCD40 et OLED sur le bus I2C",
        "Démonstration du mode étalonnage (données simulées, 2 min)",
        "Mesures en direct et contrôle de la session",
        "Statistiques des séries : moyenne G, sr et sR",
        "Saisie des corrections et début du budget d'incertitude",
        "Vue de session du tableau de bord",
        "Affiche du projet",
        "Remise du rapport PPP"
      ]
    },
    haniny: {
      kind: "Application mobile · Hackathon",
      date: "Novembre 2025",
      context: "Hackathon JE INSAT, équipe de 5",
      badge: "Top 4 sur 50+ équipes",
      summary: "Une application Flutter qui lit les données de la voiture via un adaptateur OBD-II, note votre conduite et vous propose des offres d'assurance adaptées à votre score.",
      role: "J'ai conçu tous les écrans de l'application et son icône, connecté l'application à l'adaptateur OBD-II, tourné et monté la vidéo promo, et présenté le projet sur la scène principale.",
      facts: [
        ["Résultat", "Top 4 sur 50+ équipes, pitch sur la scène principale"],
        ["Équipe", "5 personnes"],
        ["Technologies", "Flutter, adaptateur OBD-II"],
        ["Mon rôle", "UI/UX, connexion OBD-II, vidéo promo, pitch"]
      ],
      body: [
        "Le téléphone est posé sur le tableau de bord et l'application lit les données du véhicule via l'adaptateur OBD-II pendant la conduite. Elle transforme la conduite en score et recommande des offres d'assurance adaptées. Elle avertit aussi le conducteur pendant qu'il roule.",
        "La vidéo promo montre une alerte de somnolence par la caméra du téléphone, la détection d'accident avec un appel SOS vers un contact d'urgence, l'historique de conduite avec un score par trajet, et la tension de la batterie lue dans la voiture.",
        "Mes maquettes incluent aussi les mesures de trajet et des notifications de maintenance prédictive (pneus, vidange, plaquettes de frein, batterie). Les valeurs des maquettes sont des exemples."
      ],
      captions: [
        "Vidéo promo que j'ai tournée et montée (60 s)",
        "Trois des écrans que j'ai conçus",
        "Notre équipe sur la scène du Hackathon JE INSAT",
        "L'application dans la voiture",
        "Alerte de somnolence",
        "Historique de conduite et score",
        "Icône de l'application"
      ],
      links: ["Code du tableau de bord (GitHub)"]
    },
    "nrw-robot": {
      title: "Robot commandé à la voix",
      kind: "Robotique · IA générative",
      context: "GenAIxRobotics Challenge, National Robotics Weekend (IEEE)",
      badge: "1re place · 1 000 DT",
      summary: "Un robot qui reçoit des commandes vocales, les interprète avec une IA générative et les transforme en mouvements.",
      role: "Projet d'équipe avec mon frère Oussema et Aziz Bounhas. Je me suis occupé de la partie mécanique et du câblage, et j'ai écrit tout le code avec Oussema.",
      facts: [
        ["Résultat", "1re place, prix du défi technique de 1 000 DT"],
        ["Événement", "GenAIxRobotics Challenge, NRW (IEEE)"],
        ["Mon rôle", "Mécanique, câblage, tout le code (avec Oussema)"]
      ],
      body: [
        "Le défi : commander un vrai robot à la voix. Les commandes passent par un modèle d'IA générative qui les transforme en actions exécutées en direct. Notre équipe a gagné le défi technique."
      ],
      captions: [
        "Sur scène avec l'équipe et le chèque de 1 000 DT de la 1re place",
        "Le robot pendant le passage en direct sur le terrain du challenge",
        "Le robot sur le terrain, puis l'équipe devant l'ordinateur",
        "Annonce de la 1re place sur scène",
        "La base du robot pendant le montage",
        "Annonce du challenge"
      ],
      links: ["Code du robot (GitHub)"]
    },
    flood: {
      title: "Tableau de bord du risque d'inondation",
      kind: "Application web · Données",
      context: "Projet individuel",
      summary: "Un tableau de bord en ligne qui calcule le risque d'inondation pour chacun des 24 gouvernorats de Tunisie à partir de la météo actuelle.",
      role: "Mon propre projet, créé après les inondations de 2025 en Tunisie pour avertir les gens du risque dans leur région.",
      facts: [["Couverture", "24 gouvernorats"], ["Technologies", "React, météo en direct"], ["Statut", "En ligne"]],
      body: [
        "Il récupère la météo en direct (pluie sur 1 à 48 heures, intensité, saturation des sols) et la combine à la vulnérabilité de chaque région pour obtenir un score de risque. Il affiche aussi l'état de maintenance (GMAO) et l'historique des inondations de chaque région, de la crue de la Medjerda en 2003 aux tempêtes récentes."
      ],
      captions: [
        "Vue d'une région",
        "Formule du score et contributions",
        "Pluie et saturation",
        "Vue d'ensemble des gouvernorats"
      ],
      links: ["Ouvrir le tableau de bord"]
    },
    "dhawily-website": {
      kind: "Application web · Next.js",
      context: "Développé avec Aziz Bounhas pour Dhawily",
      summary: "Le site de mon entreprise d'enseignes néon : le client dessine son enseigne, voit le prix en direct, et le site produit le fichier CNC utilisé en production.",
      role: "J'ai co-développé le site avec Aziz Bounhas et conçu la campagne de lancement.",
      facts: [
        ["Technologies", "Next.js, génération SVG"],
        ["Langues", "Français et anglais"],
        ["Équipe", "Yassine Haj Hamida, Aziz Bounhas"]
      ],
      body: [
        "Le configurateur a 4 étapes : texte, style (couleur et police), taille, et un aperçu chez vous. L'enseigne s'allume en direct avec ses dimensions et le prix en TND. 12 couleurs de néon, appliquées à toute l'enseigne ou lettre par lettre.",
        "Le site génère aussi le fichier CNC qui sert à fabriquer l'enseigne, sans devis ni préparation manuelle. Il fonctionne sur mobile."
      ],
      captions: ["Page d'accueil", "Version mobile", "Publication de lancement que j'ai conçue"],
      links: ["Visiter dhawily.tn", "Code (GitHub d'Aziz)"]
    },
    wassalni: {
      kind: "Application mobile · GPS",
      context: "Prototype",
      summary: "Le suivi des bus de Tunis en temps réel : des modules GPS sur les véhicules et une application qui donne le meilleur trajet et les arrêts.",
      role: "J'ai conçu le logo et travaillé sur le prototype.",
      facts: [["Technologies", "FlutterFlow, Flutter, modules GPS, cartes"], ["Statut", "Prototype"]],
      body: [
        "Les modules GPS installés sur les véhicules envoient leur position. L'application combine ces positions avec les données des stations et les cartes pour proposer le meilleur trajet et les arrêts."
      ],
      captions: ["Animation du logo", "", "Icône de l'application sur un écran d'accueil"],
      links: ["Mobile app code (GitHub)"]
    },
    winou: {
      kind: "Application mobile · FlutterFlow",
      date: "Nov. 2023 – mars 2024",
      context: "Avec Aziz Bounhas",
      summary: "Une plateforme mobile pour trouver, réserver et payer des prestataires de services en Tunisie, du bricolage aux cours particuliers.",
      role: "Développée avec Aziz Bounhas. J'ai réalisé le logo, l'icône et les maquettes.",
      facts: [["Technologies", "FlutterFlow, Flutter"], ["Résultat", "N'a pas décollé"]],
      body: [
        "L'application n'a pas trouvé son marché. Elle m'a beaucoup appris : construire une application de bout en bout, vérifier un marché avant de développer, et savoir quand s'arrêter."
      ],
      captions: ["Maquette de la fiche sur le store", "Maquette d'affiche", "Logo", "Icône de l'application"]
    },
    "robotic-arm": {
      title: "Bras robotique Arduino",
      kind: "Robotique · Embarqué",
      context: "Construit à 13 ans, après une formation au FabLab",
      summary: "Un bras robotique à servomoteurs avec une interface de commande simple, mon premier vrai montage. Il a été présenté à la télévision nationale tunisienne.",
      role: "L'idée à l'époque était d'en faire un cuisinier automatique.",
      facts: [["Carte", "Arduino Uno"], ["Actionneurs", "Servomoteurs"]],
      captions: ["Présentation du bras à la télévision nationale", "Sur le plateau"],
      links: ["Voir l'émission (à partir de 40:00)"],
      proofs: ["Attestation de la formation Robot ARM, FabLab Jeunes Science, mars 2018"]
    },
    simop: {
      kind: "Stage · Département technique",
      date: "29 juin – 29 juillet 2026",
      summary: "Un stage d'un mois dans un centre de maintenance informatique certifié ISO 9001, sur une étude pour un robot agricole.",
      role: "Stagiaire au département technique.",
      facts: [
        ["Sujet", "Robot agricole, outils de désherbage"],
        ["Outil", "Autodesk Fusion 360"],
        ["Livré", "Rapport écrit et modèles 3D"]
      ],
      body: [
        "L'étude sortait du travail habituel de maintenance informatique de l'entreprise. J'ai commencé la structuration et la modélisation 3D des outils de désherbage du robot sous Fusion 360, et j'ai remis un rapport écrit avec les modèles 3D à la fin du stage."
      ],
      proofs: ["Attestation de stage"]
    },
    dhawily: {
      kind: "Fondateur · Enseignes néon LED sur mesure",
      date: "Novembre 2024 – aujourd'hui",
      context: "Petite entreprise, Tunis",
      summary: "Une petite entreprise qui fabrique des enseignes néon LED sur mesure. Je la gère avec un associé, Aziz Bounhas.",
      role: "Fondateur. Je fabrique les enseignes et je m'occupe de tout le design et des médias.",
      facts: [
        ["Production", "Découpe et gravure CNC d'acrylique, LED Neon Flex"],
        ["Outil de design", "Adobe Illustrator"],
        ["Clients", "Tunisie Telecom, Enactus ISGT, Stay Ondeen"],
        ["Merch", "Environ 100 sweats vendus"]
      ],
      body: [
        "Je fabrique les enseignes : je prépare les designs sous Illustrator, je découpe et grave l'acrylique sur la machine CNC et j'assemble le LED Neon Flex. Je fais aussi tout le design et les médias : logo, identité visuelle, publications, photos et vidéos des produits.",
        "Avec Aziz, j'ai construit dhawily.tn, où le client dessine son enseigne et où le site génère le fichier CNC. Je travaille maintenant sur un outil qui transforme un texte ou une image en tracé CNC respectant les contraintes du Neon Flex (rayon de courbure, continuité des segments, largeur du canal). Il n'est pas encore terminé."
      ],
      captions: [
        "Le logo Dhawily en néon",
        "Enseigne pour Tunisie Telecom",
        "Enseigne pour Enactus ISGT",
        "Enseigne pour Stay Ondeen",
        "Photo produit",
        "Sweat que j'ai dessiné"
      ]
    },
    interact: {
      kind: "Membre · Médias",
      date: "Juin 2020 – juillet 2021",
      context: "Bénévole",
      summary: "Club de service pour les jeunes. Je m'occupais des médias du club : publications, reels et promotion des événements.",
      role: "Membre, chargé des médias.",
      proofs: ["Attestation de membre"]
    },
    aerobotix: {
      kind: "Club de robotique · Membre",
      summary: "Le club de robotique de l'INSAT. J'ai participé à la compétition de suiveur de ligne de l'ENSIT et aidé pour les médias du club.",
      role: "Membre."
    },
    insat: {
      title: "INSAT, Instrumentation et Maintenance Industrielle",
      kind: "Diplôme d'ingénieur",
      date: "2023 – 2028 (prévu)",
      summary: "Institut National des Sciences Appliquées et de Technologie. Je suis en IMI 4, deuxième année du cycle ingénieur, en 2026–2027.",
      facts: [
        ["Cycle préparatoire", "Mathématiques, physique, informatique (2023 – 2025)"],
        ["Cycle ingénieur", "IMI, 2025 – 2028"],
        ["Projet personnel 2025–26", "Smart Air Quality Monitor"]
      ],
      links: ["Voir le projet PPP"]
    },
    bac: {
      title: "Baccalauréat Technique",
      kind: "Mention Très Bien",
      summary: "Moyenne de 17,93/20, classé 72e au niveau national.",
      facts: [["Moyenne", "17,93 / 20"], ["Rang", "72e au niveau national"]]
    },
    fablab: {
      title: "Formations au FabLab",
      kind: "Électronique et Arduino",
      summary: "Mes débuts : une formation en électronique en 2016 (plaques d'essai, schémas, soudure) et une formation Robot ARM de 3 jours en 2018 (Arduino Uno, construction d'un bras).",
      facts: [
        ["Déc. 2015", "Journées scientifiques, Club Jeunes Science Banlieue Nord"],
        ["Oct. 2016", "Initiation à l'Électronique, 17–20 oct."],
        ["Mars 2018", "Robot ARM, 19–21 mars"]
      ],
      proofs: ["Trois attestations (2015, 2016, 2018)"]
    },
    languages: {
      title: "Langues",
      summary: "Arabe (langue maternelle), français (B1–B2), anglais (B1–B2), espagnol (A2, cinq ans au lycée). Pas encore de test passé."
    },
    "dhawily-identity": {
      title: "Identité Dhawily",
      kind: "Identité visuelle · Réseaux sociaux · Merch",
      date: "2024 – aujourd'hui",
      summary: "Logo, identité visuelle, publications, photos produit et le sweat de mon entreprise d'enseignes néon.",
      role: "Tout réalisé par moi.",
      captions: ["Logo et carte de marque", "Sweat", "Publication de lancement du site", "Photo produit"]
    },
    "haniny-ui": {
      title: "Design de l'application Haniny",
      kind: "UI/UX · Icône · Vidéo promo",
      date: "Novembre 2025",
      context: "Hackathon JE INSAT",
      summary: "Tous les écrans de l'application Haniny, son logo bilingue, son icône et la vidéo promo.",
      role: "Tout réalisé par moi, dans une équipe de 5.",
      captions: [
        "Écrans de l'application",
        "Logo, latin et arabe",
        "Icône sur un écran d'accueil",
        "Vidéo promo",
        "Écran titre"
      ],
      links: ["Voir le projet"]
    },
    "wassalni-logo": {
      title: "Logo Wassalni",
      kind: "Logo · Animation",
      summary: "Un logo bilingue, latin et calligraphie arabe, avec une courte animation.",
      role: "Réalisé par moi.",
      captions: ["Logo", "Animation du logo"]
    },
    "winou-branding": {
      title: "Identité Winou",
      kind: "Logo · Maquettes",
      summary: "Logo bilingue, icône et maquettes de lancement de l'application Winou.",
      role: "Réalisé par moi.",
      captions: ["Logo", "Icône de l'application", "Maquette d'affiche"]
    },
    associamed: {
      title: "Camps d'échange d'AssociaMed Tunis",
      kind: "Vidéo · Couverture d'événements",
      context: "AssociaMed Tunis · 2 mois",
      summary: "J'ai filmé les camps d'échange d'AssociaMed Tunis : des médecins du monde entier viennent en Tunisie pour un stage d'un mois à l'hôpital, puis un tour du pays.",
      role: "J'ai filmé les camps et publié les vidéos sur la page d'AssociaMed Tunis.",
      facts: [
        ["Association", "AssociaMed Tunis"],
        ["Durée", "2 mois"],
        ["Filmé", "Les stages à l'hôpital et le tour de la Tunisie"],
        ["Publié sur", "La page d'AssociaMed Tunis"]
      ],
      body: [
        "Chaque camp fait venir des médecins du monde entier en Tunisie pour un stage d'un mois dans les hôpitaux. Ensuite, ils font le tour du pays pour découvrir la Tunisie.",
        "J'ai travaillé deux mois avec AssociaMed Tunis sur les médias de ces camps : j'ai filmé les stages et le tour, et publié les vidéos sur la page de l'association."
      ]
    },
    nrw: {
      title: "GenAIxRobotics Challenge, 1re place",
      context: "Équipe",
      summary: "Première place et prix du défi technique de 1 000 DT avec notre robot commandé à la voix.",
      role: "Mécanique, câblage, et tout le code avec mon frère Oussema.",
      captions: [
        "Sur scène avec l'équipe et le chèque de 1 000 DT de la 1re place",
        "Annonce de la 1re place sur scène"
      ],
      links: ["Voir le robot"]
    },
    "je-insat": {
      title: "Hackathon JE INSAT, top 4 sur 50+",
      date: "Novembre 2025",
      context: "Équipe de 5",
      summary: "Top 4 sur plus de 50 équipes avec Haniny, et un pitch sur la scène principale.",
      role: "UI/UX, connexion OBD-II, vidéo promo, pitch.",
      captions: ["Sur scène"],
      links: ["Voir Haniny"]
    },
    impress: {
      title: "Hackathon IMPRESS, 2e prix",
      kind: "Hackathon de cinéma de 24 heures, INSAT Press Club",
      context: "Équipe de 4",
      badge: "2e prix sur 40+ équipes",
      summary: "Un hackathon de cinéma de 24 heures organisé par l'INSAT Press Club. Notre équipe a réalisé un court métrage et a remporté le deuxième prix sur plus de 40 équipes."
    },
    tunirobots: {
      kind: "9e Journée Nationale Tunisienne de la Robotique",
      date: "Avril 2018",
      context: "INSAT · équipe Black Bot",
      summary: "Participation avec l'équipe Black Bot à la journée nationale de la robotique organisée à l'INSAT.",
      proofs: ["Certificat de participation"]
    },
    ljbw: {
      title: "Échange scientifique germano-tunisien de jeunes",
      date: "10 – 16 juillet 2017",
      context: "Weißwasser, Allemagne · LJBW",
      summary: "Une semaine en Allemagne avec le deuxième échange scientifique germano-tunisien de jeunes, organisé avec l'Association Jeunes Science de Tunisie.",
      proofs: ["Certificats de participation (anglais et arabe)"]
    },
    tv: {
      title: "À la télévision nationale",
      kind: "Reportage TV",
      summary: "Présentation de mon bras robotique Arduino dans une émission de la télévision nationale.",
      links: ["Voir (à partir de 40:00)", "Voir le bras"]
    },
    "fablab-certs": {
      title: "Attestations du FabLab",
      kind: "Formations électronique et Robot ARM",
      summary: "Journées scientifiques (2015), Initiation à l'Électronique (2016) et Robot ARM (2018).",
      proofs: ["Trois attestations"]
    },
    kickboxing: {
      title: "Kickboxing",
      summary: "Kickboxing au Kram Team Fight Club, de la ceinture jaune en 2015 à la ceinture bleue fédérale en 2019. Les diplômes sont délivrés sous l'égide de la Fédération Tunisienne de Kick & Thaï Boxing, Savate et Disciplines Associées.",
      facts: [
        ["Nov. 2015", "Ceinture jaune"],
        ["Mars 2016", "Ceinture orange"],
        ["Mars 2016", "Attestation K-1, World Martial Kombat Federation (WMKF Italia)"],
        ["Nov. 2016", "Ceinture verte"],
        ["Mai 2018", "Ceinture bleue"],
        ["Avr. 2019", "Ceinture bleue fédérale"]
      ],
      captions: [
        "Diplôme de ceinture bleue fédérale, 2019",
        "Diplôme de ceinture bleue, 2018",
        "Diplôme de ceinture verte, 2016",
        "Diplôme de ceinture orange, 2016",
        "Diplôme de ceinture jaune, 2015",
        "Attestation K-1, WMKF Italia, 2016"
      ],
      proofs: ["Diplômes de ceinture et attestation K-1"]
    },
    karate: {
      title: "Karaté",
      summary: "J'ai commencé le karaté enfant : ceinture jaune (5e kyu) et ceinture orange (4e kyu) en 2010, puis participation à la 14e édition de karaté au centre culturel et sportif d'El Menzah 6 en 2014.",
      facts: [
        ["Janv. 2010", "Ceinture jaune, 5e kyu"],
        ["Mai 2010", "Ceinture orange, 4e kyu"],
        ["Mai 2014", "14e édition de karaté, centre culturel et sportif d'El Menzah 6"]
      ],
      captions: [
        "Diplôme de ceinture jaune, 2010",
        "Diplôme de ceinture orange, 2010",
        "Attestation de participation, 2014"
      ],
      proofs: ["Diplômes de ceinture et attestation de participation"]
    }
  }
};
