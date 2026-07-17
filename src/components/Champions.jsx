import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const Champions = () => {
  const champions = [
    { name: "John Doe", title: "Men's Physique Winner 2023", img: "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { name: "Sarah Smith", title: "State Powerlifting Champion", img: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { name: "Vikram R.", title: "Mr. Tamil Nadu 2022", img: "https://images.pexels.com/photos/1436066/pexels-photo-1436066.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { name: "Anjali K.", title: "Crossfit Elite Qualifier", img: "https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800" }
  ];

  return (
    <div className="section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <Trophy size={48} color="var(--brand-orange)" />
          </div>
          <h1 style={{ fontSize: '4rem', marginBottom: '16px' }}>
            OUR <span className="text-brand">CHAMPIONS</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
            Celebrating the elite athletes built at Lee Gym & Fitness. (Placeholders ready)
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px'
        }}>
          {champions.map((champ, idx) => (
            <motion.div
              key={idx}
              className="glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, borderColor: 'var(--brand-orange)' }}
              style={{ overflow: 'hidden', padding: 0 }}
            >
              <div style={{ height: '350px', overflow: 'hidden' }}>
                <img 
                  src={champ.img} 
                  alt={champ.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '24px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{champ.name}</h3>
                <p style={{ color: 'var(--brand-orange)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
                  {champ.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Champions;
