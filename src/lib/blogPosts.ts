export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  description: string;
  titleHindi?: string;
  descriptionHindi?: string;
  tips: string[];
  tipsHindi?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-anemia",
    title: "Understanding Anemia",
    category: "Blood Disorders",
    description: "Learn how low hemoglobin affects the body and when to seek medical advice.",
    titleHindi: "एनीमिया को समझें",
    descriptionHindi: "जानें कि कम हीमोग्लोबिन शरीर को कैसे प्रभावित करता है और कब चिकित्सक से सलाह लें।",
    tips: ["Eat iron-rich foods such as leafy greens, lentils, beans, and lean meat.", "Pair iron-rich foods with vitamin C to improve absorption.", "Do not start iron supplements without a blood test and medical guidance."],
    tipsHindi: ["पालक, पत्तेदार सब्जियां, दालें, बीन्स और दुबला मांस जैसे आयरन युक्त भोजन लें।", "आयरन के अवशोषण के लिए भोजन के साथ विटामिन सी लें।", "ब्लड टेस्ट और चिकित्सकीय सलाह के बिना आयरन सप्लीमेंट शुरू न करें।"],
  },
  {
    slug: "importance-of-blood-donation",
    title: "Importance of Blood Donation",
    category: "Awareness",
    description: "Why regular, voluntary donation matters for hospitals and emergency care.",
    titleHindi: "रक्तदान का महत्व",
    descriptionHindi: "अस्पतालों और आपातकालीन चिकित्सा के लिए नियमित स्वैच्छिक रक्तदान क्यों आवश्यक है।",
    tips: ["Eat a healthy meal and drink plenty of water before donating.", "Carry valid identification and disclose medications or health conditions.", "Rest after donation and avoid heavy exercise for the rest of the day."],
    tipsHindi: ["रक्तदान से पहले पौष्टिक भोजन करें और पर्याप्त पानी पिएं।", "मान्य पहचान पत्र रखें और दवाओं या स्वास्थ्य स्थितियों के बारे में बताएं।", "दान के बाद आराम करें और उस दिन भारी व्यायाम से बचें।"],
  },
  {
    slug: "understanding-blood-groups",
    title: "Understanding Blood Groups",
    category: "Education",
    description: "Blood compatibility, transfusion basics, and important donor knowledge.",
    titleHindi: "रक्त समूह को समझें",
    descriptionHindi: "रक्त की अनुकूलता, रक्ताधान की बुनियादी बातें और महत्वपूर्ण डोनर जानकारी।",
    tips: ["Check the exact blood group and Rh status from a verified report.", "Emergency transfusions follow clinical compatibility protocols.", "Carrying a donor card is useful, but it does not replace hospital testing."],
    tipsHindi: ["सत्यापित रिपोर्ट से अपना रक्त समूह और आरएच प्रकार जांचें।", "आपातकालीन रक्ताधान में चिकित्सकीय अनुकूलता के नियम अपनाए जाते हैं।", "डोनर कार्ड उपयोगी है, लेकिन अस्पताल की जांच का विकल्प नहीं है।"],
  },
  {
    slug: "healthy-hemoglobin",
    title: "How to Maintain Healthy Hemoglobin",
    category: "Health and Nutrition",
    description: "Simple habits that support normal blood health and overall wellbeing.",
    titleHindi: "स्वस्थ हीमोग्लोबिन बनाए रखें",
    descriptionHindi: "सामान्य रक्त स्वास्थ्य और समग्र स्वास्थ्य के लिए सरल आदतें।",
    tips: ["Include iron, folate, and vitamin B12 sources in a balanced diet.", "Limit excessive tea or coffee around iron-rich meals.", "Persistent fatigue warrants a consultation and blood test."],
    tipsHindi: ["संतुलित आहार में आयरन, फोलिक एसिड और विटामिन बी12 शामिल करें।", "आयरन युक्त भोजन के आसपास अधिक चाय या कॉफी सीमित रखें।", "लगातार थकान होने पर रक्त जांच और चिकित्सक से सलाह लें।"],
  },
  {
    slug: "thalassemia-awareness",
    title: "Understanding Thalassemia",
    category: "Blood Disorders",
    description: "Understand inheritance, symptoms, diagnosis, and the need for specialist care.",
    titleHindi: "थैलेसीमिया को समझें",
    descriptionHindi: "वंशानुक्रम, लक्षण, जांच और विशेषज्ञ देखभाल की आवश्यकता को जानें।",
    tips: ["Seek genetic counseling before pregnancy if thalassemia is suspected in the family.", "Follow specialist advice for blood transfusion schedules.", "Never delay routine monitoring or iron studies for a diagnosed condition."],
    tipsHindi: ["परिवार में थैलेसीमिया संदिग्ध होने पर गर्भावस्था से पहले आनुवंशिक सलाह लें।", "रक्ताधान की समय-सारणी के लिए विशेषज्ञ की सलाह का पालन करें।", "नियमित जांच या आयरन अध्ययन में देरी न करें।"],
  },
  {
    slug: "donation-myths",
    title: "Blood Donation Myths and Facts",
    category: "Awareness",
    description: "Separate common misconceptions from safe, medically guided donation practice.",
    titleHindi: "रक्तदान के मिथक और तथ्य",
    descriptionHindi: "सामान्य गलतफहमियों को सुरक्षित और चिकित्सकीय रूप से निर्देशित रक्तदान से अलग समझें।",
    tips: ["Donation eligibility depends on health, weight, age, and screening by staff.", "Your body replaces donated plasma quickly and red cells over several weeks.", "Use authorized donation centers and follow their screening instructions."],
    tipsHindi: ["दान की पात्रता स्वास्थ्य, वजन, उम्र और स्टाफ की स्क्रीनिंग पर निर्भर करती है।", "शरीर प्लाज्मा जल्दी और लाल रक्त कोशिकाएं कई सप्ताह में पुनर्निर्मित करता है।", "केवल अधिकृत रक्तदान केंद्र का उपयोग करें और स्क्रीनिंग निर्देश मानें।"],
  },
];
