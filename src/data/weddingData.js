const weddingData = {
  couple: {
    groom: "Ajay",
    groomFull: "Ajay Solanki",
    bride: "Manjit",
    monogram: "/images/monogram.png",
    monogramAlt: "Ajay and Manjit monogram",
    // portrait: "/images/Wedding_couple_side.png",
    portrait: "/images/couple.jpg",
    portraitAlt: "Ajay and Manjit in wedding attire",
    heroSlides: [
      {
        // src: "/images/Wedding_couple_pre.png",
        src: "/images/couple.jpg",
        alt: "Ajay and Manjit pre-wedding portrait",
      },
      {
        // src: "/images/Wedding_couple_side.png",
        src: "/images/couple.jpg",
        alt: "Ajay and Manjit side portrait in wedding attire",
      },
      {
        // src: "/images/Wedding_couple_front.jpeg",
        src: "/images/couple.jpg",
        alt: "Ajay and Manjit front portrait in wedding attire",
      },
    ],
    // footerPortrait: "/images/Wedding_couple_pre.png",
    footerPortrait: "/images/couple.jpg",
  },
  blessing: "॥ श्री गणेशाय नमः ॥",
  doha: [
    "विघ्न हरण मंगल करण, श्री गणपति जी महाराज ।",
    "प्रथम निमन्त्रण आपको, पूर्ण करियो काज ॥",
  ],
  invitationTitle: "Wedding Invitation",
  quote:
    "Two hearts, one beautiful journey,\nand a lifetime of memories to begin.",
  host: {
    name: "Smt. Vinod Devi & Sh. Sharwan Solanki",
    line: "cordially invite you to the wedding of their loving son",
  },
  vivah: "शुभ विवाह",
  wedsLabel: "Weds",
  coverUnion: "Ajay weds Manjit",
  seal: ["Tap to", "Open"],
  groomFamily: {
    relation: "S/o",
    father: "Sh. Sharwan Solanki",
    mother: "Smt. Vinod Devi",
    place: "Grand S/o Late Sh. Jagdish Singh Ji Solanki",
  },
  brideFamily: {
    relation: "D/o",
    father: "Sh. Laxman Ji Bhanbheru",
    mother: "Smt. Saroj Devi",
    place: "Jodhkan (Sirsa)",
  },
  saveTheDate: {
    title: "Save the Date",
    month: "December",
    year: "2026",
  },
  calendar: {
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    startOffset: 2,
    daysInMonth: 31,
    marks: {
      8: { type: "wedding", label: "Baan", caption: "8 December" },
      12: { type: "reception", label: "Dinner", caption: "12 December" },
    },
  },
  celebrationsTitle: "Celebrations",
  celebrations: [
    {
      weekday: "Tuesday",
      date: "8 December 2026",
      title: "Baan",
      time: "4.15 P.M.",
      accent: "haldi",
    },
    {
      weekday: "Thursday",
      date: "10 December 2026",
      title: "Ladies Sangeet",
      time: "9.15 P.M.",
    },
    {
      weekday: "Saturday",
      date: "12 December 2026",
      title: "Departure of Barat",
      time: "6.15 P.M.",
      note: "From residence to Ruchi Palace",
      accent: "wedding",
    },
    {
      weekday: "Saturday",
      date: "12 December 2026",
      title: "Dinner",
      time: "7.15 P.M.",
      accent: "reception",
    },
  ],
  venue: {
    title: "The Wedding Venue",
    lines: ["Ruchi Palace", "Hisar Road, Bhattu Mandi", "Fatehabad, Haryana"],
    hint: "Tap to view location",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ruchi%20Palace%2C%20Hisar%20Road%2C%20Bhattu%20Mandi",
  },
  calendarEvent: {
    title: "Ajay & Manjit — Dinner",
    heading: "Ajay & Manjit",
    ceremony: "Dinner",
    dateLabel: "12 December 2026",
    place: "Ruchi Palace",
    region: "Hisar Road, Bhattu Mandi",
    location: "Ruchi Palace, Hisar Road, Bhattu Mandi, Fatehabad, Haryana",
    uid: "ajay-manjit-dinner-20261212@invitation",
    startDate: "20261212",
    endDate: "20261213",
    description: [
      "Ajay weds Manjit",
      "Saturday, 12 December 2026",
      "Dinner at 7.15 P.M.",
      "Venue: Ruchi Palace, Hisar Road, Bhattu Mandi",
    ].join("\n"),
  },
  message: {
    lines: [
      "With hearts full of happiness,",
      "we invite you to celebrate",
      "this beautiful beginning with us.",
    ],
    presence: "Your presence will make our special day even more memorable.",
    await: "We await your presence",
  },
  coupleMoment: {
    caption: "The Bride & The Groom",
  },
  family: {
    withLove: "With love & blessings from",
    familyName: "All Solanki Family",
    // godaraTitle: "The Godara Family",
    // godara: ["All Godara Family"],
    familyTitle: "The Solanki Family",
    flowersTitle: "Our Little Family Flowers",
    flowers: [],
    blessingsTitle: "With Blessings",
    blessings: [
      {
        title: "Bua – Fufa Paksh",
        names:
          "Smt. Maya Devi – Sh. Poonam Chand Ji, Smt. Ompati Devi – Sh. Mahender Ji, Smt. Roshni Devi – Sh. Ram Niwas Ji, Smt. Krishna Devi – Late Sh. Krishan Ji",
      },
      {
        title: "Maternal Side",
        names: "Sh. Mangeja Ram Ji, Subhash Ji, Rohtash Ji, Inder Ji & All Khudra Family, R/o Alipuria",
      },
      {
        title: "R.S.V.P.",
        names: "Sandeep Solanki, Surender Solanki, Deshraj Solanki",
      },
    ],
  },
  closing: {
    line: "Together with our families,\nwe look forward to celebrating\nthis beautiful day with you.",
  },
}

export default weddingData
