import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Standard",
    price: "₹1,500",
    period: "/month",
    features: ["Access to Cardio Zone", "Basic Weight Training", "Locker Room Access", "Free WiFi"],
    recommended: false
  },
  {
    name: "Premium",
    price: "₹3,000",
    period: "/month",
    features: ["Full Gym Access", "Personal Training (2 sessions/mo)", "Steam Bath", "Group Classes (Zumba/Aerobics)", "Nutrition Basics"],
    recommended: true
  },
  {
    name: "Elite",
    price: "₹6,000",
    period: "/quarter",
    features: ["All Premium Features", "Unlimited Personal Training", "Advanced Nutrition Plan", "Guest Passes (2/mo)", "Priority Booking"],
    recommended: false
  }
];

const Pricing = () => {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', marginBottom: '16px' }}
          >
            MEMBERSHIP <span className="text-brand">PLANS</span>
          </motion.h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '32px',
          alignItems: 'center'
        }}>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`glass-panel ${plan.recommended ? 'neon-glow' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                padding: '48px 32px', 
                position: 'relative',
                transform: plan.recommended ? 'scale(1.05)' : 'scale(1)',
                border: plan.recommended ? '1px solid var(--brand-orange)' : '1px solid var(--glass-border)',
                zIndex: plan.recommended ? 2 : 1
              }}
            >
              {plan.recommended && (
                <div style={{ 
                  position: 'absolute', 
                  top: '-16px', 
                  left: '50%', 
                  transform: 'translateX(-50%)', 
                  backgroundColor: 'var(--brand-orange)', 
                  color: '#000', 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  fontWeight: 800, 
                  textTransform: 'uppercase', 
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em'
                }}>
                  Most Popular
                </div>
              )}
              
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', textAlign: 'center' }}>{plan.name}</h3>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <span style={{ fontSize: '3rem', fontWeight: 900 }}>{plan.price}</span>
                <span style={{ color: 'var(--text-muted)' }}>{plan.period}</span>
              </div>
              
              <ul style={{ listStyle: 'none', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {plan.features.map((feature, i) => (
                  <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Check size={20} color="var(--brand-orange)" />
                    <span style={{ color: 'var(--text-light)' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div style={{ textAlign: 'center' }}>
                <button className={plan.recommended ? 'btn-primary' : 'btn-outline'} style={{ width: '100%' }}>
                  Choose Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
