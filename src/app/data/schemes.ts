export interface Scheme {
  id: string;
  name: {
    en: string;
    hi: string;
    kn: string;
  };
  description: {
    en: string;
    hi: string;
    kn: string;
  };
  category: string;
  eligibility: {
    minAge?: number;
    maxAge?: number;
    gender?: 'male' | 'female' | 'any';
    income?: {
      max?: number;
      min?: number;
    };
    state?: string[];
    documents?: string[];
  };
  benefits: {
    en: string[];
    hi: string[];
    kn: string[];
  };
  applicationProcess: {
    en: string[];
    hi: string[];
    kn: string[];
  };
  officialLink?: string;
  deadline?: string;
}

export const schemes: Scheme[] = [
  {
    id: "pmay",
    name: {
      en: "Pradhan Mantri Awas Yojana (PMAY)",
      hi: "प्रधानमंत्री आवास योजना",
      kn: "ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ"
    },
    description: {
      en: "Housing for All scheme providing financial assistance for construction of pucca houses to rural and urban poor.",
      hi: "सभी के लिए आवास योजना जो ग्रामीण और शहरी गरीबों को पक्के घर के निर्माण के लिए वित्तीय सहायता प्रदान करती है।",
      kn: "ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಬಡವರಿಗೆ ಪಕ್ಕಾ ಮನೆಗಳ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಹಣಕಾಸಿನ ಸಹಾಯ ನೀಡುವ ಎಲ್ಲರಿಗೂ ವಸತಿ ಯೋಜನೆ."
    },
    category: "Housing",
    eligibility: {
      minAge: 18,
      gender: 'any',
      income: { max: 300000 },
      documents: ["Aadhaar Card", "Income Certificate", "Residence Proof"]
    },
    benefits: {
      en: ["₹1.2 lakh to ₹2.67 lakh subsidy", "Low interest rates on home loans", "Priority for women ownership"],
      hi: ["₹1.2 लाख से ₹2.67 लाख की सब्सिडी", "गृह ऋण पर कम ब्याज दरें", "महिला स्वामित्व के लिए प्राथमिकता"],
      kn: ["₹1.2 ಲಕ್ಷದಿಂದ ₹2.67 ಲಕ್ಷದವರೆಗೆ ಸಬ್ಸಿಡಿ", "ಮನೆ ಸಾಲಗಳ ಮೇಲೆ ಕಡಿಮೆ ಬಡ್ಡಿ ದರಗಳು", "ಮಹಿಳೆಯರ ಮಾಲೀಕತ್ವಕ್ಕೆ ಆದ್ಯತೆ"]
    },
    applicationProcess: {
      en: ["Visit official PMAY website", "Fill online application form", "Upload required documents", "Submit and track application"],
      hi: ["आधिकारिक PMAY वेबसाइट पर जाएं", "ऑनलाइन आवेदन पत्र भरें", "आवश्यक दस्तावेज अपलोड करें", "आवेदन जमा करें और ट्रैक करें"],
      kn: ["ಅಧಿಕೃತ PMAY ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ", "ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ", "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ", "ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ"]
    },
    officialLink: "https://pmaymis.gov.in/"
  },
  {
    id: "pmkisan",
    name: {
      en: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      hi: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
      kn: "ಪಿಎಮ್-ಕಿಸಾನ್ (ಪ್ರಧಾನಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)"
    },
    description: {
      en: "Income support scheme for farmers providing ₹6000 per year in three equal installments.",
      hi: "किसानों के लिए आय सहायता योजना जो तीन समान किस्तों में प्रति वर्ष ₹6000 प्रदान करती है।",
      kn: "ರೈತರಿಗೆ ವರ್ಷಕ್ಕೆ ₹6000 ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ನೀಡುವ ಆದಾಯ ಬೆಂಬಲ ಯೋಜನೆ."
    },
    category: "Agriculture",
    eligibility: {
      minAge: 18,
      gender: 'any',
      documents: ["Aadhaar Card", "Bank Account", "Land Records"]
    },
    benefits: {
      en: ["₹6000 per year direct cash transfer", "Payment in 3 installments of ₹2000 each", "Direct to bank account"],
      hi: ["₹6000 प्रति वर्ष सीधा नकद हस्तांतरण", "₹2000 की 3 किस्तों में भुगतान", "सीधे बैंक खाते में"],
      kn: ["ವರ್ಷಕ್ಕೆ ₹6000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ", "ತಲಾ ₹2000 ರ 3 ಕಂತುಗಳಲ್ಲಿ ಪಾವತಿ", "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ"]
    },
    applicationProcess: {
      en: ["Visit PM-KISAN portal", "Register with Aadhaar", "Enter land details", "Submit application"],
      hi: ["PM-KISAN पोर्टल पर जाएं", "आधार से रजिस्टर करें", "भूमि विवरण दर्ज करें", "आवेदन जमा करें"],
      kn: ["PM-KISAN ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ", "ಆಧಾರ್‌ನೊಂದಿಗೆ ನೋಂದಣಿ ಮಾಡಿ", "ಭೂಮಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ", "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"]
    },
    officialLink: "https://pmkisan.gov.in/"
  },
  {
    id: "ayushman",
    name: {
      en: "Ayushman Bharat (PM-JAY)",
      hi: "आयुष्मान भारत (पीएम-जेएवाई)",
      kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ (ಪಿಎಮ್-ಜೆಎವೈ)"
    },
    description: {
      en: "World's largest health insurance scheme providing ₹5 lakh health cover per family per year.",
      hi: "विश्व की सबसे बड़ी स्वास्थ्य बीमा योजना जो प्रति परिवार प्रति वर्ष ₹5 लाख का स्वास्थ्य कवर प्रदान करती है।",
      kn: "ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ರಕ್ಷಣೆ ನೀಡುವ ವಿಶ್ವದ ಅತಿದೊಡ್ಡ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ."
    },
    category: "Health",
    eligibility: {
      gender: 'any',
      income: { max: 100000 },
      documents: ["Aadhaar Card", "Ration Card", "SECC Data"]
    },
    benefits: {
      en: ["₹5 lakh health cover per family", "Cashless treatment", "1,350+ medical procedures covered", "Pan-India coverage"],
      hi: ["प्रति परिवार ₹5 लाख का स्वास्थ्य कवर", "कैशलेस उपचार", "1,350+ चिकित्सा प्रक्रियाएं कवर", "पैन-इंडिया कवरेज"],
      kn: ["ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ರಕ್ಷಣೆ", "ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ", "1,350+ ವೈದ್ಯಕೀಯ ಕಾರ್ಯವಿಧಾನಗಳು ಒಳಗೊಂಡಿವೆ", "ಪ್ಯಾನ್-ಇಂಡಿಯಾ ವ್ಯಾಪ್ತಿ"]
    },
    applicationProcess: {
      en: ["Check eligibility on official portal", "Visit nearest empanelled hospital", "Generate Ayushman Card", "Start cashless treatment"],
      hi: ["आधिकारिक पोर्टल पर पात्रता जांचें", "निकटतम सूचीबद्ध अस्पताल में जाएं", "आयुष्मान कार्ड बनाएं", "कैशलेस उपचार शुरू करें"],
      kn: ["ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ", "ಹತ್ತಿರದ ಸೇರ್ಪಡೆಗೊಂಡ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ", "ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ರಚಿಸಿ", "ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ"]
    },
    officialLink: "https://pmjay.gov.in/"
  },
  {
    id: "bbbp",
    name: {
      en: "Beti Bachao Beti Padhao",
      hi: "बेटी बचाओ बेटी पढ़ाओ",
      kn: "ಬೇತಿ ಬಚಾವೋ ಬೇತಿ ಪಡಾವೋ"
    },
    description: {
      en: "Scheme for girl child welfare focusing on prevention of gender-biased sex selection and ensuring education.",
      hi: "बालिका कल्याण योजना जो लिंग-पक्षपाती लिंग चयन की रोकथाम और शिक्षा सुनिश्चित करने पर केंद्रित है।",
      kn: "ಲಿಂಗ-ಆಧಾರಿತ ಲಿಂಗ ಆಯ್ಕೆಯ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಶಿಕ್ಷಣವನ್ನು ಖಚಿತಪಡಿಸುವುದರ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸುವ ಹೆಣ್ಣು ಮಕ್ಕಳ ಕಲ್ಯಾಣ ಯೋಜನೆ."
    },
    category: "Women & Child",
    eligibility: {
      maxAge: 18,
      gender: 'female',
      documents: ["Birth Certificate", "Bank Account", "Aadhaar Card"]
    },
    benefits: {
      en: ["Financial support for girl child education", "Scholarships and incentives", "Awareness programs"],
      hi: ["बालिका शिक्षा के लिए वित्तीय सहायता", "छात्रवृत्ति और प्रोत्साहन", "जागरूकता कार्यक्रम"],
      kn: ["ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಆರ್ಥಿಕ ಬೆಂಬಲ", "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಪ್ರೋತ್ಸಾಹಗಳು", "ಜಾಗೃತಿ ಕಾರ್ಯಕ್ರಮಗಳು"]
    },
    applicationProcess: {
      en: ["Visit nearest bank or post office", "Open Sukanya Samriddhi Account", "Submit required documents", "Make deposits regularly"],
      hi: ["निकटतम बैंक या डाकघर जाएं", "सुकन्या समृद्धि खाता खोलें", "आवश्यक दस्तावेज जमा करें", "नियमित रूप से जमा करें"],
      kn: ["ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ", "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಖಾತೆಯನ್ನು ತೆರೆಯಿರಿ", "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ", "ನಿಯಮಿತವಾಗಿ ಠೇವಣಿ ಮಾಡಿ"]
    },
    officialLink: "https://wcd.nic.in/bbbp-schemes"
  },
  {
    id: "mudra",
    name: {
      en: "Pradhan Mantri MUDRA Yojana",
      hi: "प्रधानमंत्री मुद्रा योजना",
      kn: "ಪ್ರಧಾನಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ"
    },
    description: {
      en: "Loan scheme for micro and small enterprises up to ₹10 lakh without collateral.",
      hi: "सूक्ष्म और लघु उद्यमों के लिए बिना संपार्श्विक के ₹10 लाख तक का ऋण योजना।",
      kn: "ಮೈಕ್ರೋ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಮೇಲಾಧಾರವಿಲ್ಲದೆ ₹10 ಲಕ್ಷದವರೆಗೆ ಸಾಲ ಯೋಜನೆ."
    },
    category: "Business",
    eligibility: {
      minAge: 18,
      gender: 'any',
      documents: ["Aadhaar Card", "Business Plan", "Bank Statement", "Address Proof"]
    },
    benefits: {
      en: ["Loans up to ₹10 lakh", "No collateral required", "Low interest rates", "Easy application process"],
      hi: ["₹10 लाख तक का ऋण", "कोई संपार्श्विक की आवश्यकता नहीं", "कम ब्याज दरें", "आसान आवेदन प्रक्रिया"],
      kn: ["₹10 ಲಕ್ಷದವರೆಗೆ ಸಾಲಗಳು", "ಮೇಲಾಧಾರ ಅಗತ್ಯವಿಲ್ಲ", "ಕಡಿಮೆ ಬಡ್ಡಿ ದರಗಳು", "ಸುಲಭ ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ"]
    },
    applicationProcess: {
      en: ["Prepare business plan", "Visit nearest bank or NBFC", "Fill MUDRA loan application", "Submit documents and get approval"],
      hi: ["व्यावसायिक योजना तैयार करें", "निकटतम बैंक या एनबीएफसी जाएं", "मुद्रा ऋण आवेदन भरें", "दस्तावेज जमा करें और अनुमोदन प्राप्त करें"],
      kn: ["ವ್ಯಾಪಾರ ಯೋಜನೆಯನ್ನು ತಯಾರಿಸಿ", "ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಅಥವಾ NBFC ಗೆ ಭೇಟಿ ನೀಡಿ", "ಮುದ್ರಾ ಸಾಲ ಅರ್ಜಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ", "ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ಅನುಮೋದನೆ ಪಡೆಯಿರಿ"]
    },
    officialLink: "https://www.mudra.org.in/"
  },
  {
    id: "ujjwala",
    name: {
      en: "Pradhan Mantri Ujjwala Yojana",
      hi: "प्रधानमंत्री उज्ज्वला योजना",
      kn: "ಪ್ರಧಾನಮಂತ್ರಿ ಉಜ್ವಲಾ ಯೋಜನೆ"
    },
    description: {
      en: "Free LPG connection scheme for women from Below Poverty Line (BPL) households.",
      hi: "गरीबी रेखा से नीचे (बीपीएल) परिवारों की महिलाओं के लिए मुफ्त एलपीजी कनेक्शन योजना।",
      kn: "ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಗಳ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ LPG ಸಂಪರ್ಕ ಯೋಜನೆ."
    },
    category: "Energy",
    eligibility: {
      minAge: 18,
      gender: 'female',
      income: { max: 100000 },
      documents: ["BPL Card", "Aadhaar Card", "Bank Account", "Address Proof"]
    },
    benefits: {
      en: ["Free LPG connection", "₹1600 subsidy per connection", "EMI facility for first refill", "Clean cooking fuel"],
      hi: ["मुफ्त एलपीजी कनेक्शन", "प्रति कनेक्शन ₹1600 सब्सिडी", "पहली रिफिल के लिए ईएमआई सुविधा", "स्वच्छ खाना पकाने का ईंधन"],
      kn: ["ಉಚಿತ LPG ಸಂಪರ್ಕ", "ಪ್ರತಿ ಸಂಪರ್ಕಕ್ಕೆ ₹1600 ಸಬ್ಸಿಡಿ", "ಮೊದಲ ಮರುಪೂರಣಕ್ಕಾಗಿ EMI ಸೌಲಭ್ಯ", "ಸ್ವಚ್ಛ ಅಡುಗೆ ಇಂಧನ"]
    },
    applicationProcess: {
      en: ["Visit nearest LPG distributor", "Fill Ujjwala application form", "Submit BPL card and documents", "Receive free connection"],
      hi: ["निकटतम एलपीजी वितरक पर जाएं", "उज्ज्वला आवेदन पत्र भरें", "बीपीएल कार्ड और दस्तावेज जमा करें", "मुफ्त कनेक्शन प्राप्त करें"],
      kn: ["ಹತ್ತಿರದ LPG ವಿತರಕರನ್ನು ಭೇಟಿ ಮಾಡಿ", "ಉಜ್ವಲಾ ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ", "BPL ಕಾರ್ಡ್ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ", "ಉಚಿತ ಸಂಪರ್ಕವನ್ನು ಪಡೆಯಿರಿ"]
    },
    officialLink: "https://pmuy.gov.in/"
  }
];
