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
        name: "Copiere și imprimare",
        body: "Alb-negru sau color, serii mici și medii, de la documente la materiale de prezentare.",
      },
      {
        name: "Flyere și pliante",
        body: "Cel mai scurt drum de la o ofertă la stradă. Pliantul are una sau mai multe îndoituri; flyerul stă întins.",
      },
      {
        name: "Cărți de vizită",
        body: "O față sau două, carton simplu sau special, laminare, lac selectiv. Prima impresie, pe un dreptunghi de carton.",
      },
      {
        name: "Mape de prezentare",
        body: "Carton 300 g/mp, mat sau lucios. Clienții aleg de obicei matul: mai rigid, ține mai bine în timp.",
      },
      {
        name: "Broșuri și reviste",
        body: "Capsă, broșare sau spirală. Meniuri, cataloage, prezentări de companie. Plastifierea de copertă e opțională.",
      },
      {
        name: "Afișe și calendare",
        body: "Afișe pentru eveniment sau loc. Calendare de buzunar, birou sau perete — un an de prezență pe un perete.",
      },
      {
        name: "Foi cu antet și tipizate",
        body: "Antetul personalizează orice document ieftin. Tipizatele țin biroul în același format.",
      },
      {
        name: "Plase CAD",
        body: "Plot pentru planuri de arhitectură, A4 până la A0+. Tăiere la format, împăturire, îndosariere.",
      },
      {
        name: "Scanare și finisare",
        body: "Cărți, cataloage, acte, planșe. Îndosariere, plastifiere, tăiere, big și falt.",
      },
    ],
  },
  {
    slug: "print-mari-dimensiuni",
    title: "Print de mari dimensiuni",
    kicker: "Fațade, stradă, vitrină",
    summary:
      "Bannere, autocolante și mesh pentru exterior. Materialul se alege după lumină, vânt și cât trebuie să țină.",
    image: "/media/hero-press.jpg",
    imageAlt: "Plotter Epson pentru print de mari dimensiuni",
    items: [
      {
        name: "Banner frontlit",
        body: "Pânză de poliester, alb mat, luminată din față. Panouri mari afară și print de rezoluție bună în interior.",
      },
      {
        name: "Banner blockout",
        body: "Trei straturi, miez negru, opac, printabil pe ambele fețe. Steaguri, panouri stradale, billboard.",
      },
      {
        name: "Banner backlit",
        body: "Se aprinde din spate: casete luminoase, lightbox, display iluminat.",
      },
      {
        name: "Mesh",
        body: "Perforat, lasă vântul și lumina să treacă. Pentru fațade, unde un banner plin ar trage prea tare.",
      },
      {
        name: "Autocolante",
        body: "Personalizate sau colorate în masă și decupate. Pentru geam, mașină, panou.",
      },
      {
        name: "Window graphic",
        body: "Folie one-way vision: grafică pe geam, vedere din interior. Și folie tip sablare, când vrei discret.",
      },
      {
        name: "Canvas și steaguri",
        body: "Tablouri canvas sau multi-canvas, plus steaguri personalizate.",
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
        name: "Pixuri",
        body: "Serii pentru târg, recepție sau kit de bun venit. Gravură sau print, după material.",
      },
      {
        name: "Notebook-uri și agende",
        body: "Coperți personalizate pentru echipe, clienți sau conferințe.",
      },
      {
        name: "Brelocuri",
        body: "Mici, ținute în buzunar. Utile când campania trebuie să rămână la îndemână.",
      },
      {
        name: "Tricouri, veste, geci",
        body: "Pentru echipe, evenimente și uniforme lejere. Personalizare pe textil.",
      },
    ],
  },
  {
    slug: "cadouri-personalizate",
    title: "Cadouri personalizate",
    kicker: "Pentru oameni, nu doar pentru brand",
    summary:
      "Căni, magneți, ardezie, puzzle, perne, brelocuri. Cadoul de firmă sau de eveniment, făcut pe comandă.",
    image: "/media/cadouri-personalizate.jpeg",
    imageAlt: "Căni, piatră de ardezie, puzzle, magneți și insigne personalizate",
    items: [
      {
        name: "Căni",
        body: "Pentru birou sau pentru un eveniment. Un obiect care se folosește, nu se aruncă în sertar.",
      },
      {
        name: "Magneți",
        body: "Mici, de frigider sau de promoție. Buni când mesajul trebuie să rămână la vedere.",
      },
      {
        name: "Pietre de ardezie",
        body: "Suport mai greu, mai puțin „plastic”. Pentru cadouri care trebuie să se simtă solide.",
      },
      {
        name: "Ceasuri",
        body: "Personalizate pentru aniversări de firmă sau cadouri către parteneri.",
      },
      {
        name: "Tricouri",
        body: "Și în zona de cadou, nu doar de uniformă: echipe, nunți, echipe de proiect.",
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
        name: "Roll-up",
        body: "Se deschide în câteva minute. Pentru prezentări, recepție, colț de târg.",
      },
      {
        name: "People stopper",
        body: "Stand de podea care oprește privirea pe culoar sau la intrare. Compact, mobil, ușor de mutat.",
      },
      {
        name: "Casete și lightbox",
        body: "Față iluminată, când mesajul trebuie să se vadă și seara.",
      },
      {
        name: "Litere volumetrice",
        body: "Pentru firmă, recepție sau eveniment. Se văd din unghi, nu doar din față.",
      },
      {
        name: "Display de interior",
        body: "Panouri și sisteme pentru spații în care bannerul de stradă ar fi prea brut.",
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
        name: "Lemn și piele",
        body: "Plăcuțe, coperți, obiecte de birou. Fișierul curat contează mai mult decât dimensiunea.",
      },
      {
        name: "Obiecte promo",
        body: "Pixuri metalice, brelocuri, plăcuțe de premiu. Serii mici, fără clișeu.",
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
    points: ["Logo și identitate vizuală", "Layout pentru afișe, flyere și mape", "Pregătire și corectare de fișiere"],
  },
  {
    title: "Grafică",
    points: ["Prelucrare de imagine", "Calibrare de culori", "Adaptare pentru suporturi diferite (hârtie, mesh, canvas)"],
  },
  {
    title: "Tipografie",
    points: ["Tipar digital pentru serii mici", "Tipar offset pentru tiraje mari", "Plot CAD până la A0+"],
  },
  {
    title: "Editură",
    points: ["Broșuri, reviste și cataloage", "Legătorie și finisaje", "Verificare finală înainte de predare"],
  },
] as const;

export type GalleryItem = {
  src: string;
  alt: string;
  type: "image" | "video";
  poster?: string;
  caption?: string;
};

export const serviceGalleries: Record<string, GalleryItem[]> = {
  "tipar-digital": [
    {
      src: "/media/servicii/tipar-digital/tipar-digital-1.svg",
      alt: "Mașina de tipar digital în atelier",
      type: "image",
      caption: "Tipar digital — mașina Konica Minolta AccurioPress",
    },
    {
      src: "/media/servicii/tipar-digital/tipar-digital-2.svg",
      alt: "Flyere și cărți de vizită",
      type: "image",
      caption: "Produse tipărite, serii mici",
    },
    {
      src: "/media/servicii/tipar-digital/tipar-digital-video.mp4",
      alt: "Tipar digital în acțiune",
      type: "video",
      poster: "/media/servicii/tipar-digital/tipar-digital-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
  "print-mari-dimensiuni": [
    {
      src: "/media/servicii/print-mari-dimensiuni/print-mari-dimensiuni-1.svg",
      alt: "Banner frontlit pe fațadă",
      type: "image",
      caption: "Print de mari dimensiuni — banner frontlit",
    },
    {
      src: "/media/servicii/print-mari-dimensiuni/print-mari-dimensiuni-2.svg",
      alt: "Mesh și autocolante",
      type: "image",
      caption: "Mesh perforat și sticker-uri",
    },
    {
      src: "/media/servicii/print-mari-dimensiuni/print-mari-dimensiuni-video.mp4",
      alt: "Instalare banner",
      type: "video",
      poster: "/media/servicii/print-mari-dimensiuni/print-mari-dimensiuni-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
  "produse-promotionale": [
    {
      src: "/media/servicii/produse-promotionale/produse-promotionale-1.svg",
      alt: "Pixuri personalizate",
      type: "image",
      caption: "Produse promoționale — pix cu gravură",
    },
    {
      src: "/media/servicii/produse-promotionale/produse-promotionale-2.svg",
      alt: "Tricouri și textile",
      type: "image",
      caption: "Tricou, vesta, geacă personalizate",
    },
    {
      src: "/media/servicii/produse-promotionale/produse-promotionale-video.mp4",
      alt: "Print pe textil",
      type: "video",
      poster: "/media/servicii/produse-promotionale/produse-promotionale-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
  "cadouri-personalizate": [
    {
      src: "/media/servicii/cadouri-personalizate/cadouri-personalizate-1.svg",
      alt: "Cană personalizată",
      type: "image",
      caption: "Cadouri personalizate — căni",
    },
    {
      src: "/media/servicii/cadouri-personalizate/cadouri-personalizate-2.svg",
      alt: "Puzzle personalizat",
      type: "image",
      caption: "Puzzle, magneți și insigne",
    },
    {
      src: "/media/servicii/cadouri-personalizate/cadouri-personalizate-video.mp4",
      alt: "Gravură laser pe cadou",
      type: "video",
      poster: "/media/servicii/cadouri-personalizate/cadouri-personalizate-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
  "sisteme-de-afisare": [
    {
      src: "/media/servicii/sisteme-de-afisare/sisteme-de-afisare-1.svg",
      alt: "Roll-up",
      type: "image",
      caption: "Sisteme de afișare — roll-up",
    },
    {
      src: "/media/servicii/sisteme-de-afisare/sisteme-de-afisare-2.svg",
      alt: "Litere volumetrice",
      type: "image",
      caption: "Litere 3D și lightbox",
    },
    {
      src: "/media/servicii/sisteme-de-afisare/sisteme-de-afisare-video.mp4",
      alt: "Montaj stand",
      type: "video",
      poster: "/media/servicii/sisteme-de-afisare/sisteme-de-afisare-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
  "gravura-laser": [
    {
      src: "/media/servicii/gravura-laser/gravura-laser-1.svg",
      alt: "Gravură pe lemn",
      type: "image",
      caption: "Gravură laser — lemn",
    },
    {
      src: "/media/servicii/gravura-laser/gravura-laser-2.svg",
      alt: "Gravură pe piele",
      type: "image",
      caption: "Gravură laser — piele și obiecte promo",
    },
    {
      src: "/media/servicii/gravura-laser/gravura-laser-video.mp4",
      alt: "Laser în acțiune",
      type: "video",
      poster: "/media/servicii/gravura-laser/gravura-laser-video.svg",
      caption: "Video placeholder — pune aici fișierul tău .mp4",
    },
  ],
};
