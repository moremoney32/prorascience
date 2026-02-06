import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { Mail, Send, CheckCircle, AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';
import Logo from '../components/Logo';

interface EmailVerificationPageProps {
  student: Student;
  onVerified: (student: Student) => void;
  onNavigate: (page: PageType) => void;
}

export default function EmailVerificationPage({ student, onVerified, onNavigate }: EmailVerificationPageProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [sentCode, setSentCode] = useState('');
  const [canResend, setCanResend] = useState(true);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    sendVerificationCode();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
  }, [countdown]);

  const sendVerificationCode = () => {
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    setSentCode(randomCode);
    console.log(`Code de vérification envoyé à ${student.email}: ${randomCode}`);
    setCanResend(false);
    setCountdown(60);
    setError('');
  };

  const handleResendCode = () => {
    if (canResend) {
      sendVerificationCode();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (code.length !== 6) {
      setError('Le code doit contenir 6 chiffres');
      return;
    }

    if (code === sentCode) {
      setSuccess(true);
      setTimeout(() => {
        onVerified(student);
      }, 1500);
    } else {
      setError('Code incorrect. Veuillez réessayer.');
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
            style={{ maxWidth: '550px', margin: '0 auto' }}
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
                  width: '80px',
                  height: '80px',
                  background: success
                    ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.2), rgba(76, 175, 80, 0.1))'
                    : 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.1))',
                  borderRadius: '50%',
                  marginBottom: '25px',
                  border: success
                    ? '1px solid rgba(76, 175, 80, 0.3)'
                    : '1px solid rgba(212, 175, 55, 0.3)'
                }}
              >
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <CheckCircle size={40} style={{ color: '#4CAF50' }} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="mail"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Mail size={36} style={{ color: '#D4AF37' }} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <h2 style={{
                color: '#E8E8E8',
                fontSize: '2.2rem',
                fontWeight: 700,
                marginBottom: '12px'
              }}>
                {success ? 'Email vérifié !' : 'Vérifiez votre email'}
              </h2>
              <p style={{ color: '#A8A8A8', fontSize: '1rem', lineHeight: '1.6' }}>
                {success
                  ? 'Votre email a été confirmé avec succès. Redirection...'
                  : `Un code de vérification a été envoyé à ${student.email}`
                }
              </p>

              {!success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    marginTop: '20px',
                    padding: '12px',
                    background: 'rgba(33, 150, 243, 0.1)',
                    border: '1px solid rgba(33, 150, 243, 0.3)',
                    borderRadius: '10px',
                    fontSize: '0.85rem',
                    color: '#64B5F6'
                  }}
                >
                  💡 <strong>Mode Démo:</strong> Le code est affiché dans la console ({sentCode})
                </motion.div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {!success && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  style={{
                    background: 'rgba(30, 30, 40, 0.8)',
                    backdropFilter: 'blur(20px)',
                    padding: '40px',
                    borderRadius: '20px',
                    border: '1px solid rgba(212, 175, 55, 0.2)'
                  }}
                >
                  <form onSubmit={handleVerify}>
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
                        Code de vérification (6 chiffres)
                      </label>
                      <input
                        type="text"
                        placeholder="000000"
                        value={code}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                          setCode(value);
                        }}
                        maxLength={6}
                        required
                        style={{
                          width: '100%',
                          padding: '18px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          color: '#E8E8E8',
                          fontSize: '1.5rem',
                          textAlign: 'center',
                          letterSpacing: '8px',
                          outline: 'none',
                          transition: 'all 0.3s ease',
                          fontWeight: 600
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
                        boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)',
                        marginBottom: '20px'
                      }}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Send size={20} />
                      Vérifier le code
                      <ArrowRight size={20} />
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={handleResendCode}
                      disabled={!canResend}
                      style={{
                        width: '100%',
                        padding: '16px',
                        background: canResend
                          ? 'rgba(255, 255, 255, 0.05)'
                          : 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        color: canResend ? '#D4AF37' : '#666',
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        cursor: canResend ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        opacity: canResend ? 1 : 0.5
                      }}
                      whileHover={canResend ? { background: 'rgba(255, 255, 255, 0.08)' } : {}}
                      whileTap={canResend ? { scale: 0.98 } : {}}
                    >
                      <RefreshCw size={18} />
                      {canResend
                        ? 'Renvoyer le code'
                        : `Renvoyer dans ${countdown}s`
                      }
                    </motion.button>
                  </form>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: 'rgba(76, 175, 80, 0.1)',
                    backdropFilter: 'blur(20px)',
                    padding: '40px',
                    borderRadius: '20px',
                    border: '1px solid rgba(76, 175, 80, 0.3)',
                    textAlign: 'center'
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                    style={{
                      fontSize: '4rem',
                      marginBottom: '20px'
                    }}
                  >
                    ✨
                  </motion.div>
                  <p style={{
                    fontSize: '1.2rem',
                    color: '#4CAF50',
                    fontWeight: 600
                  }}>
                    Bienvenue dans la communauté PRORASCIENCE !
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
