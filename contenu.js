/* ============================================================
   CONTENU DU SITE : c'est le seul fichier à modifier.
   Mode d'emploi : voir LISEZ-MOI.md

   Chaque texte existe en deux langues : { en: "...", fr: "..." }
   Les images vont dans assets/img, les MP3 dans assets/audio.
   ============================================================ */

const SITE = {
  name: "Antoine Wert",
  job: { en: "Sound designer and music composer", fr: "Sound designer et compositeur" },
  demoreel: "Aqsb8nrKcIY",               // identifiant de la vidéo YouTube (après "v=")
  resume: "assets/Antoine-Wert-Resume.pdf",
  city: "75017 Paris",
  email: "antoine.wert@gmail.com",
  phone: "06.81.78.05.88",
  formKey: "",                            // clé Web3Forms (facultatif, voir LISEZ-MOI.md)
  socials: [
    { name: "LinkedIn", link: "https://www.linkedin.com/in/antoine-chabroux-wert/" },
    { name: "Instagram", link: "https://www.instagram.com/antoinewltr/" },
    { name: "YouTube", link: "https://www.youtube.com/@semraprod" },
    { name: "SoundCloud", link: "https://soundcloud.com/antoine-wert" },
  ],
};

/* ------------------------------------------------------------
   PROJETS, dans l'ordre d'affichage.
   Pour en ajouter un : copie un bloc { ... }, colle-le, modifie.
   type : "music", "sound", ou les deux
   tall : true pour une affiche verticale (prend deux lignes)
   ------------------------------------------------------------ */
const PROJECTS = [
  {
    id: "invokyr",
    title: "Invokyr",
    type: ["music"],
    role: { en: "Composer", fr: "Compositeur" },
    image: "invokyr.jpg",
    tall: true,
    about: {
      en: "Invokyr is a cooperative survival horror game centered around a cursed board game. Play with a group of six and roll the challenge dice, hoping to survive until the next game and win your freedom.",
      fr: "Invokyr est un jeu d'horreur et de survie coopératif construit autour d'un jeu de plateau maudit. À six, on lance les dés du défi en espérant survivre jusqu'à la partie suivante et regagner sa liberté.",
    },
    work: {
      en: "I handled all of the game's music, creating unsettling interactive tracks inspired by 1990s TV horror shows. They feature a strong, memorable theme that evolves with the players' actions. I used Ableton and FMOD for composition and integration.",
      fr: "J'ai réalisé toute la musique du jeu : des morceaux interactifs et inquiétants, inspirés des séries d'horreur des années 1990. Ils reposent sur un thème fort et mémorable qui évolue selon les actions des joueurs. J'ai utilisé Ableton et FMOD pour la composition et l'intégration.",
    },
    videos: ["hJ-JsDsMrvw", "e1rdgiGteqM"],
    tracks: [
      { title: "Menu", file: "menu.mp3" },
      { title: "Rituel", file: "rituel.mp3" },
      { title: "Gamesroom", file: "gamesroom.mp3" },
    ],
    link: "https://store.steampowered.com/app/3883570/Invokyr/",
  },
  {
    id: "spam",
    title: "SPAM",
    type: ["music", "sound"],
    role: { en: "Sound designer and composer", fr: "Sound designer et compositeur" },
    image: "spam.webp",
    about: {
      en: "Spam is an online, turn-based card game. Players face off against opponents using four-card decks, combining tactics and strategic thinking.",
      fr: "Spam est un jeu de cartes en ligne au tour par tour. Les joueurs s'affrontent avec des decks de quatre cartes, entre tactique et stratégie.",
    },
    work: {
      en: "I was responsible for all the sound design, from creating the sounds to integrating them using FMOD and Unity. I also composed all the game's music in a synthwave style using Cubase and FMOD.",
      fr: "J'étais responsable de tout le sound design, de la création des sons à leur intégration avec FMOD et Unity. J'ai aussi composé toute la musique du jeu, dans un style synthwave, avec Cubase et FMOD.",
    },
    videos: ["TaHXXNs83fA", "3Qxxbw96nZw"],
    tracks: [
      { title: "Spam Main Theme", file: "spam-main-theme.mp3" },
      { title: "Spam Ranked", file: "spam-ranked.mp3" },
      { title: "Spam Tournament", file: "tournois-spam-music.mp3" },
    ],
    link: "https://store.steampowered.com/app/2902720/SPAM/",
  },
  {
    id: "mxgp-26",
    title: "MXGP 26",
    type: ["music"],
    role: { en: "Composer", fr: "Compositeur" },
    image: "mxgp-26.webp",
    about: {
      en: "MXGP 26 is the official motocross game of the MXGP championship. Take control of the series' top riders and fight for a podium finish in an ultra-realistic experience.",
      fr: "MXGP 26 est le jeu de motocross officiel du championnat MXGP. On y incarne les meilleurs pilotes de la discipline pour décrocher un podium, dans une expérience ultra-réaliste.",
    },
    work: {
      en: "I composed all the music for the project, blending electronic, synthwave, and rock with distortion and mechanical-sounding textures. Each track was designed to be interactive: for example, the menu music shifts in real time as you move between sections. Created with FMOD and Cubase.",
      fr: "J'ai composé toute la musique du projet, un mélange d'électro, de synthwave et de rock avec de la distorsion et des textures mécaniques. Chaque morceau est pensé pour être interactif : la musique du menu, par exemple, change en temps réel d'une section à l'autre. Réalisé avec FMOD et Cubase.",
    },
    videos: ["gXnWAOR3HPQ"],
    tracks: [
      { title: "M", file: "m.mp3" },
      { title: "GP VI", file: "gp-vi.mp3" },
      { title: "Rider Reveal", file: "rider-reveal.mp3" },
    ],
    link: "https://store.steampowered.com/app/3634190/MXGP_26_The_Official_Game/",
  },
  {
    id: "demeter",
    title: "Demeter",
    type: ["music", "sound"],
    role: { en: "Sound designer and composer", fr: "Sound designer et compositeur" },
    image: "demeter.webp",
    about: {
      en: "“Demeter: The Asklepios Chronicles” is a mixed reality narrative platformer developed by Novelab and released on January 25, 2024, for Meta Quest 2, Quest 3, and Quest Pro. In this game, players control Atalanta, who has crash-landed into the player's real-world environment. The game integrates the player's physical surroundings into its procedurally generated levels, transforming walls and furniture into integral parts of the gameplay.",
      fr: "« Demeter: The Asklepios Chronicles » est un jeu de plateforme narratif en réalité mixte, développé par Novelab et sorti le 25 janvier 2024 sur Meta Quest 2, Quest 3 et Quest Pro. On y dirige Atalante, dont le vaisseau s'est écrasé chez le joueur. Le jeu intègre la pièce réelle à ses niveaux générés de façon procédurale : les murs et les meubles font partie du gameplay.",
    },
    work: {
      en: "I worked on the score and the sound design for the entire project, always striving to make them as interactive as possible. It was also necessary to develop advanced sound spatialization to prioritize each element based on the space where the adventure takes place, since everything is confined to the same room.",
      fr: "J'ai travaillé sur la musique et le sound design de tout le projet, en cherchant toujours à les rendre aussi interactifs que possible. Il a aussi fallu développer une spatialisation sonore avancée pour hiérarchiser chaque élément selon l'espace où se déroule l'aventure, puisque tout se passe dans une seule et même pièce.",
    },
    videos: ["Od5Avxub8lI", "0yuuiaWI9uA"],
    tracks: [
      { title: "Demeter", file: "demeter.mp3" },
      { title: "07 - Challenge I", file: "07-challenge-i.mp3" },
    ],
    link: "https://novelab.io/project/demeter-the-asklepios-chronicles/",
  },
  {
    id: "on-the-morning-you-wake",
    title: "On the Morning You Wake",
    type: ["sound"],
    role: { en: "Sound design creation", fr: "Création du sound design" },
    image: "on-the-morning-you-wake.webp",
    still: "on-the-morning-you-wake-still.webp",
    about: {
      en: "“On the Morning You Wake (to the End of the World)” is a VR experience where the player captures the voices of the people who experienced the real and imminent threat of nuclear weapons during 38 minutes in January 2018.",
      fr: "« On the Morning You Wake (to the End of the World) » est une expérience VR qui recueille les voix de celles et ceux qui ont vécu, pendant 38 minutes en janvier 2018, la menace réelle et imminente de l'arme nucléaire.",
    },
    work: {
      en: "I worked on the sound design creation and spatialization. I had to create powerful and immersive spatialized atmospheres to enhance this truly majestic virtual reality film, with Reaper and Unity.",
      fr: "J'ai travaillé sur la création et la spatialisation du sound design. Il fallait des ambiances spatialisées puissantes et immersives pour porter ce film en réalité virtuelle vraiment majestueux, avec Reaper et Unity.",
    },
    videos: ["KyTb_56XzN8"],
    tracks: [],
    link: "https://www.arte.tv/fr/videos/098132-000-A/on-the-morning-you-wake-to-the-end-of-the-world/",
  },
  {
    id: "4-feet-high",
    title: "4 Feet High",
    type: ["music", "sound"],
    role: { en: "Composer and sound designer", fr: "Compositeur et sound designer" },
    image: "4-feet-high.webp",
    tall: true,
    still: "4-feet-high-still.webp",
    about: {
      en: "“4 Feet High” is a series about diversity, both in front of and behind the camera. Juana is 17 years old and wants to experience her “first time”. And her wheelchair certainly isn't going to stop her. She's just started at a new high school in Argentina and is a teenager like any other, except for the fact that she observes the world from a height of 4 feet (one metre twenty). She soon joins the fight for sex education and becomes a spokesperson for the movement.",
      fr: "« 4 Feet High » (« Un mètre vingt ») est une série sur la diversité, devant comme derrière la caméra. Juana a 17 ans et veut vivre sa « première fois ». Ce n'est pas son fauteuil roulant qui va l'en empêcher. Elle vient d'arriver dans un nouveau lycée en Argentine et c'est une adolescente comme les autres, à ceci près qu'elle observe le monde à un mètre vingt de hauteur. Elle rejoint vite la lutte pour l'éducation sexuelle et devient porte-parole du mouvement.",
    },
    work: {
      en: "I created a big part of the score and supervised the team of composers on the project, while also handling the sound design for some of the series' 3D elements. My work was mainly focused on all the more contemporary and urban music heard throughout the series.",
      fr: "J'ai créé une grande partie de la musique et supervisé l'équipe de compositeurs du projet, tout en réalisant le sound design de certains éléments 3D de la série. Mon travail portait surtout sur les musiques les plus contemporaines et urbaines que l'on entend au fil des épisodes.",
    },
    videos: ["Nl2mDSmshbE"],
    tracks: [{ title: "4Feet", file: "4feet.mp3" }],
    link: "",
  },
  {
    id: "architect-life",
    title: "Architect Life",
    type: ["music"],
    role: { en: "Music composer", fr: "Compositeur" },
    image: "architect-life.webp",
    about: {
      en: "Architect Life is a building simulator published with Nacon and Shine Studios. The player can create their dream home. From 3D plan modeling to on-site decision-making, you can bring your projects to life by unleashing your creativity and take your architecture firm to new heights.",
      fr: "Architect Life est un simulateur de construction édité avec Nacon et Shine Studios. Le joueur y crée la maison de ses rêves. Du plan en 3D aux décisions sur le chantier, on donne vie à ses projets en laissant parler sa créativité, et on fait grandir son cabinet d'architecture.",
    },
    work: {
      en: "I handled the score for the entire game. Each piece was composed to be played at any time, in any situation, and in different ways, ensuring that the player can enjoy their session with almost infinite musical variations. Each biome in the game has its own music and associated variations.",
      fr: "J'ai composé la musique de tout le jeu. Chaque morceau peut être joué à tout moment, dans n'importe quelle situation et de différentes façons, pour offrir au joueur des variations musicales presque infinies. Chaque biome du jeu a sa propre musique et ses variations.",
    },
    videos: ["RwCK3g-tYlE", "gvA4ZG_NC-g"],
    tracks: [
      { title: "Architect Life (Main Theme)", file: "architect-life-main-theme.mp3" },
      { title: "City téléphone maison", file: "city-telephone-maison.mp3" },
      { title: "La petite villa dans la prairie", file: "la-petite-villa-dans-la-prairie.mp3" },
    ],
    link: "https://store.steampowered.com/app/1296400/Architect_Life_A_House_Design_Simulator/",
  },
  {
    id: "unmaze",
    title: "Unmaze",
    type: ["sound"],
    role: { en: "Sound design creation and integration", fr: "Création et intégration du sound design" },
    image: "unmaze.webp",
    still: "unmaze-still.jpg",
    about: {
      en: "Unmaze is a game created by Upian and produced by Arte. Based on the myth of the Minotaur, it is set in a labyrinth where two young boys are trapped. The player must save them by interacting with the light around them. Place your phone in the light to speak to Theseus, or in the shadow to speak to Asterius. The more you help one, the more the other gets lost.",
      fr: "Unmaze est un jeu créé par Upian et produit par Arte. Inspiré du mythe du Minotaure, il se déroule dans un labyrinthe où deux jeunes garçons sont prisonniers. Le joueur doit les sauver en jouant avec la lumière autour de lui. Téléphone à la lumière, on parle à Thésée ; dans l'ombre, à Astérius. Plus on aide l'un, plus l'autre se perd.",
    },
    work: {
      en: "I created every sound in the game and integrated these sounds and the music directly through Unity. With the help of a programmer, we developed a system similar to a middleware like Wwise or FMOD to make everything interactive.",
      fr: "J'ai créé tous les sons du jeu et les ai intégrés, avec la musique, directement dans Unity. Avec l'aide d'un programmeur, nous avons développé un système proche d'un middleware comme Wwise ou FMOD pour que tout soit interactif.",
    },
    videos: ["O9aYBOT0EOQ"],
    tracks: [],
    link: "https://unmaze.arte.tv/",
  },
  {
    id: "the-dawn-of-art",
    title: "The Dawn of Art",
    type: ["sound"],
    role: { en: "Sound design creation and integration", fr: "Création et intégration du sound design" },
    image: "the-dawn-of-art.webp",
    still: "the-dawn-of-art-still.webp",
    about: {
      en: "“Chauvet: The Dawn of Art” is an interactive VR experience which takes us on a journey through the Chauvet Cave and its history. Created by Novelab and Atlas V, produced by Google Arts.",
      fr: "« Chauvet : The Dawn of Art » est une expérience VR interactive qui nous fait voyager dans la grotte Chauvet et son histoire. Créée par Novelab et Atlas V, produite par Google Arts.",
    },
    work: {
      en: "I was in charge of creating all the sounds and integrating them and the music into Unity, as well as handling the entire spatialization aspect for the VR version available on Steam.",
      fr: "J'étais chargé de créer tous les sons et de les intégrer, avec la musique, dans Unity. J'ai aussi géré toute la spatialisation pour la version VR disponible sur Steam.",
    },
    videos: ["QvWLzyFwFJw"],
    tracks: [],
    link: "https://store.steampowered.com/app/1236560/The_Dawn_of_Art/",
  },
  {
    id: "malfosse",
    title: "Malfosse",
    type: ["music"],
    role: { en: "Music composer", fr: "Compositeur" },
    image: "malfosse.webp",
    about: {
      en: "Malfosse is an audio fiction available on Audible. Between 1948 and 1949, a small French village was the site of murders of rare violence. Seventy years later, the case remains a mystery. Thomas Loreau, a court reporter, is determined to solve it and shares his research on social media. After a year of meticulous work, he decides to finally visit the village of Malfosse to uncover the truth. On October 31st, a new investigation begins, but this time with all the latest techniques.",
      fr: "Malfosse est une fiction audio disponible sur Audible. Entre 1948 et 1949, un petit village français est le théâtre de meurtres d'une rare violence. Soixante-dix ans plus tard, l'affaire reste un mystère. Thomas Loreau, chroniqueur judiciaire, est décidé à la résoudre et partage ses recherches sur les réseaux sociaux. Après un an de travail minutieux, il se rend enfin à Malfosse pour découvrir la vérité. Le 31 octobre, une nouvelle enquête commence, cette fois avec les techniques les plus modernes.",
    },
    work: {
      en: "I was in charge of the entire score, creating disturbing and frightening atmospheres. I had complete creative freedom to craft the musical universe of Malfosse and aimed to unsettle the listener's ears while maintaining coherence with the narrative.",
      fr: "J'étais chargé de toute la musique, avec des ambiances dérangeantes et effrayantes. J'ai eu une liberté de création totale pour façonner l'univers musical de Malfosse, et j'ai cherché à troubler l'oreille de l'auditeur tout en restant cohérent avec le récit.",
    },
    videos: ["WDUTdPB_B-k", "HD4dJbH44_c"],
    tracks: [],
    link: "https://www.audible.fr/pd/Malfosse-Livre-Audio/B08G57PRJ4",
  },
  {
    id: "call-me-calamity",
    title: "Call Me Calamity",
    type: ["music"],
    role: { en: "Music composer", fr: "Compositeur" },
    image: "call-me-calamity.webp",
    still: "call-me-calamity-still.webp",
    about: {
      en: "Call Me Calamity is a VR play which takes place in the Wild West and tells the story of the famous Calamity Jane. The spectator is guided by an actress who can control everything in the VR scenes. Created by Tamanoir.",
      fr: "Call Me Calamity est une pièce de théâtre en VR qui se déroule au Far West et raconte l'histoire de la célèbre Calamity Jane. Le spectateur est guidé par une comédienne qui contrôle tout ce qui se passe dans les scènes VR. Créé par Tamanoir.",
    },
    work: {
      en: "I created a score that closely resembles the Wild West and composed it interactively by integrating it via Wwise, so that it could match the flow of the story, guided by the actress playing Calamity. Since each performance is different, I had to compose and structure the music in a way that allows it to always transition smoothly at any moment.",
      fr: "J'ai créé une musique au plus près de l'univers du Far West, composée de façon interactive et intégrée avec Wwise pour suivre le rythme du récit, mené par la comédienne qui joue Calamity. Chaque représentation étant différente, il fallait composer et structurer la musique pour qu'elle puisse s'enchaîner en douceur à tout moment.",
    },
    videos: ["8zrsEo-OjUg"],
    tracks: [{ title: "Farwest", file: "farwest.mp3" }],
    link: "https://www.small-creative.io/fr/projects/call-me-calamity",
  },
  {
    id: "memories-retold",
    title: "11-11 Memories Retold",
    type: ["sound"],
    role: { en: "Sound design creation and integration", fr: "Création et intégration du sound design" },
    image: "memories-retold.webp",
    tall: true,
    about: {
      en: "11-11 Memories Retold is a narrative, multi-platform game made by Digixart, Aardman Studio and Bandai Namco. The game tells the story of a young Canadian photographer and a German technician who find themselves on the front lines during the First World War. It portrays the full horror of war without ever using a weapon.",
      fr: "11-11 Memories Retold est un jeu narratif multiplateforme réalisé par Digixart, Aardman Studio et Bandai Namco. Il raconte l'histoire d'un jeune photographe canadien et d'un technicien allemand qui se retrouvent au front pendant la Première Guerre mondiale. Il montre toute l'horreur de la guerre sans jamais faire utiliser une arme.",
    },
    work: {
      en: "I worked on the sound design creation and integration with the audio team. I was in charge of managing the voices and ambient sounds, as well as the footsteps and material system, using Wwise and Unity.",
      fr: "J'ai travaillé sur la création et l'intégration du sound design avec l'équipe audio. J'étais chargé des voix et des ambiances, ainsi que du système de pas et de matériaux, avec Wwise et Unity.",
    },
    videos: ["wmoW52mQTMA", "Q4i7vFsk4_M"],
    tracks: [],
    link: "https://en.bandainamcoent.eu/11-11-memories-retold/11-11-memories-retold",
  },
  {
    id: "heterotopia",
    title: "Heterotopia",
    type: ["music", "sound"],
    role: { en: "Sound design creation and integration", fr: "Création et intégration du sound design" },
    image: "heterotopia.webp",
    focus: "top",                         // partie du visuel à garder visible : "top", "bottom"...
    still: "heterotopia-still.webp",
    about: {
      en: "Heterotopia is a multiplayer, participatory virtual reality experience that immerses your body in a field of point clouds. The user wears a VR headset and explores within a designated physical area, where spectators can enter and create interactions within the VR space. Created by Tamanoir.",
      fr: "Heterotopia est une expérience de réalité virtuelle participative et multijoueur qui plonge le corps dans un champ de nuages de points. L'utilisateur, casque VR sur la tête, explore une zone physique délimitée où les spectateurs peuvent entrer et créer des interactions dans l'espace virtuel. Créé par Tamanoir.",
    },
    work: {
      en: "I created a contemplative and granular musical and sound universe that reacts to the player's movements using Wwise. By using ethereal analog synthesizers, I aimed to convey the sense of vastness and softness reflected in the visual experience.",
      fr: "J'ai créé avec Wwise un univers musical et sonore contemplatif et granulaire, qui réagit aux mouvements du joueur. Avec des synthétiseurs analogiques éthérés, j'ai cherché à transmettre l'immensité et la douceur de l'expérience visuelle.",
    },
    videos: ["Ab-l32zeJQI"],
    tracks: [],
    link: "",
  },
  {
    id: "semra",
    title: "SEMRA",
    type: ["music"],
    role: { en: "Composer and producer", fr: "Compositeur et producteur" },
    image: "semra.jpg",
    about: {
      en: "Semra is the fortunate meeting of a jazz pianist-rapper, a video game music composer, and a trumpet player-conductor. They are brought together by a shared dream: to combine their skills with the authenticity of simple, accessible music. And for that, what better medium than rap?",
      fr: "Semra, c'est l'heureuse rencontre d'un pianiste de jazz et rappeur, d'un compositeur de musique de jeux vidéo et d'un trompettiste chef d'orchestre. Un rêve commun les réunit : mettre leurs compétences au service d'une musique simple, accessible et authentique. Et pour ça, quoi de mieux que le rap ?",
    },
    work: {
      en: "I handle music creation, mixing and mastering of our tracks, as well as our social media and overall image. On stage, I take care of all the electronic elements using Ableton, a MIDI keyboard, and SPD drum pads.",
      fr: "Je m'occupe de la création musicale, du mixage et du mastering de nos morceaux, ainsi que de nos réseaux sociaux et de notre image. Sur scène, je gère toute la partie électronique avec Ableton, un clavier MIDI et des pads SPD.",
    },
    videos: ["63LnoKCIaEU", "RD13aOlRs7s"],
    tracks: [],
    link: "https://www.instagram.com/semramusic_/",
  },
  {
    id: "ordesa",
    title: "Ordesa",
    type: ["sound"],
    role: { en: "Sound design creation and integration", fr: "Création et intégration du sound design" },
    image: "ordesa.webp",
    still: "ordesa-still.webp",
    about: {
      en: "Ordesa is a new kind of interactive film: a gripping closed-door experience between fantasy cinema and video game. Winner of the Best Mobile Game award at the 2021 Pégases, it was produced by Arte and developed by Novelab.",
      fr: "Ordesa est un film interactif d'un nouveau genre : un huis clos prenant, entre cinéma fantastique et jeu vidéo. Récompensé par le Pégase du meilleur jeu mobile en 2021, il a été produit par Arte et développé par Novelab.",
    },
    work: {
      en: "I worked on sound design and the integration of interactive and spatialized audio directly within Unity. I also handled the implementation of interactive music and the direct sound recordings captured during the shoot.",
      fr: "J'ai travaillé sur le sound design et l'intégration de l'audio interactif et spatialisé directement dans Unity. J'ai aussi intégré la musique interactive et les prises de son direct enregistrées pendant le tournage.",
    },
    videos: ["k933d--urZ8"],
    tracks: [],
    link: "https://ordesa.arte.tv/",
  },
  {
    id: "spirit-sling",
    title: "Spirit Sling",
    type: ["music", "sound"],
    role: { en: "Sound designer and composer", fr: "Sound designer et compositeur" },
    image: "spirit-sling.jpg",
    still: "spirit-sling-still.jpg",
    about: {
      en: "Spirit Sling is an exhilarating multiplayer tabletop mixed reality game where up to four players maneuver mystical creatures across a dynamic gameboard. Using their wit and strategically placed slingshots, players outsmart friends and claim victory in this captivating battle of skill and tactics.",
      fr: "Spirit Sling est un jeu de plateau multijoueur en réalité mixte où jusqu'à quatre joueurs déplacent des créatures mystiques sur un plateau dynamique. Avec de la ruse et des lance-pierres bien placés, on déjoue ses amis pour remporter cette bataille d'adresse et de tactique.",
    },
    work: {
      en: "I created all the sounds and music in the game and integrated them directly in Unity with the help of a programmer. With VR, the challenge on the audio side was also to spatialize and prioritize each interaction, so that players around the stage could both be immersed in the universe and understand what's happening in front of them.",
      fr: "J'ai créé tous les sons et toutes les musiques du jeu, et je les ai intégrés directement dans Unity avec l'aide d'un programmeur. En VR, le défi audio était aussi de spatialiser et de hiérarchiser chaque interaction, pour que les joueurs autour du plateau soient plongés dans l'univers tout en comprenant ce qui se passe devant eux.",
    },
    videos: ["lWEJ0iJJJi4"],
    tracks: [{ title: "Tabletop", file: "tabletop.mp3" }],
    link: "https://novelab.io/project/spirit-sling/",
  },
  {
    id: "tabletop-game-shop",
    title: "Tabletop Game Shop",
    type: ["music"],
    role: { en: "Composer", fr: "Compositeur" },
    image: "tabletop-game-shop.webp",
    about: {
      en: "Tabletop Game Shop is a game in which the player manages their own miniature figurine shop, stocks the shelves, assembles and paints miniatures, competes against customers during game nights, and turns their store into the ultimate geek paradise.",
      fr: "Dans Tabletop Game Shop, le joueur gère sa propre boutique de figurines : il remplit les rayons, assemble et peint des miniatures, affronte ses clients pendant les soirées jeux et transforme son magasin en paradis geek.",
    },
    work: {
      en: "I created a playful piece of music that accompanies players throughout the days and evolves over time based on the store's progress, using Nuendo and FMOD to make it fully interactive.",
      fr: "J'ai créé une musique ludique qui accompagne les joueurs au fil des journées et évolue selon les progrès de la boutique, avec Nuendo et FMOD pour la rendre entièrement interactive.",
    },
    videos: ["49aBwW3tprA", "kviPP6Ukv04"],
    tracks: [
      { title: "GS Main Menu", file: "gs-main-menu.mp3" },
      { title: "GS Day 2", file: "gs-day-2.mp3" },
      { title: "GS Night Day3", file: "gs-night-day3.mp3" },
    ],
    link: "https://store.steampowered.com/app/3524750/Tabletop_Game_Shop_Simulator/",
  },
];

/* ------------------------------------------------------------
   DÉMOS PAR STYLE (page "Demos / Styles")
   project : relie le morceau à un projet ci-dessus (son id)
   link    : ou bien à une adresse externe
   cover   : pochette facultative, dans assets/img (ou assets/img/small)
   ------------------------------------------------------------ */
const GIVAUDAN = { link: "https://guardians-of-memories.givaudan.com/", cover: "cover-givaudan.webp" };

const STYLES = [
  {
    id: "synthwave",
    name: { en: "Synthwave", fr: "Synthwave" },
    tracks: [
      { title: "Spam Main Theme", file: "spam-main-theme.mp3", project: "spam" },
      { title: "Spam Ranked", file: "spam-ranked.mp3", project: "spam" },
      { title: "Spam Tuto", file: "spam-tuto.mp3", project: "spam" },
      { title: "Givaudan Antichambre", file: "givaudan-antichambre.mp3", ...GIVAUDAN },
      { title: "Usine VR", file: "usine-vr.mp3" },
    ],
  },
  {
    id: "ethnic-orchestral",
    name: { en: "Ethnic Orchestral", fr: "Orchestral ethnique" },
    tracks: [
      { title: "Bosco Boss", file: "bosco-boss.mp3" },
      { title: "Bosco Fight", file: "bosco-fight.mp3" },
      { title: "Bosco Forest", file: "bosco-forest.mp3" },
      { title: "Farwest", file: "farwest.mp3", project: "call-me-calamity" },
    ],
  },
  {
    id: "minimalist-piano",
    name: { en: "Minimalist Piano", fr: "Piano minimaliste" },
    tracks: [
      { title: "Lucid Showreel", file: "lucid-showreel.mp3" },
      { title: "Triangle", file: "triangle.mp3", link: "https://www.youtube.com/watch?v=kBtRhvmb81Y", cover: "cover-triangle.webp" },
      { title: "Evapores", file: "evapores.mp3" },
      { title: "Meteo boulot rando", file: "meteo-boulot-rando.mp3", project: "architect-life" },
    ],
  },
  {
    id: "soul-disco",
    name: { en: "Soul / Disco", fr: "Soul / Disco" },
    tracks: [
      { title: "LoveH", file: "loveh.mp3" },
      { title: "Santianino", file: "santianino.mp3" },
      { title: "1895", file: "1895.mp3" },
      { title: "Sunset", file: "sunset.mp3" },
    ],
  },
  {
    id: "rap-pop",
    name: { en: "Rap / Pop", fr: "Rap / Pop" },
    tracks: [
      { title: "Superstar", artist: "SEMRA", file: "superstar.mp3", project: "semra" },
      { title: "Coucou C'est Moi", artist: "SEMRA", file: "coucou-c-est-moi.mp3", project: "semra" },
      { title: "Opening", artist: "SEMRA", file: "opening.mp3", project: "semra" },
      { title: "Magicobus", artist: "SEMRA", file: "magicobus.mp3", project: "semra" },
      { title: "Swipe", artist: "SEMRA", file: "swipe.mp3", project: "semra" },
    ],
  },
  {
    id: "electro",
    name: { en: "Electro", fr: "Électro" },
    tracks: [
      { title: "TRD", file: "trd.mp3" },
      { title: "Lpee prod", file: "lpee-prod.mp3" },
      { title: "Sale Nuit", file: "sale-nuit.mp3" },
    ],
  },
  {
    id: "electro-rock",
    name: { en: "Electro / Rock", fr: "Électro / Rock" },
    tracks: [
      { title: "M", file: "m.mp3", project: "mxgp-26" },
      { title: "GP VI", file: "gp-vi.mp3", project: "mxgp-26" },
      { title: "Rider Reveal", file: "rider-reveal.mp3", project: "mxgp-26" },
    ],
  },
  {
    id: "cozy",
    name: { en: "Cozy Music", fr: "Musique cosy" },
    tracks: [
      { title: "Architect Life (Main Theme)", file: "architect-life-main-theme.mp3", project: "architect-life" },
      { title: "Nature vivante", file: "nature-vivante.mp3", project: "architect-life" },
      { title: "GS Day 2", file: "gs-day-2.mp3", project: "tabletop-game-shop" },
      { title: "GS Night Day3", file: "gs-night-day3.mp3", project: "tabletop-game-shop" },
      { title: "Givaudan Paris", file: "givaudan-paris.mp3", ...GIVAUDAN },
      { title: "Givaudan Méditerranée", file: "givaudan-mediterranee.mp3", ...GIVAUDAN },
    ],
  },
  {
    id: "commercial",
    name: { en: "Commercial", fr: "Publicité" },
    tracks: [
      { title: "Novelab Commercial", file: "novelab-commercial.mp3" },
      { title: "Rewind 2021", file: "rewind-2021.mp3", link: "https://www.youtube.com/watch?v=6ylb5AKIepc&t=60s" },
      { title: "Rewind 2024", file: "rewind-2024.mp3", link: "https://www.youtube.com/watch?v=lWo7Xx6nj28" },
      { title: "Rewind 2020", file: "rewind-2020.mp3", link: "https://www.youtube.com/watch?v=Vdpc2m3rQ6k" },
      { title: "Airbus Commercial", file: "airbus-commercial.mp3" },
    ],
  },
  {
    id: "electro-orchestral",
    name: { en: "Electro Orchestral", fr: "Électro orchestral" },
    tracks: [
      { title: "Demeter", file: "demeter.mp3", project: "demeter" },
      { title: "Atalante Crash", file: "atalante-crash.mp3", project: "demeter" },
      { title: "Corruption", file: "corruption.mp3", project: "demeter" },
      { title: "Stellar", file: "stellar.mp3" },
    ],
  },
  {
    id: "industrial-pop",
    name: { en: "Industrial Pop", fr: "Pop industrielle" },
    tracks: [
      { title: "Mome", file: "mome.mp3" },
      { title: "4Feet", file: "4feet.mp3", project: "4-feet-high" },
      { title: "Novelab Rewind", file: "rewind-2024.mp3" },
      { title: "Boulevard", file: "boulevard.mp3" },
      { title: "Reves", file: "reves.mp3", project: "4-feet-high" },
    ],
  },
  {
    id: "horror",
    name: { en: "Horror", fr: "Horreur" },
    tracks: [
      { title: "Menu", file: "menu.mp3", project: "invokyr" },
      { title: "Rituel", file: "rituel.mp3", project: "invokyr" },
      { title: "Gamesroom", file: "gamesroom.mp3", project: "invokyr" },
      { title: "Thème principal", file: "theme-principal.mp3", project: "malfosse" },
      { title: "Dénouement final", file: "denouement-final.mp3", project: "malfosse" },
      { title: "Offrande", file: "offrande.mp3", project: "malfosse" },
      { title: "La chasse", file: "la-chasse.mp3", project: "malfosse" },
      { title: "Initiation satanique", file: "initiation-satanique.mp3", project: "malfosse" },
      { title: "Infiltration", file: "infiltration.mp3", project: "malfosse" },
    ],
  },
  {
    id: "playful",
    name: { en: "Playful Music", fr: "Musique ludique" },
    tracks: [
      { title: "Spirit Sling (Main Theme)", file: "spirit-sling-main-theme.mp3", project: "spirit-sling" },
      { title: "Givaudan Raffinage", file: "givaudan-raffinage.mp3", ...GIVAUDAN },
      { title: "GS Main Menu", file: "gs-main-menu.mp3", project: "tabletop-game-shop" },
      { title: "Horizon", file: "horizon.mp3", link: "https://novelab.io/project/goetia-academy/" },
    ],
  },
  {
    id: "remix",
    name: { en: "Remix (bonus)", fr: "Remix (bonus)" },
    tracks: [
      { title: "Gerudo Valley (remix)", file: "gerudo-valley-remix.mp3", cover: "cover-gerudo.webp" },
      { title: "Delfino Plaza (remix)", file: "delfino-plaza-remix.mp3", cover: "cover-delfino.webp" },
      { title: "Animal Crossing (remix)", file: "animal-crossing-remix.mp3", cover: "cover-animal-crossing.webp" },
      { title: "OSS 117 (remix)", file: "oss-117-remix.mp3", cover: "cover-oss117.webp" },
      { title: "FF7 Jenova (remix)", file: "ff7-jenova-remix.mp3", cover: "cover-ff7.webp" },
    ],
  },
];
