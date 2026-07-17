import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Contact = () => {
  return (
    <section className="section" id="contact" style={{ borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '64px' }}>
          
          <div style={{ flex: '1 1 400px' }}>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ fontSize: '3rem', marginBottom: '32px' }}
            >
              GET IN <span className="text-brand">TOUCH</span>
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <MapPin color="var(--brand-orange)" style={{ flexShrink: 0 }} />
                <div>
                  <h4 style={{ marginBottom: '8px' }}>Location</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    No. 60/10, TNHB Colony, Annanur,<br/>
                    Ayappakkam, Chennai,<br/>
                    Tamil Nadu 600077
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <Phone color="var(--brand-orange)" style={{ flexShrink: 0 }} />
                <div>
                  <h4 style={{ marginBottom: '8px' }}>Phone</h4>
                  <p style={{ color: 'var(--text-muted)' }}>+91 98407 74387</p>
                  <p style={{ color: 'var(--text-muted)' }}>044 3582 0207</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                 <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                   <InstagramIcon size={20} />
                 </div>
                 <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                   <FacebookIcon size={20} />
                 </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 500px', height: '400px', borderRadius: '16px', overflow: 'hidden' }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0792040941865!2d80.1260!3d13.1118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263a2a6b2c2eb%3A0x8e8334863806f477!2sLee%20Gym%20%26%20Fitness!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
