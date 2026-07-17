import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What are your operating hours?",
    answer: "We are open from 5:00 AM to 1:00 PM in the morning, and 3:00 PM to 9:30 PM in the evening. On Sundays, we operate from 6:00 AM to 12:00 PM."
  },
  {
    question: "Do you offer Personal Training?",
    answer: "Yes, we have elite certified personal trainers who can create customized workout and nutrition plans tailored to your specific goals."
  },
  {
    question: "Is the gym unisex and air-conditioned?",
    answer: "Absolutely. Lee Gym & Fitness is a fully air-conditioned unisex facility with state-of-the-art equipment."
  },
  {
    question: "What is included in the membership?",
    answer: "Depending on your plan, membership includes full access to the cardio zone, weight training area, group classes (like Zumba and Aerobics), and the steam bath."
  },
  {
    question: "Can I get a free trial before joining?",
    answer: "Yes, we offer a 1-day free trial so you can experience our premium facilities before committing."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section" id="faq">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', marginBottom: '16px' }}
          >
            FREQUENTLY ASKED <span className="text-brand">QUESTIONS</span>
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              className="glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => toggleFaq(index)}
            >
              <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontSize: '1.1rem', margin: 0 }}>{faq.question}</h4>
                <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }}>
                  <ChevronDown color="var(--brand-orange)" />
                </motion.div>
              </div>
              <motion.div
                initial={false}
                animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '0 24px 24px 24px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
