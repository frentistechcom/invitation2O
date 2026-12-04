export interface CategorySeoData {
  categorySlug: string;
  categoryName: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  heroBadge: string;
  leadParagraph: string;
  aboutCategory: {
    heading: string;
    paragraphs: string[];
  };
  howToSteps: {
    heading: string;
    intro: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  howItHelps: {
    heading: string;
    intro: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  wordingExamples: {
    heading: string;
    examples: {
      label: string;
      text: string;
    }[];
  };
  detailedGuide: {
    heading: string;
    paragraphs: string[];
  };
  keyFeatures: {
    title: string;
    description: string;
  }[];
  regionalEditionsTitle: string;
  regionalLinks: {
    title: string;
    href: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  stuffedKeywords: string[];
}

export const CATEGORY_SEO_DATA: Record<string, CategorySeoData> = {
  "naming-ceremony": {
    categorySlug: "naming-ceremony",
    categoryName: "Naming Ceremony & Namkaran",
    h1: "Free Online Naming Ceremony & Namkaran Invitation Card Maker",
    seoTitle: "Naming Ceremony Invitation Card Maker Online Free - 300 DPI Namkaran Cards",
    metaDescription:
      "Design personalized Naming Ceremony & Namkaran invitation cards online for free. Cute cradle swing designs, venue Google Maps QR code, Devanagari & English fonts, and instant 300 DPI WhatsApp download.",
    heroBadge: "100% Free Naming Ceremony Studio • No Watermark",
    leadParagraph:
      "Celebrate your baby's naming milestone with handcrafted digital and print-ready invitation cards. Choose from traditional wooden cradle swings, golden glitter stars, Bal Gopal motifs, and modern pastel watercolor themes. Add parents' and grandparents' names, muhurat timings, and a scannable Google Maps venue QR code in English, Marathi, or Hindi.",
    aboutCategory: {
      heading: "What Is a Naming Ceremony & Namkaran Invitation Card?",
      paragraphs: [
        "Welcoming a newborn into the family and announcing their name is one of the warmest milestones in Indian households. Whether your family celebrates a traditional Vedic Namkaran Sanskar, a Maharashtrian Barse (बारसे व पाळणा), a South Indian Thottil or Peyar Soottu Vizha, or a modern naming day brunch, an invitation card is how you gather elders, relatives, and close friends under one roof to bless the baby.",
        "Our Naming Ceremony invitation card collection brings together culturally rooted artwork—such as decorated wooden cradles, lotus blossoms, Bal Gopal flutes, and soft starlit nursery scenes—paired with clean, readable typography. Every invitation card background is pre-arranged with dedicated spaces for the baby's name, parents' and grandparents' names, ceremony date, and lunch or dinner timings.",
        "Instead of spending days coordinating with a local print shop or struggling with complex graphic software, you can use our free online invitation card maker directly from your phone or laptop. Personalize any invitation card design in under two minutes and export a crisp, watermark-free file ready for both WhatsApp sharing and 300 DPI studio printing.",
      ],
    },
    howToSteps: {
      heading: "How to Create a Naming Ceremony Invitation Card in 4 Easy Steps",
      intro: "Follow these simple steps to customize and download your baby's Namkaran or Barse card:",
      steps: [
        {
          title: "Pick Your Cradle or Nursery Invitation Card Design",
          description:
            "Browse the Naming Ceremony templates above in English, Marathi, or Hindi. Click any card frame to inspect its layout, or tap 'Edit' to launch the studio immediately.",
        },
        {
          title: "Edit Baby, Parents & Grandparents Names",
          description:
            "Tap any text line on the canvas to replace the demo wording with your baby's name, parents' names, ceremony muhurat, and venue address. Switch fonts or type in Marathi and Hindi Devanagari effortlessly.",
        },
        {
          title: "Add a Baby Photo & Google Maps Venue QR Code",
          description:
            "Use 'Add Image' to place a cute portrait of your newborn onto the invitation background, and paste your Google Maps link to generate a scannable venue QR code.",
        },
        {
          title: "Download 300 DPI Image or PDF & Share",
          description:
            "Export your finished invitation card with zero watermarks in high-resolution PNG, JPG, or print-ready PDF. Send it straight to family WhatsApp groups or print it on cardstock.",
        },
      ],
    },
    howItHelps: {
      heading: "How Our Online Naming Ceremony Card Maker Helps Your Family",
      intro: "Designed around real Indian family needs, here is why parents and grandparents love using this studio:",
      points: [
        {
          title: "Saves Time & Designer Fees",
          description:
            "No waiting for proofs or paying ₹500–₹1,500 per edit. Make unlimited text, color, and photo updates yourself for free anytime.",
        },
        {
          title: "Zero Watermarks & True 300 DPI Clarity",
          description:
            "Every export is crisp enough for 300 GSM textured cardstock printing while staying lightweight for instant WhatsApp forwarding.",
        },
        {
          title: "No More Lost-Guest Phone Calls",
          description:
            "The built-in Google Maps QR code lets relatives scan the card and start turn-by-turn navigation straight to your home or banquet hall.",
        },
        {
          title: "Authentic English, Marathi & Hindi Support",
          description:
            "Combine English event details with traditional Sanskrit shlokas, Marathi Barse wording, or Hindi Namkaran verses in one clean layout.",
        },
      ],
    },
    wordingExamples: {
      heading: "Ready-to-Use Naming Ceremony Invitation Wording Ideas",
      examples: [
        {
          label: "Classic English Namkaran Wording",
          text: "With joyful hearts and blessings from elders, Ananya & Vikram invite you to celebrate the Naming Ceremony of our little prince. Join us on Sunday, 18th May at 11:30 AM for the cradle ceremony followed by lunch.",
        },
        {
          label: "Traditional Marathi Barse Wording",
          text: "|| श्री गणेशाय नमः || आमच्या लाडक्या बाळाच्या बारसे (नामकरण) सोहळ्यास आपण सहकुटुंब उपस्थित राहून बाळास शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
        },
      ],
    },
    detailedGuide: {
      heading: "How to Create a Professional Naming Ceremony Invitation in 2 Minutes",
      paragraphs: [
        "With InvitationCardMaker.in, you no longer need expensive graphic designers or complicated software. Simply browse our curated collection of high-resolution templates, click on any text box to edit names, date, and venue details, paste your venue Google Maps link to generate an instant scannable QR code, and export your 300 DPI print-ready image with zero watermarks.",
        "Our canvas studio fully supports Indian regional languages. You can seamlessly type or paste Marathi, Hindi, Telugu, Tamil, and Gujarati text using authentic Google Fonts like Poppins, Rozha One, Yatra One, and Inter.",
      ],
    },
    keyFeatures: [
      {
        title: "Google Maps Venue QR Code",
        description:
          "Help your guests arrive smoothly by adding a scannable Google Maps pin code directly on the invitation card.",
      },
      {
        title: "Ultra-Clear 300 DPI Quality",
        description:
          "Export uncompressed high-resolution cards suitable for professional 300 GSM cardstock printing and photo studio prints.",
      },
      {
        title: "WhatsApp & Mobile Ready",
        description:
          "Optimized 2:3 vertical aspect ratio that displays sharply on iPhone and Android screens without WhatsApp compression artifacts.",
      },
      {
        title: "Multi-Language & Devanagari Fonts",
        description:
          "Pair English headers with sacred Sanskrit Shlokas or Marathi/Hindi text using Google Fonts like Rozha One and Yatra One.",
      },
    ],
    regionalEditionsTitle: "Special Regional Editions in Marathi, Hindi & English",
    regionalLinks: [
      {
        title: "Marathi Namkaran Card (नामकरण पत्रिका)",
        href: "/marathi/namkaran-invitation-card-maker-marathi",
        description:
          "Authentic Marathi Barse & Namkaran invitation cards with traditional cradle themes, Palna geet, and bilingual Marathi-English wording.",
      },
      {
        title: "Hindi Namkaran Sanskar (नामकरण संस्कार)",
        href: "/hindi/namkaran-sanskar-invitation-card-maker-hindi",
        description:
          "Vedic Namkaran Sanskar invitation cards in Hindi with Bal Gopal art, Havan timings, and auspicious shlokas.",
      },
      {
        title: "English Naming Ceremony Maker",
        href: "/english/naming-ceremony-invitation-card-maker-english",
        description:
          "Dedicated guide for naming day celebrations with modern digital designs, baby boy/girl wording, and venue QR code.",
      },
    ],
    faqs: [
      {
        question: "How do I make a naming ceremony invitation card online for free?",
        answer:
          "Select any template from our Naming Ceremony category above. Click 'Customize' to launch the online studio. Edit the baby's name, parents' names, date, and venue. Optionally add a Google Maps venue QR code and download your 300 DPI print-ready image instantly.",
      },
      {
        question: "Can I add the baby's photo to the naming ceremony card?",
        answer:
          "Yes! Click the 'Add Image' button in the toolbar, select your favorite photo of your baby, and adjust its position and size anywhere on your card.",
      },
      {
        question: "Is there any watermark on the downloaded card?",
        answer:
          "No, there is 100% zero watermark. All downloads are completely free and unbranded in full 300 DPI resolution.",
      },
      {
        question: "Can I write invitation wording in Marathi or Hindi?",
        answer:
          "Yes! You can type or paste Marathi and Hindi Devanagari text directly into any text field. Our editor supports Google Fonts like Poppins, Rozha One, and Yatra One for beautiful typography.",
      },
    ],
    stuffedKeywords: [
      "naming ceremony invitation card maker online free",
      "baby naming ceremony card maker with photo",
      "namkaran invitation card maker in marathi and english",
      "barse nimantran patrika format online",
      "namkaran sanskar invitation card maker free",
      "cradle ceremony invitation card editor",
      "invitation card design",
      "invitation card maker",
    ],
  },

  wedding: {
    categorySlug: "wedding",
    categoryName: "Wedding & Lagna Patrika",
    h1: "Free Online Indian Wedding Invitation Card Maker - 300 DPI Shaadi Cards",
    seoTitle: "Indian Wedding Invitation Card Maker Online Free - Royal Shaadi & Lagna Patrika",
    metaDescription:
      "Create luxury Indian wedding invitations, marriage invitation cards, and engagement invitation cards with name editing free. Royal motifs, Google Maps QR code, and 300 DPI WhatsApp download.",
    heroBadge: "Royal Indian Wedding Studio • 100% Free",
    leadParagraph:
      "Craft timeless wedding invitation cards, Hindu marriage invitation cards, engagement invitation cards with name editing free, and Marathi Lagna Patrika online. Personalize Dulha-Dulhan names, Sangeet & Haldi dates, and add an interactive Google Maps venue locator.",
    aboutCategory: {
      heading: "What Are Wedding, Marriage & Engagement Invitation Cards?",
      paragraphs: [
        "An Indian wedding is a multi-day celebration of heritage, family warmth, and sacred rituals—beginning with the Engagement (Sagai / Ring Ceremony) and flowing through Ganesh Pooja, Haldi, Mehendi, Sangeet, Pheras, and Reception. Your wedding invitation card is the keepsake that formally welcomes loved ones into every chapter of that celebration.",
        "Our collection of wedding invitation templates covers classic Hindu marriage invitation cards with Lord Ganesha shlokas and Kalash borders, royal Rajasthani elephant processions, Marathi Lagna Patrika layouts, and modern floral rose-gold frames ideal for an engagement invitation card with name editing free. Each invitation card background is thoughtfully composed so couple names, family hosts, and muhurat timings stand out clearly.",
        "Instead of waiting days for a graphic designer or sending heavy wedding invitation video files that buffer, lose sharpness, or get skipped in busy WhatsApp chats, a 300 DPI digital wedding invitation opens immediately on every phone—and can also be handed directly to an offset printer.",
      ],
    },
    howToSteps: {
      heading: "How to Design Your Wedding or Engagement Invitation Card in 4 Steps",
      intro: "Create a royal wedding invitation or engagement card right in your browser:",
      steps: [
        {
          title: "Choose a Wedding or Engagement Invitation Template",
          description:
            "Browse traditional Dulha-Dulhan, royal elephant, mandap, or modern floral wedding invitation templates. Pick the style that matches your ceremony mood.",
        },
        {
          title: "Edit Bride, Groom & Family Names Free",
          description:
            "Tap any text layer to update the couple's names, parents' and grandparents' names, auspicious shlokas, and Haldi, Sangeet, or Reception timings.",
        },
        {
          title: "Generate Your Venue Google Maps QR Code",
          description:
            "Paste your banquet hall, temple, or lawn Google Maps link into the QR tool so outstation guests can scan and navigate straight to the mandap.",
        },
        {
          title: "Export 300 DPI Card for WhatsApp & Print",
          description:
            "Download your marriage invitation card in crisp PNG, JPG, or PDF with zero watermarks—ready for WhatsApp broadcasts or local print shops.",
        },
      ],
    },
    howItHelps: {
      heading: "How Our Wedding Invitation Card Maker Helps Couples & Families",
      intro: "Built for real Indian weddings where multiple events, languages, and outstation guests come together:",
      points: [
        {
          title: "Instant Name & Event Editing for Free",
          description:
            "Need an engagement invitation card with name editing free or a quick date update? Edit unlimited versions for Haldi, Mehendi, Sangeet, and Wedding without extra charges.",
        },
        {
          title: "Faster & Clearer Than Heavy Wedding Invitation Videos",
          description:
            "Unlike large wedding invitation video files that take forever to download on mobile data, a 300 DPI card loads in one second and keeps every detail readable.",
        },
        {
          title: "Scannable Venue Navigation for Outstation Guests",
          description:
            "Guests travelling from other cities simply scan the Google Maps QR code on your wedding invitation instead of calling hosts for landmark directions.",
        },
        {
          title: "Bilingual Marathi, Hindi & English Typography",
          description:
            "Pair sacred Sanskrit mantras and Marathi Lagna Patrika text with clean English schedules on a single balanced invitation card background.",
        },
      ],
    },
    wordingExamples: {
      heading: "Popular Wedding & Engagement Invitation Wording Samples",
      examples: [
        {
          label: "Traditional Indian Wedding Invitation Wording",
          text: "|| श्री गणेशाय नमः || Together with their families, Aditya & Sanjana joyfully invite you to bless their wedding ceremony on Sunday, 24th November at 11:15 AM, followed by Reception Lunch at Royal Orchid Banquet.",
        },
        {
          label: "Engagement / Ring Ceremony Wording",
          text: "Two hearts, one promise. Join us to celebrate the Engagement Ceremony of Rohan & Meera on Saturday, 14th December at 6:30 PM. Your presence and blessings mean the world to us.",
        },
      ],
    },
    detailedGuide: {
      heading: "Design Royal Indian Wedding, Marriage & Engagement Invitations with Ease",
      paragraphs: [
        "Whether you are looking for traditional marriage invitation card layouts, royal wedding invitation templates, or an engagement invitation card with name editing free, our online invitation card maker lets you customize every line of text in seconds. Each invitation card background is crafted with authentic cultural motifs like Lord Ganesha, Kalash, royal elephants, peacock feathers, and gold foil borders.",
        "Instead of waiting days for a designer or sending heavy wedding invitation video files that buffer and lose clarity on WhatsApp, you can download a crisp 300 DPI digital wedding invitation card that opens instantly on every guest's phone—and prints cleanly at any local offset press.",
      ],
    },
    keyFeatures: [
      {
        title: "Traditional Hindu Cultural Motifs",
        description:
          "Incorporate sacred Ganesha shlokas, mangal sutra, kalash, and royal palace arches into your wedding card design.",
      },
      {
        title: "Multi-Day Event Program",
        description:
          "Customize schedules for Engagement, Haldi, Mehendi, Sangeet, Wedding Muhurat, and Reception on one elegant digital invite.",
      },
      {
        title: "Interactive Google Maps QR",
        description:
          "Guests simply scan the card with their smartphone camera to open GPS turn-by-turn navigation straight to the wedding hall.",
      },
      {
        title: "Print-Ready 300 DPI Output",
        description:
          "Download in vector-sharp resolution suitable for luxury wedding card printing presses or instant WhatsApp broadcasting.",
      },
    ],
    regionalEditionsTitle: "Regional Wedding Invitations in Marathi, Hindi & English",
    regionalLinks: [
      {
        title: "Marathi Lagna Patrika (लग्न पत्रिका)",
        href: "/marathi/lagna-patrika-maker-marathi",
        description: "Authentic Marathi wedding cards with traditional shlokas, kalash, and fonts.",
      },
      {
        title: "Hindi Vivah Nimantran (विवाह निमंत्रण)",
        href: "/hindi/vivah-nimantran-patrika-maker-hindi",
        description: "Traditional Hindi wedding card wording and sacred Vedic verses.",
      },
      {
        title: "English Wedding Invitation Maker",
        href: "/english/wedding-invitation-card-maker-english",
        description: "Royal Indian wedding cards in English with Google Maps venue QR code.",
      },
    ],
    faqs: [
      {
        question: "Can I download my wedding card in print quality?",
        answer:
          "Yes! All wedding invitation templates export in 300 DPI resolution, which is the exact standard required by printing presses and digital photo labs.",
      },
      {
        question: "Can I make an engagement invitation card with name editing free?",
        answer:
          "Yes! Open any floral or royal wedding template in our studio, replace the heading with 'Engagement Ceremony' or 'Ring Ceremony', edit the couple's names and venue details for free, and download with zero watermarks.",
      },
      {
        question: "How do I add our venue location on Google Maps?",
        answer:
          "Click the QR Code tool in the editor, paste your Google Maps link, and a scannable QR code will be placed on your card.",
      },
      {
        question: "Why choose a 300 DPI wedding invitation card over a wedding invitation video?",
        answer:
          "A 300 DPI digital wedding invitation card loads instantly on WhatsApp without buffering, keeps dates and venue addresses crystal clear when zoomed in, and can also be printed physically.",
      },
    ],
    stuffedKeywords: [
      "wedding invitation card",
      "wedding invitation",
      "wedding invitation templates",
      "marriage invitation card",
      "engagement invitation card",
      "engagement invitation",
      "engagement invitation card with name editing free",
      "wedding invitation video",
      "invitation card design",
      "invitation card background",
      "indian wedding invitation card maker online free",
      "lagna patrika maker online in marathi and english",
    ],
  },

  "baby-shower": {
    categorySlug: "baby-shower",
    categoryName: "Baby Shower & Dohale Jevan",
    h1: "Free Online Baby Shower & Dohale Jevan Invitation Card Maker",
    seoTitle: "Baby Shower Invitation Card Maker Online Free - Godh Bharai & Dohale Jevan",
    metaDescription:
      "Design traditional Godh Bharai, Dohale Jevan, Seemantham, and modern Baby Shower invitations online. Add venue Google Maps QR code and download free 300 DPI print-ready cards.",
    heroBadge: "Baby Shower & Godh Bharai Studio • 100% Free",
    leadParagraph:
      "Celebrate the mother-to-be with joyous baby shower invitation cards, Dohale Jevan, and Godh Bharai invites. Choose from floral swings, Bal Gopal themes, and pastel nurseries with bilingual English, Hindi, and Marathi wording.",
    aboutCategory: {
      heading: "What Is a Baby Shower, Godh Bharai & Dohale Jevan Invitation Card?",
      paragraphs: [
        "In Indian families, welcoming a baby begins months before arrival with cherished celebrations for the mother-to-be—known as Godh Bharai in North India, Dohale Jevan & Oti Bharane in Maharashtra, Seemantham & Valaikappu in South India, and Shrimant in Gujarat. A warm baby shower invitation card brings relatives, friends, and elders together to shower blessings, traditional sweets, and joyful memories.",
        "Our baby shower invitation collection features hand-illustrated Indian couple portraits, floral jhula swings (Phulancha Palna), serene sage-green botanicals, and soft meadow artwork. Every invitation background is balanced so your ceremony date, Oti Bharane or lunch timings, and venue details remain crisp and easy to read.",
        "Whether you prefer a classic English baby shower invitation, a Marathi Dohale Jevan patrika, or a Hindi Godh Bharai card, you can customize every line right on your phone and download a print-ready 300 DPI image without any watermarks.",
      ],
    },
    howToSteps: {
      heading: "How to Make a Baby Shower Invitation Card Online in 4 Steps",
      intro: "Create a heartfelt Godh Bharai, Dohale Jevan, or modern baby shower invite in two minutes:",
      steps: [
        {
          title: "Select Your Baby Shower Invitation Background",
          description:
            "Pick from traditional Marathi Dohale Jevan swings, Indian couple mandala art, or soft pastel floral baby shower invitation card templates above.",
        },
        {
          title: "Customize Parents-to-Be Names & Timings",
          description:
            "Tap any text box to enter the expecting parents' names, ceremony date, Godh Bharai or Oti Bharane muhurat, and lunch or high-tea details.",
        },
        {
          title: "Add a Couple Photo & Google Maps QR Code",
          description:
            "Optionally upload a maternity photo onto the card and paste your home or banquet Google Maps link to generate an instant venue QR code.",
        },
        {
          title: "Download 300 DPI Card & Share on WhatsApp",
          description:
            "Export your finished baby shower invitation card in PNG, JPG, or PDF with zero watermarks—ready for family WhatsApp groups and local printing.",
        },
      ],
    },
    howItHelps: {
      heading: "How This Baby Shower Card Maker Helps Expecting Families",
      intro: "Thoughtfully built so expecting parents and family hosts can invite everyone effortlessly:",
      points: [
        {
          title: "Culturally Authentic Motifs & Regional Wording",
          description:
            "Includes dedicated layouts for Dohale Jevan, Godh Bharai, and English baby showers with authentic Marathi, Hindi, and English fonts.",
        },
        {
          title: "Zero Design Skills or App Downloads Needed",
          description:
            "Edit names, dates, and colors directly in your mobile or desktop browser in under two minutes with instant live preview.",
        },
        {
          title: "One-Scan Google Maps Venue Directions",
          description:
            "Friends and aunties attending from across the city can scan the card's QR code to open exact GPS directions to your venue.",
        },
        {
          title: "100% Free 300 DPI Print & WhatsApp Quality",
          description:
            "No hidden fees or watermarks—your baby shower invitation stays razor-sharp on phone screens and 300 GSM printed cards.",
        },
      ],
    },
    wordingExamples: {
      heading: "Sample Baby Shower, Dohale Jevan & Godh Bharai Wording",
      examples: [
        {
          label: "English Baby Shower Invitation Wording",
          text: "A little bundle of joy is on the way! Join us as we celebrate Priya & Arjun at their Baby Shower on Sunday, 10th November at 4:00 PM at Lotus Banquet Hall.",
        },
        {
          label: "Marathi Dohale Jevan Wording",
          text: "|| श्री गणेशाय नमः || सौ. स्नेहा व श्री. मंदार यांच्या लाडक्या बाळाच्या आगमनानिमित्त आयोजित डोहळे जेवण व ओटी भरणे समारंभास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.",
        },
      ],
    },
    detailedGuide: {
      heading: "Celebrate the Miracle on the Way with Custom Baby Shower Invitations",
      paragraphs: [
        "In Indian culture, welcoming a new baby begins months before birth with sacred celebrations like Godh Bharai (North India), Dohale Jevan & Oti Bharane (Maharashtra), Seemantham & Valaikappu (South India), and Shrimant (Gujarat).",
        "With our free invitation card maker, you can design a warm baby shower invitation card in minutes without needing design skills. Pick a soft floral swing, Bal Gopal, or pastel nursery invitation background, personalize the parents-to-be names, lunch timings, and venue QR code, and export in 300 DPI with zero watermarks.",
      ],
    },
    keyFeatures: [
      {
        title: "Floral Swings & Green Bangles",
        description:
          "Traditional motifs like Phulancha Palna, green chuda bangles, and lotus blossoms for authentic celebrations.",
      },
      {
        title: "Google Maps Venue QR Code",
        description: "Let your loved ones find your banquet hall or home address with one simple camera scan.",
      },
      {
        title: "Marathi, Hindi & English Fonts",
        description:
          "Write authentic Dohale Jevan, Godh Bharai, or modern English baby shower wording with clean regional typography.",
      },
      {
        title: "Print-Ready 300 DPI & WhatsApp Fit",
        description:
          "Vertical 2:3 card ratio looks crisp on mobile screens and prints cleanly at any local photo lab.",
      },
    ],
    regionalEditionsTitle: "Regional Baby Shower Editions in Marathi, Hindi & English",
    regionalLinks: [
      {
        title: "Marathi Dohale Jevan (डोहळे जेवण व ओटी भरणे)",
        href: "/marathi/dohala-jewan-invitation-card-make-marathi",
        description: "Authentic Marathi Dohale Jevan cards with traditional customs, green bangles, and wording.",
      },
      {
        title: "Hindi Godh Bharai (गोद भराई निमंत्रण)",
        href: "/hindi/godh-bharai-invitation-card-maker-hindi",
        description: "Traditional Hindi baby shower wording with Bal Gopal art and blessings.",
      },
      {
        title: "English Baby Shower Maker",
        href: "/english/baby-shower-invitation-card-maker-english",
        description: "Chic pastel florals and cute cradle themes with venue QR code.",
      },
    ],
    faqs: [
      {
        question: "Can I type in regional Indian languages like Marathi and Hindi?",
        answer:
          "Yes, our editor supports Marathi, Hindi, Tamil, Telugu, Gujarati, and English with built-in Devanagari fonts.",
      },
      {
        question: "Is this baby shower invitation card maker completely free?",
        answer:
          "Yes, it is 100% free with zero watermarks and no sign-up required. You can download unlimited 300 DPI cards.",
      },
      {
        question: "Can I add a photo of the parents-to-be on the card?",
        answer:
          "Yes! Tap 'Add Image' in the editor toolbar to upload a couple photo and place it anywhere on the invitation card background.",
      },
    ],
    stuffedKeywords: [
      "baby shower invitation",
      "baby shower invitation card",
      "baby shower invitation card maker online free",
      "godh bharai invitation card in hindi and english",
      "dohale jevan invitation card maker in marathi",
      "seemantham invitation card maker online",
      "valaikappu invitation card in tamil",
      "invitation card design",
      "invitation background",
      "baby shower whatsapp invitation with venue qr code",
    ],
  },

  housewarming: {
    categorySlug: "housewarming",
    categoryName: "Housewarming & Griha Pravesh",
    h1: "Free Online Housewarming & Griha Pravesh Invitation Card Maker",
    seoTitle: "Griha Pravesh & Housewarming Invitation Card Maker Online Free",
    metaDescription:
      "Create auspicious Griha Pravesh & Vastu Shanti invitation cards online. Traditional Kalash, marigold toran, Google Maps QR code, and free 300 DPI high-resolution download.",
    heroBadge: "Griha Pravesh & New Home Studio • 100% Free",
    leadParagraph:
      "Announce your new home with auspicious Griha Pravesh, Vastu Shanti, and modern housewarming invitation cards. Customize puja timings, add your home Google Maps QR code, and download in 300 DPI.",
    aboutCategory: {
      heading: "What Is a Housewarming, Griha Pravesh & Vastu Shanti Invitation Card?",
      paragraphs: [
        "Stepping into a new home is one of life's proudest milestones. Across India, families celebrate this moment with a sacred Griha Pravesh, Vastu Shanti Puja, Satyanarayan Katha, or a warm housewarming dinner—inviting elders, relatives, and friends to fill the new rooms with positivity and blessings.",
        "Our housewarming invitation card collection includes traditional artwork featuring mango-leaf torans, holy Kalash, Lord Ganesha, Kamadhenu Gau Pooja, and Tulsi Vrindavan, alongside modern twilight villa and cozy apartment designs. Each invitation card background leaves clean space for your Puja muhurat, Prasad lunch or dinner timings, and full tower/flat address.",
        "Because new apartments and villas are often in developing neighborhoods that guests haven't visited before, every card lets you embed a scannable Google Maps QR code right beside your address.",
      ],
    },
    howToSteps: {
      heading: "How to Create a Griha Pravesh or Housewarming Card in 4 Steps",
      intro: "Design your new home blessing invitation in under two minutes:",
      steps: [
        {
          title: "Pick a Traditional or Modern Housewarming Design",
          description:
            "Choose from Kalash & Swastik, Ganesha banana-tree, Gau Pooja, or modern twilight cottage invitation card designs above.",
        },
        {
          title: "Enter Puja Timings & New Home Address",
          description:
            "Tap any text block to add your family names, Vastu Shanti or Griha Pravesh muhurat, and your new apartment, society, or villa address.",
        },
        {
          title: "Attach Your New Home's Google Maps QR Code",
          description:
            "Paste your new home's Google Maps pin link so guests can scan the invitation card and drive straight to your gate without calling.",
        },
        {
          title: "Download 300 DPI Image or PDF & Invite Guests",
          description:
            "Save your watermark-free card in high-resolution PNG, JPG, or PDF to share on WhatsApp or print for elders and neighbors.",
        },
      ],
    },
    howItHelps: {
      heading: "How Our Housewarming Card Maker Helps New Homeowners",
      intro: "Practical features built for busy families moving into a new home:",
      points: [
        {
          title: "Eliminates 'Where Is Your New Building?' Calls",
          description:
            "Your new society or villa pin is embedded right on the card as a scannable Google Maps QR code, saving you dozens of phone calls on puja morning.",
        },
        {
          title: "Auspicious Marathi, Hindi & English Templates",
          description:
            "Includes dedicated Vastu Shanti, Griha Pravesh, and modern housewarming wording with Devanagari font support.",
        },
        {
          title: "Print-Ready 300 DPI for Physical Cards",
          description:
            "Hand-deliver crisp printed cards to elders and new neighbors, and forward the exact same design on WhatsApp.",
        },
        {
          title: "100% Free & Ready in 2 Minutes",
          description:
            "No sign-up, no watermarks, and instant editing on your smartphone while you are unpacking.",
        },
      ],
    },
    wordingExamples: {
      heading: "Housewarming & Griha Pravesh Wording Templates",
      examples: [
        {
          label: "English Griha Pravesh Wording",
          text: "With gratitude and joy, the Sharma family invites you to the Griha Pravesh & Housewarming Ceremony of our new home on Sunday, 8th December. Puja at 10:00 AM followed by lunch.",
        },
        {
          label: "Marathi Vastu Shanti Wording",
          text: "|| श्री गणेशाय नमः || आमच्या नवीन वास्तूच्या शुभप्रसंगी आयोजित वास्तुशांती व सत्यनारायण महापूजेस आपण सहकुटुंब उपस्थित राहून शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
        },
      ],
    },
    detailedGuide: {
      heading: "Blessing Your New Home with Loved Ones",
      paragraphs: [
        "Stepping into a new home is one of life's proudest milestones. A Griha Pravesh or Vastu Shanti ceremony brings elders, neighbors, and close friends together for positive energy, sacred rituals, and shared meals.",
        "Choose a traditional mango-leaf toran, sacred Kalash, or twilight villa invitation card background, update the family names and Puja muhurat in English, Marathi, or Hindi, and attach an interactive Google Maps QR code so guests can drive straight to your new doorstep without calling for directions.",
      ],
    },
    keyFeatures: [
      {
        title: "Sacred Kalash & Toran Artwork",
        description: "Authentic Vedic symbols like mango leaf torans, holy Kalash, and Swastik.",
      },
      {
        title: "Exact Doorstep Location QR",
        description: "Paste your new apartment or villa Google Maps pin for seamless navigation.",
      },
      {
        title: "Regional Language Typography",
        description: "Type or paste Marathi Vastu Shanti and Hindi Griha Pravesh text with crisp Devanagari fonts.",
      },
      {
        title: "300 DPI Print & WhatsApp Export",
        description: "Download sharp, watermark-free PNG, JPG, or PDF files in seconds.",
      },
    ],
    regionalEditionsTitle: "Regional Griha Pravesh Editions in Marathi, Hindi & English",
    regionalLinks: [
      {
        title: "Marathi Vastu Shanti (वास्तु शांत व गृहप्रवेश)",
        href: "/marathi/vastu-shanti-invitation-card-maker-marathi",
        description: "Traditional Marathi Vastu Shanti invitation cards and Satyanarayan pooja wording.",
      },
      {
        title: "Hindi Griha Pravesh (गृह प्रवेश एवं वास्तु पूजन)",
        href: "/hindi/griha-pravesh-invitation-card-maker-hindi",
        description: "Auspicious Hindi Griha Pravesh card templates with havan timings.",
      },
      {
        title: "English Housewarming Maker",
        href: "/english/housewarming-invitation-card-maker-english",
        description: "Modern cottage and apartment housewarming invites with Google Maps QR code.",
      },
    ],
    faqs: [
      {
        question: "How do guests scan the location QR code?",
        answer: "Guests simply point their phone camera at the QR code on the card, and Google Maps opens immediately.",
      },
      {
        question: "Can I write Vastu Shanti or Griha Pravesh wording in Marathi or Hindi?",
        answer:
          "Yes! Our editor supports full Unicode Marathi and Hindi text with traditional Devanagari fonts.",
      },
      {
        question: "Is the Griha Pravesh card maker free without watermarks?",
        answer:
          "Yes, it is 100% free with zero watermarks and exports in full 300 DPI print quality.",
      },
    ],
    stuffedKeywords: [
      "housewarming invitation card maker online free",
      "griha pravesh invitation card in hindi and english",
      "marathi vastu shanti invitation card maker",
      "gruhapravesam invitation cards in telugu",
      "invitation card",
      "invitation card design",
      "invitation card background",
      "new home blessing invitation template with venue google maps qr code",
    ],
  },

  birthday: {
    categorySlug: "birthday",
    categoryName: "Birthday Party & 1st Birthday",
    h1: "Free Online Birthday Invitation Card Maker - 1st Birthday & Kids Themes",
    seoTitle: "Birthday Invitation Card Maker Online Free - 1st Birthday & Kids Cards",
    metaDescription:
      "Create birthday invitation card online free! Design 1st birthday invitation cards, kids jungle safari themes, and adult party invites with photo upload, Google Maps QR, and 300 DPI download.",
    heroBadge: "Birthday Celebration Studio • 100% Free",
    leadParagraph:
      "Create a birthday invitation card online free for 1st birthdays, kids parties, and adult milestone dinners. Personalize themes, upload a photo, add a party venue QR code, and export in 300 DPI print quality.",
    aboutCategory: {
      heading: "What Is a Birthday & 1st Birthday Invitation Card?",
      paragraphs: [
        "Every birthday marks a joyful milestone—especially a baby's 1st birthday invitation card, which parents treasure for years in photo albums and family chats. From playful jungle safari animals and winter wonderland themes for kids to rich burgundy floral frames for 25th, 50th, or adult dinner parties, the right birthday invitation card gets guests excited before the cake is even cut.",
        "With our free online invitation card maker, you can create a birthday invitation card online free without installing apps or paying for subscriptions. Each invitation background is illustrated with vibrant characters and balanced text zones so the birthday star's name, age, party timing, and venue address pop cleanly.",
        "You can even upload a cute portrait of your child directly onto the card, include a scannable Google Maps QR code for the party hall or play zone, and download a watermark-free 300 DPI image ready for WhatsApp or printing.",
      ],
    },
    howToSteps: {
      heading: "How to Create a Birthday Invitation Card Online Free in 4 Steps",
      intro: "Make a custom 1st birthday or party invite in under two minutes:",
      steps: [
        {
          title: "Choose a Birthday Invitation Card Background",
          description:
            "Browse jungle safari, royal prince crown, winter wonderland, or burgundy floral birthday invitation card designs above.",
        },
        {
          title: "Edit Name, Age & Cake-Cutting Time",
          description:
            "Tap any text layer to customize the birthday star's name, milestone age ('Turning One!'), party date, and venue details.",
        },
        {
          title: "Upload a Photo & Add Venue QR Code",
          description:
            "Click 'Add Image' to place a favorite photo on the card, and paste your party venue's Google Maps link for a scannable QR code.",
        },
        {
          title: "Download 300 DPI Invite & Share on WhatsApp",
          description:
            "Save your birthday card in crisp PNG, JPG, or PDF with zero watermarks—ready for parent WhatsApp groups or photo lab prints.",
        },
      ],
    },
    howItHelps: {
      heading: "How Our Birthday Card Maker Helps Busy Parents & Hosts",
      intro: "Built so you can spend less time formatting invites and more time planning the party:",
      points: [
        {
          title: "Create Birthday Invitation Card Online Free",
          description:
            "No paid templates, no trial walls, and no watermarks—customize and download as many birthday cards as you need.",
        },
        {
          title: "1-Click Photo Upload on Any Template",
          description:
            "Drop your baby's smiling portrait onto a 1st birthday invitation card and resize or position it effortlessly on mobile.",
        },
        {
          title: "Easy Venue Directions for School & Family Guests",
          description:
            "Parents driving to a play zone or restaurant can scan the Google Maps QR code right from the WhatsApp image.",
        },
        {
          title: "Marathi, Hindi & English Birthday Editions",
          description:
            "Write Vadhdivas (वाढदिवस), Janmadin (जन्मदिन), or English party wording with crisp, readable fonts.",
        },
      ],
    },
    wordingExamples: {
      heading: "Birthday & 1st Birthday Invitation Wording Ideas",
      examples: [
        {
          label: "1st Birthday Invitation Card Wording",
          text: "Hip, hip, hooray—Aarav is turning ONE! Join us for cake, games, and giggles as we celebrate Aarav's 1st Birthday on Saturday, 15th February at 5:30 PM at Playland Cafe.",
        },
        {
          label: "Marathi Vadhdivas Wording",
          text: "आमच्या लाडक्या स्वराच्या पहिल्या वाढदिवसानिमित्त केक कापण्याच्या व स्नेहभोजनाच्या कार्यक्रमास आपण सहकुटुंब उपस्थित राहावे, ही आग्रहाची विनंती.",
        },
      ],
    },
    detailedGuide: {
      heading: "Create a Birthday Invitation Card Online Free in Minutes",
      paragraphs: [
        "Every birthday is a celebration of another year of memories, growth, and joy. Whether you are planning a baby's milestone 1st birthday invitation card, a lively jungle safari theme, or an elegant evening dinner for adults, the right invitation card design gets everyone excited before they even arrive.",
        "Our online birthday invitation card maker lets you create a birthday invitation card online free without watermarks or sign-ups. Pick your favorite invitation background, upload a cute portrait of the birthday star, add cake-cutting timings and a Google Maps venue QR code, and download in print-ready 300 DPI.",
      ],
    },
    keyFeatures: [
      {
        title: "Fun Kids & Adult Themes",
        description: "Jungle safari, sunny meadow animals, royal prince crown, and winter wonderland themes.",
      },
      {
        title: "Photo Upload Support",
        description: "Upload a cute portrait of the birthday child with one click in our canvas editor.",
      },
      {
        title: "Google Maps Party Venue QR",
        description: "Help parents and friends navigate straight to your party hall or cafe.",
      },
      {
        title: "300 DPI Print & WhatsApp Ready",
        description: "Download sharp, watermark-free PNG, JPG, or PDF cards in seconds.",
      },
    ],
    regionalEditionsTitle: "Birthday Editions in Marathi, Hindi & English",
    regionalLinks: [
      {
        title: "Marathi Vadhdivas (वाढदिवस निमंत्रण)",
        href: "/marathi/vadhdivas-invitation-card-maker-marathi",
        description: "Traditional and modern Marathi birthday cards for 1st birthday and milestone celebrations.",
      },
      {
        title: "Hindi Janmadin (जन्मदिन निमंत्रण)",
        href: "/hindi/janmadin-invitation-card-maker-hindi",
        description: "Colorful Hindi birthday invitation cards with cake cutting timings and photo upload.",
      },
      {
        title: "English Birthday Invitation Maker",
        href: "/english/birthday-invitation-card-maker-english",
        description: "Kids jungle safari, sunny meadow animals, and royal prince crown themes with venue QR code.",
      },
    ],
    faqs: [
      {
        question: "Can I add the child's photo to a 1st birthday invitation card?",
        answer: "Yes! Use the 'Add Image' button in the toolbar to upload and position any photo on the card.",
      },
      {
        question: "Can I create a birthday invitation card online free without watermarks?",
        answer:
          "Yes! All birthday templates are 100% free to customize and download in 300 DPI with zero watermarks.",
      },
      {
        question: "Can I share the birthday card on WhatsApp and also print it?",
        answer:
          "Yes! Every download uses a sharp 2:3 vertical ratio that looks crisp on WhatsApp and prints cleanly at photo labs.",
      },
    ],
    stuffedKeywords: [
      "birthday invitation card",
      "1st birthday invitation card",
      "create birthday invitation card online free",
      "first birthday invitation card maker online free",
      "baby birthday invitation card with photo",
      "kids birthday party invitation template whatsapp",
      "jungle theme birthday invitation card",
      "invitation card maker",
      "invitation card background",
      "1st birthday card maker 300 dpi print ready",
    ],
  },
};
