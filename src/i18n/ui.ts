// ============================================================================
// EsVia Suit Apart — Bilingual content dictionary
// ----------------------------------------------------------------------------
// `tr` = Turkish (what visitors see by default)
// `en` = English (the same content, for the owner + international students)
// Edit the text here to change the whole site. Keep the keys identical.
// ============================================================================

export const languages = {
  tr: 'Türkçe',
  en: 'English',
} as const;

export const defaultLang = 'tr';

export type Lang = keyof typeof languages;

export const ui = {
  tr: {
    // ---- Meta / SEO ----
    'meta.title': 'EsVia Suit Apart — Eskişehir Öğrenci Yurdu | ESTÜ ve Anadolu Üniversitesi',
    'meta.description':
      'Eskişehir\'in en konforlu öğrenci apartı. Tek kişilik lüks odalar, her şey dahil aidat, 7/24 güvenlik, sınırsız fiber internet. ESTÜ, Anadolu ve Osmangazi üniversitelerine yürüme mesafesi.',

    // ---- Navbar ----
    'nav.home': 'Anasayfa',
    'nav.about': 'Hakkımızda',
    'nav.rooms': 'Odalarımız',
    'nav.amenities': 'Olanaklar',
    'nav.location': 'Konum',
    'nav.faq': 'S.S.S',
    'nav.contact': 'İletişim',
    'nav.reserve': 'Yer Ayırt',

    // ---- Hero ----
    'hero.badge': 'ESTÜ\'ye en yakın apart',
    'hero.title': 'Otel kadar lüks,\nev kadar sıcak.',
    'hero.subtitle':
      'Eskişehir\'de öğrenciler için tasarlanmış tek kişilik suit odalar. Her şey dahil, güvenli ve üç üniversiteye yürüme mesafesinde.',
    'hero.cta.primary': 'Yer Ayırt',
    'hero.cta.secondary': 'Odaları Keşfet',
    'hero.stat.1.value': '7/24',
    'hero.stat.1.label': 'Güvenlik & Sıcak Su',
    'hero.stat.2.value': '∞',
    'hero.stat.2.label': 'Sınırsız Fiber İnternet',
    'hero.stat.3.value': '3',
    'hero.stat.3.label': 'Üniversiteye Yakın',

    // ---- Trust bar ----
    'trust.title': 'Aidata her şey dahil',
    'trust.electric': 'Elektrik',
    'trust.gas': 'Doğalgaz',
    'trust.water': 'Su',
    'trust.internet': 'Sınırsız İnternet',
    'trust.hotwater': '7/24 Sıcak Su',

    // ---- About ----
    'about.kicker': 'Hakkımızda',
    'about.title': 'Yeni bir binada, yepyeni bir konfor.',
    'about.body':
      'EsVia Suit Apart, öğrencilere otel lüksünü evin sıcaklığıyla buluşturmak için kuruldu. Eşya derdi, yurt arama telaşı ve sürpriz faturalar olmadan; güvenli, modern ve huzurlu bir yaşam alanı sunuyoruz. Üç değerimiz net: lüks, konfor ve güvenlik.',
    'about.pillar.1.title': 'Lüks',
    'about.pillar.1.body': 'Yepyeni mobilyalar, kaliteli malzemeler ve otel standardında detaylar.',
    'about.pillar.2.title': 'Konfor',
    'about.pillar.2.body': 'Her şey dahil aidat, sıcak su ve sınırsız internetle hiçbir derdiniz olmaz.',
    'about.pillar.3.title': 'Güvenlik',
    'about.pillar.3.body': 'Şifreli giriş, 7/24 kamera ve güvenlik görevlisiyle tam koruma.',

    // ---- Rooms ----
    'rooms.kicker': 'Odalarımız',
    'rooms.title': 'Sadece sana ait, tek kişilik suit odalar.',
    'rooms.subtitle':
      'Her oda tek kişiliktir; mahremiyet ve sessizlik garanti. Eşyalar yeni, kullanıma hazır.',
    'rooms.feature.1': 'Tek kişilik özel oda',
    'rooms.feature.2': 'Yepyeni mobilya & yatak',
    'rooms.feature.3': 'Çalışma masası & dolap',
    'rooms.feature.4': 'Özel banyo & sıcak su',
    'rooms.feature.5': 'Yüksek hızlı fiber internet',
    'rooms.feature.6': 'Şifreli güvenli giriş',
    'rooms.card.1.name': 'Standart Suit',
    'rooms.card.1.desc': 'Tek kişilik, tam donanımlı, her şey dahil rahat bir oda.',
    'rooms.card.2.name': 'Deluxe Suit',
    'rooms.card.2.desc': 'Daha geniş, ferah ve ekstra konforlu üst kat odası.',
    'rooms.card.3.name': 'Premium Suit',
    'rooms.card.3.desc': 'En geniş seçeneğimiz; bol ışık ve manzaralı.',
    'rooms.price.from': 'Detaylar için iletişime geçin',
    'rooms.cta': 'Fiyat & Müsaitlik Sor',

    // ---- Amenities ----
    'amenities.kicker': 'Olanaklar',
    'amenities.title': 'İhtiyacın olan her şey burada.',
    'amenities.subtitle': 'Ortak sosyal alanlar, spor salonu ve çamaşırhane 7/24 ücretsiz.',
    'amenities.1.title': 'Sınırsız Fiber İnternet',
    'amenities.1.body': 'Öğrenci başına yüksek Mbps; ödev de oyun da kesintisiz.',
    'amenities.2.title': 'Profesyonel Spor Salonu',
    'amenities.2.body': 'Tam donanımlı, 7/24 açık ve tamamen ücretsiz.',
    'amenities.3.title': 'Çamaşırhane',
    'amenities.3.body': 'Çamaşır ve kurutma makineleri her zaman hizmetinizde.',
    'amenities.4.title': '7/24 Güvenlik',
    'amenities.4.body': 'Kameralar, güvenlik görevlisi ve şifreli giriş sistemi.',
    'amenities.5.title': '7/24 Sıcak Su',
    'amenities.5.body': 'Her saat, kesintisiz sıcak su.',
    'amenities.6.title': 'Asansör',
    'amenities.6.body': 'Her kata kolay ve hızlı erişim.',
    'amenities.7.title': 'Depreme Dayanıklı Bina',
    'amenities.7.body': 'Güncel yönetmeliklere uygun, yeni inşa edilmiş yapı.',
    'amenities.8.title': 'Kargo Teslim Hizmeti',
    'amenities.8.body': 'Hafta içi 09.00–18.00 arası kargolarınız teslim alınır.',
    'amenities.9.title': 'Ortak Sosyal Alanlar',
    'amenities.9.body': 'Arkadaşlarınla vakit geçirebileceğin ferah ortak alanlar.',

    // ---- Location ----
    'location.kicker': 'Konum',
    'location.title': 'Şehrin ve kampüsün tam ortasında.',
    'location.body':
      'Tunalı Mahallesi\'nde, toplu taşımaya 50 metre mesafede. Üç üniversiteye ve şehir merkezine kolayca ulaşın.',
    'location.uni.1.name': 'Anadolu Üniversitesi',
    'location.uni.1.time': '~20 dk yürüyüş',
    'location.uni.2.name': 'Eskişehir Teknik Üniv. (ESTÜ)',
    'location.uni.2.time': '~10 dk toplu taşıma',
    'location.uni.3.name': 'Osmangazi Üniversitesi',
    'location.uni.3.time': '~20 dk tramvay',
    'location.transit': 'Toplu taşıma durağı sadece 50 metre',
    'location.map.cta': 'Haritada Aç',
    'location.address.label': 'Adres',
    'location.address.value': 'Tunalı Mahallesi, Çavuş Sokak No:24, Tepebaşı / Eskişehir',

    // ---- FAQ ----
    'faq.kicker': 'S.S.S',
    'faq.title': 'Sıkça sorulan sorular',
    'faq.subtitle': 'Aklındaki sorular mı var? En çok merak edilenleri derledik.',
    'faq.q1': 'Aylık ödemeye tüm masraflar dahil mi?',
    'faq.a1':
      'Evet. Elektrik, doğalgaz, su ve sınırsız internet aylık aidata dahildir; sürpriz fatura yok.',
    'faq.q2': 'İnternet sınırlı mı?',
    'faq.a2':
      'Hayır. Öğrenci başına yüksek Mbps ayrılan, sınırsız fiber internet sunuyoruz; hem ders hem keyif için yeterli.',
    'faq.q3': 'Kameralar dışında ne gibi güvenlik önlemleri var?',
    'faq.a3':
      '7/24 kamera ve güvenlik görevlisinin yanı sıra şifreli giriş sistemi vardır. Yalnızca kayıtlı sakinler içeri girebilir.',
    'faq.q4': 'EsVia Suit ESTÜ\'ye ne kadar uzak?',
    'faq.a4': 'En yakın durak 50 metre mesafede; toplu taşımayla yaklaşık 10 dakika.',
    'faq.q5': 'Anadolu Üniversitesi\'ne yürünebiliyor mu?',
    'faq.a5':
      'Evet, yaklaşık 20 dakikalık bir yürüyüş. Durak 50 metre mesafede olduğu için ulaşım çok kolay.',
    'faq.q6': 'Depozito alınıyor mu?',
    'faq.a6': 'Kayıt sırasında bir aylık depozito alınır ve ayrılırken iade edilir.',
    'faq.q7': 'Misafir kabul ediliyor mu?',
    'faq.a7':
      'Misafirler saat 18.00\'e kadar resepsiyonda ağırlanır; ancak kat ve odalara giriş yapamaz.',
    'faq.q8': 'Kargo teslim hizmeti var mı?',
    'faq.a8': 'Evet, hafta içi 09.00–18.00 saatleri arasında kargolarınız teslim alınır.',
    'faq.q9': 'Ortak alanlar nelerdir?',
    'faq.a9':
      'Ortak sosyal alanlar, profesyonel spor salonu ve çamaşırhane 7/24 ve ücretsiz olarak hizmet verir.',

    // ---- Contact ----
    'contact.kicker': 'İletişim',
    'contact.title': 'Yerini hemen ayırt.',
    'contact.subtitle':
      'Fiyat, müsaitlik ve gezme randevusu için bize ulaş. En hızlı yanıt WhatsApp üzerinden.',
    'contact.phone.label': 'Telefon',
    'contact.phone.value': '+90 537 347 54 84',
    'contact.whatsapp': 'WhatsApp\'tan Yaz',
    'contact.call': 'Hemen Ara',
    'contact.address.label': 'Adres',
    'contact.form.name': 'Adınız Soyadınız',
    'contact.form.phone': 'Telefon Numaranız',
    'contact.form.message': 'Mesajınız',
    'contact.form.message.placeholder': 'Hangi tarihte, hangi oda tipiyle ilgileniyorsunuz?',
    'contact.form.submit': 'WhatsApp ile Gönder',
    'contact.hours': 'Resepsiyon: Hafta içi 09.00 – 18.00',

    // ---- Footer ----
    'footer.tagline': 'Eskişehir\'de öğrenciler için lüks ve güvenli yaşam.',
    'footer.quicklinks': 'Hızlı Bağlantılar',
    'footer.contact': 'İletişim',
    'footer.follow': 'Bizi Takip Et',
    'footer.rights': 'Tüm hakları saklıdır.',
    'footer.built': 'Eskişehir, Türkiye',
  },

  en: {
    // ---- Meta / SEO ----
    'meta.title': 'EsVia Suit Apart — Student Housing in Eskişehir | Near ESTÜ & Anadolu University',
    'meta.description':
      'The most comfortable student residence in Eskişehir. Single luxury rooms, all-inclusive rent, 24/7 security, unlimited fiber internet. Walking distance to ESTÜ, Anadolu and Osmangazi universities.',

    // ---- Navbar ----
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.rooms': 'Rooms',
    'nav.amenities': 'Amenities',
    'nav.location': 'Location',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.reserve': 'Reserve',

    // ---- Hero ----
    'hero.badge': 'The closest apart to ESTÜ',
    'hero.title': 'As luxurious as a hotel,\nas warm as home.',
    'hero.subtitle':
      'Single-occupancy suite rooms designed for students in Eskişehir. All-inclusive, secure, and within walking distance of three universities.',
    'hero.cta.primary': 'Reserve a Room',
    'hero.cta.secondary': 'Explore Rooms',
    'hero.stat.1.value': '24/7',
    'hero.stat.1.label': 'Security & Hot Water',
    'hero.stat.2.value': '∞',
    'hero.stat.2.label': 'Unlimited Fiber Internet',
    'hero.stat.3.value': '3',
    'hero.stat.3.label': 'Universities Nearby',

    // ---- Trust bar ----
    'trust.title': 'Everything included in the rent',
    'trust.electric': 'Electricity',
    'trust.gas': 'Natural Gas',
    'trust.water': 'Water',
    'trust.internet': 'Unlimited Internet',
    'trust.hotwater': '24/7 Hot Water',

    // ---- About ----
    'about.kicker': 'About Us',
    'about.title': 'A brand-new building, brand-new comfort.',
    'about.body':
      'EsVia Suit Apart was created to bring students hotel-level luxury with the warmth of home. No furniture hunting, no stressful housing search, no surprise bills — just a secure, modern and peaceful place to live. Our three values are clear: luxury, comfort and security.',
    'about.pillar.1.title': 'Luxury',
    'about.pillar.1.body': 'Brand-new furniture, quality materials and hotel-standard details.',
    'about.pillar.2.title': 'Comfort',
    'about.pillar.2.body': 'All-inclusive rent, hot water and unlimited internet — zero hassle.',
    'about.pillar.3.title': 'Security',
    'about.pillar.3.body': 'Encrypted entry, 24/7 cameras and on-site security for full protection.',

    // ---- Rooms ----
    'rooms.kicker': 'Our Rooms',
    'rooms.title': 'Single-occupancy suites, all to yourself.',
    'rooms.subtitle':
      'Every room is single-occupancy — privacy and quiet guaranteed. Furniture is new and move-in ready.',
    'rooms.feature.1': 'Private single room',
    'rooms.feature.2': 'Brand-new furniture & bed',
    'rooms.feature.3': 'Study desk & wardrobe',
    'rooms.feature.4': 'Private bathroom & hot water',
    'rooms.feature.5': 'High-speed fiber internet',
    'rooms.feature.6': 'Encrypted secure entry',
    'rooms.card.1.name': 'Standard Suite',
    'rooms.card.1.desc': 'A cozy, fully-equipped single room with everything included.',
    'rooms.card.2.name': 'Deluxe Suite',
    'rooms.card.2.desc': 'A larger, airier upper-floor room with extra comfort.',
    'rooms.card.3.name': 'Premium Suite',
    'rooms.card.3.desc': 'Our most spacious option — plenty of light and a view.',
    'rooms.price.from': 'Contact us for details',
    'rooms.cta': 'Ask Price & Availability',

    // ---- Amenities ----
    'amenities.kicker': 'Amenities',
    'amenities.title': 'Everything you need, on site.',
    'amenities.subtitle': 'Shared social spaces, a gym and a laundry — free and open 24/7.',
    'amenities.1.title': 'Unlimited Fiber Internet',
    'amenities.1.body': 'High Mbps per student — coursework and gaming without interruption.',
    'amenities.2.title': 'Professional Gym',
    'amenities.2.body': 'Fully equipped, open 24/7 and completely free.',
    'amenities.3.title': 'Laundry Room',
    'amenities.3.body': 'Washers and dryers available whenever you need them.',
    'amenities.4.title': '24/7 Security',
    'amenities.4.body': 'Cameras, on-site security staff and an encrypted entry system.',
    'amenities.5.title': '24/7 Hot Water',
    'amenities.5.body': 'Uninterrupted hot water, any hour of the day.',
    'amenities.6.title': 'Elevator',
    'amenities.6.body': 'Quick, easy access to every floor.',
    'amenities.7.title': 'Earthquake-Resistant Building',
    'amenities.7.body': 'Newly built and compliant with current regulations.',
    'amenities.8.title': 'Parcel Delivery Service',
    'amenities.8.body': 'Your parcels are received on weekdays, 9:00 AM – 6:00 PM.',
    'amenities.9.title': 'Shared Social Spaces',
    'amenities.9.body': 'Bright common areas to spend time with friends.',

    // ---- Location ----
    'location.kicker': 'Location',
    'location.title': 'Right in the middle of the city and campus.',
    'location.body':
      'In the Tunalı neighborhood, just 50 meters from public transit. Reach three universities and the city center with ease.',
    'location.uni.1.name': 'Anadolu University',
    'location.uni.1.time': '~20 min walk',
    'location.uni.2.name': 'Eskişehir Technical Univ. (ESTÜ)',
    'location.uni.2.time': '~10 min by transit',
    'location.uni.3.name': 'Osmangazi University',
    'location.uni.3.time': '~20 min by tram',
    'location.transit': 'Public transit stop just 50 meters away',
    'location.map.cta': 'Open in Maps',
    'location.address.label': 'Address',
    'location.address.value': 'Tunalı Mahallesi, Çavuş Sokak No:24, Tepebaşı / Eskişehir',

    // ---- FAQ ----
    'faq.kicker': 'FAQ',
    'faq.title': 'Frequently asked questions',
    'faq.subtitle': 'Got questions? We\'ve gathered the most common ones here.',
    'faq.q1': 'Are all expenses included in the monthly payment?',
    'faq.a1':
      'Yes. Electricity, natural gas, water and unlimited internet are all included in the monthly rent — no surprise bills.',
    'faq.q2': 'Is the internet limited?',
    'faq.a2':
      'No. We provide unlimited fiber internet with high Mbps allocated per student — plenty for both study and leisure.',
    'faq.q3': 'What security measures are there besides cameras?',
    'faq.a3':
      'In addition to 24/7 cameras and on-site security staff, there is a password-protected entry system. Only registered residents may enter.',
    'faq.q4': 'How far is EsVia Suit from ESTÜ?',
    'faq.a4': 'The nearest stop is 50 meters away — about a 10-minute trip by public transport.',
    'faq.q5': 'Can you walk to Anadolu University?',
    'faq.a5':
      'Yes, it\'s about a 20-minute walk. With the transit stop only 50 meters away, getting around is very easy.',
    'faq.q6': 'Is a deposit required?',
    'faq.a6': 'A one-month deposit is collected at registration and refunded when you leave.',
    'faq.q7': 'Are visitors allowed?',
    'faq.a7':
      'Visitors are welcomed at reception until 6:00 PM but cannot access the resident floors or rooms.',
    'faq.q8': 'Is there a parcel delivery service?',
    'faq.a8': 'Yes, your parcels are received on weekdays between 9:00 AM and 6:00 PM.',
    'faq.q9': 'What are the common areas?',
    'faq.a9':
      'Shared social spaces, a professional gym and a laundry room are available 24/7, free of charge.',

    // ---- Contact ----
    'contact.kicker': 'Contact',
    'contact.title': 'Reserve your room today.',
    'contact.subtitle':
      'Reach out for pricing, availability and a viewing appointment. The fastest reply is via WhatsApp.',
    'contact.phone.label': 'Phone',
    'contact.phone.value': '+90 537 347 54 84',
    'contact.whatsapp': 'Message on WhatsApp',
    'contact.call': 'Call Now',
    'contact.address.label': 'Address',
    'contact.form.name': 'Your Full Name',
    'contact.form.phone': 'Your Phone Number',
    'contact.form.message': 'Your Message',
    'contact.form.message.placeholder': 'Which dates and which room type are you interested in?',
    'contact.form.submit': 'Send via WhatsApp',
    'contact.hours': 'Reception: Weekdays 9:00 AM – 6:00 PM',

    // ---- Footer ----
    'footer.tagline': 'Luxurious, secure living for students in Eskişehir.',
    'footer.quicklinks': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Eskişehir, Türkiye',
  },
} as const;
