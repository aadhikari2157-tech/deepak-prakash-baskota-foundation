
// Foundation website content: book catalogue, news and gallery data.

var CATS = [
  "Nepali Publications",
  "Spirituality & Meditation",
  "Philosophy & Scripture",
  "Biography",
  "Education & Research"
];

var B = [
  {
    id: 11,
    t: "एक निष्ठावान् यात्री",
    en: "A Devoted Traveller",
    a: "भरतराज पौडेल, विवश वस्ती",
    c: "Nepali Publications",
    l: "Nepali",
    p: 700,
    d: 700,
    s: 50,
    m: 10,
    pop: 200,
    img: "--c11"
  },
  {
    id: 13,
    t: "भावातीत ध्यान (प्रश्नोत्तरसहित)",
    en: "Transcendental Meditation, with Questions and Answers",
    a: "महर्षि महेश योगी · अनु. माधवप्रसाद अर्याल",
    c: "Spirituality & Meditation",
    l: "Nepali",
    p: 500,
    d: 450,
    s: 18,
    m: 8,
    pop: 90,
    img: "--c13",
    desc: "Teachings on Transcendental Meditation in question-and-answer form, translated into Nepali by माधवप्रसाद अर्याल."
  },
  {
    id: 12,
    t: "बैंक र बजार",
    en: "Bank and Market",
    a: "महर्षि महेश योगी",
    c: "Spirituality & Meditation",
    l: "Nepali",
    p: 250,
    d: 250,
    s: 30,
    m: 10,
    pop: 80,
    img: "--c12",
    desc: "A talk given in London in 1960, published in Nepali."
  },
  {
    id: 17,
    t: "श्रीमद्भगवद्गीतामा महर्षि महेश योगी",
    en: "The Bhagavad Gita with Commentary, Chapters 1–6",
    a: "महर्षि महेश योगी · अनु. माधवप्रसाद अर्याल",
    c: "Philosophy & Scripture",
    l: "Nepali",
    p: 650,
    d: 600,
    s: 12,
    m: 10,
    pop: 85,
    img: "--c17",
    desc: "A new translation and commentary on chapters 1–6 of the Bhagavad Gita, translated into Nepali by माधवप्रसाद अर्याल."
  },
  {
    id: 16,
    t: "अमृत कण",
    en: "Drops of Nectar",
    a: "नेपाली अनुवाद: भरतराज पौडेल",
    c: "Spirituality & Meditation",
    l: "Nepali",
    p: 350,
    d: 350,
    s: 40,
    m: 10,
    pop: 60,
    img: "--c16",
    desc: "Published in Nepali translation by भरतराज पौडेल."
  },
  {
    id: 15,
    t: "शङ्कराचार्य स्वामी ब्रह्मानन्द सरस्वतीको सङ्क्षिप्त जीवनी",
    en: "A Short Biography of Swami Brahmananda Saraswati",
    a: "नेपाली अनुवाद: मीनराज अधिकारी",
    c: "Biography",
    l: "Nepali",
    p: 300,
    d: 300,
    s: 25,
    m: 8,
    pop: 55,
    img: "--c15",
    desc: "A concise life of Shankaracharya Swami Brahmananda Saraswati, in Nepali translation by मीनराज अधिकारी."
  },
  {
    id: 14,
    t: "International Conference to Re-Establish Ideal Vedic India: Proceedings",
    en: "",
    a: "New Delhi, 20–22 February 2015",
    c: "Education & Research",
    l: "English",
    p: 2500,
    d: 2500,
    s: 6,
    m: 5,
    pop: 30,
    img: "--c14",
    desc: "Proceedings of the International Conference to Re Establish Ideal Vedic India, held in New Delhi on 20–22 February 2015. Cloth-bound edition."
  }
];

var NEWS = [
  {
    tag: "Event",
    date: "Recent",
    t: "Book inauguration at the Bagmati Province Nepal Police Club",
    kind: "photo",
    img: "/deepak-prakash-foundation/assets/image-01.jpg",
    ex: "A new book was formally presented during the assembly of Bagmati Province Nepal Police Club.",
    body: [
      "A new book was formally inaugurated during the assembly of Bagmati Province Nepal Police Club.",
      "Guests on stage took part in the ceremony, and copies of the publication were presented to those attending."
    ]
  },
  {
    tag: "New release",
    date: "Now available",
    t: "New Nepali publication: एक निष्ठावान् यात्री",
    kind: "cover",
    kind:"photo", img:"assets/image-01.jpg",
    ex: "Now in the bookstore for NPR 700, with delivery across Nepal.",
    body: [
      "The new Nepali-language book by भरतराज पौडेल and विवश वस्ती is now available in our bookstore for NPR 700."
    ],
    book: 11
  }
];

var GAL = [
  { img: "--hp", cap: "Reflections" },
  { img: "--nw1", cap: "Book inauguration" },
  { img: "--c11", cap: "एक निष्ठावान् यात्री", cover: 1 },
  { img: "--c13", cap: "भावातीत ध्यान", cover: 1 },
  { img: "--c17", cap: "श्रीमद्भगवद्गीतामा महर्षि महेश योगी", cover: 1 },
  { img: "--c16", cap: "अमृत कण", cover: 1 }
];
