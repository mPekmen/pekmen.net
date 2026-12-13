export type Lang = "en" | "tr" | "de";

export type Localized = Record<Lang, string>;

export type ProjectSection = {
  title: Localized;
  body: Localized;
};

export type ProjectScreen = {
  src: string;
  srcset?: string;
  width: number;
  height: number;
  alt: Localized;
  caption: Localized;
};

export type Project = {
  slug: string;
  modified?: string;
  index: string;
  title: string;
  category: Localized;
  year: string;
  role: Localized;
  summary: Localized;
  short?: Localized;
  tagline: Localized;
  overview: Localized;
  tags: string[];
  live?: string;
  image?: string;
  imageAlt: Localized;
  imageCaption?: Localized;
  screens?: ProjectScreen[];
  domain?: string;
  archived?: boolean;
  appStore?: string;
  playStore?: string;
  repo?: string;
  sections: ProjectSection[];
};

const projectList: Project[] = [
  {
    slug: "barber",
    modified: "2026-12-13",
    index: "01",
    title: "BarBer",
    category: { en: "Booking platform", tr: "Randevu platformu", de: "Buchungsplattform" },
    year: "2025",
    role: {
      en: "Product design & full-stack development",
      tr: "Ürün tasarımı & full-stack geliştirme",
      de: "Produktdesign & Full-Stack-Entwicklung",
    },
    summary: {
      en: "A booking platform for salons, with a discovery map, live queues and online payments.",
      tr: "Salon keşif haritası, canlı sıra takibi ve çevrimiçi ödeme sunan bir randevu platformu.",
      de: "Eine Buchungsplattform für Salons mit Kartensuche, Live-Warteschlange und Online-Zahlung.",
    },
    short: {
      en: "An online booking app for hairdressers, barbers and massage salons.",
      tr: "Kuaför, berber ve masaj salonları için online randevu uygulaması.",
      de: "Eine Online-Buchungs-App für Friseure, Barbiere und Massagesalons.",
    },
    tagline: {
      en: "Find a salon, pick a time, pay for it — and follow your place in the queue from the screen.",
      tr: "Salonunu bul, saatini seç, ödemesini yap — sıranı da ekrandan takip et.",
      de: "Salon finden, Zeit wählen, bezahlen — und den Platz in der Warteschlange am Bildschirm verfolgen.",
    },
    overview: {
      en: "BarBer lets you book a haircut without calling anyone. Find a salon near you, choose the service and the time, pay on the same screen. When you get there, you follow your place in the queue from your phone instead of asking at the desk.",
      tr: "BarBer, berber ve kuaför salonlarından telefonla uğraşmadan randevu almanı sağlıyor. Yakınındaki salonu buluyor, hizmeti ve saati seçiyorsun, ödemeyi de aynı ekranda yapıyorsun. Salona gittiğinde sıranı kasada sormak yerine telefonundan takip ediyorsun.",
      de: "Mit BarBer buchst du einen Termin, ohne irgendwo anzurufen. Salon in der Nähe finden, Leistung und Uhrzeit wählen, auf demselben Bildschirm bezahlen. Vor Ort verfolgst du deinen Platz in der Warteschlange am Handy, statt an der Theke zu fragen.",
    },
    tags: ["Flutter", "Supabase", "PostgreSQL", "PayTR"],
    live: "https://barberapp.tech",
    appStore: "https://apps.apple.com/us/app/barber-salon-ve-randevu/id6779294470",
    playStore: "https://play.google.com/store/apps/details?id=com.barberyazilim.barbernow",
    image: "/projects/barber.webp",
    imageAlt: {
      en: "BarBer website with a salon search form and featured salons",
      tr: "Salon arama formu ve öne çıkan salonları gösteren BarBer sitesi",
      de: "BarBer-Website mit Salonsuche und ausgewählten Salons",
    },
    // Published iPhone previews from the official App Store listing above.
    screens: [
      {
        src: "/projects/barber-discovery.webp",
        srcset: "/projects/barber-discovery-300.webp 300w, /projects/barber-discovery.webp 600w",
        width: 600,
        height: 1298,
        alt: {
          en: "BarBer on iPhone showing a nearby salon map and shortcuts to appointments",
          tr: "iPhone’da yakındaki salonların haritasını ve randevu kısayollarını gösteren BarBer",
          de: "BarBer auf dem iPhone mit einer Karte naher Salons und Schnellzugriff auf Termine",
        },
        caption: { en: "Discover nearby salons", tr: "Yakındaki salonları keşfet", de: "Salons in der Nähe entdecken" },
      },
      {
        src: "/projects/barber-queue.webp",
        srcset: "/projects/barber-queue-300.webp 300w, /projects/barber-queue.webp 600w",
        width: 600,
        height: 1298,
        alt: {
          en: "BarBer live queue screen telling the customer it is their turn",
          tr: "Müşteriye sıranın kendisinde olduğunu gösteren BarBer canlı sıra ekranı",
          de: "BarBer-Live-Warteschlange mit dem Hinweis, dass die Kundin oder der Kunde an der Reihe ist",
        },
        caption: { en: "Follow the live queue", tr: "Sıranı canlı takip et", de: "Die Warteschlange live verfolgen" },
      },
    ],
    domain: "barberapp.tech",
    sections: [
      {
        title: {
          en: "Booking and payment",
          tr: "Randevu ve ödeme",
          de: "Buchung und Zahlung",
        },
        body: {
          en: "I kept payment in the booking flow. The customer selects the salon, service and time first. PayTR handles online payment for that appointment.",
          tr: "Ödemeyi randevu akışına dahil ettim. Müşteri önce salonu, hizmeti ve saati seçiyor. Seçilen randevunun çevrimiçi ödemesi PayTR üzerinden yapılıyor.",
          de: "Die Zahlung ist Teil der Buchung. Zuerst wählt man Salon, Leistung und Uhrzeit. Anschließend läuft die Online-Zahlung für diesen Termin über PayTR.",
        },
      },
      {
        title: {
          en: "From the map to the queue",
          tr: "Haritadan canlı sıraya",
          de: "Von der Karte zur Warteschlange",
        },
        body: {
          en: "Before a visit, the map helps people find nearby salons. Once they arrive, the question changes to “When is my turn?” The queue view shows their position and updates as the line moves.",
          tr: "Randevudan önce önemli olan, yakındaki salonları bulmak. Salona varınca soru değişiyor. “Sıram ne zaman gelecek?” Harita yerine bu aşamada canlı sıra ekranı devreye giriyor. Sıra ilerledikçe ekrandaki konum güncelleniyor.",
          de: "Vor dem Besuch hilft die Karte bei der Suche nach einem Salon in der Nähe. Vor Ort zählt die Frage „Wann bin ich dran?“ Die Warteschlange zeigt die eigene Position und aktualisiert sich, sobald die Reihe vorrückt.",
        },
      },
      {
        title: {
          en: "A shared data layer",
          tr: "Ortak veri katmanı",
          de: "Eine gemeinsame Datenbasis",
        },
        body: {
          en: "I built the mobile interface with Flutter. The web and mobile views use the same booking and queue data, stored in PostgreSQL through Supabase. This lets each screen focus on its own task.",
          tr: "Mobil arayüzü Flutter ile geliştirdim. Web ve mobil ekranlar, Supabase üzerinden PostgreSQL’de tutulan aynı randevu ve sıra bilgilerini kullanıyor. Böylece her ekranı o anda yapılacak işe göre tasarlayabildim.",
          de: "Die mobile Oberfläche habe ich mit Flutter entwickelt. Web und App greifen über Supabase auf dieselben Buchungs- und Warteschlangendaten in PostgreSQL zu. So konnte ich jede Ansicht auf ihre jeweilige Aufgabe zuschneiden.",
        },
      },
    ],
  },
  {
    slug: "boyaci",
    modified: "2026-12-13",
    index: "02",
    title: "boyacı.net",
    category: { en: "Local business site", tr: "Yerel işletme sitesi", de: "Website für einen lokalen Betrieb" },
    year: "2026",
    role: {
      en: "Design & development",
      tr: "Tasarım & geliştirme",
      de: "Design & Entwicklung",
    },
    summary: {
      en: "A site for a painter in Maltepe, with services, prices, work photos and contact details.",
      tr: "Maltepe’deki bir boyacı için hizmetleri, fiyatları, iş fotoğraflarını ve iletişim bilgilerini bir araya getiren site.",
      de: "Eine Website für einen Maler in Maltepe mit Leistungen, Preisen, Arbeitsfotos und Kontaktdaten.",
    },
    short: {
      en: "A brochure and contact site for a painter in Maltepe.",
      tr: "Maltepe'deki bir boyacının tanıtım ve iletişim sitesi.",
      de: "Eine Präsentations- und Kontaktseite für einen Maler in Maltepe.",
    },
    tagline: {
      en: "See what the painter offers, check prices and get in touch from one page.",
      tr: "Hizmetleri incele, fiyatlara bak ve boyacıya aynı sayfadan ulaş.",
      de: "Leistungen ansehen, Preise prüfen und den Maler direkt von derselben Seite kontaktieren.",
    },
    overview: {
      en: "Made for a painter working in Maltepe. A customer opens the site and immediately sees the services, the prices, photos of finished work and a phone number — no wandering through ten pages to find the answer. That is why it is small: four clear sections and nothing standing in between.",
      tr: "Maltepe'de çalışan bir boyacı için yapıldı. Müşteri siteye girdiğinde hizmetleri, fiyatları, yapılan işlerin fotoğraflarını ve telefon numarasını hemen görüyor; cevabı bulmak için on sayfa dolaşmıyor. Site bu yüzden küçük: dört net bölüm ve arada duran hiçbir şey yok.",
      de: "Gemacht für einen Malerbetrieb in Maltepe. Kundinnen öffnen die Seite und sehen sofort Leistungen, Preise, Fotos erledigter Arbeiten und eine Telefonnummer — ohne zehn Seiten durchzuklicken. Deshalb ist sie klein: vier klare Bereiche und nichts dazwischen.",
    },
    tags: ["Astro", "TypeScript", "Local SEO"],
    live: "https://xn--boyac-r4a.net",
    image: "/projects/boyaci.webp",
    imageAlt: {
      en: "boyacı.net homepage with a price summary, contact button and list of painting services",
      tr: "Fiyat özeti, iletişim düğmesi ve boya hizmetlerini gösteren boyacı.net ana sayfası",
      de: "boyacı.net-Startseite mit Preisübersicht, Kontakt-Schaltfläche und Malerleistungen",
    },
    domain: "boyacı.net",
    sections: [
      {
        title: {
          en: "A price before the first call",
          tr: "Aramadan önce fiyatı görmek",
          de: "Ein Preis vor dem ersten Anruf",
        },
        body: {
          en: "On a phone, the first screen pairs an example labour price with a contact link. The price list separates labour from materials so visitors know what to ask about before arranging a visit.",
          tr: "Telefonda ilk ekrana örnek bir işçilik fiyatı ve iletişim bağlantısı koydum. Fiyat listesinde boya ve malzemenin ayrıca hesaplandığını belirttim. Böylece ziyaretçi keşif istemeden önce hangi bedeli karşılaştırdığını biliyor.",
          de: "Auf dem Handy stehen ein Beispielpreis für die Arbeit und der Kontaktlink am Anfang. Die Preisliste erklärt, dass Farbe und Material extra kosten. Das erleichtert den Vergleich vor einer Besichtigung.",
        },
      },
      {
        title: {
          en: "Local context",
          tr: "Hizmet alanı",
          de: "Einsatzgebiet",
        },
        body: {
          en: "I included Maltepe and the Asian side of Istanbul in the page title. The service area section gives visitors the details they need to check whether their neighbourhood is covered.",
          tr: "Başlıkta Maltepe ve İstanbul’un Anadolu Yakası bilgisine yer verdim. Ziyaretçi, hizmet bölgeleri bölümünden kendi semtine hizmet verilip verilmediğini kontrol edebiliyor.",
          de: "Im Seitentitel stehen Maltepe und die asiatische Seite Istanbuls. Im Abschnitt zum Einsatzgebiet können Besucher nachsehen, ob ihr Stadtteil dazugehört.",
        },
      },
      {
        title: {
          en: "One page, direct links",
          tr: "Tek sayfada doğrudan erişim",
          de: "Direkte Wege auf einer Seite",
        },
        body: {
          en: "I used Astro and TypeScript for the site. The navigation links directly to services, prices and photos. Visitors can open WhatsApp from the price list without copying a number or filling out a form.",
          tr: "Siteyi Astro ve TypeScript ile geliştirdim. Menüden hizmetlere, fiyatlara ve fotoğraflara doğrudan ulaşılabiliyor. Fiyat listesinden WhatsApp’a geçmek için numara kopyalamak veya form doldurmak gerekmiyor.",
          de: "Die Seite ist mit Astro und TypeScript gebaut. Das Menü führt direkt zu Leistungen, Preisen und Fotos. Von der Preisliste aus lässt sich WhatsApp öffnen, ohne eine Nummer zu kopieren oder ein Formular auszufüllen.",
        },
      },
    ],
  },
  {
    slug: "pekmen-net",
    modified: "2026-12-13",
    index: "03",
    title: "pekmen.net",
    category: { en: "Personal portfolio", tr: "Kişisel portfolyo", de: "Persönliches Portfolio" },
    year: "2021",
    role: {
      en: "Design & development",
      tr: "Tasarım & geliştirme",
      de: "Design & Entwicklung",
    },
    summary: {
      en: "This site: a Swiss grid, two colours and as little JavaScript as possible. Built with Astro.",
      tr: "Bu site: İsviçre ızgarası, iki renk ve mümkün olduğunca az JavaScript. Astro ile yapıldı.",
      de: "Diese Seite: Schweizer Raster, zwei Farben und so wenig JavaScript wie möglich. Gebaut mit Astro.",
    },
    short: {
      en: "My personal site and writing archive in three languages, built with Astro.",
      tr: "Astro ile geliştirdiğim üç dilli kişisel site ve yazı arşivi.",
      de: "Meine dreisprachige Website mit Beitragsarchiv, gebaut mit Astro.",
    },
    tagline: {
      en: "This is my corner: one grid, two colours, nothing extra.",
      tr: "Burası benim köşem: tek ızgara, iki renk, fazlası yok.",
      de: "Das hier ist mein Platz: ein Raster, zwei Farben, nichts darüber hinaus.",
    },
    overview: {
      en: "My personal portfolio brings together selected projects, writing and a way to request a call. The same structure serves visitors in English, Turkish and German.",
      tr: "Kişisel portfolyom seçili projeleri, yazıları ve görüşme talebini bir araya getiriyor. Ziyaretçiler aynı yapıyı İngilizce, Türkçe ve Almanca kullanabiliyor.",
      de: "Mein persönliches Portfolio bündelt ausgewählte Projekte, Texte und die Möglichkeit, ein Gespräch anzufragen. Dieselbe Struktur steht auf Englisch, Türkisch und Deutsch bereit.",
    },
    tags: ["Astro", "TypeScript", "CSS"],
    live: "https://pekmen.net",
    image: "/projects/pekmen-net.webp",
    imageAlt: {
      en: "Pekmen’s homepage with a green signature panel and the latest project",
      tr: "Yeşil imza kartı ve son projeyle Pekmen ana sayfası",
      de: "Pekmens Startseite mit grüner Signaturkarte und dem neuesten Projekt",
    },
    imageCaption: { en: "Portfolio homepage", tr: "Portfolyonun ana sayfası", de: "Portfolio-Startseite" },
    domain: "pekmen.net",
    sections: [
      {
        title: {
          en: "Rendering the portfolio",
          tr: "Portfolyonun oluşturulması",
          de: "Wie die Seiten entstehen",
        },
        body: {
          en: "Astro renders each public page on the server. Project descriptions and article text arrive as HTML. The mobile menu and appointment picker use JavaScript for interaction.",
          tr: "Astro, sayfaları sunucuda oluşturuyor. Proje açıklamaları ve yazılar tarayıcıya HTML olarak geliyor. Mobil menü ve randevu saati seçimi gibi etkileşimler için JavaScript kullanıyorum.",
          de: "Astro rendert die öffentlichen Seiten auf dem Server. Projektbeschreibungen und Beiträge kommen als HTML im Browser an. Für das mobile Menü und die Terminwahl nutze ich JavaScript.",
        },
      },
      {
        title: {
          en: "Three languages, one project",
          tr: "Üç dil, tek proje",
          de: "Drei Sprachen, ein Projekt",
        },
        body: {
          en: "Each project has a single slug. The language switch keeps that slug and changes the URL prefix. The same routing logic generates canonical links and language alternatives for the sitemap.",
          tr: "Her projenin üç dilde de aynı kalan bir adres parçası var. Dil değiştiğinde yalnızca adresin başındaki dil kodu değişiyor. Sayfanın canonical bağlantısını ve site haritasındaki dil seçeneklerini aynı kurallarla oluşturuyorum.",
          de: "Jedes Projekt hat in allen drei Sprachen denselben URL-Namen. Beim Sprachwechsel ändert sich nur das Sprachpräfix. Dieselben Regeln erzeugen die kanonische Adresse und die Sprachvarianten in der Sitemap.",
        },
      },
      {
        title: {
          en: "From draft to publication",
          tr: "Taslaktan yayına",
          de: "Vom Entwurf zur Veröffentlichung",
        },
        body: {
          en: "I edit content in Studio. A published version takes precedence over the source text, while drafts stay private. A revision check prevents an older editing session from overwriting a newer save.",
          tr: "İçeriği Studio’da düzenliyorum. Yayımlanmış bir sürüm varsa sayfa onu kullanıyor, taslaklar ise ziyaretçilere gösterilmiyor. Sürüm kontrolü, eski bir sekmeden yapılan kaydın daha yeni bir düzenlemeyi ezmesini önlüyor.",
          de: "Ich bearbeite die Inhalte in Studio. Eine veröffentlichte Fassung hat Vorrang vor dem Text im Quellcode. Entwürfe bleiben intern. Eine Versionsprüfung verhindert, dass ein älterer Tab neuere Änderungen überschreibt.",
        },
      },
    ],
  },
];

export const projects: Project[] = projectList
  .slice()
  .sort((a, b) => Number(b.year) - Number(a.year))
  .map((project, position) => ({
    ...project,
    index: String(position + 1).padStart(2, "0"),
  }));

/** Feature the active app without changing Studio order or the latest-work panel. */
export function portfolioOrder(items: Project[]): Project[] {
  const featured = items.find(item => item.slug === "barber" && !item.archived);
  const ordered = featured ? [featured, ...items.filter(item => item !== featured)] : items;
  return ordered.map((item, i) => ({ ...item, index: String(i + 1).padStart(2, "0") }));
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length] ?? projects[0];
}
