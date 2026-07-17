import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Background Video Placeholder */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -2,
        backgroundColor: '#0a0a0a'
      }}>
        <img 
          src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80" 
          alt="Gym background"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }}
        />
      </div>

      {/* Gradient Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: 'linear-gradient(to bottom, rgba(17,17,17,0.3) 0%, rgba(17,17,17,1) 100%)'
      }}></div>

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', 
            lineHeight: 1.1,
            marginBottom: '24px',
            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}
        >
          BUILD YOUR <br/>
          <span className="text-brand">STRONGEST SELF</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ fontSize: '1.25rem', marginBottom: '40px', color: 'var(--text-muted)' }}
        >
          Premium Fitness Experience in Ayappakkam, Chennai.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="btn-primary">Join Today</button>
          <button className="btn-outline">Book Free Trial</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
