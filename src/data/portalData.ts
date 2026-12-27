import { assetPath } from "@/lib/assetPath";
export interface NavMenuItem {
  label: string;
  id: string;
  items: { title: string; subtitle: string; officialUrl?: string }[];
}

export interface PortalLinkItem {
  title: string;
  summary: string;
  details: string[];
  badge?: string;
  officialUrl?: string;
}

export interface ServiceCardData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  brandBanner?: string;
  links: PortalLinkItem[];
  footerCenterLink?: PortalLinkItem;
  moreLink?: PortalLinkItem;
}

export interface ScheduleSlot {
  time: string;
  activity: string;
  period: "Dawn" | "Morning" | "Afternoon" | "Evening" | "Night";
}

export interface DayScheduleEntry {
  shortLabel: string;
  dateLabel: string;
  slots: ScheduleSlot[];
}

export interface SsdCounterInfo {
  name: string;
  location: string;
  status: string;
}

export interface SsdStatus {
  date: string;
  runningSlot: string;
  balanceTickets: string;
  note: string;
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  aspect: "2/3" | "3/2";
  width: number;
  height: number;
  officialUrl: string;
}

export interface UpdateRow {
  sno: number;
  title: string;
  hasView: boolean;
  category: "updates" | "notifications" | "tenders";
  department?: string;
  referenceNo?: string;
  date?: string;
  summary?: string;
  guidelines?: string[];
  officialUrl?: string;
  actionLabel?: string;
}

export const INITIAL_SSD_STATUS: SsdStatus = {
  date: "28-Dec-2026",
  runningSlot: "1",
  balanceTickets: "0",
  note: "Live tickets status may vary by the time pilgrim reaches physically at the counters. Pilgrims are waiting in the Q-line to take the SSD tokens. Tickets will be issued on first-come-first-service basis.",
};

export const INITIAL_VISITOR_STATS = {
  total: "281986887",
  today: "149320",
};

export const NAV_ITEMS: NavMenuItem[] = [
  {
    label: "Temples",
    id: "temples",
    items: [
      {
        title: "Sri Venkateswara Swamy Temple, Tirumala",
        subtitle: "Temple Legend, History, How to Reach & Places Around Tirumala",
        officialUrl: "https://www.tirumala.org/TempleLegend.aspx",
      },
      {
        title: "Sri Bhu Varaha Swamy & Sri Bedi Anjaneya Swamy",
        subtitle: "Ancient Tirumala hilltop shrines near Swami Pushkarini",
        officialUrl: "https://www.tirumala.org/Varaha_TempleLegend.aspx",
      },
      {
        title: "Sri Padmavathi Ammavari Temple, Tiruchanur",
        subtitle: "Alamelumangapuram shrine ~5 km from Tirupati",
        officialUrl: "https://www.tirumala.org/PatAtThiruchanoorTempleLegend.aspx",
      },
      {
        title: "Sri Govindaraja Swamy & Tirupati Temples",
        subtitle: "Govindaraja Swamy, Kapileswara Swamy & Kodandarama Swamy",
        officialUrl: "https://www.tirumala.org/TemplesAtTirupathi.aspx",
      },
      {
        title: "More TTD Administered Temples",
        subtitle: "Srinivasa Mangapuram & regional shrines under TTD",
        officialUrl: "https://www.tirumala.org/MoreTemples.aspx",
      },
    ],
  },
  {
    label: "Pilgrim Services",
    id: "pilgrim-services",
    items: [
      {
        title: "Sarvadarshan & Special Entry Darshan",
        subtitle: "Free Sarvadarshan, SSD tokens & ₹300 Seeghra Darshan",
        officialUrl: "https://www.tirumala.org/Sarvadarshanam.aspx",
      },
      {
        title: "Divya Darshan (Pedestrians) & Special Darshan",
        subtitle: "Alipiri/Srivari Mettu footpaths & Senior Citizens / Differently Abled",
        officialUrl: "https://www.tirumala.org/SpecialDarshanForPhysicallyDisabledAndAged.aspx",
      },
      {
        title: "Arjitha, Daily, Weekly & Annual Sevas",
        subtitle: "Suprabhatam, Thomala, Archana, Kalyanotsavam & Brahmotsavams",
        officialUrl: "https://www.tirumala.org/ArjithaSevas.aspx",
      },
      {
        title: "Accommodation (Tirumala & Tirupati)",
        subtitle: "CRO Tirumala, Srinivasam, Madhavam & Vishnu Nivasam Rest Houses",
        officialUrl: "https://www.tirumala.org/AccommodationAtTirumala.aspx",
      },
      {
        title: "Free Bus, Anna Prasadam & Kalyana Katta",
        subtitle: "Free pilgrim shuttle, meals, tonsure & medical facilities",
        officialUrl: "https://www.tirumala.org/SRIVENKATESWARAANNAPRASADAMTRUST.aspx",
      },
    ],
  },
  {
    label: "Online Services",
    id: "online-services",
    items: [
      {
        title: "Darshan, Seva & Accommodation Booking",
        subtitle: "Official booking portal — ttdevasthanams.ap.gov.in",
        officialUrl: "https://ttdevasthanams.ap.gov.in",
      },
      {
        title: "e-Hundi & Trust Donations",
        subtitle: "Online offerings to Srivari Hundi, Annaprasadam & Pranadana",
        officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
      },
      {
        title: "Srivari Seva Voluntary Service",
        subtitle: "Selfless volunteer service across Tirumala & Tirupati",
        officialUrl: "https://ttdevasthanams.ap.gov.in/srivari-seva/instructions",
      },
      {
        title: "Kalyana Vedika & Kalyanamandapam",
        subtitle: "Free marriage hall at Tirumala & TTD Kalyana Mandapams",
        officialUrl: "https://ttdevasthanams.ap.gov.in/home/dashboard",
      },
      {
        title: "TTD Publications & e-Books",
        subtitle: "Digital repository at ebooks.tirumala.org",
        officialUrl: "http://ebooks.tirumala.org/",
      },
    ],
  },
  {
    label: "News & Events",
    id: "news-events",
    items: [
      {
        title: "TTD Official News Portal",
        subtitle: "Latest press releases, quotas & pilgrim advisories",
        officialUrl: "http://news.tirumala.org/",
      },
      {
        title: "Sri Venkateswara Bhakthi Channel (SVBC)",
        subtitle: "Live temple rituals, discourses & sacred broadcasts",
        officialUrl: "http://www.svbcttd.com/",
      },
      {
        title: "Brahmotsavams & Utsavams",
        subtitle: "Annual festival calendars and vahana seva schedules",
        officialUrl: "https://www.tirumala.org/Utsavams.aspx",
      },
      {
        title: "S.V. Museum",
        subtitle: "Sacred temple heritage exhibitions in Tirumala & Tirupati",
        officialUrl: "https://www.tirumala.org/S.V.%20Museum.aspx",
      },
    ],
  },
  {
    label: "TTD Management",
    id: "ttd-management",
    items: [
      {
        title: "TTD Administration & Trust Board",
        subtitle: "Governance, Trust Board members & Executive Officer office",
        officialUrl: "https://www.tirumala.org/TTDBoard.aspx",
      },
      {
        title: "Board Resolutions & Administrative Sanctions",
        subtitle: "Official resolutions and development sanctions",
        officialUrl: "https://www.tirumala.org/TTDBoardResolutions.aspx",
      },
      {
        title: "Tenders & e-Procurement",
        subtitle: "Active TTD Engineering, IT & Supply tender notices",
        officialUrl: "https://www.tirumala.org/TenderDepartmentDetails.aspx",
      },
    ],
  },
  {
    label: "Photo Gallery",
    id: "photo-gallery",
    items: [
      {
        title: "Past - Present Gallery",
        subtitle: "Archival and present-day Tirumala temple photographs",
        officialUrl: "https://www.tirumala.org/PhotoGallery1.aspx",
      },
      {
        title: "Unique Photos & News Album",
        subtitle: "Rare alankarams, festivals & temple events",
        officialUrl: "https://www.tirumala.org/UniqueAlbumImages.aspx",
      },
      {
        title: "Srinivasa Kalyanam",
        subtitle: "Celestial wedding celebrations across India and abroad",
        officialUrl: "https://www.tirumala.org/SrinivasaKalyanam.aspx",
      },
    ],
  },
  {
    label: "General Info",
    id: "general-info",
    items: [
      {
        title: "Do's and Don'ts for Pilgrims",
        subtitle: "Temple etiquette, security & hill conservation guidelines",
        officialUrl: "https://www.tirumala.org/Dos_Donot.aspx",
      },
      {
        title: "Mandatory Traditional Dress Code",
        subtitle: "Attire requirements for Sevas & Special Entry Darshan",
        officialUrl: "https://www.tirumala.org/DressCode.aspx",
      },
      {
        title: "Frequently Asked Questions (FAQs)",
        subtitle: "Booking rules, ID verification & pilgrim amenities",
        officialUrl: "https://www.tirumala.org/FAQ.aspx",
      },
      {
        title: "Contact Us & 24×7 Call Center (155257)",
        subtitle: "TTD Administrative Building, K.T. Road, Tirupati – 517 501",
        officialUrl: "https://www.tirumala.org/Contactus.aspx",
      },
    ],
  },
];

export const TICKER_MESSAGES: string[] = [
  "Flash News: The Advance booking arjitha seva ticket holders of Sahasrakalasabhishekam, Vishesha pooja & Vasantotsavam are requested to avail Break Darshan or to get refund instead of seva for their booking made in advance. The said sevas are decided to perform once in a year.",
  "Slotted Sarva Darshan (SSD) tokens are issued free of cost on a first-come-first-service basis at Tirupati counters (Bhudevi Complex, Srinivasam Complex, Vishnu Nivasam) upon original Aadhaar verification.",
  "24×7 TTD Pilgrim Call Center Helpline: 155257 / 0877-2233333 / 0877-2277777 | Official Online Booking Portal: https://ttdevasthanams.ap.gov.in",
];

export const SSD_COUNTERS: SsdCounterInfo[] = [
  {
    name: "Bhudevi Complex",
    location: "Alipiri Footpath Entrance, Tirupati",
    status: "SSD Token Counter",
  },
  {
    name: "Srinivasam Complex",
    location: "Opposite APSRTC Central Bus Stand, Tirupati",
    status: "SSD Token Counter",
  },
  {
    name: "Vishnu Nivasam",
    location: "Opposite Tirupati Railway Station",
    status: "SSD Token Counter",
  },
];

export const QUICK_ACTIONS = {
  srivariSeva: {
    title: "Srivari Seva Services",
    summary:
      "Volunteer for selfless service to Lord Sri Venkateswara Swamy and fellow pilgrims across Tirumala and Tirupati.",
    details: [
      "Registrations open monthly through the official TTD portal for General Srivari Seva, Parakamani Seva, and Navaneetha Seva.",
      "Sevakulu assist across Queue Lines, Matrusri Tarigonda Vengamamba Annaprasadam halls, Laddu counters, and Kalyanakatta.",
      "Address: TTD Administrative Building, K.T. Road, Tirupati – 517 501.",
    ],
    badge: "Voluntary Service",
    officialUrl: "https://ttdevasthanams.ap.gov.in/srivari-seva/instructions",
  } satisfies PortalLinkItem,
  callCenter: {
    title: "TTD 24×7 Call Center — 155257",
    summary: "Round-the-clock toll-free pilgrim support and grievance desk.",
    details: [
      "Toll-Free Helpline: 155257 | Landlines: 0877-2233333 / 0877-2277777",
      "Email Helpdesk: helpdesk.ttd@tirumala.org / helpdesk@tirumala.org",
      "Administrative Building: Tirumala Tirupati Devasthanams, K.T. Road, Tirupati – 517 501, Andhra Pradesh.",
    ],
    badge: "24×7 Helpline",
    officialUrl: "https://www.tirumala.org/Contactus.aspx",
  } satisfies PortalLinkItem,
  onlineBooking: {
    title: "TTD Online Booking Portal",
    summary:
      "Official booking system for Special Entry Darshan (₹300), Arjitha Sevas e-DIP, Accommodation, and e-Hundi.",
    details: [
      "Arjitha Sevas e-DIP (Suprabhatam, Thomala, Archana, Ashtadala): Registration typically opens 18th to 20th of each month (10:00 AM).",
      "Kalyanotsavam, Unjal Seva, Arjitha Brahmotsavam & Sahasra Deepalankara: First-come-first-served release around 21st–22nd of each month.",
      "Special Entry Darshan (₹300) & Tirumala/Tirupati Cottages require original Aadhaar/ID matching your ticket.",
    ],
    badge: "ttdevasthanams.ap.gov.in",
    officialUrl: "https://ttdevasthanams.ap.gov.in",
  } satisfies PortalLinkItem,
  literaryAndDharmic: [
    {
      title: "Annamaya Pataku Pattabhishekam",
      summary: "Celebration of Saint-Poet Tallapaka Annamacharya's Sankirtanas.",
      details: [
        "Archival compilations, lyrics, and audio renderings honoring Annamacharya's devotional compositions.",
      ],
      badge: "Sankirtana Heritage",
      officialUrl: "https://www.tirumala.org/TalapakaPatakuPadhasahityam.aspx",
    },
    {
      title: "Saranagathi gadhyam",
      summary: "Sacred prose hymn composed by Bhagavad Sri Ramanujacharya.",
      details: [
        "Digital edition and commentary explaining Prapatti (total surrender) at Lord Narayana's lotus feet.",
      ],
      badge: "Sacred Text",
      officialUrl: "https://www.tirumala.org/Saranagathi_Gadhyam.aspx",
    },
    {
      title: "Sri Ramanuja Sahasraabdhi",
      summary: "Commemorating the Millennium of Bhagavad Ramanujacharya.",
      details: [
        "Archival monographs and historical Tirumala Jeeyar Mutt kainkaryam traditions.",
      ],
      badge: "Millennium Archive",
      officialUrl: "https://www.tirumala.org/RamanujamWebpage.aspx",
    },
    {
      title: "Hindu Dharma Prachara Parishad",
      summary: "TTD wing promoting Sanatana Dharma, Bhajana Mandalis & Kalyanams.",
      details: [
        "Conducts Srinivasa Kalyanams, Dharma Ratham outreach, and rural temple archaka support.",
      ],
      badge: "Dharmic Outreach",
      officialUrl: "https://www.tirumala.org/hdpp.aspx",
    },
    {
      title: "ePublications",
      summary: "Free digital repository of TTD spiritual books & Sapthagiri magazine.",
      details: [
        "Read over 2,500 multi-lingual Vedic, Puranic, and Annamacharya digital books free of cost.",
      ],
      badge: "ebooks.tirumala.org",
      officialUrl: "http://ebooks.tirumala.org/",
    },
    {
      title: "Sri Annamacharya & other Vaggeyakaras",
      summary: "Sri Venkateswara Recording Project preserving classical compositions.",
      details: [
        "Preserves audio recordings of Annamacharya, Purandara Dasa, Tyagaraja, and Tallapaka poets.",
      ],
      badge: "Recording Project",
      officialUrl: "https://www.tirumala.org/RecordingProject.aspx",
    },
  ] satisfies PortalLinkItem[],
  panchagavyaBanner: {
    title: "Panchagavya Products",
    summary:
      "Namami Govinda — 14 herbal & cow-based devotional products from SV Gosala.",
    details: [
      "Includes Dhoop Choornam, Agarbathies, Dhoop Cups/Sticks/Cones, Vibhotthi, Tooth Powder, Face Pack, Soap, Shampoo, Nasal drops, GO Ark, Floor Cleaner, and Cow Dunk Cakes.",
      "Available at Tirumala/Tirupati outlets and online via TTD portal.",
    ],
    badge: "Namami Govinda",
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  } satisfies PortalLinkItem,
  srivaniBanner: {
    title: "SRIVANI Trust",
    summary:
      "Sri Venkateswara Aalayala Nirmanam Trust — Construction & renovation of temples.",
    details: [
      "Funds construction and restoration of Sri Venkateswara Swamy temples and preserves Hindu dharma.",
      "Donors contributing ₹10,000 (plus ₹500 Darshan ticket) are eligible for one-time VIP Break Darshan privileges per TTD norms.",
    ],
    badge: "Temple Endowment",
    officialUrl: "https://www.tirumala.org/SRIVANI.aspx",
  } satisfies PortalLinkItem,
};

export const CORE_SERVICES: ServiceCardData[] = [
  {
    id: "sevas",
    title: "SEVAS",
    subtitle: "Arjitha, Daily, Weekly & Annual Temple Rituals",
    image: assetPath("/images/ttd/1.png"),
    imageAlt: "Official TTD Utsava Murthy Sri Malayappa Swamy adorned for Sevas",
    links: [
      {
        title: "Arjitha Sevas",
        summary: "Paid sacred rituals inside Ananda Nilayam (e-DIP & general quota).",
        details: [
          "e-DIP Sevas (18th–20th monthly): Suprabhatam, Thomala Seva, Archana, and Ashtadala Pada Padmaradhana.",
          "Online FCFS Sevas (~21st–22nd monthly): Kalyanotsavam, Unjal Seva, Arjitha Brahmotsavam & Sahasra Deepalankara Seva.",
        ],
        officialUrl: "https://www.tirumala.org/ArjithaSevas.aspx",
      },
      {
        title: "Daily Sevas",
        summary: "Suprabhatam (02:30 hrs), Thomala Seva, Archana & Ekanta Seva.",
        details: [
          "Thomala Seva is open to grihasthas on Tuesdays, Wednesdays, and Thursdays (performed in Ekantam on other days).",
          "Mandatory traditional dress code applies to all Seva pilgrims.",
        ],
        officialUrl: "https://www.tirumala.org/DailySevas.aspx",
      },
      {
        title: "Weekly Sevas",
        summary: "Special weekday sevas inside the Tirumala sanctum.",
        details: [
          "Monday: Vishesha Pooja | Tuesday: Ashtadala Pada Padmaradhana | Wednesday: Sahasrakalasabhishekam",
          "Thursday: Tiruppavada & Poolangi Seva | Friday: Abhishekam & Nijapada Darshanam.",
        ],
        officialUrl: "https://www.tirumala.org/WeeklySevas.aspx",
      },
      {
        title: "Annual / Periodical Sevas",
        summary: "Salakatla & Navaratri Brahmotsavams, Pushpayagam & Teppotsavam.",
        details: [
          "Major annual festivals including Pavitrotsavam, Koil Alwar Tirumanjanam, and Vaikuntha Ekadasi.",
        ],
        officialUrl: "https://www.tirumala.org/AnnualSevas.aspx",
      },
    ],
  },
  {
    id: "darshan",
    title: "DARSHAN",
    subtitle: "Queue Complex Entry, SSD & Special Darshan",
    image: assetPath("/images/ttd/temple-aerial.jpg"),
    imageAlt: "Tirumala Temple Complex and Vaikuntam Queue Complex overlooking Seshachalam Hills",
    links: [
      {
        title: "Sarvadarshan",
        summary: "Free general darshan via VQC-II and Slotted Sarva Darshan (SSD) tokens.",
        details: [
          "SSD tokens are issued free of cost at Tirupati counters (Bhudevi Complex, Srinivasam, Vishnu Nivasam) on production of original Aadhaar.",
          "Free Annaprasadam, milk, and amenities are provided inside Vaikuntam Queue Complex compartments.",
        ],
        officialUrl: "https://www.tirumala.org/Sarvadarshanam.aspx",
      },
      {
        title: "Special Entry Darshan (Seeghra Darshan)",
        summary: "₹300 online advance quota ticket via ttdevasthanams.ap.gov.in.",
        details: [
          "Entry via VQC-I; includes complimentary Srivari Laddu prasadam per ticket norms.",
          "Original Aadhaar / ID proof and traditional dress code are mandatory.",
        ],
        officialUrl: "https://www.tirumala.org/SpecialEntryDarshan.aspx",
      },
      {
        title: "Senior Citizens & Differently Abled Darshan",
        summary: "Free privilege quota (~1,000 slots/day) booked online in advance.",
        details: [
          "Eligible for Senior Citizens (65+ years) and Differently Abled (20%+ permanent disability).",
          "Reporting generally at 1:00 PM near Tirumala Nambi Temple (South Mada Street) for 3:00 PM scheduled darshan.",
        ],
        officialUrl:
          "https://www.tirumala.org/SpecialDarshanForPhysicallyDisabledAndAged.aspx",
      },
      {
        title: "Divya Darshan (for Pedestrians)",
        summary: "Special pathway darshan guidelines for Alipiri & Srivari Mettu walkers.",
        details: [
          "Tokens/operations along pedestrian footpath routes are regulated per active TTD advisories on tirumala.org.",
        ],
        officialUrl: "https://www.tirumala.org/DivyaDarshan.aspx",
      },
    ],
  },
  {
    id: "accommodation",
    title: "ACCOMMODATION",
    subtitle: "Tirumala CRO, Srinivasam, Madhavam & Vishnu Nivasam",
    image: assetPath("/images/ttd/Block3-Img.gif"),
    imageAlt: "Tirumala Tirupati Devasthanams Pilgrim Guest House Complex",
    links: [
      {
        title: "Accommodation at Tirumala",
        summary: "Cottages, guest houses & CRO allotment near Tirumala Bus Stand.",
        details: [
          "Central Reception Office (CRO) manages hilltop allotments (SV Guest House, Padmavathi, Vakuladevi, Nandakam, Panchajanyam).",
          "Strict 24-hour checkout policy applies; unauthorized overstays attract enhanced penalty tariffs (200%–400%).",
        ],
        officialUrl: "https://www.tirumala.org/AccommodationAtTirumala.aspx",
      },
      {
        title: "Advance Reservation",
        summary: "Online quota booking for Tirumala & Tirupati complexes.",
        details: [
          "Srinivasam Complex (Opp. RTC Bus Stand): Non-A/C ~₹200, A/C ~₹400, A/C Deluxe ~₹600.",
          "Madhavam Guest House: A/C Ordinary Suites ~₹800, A/C Deluxe Suites ~₹1,000.",
        ],
        officialUrl: "https://www.tirumala.org/Advancebooking.aspx",
      },
      {
        title: "Rest Houses & Tariffs",
        summary: "Vishnu Nivasam (~₹300–₹1,500) & Tirumala rest house directory.",
        details: [
          "Vishnu Nivasam (Opp. Railway Station): Non-A/C ~₹300–₹336, Non-A/C Suite ~₹500–₹560, A/C ~₹800–₹896, A/C Suite ~₹1,300–₹1,500.",
          "Original Aadhaar/Government Photo ID of registered pilgrim required at check-in.",
        ],
        officialUrl: "https://www.tirumala.org/RestHousesInTirumala.aspx",
      },
    ],
  },
];

export const PANCHAGAVYA_FULL_CATALOG: PortalLinkItem[] = [
  {
    title: "Dhoop Choornam",
    summary: "Avani Dhupa Churnam — Sacred herbal fumigation powder.",
    details: [
      "Crafted from native desi cow dung, neem, and agaru for antimicrobial sacred ambiance.",
    ],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Dhoop Agarbathies",
    summary: "Dharani Agarbathi — Natural charcoal-free temple incense sticks.",
    details: [
      "Prepared with recycled temple garlands and pure Panchagavya botanicals.",
    ],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Dhoop Cups",
    summary: "Dhatri Sambrani Cups — Ready-to-light cow-dung dhoop cups.",
    details: ["Ideal for daily home archana and evening sambrani rituals."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Dhoop Sticks",
    summary: "Vaishnavi Dhupa Sticks — Long-burning pure herbal dhoop.",
    details: ["Formulated without synthetic binders or artificial fragrances."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Dhoop Cones",
    summary: "Varahi Dhupa Cones — Hand-rolled aromatic temple dhoop cones.",
    details: ["Available at TTD sales counters and online portal."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Vibhotthi",
    summary: "Prithvi Vibhuti — Sacred ash prepared in Vedic homa gundas.",
    details: [
      "Prepared with cow dung, camphor, and cow ghee; sample packs: 10g (₹25), 30g (₹35), 50g (₹50), 100g (₹80).",
    ],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Tooth Powder",
    summary: "Dhanshika Tooth Powder — Traditional herbal dental care.",
    details: ["Formulated with cow dung ash, rock salt, and Ayurvedic herbs."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Face Pack",
    summary: "Hiranmayi Herbal Face Pack — Turmeric, manjista & lodra blend.",
    details: ["Natural skincare formulation from SV Gosala Ayurveda wing."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Soap",
    summary: "Mahi Herbal Soap — Cow urine distillate & Nalpamaradi tailam.",
    details: ["Gentle cleansing bath bar crafted with traditional herbs."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Shampoo",
    summary: "Kashyapi Herbal Shampoo — Shikakai & Ayurvedic hair-care blend.",
    details: ["Enriched with natural botanical extracts and cow-based care."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Nasal drops",
    summary: "Urvi Nasal Drops — Traditional Panchagavya Ayurvedic drops.",
    details: ["Prepared under strict quality protocols at TTD Gosala."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "GO Ark",
    summary: "Nandini Go-Arka — Distilled indigenous cow ark.",
    details: ["Processed at Sri Venkateswara Gosamrakshana Shala, Tirupati."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Floor Cleaner",
    summary: "Bhumi Herbal Floor Cleaner — Eco-friendly Go-Arka home cleaner.",
    details: ["Safe, natural pine and herbal floor disinfectant."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
  {
    title: "Cow Dunk Cakes",
    summary: "Sacred dried desi cow-dung cakes for Homa & Yagam rituals.",
    details: ["Prepared sustainably at SV Gosamrakshana Shala."],
    officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
  },
];

export const INITIATIVE_CARDS: ServiceCardData[] = [
  {
    id: "panchagavya",
    title: "PANCHAGAVYA PRODUCTS",
    subtitle: "Namami Govinda — 14 Sacred Cow-Based Herbal Products",
    image: assetPath("/images/ttd/Banner1.png"),
    imageAlt: "Namami Govinda Panchagavya Based Herbal Products official banner",
    brandBanner: "Namami Govinda",
    links: PANCHAGAVYA_FULL_CATALOG.slice(0, 5),
    moreLink: {
      title: "All 14 TTD Panchagavya Products",
      summary:
        "Complete Namami Govinda catalog from Sri Venkateswara Gosamrakshana Shala.",
      details: [
        "14 official products: Dhoop Choornam, Dhoop Agarbathies, Dhoop Cups, Dhoop Sticks, Dhoop Cones, Vibhotthi (Prithvi), Tooth Powder (Dhanshika), Face Pack (Hiranmayi), Soap (Mahi), Shampoo (Kashyapi), Nasal drops (Urvi), GO Ark (Nandini), Floor Cleaner (Bhumi), and Cow Dunk Cakes.",
        "Available at Tirumala, Tirupati outlets, and online at tirupatibalaji.ap.gov.in.",
      ],
      officialUrl: "https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts",
    },
  },
  {
    id: "schemes-trusts",
    title: "SCHEMES & TRUSTS",
    subtitle: "Charitable Endowments Eligible Under Section 80(G)",
    image: assetPath("/images/ttd/srivani-temple.jpg"),
    imageAlt: "Newly constructed Sri Venkateswara Swamy Temple under TTD SRIVANI Trust",
    links: [
      {
        title: "SRIVANI TRUST",
        summary:
          "Sri Venkateswara Aalayala Nirmanam Trust for building & renovating temples.",
        details: [
          "Minimum ₹10,000 donation (+ ₹500 darshan ticket) grants one-time VIP Break Darshan privilege per TTD guidelines.",
        ],
        officialUrl: "https://www.tirumala.org/SRIVANI.aspx",
      },
      {
        title: "S.V. Annaprasadam Trust",
        summary: "Free nutritious meals served daily to lakhs of visiting pilgrims.",
        details: [
          "One-day Annaprasadam donor schemes and corpus endowment contributions eligible under 80(G).",
        ],
        officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
      },
      {
        title: "BIRRD Trust",
        summary:
          "Balaji Institute of Surgery, Research and Rehabilitation for the Disabled.",
        details: [
          "Provides free orthopedic surgeries, prosthetics, and comprehensive physical rehabilitation.",
        ],
        officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
      },
      {
        title: "S.V. Pranadana Trust",
        summary:
          "Free medical treatment & surgeries for life-threatening conditions.",
        details: [
          "Supports SVIMS and the Super Speciality Paediatric Hospital in Tirupati.",
        ],
        officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
      },
      {
        title: "S.V. Vidyadana Trust",
        summary:
          "Free education, scholarships, and Vedic schooling across TTD institutions.",
        details: [
          "Supports schools, junior/degree colleges, and Sri Venkateswara Vedic University.",
        ],
        officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
      },
    ],
    footerCenterLink: {
      title: "Privileges",
      summary: "Donor appreciation privileges across TTD Trusts under 80(G).",
      details: [
        "Depending on endowment tier, donors receive annual Darshan, Accommodation, and Seva privileges per official TTD rules.",
      ],
      officialUrl: "https://www.tirumala.org/Privileges.aspx",
    },
    moreLink: {
      title: "All TTD Trusts & Schemes",
      summary: "Full directory of charitable and dharmic trusts managed by TTD.",
      details: [
        "Includes S.V. Gosamrakshana Trust, S.V. Sarva Shreyas Trust, SVBC Trust, and S.V. Vedic Pathashala Trust.",
      ],
      officialUrl: "https://www.tirumala.org/MoreLinks.aspx",
    },
  },
  {
    id: "social-service",
    title: "SOCIAL SERVICE",
    subtitle: "Medical Care, Education, Dharmic Outreach & Publications",
    image: assetPath("/images/ttd/qline-seva.jpg"),
    imageAlt: "TTD Srivari Sevaks distributing food and water to pilgrims in queue lines",
    links: [
      {
        title: "Social Activities",
        summary:
          "Community welfare, BIRRD hospital care, S.V. Balamandir & homes.",
        details: [
          "Free healthcare, rehabilitation centers, orphanages, and pilgrim relief wings operated by TTD.",
        ],
        officialUrl: "https://www.tirumala.org/SocialActivities.aspx",
      },
      {
        title: "Educational Activities",
        summary:
          "Schools, degree colleges, deafness schools & Vedic Pathashalas.",
        details: [
          "Free education, hostel facilities, and scholarships including S.V. School & Junior College for the Deaf.",
        ],
        officialUrl: "https://www.tirumala.org/EducationalTrust.aspx",
      },
      {
        title: "Religious Activities",
        summary:
          "Vedic parayanam schemes, Agama training & Srinivasa Kalyanams.",
        details: [
          "Dharma Prachara outreach, rural archaka support, and Veda Vijnana Peethams.",
        ],
        officialUrl: "https://www.tirumala.org/ReligiousActivities.aspx",
      },
      {
        title: "Publications",
        summary: "Subsidized sacred books, Sapthagiri magazine & ePublications.",
        details: [
          "Printed and digital Vedic literature accessible across TTD bookstalls and ebooks.tirumala.org.",
        ],
        officialUrl: "https://www.tirumala.org/SAPublications.aspx",
      },
    ],
    moreLink: {
      title: "Social Service Initiatives",
      summary: "Overview of TTD's humanitarian & environmental initiatives.",
      details: [
        "Includes net-zero rooftop solar in TTD colleges/schools, plastic-free Tirumala hills, and free healthcare.",
      ],
      officialUrl: "https://www.tirumala.org/SocialServices.aspx",
    },
  },
];

export const INITIAL_DAY_SCHEDULES: DayScheduleEntry[] = [
  {
    shortLabel: "27 Dec · Sun",
    dateLabel: "27-12-2026 , Sunday",
    slots: [
      { time: "02:30-03:00 hrs", activity: "Suprabhatam", period: "Dawn" },
      {
        time: "03:30 - 04:00 hrs",
        activity: "Thomala Seva (Ekantam)",
        period: "Dawn",
      },
      {
        time: "04:00 - 04:15 hrs",
        activity: "Koluvu and Panchanga Sravanam (Ekantam)",
        period: "Dawn",
      },
      {
        time: "04:00 - 04:30 hrs",
        activity: "First Archana, Sahasranama Archana (Ekantam)",
        period: "Dawn",
      },
      {
        time: "06:30- 07:00 hrs",
        activity: "FirstBell, Bali and Sattumura",
        period: "Morning",
      },
      {
        time: "07:00 - 07:30 hrs",
        activity: "Suddhi Second Archana (Ekantam), SecondBell,etc.",
        period: "Morning",
      },
      { time: "07:30 - 19:00 hrs", activity: "Darshanam", period: "Afternoon" },
      {
        time: "12:00 - 17:00 hrs",
        activity: "Kalyanostavam,Brahmostavam,Vasanthostavam, Unjal Seva",
        period: "Afternoon",
      },
      {
        time: "17:30 - 18:30 hrs",
        activity: "Sahasra Deepalankarana Seva",
        period: "Evening",
      },
      {
        time: "19:00 - 20:00 hrs",
        activity: "Suddhi,Night Kainkaryams (Ekantam) and Night Bell",
        period: "Evening",
      },
      { time: "20:00 - 00:30 hrs", activity: "Darshanam", period: "Night" },
      {
        time: "00:30 - 00:45 hrs",
        activity: "Suddi and preparations for Ekanta Seva",
        period: "Night",
      },
      { time: "00:45 hrs", activity: "Ekanta Seva", period: "Night" },
    ],
  },
  {
    shortLabel: "28 Dec · Mon",
    dateLabel: "28-12-2026 , Monday",
    slots: [
      { time: "02:30 - 03:00 hrs", activity: "Suprabhatam", period: "Dawn" },
      {
        time: "03:30 - 04:00 hrs",
        activity: "Thomala Seva (Ekantam)",
        period: "Dawn",
      },
      {
        time: "05:30 - 06:30 hrs",
        activity: "Vishesha Pooja (Monday Weekly Seva)",
        period: "Morning",
      },
      {
        time: "07:30 - 19:00 hrs",
        activity: "Sarvadarshan & Special Entry Darshan",
        period: "Afternoon",
      },
      {
        time: "12:00 - 17:00 hrs",
        activity: "Kalyanotsavam, Arjitha Brahmotsavam, Unjal Seva",
        period: "Afternoon",
      },
      {
        time: "17:30 - 18:30 hrs",
        activity: "Sahasra Deepalankara Seva",
        period: "Evening",
      },
      {
        time: "00:45 hrs",
        activity: "Ekanta Seva",
        period: "Night",
      },
    ],
  },
];

export const UPDATES_ROWS: UpdateRow[] = [
  {
    sno: 1,
    category: "updates",
    department: "Other Departments",
    date: "10-12-2026 16:09",
    title:
      "Akhanda Harinama Sankertana - Allotment of Programmes for the month of January 2027.",
    hasView: true,
    actionLabel: "Program List",
    officialUrl:
      "https://www.tirumala.org/Documents/e71f5f79-b295-48ce-a115-0304f1f5835f.pdf",
    summary:
      "Official troupe allotment schedule for Akhanda Harinama Sankirtana programmes at Tirumala for January 2027.",
  },
  {
    sno: 2,
    category: "updates",
    department: "Other Departments",
    date: "06-11-2026 09:58",
    title:
      "Akhanda Harinama Sankertana - Allotment of Programmes for the month of December 2026.",
    hasView: true,
    actionLabel: "Program List",
    officialUrl:
      "https://www.tirumala.org/Documents/b0e70727-7c1e-4af3-bccc-fd20da97dd57.pdf",
    summary:
      "Official troupe allotment schedule for Akhanda Harinama Sankirtana programmes for December 2026.",
  },
  {
    sno: 3,
    category: "updates",
    department: "Other Departments",
    date: "30-10-2026 12:50",
    title:
      "The Dasa Sahitya Project, Tirumala Tirupati Devasthanams (TTD), cordially invites applicants who have received acknowledgement from the Office of the Special Officer, Dasa Sahitya Project, to participate in Music Auditions–2026 for rendering Dasa Sahitya Keerthanas during Unjal Seva at Tirumala and Sri Govindaraja Swamy Temple, Tirupati (27 Nov – 2 Dec 2026 at Mahathi Auditorium).",
    hasView: true,
    actionLabel: "Auditions List",
    officialUrl:
      "https://www.tirumala.org/Documents/c3181e86-43fd-48ae-8da3-4a571a991128.pdf",
    summary:
      "Selected candidates list and selection process for Dasa Sahitya Project Music Auditions–2026.",
  },
  {
    sno: 4,
    category: "updates",
    department: "Other Departments",
    date: "21-08-2026 15:59",
    title:
      "The list of Provisionally selected candidates for the Vedapayana Scheme of TTD is published. Certificate verification at Sri Venkateswara Institute of Higher Vedic Studies, TTD, Tirupati. Contact: 0877-2264571.",
    hasView: true,
    actionLabel: "View Portal",
    officialUrl: "https://icrs.tirumala.org/svihs",
    summary:
      "Provisionally selected candidate portal for TTD Vedapayana Scheme verification.",
  },
  {
    sno: 5,
    category: "updates",
    department: "Other Departments",
    date: "11-08-2026 10:33",
    title:
      "As per instructions of the Executive Officer, TTD on net zero concept on electrical energy consumption in TTD institutions, TTD proposes establishing roof-top photo voltaic solar systems under RESCO / CAPEX / OPEX models for colleges, schools and other TTD institutions.",
    hasView: true,
    actionLabel: "View PDF",
    officialUrl:
      "https://www.tirumala.org/Documents/876827f8-1ec6-4ab9-a1ac-b59775b05111.pdf",
    summary:
      "Net-zero rooftop photovoltaic solar initiative across TTD educational and administrative institutions.",
  },
  {
    sno: 7,
    category: "updates",
    department: "Other Departments",
    date: "18-05-2026 11:23",
    title:
      "Applications invited for admission into courses offered for academic year 2026–27 in Sri Venkateswara Veda Vijnana Peethams (Dharmagiri–Tirumala, Kotappakonda, Ai.Bhimavaram, Vizianagaram, Keesaragutta & Nalgonda) under Academic Control of Sri Venkateswara Vedic University, Tirupati.",
    hasView: true,
    actionLabel: "Eligibility PDF",
    officialUrl:
      "https://www.tirumala.org/Documents/762ac468-2cb3-4709-adbf-548687298175.pdf",
    summary:
      "Admission notification, eligibility criteria, and application form for S.V. Veda Vijnana Peethams (2026–27).",
  },
  {
    sno: 10,
    category: "updates",
    department: "Other Departments",
    date: "16-05-2026 13:15",
    title:
      "S.V. Institute of Traditional Sculpture & Architecture — DTSA & Kalamkari Admissions 2026-2027.",
    hasView: true,
    actionLabel: "Admission Form",
    officialUrl:
      "https://www.tirumala.org/Documents/1e3a2096-116b-4d99-b268-eab08391804e.pdf",
    summary:
      "Official DTSA and Kalamkari Art admissions forms for the 2026–27 academic session.",
  },
  {
    sno: 11,
    category: "updates",
    department: "Other Departments",
    date: "28-04-2026 10:41",
    title:
      "SV High School for the Deaf & SV Junior College for the Deaf, Tirupati — Admission Notification for academic year 2026–27.",
    hasView: true,
    actionLabel: "Application Form",
    officialUrl:
      "https://www.tirumala.org/Documents/e46f1253-5ac7-4b79-9607-41d39b2cfab8.pdf",
    summary:
      "Admissions application forms for S.V. School & Junior College for the Deaf, Tirupati.",
  },
  {
    sno: 13,
    category: "updates",
    department: "General",
    date: "14-03-2018 16:48",
    title:
      "Devotees / Organisers who intend to conduct Srinivasa Kalyanam can apply :: Guidelines and Application Form.",
    hasView: true,
    actionLabel: "Guidelines PDF",
    officialUrl:
      "https://www.tirumala.org/Documents/202001161647551969.pdf",
    summary:
      "Official HDPP application form and guidelines for hosting Srinivasa Kalyanam.",
  },
  {
    sno: 14,
    category: "updates",
    department: "Other Departments",
    date: "27-04-2026 11:19",
    title:
      "Online RFPs with 07 days NIT (Short Re-Tender) through AP Procurement Portal www.apeprocurement.gov.in or https://tender.apeprocurement.gov.in are invited for carrying out Accounting of TTD institutions from Category 1 CA Firms (branch office in Andhra Pradesh required).",
    hasView: true,
    actionLabel: "View PDF",
    officialUrl:
      "https://www.tirumala.org/Documents/fe800391-7581-42ac-ba4d-25e8d930f1a5.pdf",
    summary:
      "Short Re-Tender Online RFP for Accounting of TTD institutions by Category-1 Chartered Accountant Firms.",
  },
  {
    sno: 15,
    category: "updates",
    department: "TTD Properties",
    date: "26-09-2022 19:32",
    title:
      "960 Net Immovable Properties of TTD released by the Hon'ble Chairman, TTD Board on 24.09.2022.",
    hasView: true,
    actionLabel: "View Disclosure",
    officialUrl:
      "https://www.tirumala.org/Documents/b09e383d-6342-4862-82db-75805f619551/b09e383d-6342-4862-82db-75805f619551.html",
    summary:
      "Public white-paper disclosure of 960 net immovable properties owned and maintained by TTD.",
  },
  {
    sno: 16,
    category: "updates",
    department: "Medical",
    date: "07-04-2022 18:26",
    title: "TTD has introduced many Panchagavya products for sake of pilgrims.",
    hasView: false,
    summary:
      "Herbal and sacred cow-based products from S.V. Gosamrakshana Shala.",
  },
  {
    sno: 17,
    category: "updates",
    department: "Medical",
    date: "08-04-2022 10:32",
    title: "TTD - SVIMS tie up with different Medical Insurance.",
    hasView: false,
    summary: "Empaneled medical insurance tie-ups with SVIMS Tirupati.",
  },
  {
    sno: 18,
    category: "updates",
    department: "General",
    date: "14-04-2022 07:34",
    title:
      "TTD has introduced many Panchagavya products (Namami Govinda) for sake of pilgrims.",
    hasView: false,
    summary: "Namami Govinda product line of 14 natural cow-based items.",
  },
  {
    sno: 19,
    category: "updates",
    department: "General",
    date: "17-02-2022 15:43",
    title:
      "Please click on view to proceed for making Donation to SV Pranadana Trust and availing Udayasthamana Seva privileges.",
    hasView: false,
    summary:
      "Guidelines for donations to S.V. Pranadana Trust toward Udayasthamana Seva privileges.",
  },
  {
    sno: 20,
    category: "updates",
    department: "General",
    date: "14-02-2022 22:46",
    title:
      "TTD invites donations to Pranadana Trust for Construction/Establishment of Super Speciality Paediatric Hospital in Tirupati. Donors of 1.00 Crore and above will be provided Udayasthamana seva privilege and are eligible for Income Tax Exemption under 80(G) of Income Tax Act, 1961.",
    hasView: true,
    actionLabel: "View PDF",
    officialUrl:
      "https://www.tirumala.org/Documents/15e4705e-eba2-4153-a644-57683845c1c4.pdf",
    summary:
      "Endowment guidelines for Super Speciality Paediatric Hospital in Tirupati under S.V. Pranadana Trust.",
  },
  // Live Notifications directly from tirumala.org
  {
    sno: 1,
    category: "notifications",
    referenceNo: "Roc.No.93021(31)/19/2026-KRTV SEC-TTD",
    date: "31-12-2026 18:00",
    title:
      "TTD invites applications for engagement of Nalayira Divya Prabandha Parayanadars (Category-I & II) and Inspectors under the Dravida Veda (Nalayira Divya Prabandham) Parayana Scheme from 01-01-2027 to 31-01-2027.",
    hasView: true,
    actionLabel: "View/Download",
    officialUrl:
      "https://www.tirumala.org/Documents/fd1de3c6-2691-4f0d-9d95-50dcfd4128bd.pdf",
    summary:
      "Dravida Veda Parayana Scheme engagement notification (Roc.No.93021(31)/19/2026-KRTV SEC-TTD). Last date: 31-12-2026 18:00.",
  },
  {
    sno: 2,
    category: "notifications",
    referenceNo: "Roc.No.TTD-122021(31)/47/2024-MTVAC SEC TTD",
    date: "30-12-2026 18:00",
    title:
      "Applications are invited for the posts of Catering Officer, Deputy Catering Officer and Assistant Catering Officer on Contract Tenure Basis to work at Annaprasadam Units, Tirumala via https://ttdsvat-recruitment.aptonline.in/.",
    hasView: true,
    actionLabel: "View/Download",
    officialUrl:
      "https://www.tirumala.org/Documents/5c17868b-e967-4d12-bdd0-32df4f4a4283.pdf",
    summary:
      "Contract recruitment notification for TTD Annaprasadam Units, Tirumala. Last date: 30-12-2026 18:00.",
  },
  // Live Tenders directly from tirumala.org
  {
    sno: 1,
    category: "tenders",
    referenceNo: 'ADV No.43/D3/CE/TTD/2026-27 · Tender 112/SE-I',
    date: "28-12-2026 13:00",
    title:
      'Development of Quadrangle portion in Srivastha Hostel as "Students Study area" in S.V. Arts college, Tirupati.',
    hasView: true,
    actionLabel: "View/Download",
    officialUrl:
      "https://www.tirumala.org/Documents/96955987-b1ce-47b2-ad36-7d35310dac2f.pdf",
    summary:
      "Chief Engineer TTD Civil Engineering Tender (ADV No.43/D3/CE/TTD/2026-27). Closing: 28-12-2026 13:00.",
  },
  {
    sno: 2,
    category: "tenders",
    referenceNo: 'ADV No.47/D3/CE/TTD/2026-27 · Tender 519/SE-II',
    date: "07-12-2027 13:00",
    title:
      "Construction of Forest station near SLNS temple in Alipiri footpath, Tirumala.",
    hasView: true,
    actionLabel: "View/Download",
    officialUrl:
      "https://www.tirumala.org/Documents/81d0e415-e95c-4a89-93d1-6491ad6504ce.pdf",
    summary:
      "Civil Engineering Works Tender (ADV No.47/D3/CE/TTD/2026-27).",
  },
  {
    sno: 3,
    category: "tenders",
    referenceNo: 'ADV No.50/D3/CE/TTD/2026-27 · Tender 550/SE-II',
    date: "06-01-2027 13:00",
    title:
      "Facility Management Services for house-keeping, sanitation and maintenance Asta Vinayaka (Latur Bhavan), Panchajanyam, Kousthubham, Nandhakam Rest Houses and Mahalakshmi Nilayam (F-Type Quarters) at Tirumala (East package) for 2027–30.",
    hasView: true,
    actionLabel: "View/Download",
    officialUrl:
      "https://www.tirumala.org/Documents/5511b727-e472-4bfa-9b88-61ff7a866dce.pdf",
    summary:
      "Three-year Facility Management Tender for Tirumala Rest Houses (ADV No.50/D3/CE/TTD/2026-27). Closing: 06-01-2027 13:00.",
  },
];

export const OFFICIAL_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "garuda-vahanam",
    src: assetPath("/images/ttd/garuda-vahanam.jpg"),
    alt: "Sri Malayappa Swamy adorned on Garuda Vahanam during Tirumala Brahmotsavams",
    title: "Sri Malayappa Swamy — Garuda Vahanam",
    subtitle: "Annual Brahmotsavams · Official TTD Archive",
    aspect: "2/3",
    width: 1200,
    height: 1800,
    officialUrl: "https://www.tirumala.org/BrahmostavamAlbum2017Images.aspx",
  },
  {
    id: "hamsa-vahanam",
    src: assetPath("/images/ttd/hamsa-vahanam.jpg"),
    alt: "Sri Malayappa Swamy seated on Hamsa Vahanam during Brahmotsavams",
    title: "Sri Malayappa Swamy — Hamsa Vahanam",
    subtitle: "Vahana Seva Archive · Official tirumala.org",
    aspect: "2/3",
    width: 1200,
    height: 1800,
    officialUrl: "https://www.tirumala.org/BrahmostavamAlbum2017Images.aspx",
  },
  {
    id: "temple-illumination",
    src: assetPath("/images/ttd/temple-illumination.jpg"),
    alt: "Illuminated Ananda Nilayam and Gopurams at Tirumala Temple during festival",
    title: "Srivari Temple Festival Illumination",
    subtitle: "Ananda Nilayam & Mahadwaram · Official TTD News Photo",
    aspect: "3/2",
    width: 600,
    height: 400,
    officialUrl: "https://news.tirumala.org/",
  },
  {
    id: "temple-night",
    src: assetPath("/images/ttd/temple-night.jpg"),
    alt: "Illuminated Ananda Nilayam and Mahadwaram at Tirumala Temple",
    title: "Ananda Nilayam & Mahadwaram Illumination",
    subtitle: "Tirumala Temple Complex · Official TTD Photo Archive",
    aspect: "3/2",
    width: 870,
    height: 580,
    officialUrl: "https://www.tirumala.org/TempleAlbumImages.aspx",
  },
  {
    id: "temple-ratham",
    src: assetPath("/images/ttd/temple-ratham.jpg"),
    alt: "Swarna Ratham Golden Chariot procession along Tirumala Mada Streets",
    title: "Swarna Ratham (Golden Chariot) — Mada Streets",
    subtitle: "Sacred Chariot Procession · Official TTD Photo Archive",
    aspect: "3/2",
    width: 870,
    height: 580,
    officialUrl: "https://www.tirumala.org/TempleAlbumImages.aspx",
  },
  {
    id: "temple-pushkarini",
    src: assetPath("/images/ttd/temple-pushkarini.jpg"),
    alt: "Swami Pushkarini illuminated during Teppotsavam Float Festival",
    title: "Swami Pushkarini Teppotsavam",
    subtitle: "Sacred Tank Float Festival · Official TTD Photo Archive",
    aspect: "3/2",
    width: 870,
    height: 580,
    officialUrl: "https://www.tirumala.org/TempleAlbumImages.aspx",
  },
  {
    id: "temple-gopuram",
    src: assetPath("/images/ttd/temple-gopuram.jpg"),
    alt: "Devotees approaching Tirumala Temple Mahadwaram Gopuram",
    title: "Maha Dwaram Gopuram Entrance",
    subtitle: "Pilgrim Approach · Official TTD Temple Archive",
    aspect: "3/2",
    width: 870,
    height: 580,
    officialUrl: "https://www.tirumala.org/TempleAlbumImages.aspx",
  },
  {
    id: "gopooja-gosala",
    src: assetPath("/images/ttd/gopooja.jpg"),
    alt: "Devotees performing Go-Pooja at TTD Sri Venkateswara Gosamrakshana Shala",
    title: "S.V. Gosamrakshana Shala — Go Pooja",
    subtitle: "Tirupati Dairy & Panchagavya Wing · Official TTD Archive",
    aspect: "3/2",
    width: 600,
    height: 400,
    officialUrl: "https://www.tirumala.org/PanchagavyaProducts.aspx",
  },
];

export const FOOTER_OTHER_LINKS_COL1 = [
  { label: "Festivals", url: "https://www.tirumala.org/Festivals.aspx" },
  { label: "Advance Booking", url: "https://www.tirumala.org/Advancebooking.aspx" },
  { label: "e-Darshan Counters", url: "https://www.tirumala.org/EDarsanCounters.aspx" },
  { label: "CDs", url: "https://www.tirumala.org/Cds.aspx" },
  { label: "Video Cassettes", url: "https://www.tirumala.org/Videocassettes.aspx" },
  {
    label: "SriVenkateshwara Recording Project",
    url: "https://www.tirumala.org/RecordingProject.aspx",
  },
  {
    label: "Alwar Divya Prabhandams",
    url: "https://www.tirumala.org/AlwarPasurams.aspx",
  },
  {
    label: "Hindu Dharma Parirakshana Samithi",
    url: "https://www.tirumala.org/hdpp.aspx",
  },
];

export const FOOTER_OTHER_LINKS_COL2 = [
  { label: "Dasa Sahitya", url: "https://www.tirumala.org/DasaSahithya.aspx" },
  { label: "Music & Books", url: "https://www.tirumala.org/MusicandBooks.aspx" },
  { label: "SVETA", url: "https://www.tirumala.org/SVETA.aspx" },
  {
    label: "Voluntary Services",
    url: "https://www.tirumala.org/voluntaryservices.aspx",
  },
  {
    label: "TTD Kalyana Mandapams",
    url: "https://www.tirumala.org/ttdklmps.aspx",
  },
  { label: "HMV", url: "https://www.tirumala.org/Hmv.aspx" },
  {
    label: "Active Tenders",
    url: "https://www.tirumala.org/TenderDepartmentDetails.aspx",
  },
  { label: "Archives", url: "https://www.tirumala.org/PastTenders.aspx" },
];

export const FOOTER_INFO_LINKS = [
  { label: "Home", url: "https://www.tirumala.org/Home.aspx" },
  { label: "Sitemap", url: "https://www.tirumala.org/Sitemap.aspx" },
  { label: "FAQ's", url: "https://www.tirumala.org/FAQ.aspx" },
  {
    label: "Dharmic Programmes",
    url: "https://www.tirumala.org/somedharmicprograms.aspx",
  },
  { label: "Package Tours", url: "https://www.tirumala.org/Package_Tours.aspx" },
];
