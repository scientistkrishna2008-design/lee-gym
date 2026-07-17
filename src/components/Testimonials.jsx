import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul M.",
    role: "Member for 2 years",
    content: "The best gym in Ayappakkam. The trainers really push you to your limits and the equipment is top-notch. I've seen massive improvements in my strength.",
    rating: 5
  },
  {
    name: "Priya S.",
    role: "Member for 8 months",
    content: "I joined for weight loss and the personalized nutrition and workout plans worked wonders. The environment is highly motivating and female-friendly.",
    rating: 5
  },
  {
    name: "Arun K.",
    role: "Member for 1 year",
    content: "Love the spacious layout and the lighting! It truly feels like an international premium gym. The steam bath after a heavy session is highly recommended.",
    rating: 4.5
  }
];

const Testimonials = () => {
  return (
    <section className="section section-darker" id="testimonials">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', marginBottom: '16px' }}
          >
            MEMBER <span className="text-brand">STORIES</span>
          </motion.h2>
          <p style={{ color: 'var(--text-muted)' }}>Don't just take our word for it. See what our community says.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              className="glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ padding: '40px 32px', position: 'relative' }}
            >
              <Quote size={48} color="rgba(255, 102, 0, 0.1)" style={{ position: 'absolute', top: '24px', right: '24px' }} />
              
              <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--brand-orange)" color="var(--brand-orange)" opacity={i < Math.floor(test.rating) ? 1 : 0.5} />
                ))}
              </div>
              
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                "{test.content}"
              </p>
              
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{test.name}</h4>
                <p style={{ color: 'var(--brand-orange)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
