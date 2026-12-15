"use client";

import { useState } from "react";
import { ShieldCheck, X } from "lucide-react";

const topics = [
  ["1. Voluntary participation", "Joining the organization is completely your choice. Registering means you are willing to be considered for contact; it does not mean you must donate blood.", "स्वैच्छिक सहभागिता — संगठन से जुड़ना पूरी तरह आपकी अपनी इच्छा है। पंजीकरण का अर्थ है कि आप संपर्क के लिए उपलब्ध हो सकते हैं; इसका अर्थ यह नहीं कि आपको रक्तदान करना ही होगा।"],
  ["2. Emergency contact", "If a nearby patient needs blood and the information available suggests a possible blood-group match, an organization administrator may contact you.", "आपातकालीन संपर्क — यदि पास में किसी मरीज को रक्त की आवश्यकता हो और उपलब्ध जानकारी संभावित रक्त-समूह मिलान बताती हो, तो संगठन का प्रशासक आपसे संपर्क कर सकता है।"],
  ["3. Your decision is final", "After receiving a request, whether or not to donate blood is entirely your decision.", "आपका निर्णय अंतिम है — अनुरोध मिलने के बाद रक्तदान करना या न करना पूरी तरह आपका निर्णय होगा।"],
  ["4. No pressure or penalty", "You will not face pressure, a fine, penalty, or adverse action for declining, being unavailable, not answering a call, or declining a request.", "कोई दबाव या दंड नहीं — अनुरोध अस्वीकार करने, उपलब्ध न होने, फोन न उठाने या अनुरोध से मना करने पर कोई दबाव, जुर्माना, दंड या प्रतिकूल कार्रवाई नहीं होगी।"],
  ["5. Medical eligibility and safety", "Registration does not confirm medical eligibility. Final eligibility and the donation decision are determined by a licensed blood center or authorized medical professional at donation time.", "चिकित्सा पात्रता और सुरक्षा — पंजीकरण चिकित्सा पात्रता की पुष्टि नहीं करता। अंतिम पात्रता और रक्तदान का निर्णय वैध रक्त केंद्र या अधिकृत चिकित्सा पेशेवर द्वारा समय पर किया जाएगा।"],
  ["6. Contact details and privacy", "Your information is used only to operate the donor network and contact you about relevant blood requests. Private details will not be publicly displayed or used for unrelated purposes.", "संपर्क विवरण और गोपनीयता — आपकी जानकारी का उपयोग केवल डोनर नेटवर्क संचालित करने और प्रासंगिक रक्त अनुरोधों के लिए किया जाएगा। निजी जानकारी सार्वजनिक नहीं दिखाई जाएगी और अनावश्यक कार्यों में उपयोग नहीं होगी।"],
  ["7. Right to withdraw consent", "You may contact the organization/web administrator at any time to request removal from the donor list or to stop future contact.", "सहमति वापस लेने का अधिकार — आप किसी भी समय डोनर सूची से हटाने या भविष्य के संपर्क बंद करने का अनुरोध कर सकते हैं।"],
];

export default function DonorContractModal({ open, onClose, onAccept }: { open: boolean; onClose: () => void; onAccept: () => void }) {
  const [accepted, setAccepted] = useState(false);
  if (!open) return null;

  return (
    <div className="contract-backdrop" role="dialog" aria-modal="true" aria-labelledby="contract-title">
      <article className="contract-modal">
        <button className="contract-close" type="button" onClick={onClose} aria-label="Close voluntary donor declaration"><X size={19}/></button>
        <div className="contract-heading"><ShieldCheck size={24}/><div><span className="kicker">Required declaration</span><h2 id="contract-title">Voluntary Blood Donor Agreement</h2></div></div>
        <div className="contract-scroll">
          {topics.map(([title, english, hindi]) => (
            <section className="contract-topic" key={title}><h3>{title}</h3><p>{english}</p><p className="contract-hindi"><strong>हिंदी:</strong> {hindi}</p></section>
          ))}
          <section className="contract-declaration"><h3>Declaration / घोषणा</h3><p>This declaration explains the terms for joining a voluntary donor network and being contacted about emergency requests. It does not create an obligation to donate, guarantee blood availability, serve as medical consent, or replace approval from a licensed blood center or hospital.</p><p className="contract-hindi">यह घोषणा स्वैच्छिक डोनर नेटवर्क से जुड़ने और आपातकालीन अनुरोधों के लिए संपर्क की शर्तें बताती है। यह रक्तदान की बाध्यता नहीं बनाती, रक्त की उपलब्धता की गारंटी नहीं देती, चिकित्सा सहमति नहीं है और वैध रक्त केंद्र या अस्पताल की अनुमति का विकल्प नहीं है।</p></section>
        </div>
        <label className="contract-consent"><input type="checkbox" checked={accepted} onChange={(event)=>setAccepted(event.target.checked)} /><span>I have read and voluntarily agree to this declaration.<br/><strong>मैंने यह घोषणा पढ़ी है और स्वैच्छिक रूप से सहमत हूं।</strong></span></label>
        <button className="button button-primary contract-accept" type="button" disabled={!accepted} onClick={onAccept}>Accept & Continue</button>
      </article>
    </div>
  );
}
