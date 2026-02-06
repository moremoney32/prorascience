import { motion } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { packages, modules, announcements } from '../data/mysticalData';
import { LogOut, Bell, BookOpen, Clock, PlayCircle, CheckCircle, Mail } from 'lucide-react';
import Logo from '../components/Logo';

interface DashboardPageProps {
  student: Student;
  onLogout: () => void;
  onNavigate: (page: PageType) => void;
}

export default function DashboardPage({ student, onLogout, onNavigate }: DashboardPageProps) {
  const selectedPackage = packages.find(p => p.id === student.packageId);
  const studentModules = modules.filter(m =>
    m.packageIds.includes(student.packageId)
  );
  const studentAnnouncements = announcements.filter(a =>
    a.packageIds.includes(student.packageId)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(20, 20, 30, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
        padding: '20px 0',
        zIndex: 1000
      }}>
        <nav style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Logo onClick={() => onNavigate('landing')} size="medium" />
          <motion.button
            onClick={onLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              color: '#E8E8E8',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            whileHover={{
              background: 'rgba(255, 255, 255, 0.1)',
              borderColor: 'rgba(212, 175, 55, 0.3)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={18} />
            Déconnexion
          </motion.button>
        </nav>
      </header>

      <section style={{
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '80px',
        background: 'linear-gradient(135deg, #0F0F1E 0%, #1A1A2E 100%)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05))',
              borderRadius: '20px',
              padding: '40px',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              marginBottom: '50px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <img
                  src={student.photo}
                  alt={student.name}
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '20px',
                    border: '3px solid rgba(212, 175, 55, 0.3)',
                    objectFit: 'cover'
                  }}
                />
                <div>
                  <h1 style={{
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    color: '#E8E8E8',
                    marginBottom: '10px'
                  }}>
                    Bienvenue, {student.name}
                  </h1>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 14px',
                      background: 'linear-gradient(135deg, #D4AF37, #F4C430)',
                      borderRadius: '8px',
                      color: '#1A1A1A',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}>
                      {selectedPackage?.name}
                    </span>
                    <span style={{ color: '#A8A8A8', fontSize: '0.9rem' }}>
                      {student.country}
                    </span>
                    <span style={{ color: '#A8A8A8', fontSize: '0.9rem' }}>
                      Inscrit le {student.enrolledAt.toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ marginBottom: '50px' }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '25px'
            }}>
              <Bell size={24} style={{ color: '#D4AF37' }} />
              <h2 style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#E8E8E8',
                margin: 0
              }}>
                Annonces
              </h2>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
            >
              {studentAnnouncements.map((announcement) => (
                <motion.div
                  key={announcement.id}
                  variants={itemVariants}
                  style={{
                    background: 'rgba(30, 30, 40, 0.6)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '15px',
                    padding: '25px',
                    border: '1px solid rgba(212, 175, 55, 0.15)'
                  }}
                  whileHover={{
                    borderColor: 'rgba(212, 175, 55, 0.3)',
                    x: 5
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <h4 style={{
                      color: '#E8E8E8',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      margin: 0
                    }}>
                      {announcement.title}
                    </h4>
                    <span style={{
                      color: '#A8A8A8',
                      fontSize: '0.85rem',
                      padding: '4px 12px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '6px'
                    }}>
                      {announcement.date.toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <p style={{
                    color: '#B0B0B0',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {announcement.content}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '25px'
            }}>
              <BookOpen size={24} style={{ color: '#D4AF37' }} />
              <h2 style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#E8E8E8',
                margin: 0
              }}>
                Vos Modules ({studentModules.length})
              </h2>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '25px'
              }}
            >
              {studentModules.map((module) => (
                <motion.div
                  key={module.id}
                  variants={itemVariants}
                  style={{
                    background: 'rgba(30, 30, 40, 0.8)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                  }}
                  whileHover={{ y: -5 }}
                >
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.05))',
                    padding: '25px',
                    borderBottom: '1px solid rgba(212, 175, 55, 0.15)'
                  }}>
                    <h3 style={{
                      color: '#E8E8E8',
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      marginBottom: '12px'
                    }}>
                      {module.title}
                    </h3>
                    <p style={{
                      color: '#B0B0B0',
                      fontSize: '0.9rem',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      {module.description}
                    </p>
                  </div>
                  <div style={{
                    padding: '25px',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1
                  }}>
                    <div style={{
                      display: 'flex',
                      gap: '15px',
                      marginBottom: '20px',
                      padding: '12px',
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderRadius: '10px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={16} style={{ color: '#D4AF37' }} />
                        <span style={{ color: '#B0B0B0', fontSize: '0.85rem' }}>{module.duration}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <BookOpen size={16} style={{ color: '#D4AF37' }} />
                        <span style={{ color: '#B0B0B0', fontSize: '0.85rem' }}>{module.lessons.length} leçons</span>
                      </div>
                    </div>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 20px 0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}>
                      {module.lessons.map((lesson) => (
                        <li key={lesson.id} style={{
                          display: 'flex',
                          alignItems: 'start',
                          gap: '10px',
                          padding: '10px',
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderRadius: '8px'
                        }}>
                          <CheckCircle size={16} style={{ color: '#4CAF50', marginTop: '3px', flexShrink: 0 }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ color: '#E8E8E8', fontSize: '0.9rem', fontWeight: 600, marginBottom: '4px' }}>
                              {lesson.title}
                            </div>
                            <div style={{ color: '#808080', fontSize: '0.8rem' }}>
                              {lesson.duration}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      style={{
                        width: '100%',
                        padding: '14px',
                        background: 'linear-gradient(135deg, #D4AF37, #F4C430)',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#1A1A1A',
                        fontSize: '1rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: 'auto'
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <PlayCircle size={20} />
                      Commencer
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            style={{
              marginTop: '60px',
              padding: '35px',
              background: 'rgba(30, 30, 40, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '18px',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              textAlign: 'center'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.1))',
              borderRadius: '50%',
              marginBottom: '20px'
            }}>
              <Mail size={28} style={{ color: '#D4AF37' }} />
            </div>
            <h3 style={{ color: '#E8E8E8', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
              Besoin d'aide?
            </h3>
            <p style={{ color: '#B0B0B0', fontSize: '1rem', marginBottom: '15px', lineHeight: '1.6' }}>
              Notre équipe est disponible pour vous accompagner dans votre parcours.
            </p>
            <a
              href="mailto:support@mk5prorascience.com"
              style={{
                color: '#D4AF37',
                fontSize: '0.95rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              support@mk5prorascience.com
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
