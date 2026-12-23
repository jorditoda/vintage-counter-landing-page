export const locales = ["en", "es", "ca"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ca: "Català",
};

export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  ca: "ca_ES",
};

export const homePath = (locale: Locale) =>
  locale === "en" ? "/" : `/${locale}/`;

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.yapplic.vintage_counter";

/** The referrer makes visits from this site show up apart in Play Console. */
export const playLink = (locale: Locale) => {
  const referrer = new URLSearchParams({
    utm_source: "vintagecounter.yapplic.com",
    utm_medium: "web",
    utm_campaign: `landing_${locale}`,
  });
  return `${PLAY_URL}&hl=${locale}&referrer=${encodeURIComponent(referrer.toString())}`;
};

export const playUrl = PLAY_URL;
export const contactEmail = "info@yapplic.com";

export type Content = {
  title: string;
  description: string;
  appName: string;
  headline: string;
  intro: string;
  download: string;
  freeNote: string;
  tryIt: string;
  countLabel: string;
  clickLabel: string;
  reset: string;
  usesTitle: string;
  uses: { count: string; title: string; text: string }[];
  usesMore: string;
  howTitle: string;
  how: { title: string; text: string }[];
  screenshotAlt: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  closingText: string;
  nav: { uses: string; how: string; faq: string };
  languageLabel: string;
  footer: {
    privacy: string;
    terms: string;
    cookies: string;
    contact: string;
    more: string;
  };
};

export const content: Record<Locale, Content> = {
  en: {
    title: "Tally Counter App: Free Vintage Clicker for Android",
    description:
      "A free tally counter for Android with a vintage look. Tap to add one and count laps, stitches, people or reps. Try the clicker right on the page.",
    appName: "Tally Counter: Vintage Clicker",
    headline: "The classic tally counter, on your phone",
    intro:
      "Tap the button and the number goes up by one. Count laps, stitches, people or reps without losing track.",
    download: "Get it on Google Play",
    freeNote: "Free, with ads. For Android.",
    tryIt: "Try it: press the button",
    countLabel: "Count",
    clickLabel: "Click: add one",
    reset: "Reset",
    usesTitle: "What people count with a hand clicker",
    uses: [
      {
        count: "0042",
        title: "Laps",
        text: "Running, swimming or cycling. One tap each time you cross the line.",
      },
      {
        count: "0128",
        title: "Stitches and rows",
        text: "Use it as a row counter for knitting and crochet, so you can look away from your work.",
      },
      {
        count: "0073",
        title: "People",
        text: "A people counter for a door, an event or a room with limited capacity.",
      },
      {
        count: "0015",
        title: "Reps and sets",
        text: "Keep the phone next to the mat and tap at the end of each one.",
      },
    ],
    usesMore: "It also works for game scores, cars, birds or boxes in stock.",
    howTitle: "One button, and you hear every count",
    how: [
      {
        title: "Tap CLICK to add one",
        text: "Each tap plays a mechanical click and gives a light vibration, so you know it counted.",
      },
      {
        title: "Read it at a glance",
        text: "Four big number wheels, like the metal counters. Past 9999 it adds another one.",
      },
      {
        title: "Start again from zero",
        text: "The button under CLICK sets the counter back to 0000. In the app it reads “Reiniciar”, Spanish for reset.",
      },
    ],
    screenshotAlt:
      "The Vintage Counter app on an Android phone, showing the number 1234 above a round CLICK button",
    faqTitle: "Before you install it",
    faq: [
      {
        q: "Is the tally counter free?",
        a: "Yes. The app is free and shows ads. There is nothing to buy.",
      },
      {
        q: "Does it save the count when I close the app?",
        a: "No. If you close the app, the counter goes back to zero. Write the number down if you need to keep it.",
      },
      {
        q: "Can I subtract or run several counters at once?",
        a: "No. There is one counter, and it only adds. You can reset it to zero whenever you like.",
      },
      {
        q: "Does it work without a connection?",
        a: "Yes, you can count offline. The connection is only used for ads.",
      },
      {
        q: "Is there an iPhone version?",
        a: "Not at the moment. It is only available for Android, on Google Play.",
      },
    ],
    closingTitle: "Got something to count?",
    closingText: "Install it, open it and tap. There is no account to create.",
    nav: { uses: "Uses", how: "How it works", faq: "Questions" },
    languageLabel: "Language",
    footer: {
      privacy: "Privacy policy",
      terms: "Terms and conditions",
      cookies: "Cookies policy",
      contact: "Contact",
      more: "More apps by Yapplic",
    },
  },
  es: {
    title: "Contador de clics manual y retro para Android, gratis",
    description:
      "Contador manual gratis para Android con aspecto retro. Toca para sumar uno y cuenta vueltas, puntos, personas o series. Pruébalo en la misma página.",
    appName: "Contador de clics manual retro",
    headline: "El contador de clics de toda la vida, en tu móvil",
    intro:
      "Toca el botón y el número sube de uno en uno. Cuenta vueltas, puntos, personas o series sin perder la cuenta.",
    download: "Descargar en Google Play",
    freeNote: "Gratis, con anuncios. Para Android.",
    tryIt: "Pruébalo: pulsa el botón",
    countLabel: "Cuenta",
    clickLabel: "Click: sumar uno",
    reset: "Reiniciar",
    usesTitle: "Qué se cuenta con un contador manual",
    uses: [
      {
        count: "0042",
        title: "Vueltas",
        text: "Corriendo, nadando o en bici. Un toque cada vez que pasas por la meta.",
      },
      {
        count: "0128",
        title: "Puntos de ganchillo",
        text: "Úsalo como contador de filas y de puntos, también para tejer con dos agujas.",
      },
      {
        count: "0073",
        title: "Personas",
        text: "Un contador de personas para una puerta, un evento o una sala con aforo.",
      },
      {
        count: "0015",
        title: "Series y repeticiones",
        text: "Deja el móvil junto a la esterilla y toca al acabar cada una.",
      },
    ],
    usesMore:
      "También sirve para los puntos de una partida, coches, pájaros o cajas del almacén.",
    howTitle: "Un solo botón, y cada clic se oye",
    how: [
      {
        title: "Toca CLICK para sumar uno",
        text: "Cada toque suena como un contador mecánico y da una vibración suave, así sabes que ha contado.",
      },
      {
        title: "Léelo de un vistazo",
        text: "Cuatro ruedas con números grandes, como los contadores de metal. Al pasar de 9999 añade otra.",
      },
      {
        title: "Vuelve a empezar de cero",
        text: "El botón «Reiniciar» deja el contador en 0000.",
      },
    ],
    screenshotAlt:
      "La app Vintage Counter en un móvil Android, con el número 1234 sobre un botón redondo que dice CLICK",
    faqTitle: "Antes de instalarla",
    faq: [
      {
        q: "¿El contador es gratis?",
        a: "Sí. La app es gratis y muestra anuncios. No hay nada que comprar.",
      },
      {
        q: "¿Guarda la cuenta al cerrar la app?",
        a: "No. Si cierras la app, el contador vuelve a cero. Apunta el número si lo necesitas después.",
      },
      {
        q: "¿Puedo restar o llevar varios contadores a la vez?",
        a: "No. Hay un solo contador y solo suma. Puedes ponerlo a cero cuando quieras.",
      },
      {
        q: "¿Funciona sin conexión?",
        a: "Sí, puedes contar sin conexión. Internet solo se usa para los anuncios.",
      },
      {
        q: "¿Hay versión para iPhone?",
        a: "Por ahora no. Solo está disponible para Android, en Google Play.",
      },
    ],
    closingTitle: "¿Tienes algo que contar?",
    closingText: "Instálalo, ábrelo y toca. No hay que crear ninguna cuenta.",
    nav: { uses: "Usos", how: "Cómo funciona", faq: "Preguntas" },
    languageLabel: "Idioma",
    footer: {
      privacy: "Privacidad (en inglés)",
      terms: "Condiciones (en inglés)",
      cookies: "Cookies (en inglés)",
      contact: "Contacto",
      more: "Más apps de Yapplic",
    },
  },
  ca: {
    title: "Comptador de clics manual i retro per a Android, gratis",
    description:
      "Comptador manual gratuït per a Android amb aspecte retro. Toca per sumar-ne un i compta voltes, punts, persones o sèries. Prova'l a la mateixa pàgina.",
    appName: "Comptador de clics vintage",
    headline: "El comptador de clics de tota la vida, al mòbil",
    intro:
      "Toca el botó i el número puja d'un en un. Compta voltes, punts, persones o sèries sense perdre el compte.",
    download: "Baixa-la a Google Play",
    freeNote: "Gratuïta, amb anuncis. Per a Android.",
    tryIt: "Prova'l: prem el botó",
    countLabel: "Compte",
    clickLabel: "Click: suma'n un",
    reset: "Reinicia",
    usesTitle: "Què es compta amb un comptador manual",
    uses: [
      {
        count: "0042",
        title: "Voltes",
        text: "Corrent, nedant o en bici. Un toc cada vegada que passes per la meta.",
      },
      {
        count: "0128",
        title: "Punts de ganxet",
        text: "Fes-lo servir com a comptador de files i de punts, també per fer mitja.",
      },
      {
        count: "0073",
        title: "Persones",
        text: "Un comptador de persones per a una porta, un acte o una sala amb aforament.",
      },
      {
        count: "0015",
        title: "Sèries i repeticions",
        text: "Deixa el mòbil al costat de la màrfega i toca en acabar cadascuna.",
      },
    ],
    usesMore:
      "També serveix per als punts d'una partida, cotxes, ocells o caixes del magatzem.",
    howTitle: "Un sol botó, i cada clic se sent",
    how: [
      {
        title: "Toca CLICK per sumar-ne un",
        text: "Cada toc sona com un comptador mecànic i fa una vibració suau, així saps que ha comptat.",
      },
      {
        title: "Llegeix-lo d'un cop d'ull",
        text: "Quatre rodes amb números grans, com els comptadors de metall. Quan passa de 9999 n'afegeix una altra.",
      },
      {
        title: "Torna a començar de zero",
        text: "El botó de sota deixa el comptador a 0000. A l'app hi diu «Reiniciar», en castellà.",
      },
    ],
    screenshotAlt:
      "L'app Vintage Counter en un mòbil Android, amb el número 1234 damunt d'un botó rodó que diu CLICK",
    faqTitle: "Abans d'instal·lar-la",
    faq: [
      {
        q: "El comptador és gratuït?",
        a: "Sí. L'app és gratuïta i mostra anuncis. No hi ha res per comprar.",
      },
      {
        q: "Desa el compte quan tanco l'app?",
        a: "No. Si tanques l'app, el comptador torna a zero. Apunta't el número si el necessites després.",
      },
      {
        q: "Puc restar o portar uns quants comptadors alhora?",
        a: "No. Hi ha un sol comptador i només suma. El pots posar a zero quan vulguis.",
      },
      {
        q: "Funciona sense connexió?",
        a: "Sí, pots comptar sense connexió. Internet només es fa servir per als anuncis.",
      },
      {
        q: "Hi ha versió per a iPhone?",
        a: "De moment no. Només està disponible per a Android, a Google Play.",
      },
    ],
    closingTitle: "Tens res per comptar?",
    closingText:
      "Instal·la-la, obre-la i toca. No cal crear cap compte d'usuari.",
    nav: { uses: "Usos", how: "Com funciona", faq: "Preguntes" },
    languageLabel: "Idioma",
    footer: {
      privacy: "Privacitat (en anglès)",
      terms: "Condicions (en anglès)",
      cookies: "Galetes (en anglès)",
      contact: "Contacte",
      more: "Més apps de Yapplic",
    },
  },
};
