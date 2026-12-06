import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import "./FAQSection.css";

const faqItems = [
  {
    question: "Which safari experiences can I book?",
    answer: "Choose from Sunrise, Sunset, Full Day, Birds & Temple, or Village Culture safaris in Jawai.",
  },
  {
    question: "What are the safari timings and durations?",
    answer: "Sunrise and sunset safaris usually last 3–4 hours. The Sunrise Safari runs early in the morning, the Sunset Safari is in the late afternoon, and the Full Day Safari follows a custom schedule.",
  },
  {
    question: "How do I send a booking request?",
    answer: "Use the booking form on this page. Add your contact details, choose a safari and preferred date, then submit your request.",
  },
  {
    question: "Where does the safari take place?",
    answer: "The safari experience takes place around Jawai in Rajasthan, India.",
  },
  {
    question: "Are leopard sightings guaranteed?",
    answer: "No. Leopards and other wildlife roam freely, so sightings depend on natural conditions and cannot be guaranteed.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="faq-eyebrow">GOOD TO KNOW</span>
          <h2 id="faq-title">Questions, <span>answered.</span></h2>
          <p>Quick details to help you plan your Jawai safari.</p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index + 1}`;

            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                <button
                  className="faq-question-button"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="faq-question-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-toggle-icon" aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className="faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
