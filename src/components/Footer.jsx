import { Dumbbell, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-darker)', paddingTop: '64px', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px', marginBottom: '48px' }}>
          
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'var(--text-light)', marginBottom: '24px' }}>
              <Dumbbell color="var(--brand-orange)" size={32} />
              <span style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px' }}>
                LEE GYM <span className="text-brand">&</span> FITNESS
              </span>
            </Link>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              Build your strongest self with our premium equipment, expert trainers, and a community dedicated to real results.
            </p>
          </div>

          <div>
            <h4 style={{ marginBottom: '24px', color: 'var(--text-light)' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>About Us</Link></li>
              <li><Link to="/gallery" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Gallery</Link></li>
              <li><Link to="/champions" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Our Champions</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '24px', color: 'var(--text-light)' }}>Contact Details</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin color="var(--brand-orange)" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  No. 60/10, TNHB Colony, Annanur,<br/>
                  Ayappakkam, Chennai,<br/>
                  Tamil Nadu 600077
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Phone color="var(--brand-orange)" size={20} />
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>+91 98407 74387 / 044 3582 0207</p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <MessageCircle color="var(--brand-orange)" size={20} />
                <a href="https://wa.me/919840774387" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
          
        </div>
        
        <div style={{ padding: '24px 0', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} Lee Gym & Fitness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
