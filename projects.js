// ==========================================================================
//  PROJECT INFORMATION  --  edit this file to update the lightbox content.
//  Replace every [bracketed] item. Images: use a web address or a file path
//  like "images/naviguntion-1.jpg" (put the files in an "images" folder).
// ==========================================================================
const PROJECTS = {

  "2d-hack-n-slash": {
    number: "01", title: "2D Hack n Slash Prototype", field: "Game Design / Development",
    year: "2023",
    course: "Not created for a class, but independently.",
    collaboration: "Solo-game design, game development, programming.",
    media: "Unity, C#, 2D, Pixel Art",
    link: { url: "https://troublecub-games.itch.io/two-little-wounds", label: "View on itch.io" },
    synopsis: `This project was created to assess if the story and combat of my dream game that is in production would be well-received by the public. I have always loved fantasy, specifically the dark and gritty Transylvanian era. I wanted to create a game that put players in the shoes of powerful monster hunters that had to deal with a variety of dangerous and mysterious creatures from the gothic era, such as werewolves and vampires. The game allows you to play as one of two monster hunters. One is a solider that uses a broadsword, and the other is an archer. The player must defeat different creatures and bosses to complete a contract that they have accepted by the mayor of a troubled town.`,
    images: [
      { src: "imgs/1.jpg", alt: "Two Little Wounds boss interface" },
      { src: "imgs/demo.jpg", alt: "Two Little Wounds screenshot 3" },
      { src: "imgs/uiexample.jpg", alt: "Two Little Wounds gameplay" },
      { src: "imgs/tlw-combat-sketch.jpg", alt: "Two Little Wounds screenshot 3" }
    ]
  },

  "vrxplorer-submerged": {
    number: "02", title: "VRxplorer-Submerged", field: "VR / Game Design / Development",
    year: "2024",
    course: "UMGC: CMST 330 Virtual Reality Design I",
    collaboration: "Solo - game design, game development, programming",
    media: "Unity, Oculus, AR/VR, 3D",
    link: { url: "https://troublecub-games.itch.io/vrexplorer-submerged", label: "View on itch.io" },
    synopsis: "This project was meant to provide an immersive and surreal experience to the users of exploring the ocean floor as a diver. The player would get swim through an underwater cave, interact with fauna and sea life, and learn educational facts regarding the ocean. The player will also come to a open clearing with trash that has been dumped and a underwater oil pipe that is leaking oil. The player is prompted to do their part to help the ecosystem by disposing of the trash and closing the oil pipe at the valve handwheel to stop the leak.",
    images: [
      { src: "https://louiswhitmorejr.me/images/VRxplorerSS2.png", alt: "VRxplorer-Submerged underwater scene" },
      { src: "https://louiswhitmorejr.me/images/VRxplorer-SubmergedCover_sc.jpg", alt: "VRxplorer-Submerged cover art" },
      { src: "imgs/VRxplorerSS1.png", alt: "VRxplorer-Submerged screenshot 3" }
    ]
  },

  "naviguntion": {
    number: "03", title: "NaviGuntion", field: "Game Design / Development",
    year: "2025",
    course: "UMGC: CMST 315 Game Design I",
    collaboration: "Solo - game design, game development, programming",
    media: "Unity, C#, 3D",
    link: { url: "https://troublecub-games.itch.io/naviguntion", label: "View on itch.io" },
    synopsis: "This is a 3D car arena battle game where cars crash into one another and fire projectiles. I was inspired to create this by one of my beloved games as a child called Twisted Metal. Players can accelerate, ram, and launch off of ramps around a stadium arena as a shrinking field of rivals tries to destroy your car. Players can pick up arena power-ups to unlock missiles and be the last car standing. I wanted to create an arena-based game that a player could jump in, drive a fast car, and have chaotic fun without requiring too much strategic thought.",
    images: [
      { src: "imgs/naviguntion_lg.png", alt: "NaviGuntion screenshot 1" },
      { src: "imgs/ngss1.png", alt: "NaviGuntion screenshot 2" },
      { src: "imgs/ngss2.png", alt: "NaviGuntion screenshot 3" }
    ]
  },

  "mythweaver-interactive": {
    number: "04", title: "Mythweaver Interactive", field: "Web Design",
    year: "2026",
    course: "UMGC: CMST 385 Principles of Web Design and Technology I",
    collaboration: "Solo - Front End Developer, Web Designer",
    media: "HTML5, CSS3",
    link: { url: "https://lwhitmorej.github.io/mythweaver-interactive/index.html", label: "Visit the website" },
    synopsis: "This is a multi-page website for a fictional software developer studio that covers the studios projects, services, about, and contact form. For this project in CMST 385, I was free to build any site that I wanted to, so I chose to act as though a software development studio had hired me to build them a website to increase their visibility and promote their upcoming game, Dragonspire Portal. In addition to this project being a learning experience in HTML and CSS, it was beneficial for me personally as I have my own development company that I want to get up and running to build games and other media.",
    images: [
      { src: "https://louiswhitmorejr.me/images/mythweaver.jpg", alt: "Mythweaver Interactive website" },
      { src: "imgs/migamesss.png", alt: "Mythweaver Interactive screenshot 2" },
      { src: "imgs/miservicesss.png", alt: "Mythweaver Interactive screenshot 3" }
    ]
  },

  "web-design-resource-hub": {
    number: "05", title: "Web Design Resource Hub", field: "Web Design",
    year: "2026",
    course: "UMGC: CMST 387 Principles of Web Design and Technology III",
    collaboration: "Solo - Front End Developer, Web Designer",
    media: "HTML5, CSS3, JavaScript, Accessibility",
    link: { url: "https://lwhitmorej.github.io/web-resource-hub/index.html", label: "Visit the website" },
    synopsis: "This website acts as a resource for myself or others when designing websites that are responsive, accessible, and inclusive. Viewers can click on each topic of web design for a definition of the element, why it's needed, and examples of how it is used. Each topic also includes additional reliable web resources viewers could navigate to for specific searches or more information. The main topics include user experience design, accessibility & inclusive design, web application security, web optimization, and responsive web design.",
    images: [
      { src: "imgs/resourcehub.png", alt: "Web Design Resource Hub screenshot 1" },
      { src: "imgs/resourcehubss2.png", alt: "Web Design Resource Hub screenshot 2" },
      { src: "imgs/resourcehubss3.png", alt: "Web Design Resource Hub screenshot 3" }
    ]
  },

  "css-preprocessing": {
    number: "06", title: "CSS Preprocessing Learning Project", field: "Web Design",
    year: "2026",
    course: "UMGC: CMST 386 Principles of Web Design and Technology II",
    collaboration: "Solo - Front End Developer",
    media: "HTML, SCSS, Responsive Design, JavaScript",
    link: { url: "https://lwhitmorej.github.io/css-preprocessing/preprocessing.html", label: "Visit the website" },
    synopsis: "This website is designed to demonstrate how to use CSS preprocessing using SASS to make styling a website more efficient. The website explains the differences between client-side and server-side preprocessing, and provides examples of SASS features such as variables, mixins, nesting, operators, and functions. I included examples from my own SCSS stylesheet to show how these features can be implemented in an actual project. The website shows viewers that CSS preprocessing can improve the organization, readability, and maintainablity of a website which makes the development smoother. ",
    images: [
      { src: "imgs/386proj3.png", alt: "CSS Preprocessing project" },
      { src: "imgs/cssprocessingss1.png", alt: "CSS Preprocessing screenshot 2" },
      { src: "imgs/cssprocessingss2.png", alt: "CSS Preprocessing screenshot 3" }
    ]
  },

  "ineedhelp": {
    number: "07", title: "ineedhelp", field: "UI / UX Design",
    year: "2024",
    course: "UMGC: CMST 308 User Experience and Interface Design",
    collaboration: "Solo",
    media: "Figma, Storyboarding, UX",
    link: { url: "https://www.figma.com/design/BR9w39NB2wNzKY5tRZCSY2/Ineedhelp?node-id=0-1&t=jIidUCUnvnjsvb9H-1", label: "[Link to Figma prototype]" },
    synopsis: "This prototype I created was for ineedhelp, an application that provides immediate assistance to users who are highly stressed, overburdened, or experiencing suicidal thoughts. This application is powered by OpenAI, as an AI virtual assistant will have the ability to understand what the user says, formulate responses of care and understanding, and transfer the users to on-call, real-life counselors and therapists to help users who may be suicidal. The goals of this application were to lower the suicide rate of young men and women ages 15-39, provide reflief to users suffering from depression, and indirectly promote suicide hotlines and mental support groups.",
    images: [
      { src: "imgs/ineedhelp1.png", alt: "ineedhelp wireframe" },
      { src: "https://louiswhitmorejr.me/images/ineedhelp-home_sc.jpg", alt: "ineedhelp home screen mockup" },
      { src: "imgs/StoryboardingProj2v2.png", alt: "ineedhelp screenshot 3" },
      { src: "imgs/ineedhelp2.png", alt: "ineedhelp screenshot 3" },
    ]
  },

  "game-ui": {
    number: "08", title: "Game UI", field: "UI / UX Design, Game Development",
    year: "2023",
    course: "Not created for class",
    collaboration: "Solo - artist, UI/UX designer",
    media: "Unity, Asperite",
    link: { url: "https://louiswhitmorejr.me/uiux", label: "Visit the website" },
    synopsis: "I have created HUD systems for my created game projects, pause menus, in-game tutorial text boxes, and a design for a digital book prototype. In my 2D action & hack-n-slash demo, I created the simple design for the player health, the boss name and health bars, and the character select screen. For another game I developed, I created the pause menu and in-game tutorial text box designed to teach mechanics to players in-game. For another project, I designed a full-screen design for a book that mimics a choose-your-own-adventure prototype using custom type and page-style framing.",
    images: [
      { src: "https://louiswhitmorejr.me/images/tlw-ui-boss_sc.jpg", alt: "Two Little Wounds boss HUD" },
      { src: "https://louiswhitmorejr.me/images/exiled-ui-pause_sc.jpg", alt: "Exiled pause menu" },
      { src: "https://louiswhitmorejr.me/images/conjurers-ui_sc.jpg", alt: "Conjurer's Collusion storybook UI" },
      { src: "imgs/exiled-ui-tutorial_sc.jpg", alt: "Exiled pause menu" },
    ]
  },

  "wireframes": {
    number: "09", title: "Wireframes", field: "UI / UX Design",
    year: "2024, 2025, 2026",
    course: "UMGC: CMST 308, 385, 386. WDDE 495 Web and Digital Design Capstone",
    collaboration: "Solo",
    media: "Figma",
    link: { url: "https://louiswhitmorejr.me/uiux", label: "Visit the website" },
    synopsis: "These are wireframes created for multiple web projects that were then turned into full prototypes or websites.",
    images: [
      { src: "https://louiswhitmorejr.me/images/HomePage_sc.png", alt: "Portfolio homepage wireframe" },
      { src: "https://louiswhitmorejr.me/images/ineedhelp-wireframe_sc.jpg", alt: "ineedhelp wireframe" },
      { src: "imgs/ContactPage.png", alt: "Wireframes screenshot 3" },
      { src: "imgs/PortfolioStoryboard.png", alt: "Wireframes screenshot 3" },
    ]
  }

};
