"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HeartPulse, Pause, Play, Users, Hospital, Baby, Activity, Droplets, Stethoscope, HandHeart } from "lucide-react";

const scenes = [
  { kicker: "Why donate blood? / रक्तदान क्यों?", title: "One donation can help save lives", titleHindi: "एक रक्तदान कई जिंदगियां बचा सकता है", text: "Every safe donation can support a patient who needs blood components for treatment.", textHindi: "प्रत्येक सुरक्षित रक्तदान ऐसे मरीज की मदद कर सकता है जिसे उपचार के लिए रक्त घटकों की आवश्यकता है।", icon: HeartPulse, visual: "community" },
  { kicker: "Emergency care / आपातकाल", title: "Every minute matters", titleHindi: "हर मिनट महत्वपूर्ण है", text: "Accidents, childbirth emergencies, surgeries, and severe bleeding require timely blood access.", textHindi: "दुर्घटना, प्रसव आपात स्थिति, सर्जरी और गंभीर रक्तस्राव में समय पर रक्त की आवश्यकता होती है।", icon: Activity, visual: "emergency" },
  { kicker: "Patients / मरीज", title: "Patients need more than hope", titleHindi: "मरीजों को आशा से अधिक की जरूरत है", text: "Cancer care, thalassemia, anemia, kidney care, and trauma treatment may need repeated transfusions.", textHindi: "कैंसर, थैलेसीमिया, एनीमिया, किडनी देखभाल और चोट के उपचार में बार-बार रक्ताधान की आवश्यकता हो सकती है।", icon: Stethoscope, visual: "patient" },
  { kicker: "Your body / आपका शरीर", title: "A healthy donor gives safely", titleHindi: "स्वस्थ डोनर सुरक्षित रूप से रक्तदान करता है", text: "Hydration, nutritious meals, rest, and a licensed blood center screening help protect both donor and recipient.", textHindi: "पानी, पौष्टिक भोजन, आराम और लाइसेंस प्राप्त रक्त केंद्र की जांच डोनर और मरीज दोनों की सुरक्षा में मदद करती है।", icon: Droplets, visual: "donor" },
  { kicker: "Medical screening / जांच", title: "Eligibility is checked every time", titleHindi: "पात्रता की हर बार जांच होती है", text: "Registration does not confirm medical eligibility. A doctor or qualified blood-center team makes the final decision.", textHindi: "पंजीकरण चिकित्सा पात्रता की पुष्टि नहीं करता। अंतिम निर्णय डॉक्टर या योग्य रक्त-केंद्र टीम लेती है।", icon: Hospital, visual: "doctor" },
  { kicker: "Families / परिवार", title: "One call can bring a community together", titleHindi: "एक कॉल समुदाय को जोड़ सकती है", text: "Relatives, neighbors, volunteers, and donors can help families navigate an emergency responsibly.", textHindi: "रिश्तेदार, पड़ोसी, स्वयंसेवक और डोनर परिवारों को जिम्मेदारी से आपात स्थिति में मदद कर सकते हैं।", icon: Users, visual: "community" },
  { kicker: "Pregnancy & newborn care", title: "Blood can protect mothers and children", titleHindi: "रक्त मां और बच्चे दोनों की रक्षा कर सकता है", text: "Complications during childbirth can cause dangerous blood loss, making ready-compatible blood essential.", textHindi: "प्रसव के दौरान जटिलताओं से गंभीर रक्तस्राव हो सकता है, इसलिए समय पर उपयुक्त रक्त आवश्यक है।", icon: Baby, visual: "mother" },
  { kicker: "Voluntary action / स्वैच्छिक पहल", title: "Join freely, decide freely", titleHindi: "स्वेच्छा से जुड़ें, स्वेच्छा से निर्णय लें", text: "Joining is voluntary. You may decline or stop participating at any time without pressure or penalty.", textHindi: "जुड़ना स्वैच्छिक है। आप किसी भी समय बिना दबाव या दंड के अनुरोध अस्वीकार या सेवा बंद कर सकते हैं।", icon: HandHeart, visual: "community" },
];

export default function AwarenessFilm() {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [language, setLanguage] = useState<"bilingual" | "english" | "hindi">("bilingual");

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setScene((current) => (current + 1) % scenes.length), 5200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = scenes[scene];
  const Icon = current.icon;

  return (
    <section className="awareness-shell">
      <div className="section-heading"><div><span className="kicker">Community awareness film</span><h2>Why blood donation matters</h2></div></div>
      <div className="awareness-layout">
        <div className="awareness-player" role="region" aria-label="Blood donation awareness animation">
          <div className="film-grain" />
          <div className="film-progress"><span style={{ width: `${((scene + 1) / scenes.length) * 100}%` }} /></div>
          <div className={`film-3d-stage visual-${current.visual}`} key={scene}>
            <div className="clinic-depth"><div className="hospital-window" /><div className="wall-line" /></div>
            <div className="film-people">
              <div className="character doctor"><div className="head"><span /></div><div className="body"><Stethoscope size={18}/></div></div>
              <div className="character patient"><div className="head" /><div className="body" /></div>
              <div className="character volunteer"><div className="head" /><div className="body"><HeartPulse size={16}/></div></div>
            </div>
            <div className="blood-bag"><span>रक्त</span><Droplets size={18}/></div>
          </div>
          <div className="film-scene" key={`copy-${scene}`}>
            <div className="film-icon"><Icon size={34} /></div>
            <span>{current.kicker}</span>
            {language !== "hindi" && <h3>{current.title}</h3>}
            {language !== "hindi" && <p>{current.text}</p>}
            {language !== "english" && <h3 className="hindi-film-title">{current.titleHindi}</h3>}
            {language !== "english" && <p className="hindi-film-copy">{current.textHindi}</p>}
          </div>
          <div className="film-language" aria-label="Subtitle language"><button type="button" className={language === "english" ? "active" : ""} onClick={()=>setLanguage("english")}>EN</button><button type="button" className={language === "hindi" ? "active" : ""} onClick={()=>setLanguage("hindi")}>हि</button><button type="button" className={language === "bilingual" ? "active" : ""} onClick={()=>setLanguage("bilingual")}>Both</button></div>
          <button className="film-control" type="button" onClick={()=>setPlaying(!playing)} aria-label={playing ? "Pause awareness film" : "Play awareness film"}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button>
          <div className="film-dots">{scenes.map((item, index)=><button type="button" key={item.title} className={index === scene ? "active" : ""} onClick={()=>setScene(index)} aria-label={`Show scene ${index + 1}`} />)}</div>
        </div>
        <div className="join-panel">
          <span className="kicker">Show your interest</span>
          <h3>Join the Uttarakhand voluntary donor network</h3>
          <p>Register to be considered for relevant nearby requests. You remain free to accept or decline every request.</p>
          <ul><li>Voluntary participation</li><li>Private contact details</li><li>No pressure or penalty</li><li>Hospital/blood-center eligibility check</li></ul>
          <Link className="button button-primary" href="/register">Join the Organization</Link>
        </div>
      </div>
    </section>
  );
}
