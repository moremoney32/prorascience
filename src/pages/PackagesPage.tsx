import { motion } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { packages } from '../data/mysticalData';
import { CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';

interface PackagesPageProps {
  student: Student;
  onPackageSelect: (packageId: string) => void;
  onNavigate: (page: PageType) => void;
}

export default function PackagesPage({ student, onPackageSelect, onNavigate }: PackagesPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const packageColors = [
    { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', accent: '#667eea' },
    { gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', accent: '#f093fb' },
    { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', accent: '#4facfe' },
    { gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', accent: '#43e97b' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0A0E12 0%, #1a1a2e 50%, #16213e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {[...Array(100)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 2 + 1 + 'px',
            height: Math.random() * 2 + 1 + 'px',
            background: '#FFF',
            borderRadius: '50%',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <header style={{
          padding: '25px 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'rgba(10, 14, 18, 0.8)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Logo onClick={() => onNavigate('landing')} size="medium" />

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '2px solid #D4A574'
              }}>
                <img
                  src={student.photo}
                  alt={student.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <span style={{
                color: '#FFF',
                fontSize: '0.9rem',
                fontWeight: 500
              }}>
                {student.name}
              </span>
            </div>
          </div>
        </header>

        <section style={{
          padding: '60px 30px 80px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: 'center',
              marginBottom: '50px'
            }}
          >
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: '15px'
            }}>
              Choisissez Votre Formation
            </h1>
            <p style={{
              fontSize: '1.1rem',
              color: '#B8B8B8',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Commencez votre voyage initiatique avec le pack qui vous correspond
            </p>
          </motion.div>

          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '30px',
              marginBottom: '60px'
            }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.2 }
                }}
                style={{
                  background: 'rgba(30, 30, 40, 0.8)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%'
                }}
              >
                <div style={{
                  background: packageColors[index].gradient,
                  padding: '30px 25px',
                  textAlign: 'center',
                  position: 'relative'
                }}>
                  {index === 1 && (
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(255, 255, 255, 0.25)',
                      color: '#FFF',
                      padding: '4px 12px',
                      borderRadius: '15px',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '1px'
                    }}>
                      POPULAIRE
                    </div>
                  )}
                  <h3 style={{
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: '#FFF',
                    marginBottom: '10px'
                  }}>
                    {pkg.name}
                  </h3>
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: '#FFF'
                  }}>
                    €{pkg.price.toFixed(0)}
                    <span style={{
                      fontSize: '1rem',
                      fontWeight: 500,
                      opacity: 0.9
                    }}>/mois</span>
                  </div>
                </div>

                <div style={{
                  padding: '30px 25px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1
                }}>
                  <p style={{
                    color: '#B8B8B8',
                    fontSize: '0.95rem',
                    marginBottom: '25px',
                    lineHeight: '1.6'
                  }}>
                    {pkg.description}
                  </p>

                  <div style={{
                    marginBottom: '25px'
                  }}>
                    {pkg.features.map((feature, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          marginBottom: '12px'
                        }}
                      >
                        <CheckCircle2
                          size={18}
                          style={{
                            color: packageColors[index].accent,
                            flexShrink: 0,
                            marginTop: '2px'
                          }}
                        />
                        <span style={{
                          color: '#D0D0D0',
                          fontSize: '0.9rem',
                          lineHeight: '1.5'
                        }}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    onClick={() => onPackageSelect(pkg.id)}
                    style={{
                      width: '100%',
                      padding: '14px',
                      background: packageColors[index].gradient,
                      border: 'none',
                      borderRadius: '12px',
                      color: '#FFF',
                      fontSize: '1rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                      marginTop: 'auto'
                    }}
                    whileHover={{
                      scale: 1.03,
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)'
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Choisir ce pack
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{
              background: 'rgba(30, 30, 40, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <p style={{
              fontSize: '1rem',
              color: '#D0D0D0',
              marginBottom: '10px'
            }}>
              Tous les packs incluent l'accès à notre communauté de pratiquants et au support par email.
            </p>
            <p style={{
              fontSize: '0.9rem',
              color: '#999'
            }}>
              Vous pouvez changer de pack à tout moment.
            </p>
          </motion.div>
        </section>

        <footer style={{
          background: '#0A0E12',
          color: '#A8A8A8',
          padding: '60px 0 30px',
          marginTop: '60px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 30px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '50px',
              marginBottom: '50px'
            }}>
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
      </div>
    </div>
  );
}
