export type LanguageCode = "en" | "hi" | "ta" | "bn";

export interface TranslationBundle {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  nav: {
    explore: string;
    opportunities: string;
    events: string;
    stageStudio: string;
    passport: string;
    community: string;
    partners: string;
    assistant: string;
    signIn: string;
    dashboard: string;
  };
  hero: {
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
  };
  sections: {
    verifiedFootprint: string;
    signatureTitle: string;
    liveOpportunities: string;
    stakeholders: string;
    upcomingEvents: string;
    announcements: string;
  };
  accessibility: {
    lowBandwidth: string;
    reducedMotion: string;
    language: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    code: "en",
    label: "English",
    nativeLabel: "EN",
    nav: {
      explore: "Programs",
      opportunities: "Opportunities",
      events: "Events",
      stageStudio: "Stage Studio",
      passport: "Growth Passport",
      community: "Community",
      partners: "Partners",
      assistant: "InteractUp AI",
      signIn: "Sign In",
      dashboard: "Dashboard",
    },
    hero: {
      badge: "14+ Verified Initiatives · 45+ Campus Chapters · 100% Student-First",
      headlinePrefix: "Where Nervous Talkers Become",
      headlineAccent: "National Leaders.",
      subtext:
        "Conquer stage fear in 4-peer Fluency Chapters, verify your speaking growth in a live Stage Studio, discover curated competitions & fellowships, and build lifelong bonds across India.",
      primaryCta: "Explore Opportunities",
      secondaryCta: "Launch 30s Stage Studio",
    },
    sections: {
      verifiedFootprint: "Verified Footprint from InteractUp Official Records",
      signatureTitle: "The Voice-to-Passport Readiness Loop",
      liveOpportunities: "Live Opportunities & Native Applications",
      stakeholders: "Designed for Every Ecosystem Stakeholder",
      upcomingEvents: "Upcoming Events",
      announcements: "Verified Announcements & Milestones",
    },
    accessibility: {
      lowBandwidth: "Lite Mode",
      reducedMotion: "Reduced Motion",
      language: "Language",
    },
  },
  hi: {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिंदी",
    nav: {
      explore: "कार्यक्रम",
      opportunities: "अवसर खोजें",
      events: "कार्यक्रम व प्रतियोगिता",
      stageStudio: "स्टेज स्टूडियो",
      passport: "ग्रोथ पासपोर्ट",
      community: "कम्युनिटी",
      partners: "पार्टनर पोर्टल",
      assistant: "इंटरैक्टअप AI",
      signIn: "लॉग इन",
      dashboard: "डैशबोर्ड",
    },
    hero: {
      badge: "14+ सक्रिय पहल · 45+ कॉलेज चैप्टर · 100% निःशुल्क छात्र समुदाय",
      headlinePrefix: "जहाँ मंच का डर रखने वाले युवा बनते हैं",
      headlineAccent: "राष्ट्रीय नेतृत्वकर्ता।",
      subtext:
        "4-सदस्यीय फ़्लुएंसी बैच में मंच का डर दूर करें, 30-सेकंड स्टेज स्टूडियो में अपनी वाक-क्षमता परखें, प्रतियोगिताएं व फ़ेलोशिप खोजें और देशभर के साथियों से जुड़ें।",
      primaryCta: "अवसर खोजें",
      secondaryCta: "30s स्टेज स्टूडियो शुरू करें",
    },
    sections: {
      verifiedFootprint: "इंटरैक्टअप आधिकारिक रिकॉर्ड से सत्यापित प्रभाव",
      signatureTitle: "वॉइस-टू-पासपोर्ट रेडीनेस लूप (विशेष नवाचार)",
      liveOpportunities: "लाइव अवसर और सीधा आवेदन पोर्टल",
      stakeholders: "हर युवा, संस्था और पार्टनर के लिए डिज़ाइन किया गया",
      upcomingEvents: "आगामी कार्यक्रम और प्रतियोगिताएं",
      announcements: "सत्यापित घोषणाएँ और उपलब्धियाँ",
    },
    accessibility: {
      lowBandwidth: "लाइट मोड",
      reducedMotion: "कम एनीमेशन",
      language: "भाषा",
    },
  },
  ta: {
    code: "ta",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    nav: {
      explore: "திட்டங்கள்",
      opportunities: "வாய்ப்புகள்",
      events: "நிகழ்வுகள்",
      stageStudio: "மேடை ஸ்டுடியோ",
      passport: "வளர்ச்சி பாஸ்போர்ட்",
      community: "சமூகம்",
      partners: "கூட்டாளர்கள்",
      assistant: "InteractUp AI",
      signIn: "உள்நுழைக",
      dashboard: "டாஷ்போர்டு",
    },
    hero: {
      badge: "14+ செயல் திட்டங்கள் · 45+ கல்லூரி கிளைகள் · மாணவர்களுக்கு இலவசம்",
      headlinePrefix: "மேடை அச்சம் நீங்கி உருவாகும்",
      headlineAccent: "தேசியத் தலைவர்கள்.",
      subtext:
        "4 பேர் கொண்ட பேச்சுப் பயிற்சி, 30-வினாடி மேடை ஆயத்த ஸ்டுடியோ, போட்டிகள் மற்றும் நட்பு வட்டங்கள் மூலம் உங்கள் திறமையை வளர்த்துக் கொள்ளுங்கள்.",
      primaryCta: "வாய்ப்புகளைப் பார்க்க",
      secondaryCta: "30s ஸ்டுடியோ தொடங்க",
    },
    sections: {
      verifiedFootprint: "InteractUp அதிகாரப்பூர்வ பதிவுகளிலிருந்து சரிபார்க்கப்பட்ட தாக்கம்",
      signatureTitle: "குரல்-முதல்-பாஸ்போர்ட் ஆயத்த சுழற்சி",
      liveOpportunities: "நேரடி வாய்ப்புகள் மற்றும் விண்ணப்பங்கள்",
      stakeholders: "ஒவ்வொரு மாணவர் மற்றும் நிறுவனத்திற்கும் வடிவமைக்கப்பட்டது",
      upcomingEvents: "வரவிருக்கும் நிகழ்வுகள்",
      announcements: "அதிகாரப்பூர்வ அறிவிப்புகள்",
    },
    accessibility: {
      lowBandwidth: "லைட் பயன்முறை",
      reducedMotion: "குறைந்த அசைவு",
      language: "மொழி",
    },
  },
  bn: {
    code: "bn",
    label: "Bengali",
    nativeLabel: "বাংলা",
    nav: {
      explore: "প্রোগ্রাম",
      opportunities: "সুযোগ খুঁজুন",
      events: "ইভেন্ট",
      stageStudio: "স্টেজ স্টুডিও",
      passport: "গ্রোথ পাসপোর্ট",
      community: "কমিউনিটি",
      partners: "পার্টনার পোর্টাল",
      assistant: "InteractUp AI",
      signIn: "সাইন ইন",
      dashboard: "ড্যাশবোর্ড",
    },
    hero: {
      badge: "১৪+ উদ্যোগ · ৪৫+ ক্যাম্পাস চ্যাপ্টার · ১০০% ছাত্র-বান্ধব কমিউনিটি",
      headlinePrefix: "মঞ্চভীতি জয় করে গড়ে উঠুক",
      headlineAccent: "আগামীর জাতীয় নেতৃত্ব।",
      subtext:
        "৪ জনের ফ্লুয়েন্সি ব্যাচে কথা বলার জড়তা কাটান, ৩০-সেকেন্ড স্টেজ স্টুডিওতে প্রস্তুতি যাচাই করুন এবং সারা ভারতের প্রতিযোগিতা ও ফেলোশিপে যুক্ত হোন।",
      primaryCta: "সুযোগ দেখুন",
      secondaryCta: "৩০সে স্টেজ স্টুডিও",
    },
    sections: {
      verifiedFootprint: "InteractUp-এর যাচাইকৃত জাতীয় প্রভাব",
      signatureTitle: "ভয়েস-টু-পাসপোর্ট রেডিনেস লুপ",
      liveOpportunities: "লাইভ সুযোগ ও সরাসরি আবেদন",
      stakeholders: "শিক্ষার্থী, পেশাজীবী ও প্রতিষ্ঠানের জন্য তৈরি",
      upcomingEvents: "আসন্ন ইভেন্ট ও প্রতিযোগিতা",
      announcements: "যাচাইকৃত ঘোষণা ও মাইলফলক",
    },
    accessibility: {
      lowBandwidth: "লাইট মোড",
      reducedMotion: "কম অ্যানিমেশন",
      language: "ভাষা",
    },
  },
};
