export const shop = {
  name: "Color Print Roman",
  tagline: "Aducem culoare în viața ta.",
  phoneDisplay: "0753 581 170",
  phoneTel: "+40753581170",
  email: "colorprint_roman@yahoo.com",
  facebook: "https://www.facebook.com/colorprintroman",
  street: "Str. Roman Mușat nr. 21",
  city: "Roman, jud. Neamț",
  landmark: "Lângă Biblioteca Municipală și Farmacia 32",
  hours: [
    { days: "Luni – Vineri", time: "08:00 – 18:00" },
    { days: "Sâmbătă", time: "09:00 – 13:00" },
    { days: "Duminică", time: "Închis" },
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=Strada+Roman+Musat+21+Roman+Neamt",
} as const;

export type CatalogItem = {
  slug: string;
  name: string;
  body: string;
};

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  imageAlt: string;
  items: CatalogItem[];
};

export const services: Service[] = [
  {
    slug: "tipar-digital",
    title: "Tipar digital și offset",
    kicker: "Tiraje mici și mari",
    summary:
      "De la o coală până la un catalog. Digitalul e rapid pe serii mici; offsetul coboară costul când tirajul crește.",
    image: "/media/work-2.jpg",
    imageAlt: "Mașină de tipar digital Konica Minolta AccurioPress",
    items: [
      {
        slug: "copiere-si-imprimare",
        name: "Copiere și imprimare",
        body: "Alb-negru sau color, serii mici și medii, de la documente la materiale de prezentare.",
      },
      {
        slug: "flyere-si-pliante",
        name: "Flyere și pliante",
        body: "Cel mai scurt drum de la o ofertă la stradă. Pliantul are una sau mai multe îndoituri; flyerul stă întins.",
      },
      {
        slug: "carti-de-vizita",
        name: "Cărți de vizită",
        body: "O față sau două, carton simplu sau special, laminare, lac selectiv. Prima impresie, pe un dreptunghi de carton.",
      },
      {
        slug: "mape-de-prezentare",
        name: "Mape de prezentare",
        body: "Carton 300 g/mp, mat sau lucios. Clienții aleg de obicei matul: mai rigid, ține mai bine în timp.",
      },
      {
        slug: "brosuri-si-reviste",
        name: "Broșuri și reviste",
        body: "Capsă, broșare sau spirală. Meniuri, cataloage, prezentări de companie. Plastifierea de copertă e opțională.",
      },
      {
        slug: "afise-si-calendare",
        name: "Afișe și calendare",
        body: "Afișe pentru eveniment sau loc. Calendare de buzunar, birou sau perete — un an de prezență pe un perete.",
      },
      {
        slug: "formulare-autocopiative",
        name: "Formulare autocopiative",
        body: "Ideal pentru facturi, avize, comenzi și procese-verbale. Obții mai multe exemplare completate simultan, fără indigo.",
      },
      {
        slug: "plase-cad",
        name: "Plase CAD",
        body: "Plot pentru planuri de arhitectură, A4 până la A0+. Tăiere la format, împăturire, îndosariere.",
      },
      {
        slug: "scanare-si-finisare",
        name: "Scanare și finisare",
        body: "Scanăm documente, cărți, planșe și cataloage. Îndosariere, plastifiere, capsare și tăiere pentru un aspect profesional.",
      },
    ],
  },
  {
    slug: "print-mari-dimensiuni",
    title: "Print de mari dimensiuni",
    kicker: "Reclame care se văd de departe",
    summary:
      "Producem bannere, mesh și autocolante pentru fațade, vitrine și panouri publicitare, cu materiale alese pentru fiecare tip de expunere.",
    image: "/media/hero-press.jpg",
    imageAlt: "Plotter Mimaki pentru print de mari dimensiuni",
    items: [
      {
        slug: "banner-frontlit",
        name: "Banner frontlit",
        body: "Pânză de poliester, alb mat, luminată din față. Panouri mari afară și print de rezoluție bună în interior.",
      },
      {
        slug: "banner-blockout",
        name: "Banner blockout",
        body: "Trei straturi, miez negru, opac, printabil pe ambele fețe. Steaguri, panouri stradale, billboard.",
      },
      {
        slug: "banner-backlit",
        name: "Banner backlit",
        body: "Se aprinde din spate: casete luminoase, lightbox, display iluminat.",
      },
      {
        slug: "mesh",
        name: "Mesh",
        body: "Perforat, lasă vântul și lumina să treacă. Pentru fațade, unde un banner plin ar trage prea tare.",
      },
      {
        slug: "autocolante",
        name: "Autocolante",
        body: "Personalizate sau colorate în masă și decupate. Pentru geam, mașină, panou.",
      },
      {
        slug: "window-graphic",
        name: "Window graphic",
        body: "Folie one-way vision: grafică pe geam, vedere din interior. Și folie tip sablare, când vrei discret.",
      },
    ],
  },
  {
    slug: "produse-promotionale",
    title: "Produse promoționale",
    kicker: "Obiecte care circulă",
    summary: "Pixul, agenda și tricoul duc numele firmei mai departe decât un flyer lăsat pe masă.",
    image: "/media/produse-promotionale.jpeg",
    imageAlt: "Agendă, pix și tricou personalizate cu logo, plus flyer",
    items: [
      {
        slug: "pixuri",
        name: "Pixuri",
        body: "Serii pentru târg, recepție sau kit de bun venit. Gravură sau print, după material.",
      },
      {
        slug: "notebook-uri-si-agende",
        name: "Notebook-uri și agende",
        body: "Coperți personalizate pentru echipe, clienți sau conferințe.",
      },
      {
        slug: "brelocuri",
        name: "Brelocuri",
        body: "Mici, ținute în buzunar. Utile când campania trebuie să rămână la îndemână.",
      },
      {
        slug: "tricouri-veste-geci",
        name: "Tricouri, veste, geci",
        body: "Pentru echipe, evenimente și uniforme lejere. Personalizare pe textil.",
      },
      {
        slug: "sapca",
        name: "Șapcă",
        body: "Șapcă personalizată cu broderie sau print. Ideală pentru evenimente, echipe și promoții.",
      },
      {
        slug: "stickere",
        name: "Stickere",
        body: "Stickere personalizate cu logo, mesaj sau design. Ușor de aplicat pe laptop, geam, cutii sau alte suprafețe.",
      },
    ],
  },
  {
    slug: "cadouri-personalizate",
    title: "Cadouri personalizate",
    kicker: "Pentru oameni, nu doar pentru brand",
    summary:
      "Căni, magneți, ardezie, tablouri canvas, puzzle, perne, brelocuri. Cadoul de firmă sau de eveniment, făcut pe comandă.",
    image: "/media/cadouri-personalizate.jpeg",
    imageAlt: "Căni, piatră de ardezie, puzzle, magneți și insigne personalizate",
    items: [
      {
        slug: "cani",
        name: "Căni",
        body: "Pentru birou sau pentru un eveniment. Un obiect care se folosește, nu se aruncă în sertar.",
      },
      {
        slug: "magneti",
        name: "Magneți",
        body: "Mici, de frigider sau de promoție. Buni când mesajul trebuie să rămână la vedere.",
      },
      {
        slug: "pietre-de-ardezie",
        name: "Pietre de ardezie",
        body: "Suport mai greu, mai puțin „plastic”. Pentru cadouri care trebuie să se simtă solide.",
      },
      {
        slug: "tablouri-canvas",
        name: "Tablouri Canvas",
        body: "Imprimare pe canvas în formatele A4, A3, A2, A1 și A0. Fotografii, ilustrații și reproduceri gata de expus.",
      },
      {
        slug: "tricouri",
        name: "Tricouri",
        body: "Și în zona de cadou, nu doar de uniformă: echipe, nunți, echipe de proiect.",
      },
      {
        slug: "mape-plusate",
        name: "Mape plusate",
        body: "Mape elegante pentru diplome, certificate, legitimații și documente oficiale. Disponibile în diverse culori și formate.",
      },
      {
        slug: "insigne-personalizate",
        name: "Insigne personalizate",
        body: "Insigne rotunde personalizate cu logo, fotografie sau mesaj.",
      },
      {
        slug: "brelocuri-personalizate",
        name: "Brelocuri personalizate",
        body: "Brelocuri foto sau din lemn gravate, personalizate cu imagini, nume, logo-uri sau mesaje speciale.",
      },
      {
        slug: "cocarde-personalizate",
        name: "Cocarde personalizate",
        body: "Cocarde pentru absolvire, concursuri, evenimente și ceremonii, personalizate cu text, logo sau culorile dorite.",
      },
    ],
  },
  {
    slug: "sisteme-de-afisare",
    title: "Sisteme de afișare",
    kicker: "Standul care se montează dimineața",
    summary:
      "Roll-up, people stopper, casete luminoase și litere volumetrice, recepție sau magazin. Grafica se schimbă, sistemul rămâne.",
    image: "/media/sisteme-de-afisare.jpg",
    imageAlt: "Roll-up, people stopper, casete luminoase și litere volumetrice",
    items: [
      {
        slug: "roll-up",
        name: "Roll-up",
        body: "Se deschide în câteva minute. Pentru prezentări, recepție, colț de târg.",
      },
      {
        slug: "people-stopper",
        name: "People stopper",
        body: "Stand de podea care oprește privirea pe culoar sau la intrare. Compact, mobil, ușor de mutat.",
      },
      {
        slug: "casete-si-lightbox",
        name: "Casete și lightbox",
        body: "Față iluminată, când mesajul trebuie să se vadă și seara.",
      },
      {
        slug: "litere-din-polistiren",
        name: "Litere din polistiren",
        body: "Litere și logo-uri volumetrice din polistiren pentru evenimente, vitrine, decoruri foto și promovare în interior.",
      },
    ],
  },
  {
    slug: "gravura-laser",
    title: "Gravură laser",
    kicker: "În material, nu doar pe el",
    summary:
      "Gravăm logo-ul sau un desen în lemn, piele și obiecte promo. Rămâne și după ce cerneala s-ar șterge.",
    image: "/media/laser.jpg",
    imageAlt: "Cap de laser gravat pe lemn",
    items: [
      {
        slug: "gravura-pe-lemn",
        name: "Gravură pe lemn",
        body: "Plăcuțe, brelocuri, decoruri și obiecte personalizate realizate prin gravură și decupare laser.",
      },
      {
        slug: "obiecte-promo",
        name: "Obiecte promo",
        body: "Pixuri metalice, brelocuri, plăcuțe de premiu. Serii mici, fără clișeu.",
      },
      {
        slug: "placute-si-ecusoane",
        name: "Plăcuțe și ecusoane",
        body: "Personalizate prin gravură pe Metalex auriu sau argintiu, pentru birouri, recepții, cabinete și spații comerciale.",
      },
      {
        slug: "plexiglas-auriu-gravat",
        name: "Plexiglas auriu gravat",
        body: "Plăcuțe premium pentru birouri, premii, semnalistică și personalizare, cu aspect elegant de metal auriu.",
      },
      {
        slug: "stampile",
        name: "Ștampile",
        body: "Ștampile personalizate realizate prin gravură laser. Pentru birouri, firme sau evenimente.",
      },
    ],
  },
];

export const steps = [
  {
    n: "01",
    title: "Spui ce trebuie să facă proiectul",
    body: "Tiraj, termen, unde ajunge: în mână, pe geam sau pe fațadă. De aici alegem suportul.",
  },
  {
    n: "02",
    title: "Verificăm fișierul",
    body: "Preferăm PDF cu fonturile incluse. Dacă nu e gata, îl putem pregăti noi.",
  },
  {
    n: "03",
    title: "Tipărim și finisăm",
    body: "Digital sau offset, apoi tăiere, big, plastifiere, îndosariere — ce cere proiectul.",
  },
  {
    n: "04",
    title: "O ridici din Roman",
    body: "Str. Roman Mușat 21, lângă bibliotecă. Sună înainte dacă termenul e strâns.",
  },
] as const;

export const finishes = [
  {
    id: "digital",
    name: "Digital",
    note: "Serii mici și medii. Gata repede, color sau alb-negru, fără plăci.",
  },
  {
    id: "offset",
    name: "Offset",
    note: "Când tirajul crește, costul pe bucată coboară. Potrivit pentru cataloage și campanii lungi.",
  },
] as const;

export const inkTones = ["tone-cyan", "tone-magenta", "tone-yellow", "tone-ink"] as const;

export function toneClass(slug: string) {
  const index = services.findIndex((item) => item.slug === slug);
  return inkTones[(index < 0 ? 0 : index) % inkTones.length];
}

export function serviceBySlug(slug: string) {
  return services.find((item) => item.slug === slug);
}

export const departments = [
  {
    title: "Design",
    points: [
      "Logo și identitate vizuală",
      "Layout pentru afișe, flyere și mape",
      "Pregătire și corectare de fișiere",
    ],
  },
  {
    title: "Grafică",
    points: [
      "Prelucrare de imagine",
      "Calibrare de culori",
      "Adaptare pentru suporturi diferite (hârtie, mesh, canvas)",
    ],
  },
  {
    title: "Tipografie",
    points: [
      "Tipar digital pentru serii mici",
      "Tipar offset pentru tiraje mari",
      "Plot CAD până la A0+",
    ],
  },
  {
    title: "Editură",
    points: [
      "Broșuri, reviste și cataloage",
      "Legătorie și finisaje",
      "Verificare finală înainte de predare",
    ],
  },
] as const;
