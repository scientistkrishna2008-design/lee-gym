import { Link } from 'react-router-dom';
import { Dumbbell, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '16px 24px',
        background: 'rgba(17, 17, 17, 0.8)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 0 }}>
        
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'var(--text-light)' }}>
          <Dumbbell color="var(--brand-orange)" size={32} />
          <span style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px' }}>
            LEE GYM <span className="text-brand">&</span> FITNESS
          </span>
        </Link>

        <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' }}>Home</Link>
          <Link to="/about" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' }}>About Us</Link>
          <Link to="/gallery" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' }}>Gallery</Link>
          <Link to="/champions" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' }}>Our Champions</Link>
          <Link to="/contact" style={{ color: 'var(--text-light)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' }}>Contact</Link>
          
          <a href="tel:+919840774387" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-orange)', textDecoration: 'none', fontWeight: 800, marginLeft: '16px' }}>
            <PhoneCall size={18} /> Call Now
          </a>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
