import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { mockStudents } from '../data/mysticalData';
import { Mail, Lock, AlertCircle, ArrowRight, User, Shield } from 'lucide-react';
import Logo from '../components/Logo';

interface LoginPageProps {
  onLogin: (student: Student) => void;
  onNavigate: (page: PageType) => void;
}

export default function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const student = mockStudents.find(s => s.email === email);
    if (student) {
      onLogin(student);
    } else {
      setError('Email non trouvé. Veuillez vérifier votre adresse.');
    }
  };

  return (
    <>
      <header className="mystical-header">
        <nav className="mystical-nav">
          <Logo onClick={() => onNavigate('landing')} size="medium" />
        </nav>
      </header>

      <section className="mystical-landing" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '100vh' }}>
        <div className="mystical-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: '500px', margin: '0 auto' }}
          >
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '70px',
                  height: '70px',
                  background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.1))',
                  borderRadius: '50%',
                  marginBottom: '25px',
                  border: '1px solid rgba(212, 175, 55, 0.3)'
                }}
              >
                <Shield size={32} style={{ color: '#D4AF37' }} />
              </motion.div>
              <h2 style={{
                color: '#E8E8E8',
                fontSize: '2.2rem',
                fontWeight: 700,
                marginBottom: '12px'
              }}>
                Connexion à votre espace
              </h2>
              <p style={{ color: '#A8A8A8', fontSize: '1rem' }}>
                Accédez à vos modules et contenus exclusifs
              </p>
            </div>

            <motion.div
              style={{
                background: 'rgba(30, 30, 40, 0.8)',
                backdropFilter: 'blur(20px)',
                padding: '40px',
                borderRadius: '20px',
                border: '1px solid rgba(212, 175, 55, 0.2)'
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <form onSubmit={handleSubmit}>
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        background: 'rgba(244, 67, 54, 0.15)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: '#FF6B6B',
                        padding: '16px',
                        borderRadius: '12px',
                        marginBottom: '25px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}
                    >
                      <AlertCircle size={20} />
                      <span style={{ fontSize: '0.9rem' }}>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ marginBottom: '25px' }}>
                  <label style={{
                    display: 'block',
                    color: '#B0B0B0',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    marginBottom: '10px'
                  }}>
                    Adresse Email
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={20} style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#808080'
                    }} />
                    <input
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{
                        width: '100%',
                        padding: '16px 16px 16px 50px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        color: '#E8E8E8',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.5)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      }}
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '18px',
                    background: 'linear-gradient(135deg, #D4AF37, #F4C430)',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#1A1A1A',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)'
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Lock size={20} />
                  Se Connecter
                  <ArrowRight size={20} />
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{
                background: 'rgba(30, 30, 40, 0.4)',
                backdropFilter: 'blur(10px)',
                padding: '30px',
                borderRadius: '16px',
                marginTop: '25px',
                border: '1px solid rgba(212, 175, 55, 0.15)'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px'
              }}>
                <User size={20} style={{ color: '#D4AF37' }} />
                <h4 style={{
                  color: '#E8E8E8',
                  fontSize: '1rem',
                  fontWeight: 600,
                  margin: 0
                }}>
                  Comptes de démonstration
                </h4>
              </div>
              <p style={{
                fontSize: '0.9rem',
                marginBottom: '15px',
                color: '#B0B0B0'
              }}>
                Testez avec les comptes suivants:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {mockStudents.map(student => (
                  <motion.div
                    key={student.id}
                    style={{
                      padding: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '10px',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      cursor: 'pointer'
                    }}
                    whileHover={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)'
                    }}
                    onClick={() => setEmail(student.email)}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px'
                    }}>
                      <span style={{
                        color: '#E8E8E8',
                        fontSize: '0.9rem',
                        fontWeight: 600
                      }}>
                        {student.name}
                      </span>
                      <span style={{
                        padding: '3px 10px',
                        background: 'rgba(212, 175, 55, 0.15)',
                        color: '#D4AF37',
                        fontSize: '0.75rem',
                        borderRadius: '6px',
                        fontWeight: 600
                      }}>
                        {student.packageId}
                      </span>
                    </div>
                    <div style={{
                      color: '#808080',
                      fontSize: '0.85rem'
                    }}>
                      {student.email}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <p style={{
              textAlign: 'center',
              marginTop: '30px',
              color: '#B0B0B0',
              fontSize: '0.95rem'
            }}>
              Pas encore inscrit?{' '}
              <motion.button
                onClick={() => onNavigate('register')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#D4AF37',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.95rem'
                }}
                whileHover={{ textDecoration: 'underline' }}
              >
                S'inscrire maintenant
              </motion.button>
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
