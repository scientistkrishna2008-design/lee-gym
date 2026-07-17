import { motion } from 'framer-motion';
import { Activity, Droplets, Heart, Users, ArrowUpCircle, ArrowDownCircle, BicepsFlexed, Baby, Music, Utensils } from 'lucide-react';

const servicesList = [
  { title: "Personal Training", icon: <Users size={32} />, desc: "One-on-one expert guidance to hit your peak." },
  { title: "Weight Loss", icon: <ArrowDownCircle size={32} />, desc: "Scientifically proven programs to shred fat." },
  { title: "Weight Gain", icon: <ArrowUpCircle size={32} />, desc: "Hypertrophy-focused training for muscle mass." },
  { title: "Strength Training", icon: <BicepsFlexed size={32} />, desc: "Build real world power and resilience." },
  { title: "Cardio Zone", icon: <Heart size={32} />, desc: "State-of-the-art treadmills and ellipticals." },
  { title: "Women's Fitness", icon: <Activity size={32} />, desc: "Dedicated zones and specialized programs." },
  { title: "Children's Fitness", icon: <Baby size={32} />, desc: "Building healthy habits early in life." },
  { title: "Dance & Zumba", icon: <Music size={32} />, desc: "High-energy rhythm-based cardio sessions." },
  { title: "Steam Bath", icon: <Droplets size={32} />, desc: "Premium recovery and relaxation facilities." },
  { title: "Nutrition Consulting", icon: <Utensils size={32} />, desc: "Customized meal plans for your goals." },
];

const Services = () => {
  return (
    <section className="section section-darker" id="services">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', marginBottom: '16px' }}
          >
            OUR <span className="text-brand">EXPERTISE</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}
          >
            Comprehensive fitness solutions tailored to your unique biology and goals.
          </motion.p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '24px' 
        }}>
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              className="glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(255, 102, 0, 0.15)', borderColor: 'rgba(255,102,0,0.3)' }}
              style={{ padding: '32px', textAlign: 'left', transition: 'border-color 0.3s ease' }}
            >
              <div style={{ color: 'var(--brand-orange)', marginBottom: '24px' }}>
                {service.icon}
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>{service.title}</h4>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
