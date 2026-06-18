import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Do we need prior coding or robotics experience?',
      answer: 'No prior experience is necessary! Our curriculum starts from block-based visuals and is designed for absolute beginners. We build up logic concepts step-by-step.'
    },
    {
      question: 'What hardware/software is required to attend?',
      answer: 'All your child needs is a computer (Windows/Mac/Chromebook) with a webcam, stable internet access, and the Google Chrome browser. We provide free web-based software simulators for coding and robotics.'
    },
    {
      question: 'How are online live classes scheduled?',
      answer: 'Classes are conducted twice a week for 90 minutes. We have weekend and weekday evening slots. Once registered, our coordinators will reach out to schedule a batch timing that fits your child\'s schedule.'
    },
    {
      question: 'Will there be a certificate provided?',
      answer: 'Yes! Upon completing all sessions and showcasing their capstone project, students are awarded an official certificate of completion signed by our AI curriculum designers.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-20 px-4 bg-slate-50">
      <div className="glow-orb-pink top-10 right-10"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-pink to-brand-orange bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Got questions about the workshop? We have answers.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-slate-300"
              >
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-green flex-shrink-0" />
                    <span className="font-bold text-slate-800 text-base md:text-lg">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-brand-pink' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 border-t border-slate-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <p className="p-6 text-slate-600 leading-relaxed text-sm md:text-base bg-slate-50/50">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
