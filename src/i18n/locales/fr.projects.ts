import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "Une messagerie mobile sécurisée : messages et pièces jointes chiffrés de bout en bout, association d'appareils et sauvegarde de la clé que seul l'utilisateur peut ouvrir.",
    details: "SD Chat est une application React Native créée avec Expo. Elle met la vie privée et la sécurité au premier plan et sert uniquement en interne, à environ 15 utilisateurs. Tous les messages sont chiffrés de bout en bout : seuls l'expéditeur et le destinataire peuvent les lire. L'application utilise Supabase pour synchroniser les données en temps réel, donc les messages arrivent tout de suite sur tous les appareils. Expo Push Notifications prévient des nouveaux messages même quand l'application est en arrière-plan.",
    story: "Tout a commencé quand mon père a voulu m'envoyer une photo de son passeport par Messenger. Par erreur, il l'a publiée sur Facebook, visible par tout le monde. J'ai eu très peur, et il m'a fallu presque une heure pour lui expliquer comment la supprimer. De plus, la vie privée et la sécurité sont encore mal connues au Vietnam, surtout chez les personnes âgées. Je veux créer une application que ma famille et mes amis peuvent utiliser sans s'inquiéter pour leur vie privée.",
    journey: [
      { title: "Protocoles cryptographiques", description: "J'avais des bases en protocoles cryptographiques grâce à un cours de sécurité à Haaga-Helia, donné par Tero Karvinen. Son site : https://terokarvinen.com/. J'y ai appris le chiffrement symétrique et asymétrique, l'échange de clés, le hachage, le chiffrement et le déchiffrement." },
      { title: "Choix des technologies", description: "Pour l'application, j'ai choisi Expo et React Native, qui fonctionnent pour Android et iOS. Pour l'instant, seule la version Android est disponible. Le back-end repose sur Supabase : base de données, stockage des images et des documents, temps réel pour les messages et Edge Functions pour les notifications push. Les messages utilisent un chiffrement symétrique. Je développe le chiffrement avec des bibliothèques JavaScript : ChaCha20-Poly1305 pour chiffrer, X25519 pour les paires de clés, ECDH pour l'échange de clés et expo-secure-store pour le stockage sécurisé sur le téléphone." },
      { title: "D'un appareil à plusieurs : l'association", description: "L'application était d'abord prévue pour un seul appareil. Pour en gérer plusieurs, j'ai dû revoir la gestion des clés, car la clé privée doit arriver sur le nouveau téléphone en toute sécurité. La première solution a été l'association d'appareils. Au début, la clé privée était directement dans un QR code ; je l'ai retirée. Maintenant, les deux téléphones confirment un code à 4 chiffres dans la même pièce. Le serveur vérifie le code et bloque après plusieurs erreurs, et la clé est transmise chiffrée pour cette seule session." },
      { title: "La sauvegarde de la clé", description: "L'association ne sert à rien si tous les appareils sont perdus. J'ai donc créé un deuxième moyen de récupération. La clé est verrouillée sur le téléphone avec une phrase de récupération, différente du mot de passe. Seule la version chiffrée est envoyée vers un coffre qui tourne dans Docker sur un Raspberry Pi chez moi. On y accède uniquement par un Cloudflare Tunnel limité à /backup/*, donc aucun port n'est ouvert sur mon réseau. Le coffre vérifie lui-même le jeton de connexion Supabase, il fonctionne donc même si Supabase est en panne. Il ne voit jamais la phrase ni la clé. Si la phrase est oubliée, personne ne peut ouvrir la sauvegarde : c'est voulu." },
      { title: "Renforcement de la sécurité", description: "J'ai ensuite cherché les points faibles de l'application et je les ai corrigés un par un. La clé d'administration était incluse dans d'anciennes versions, où n'importe qui pouvait l'extraire de l'APK ; elle a été retirée. Les images et les fichiers sont maintenant chiffrés avant l'envoi et stockés sous des noms aléatoires. Les clés publiques des contacts sont enregistrées au premier échange, et l'application avertit avant d'accepter une clé qui a changé. Les clés venant d'un QR code ou d'une sauvegarde sont comparées à la clé publique du compte avant d'être enregistrées. Une dérivation de clé écrite à la main a été remplacée par le standard HKDF, et les clés verrouillées avec l'ancienne méthode s'ouvrent toujours." },
      { title: "Tester comme un vrai utilisateur", description: "Chaque fonction a son test Maestro : inscription et confirmation de l'e-mail, envoi de messages, d'images et de fichiers, transfert, modification, blocage du code d'association, sauvegarde et restauration d'une clé. Les tests tournent dans GitHub Actions. Les tests unitaires Jest du chiffrement et de l'association passent en premier : si l'un d'eux échoue, le build s'arrête avant les 45 minutes de tests de bout en bout." },
    ],
    architecture: {
      title: "Où se trouvent les données",
      caption: "L'application chiffre les textes et les fichiers avant l'envoi. Supabase fait fonctionner la messagerie. Le Raspberry Pi ne garde que la sauvegarde de la clé. Les noms des espaces de stockage et des fonctions sont inventés.",
      alt: "Schéma d'architecture en anglais : l'application mobile échange des fichiers et des messages chiffrés avec Supabase et sauvegarde une clé d'identité verrouillée sur un Raspberry Pi. Version texte complète ci-dessous.",
      text: [
        { heading: "Application (React Native + Expo, sur le téléphone)", items: [
          "Essentiel : la clé d'identité privée, dans le stockage sécurisé du téléphone. Elle ouvre tout le reste.",
          "Non essentiel : les clés de conversation (déverrouillées à nouveau depuis les copies de la base), la session (stockée chiffrée ; il suffit de se reconnecter si elle est perdue), le cache de la liste des conversations (recréé au chargement) et les réglages de thème, de code PIN et d'empreinte (à refaire sur un nouveau téléphone).",
        ] },
        { heading: "Supabase (cloud)", items: [
          "Stockage, essentiel : les images et les fichiers des conversations, tous chiffrés. Non essentiel : les photos de profil.",
          "Base de données, essentiel : les messages (texte chiffré), les clés de conversation verrouillées (seuls les membres peuvent les ouvrir), les comptes et profils, les conversations et leurs membres, les informations sur les fichiers et les réglages de sauvegarde de la clé (nécessaires pour ouvrir la sauvegarde du Pi).",
          "Base de données, non essentiel : les réactions, la liste des notifications et des appareils, et les demandes d'association temporaires.",
          "Chaque utilisateur n'accède qu'à ses propres conversations. Le serveur n'a jamais de clé de conversation ou d'identité déverrouillée.",
          "Edge Functions, qui ne stockent rien : ring-bell prévient le destinataire, hand-over transmet une clé verrouillée à un nouvel appareil et say-goodbye supprime le compte.",
        ] },
        { heading: "Raspberry Pi (coffre de clés local, facultatif pour chaque utilisateur)", items: [
          "Les demandes passent par un tunnel sécurisé (seule entrée), une passerelle qui filtre le trafic et un service qui vérifie qui fait la demande, puis arrivent au disque local.",
          "Essentiel : la clé d'identité verrouillée, que le Pi ne peut pas ouvrir. Non essentiel : le cache de vérification de connexion, actualisé automatiquement.",
          "L'utilisateur peut faire une nouvelle sauvegarde depuis tout téléphone qui a encore la clé.",
        ] },
        { heading: "Liens entre les éléments", items: [
          "Application et stockage : envoi et téléchargement de fichiers chiffrés.",
          "Application et base de données : lecture et écriture de messages chiffrés, avec mises à jour en temps réel.",
          "De l'application aux Edge Functions : appel d'une fonction pour l'association ou la suppression du compte.",
          "De la base de données aux Edge Functions, puis à l'application : un nouveau message envoie une notification push au téléphone.",
          "Application et Raspberry Pi : sauvegarde ou récupération de la clé d'identité verrouillée.",
        ] },
        { heading: "Si le téléphone est perdu", items: [
          "D'abord, se connecter sur un nouveau téléphone.",
          "Ensuite, récupérer la clé d'identité : associer un autre appareil, ou télécharger la sauvegarde du Pi et saisir la phrase de récupération.",
          "La clé d'identité déverrouille les clés de conversation, qui ouvrent les messages et les fichiers.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Analyser tout un site web, page par page : accessibilité, SEO, performances et bonnes pratiques.",
    details: "A11y Site Scanner analyse un site entier à partir d'une seule adresse. Il parcourt le site par ses liens et son plan de site, respecte robots.txt, traite l'adresse avec www et sans www comme un seul site et vérifie jusqu'à 800 pages. Vous choisissez ce qu'il faut vérifier : l'accessibilité selon WCAG 2.0, 2.1 et 2.2 (niveaux A et AA), avec la gravité et des conseils de correction ; neuf contrôles SEO par page (statut, longueur du titre et de la méta-description, H1, canonical, lang, viewport, texte alternatif) ; des mesures de performance et des audits Lighthouse sur un échantillon de pages pour les Core Web Vitals ; et les bonnes pratiques Lighthouse. La progression s'affiche en direct, et une analyse peut être mise en pause puis reprise. Les résultats montrent les scores moyens par catégorie, les problèmes les plus fréquents classés par impact et les pages à corriger, avec recherche, filtres et tri sur ordinateur et mobile. Seul le propriétaire du compte voit ses résultats. Un invité peut lancer une analyse plus petite par heure.",
    architecture: {
      title: "Où se trouvent les données",
      caption: "L'utilisateur lance une analyse dans le navigateur, un Raspberry Pi fait le travail et presque tout ce qui doit être gardé se trouve dans une base de données cloud. Les flèches pleines transportent des données, les flèches en pointillés sont des notifications. Les noms des fonctions, services, fichiers et groupes de données sont inventés.",
      alt: "Schéma d'architecture en anglais : l'application web dans le navigateur communique avec Netlify et Supabase, et un Raspberry Pi fait l'analyse. Presque toutes les données essentielles sont dans la base Supabase. Version texte complète ci-dessous.",
      text: [
        { heading: "Navigateur de l'utilisateur (application web)", items: [
          "L'utilisateur saisit l'adresse d'un site pour lancer une analyse. Les résultats sont chargés à l'affichage et ne sont pas enregistrés ici. Le travail se fait en arrière-plan.",
          "Essentiel : l'accès invité. Les résultats d'un invité ne peuvent être rouverts que dans ce navigateur.",
          "Non essentiel : la session du membre (il suffit de se reconnecter), les préférences (thème et choix d'e-mail) et les copies de rapports dans le dossier de téléchargement (Excel, CSV et Markdown) et la boîte mail (PDF, Excel et Markdown).",
        ] },
        { heading: "Netlify (héberge l'application web, ne garde aucune donnée utilisateur)", items: [
          "Fonctions : log-in gère la connexion et la déconnexion, start-check ajoute une analyse à la file et make-report crée les rapports à télécharger.",
          "Non essentiel : les réglages de l'application (limites et connexions, qui peuvent être saisis à nouveau).",
        ] },
        { heading: "Supabase (stockage principal)", items: [
          "Base de données, essentiel : les comptes, la liste premium (accordée à la main), l'historique des analyses, les résultats détaillés (problèmes, scores et audits) et les annotations personnelles (fausses alertes, exclusions et notes).",
          "Base de données, non essentiel : la file de tâches, les totaux des scores (recalculables à partir des résultats) et la limite des invités, qui espace leurs analyses.",
          "Services : l'accès aux résultats ne montre que ceux de l'utilisateur, les mises à jour en direct annoncent la progression et le service de connexion vérifie les identifiants et envoie les e-mails de compte.",
        ] },
        { heading: "Raspberry Pi (fait l'analyse, ne garde rien d'essentiel)", items: [
          "Les vérificateurs testent des sites publics et créent des rapports. Le tableau de bord d'utilisation montre les totaux, uniquement au propriétaire.",
          "Fichiers locaux, tous non essentiels : l'accès du propriétaire (recréé avec une commande), les réglages du Pi (à saisir à nouveau) et un journal d'activité dont les anciennes entrées s'effacent automatiquement.",
        ] },
        { heading: "Navigateur du propriétaire (tableau de bord)", items: ["Non essentiel : la session du propriétaire. Il suffit de se reconnecter."] },
        { heading: "Liens entre les éléments", items: [
          "Navigateur de l'utilisateur et Netlify, dans les deux sens : pages vues, connexions, nouvelles analyses et téléchargements.",
          "Netlify et Supabase : les connexions, nouvelles analyses et annotations vont vers Supabase ; les comptes et résultats reviennent.",
          "De Supabase au navigateur de l'utilisateur : ses propres résultats, les notifications de progression et les e-mails de confirmation d'adresse et de réinitialisation du mot de passe.",
          "Supabase et Raspberry Pi : les tâches, annotations et totaux d'utilisation vont vers le Pi ; les résultats, scores et la progression reviennent.",
          "Du Raspberry Pi au service d'e-mail, puis à l'utilisateur : un e-mail quand le rapport est prêt.",
          "Navigateur du propriétaire et Raspberry Pi, dans les deux sens : connexion du propriétaire, totaux d'utilisation et leur téléchargement.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Un plugin Figma qui vérifie le contraste selon les WCAG, simule le daltonisme et crée des palettes de couleurs avec l'aide de l'IA.",
    details: "Accessibility View est un plugin Figma qui aide les designers à créer des designs plus accessibles. Il vérifie le contraste des couleurs selon les WCAG, simule plusieurs types de daltonisme et crée avec l'IA des palettes conformes aux règles d'accessibilité. Le plugin analyse les éléments du design en temps réel grâce à l'API Figma et propose des améliorations concrètes. Le résultat est ainsi utilisable par plus de monde, y compris les personnes malvoyantes.",
    liveLabel: "Obtenir le plugin",
    story: "Quand je travaillais en assurance qualité, une tâche recoupait mes autres responsabilités. Elle était très simple et pouvait être réglée plus tôt, pendant le design plutôt que pendant le développement. J'ai donc décidé de créer un outil pour aider les designers.",
    journey: [
      { title: "Idée de départ", description: "L'idée est venue du besoin de simplifier la vérification de l'accessibilité dans notre travail de design." },
      { title: "Développement", description: "J'ai commencé par apprendre l'API des plugins Figma et installer un environnement de développement. Trouver des solutions n'était pas difficile, car il en existe beaucoup en ligne, surtout sur Stack Overflow. J'ai ajouté les fonctions une par une : d'abord le contraste des couleurs, puis la simulation du daltonisme, et enfin les palettes avec l'aide de l'IA." },
    ],
  },
  "playwright-showcase": {
    description: "Une petite suite de tests E2E pour les applications web, la connexion MFA et l'accessibilité.",
    details: "Playwright Showcase est une collection de tests de bout en bout créés avec Playwright. Elle montre de bonnes pratiques pour tester une application web. On y trouve des tests de parcours courants, d'authentification multifacteur (MFA) et d'accessibilité avec Axe. Les tests sont courts mais complets et montrent comment écrire des tests fiables et faciles à maintenir. Le projet sert de référence aux développeurs qui veulent de bons tests dans leurs applications web.",
  },
  "financial-management": {
    description: "Un scanner de tickets et un suivi des dépenses avec OCR, Firebase et des graphiques.",
    details: "Financial Management est une application React Native qui aide à suivre ses dépenses en scannant les tickets de caisse. Tesseract OCR lit le texte sur la photo du ticket, donc pas besoin de tout saisir à la main. Les données sont stockées et synchronisées en temps réel avec Firebase Realtime Database et disponibles sur tous les appareils. Les graphiques interactifs de Victory Charts montrent où va l'argent. Le projet combine développement mobile, OCR, base de données cloud et visualisation de données.",
  },
  timewasting: {
    description: "Une application de jeux de groupe dans le navigateur, pour mes amis. On partage un code de 4 caractères, chacun rejoint depuis son téléphone et les scores se mettent à jour en direct.",
    details: "Time Wasting (« Game Night » dans le dépôt) est une application de jeux multijoueurs pensée pour le mobile, que mes amis et moi avons créée pour nous. On écrit son nom, on choisit un jeu, puis on crée une salle ou on en rejoint une avec un code de 4 caractères. Pas de compte, pas d'installation, juste un lien dans la discussion de groupe. Supabase gère les salles, les joueurs, les manches et les réponses. Realtime envoie chaque arrivée, réponse et changement de score à tous les téléphones en même temps. Les scores sont calculés dans des fonctions Postgres et non dans le navigateur, donc personne ne peut tricher. La fonction leave_room() supprime les salles en une seule opération : si deux personnes partent en même temps, il ne reste pas de salle vide. L'application est publiée sur GitHub Pages à chaque push sur main.",
    liveLabel: "Jouer",
    story: "Mes amis et moi vivons maintenant à différents endroits, et chaque rencontre finissait de la même façon : tous dans la même pièce, ou dans le même appel, chacun sur son téléphone sans parler. Au lieu de chercher une application qui plaise à tous, nous avons commencé à créer les jeux auxquels nous voulions jouer. Quelqu'un envoie un code de 4 caractères dans la discussion de groupe, tout le monde rejoint depuis son téléphone, et c'est tout. Le nom dit clairement à quoi ça sert. Quand un jeu nous lasse, nous en ajoutons un autre.",
    journey: [
      { title: "Rejoindre doit être très simple", description: "La première règle : personne ne doit avoir à s'inscrire. Si rejoindre prend plus de dix secondes, la moitié du groupe décroche. Il suffit donc d'un nom et d'un code de 4 caractères. Les codes évitent les caractères faciles à confondre, comme 0/O et 1/I, car on se trompe vite en lisant un code à voix haute avec une mauvaise connexion." },
      { title: "Garder tout le monde synchronisé", description: "Supabase Realtime fait l'essentiel : les salles, les joueurs, les manches et les réponses sont dans Postgres, et chaque écran suit sa salle. Le plus difficile était la confiance. Les scores sont calculés dans une fonction Postgres et non dans le navigateur, et les salles sont supprimées par la fonction leave_room(). Ainsi, deux personnes qui partent en même temps ne pensent pas toutes les deux qu'il reste quelqu'un." },
      { title: "Deux jeux pour l'instant", description: "Guess the Word est arrivé en premier ; il dévoile les lettres peu à peu. What Is the Object a suivi. Chaque jeu est un dossier séparé avec sa configuration et sa liste de mots. Pour en ajouter un, il faut surtout écrire le jeu, pas refaire l'application." },
      { title: "La mise en ligne", description: "L'application est publiée sur GitHub Pages avec GitHub Actions à chaque push sur main. Deux points demandaient de l'attention. Le build doit avoir le bon chemin de base, car un site de projet se trouve sous /repo-name/ et non à la racine. De plus, index.html est copié vers 404.html, pour qu'actualiser une salle ouvre l'application et non la page 404 de GitHub." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Équipe technique / support audiovisuel",
    description: "Support technique et audiovisuel pour des événements en direct : installation du son, projecteurs et réglage audio.",
    details: "J'ai travaillé dans l'équipe technique et audiovisuelle de Power Of Branding en 2024. J'ai aidé à installer le matériel : ordinateurs, projecteurs, micros et systèmes de son. Pendant les événements, j'ai équilibré le son et utilisé EQ Three et EQ Eight pour l'améliorer. J'ai aussi aidé à démonter le matériel et à assurer le bon fonctionnement technique du début à la fin.",
    tags: ["Support audiovisuel", "Équipe technique", "Événements en direct", "Ingénierie du son", "Équilibrage audio", "Projecteurs", "Micros", "Montage de scène", "Gestion du matériel", "Support technique"],
    techStack: ["EQ Three", "EQ Eight", "Tables de mixage", "Projecteurs", "Micros", "Systèmes de son", "Gestion de la scène et des câbles"],
  },
  "community-club-room-booking-management": {
    title: "Salle commune (déc. 2023 - aujourd'hui) - Réservations et matériel",
    description: "Gestion des réservations de la salle, installation et entretien du matériel, et aide aux événements de la communauté.",
    details: "Je m'occupe des réservations et du matériel de la salle commune depuis décembre 2023. J'aide à installer et à utiliser le matériel : micros, projecteurs, systèmes de son, billards, tables de ping-pong et jeux de société. J'entretiens le matériel et je veille à ce que la salle soit rangée et prête pour les événements. Je suis aussi bénévole : j'aide à l'organisation et aux activités de la communauté.",
    tags: ["Gestion des réservations", "Gestion du matériel", "Événements associatifs", "Aide aux événements", "Installation du son", "Installation de projecteurs", "Gestion de la salle", "Bénévolat", "Entretien du matériel", "Coordination d'équipe"],
    techStack: ["Systèmes de son", "Micros", "Projecteurs", "Gestion des locaux", "Suivi du matériel", "Organisation d'événements"],
  },
};
