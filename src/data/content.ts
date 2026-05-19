export const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Opinie', href: '#opinie' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Kontakt', href: '#kontakt' },
]

export const HERO = {
  eyebrow: 'Restauracja & Pizzeria — Jasło',
  headline: ['Smak', 'Toskanii'],
  headlineItalic: 'Toskanii',
  subhead: 'Autentyczna włoska kuchnia, domowe makarony i&nbsp;pizza z pieca opalanego drewnem. Serwujemy Jasło od lat z tą samą pasją.',
  ctaPrimary: 'Zarezerwuj stolik',
  ctaSecondary: 'Zobacz menu',
}

export const ABOUT = {
  eyebrow: '01 — Nasza historia',
  headline: 'Włoska dusza,\npolska gościnność',
  body: [
    'Toskania to miejsce, gdzie każdy detal ma znaczenie — od ręcznie wyrabianego ciasta na pizzę, przez sosy gotowane godzinami, po starannie dobrany wybór win.',
    'Piec opalany drewnem, cegła, ciepłe drewno i zapachy prosto z Toskanii. Stworzyliśmy przestrzeń, w której czas zwalnia, a każdy posiłek staje się rytuałem.',
  ],
  signature: 'Zespół Toskanii',
  stats: [
    { value: '10+', label: 'lat tradycji' },
    { value: '40+', label: 'pozycji w menu' },
    { value: '500+', label: 'zadowolonych gości miesięcznie' },
  ],
  image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=82',
}

export type MenuCategory = 'pizza' | 'makarony' | 'antipasti' | 'salads' | 'mains' | 'soups' | 'pierogi' | 'desserts'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  badge?: 'vegetarian' | 'spicy' | 'popular'
  featured?: boolean
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'pizza', label: 'Pizza' },
  { id: 'makarony', label: 'Makarony' },
  { id: 'antipasti', label: 'Antipasti' },
  { id: 'salads', label: 'Sałatki' },
  { id: 'mains', label: 'Dania główne' },
  { id: 'soups', label: 'Zupy' },
  { id: 'desserts', label: 'Desery' },
]

export const MENU_ITEMS: MenuItem[] = [
  // PIZZA
  {
    id: 'pizza-margherita',
    name: 'Margherita',
    description: 'Sos pomidorowy, mozzarella fior di latte, świeża bazylia',
    price: 32,
    category: 'pizza',
    badge: 'popular',
    featured: true,
  },
  {
    id: 'pizza-san-daniele',
    name: 'San Daniele',
    description: 'Sos pomidorowy, mozzarella fior di latte, rucola, pomidorki koktajlowe, szynka parmeńska, parmezan',
    price: 48,
    category: 'pizza',
    badge: 'popular',
  },
  {
    id: 'pizza-foccacia',
    name: 'Foccacia',
    description: 'Olej z oliwek, rozmaryn, sól morska',
    price: 16,
    category: 'pizza',
    badge: 'vegetarian',
  },
  {
    id: 'pizza-marinara',
    name: 'Marinara',
    description: 'Sos pomidorowy, czosnek, oliwa z oliwek, oregano',
    price: 27,
    category: 'pizza',
    badge: 'vegetarian',
  },
  {
    id: 'pizza-funghi',
    name: 'Funghi',
    description: 'Sos pomidorowy, mozzarella fior di latte, pieczarki, czosnek',
    price: 34,
    category: 'pizza',
    badge: 'vegetarian',
  },
  {
    id: 'pizza-quattro-formaggi',
    name: 'Quattro Formaggi',
    description: 'Sos pomidorowy, mozzarella fior di latte, gorgonzola, parmezan, brie',
    price: 40,
    category: 'pizza',
  },
  {
    id: 'pizza-napoli',
    name: 'Napoli',
    description: 'Sos pomidorowy, mozzarella fior di latte, spianata picante, oliwki',
    price: 42,
    category: 'pizza',
    badge: 'spicy',
  },
  {
    id: 'pizza-salami-dolce',
    name: 'Salami Dolce',
    description: 'Sos pomidorowy, mozzarella fior di latte, salami dolce',
    price: 39,
    category: 'pizza',
  },
  {
    id: 'pizza-dolomity',
    name: 'Dolomity',
    description: 'Sos pomidorowy, mozzarella fior di latte, szynka parmeńska, rukola, pieczarki',
    price: 42,
    category: 'pizza',
  },
  {
    id: 'pizza-prosciutto',
    name: 'Prosciutto Cotto',
    description: 'Sos pomidorowy, mozzarella fior di latte, szynka',
    price: 39,
    category: 'pizza',
  },
  {
    id: 'pizza-quattro-staggioni',
    name: 'Quattro Stagioni',
    description: 'Sos pomidorowy, mozzarella fior di latte, szynka, pieczarki, oliwki, kukurydza',
    price: 41,
    category: 'pizza',
  },
  {
    id: 'pizza-salmone',
    name: 'Salmone',
    description: 'Sos pomidorowy, mozzarella fior di latte, łosoś wędzony, cukinia, pomidorki koktajlowe',
    price: 47,
    category: 'pizza',
  },
  {
    id: 'pizza-fitness',
    name: 'Fitness',
    description: 'Sos pomidorowy, mozzarella fior di latte, bakłażan, cukinia, papryka, parmezan',
    price: 47,
    category: 'pizza',
    badge: 'vegetarian',
  },
  {
    id: 'pizza-palermitana',
    name: 'Palermitana',
    description: 'Sos pomidorowy, mozzarella, kapary, pomidorki koktajlowe marynowane, czosnek, bazylia, oregano, rucola, bakłażan, parmezan',
    price: 48,
    category: 'pizza',
  },
  // MAKARONY
  {
    id: 'pasta-tagliatelle-losos',
    name: 'Tagliatelle z łososiem',
    description: 'Sos śmietanowy, pomidorki koktajlowe, rucola',
    price: 48,
    category: 'makarony',
    badge: 'popular',
    featured: true,
  },
  {
    id: 'pasta-gnocchi',
    name: 'Gnocchi z borowikami',
    description: 'Kremowy sos śmietanowo-pieczeniowy, płatki parmezanu, speck',
    price: 47,
    category: 'makarony',
  },
  {
    id: 'pasta-aglio-olio',
    name: 'Spaghetti Aglio e Olio',
    description: 'Pomidorki koktajlowe, czosnek, chili, natka pietruszki, bułka tarta',
    price: 38,
    category: 'makarony',
    badge: 'vegetarian',
  },
  {
    id: 'pasta-pomodoro',
    name: 'Spaghetti Pomodoro',
    description: 'Klasyczny sos pomidorowy z bazylią i parmezanem',
    price: 33,
    category: 'makarony',
    badge: 'vegetarian',
  },
  {
    id: 'pasta-bolognese',
    name: 'Spaghetti Bolognese',
    description: 'Tradycyjny sos mięsny ragu, wolno duszony z warzywami',
    price: 38,
    category: 'makarony',
    badge: 'popular',
  },
  {
    id: 'pasta-fior-di-latte',
    name: 'Fior di Latte',
    description: 'Mozzarella fior di latte, speck, czerwona cebula, czosnek',
    price: 42,
    category: 'makarony',
  },
  // ANTIPASTI
  {
    id: 'anti-caprese',
    name: 'Caprese',
    description: 'Mozzarella, pomidor, bazylia, oliwki, krem balsamiczny',
    price: 30,
    category: 'antipasti',
    featured: true,
  },
  {
    id: 'anti-bruschetta',
    name: 'Bruschetta',
    description: 'Grzanka z pomidorami, czosnkiem, bazylią i oliwą z oliwek',
    price: 10,
    category: 'antipasti',
    badge: 'vegetarian',
  },
  {
    id: 'anti-carpaccio',
    name: 'Carpaccio z buraka',
    description: 'Marynowany burak, rucola, ser kozi, orzechy włoskie, krem balsamiczny',
    price: 10,
    category: 'antipasti',
    badge: 'vegetarian',
  },
  {
    id: 'anti-chleb',
    name: 'Pieczywo czosnkowe',
    description: 'Chrupiące pieczywo z masłem czosnkowym i ziołami',
    price: 7,
    category: 'antipasti',
    badge: 'vegetarian',
  },
  {
    id: 'anti-hot-strips',
    name: 'Hot Strips',
    description: 'Chrupiące paski z kurczaka w pikantnej panierce, sos dip',
    price: 12,
    category: 'antipasti',
    badge: 'spicy',
  },
  // SALADS
  {
    id: 'salad-tunczyk',
    name: 'Sałatka z tuńczykiem',
    description: 'Bukiet sałat, tuńczyk, czerwona cebula, oliwki, suszone pomidory, grzanki',
    price: 26,
    category: 'salads',
  },
  {
    id: 'salad-parmezan',
    name: 'Sałatka parmeńska',
    description: 'Bukiet sałat, szynka parmeńska, parmezan, pomidorki koktajlowe, grzanki',
    price: 39,
    category: 'salads',
  },
  {
    id: 'salad-grecka',
    name: 'Sałatka grecka',
    description: 'Sałata, pomidor, ogórek, cebula, feta, oliwki, grzanki',
    price: 30,
    category: 'salads',
    badge: 'vegetarian',
  },
  {
    id: 'salad-cesarz',
    name: 'Cezar z grzankami',
    description: 'Sałata romano, kurczak, parmezan, grzanki, sos cezar',
    price: 20,
    category: 'salads',
  },
  // MAINS
  {
    id: 'main-polendwiczki',
    name: 'Polędwiczki wieprzowe z bekonem',
    description: 'Polędwiczki zawijane w bekonie, podane z ziemniakami opiekanymi w ziołach',
    price: 27,
    category: 'mains',
    featured: true,
    badge: 'popular',
  },
  {
    id: 'main-burger',
    name: 'Burger wołowy',
    description: 'Ręcznie formowany kotlet wołowy, brioche, warzywa, sos własny, frytki',
    price: 27,
    category: 'mains',
  },
  {
    id: 'main-kurczak',
    name: 'Grillowana pierś z kurczaka',
    description: 'Ze szparagami, sosem śmietanowym i ziemniakami opiekanymi',
    price: 26,
    category: 'mains',
  },
  {
    id: 'main-indyk',
    name: 'Pierś z indyka',
    description: 'Faszerowana suszonymi pomidorami i fetą, z puree ziemniaczanym',
    price: 28,
    category: 'mains',
  },
  {
    id: 'main-miruny',
    name: 'Filet z miruny',
    description: 'Filet rybny w lekkim sosie cytrynowym, z warzywami i ryżem',
    price: 21,
    category: 'mains',
  },
  {
    id: 'main-losos',
    name: 'Łosoś po królewsku',
    description: 'Filet z łososia na kremowym risotto z szafranem i cytrusami',
    price: 35,
    category: 'mains',
    badge: 'popular',
  },
  // SOUPS
  {
    id: 'soup-krem-dyniowy',
    name: 'Krem dyniowy',
    description: 'Prażone pestki dyni, śmietana, olej dyniowy',
    price: 16,
    category: 'soups',
    badge: 'vegetarian',
  },
  {
    id: 'soup-pomodoro',
    name: 'Di Pomodoro con Ricotta',
    description: 'Klasyczna zupa pomidorowa z ricottą i bazylią',
    price: 12,
    category: 'soups',
    badge: 'vegetarian',
  },
  {
    id: 'soup-rosol',
    name: 'Rosół',
    description: 'Tradycyjny rosół z makaronem i jarzynami',
    price: 6,
    category: 'soups',
  },
  {
    id: 'soup-zurek',
    name: 'Żurek',
    description: 'Żurek z białą kiełbasą, jajkiem i chrzanem',
    price: 10,
    category: 'soups',
  },
  // DESSERTS
  {
    id: 'dessert-nalesniki-slodko',
    name: 'Naleśniki na słodko',
    description: 'Z masłem kakaowym, bananem i sosem czekoladowym',
    price: 16,
    category: 'desserts',
    badge: 'vegetarian',
  },
  {
    id: 'dessert-nalesniki',
    name: 'Naleśniki po naszemu',
    description: 'Z białym serem, owocami, bitą śmietaną i gałką lodów',
    price: 18,
    category: 'desserts',
    badge: 'popular',
  },
  {
    id: 'dessert-puchar',
    name: 'Puchar lodowy',
    description: 'Trzy gałki lodów z owocami, bitą śmietaną i sosem',
    price: 16,
    category: 'desserts',
    badge: 'vegetarian',
  },
  {
    id: 'dessert-ciasto',
    name: 'Ciasto firmowe',
    description: 'Pieczone przez nas aromatyczne ciasto dnia — zapytaj obsługę',
    price: 12,
    category: 'desserts',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    quote: 'Najlepsza pizza w Jaśle, bez żadnych wątpliwości. Ciasto jest lekkie, chrupiące od zewnątrz, a składniki naprawdę najwyższej jakości. Wracamy tu regularnie od trzech lat.',
    name: 'Katarzyna M.',
    context: 'Gość regularny',
    rating: 5,
  },
  {
    id: 2,
    quote: 'Niesamowita atmosfera i obsługa na najwyższym poziomie. Czuć, że każde danie jest przygotowane z sercem. Szczególnie polecam gnocchi z borowikami — absolutnie rewelacyjne.',
    name: 'Marek W.',
    context: 'Rezerwacja online',
    rating: 5,
  },
  {
    id: 3,
    quote: 'Toskania to miejsce, do którego wracam za każdym razem gdy jestem w Jaśle. Autentyczny klimat, doskonałe jedzenie i miła obsługa. Polecam wszystkim.',
    name: 'Agnieszka K.',
    context: 'Gość z polecenia',
    rating: 5,
  },
  {
    id: 4,
    quote: 'Zorganizowaliśmy tu urodziny dla 15 osób. Wszystko było dopięte na ostatni guzik — od dekoracji stołu, przez menu, po serwis. Naprawdę profesjonalne miejsce.',
    name: 'Tomasz i Ania',
    context: 'Przyjęcie urodzinowe',
    rating: 5,
  },
  {
    id: 5,
    quote: 'Łosoś po królewsku był absolutnym hitem. Tagliatelle z łososiem równie dobre. Wino dobrze dobrane przez obsługę. Wieczór na naprawdę wysokim poziomie.',
    name: 'Piotr R.',
    context: 'Kolacja biznesowa',
    rating: 5,
  },
  {
    id: 6,
    quote: 'Przyszłam sama z córką na lunch. Obsługa była cudowna dla dziecka. Jedzenie smaczne, porcje solidne, ceny uczciwe. Na pewno wrócimy.',
    name: 'Marta S.',
    context: 'Rodzinny obiad',
    rating: 5,
  },
  {
    id: 7,
    quote: 'Zamawiałam catering na firmowe spotkanie. Wszystko na czas, pięknie zapakowane, jedzenie gorące. Szef kuchni postarał się naprawdę wyjątkowo.',
    name: 'Dorota P.',
    context: 'Catering firmowy',
    rating: 5,
  },
]

export const GALLERY_IMAGES = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=82',
    alt: 'Wnętrze restauracji Toskania',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=82',
    alt: 'Pizza z pieca opalanego drewnem',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=82',
    alt: 'Eleganckie danie główne',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=800&q=82',
    alt: 'Makaron z łososiem',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1551183053-bf91798d765c?auto=format&fit=crop&w=800&q=82',
    alt: 'Antipasti i przystawki',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=800&q=82',
    alt: 'Atmosfera restauracji wieczorem',
  },
]

export const CONTACT = {
  address: 'ul. Stanisława Staszica 17A',
  city: '38-200 Jasło',
  phone: '+48 123 456 789',
  email: 'rezerwacje@toskania-jaslo.pl',
  hours: [
    { day: 'Poniedziałek – Piątek', time: '12:00 – 22:00' },
    { day: 'Sobota', time: '12:00 – 23:00' },
    { day: 'Niedziela', time: '12:00 – 21:00' },
  ],
  mapUrl: 'https://maps.google.com/?q=Restauracja+Toskania+Jasło',
}
