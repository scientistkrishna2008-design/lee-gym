import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'center' }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 400px' }}
          >
            <div style={{ position: 'relative', width: '100%', height: '500px', borderRadius: '16px', overflow: 'hidden' }}>
              <img 
                src="https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=800&q=80" 
                alt="Gym Interior" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                background: 'linear-gradient(to right, rgba(17,17,17,0.8) 0%, rgba(17,17,17,0) 100%)' 
              }}></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 400px' }}
          >
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>
              ABOUT <span className="text-brand">LEE GYM</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '24px' }}>
              Located in the heart of Ayappakkam, Chennai, Lee Gym & Fitness is not just a gym—it's a high-performance sanctuary. We blend world-class equipment, elite personal trainers, and a powerful atmosphere to help you crush your limits.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '40px' }}>
              Whether your goal is weight loss, mass gain, or simply building a healthier lifestyle, our tailored programs ensure you achieve results that last.
            </p>
            
            <div style={{ display: 'flex', gap: '32px' }}>
              <div>
                <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>10+</h4>
                <p style={{ color: 'var(--brand-orange)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.1em' }}>Years Exp</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>500+</h4>
                <p style={{ color: 'var(--brand-orange)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.1em' }}>Members</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>20+</h4>
                <p style={{ color: 'var(--brand-orange)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.1em' }}>Programs</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
