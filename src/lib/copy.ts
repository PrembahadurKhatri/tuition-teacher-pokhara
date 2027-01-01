/**
 * All public-page wording in English and Nepali. Edit text here; the pages
 * only pick the right language. Pure data, so client components can import it.
 */
import { toNepaliDigits, type Lang } from "./lang";

const days = (n: number, lang: Lang) => (lang === "ne" ? toNepaliDigits(String(n)) : String(n));

export function shellCopy(lang: Lang) {
  return lang === "ne"
    ? {
        nav: [
          { href: "/#tutors", label: "शिक्षकका लागि" },
          { href: "/#steps", label: "प्रक्रिया" },
        ],
        call: "फोन",
        tagline: "पोखराभरि नर्सरीदेखि स्नातकसम्म, घरमै वा अनलाइन भरपर्दो ट्युसन शिक्षक।",
        links: [
          { href: "/#parents", label: "शिक्षक खोज्नुहोस्" },
          { href: "/apply", label: "शिक्षकको रूपमा दर्ता" },
          { href: "/#steps", label: "प्रक्रिया" },
          { href: "/#faq", label: "प्रश्नहरू" },
          { href: "/#contact", label: "हामीलाई भेट्नुहोस्" },
        ],
        servicePre: "",
        servicePost: " को सेवा",
        designedBy: "डिजाइन:",
        designer: "प्रेम खत्री",
      }
    : {
        nav: [
          { href: "/#tutors", label: "For tutors" },
          { href: "/#steps", label: "How it works" },
        ],
        call: "Call",
        tagline: "Trusted tutors across Pokhara, from Nursery to Bachelor, at home or online.",
        links: [
          { href: "/#parents", label: "Find a tutor" },
          { href: "/apply", label: "Register as a tutor" },
          { href: "/#steps", label: "How it works" },
          { href: "/#faq", label: "Questions" },
          { href: "/#contact", label: "Find us" },
        ],
        servicePre: "A service of ",
        servicePost: "",
        designedBy: "Designed by",
        designer: "Prem Khatri",
      };
}

export function homeCopy(lang: Lang, name: string, demo: number) {
  const d = days(demo, lang);
  if (lang === "ne")
    return {
      hero: {
        title: "पोखरामै राम्रा ट्युसन शिक्षक",
        lead: `${name} ले पोखराभरिका नर्सरीदेखि स्नातकसम्मका विद्यार्थीलाई घरमै वा अनलाइन कक्षामार्फत भरपर्दो शिक्षक उपलब्ध गराउँछ, र शिक्षकलाई आफ्नै नजिक ट्युसन खोज्न सघाउँछ।`,
        find: "शिक्षक खोज्नुहोस्",
        register: "शिक्षकको रूपमा दर्ता गर्नुहोस्",
        chips: ["नर्सरीदेखि स्नातकसम्म", "घरमै ट्युसन", "अनलाइन कक्षा", `${d} दिन निःशुल्क डेमो`],
        waText: "नमस्ते, मलाई पोखरामा ट्युसन शिक्षक चाहिएको छ।",
      },
      parents: {
        title: "शिक्षक तपाईंको घरमै, वा अनलाइन",
        text: "कक्षा र विषय बताउनुहोस्। हामी तपाईंको नजिकै बस्ने शिक्षक मिलाइदिन्छौं, ताकि कक्षा समयमै सुरु होस्। घरबाटै स्क्रिनमा पढ्न चाहनुहुन्छ? अनलाइन कक्षा पनि मिलाइदिन्छौं।",
        caption: "घरमै व्यक्तिगत कक्षा",
        cardTitle: "हामीले पढाउने विषय र तह",
        mapLabel: "हामी सेवा दिने पोखराका ठाउँहरू",
      },
      why: {
        kicker: "किन हामी?",
        title: `अभिभावकले ${name} नै किन रोज्छन्`,
        lead: "घरमै एक-एक गरेर ध्यान, स्थानीय पाठ्यक्रम राम्ररी बुझेका शिक्षकबाट। तपाईंको छोराछोरीले पाउने कुरा यी हुन्:",
        items: [
          { title: "अनुभवी र योग्य शिक्षक", text: "विद्यालय र कलेजका शिक्षक, स्नातक र विषय विशेषज्ञ। पठाउनुअघि हरेक शिक्षकको CV र योग्यता जाँच्छौं।" },
          { title: "तपाईंको बच्चालाई मिल्ने शिक्षक", text: "कक्षा, विषय, बोर्ड र बच्चाको सिकाइ गति हेरेर मिलाउँछौं। महिला शिक्षक जस्ता रोजाइ पनि मान्छौं।" },
          { title: "घर नजिकैका शिक्षक", text: "नजिकै बस्ने शिक्षक समयमै आइपुग्छन्, र वर्षामा पनि कक्षा छुट्दैन।" },
          { title: `पहिलो ${d} दिन निःशुल्क`, text: "डेमो कक्षामा शिक्षक भेट्नुहोस्। मन परेपछि मात्र शुल्क तिर्नुहोस्।" },
          { title: "परीक्षा केन्द्रित पढाइ", text: "विद्यालयका त्रैमासिक परीक्षा, SEE, +2 बोर्ड परीक्षा र स्नातकका सेमेस्टरको तयारी।" },
          { title: "गृहकार्य र प्रगति", text: "दैनिक गृहकार्यमा सहयोग, कमजोर पाठको दोहोर्याइ, र बच्चाको प्रगतिबारे अभिभावकलाई जानकारी।" },
          { title: "शिक्षक फेर्न सकिन्छ", text: "शिक्षक मिलेन भने हामीलाई भन्नुहोस्, हामी अर्को शिक्षक मिलाइदिन्छौं।" },
          { title: "घरमै वा अनलाइन, तपाईंको समयमा", text: "बिहान, दिउँसो वा बेलुका घरमै कक्षा, वा जहाँबाट पनि लाइभ अनलाइन कक्षा।" },
        ],
        cta: "शिक्षक खोज्नुहोस्",
      },
      areas: {
        kicker: "हामी कहाँ पढाउँछौं",
        title: "पोखराभरि शिक्षक",
        lead: "हेम्जादेखि बेगनाससम्म, सराङकोटदेखि चौथेसम्म, पोखरा महानगरपालिकाको जुनसुकै ठाउँमा तपाईंको घर नजिकै शिक्षक मिलाइदिन्छौं।",
        swipe: "← नक्सा सार्नुहोस् →",
        finder: {
          placeholder: "आफ्नो ठाउँ लेख्नुहोस्, जस्तै बगर",
          all: "सबै",
          zones: { north: "उत्तर", centre: "सहर केन्द्र", lake: "लेकसाइड र दक्षिण", east: "पूर्व र लेखनाथ" },
          yes: "{area} मा शिक्षक पाइन्छ!",
          yesText: "हामी तपाईंको घर नजिकै बस्ने शिक्षक खोजिदिन्छौं। पहिलो डेमो कक्षा निःशुल्क।",
          book: "{area} मा शिक्षक खोज्नुहोस्",
          none: "सूचीमा छैन? चिन्ता नगर्नुहोस्।",
          noneText: "पोखराका सबै वडामा सेवा छ, र जहाँ भए पनि अनलाइन कक्षा पाइन्छ।",
          ask: "हामीलाई सोध्नुहोस्",
          wa: "नमस्ते, मलाई {area}, पोखरामा ट्युसन शिक्षक चाहिएको छ।",
          waAny: "नमस्ते, मलाई पोखरामा ट्युसन शिक्षक चाहिएको छ।",
          count: "{n} ठाउँ",
        },
        note: "तपाईंको ठाउँ सूचीमा छैन? पोखराका सबै वडामा सेवा छ, सोध्नुहोस्। पोखराबाहिर हुनुहुन्छ भने अनलाइन कक्षा छ।",
      },
      subjects: [
        { title: "नर्सरीदेखि स्नातकसम्म", text: "पहिलो अक्षरदेखि विश्वविद्यालयसम्म, हरेक कक्षा।" },
        { title: "गणित र ऐच्छिक गणित", text: "गन्तीदेखि SEE, +2 र स्नातकसम्म।" },
        { title: "विज्ञान", text: "भौतिक, रसायन र जीवविज्ञान।" },
        { title: "अंग्रेजी र नेपाली", text: "पढाइ, व्याकरण र लेखाइ।" },
        { title: "कम्प्युटर, लेखा र अर्थशास्त्र", text: "सामाजिक र प्राथमिक तहका सबै विषय पनि।" },
        { title: "घरमै वा अनलाइन", text: "घरमै कक्षा, वा जहाँबाट पनि लाइभ अनलाइन कक्षा।", sun: true },
      ],
      tutors: {
        title: "आफ्नै नजिकका विद्यार्थीलाई पढाउनुहोस्",
        text: "तपाईं विद्यार्थी, विद्यालयका शिक्षक वा पढाउन रुचाउने स्नातक हुनुहुन्छ? विषय, अपेक्षित तलब र CV सहित एकपटक दर्ता गर्नुहोस्। तपाईंको नजिकै कसैलाई शिक्षक चाहिँदा, घरमै होस् वा अनलाइन, हामी पहिले तपाईंलाई फोन गर्छौं।",
        quote: "“एकपटक दर्ता गर्नुहोस्। नजिकै ट्युसन खुल्दा हामी फोन गर्छौं।”",
        register: "शिक्षकको रूपमा दर्ता गर्नुहोस्",
        facebook: "नयाँ ट्युसन Facebook मा",
      },
      letterSummary: "Read this in English",
      gallery: {
        title: "पोखरा यहाँ पढ्छ",
        lead: "लेकसाइडदेखि लामाचौरसम्म, हाम्रा शिक्षक उपत्यकाभरिका घरहरूमा पढाउँछन्, र तपाईं जहाँ हुनुहुन्छ त्यहीँ अनलाइन पनि।",
        captions: ["स्कुलपछि, ट्युसनअघि", "अभ्याससँगै बढ्छ आत्मविश्वास", "नर्सरीदेखि स्नातकसम्म", "गृहकार्यमा एक-एक सहयोग"],
      },
      stat: {
        num: `${d} दिन`,
        label: "डेमो कक्षा निःशुल्क। निर्णय गर्नुअघि शिक्षकलाई भेट्नुहोस्।",
        book: "डेमो कक्षा बुक गर्नुहोस्",
        call: "फोन",
      },
      steps: {
        title: "तीन चरणमा शिक्षक पाउनुहोस्",
        items: [
          { title: "फोन वा सन्देश", text: "कक्षा, विषय, ठाउँ र घरमै वा अनलाइन कक्षा चाहिएको बताउनुहोस्।" },
          { title: "शिक्षकलाई भेट्नुहोस्", text: `हामी मिल्दो शिक्षक डेमो कक्षाका लागि पठाउँछौं। पहिलो ${d} दिन निःशुल्क।` },
          { title: "ट्युसन सुरु", text: "शिक्षक मन पर्यो? समय र शुल्क तय गर्नुहोस्, अनि कक्षा नियमित चल्छ।" },
        ],
      },
      faq: {
        title: "अभिभावकले सोध्ने प्रश्न",
        items: [
          {
            q: "तपाईंका शिक्षकले कुन कक्षा र विषय पढाउँछन्?",
            a: "नर्सरीदेखि स्नातकसम्म: गणित, ऐच्छिक गणित, विज्ञान, अंग्रेजी, नेपाली, सामाजिक, कम्प्युटर, लेखा, अर्थशास्त्र, र प्राथमिक तहका सबै विषय।",
          },
          { q: "शिक्षक घरमै आउनुहुन्छ?", a: "हो। हाम्रा धेरैजसो शिक्षक पोखराभर विद्यार्थीको घरमै गएर पढाउँछन्।" },
          {
            q: "अनलाइन कक्षा पनि पाइन्छ?",
            a: "पाइन्छ। घरमै आउन नमिल्ने भए वा पोखराबाहिर बस्नुहुन्छ भने, हामी शिक्षकसँग लाइभ अनलाइन कक्षा मिलाइदिन्छौं। फोन वा ल्यापटप र इन्टरनेट भए पुग्छ।",
          },
          {
            q: "निर्णय गर्नुअघि शिक्षक जाँच्न पाइन्छ?",
            a: `पाइन्छ। हरेक ट्युसन डेमो कक्षाबाट सुरु हुन्छ, र पहिलो ${d} दिन निःशुल्क हुन्छ। शिक्षक मन परे मात्र अगाडि बढ्नुहोस्।`,
          },
          {
            q: "शिक्षकको शुल्क कति पर्छ?",
            a: "कक्षा, विषय र हप्तामा कति दिन पढ्ने भन्नेमा भर पर्छ। यी कुरा फोन वा सन्देशमा बताउनुहोस्, डेमो सुरु हुनुअघि नै सामान्य शुल्क बताइदिन्छौं।",
          },
          {
            q: "म पढाउन चाहन्छु। कसरी जोडिने?",
            a: "शिक्षक दर्ता फारममा आफ्नो विवरण, विषय र CV भर्नुहोस्। फोनबाटै करिब एक मिनेट लाग्छ। तपाईंको नजिकै ट्युसन खुल्दा हामी फोन गर्छौं।",
          },
        ],
      },
      find: {
        title: "पोखरामा हामीलाई भेट्नुहोस्",
        alt: "Pokhara, Kaski",
        facebook: `Facebook मा ${name}`,
        tiktok: "TikTok मा फलो गर्नुहोस्",
        maps: "नक्सामा हेर्नुहोस्",
      },
    };
  return {
    hero: {
      title: "Good tutors, right here in Pokhara",
      lead: `${name} brings trusted tutors to students across Pokhara, from Nursery to Bachelor, at home or in online classes, and helps teachers find tuition near where they live.`,
      find: "Find a tutor",
      register: "Register as a tutor",
      chips: ["Nursery to Bachelor", "Home tuition", "Online classes", `${d}-day free demo`],
      waText: "Namaste, I'm looking for a tutor in Pokhara.",
    },
    parents: {
      title: "A tutor at your door, or online",
      text: "Tell us the class and the subjects. We match your child with a tutor who lives nearby, so classes start on time. Prefer learning from home on a screen? We arrange online classes too.",
      caption: "One-to-one, at your home",
      cardTitle: "What and who we teach",
      mapLabel: "Areas of Pokhara we cover",
    },
    why: {
      kicker: "Why us",
      title: `Why parents choose ${name}`,
      lead: "One-to-one attention at home, from teachers who know the local syllabus. Here is what your child gets:",
      items: [
        { title: "Experienced, qualified tutors", text: "School and college teachers, graduates and subject specialists. We check every tutor's CV and qualifications before sending them to you." },
        { title: "The right tutor for your child", text: "We match by class, subject, board and your child's pace, and respect preferences such as a female tutor." },
        { title: "A tutor near your home", text: "Tutors who live close by arrive on time and rarely miss a class, even in the monsoon." },
        { title: `First ${d} days free`, text: "Meet the tutor in a demo class. You only pay once you're happy with them." },
        { title: "Exam-focused teaching", text: "Preparation for school terminal exams, SEE, +2 board exams and Bachelor semesters." },
        { title: "Homework and progress", text: "Help with daily homework, revision of weak chapters, and regular updates for parents on how your child is doing." },
        { title: "Change tutor anytime", text: "If the tutor isn't the right fit, tell us and we'll arrange another one." },
        { title: "At home or online, at your time", text: "Morning, day or evening classes at home, or live online classes from anywhere." },
      ],
      cta: "Find a tutor",
    },
    areas: {
      kicker: "Where we teach",
      title: "Tutors all over Pokhara",
      lead: "From Hemja to Begnas and Sarangkot to Chauthe, we find a tutor near your home anywhere in Pokhara Metropolitan City.",
      swipe: "← Swipe the map →",
      finder: {
        placeholder: "Type your area, e.g. Bagar",
        all: "All",
        zones: { north: "North", centre: "City centre", lake: "Lakeside & South", east: "East & Lekhnath" },
        yes: "Yes, we have tutors in {area}!",
        yesText: "We'll match you with a tutor who lives nearby. The first demo class is free.",
        book: "Find a tutor in {area}",
        none: "Not on the list? No problem.",
        noneText: "We cover every ward of Pokhara, and online classes work from anywhere.",
        ask: "Ask us on WhatsApp",
        wa: "Namaste, I need a tutor in {area}, Pokhara.",
        waAny: "Namaste, I need a tutor in Pokhara.",
        count: "{n} areas",
      },
      note: "Don't see your area? We cover every ward of Pokhara, just ask. Outside Pokhara? Online classes are available.",
    },
    subjects: [
      { title: "Nursery to Bachelor", text: "Every class, from the first alphabet to university." },
      { title: "Maths & Optional Maths", text: "From counting to SEE, +2 and Bachelor." },
      { title: "Science", text: "Physics, Chemistry and Biology." },
      { title: "English & Nepali", text: "Reading, grammar and writing." },
      { title: "Computer, Accountancy & Economics", text: "Plus Social Studies and every primary subject." },
      { title: "At home or online", text: "Classes at your home, or live online from anywhere.", sun: true },
    ],
    tutors: {
      title: "Teach students near where you live",
      text: "Are you a student, a school teacher or a graduate who loves teaching? Register once with your subjects, expected salary and CV. When a family near you needs a tutor, at home or online, we call you first.",
      quote: "“Register once. We call you when a tuition near you opens up.”",
      register: "Register as a tutor",
      facebook: "New vacancies on Facebook",
    },
    letterSummary: "Read this in English",
    gallery: {
      title: "Pokhara learns here",
      lead: "From Lakeside to Lamachaur, our tutors teach in homes all around the valley, and online wherever you are.",
      captions: ["After class, before tuition", "Confidence grows with practice", "Nursery to Bachelor", "Homework help, one to one"],
    },
    stat: {
      num: `${d} days`,
      label: "of demo classes, free. Meet the tutor before you decide.",
      book: "Book a demo class",
      call: "Call",
    },
    steps: {
      title: "Getting a tutor takes three steps",
      items: [
        { title: "Call or message", text: "Tell us the class, the subjects, your area, and whether you want home or online classes." },
        { title: "Meet the tutor", text: `We send a matching tutor for a demo class. The first ${d} days are free.` },
        { title: "Start tuition", text: "Happy with the tutor? Agree the time and fee, and classes carry on." },
      ],
    },
    faq: {
      title: "Questions parents ask",
      items: [
        {
          q: "Which classes and subjects do your tutors teach?",
          a: "From Nursery to Bachelor: Maths, Optional Maths, Science, English, Nepali, Social Studies, Computer, Accountancy, Economics and all subjects for primary students.",
        },
        { q: "Do tutors come to our home?", a: "Yes. Most of our tutors teach at the student's home anywhere in Pokhara." },
        {
          q: "Do you offer online classes?",
          a: "Yes. If home visits don't suit you, or you live outside Pokhara, we arrange live online classes with a tutor. All you need is a phone or laptop and internet.",
        },
        {
          q: "Can we try a tutor before deciding?",
          a: `Yes. Every tuition starts with a demo class, and the first ${d} days are free. You only continue if you are happy with the tutor.`,
        },
        {
          q: "How much does a tutor cost?",
          a: "It depends on the class, the subjects and how many days a week. Call or message us with those details and we'll tell you the usual fee before the demo starts.",
        },
        {
          q: "I want to teach. How do I join?",
          a: "Fill in the tutor registration form with your details, subjects and CV. It takes about a minute on your phone. We call you when a tuition near you opens up.",
        },
      ],
    },
    find: {
      title: "Find us in Pokhara",
      alt: "पोखरा, कास्की",
      facebook: `${name} on Facebook`,
      tiktok: "Follow us on TikTok",
      maps: "Open in Maps",
    },
  };
}

export function composerCopy(lang: Lang) {
  return lang === "ne"
    ? {
        title: "सन्देश लेख्नुहोस्",
        name: "तपाईंको नाम",
        subject: "विषय",
        subjectPh: "गणित, विज्ञान…",
        level: "कक्षा",
        area: "पोखरामा तपाईंको ठाउँ",
        areaPh: "लेकसाइड, चिप्लेढुंगा, बगर…",
        ask: "केबारे सोध्न चाहनुहुन्छ",
        levels: ["थाहा छैन", "नर्सरी / केजी", "कक्षा १–५", "कक्षा ६–८", "कक्षा ९–१० (SEE)", "+2 / A-Level", "स्नातक"],
        topics: ["घरमै ट्युसन", "अनलाइन कक्षा", "परीक्षा तयारी", "डेमो कक्षा"],
        whatsapp: "WhatsApp मा पठाउनुहोस्",
        email: "इमेलबाट पठाउनुहोस्",
        emailSubject: "शिक्षक चाहियो",
        message: (p: { agency: string; name: string; subject: string; level: string | null; area: string; topics: string[] }) =>
          `नमस्ते ${p.agency}, म ${p.name || "[तपाईंको नाम]"} हुँ। मलाई ${p.level ? `${p.level} का लागि ` : ""}${p.subject || "[विषय]"} को शिक्षक चाहिएको छ।` +
          (p.area ? ` हामी ${p.area} मा बस्छौं।` : "") +
          (p.topics.length ? ` यसबारे सोध्न चाहन्छु: ${p.topics.join(", ")}।` : ""),
      }
    : {
        title: "Write your message",
        name: "Your name",
        subject: "Subject",
        subjectPh: "Maths, Science…",
        level: "Class",
        area: "Your area in Pokhara",
        areaPh: "Lakeside, Chipledhunga, Bagar…",
        ask: "What you want to ask about",
        levels: ["Not sure yet", "Nursery / KG", "Grade 1–5", "Grade 6–8", "Grade 9–10 (SEE)", "+2 / A-Level", "Bachelor"],
        topics: ["Home tuition", "Online classes", "Exam preparation", "Demo class"],
        whatsapp: "Send on WhatsApp",
        email: "Send by email",
        emailSubject: "Looking for a tutor",
        message: (p: { agency: string; name: string; subject: string; level: string | null; area: string; topics: string[] }) =>
          `Namaste ${p.agency}, ${p.name ? `I'm ${p.name}.` : "I'm [your name]."} I'm looking for a ${p.subject || "[subject]"} tutor${p.level ? ` for ${p.level}` : ""}.` +
          (p.area ? ` We live in ${p.area}.` : "") +
          (p.topics.length ? ` I'd like to ask about: ${p.topics.join(", ").toLowerCase()}.` : ""),
      };
}

export function applyCopy(lang: Lang) {
  return lang === "ne"
    ? {
        heading: "शिक्षकको रूपमा दर्ता गर्नुहोस्",
        description: "Tuition Teacher Pokhara मा जोडिनुहोस्। आफ्नो विवरण र CV पठाएर हाम्रो शिक्षक नेटवर्कको हिस्सा बन्नुहोस्।",
        perks: ["फोनबाटै करिब एक मिनेट", "आफ्नै नजिक ट्युसन", "घरमै वा अनलाइन कक्षा", "तपाईंको विवरण र CV गोप्य रहन्छ"],
        sheetTitle: "तपाईंको आवेदन",
        sheetNote: "* चिन्ह भएका विवरण अनिवार्य छन्।",
        secure: "सुरक्षित",
        nextTitle: "अब के हुन्छ",
        steps: [
          { title: "एकपटक पठाउनुहोस्", text: "केही छोटो विवरण र तपाईंको CV।" },
          { title: "हामी हेर्छौं", text: "हाम्रो टोलीले तपाईंको प्रोफाइल सुरक्षित राख्छ।" },
          { title: "हामी फोन गर्छौं", text: "मिल्दो ट्युसन खुल्दा।" },
        ],
        askTitle: "पहिले केही सोध्नु छ?",
        askText: "आवेदन दिनुअघि फोन गर्नुहोस्। प्रक्रिया खुसीसाथ बुझाइदिन्छौं।",
        call: "फोन",
      }
    : {
        heading: null as string | null,
        description: null as string | null,
        perks: ["About a minute on your phone", "Tuition near where you live", "Home or online classes", "Your details and CV stay private"],
        sheetTitle: "Your application",
        sheetNote: "Fields marked * are required.",
        secure: "Secure",
        nextTitle: "What happens next",
        steps: [
          { title: "Submit once", text: "A few quick details and your CV." },
          { title: "We review", text: "Our team keeps your profile on file." },
          { title: "We call you", text: "When a matching tuition opens up." },
        ],
        askTitle: "Questions first?",
        askText: "Call us before you apply. We're happy to explain how it works.",
        call: "Call",
      };
}

export function successCopy(lang: Lang, name: string) {
  return lang === "ne"
    ? {
        title: "आवेदन पठाइयो!",
        text: `${name} मा दर्ता गर्नुभएकोमा धन्यवाद। तपाईंको विवरण र CV प्राप्त भयो। उपयुक्त ट्युसन खुल्दा हामी सम्पर्क गर्नेछौं।`,
        ref: "आवेदन सन्दर्भ नम्बर",
        copy: "सन्दर्भ नम्बर कपी गर्नुहोस्",
        keep: "यो नम्बर सुरक्षित राख्नुहोस्।",
        home: "मुख्य पृष्ठमा फर्कनुहोस्",
      }
    : {
        title: "Application submitted!",
        text: `Thank you for registering with ${name}. Your details and CV have been received. We will contact you when a suitable tuition opportunity becomes available.`,
        ref: "Application reference number",
        copy: "Copy reference number",
        keep: "Please keep this number for future reference.",
        home: "Return to main page",
      };
}

export function socialCopy(lang: Lang) {
  return lang === "ne"
    ? {
        fbTitle: "Facebook मा फलो गर्नुहोस्",
        fbText: "नयाँ ट्युसन सबैभन्दा पहिले हाम्रो पेजमा आउँछ।",
        ttTitle: "TikTok मा फलो गर्नुहोस्",
        ttText: "पोखराका शिक्षकका लागि टिप्स, अपडेट र नयाँ ट्युसन।",
      }
    : {
        fbTitle: "Follow us on Facebook",
        fbText: "New tuition vacancies are posted on our page first.",
        ttTitle: "Follow us on TikTok",
        ttText: "Tips, updates and new vacancies for tutors in Pokhara.",
      };
}

export function formCopy(lang: Lang) {
  return lang === "ne"
    ? {
        fullName: "पूरा नाम",
        fullNamePh: "आफ्नो पूरा नाम लेख्नुहोस्",
        mobile: "मोबाइल नम्बर",
        mobilePh: "मोबाइल नम्बर लेख्नुहोस्",
        mobileHint: "१० अंकको नम्बर, जस्तै 98XXXXXXXX",
        location: "हाल बस्ने ठाउँ",
        locationPh: "जस्तै: लेकसाइड, पोखरा",
        salary: "अपेक्षित तलब",
        salaryPh: "जस्तै 15000",
        salaryHint: "मासिक, रुपैयाँमा",
        subjects: "पढाउन सक्ने विषय",
        subjectsHint: "मिल्ने सबै छान्नुहोस्, वा आफैं थप्नुहोस्।",
        otherSubject: "अन्य विषय, जस्तै संगीत, चित्रकला, IELTS",
        maxSubjects: (n: number) => `बढीमा ${n} विषय`,
        add: "थप्नुहोस्",
        cv: "CV / बायोडाटा अपलोड",
        preparing: "फोटो तयार हुँदैछ…",
        cvPreview: "तपाईंको CV को फोटो",
        replace: "बदल्नुहोस्",
        remove: "फाइल हटाउनुहोस्",
        choose: "फाइल छान्न थिच्नुहोस्",
        drag: " वा यहाँ तानेर छोड्नुहोस्",
        cvNote: (max: string) => `PDF, Word वा CV को फोटो, ${max} सम्म।`,
        camera: "CV को फोटो खिच्नुहोस्",
        submitting: "पठाउँदै…",
        submit: "आवेदन पठाउनुहोस्",
        privacy:
          "तपाईंको विवरण र CV सुरक्षित रूपमा राखिन्छ र Tuition Teacher Pokhara टोलीले मात्र हेर्न सक्छ। यसलाई ट्युसनको अवसरबारे सम्पर्क गर्न मात्र प्रयोग गरिन्छ, कहिल्यै सार्वजनिक गरिँदैन।",
        network: "इन्टरनेट समस्या। जडान जाँचेर फेरि प्रयास गर्नुहोस्।",
        failed: "केही गडबड भयो। फेरि प्रयास गर्नुहोस्।",
      }
    : {
        fullName: "Full name",
        fullNamePh: "Enter your full name",
        mobile: "Mobile number",
        mobilePh: "Enter your mobile number",
        mobileHint: "10-digit number, e.g. 98XXXXXXXX",
        location: "Current location",
        locationPh: "Example: Lakeside, Pokhara",
        salary: "Expected salary",
        salaryPh: "e.g. 15000",
        salaryHint: "Per month, in rupees",
        subjects: "Subjects you can teach",
        subjectsHint: "Tap all that apply, or add your own.",
        otherSubject: "Other subject, e.g. Music, Drawing, IELTS",
        maxSubjects: (n: number) => `Maximum ${n} subjects`,
        add: "Add",
        cv: "Upload CV / Resume",
        preparing: "Preparing your photo…",
        cvPreview: "Preview of your CV photo",
        replace: "Replace",
        remove: "Remove file",
        choose: "Tap to choose a file",
        drag: " or drag it here",
        cvNote: (max: string) => `PDF, Word or a photo of your CV, up to ${max}.`,
        camera: "Take a photo of your CV",
        submitting: "Submitting…",
        submit: "Submit Application",
        privacy:
          "Your details and CV are stored securely and are only visible to the Tuition Teacher Pokhara team. We use them solely to contact you about tuition opportunities and never share them publicly.",
        network: "Network error. Please check your internet connection and try again.",
        failed: "Something went wrong. Please try again.",
      };
}

export type FormCopy = ReturnType<typeof formCopy>;
