export interface Speaker {
  slug: string;
  name: string;
  role: string;
  company: string;
  edition: string;
  tag: string;
  image?: string;
  cutoutImage?: string;
  portraitVariant?: "male" | "female";
  shortBio: string;
  about: string[];
  highlights: string[];
  tilt: number;
  tapeOffset: string;
  tapeTilt: number;
}

export const currentSpeakers: Speaker[] = [
  {
    slug: "gaurav-taneja",
    name: "Gaurav Taneja",
    role: "Flying Beast",
    company: "Founder of Beast Life",
    edition: "E-Summit '27",
    tag: "Keynote '27",
    image: "/images/speakers/gaurav-taneja-cutout-v2.png",
    cutoutImage: "/images/speakers/gaurav-taneja-cutout-v2.png",
    portraitVariant: "male",
    shortBio:
      "Commercial pilot, IIT Kharagpur alumnus, creator behind Flying Beast, and Founder of Beast Life.",
    about: [
      "Gaurav Taneja, popularly known as Flying Beast, is an Indian YouTuber, fitness influencer, entrepreneur and former commercial pilot. An alumnus of IIT Kharagpur, he worked with airlines like IndiGo and AirAsia before pursuing content creation.",
      "He runs three popular YouTube channels: Flying Beast, FitMuscle TV and Rasbhari Ke Papa. He is also a national-level bodybuilder and co-founder of fitness and lifestyle ventures like BeastLife and Rosier Foods. He appeared as a guest investor on Shark Tank India Season 4.",
    ],
    highlights: [
      "Founder of Beast Life",
      "Creator behind Flying Beast",
      "IIT Kharagpur alumnus & commercial pilot",
    ],
    tilt: 0,
    tapeOffset: "18%",
    tapeTilt: -4,
  },
  {
    slug: "kanika-tekriwal",
    name: "Kanika Tekriwal",
    role: "Shark Tank Judge",
    company: "CEO - Founder of JetSetGo",
    edition: "E-Summit '27",
    tag: "Keynote '27",
    image: "/images/speakers/kanika-tekriwal-cutout.png",
    cutoutImage: "/images/speakers/kanika-tekriwal-cutout.png",
    portraitVariant: "female",
    shortBio:
      "Aviation entrepreneur, Shark Tank India judge, and CEO & Founder of JetSetGo transforming private aviation in India.",
    about: [
      "Kanika Tekriwal is an Indian entrepreneur and the founder and CEO of JetSetGo, one of India's leading private aviation companies, often called the Uber of the skies. She started her journey in the aviation industry at just 17 and launched JetSetGo in 2013, creating a technology-driven marketplace for private jet and helicopter bookings.",
      "At the age of 21, she was diagnosed with Stage 2 Hodgkin's lymphoma but successfully battled cancer and continued pursuing her entrepreneurial ambitions.",
      "She has been recognised in Forbes Asia's 30 Under 30, BBC's 100 Most Inspirational Women and CNN's 20 Under 40 lists. She also received the National Entrepreneurship Award from the Government of India.",
    ],
    highlights: [
      "CEO & Founder of JetSetGo",
      "Shark Tank India Judge",
      "Pioneer in India's private aviation industry",
    ],
    tilt: 0,
    tapeOffset: "48%",
    tapeTilt: 4,
  },
  {
    slug: "ankit-jha",
    name: "Ankit Jha",
    role: "Founder",
    company: "DesiAISchool",
    edition: "E-Summit '27",
    tag: "Workshop & Keynote '27",
    image: "/images/speakers/ankit-jha-cutout-v3.png",
    cutoutImage: "/images/speakers/ankit-jha-cutout-v3.png",
    portraitVariant: "male",
    shortBio:
      "Founder of DesiAISchool building practical AI content pipelines and automation education for creators and students.",
    about: [
      "Ankit Jha is the Founder of DesiAISchool, teaching creators and students how to build end-to-end AI workflows for content production and monetisation.",
    ],
    highlights: [
      "Founder, DesiAISchool",
      "AI Content Creation & Automation Speaker",
    ],
    tilt: 0,
    tapeOffset: "24%",
    tapeTilt: -3,
  },
  {
    slug: "nandini-sharma",
    name: "Nandini Sharma",
    role: "Educator & Entrepreneur",
    company: "Founder, ThisIsAlaska & 4x TEDx",
    edition: "E-Summit '27",
    tag: "Workshop & Keynote '27",
    image: "/images/speakers/nandini-sharma-cutout-v2.png",
    cutoutImage: "/images/speakers/nandini-sharma-cutout-v2.png",
    portraitVariant: "female",
    shortBio:
      "DU Gold Medalist, 4x TEDx and Josh Talks speaker, educator, and CEO behind ThisIsAlaska and DesiAISchool with 1M+ followers.",
    about: [
      "Nandini Sharma is an educator, entrepreneur, DU Gold Medalist, and 4x TEDx & Josh Talks speaker with a 1M+ community, leading digital ventures across content, AI education, and creator monetisation.",
    ],
    highlights: [
      "Educator & Entrepreneur (1M+ Followers)",
      "DU Gold Medalist • 4x TEDx & Josh Talks",
      "CEO, ThisIsAlaska & DesiAISchool",
    ],
    tilt: 0,
    tapeOffset: "54%",
    tapeTilt: 3,
  },
  {
    slug: "anushri-laddha",
    name: "Anushri Laddha",
    role: "Finance Content Creator",
    company: "IIITN Alumna • 250K+ Subscribers",
    edition: "E-Summit '27",
    tag: "Finance Speaker '27",
    image: "/images/speakers/anushri-laddha-cutout-v2.png",
    cutoutImage: "/images/speakers/anushri-laddha-cutout-v2.png",
    portraitVariant: "female",
    shortBio:
      "IIIT Nagpur alumna and finance educator helping young professionals build practical money systems and market fluency.",
    about: [
      "Anushri Laddha is an IIIT Nagpur alumna from the first graduating batch and a prominent finance content creator with over 250k subscribers, focused on accessible personal finance and investing.",
    ],
    highlights: [
      "Finance Content Creator (250K+ Subscribers)",
      "IIIT Nagpur First-Batch Alumna",
    ],
    tilt: 0,
    tapeOffset: "32%",
    tapeTilt: -4,
  },
  {
    slug: "kashish-sharma",
    name: "Kashish Sharma",
    role: "Microsoft MVP",
    company: "Agentic AI & Cloud Technologist",
    edition: "E-Summit '27",
    tag: "AI Workshop '27",
    image: "/images/speakers/kashish-sharma-cutout-v2.png",
    cutoutImage: "/images/speakers/kashish-sharma-cutout-v2.png",
    portraitVariant: "female",
    shortBio:
      "Microsoft MVP guiding developers and founders from zero to production-ready AI agents on Microsoft Foundry.",
    about: [
      "Kashish Sharma is a Microsoft Most Valuable Professional (MVP) specializing in generative AI, Microsoft Foundry, and applied developer enablement.",
    ],
    highlights: [
      "Microsoft MVP",
      "Lead Mentor, Build Your Own Agentic AI",
    ],
    tilt: 0,
    tapeOffset: "62%",
    tapeTilt: 4,
  },
  {
    slug: "ca-bhagyashree-thakkar",
    name: "CA Bhagyashree Thakkar",
    role: "Chartered Accountant & Finance Creator",
    company: "ICAI 40 under 40 CA, 2023",
    edition: "E-Summit '27",
    tag: "Keynote '27",
    image: "/images/speakers/ca-bhagyashree-thakkar-cutout.png",
    cutoutImage: "/images/speakers/ca-bhagyashree-thakkar-cutout.png",
    portraitVariant: "female",
    shortBio:
      "Chartered Accountant and finance creator on Instagram (ICAI 40 under 40 CA, 2023).",
    about: [
      "CA Bhagyashree Thakkar is a Chartered Accountant and finance creator on Instagram, recognized among ICAI 40 under 40 CA, 2023.",
    ],
    highlights: [
      "Chartered Accountant & Finance Creator",
      "ICAI 40 under 40 CA, 2023",
    ],
    tilt: 0,
    tapeOffset: "44%",
    tapeTilt: -2,
  },
];

export const speakers: Speaker[] = [
  {
    slug: "shridhar-mankar",
    name: "Mr. Shridhar Mankar",
    role: "Founder & Educator",
    company: "5 Minutes Engineering",
    edition: "E-Summit",
    tag: "EdTech & AI",
    image: "/images/speakers/shridhar-mankar.webp",
    cutoutImage: "/images/speakers/shridhar-mankar-cutout.png",
    shortBio:
      "Engineer, TEDx speaker, podcaster, and creator of 5 Minutes Engineering, simplifying computer science and AI for students across India.",
    about: [
      "Shridhar Mankar is an Indian engineer, educator, podcaster, and TEDx speaker best known as the founder of 5 Minutes Engineering, a widely followed educational platform and YouTube channel dedicated to making core engineering and computer science subjects approachable.",
      "An alumnus of the College of Engineering, Pune (COEP) in Computer Engineering, he launched the platform in 2018 with short, high-clarity explainers covering AI, machine learning, data science, algorithms, operating systems, DBMS, and computer networks.",
      "Beyond quick micro-learning videos, he leads structured courses, live bootcamps, and career-guidance sessions that help students bridge university theory with practical software and data careers.",
    ],
    highlights: [
      "Founder of 5 Minutes Engineering",
      "COEP Computer Engineering alumnus",
      "TEDx speaker, educator & podcaster",
    ],
    tilt: -2.1,
    tapeOffset: "10%",
    tapeTilt: -6,
  },
  {
    slug: "vineet-khatri",
    name: "Mr. Vineet Khatri",
    role: "Founder & Director",
    company: "ATP STAR",
    edition: "E-Summit",
    tag: "EdTech Founder",
    image: "/images/speakers/vineet-khatri.webp",
    cutoutImage: "/images/speakers/vineet-khatri-cutout.png",
    shortBio:
      "IIT Roorkee alumnus, author, and founder of ATP STAR—building scalable online and Kota-based prep for IIT-JEE and NEET aspirants.",
    about: [
      "Vineet Khatri is an educator, author, and entrepreneur who founded ATP STAR (formerly Any Time Padhai Academy), a Kota-based learning platform serving IIT-JEE and NEET aspirants across the country.",
      "A B.Tech alumnus of IIT Roorkee (Class of 2010), he previously served as Head of Department for Chemistry at Bansal Classes, Kota, where he mentored thousands of engineering aspirants before scaling his own venture.",
      "Known for simplifying complex organic chemistry concepts, he has authored popular preparation books including Master Problems in Organic Chemistry and built a strong digital education community.",
    ],
    highlights: [
      "Founder of ATP STAR, Kota",
      "IIT Roorkee alumnus & former HOD at Bansal Classes",
      "Author of Master Problems in Organic Chemistry",
    ],
    tilt: 1.6,
    tapeOffset: "52%",
    tapeTilt: 5,
  },
  {
    slug: "anmol-sharma",
    name: "Mr. Anmol Sharma",
    role: "Founder & Finance Educator",
    company: "Finlight",
    edition: "E-Summit",
    tag: "FinTech & Media",
    image: "/images/speakers/anmol-sharma.webp",
    cutoutImage: "/images/speakers/anmol-sharma-cutout.png",
    shortBio:
      "Financial content creator (@financebyanmoll), founder of Finlight, and NIT Jalandhar alumnus breaking down markets and business strategy.",
    about: [
      "Anmol Sharma is a financial educator, content creator (@financebyanmoll), and entrepreneur focused on making personal finance, investing, and macroeconomics clear and jargon-free for young Indians.",
      "An alumnus of NIT Jalandhar, he transitioned into full-time financial education and media, building an audience of hundreds of thousands across YouTube and Instagram through sharp business and startup case studies.",
      "He is the founder of Finlight and The Finlight Community, offering structured learning programs, newsletters, and market-literacy resources, and is also an AMFI-registered Mutual Fund Distributor.",
    ],
    highlights: [
      "Founder of Finlight & The Finlight Community",
      "Creator behind @financebyanmoll",
      "NIT Jalandhar alumnus & AMFI-registered MFD",
    ],
    tilt: -1.4,
    tapeOffset: "18%",
    tapeTilt: 7,
  },
  {
    slug: "sandesh-tikle",
    name: "Mr. Sandesh Tikle",
    role: "Founder & Chief Educator",
    company: "Tikle's Academy",
    edition: "E-Summit",
    tag: "Engineering Ed",
    image: "/images/speakers/sandesh-tikle.webp",
    cutoutImage: "/images/speakers/sandesh-tikle-cutout.png",
    shortBio:
      "Veteran engineering educator with 25+ years of teaching experience and founder of Tikle's Academy, reaching over a million learners.",
    about: [
      "Sandesh Tikle, widely admired as Tikle Sir, is an Indian engineering educator and founder of Tikle's Academy, a digital learning network built to help diploma, polytechnic, and engineering students master foundational subjects.",
      "With more than 25 years of teaching experience as an engineering tutor and guest lecturer, he breaks down Engineering Mechanics, Graphics, Drawing, Mathematics, and core civil/mechanical topics with methodical clarity.",
      "Through Tikle's Academy and its companion guidance channels—serving over one million subscribers—he also shares roadmaps for competitive technical exams including GATE, SSC JE, ISRO, and DRDO.",
    ],
    highlights: [
      "Founder of Tikle's Academy (1M+ subscribers)",
      "25+ years of engineering teaching experience",
      "Mentor for GATE, PSU & core technical exams",
    ],
    tilt: 2.2,
    tapeOffset: "44%",
    tapeTilt: -8,
  },
  {
    slug: "suhas-buddhe",
    name: "Dr. Suhas Buddhe",
    role: "Managing Director & Entrepreneur",
    company: "Biocare India Pvt. Ltd.",
    edition: "E-Summit",
    tag: "Industry & ESG",
    image: "/images/speakers/suhas-buddhe.webp",
    cutoutImage: "/images/speakers/suhas-buddhe-cutout.png",
    shortBio:
      "Environmental scientist, industrial leader in Nagpur, and MD of Biocare India—associated with VIA and IIM Nagpur's incubation ecosystem.",
    about: [
      "Dr. Suhas Buddhe is a prominent environmental scientist, entrepreneur, and business leader based in Nagpur, serving as the Managing Director of Biocare India Pvt. Ltd.",
      "He has played an active leadership role within the Vidarbha Industries Association (VIA), championing regional enterprise, sustainable industrial growth, and startup mentorship across Central India.",
      "His work also intersects with academia and governance through associations with IIM Nagpur's Center of Excellence for Corporate Governance, CSR, and Sustainability and its incubation initiatives.",
    ],
    highlights: [
      "Managing Director, Biocare India Pvt. Ltd.",
      "Leadership roles with Vidarbha Industries Association",
      "Associated with IIM Nagpur CGCS & InFED",
    ],
    tilt: -1.8,
    tapeOffset: "14%",
    tapeTilt: -5,
  },
  {
    slug: "purushottam-assudani",
    name: "Dr. Purushottam Assudani",
    role: "Associate Professor",
    company: "Ramdeobaba University, Nagpur",
    edition: "E-Summit",
    tag: "Academia & Cloud",
    image: "/images/speakers/purushottam-assudani.webp",
    cutoutImage: "/images/speakers/purushottam-assudani-cutout.png",
    shortBio:
      "Computer science academic and researcher specializing in cloud computing, distributed systems, and operating systems in Nagpur.",
    about: [
      "Dr. Purushottam Jiwatram Assudani is an Associate Professor in Computer Science and Engineering at Ramdeobaba University (formerly RCOEM), Nagpur.",
      "His teaching and research focus on cloud computing, distributed systems, and operating systems—helping engineering students connect foundational systems architecture with modern industry scale.",
      "As a mentor within Nagpur's technical education ecosystem, he encourages student innovators to build resilient, well-engineered technical products alongside academic rigor.",
    ],
    highlights: [
      "Associate Professor, Ramdeobaba University",
      "Research in cloud & distributed systems",
      "Mentor in Nagpur's engineering ecosystem",
    ],
    tilt: 1.3,
    tapeOffset: "48%",
    tapeTilt: 6,
  },
  {
    slug: "deepthi-nathala",
    name: "Ms. Deepthi Nathala",
    role: "Founder & Nanotechnologist",
    company: "Hecoll",
    edition: "E-Summit",
    tag: "DeepTech & D2C",
    image: "/images/speakers/deepthi-nathala.webp",
    cutoutImage: "/images/speakers/deepthi-nathala-cutout.png",
    shortBio:
      "IIT Madras alumna, Shark Tank India pitcher, and founder of Hecoll—engineering protective sustainable textiles with nanotechnology.",
    about: [
      "Deepthi Nathala is an entrepreneur, nanotechnologist, and the founder of Hecoll (Healthy Cover For All), a Hyderabad-based startup building high-tech protective textile apparel.",
      "An electrical and electronics engineering graduate from IIT Madras with international technical experience in the US and Dubai, she launched Hecoll to solve everyday urban pollution and UV-exposure challenges through eco-friendly treated cotton fabrics.",
      "She gained nationwide recognition after pitching Hecoll on Shark Tank India Season 1, demonstrating how deep-science materials research can be translated into consumer-facing D2C products.",
    ],
    highlights: [
      "Founder of Hecoll (protective nanotechnology fabrics)",
      "Featured on Shark Tank India Season 1",
      "IIT Madras alumna",
    ],
    tilt: -2.0,
    tapeOffset: "22%",
    tapeTilt: 4,
  },
  {
    slug: "bhupendra-singh-reniwal",
    name: "Dr. Bhupendra Singh Reniwal",
    role: "Assistant Professor, Electrical Engineering",
    company: "IIT Jodhpur",
    edition: "E-Summit",
    tag: "VLSI & Semiconductors",
    image: "/images/speakers/bhupendra-singh-reniwal.webp",
    cutoutImage: "/images/speakers/bhupendra-singh-reniwal-cutout-v2.png",
    shortBio:
      "Assistant Professor at IIT Jodhpur, former Intel, IBM & UST Global semiconductor engineer, and SIRE-2022 Fellow specializing in FinFET memory, STTRAMs, and AI hardware accelerators.",
    about: [
      "Dr. Bhupendra Singh Reniwal is an Assistant Professor in the Department of Electrical Engineering at the Indian Institute of Technology (IIT) Jodhpur. Previously, he served as an Assistant Professor in the Department of Electronics & Communication Engineering at IIITDM Kancheepuram (Nov 2019 – Oct 2022) and BITS Pilani (May – Dec 2017).",
      "Post Ph.D., he worked across leading semiconductor teams as a Senior Product Development Engineer in the Semiconductor Vertical at UST Global (Bangalore), with the Mixed-Signal IP Solution Group (MIG) at Intel Corporation (Penang, Malaysia), and with the Systems & Technology Group, ASIC Foundry at IBM (Bangalore). His industry work spanned energy-efficient memory architectures, I/O circuit design, and pre-silicon validation for IoT in sub-nanometric trigate FinFET processes, as well as low-power Schematic2GDS methodology R&D for FinFET memory design.",
      "He is a recipient of the prestigious SIRE-2022 Faculty Fellowship from the Department of Science & Technology (DST), joining the University of Virginia, USA as a Visiting Faculty. His recognitions also include the User Design Best Research Paper Award at the IEEE 29th International Conference on VLSI Design, the Best Poster Presentation Award for Ultra Low Power SRAM Design at Ramanujan Conclave 2016, and the International Travel Award for early recognition in Solid State Circuit Design from ACM (NY, USA) and DST.",
      "His current research focuses on spintronic and advanced spin-based STTRAMs for future computing; GPIO, CFIO, IBIS modeling, ESD and I/O functionality; AI hardware accelerators and in-memory computing (IMC) circuits & architectures; and design variation- and radiation-aware embedded memory for energy-efficient, robust space applications.",
    ],
    highlights: [
      "Assistant Professor, Dept. of Electrical Engineering, IIT Jodhpur",
      "Former engineer at Intel (Penang), IBM ASIC Foundry & UST Global",
      "SIRE-2022 DST Fellow & Visiting Faculty, University of Virginia",
      "IEEE VLSI Design Best Research Paper & ACM/DST Travel Award recipient",
      "Research in FinFET memory, STTRAMs, AI accelerators & space electronics",
    ],
    tilt: 1.7,
    tapeOffset: "40%",
    tapeTilt: -7,
  },
];

export const allSpeakers: Speaker[] = [...currentSpeakers, ...speakers];
