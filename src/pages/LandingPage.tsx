//import { motion, useScroll, useTransform } from 'framer-motion';
import { PageType } from '../types/mystical';
import { useEffect, useState } from 'react';
import Logo from '../components/Logo';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

interface LandingPageProps {
  onNavigate: (page: PageType) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
 
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  //const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  console.log(mousePosition)

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15, 
        delayChildren: 0.2 
      } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" 
      } 
    }
  };

  // const containerVariants = {
  //   hidden: { opacity: 0 },
  //   visible: {
  //     opacity: 1,
  //     transition: {
  //       staggerChildren: 0.15,
  //       delayChildren: 0.2,
  //     }
  //   }
  // };

  // const itemVariants = {
  //   hidden: { opacity: 0, y: 30 },
  //   visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  // };

  return (
    <>
      {/* Floating Particles Background - Soft et Subtile */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden'
      }}>
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              background: `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1})`,
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.3)'
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3
            }}
          />
        ))}
      </div>

      <motion.header
        className="mystical-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}
      >
        <nav className="mystical-nav">
          <Logo size="medium" />
          <div style={{ display: 'flex', gap: '15px' }}>
            <motion.button
              onClick={() => onNavigate('login')}
              className="mystical-btn mystical-btn-secondary"
              whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(255, 255, 255, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Connexion
            </motion.button>
            <motion.button
              onClick={() => onNavigate('register')}
              className="mystical-btn mystical-btn-primary"
              whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(255, 255, 255, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              S'inscrire
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* HERO SECTION WITH PARALLAX - Étoiles Animées */}
      <motion.section
        className="mystical-hero"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          y: y1,
          opacity,
          position: 'relative',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Animated Stars Background */}
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: '#FFF',
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2
            }}
          />
        ))}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: '900px', padding: '0 20px' }}>
          <motion.h1
            className="mystical-hero-title"
            variants={itemVariants}
            style={{
              fontSize: '2.8rem',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: '20px',
              letterSpacing: '2px'
            }}
          >
            MK5 PRORASCIENCE
          </motion.h1>
          <motion.span
            variants={itemVariants}
            style={{
              display: 'block',
              fontSize: '1.1rem',
              color: '#D4A574',
              marginBottom: '25px',
              fontStyle: 'italic'
            }}
          >
            École de Métaphysique & Spiritualité Ancestrale
          </motion.span>
          <motion.p
            className="mystical-hero-tagline"
            variants={itemVariants}
            style={{
              fontSize: '1rem',
              color: '#CCCCCC',
              marginBottom: '35px'
            }}
          >
            De la prophétie à la raison, de la raison à la science.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <motion.button
              className="mystical-btn mystical-btn-primary"
              onClick={() => onNavigate('register')}
              style={{
                padding: '12px 35px',
                fontSize: '0.95rem',
                borderRadius: '30px'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              S'inscrire
            </motion.button>
            <motion.button
              className="mystical-btn mystical-btn-secondary"
              onClick={() => onNavigate('login')}
              style={{
                padding: '12px 35px',
                fontSize: '0.95rem',
                borderRadius: '30px'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Se Connecter
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* VIDEO SECTION - SOFT ET MIGNON */}
      <motion.section
        id="video"
        className="mystical-section"
        style={{
          padding: '80px 0',
          background: 'rgba(10, 14, 18, 0.3)'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mystical-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '40px' }}
          >
            <h2 style={{
              fontSize: '2rem',
              fontWeight: 600,
              color: '#FFFFFF',
              marginBottom: '12px'
            }}>
              Découvrez la PRORASCIENCE
            </h2>
            <p style={{ fontSize: '1rem', color: '#B8B8B8' }}>
              Le Maître MK5 vous révèle les mystères de l'univers
            </p>
          </motion.div>

          <motion.div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div style={{
              background: 'rgba(30, 30, 40, 0.6)',
              padding: '25px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{
                borderRadius: '8px',
                overflow: 'hidden',
                background: '#000',
              }}>
                <video
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                  controls
                  preload="metadata"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* CYCLES SECTION - SOFT ET RAFFINÉ */}
      <motion.section
        id="cycles"
        className="mystical-section"
        style={{
          padding: '80px 0'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mystical-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '50px' }}
          >
            <h2 style={{
              fontSize: '2rem',
              fontWeight: 600,
              color: '#FFFFFF',
              marginBottom: '12px'
            }}>
              Les Trois Cycles Sacrés
            </h2>
            <p style={{ fontSize: '1rem', color: '#B8B8B8' }}>
              Votre voyage initiatique en trois étapes vers la maîtrise
            </p>
          </motion.div>

          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '25px'
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* CYCLE I - DISCIPLE */}
            <motion.div
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)'
              }}
              style={{
                background: 'rgba(30, 30, 40, 0.6)',
                padding: '30px 25px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
              }}
              onClick={() => onNavigate('register')}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                fontWeight: 700,
                color: '#FFF'
              }}>
                I
              </div>
              <div style={{
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '6px 18px',
                borderRadius: '20px',
                display: 'inline-block',
                marginBottom: '20px',
                fontSize: '0.65rem',
                fontWeight: 700,
                color: '#FFF',
                letterSpacing: '2px'
              }}>
                DÉBUTANT
              </div>
              <h3 style={{
                color: '#FFF',
                marginBottom: '15px',
                fontSize: '1.4rem',
                fontWeight: 600
              }}>
                Cycle Disciple
              </h3>
              <p style={{
                color: '#B8B8B8',
                marginBottom: '20px',
                lineHeight: '1.6',
                fontSize: '0.9rem'
              }}>
                Les fondements sacrés pour structurer votre pensée et votre éveil spirituel
              </p>
              <motion.button
                className="mystical-btn mystical-btn-primary"
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.9rem',
                  borderRadius: '25px'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('register');
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Débuter
              </motion.button>
            </motion.div>

            {/* CYCLE II - INITIÉ (POPULAIRE) */}
            <motion.div
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)'
              }}
              style={{
                background: 'rgba(40, 40, 50, 0.7)',
                padding: '30px 25px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                textAlign: 'center',
                cursor: 'pointer',
                position: 'relative',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
              }}
              onClick={() => onNavigate('register')}
            >
              {/* Popular Badge */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255, 255, 255, 0.2)',
                color: '#FFF',
                padding: '4px 12px',
                borderRadius: '15px',
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}>
                POPULAIRE
              </div>
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                fontWeight: 700,
                color: '#FFF'
              }}>
                II
              </div>
              <div style={{
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '6px 18px',
                borderRadius: '20px',
                display: 'inline-block',
                marginBottom: '20px',
                fontSize: '0.65rem',
                fontWeight: 700,
                color: '#FFF',
                letterSpacing: '2px'
              }}>
                INTERMÉDIAIRE
              </div>
              <h3 style={{
                color: '#FFF',
                marginBottom: '15px',
                fontSize: '1.4rem',
                fontWeight: 600
              }}>
                Cycle Initié
              </h3>
              <p style={{
                color: '#B8B8B8',
                marginBottom: '20px',
                lineHeight: '1.6',
                fontSize: '0.9rem'
              }}>
                Approfondissement des mystères ancestraux et maîtrise des pratiques sacrées
              </p>
              <motion.button
                className="mystical-btn mystical-btn-primary"
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.9rem',
                  borderRadius: '25px'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('register');
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Poursuivre
              </motion.button>
            </motion.div>

            {/* CYCLE III - MAÎTRE */}
            <motion.div
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)'
              }}
              style={{
                background: 'rgba(30, 30, 40, 0.6)',
                padding: '30px 25px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
              }}
              onClick={() => onNavigate('register')}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                fontWeight: 700,
                color: '#FFF'
              }}>
                III
              </div>
              <div style={{
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '6px 18px',
                borderRadius: '20px',
                display: 'inline-block',
                marginBottom: '20px',
                fontSize: '0.65rem',
                fontWeight: 700,
                color: '#FFF',
                letterSpacing: '2px'
              }}>
                AVANCÉ
              </div>
              <h3 style={{
                color: '#FFF',
                marginBottom: '15px',
                fontSize: '1.4rem',
                fontWeight: 600
              }}>
                Cycle Maître
              </h3>
              <p style={{
                color: '#B8B8B8',
                marginBottom: '20px',
                lineHeight: '1.6',
                fontSize: '0.9rem'
              }}>
                Expertise suprême, transmission sacrée et maîtrise absolue des arts mystiques
              </p>
              <motion.button
                className="mystical-btn mystical-btn-primary"
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.9rem',
                  borderRadius: '25px'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('register');
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Atteindre
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* FOOTER - STYLE PROFESSIONNEL */}
      <footer style={{
        background: '#0A0E12',
        color: '#A8A8A8',
        padding: '60px 0 30px',
        marginTop: '100px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div className="mystical-content">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '50px',
            marginBottom: '50px'
          }}>
            {/* COLONNE 1: PRORASCIENCE */}
            <div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{
                  background: 'linear-gradient(135deg, #D4A574 0%, #C79864 100%)',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '1.2rem',
                  fontWeight: 900
                }}>
                  MK5
                </span>
                <span>PRORASCIENCE</span>
              </div>
              <p style={{
                fontSize: '0.85rem',
                lineHeight: '1.7',
                color: '#888',
                marginBottom: '20px'
              }}>
                De la prophétie à la raison, de la raison à la science. L'école de l'excellence et de la rigueur scientifique et symbolique.
              </p>
              <div style={{ display: 'flex', gap: '15px' }}>
                <a href="#" style={{
                  color: '#A8A8A8',
                  fontSize: '1.2rem',
                  transition: 'color 0.3s'
                }}>f</a>
                <a href="#" style={{
                  color: '#A8A8A8',
                  fontSize: '1.2rem',
                  transition: 'color 0.3s'
                }}>𝕏</a>
                <a href="#" style={{
                  color: '#A8A8A8',
                  fontSize: '1.2rem',
                  transition: 'color 0.3s'
                }}>in</a>
                <a href="#" style={{
                  color: '#A8A8A8',
                  fontSize: '1.2rem',
                  transition: 'color 0.3s'
                }}>📷</a>
              </div>
            </div>

            {/* COLONNE 2: NAVIGATION */}
            <div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '20px'
              }}>
                Navigation
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Accueil</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Catalogue des cours</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Équipe Pédagogique</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Fonctionnement</a></li>
              </ul>
            </div>

            {/* COLONNE 3: INFORMATIONS */}
            <div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '20px'
              }}>
                Informations
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>À propos</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Contact</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Mentions Légales</a></li>
                <li><a href="#" style={{ color: '#A8A8A8', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.3s' }}>Politique de Confidentialité</a></li>
              </ul>
            </div>

            {/* COLONNE 4: NOUS CONTACTER */}
            <div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '20px'
              }}>
                Nous Contacter
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <li style={{
                  display: 'flex',
                  gap: '10px',
                  color: '#A8A8A8',
                  fontSize: '0.9rem'
                }}>
                  <span>📍</span>
                  <span>123 Avenue de la Science,<br />75000 Paris, France</span>
                </li>
                <li style={{
                  display: 'flex',
                  gap: '10px',
                  color: '#A8A8A8',
                  fontSize: '0.9rem'
                }}>
                  <span>📞</span>
                  <span>+33 1 23 45 67 89</span>
                </li>
                <li style={{
                  display: 'flex',
                  gap: '10px',
                  color: '#A8A8A8',
                  fontSize: '0.9rem'
                }}>
                  <span>✉️</span>
                  <span>contact@prorascience.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* LIGNE DU BAS */}
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '25px',
            textAlign: 'center',
            fontSize: '0.85rem',
            color: '#666'
          }}>
            © 2026 Prorascience Academy. Tous droits réservés. | Conçu avec excellence et rigueur.
          </div>
        </div>
      </footer>
    </>
  );
}
