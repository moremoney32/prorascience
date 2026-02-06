import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { packages } from '../data/mysticalData';
import { CreditCard, Shield, Lock, CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import Logo from '../components/Logo';

interface PaymentPageProps {
  student: Student;
  onPaymentComplete: (student: Student, paymentMethod: 'stripe' | 'paypal') => void;
  onNavigate: (page: PageType) => void;
}

export default function PaymentPage({ student, onPaymentComplete }: PaymentPageProps) {
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedPackage = packages.find(p => p.id === student.packageId);

  const handlePayment = async () => {
    if (!paymentMethod) return;

    setIsProcessing(true);

    if (paymentMethod === 'stripe') {
      window.open('https://stripe.com/payments', '_blank');
    } else if (paymentMethod === 'paypal') {
      window.open('https://www.paypal.com/signin', '_blank');
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    const updatedStudent = {
      ...student,
      paymentStatus: 'completed' as const,
      paymentMethod
    };

    onPaymentComplete(updatedStudent, paymentMethod);
    setIsProcessing(false);
  };

  if (!selectedPackage) {
    return <div>Package not found</div>;
  }

  return (
    <>
      <header className="mystical-header">
        <nav className="mystical-nav">
          <Logo size="medium" />
        </nav>
      </header>

      <section className="mystical-landing" style={{ paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh' }}>
        <div className="mystical-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05))',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  marginBottom: '20px'
                }}
              >
                <Shield size={20} style={{ color: '#D4AF37' }} />
                <span style={{ color: '#D4AF37', fontSize: '0.9rem', fontWeight: 600 }}>Paiement 100% sécurisé</span>
              </motion.div>
              <h2 style={{ color: '#E8E8E8', fontSize: '2.5rem', fontWeight: 700, marginBottom: '10px' }}>
                Finalisez votre inscription
              </h2>
              <p style={{ color: '#A8A8A8', fontSize: '1.1rem' }}>Choisissez votre méthode de paiement préférée</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '40px', maxWidth: '1100px', margin: '0 auto', alignItems: 'start' }}>
              <motion.div
                style={{
                  background: 'rgba(30, 30, 40, 0.8)',
                  backdropFilter: 'blur(20px)',
                  padding: '40px',
                  borderRadius: '20px',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  position: 'sticky',
                  top: '120px'
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '30px',
                  paddingBottom: '20px',
                  borderBottom: '1px solid rgba(212, 175, 55, 0.15)'
                }}>
                  <Zap size={24} style={{ color: '#D4AF37' }} />
                  <h3 style={{ color: '#E8E8E8', margin: 0, fontSize: '1.4rem', fontWeight: 600 }}>Récapitulatif</h3>
                </div>

                <div style={{ marginBottom: '25px' }}>
                  <p style={{ color: '#808080', fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Pack Sélectionné</p>
                  <p style={{ color: '#D4AF37', fontWeight: 700, fontSize: '1.5rem', marginBottom: '8px' }}>
                    {selectedPackage.name}
                  </p>
                  <p style={{ color: '#B0B0B0', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {selectedPackage.description}
                  </p>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05))',
                  padding: '25px',
                  borderRadius: '15px',
                  marginBottom: '25px',
                  border: '1px solid rgba(212, 175, 55, 0.2)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ color: '#E8E8E8', fontSize: '3rem', fontWeight: 800, lineHeight: 1 }}>
                      €{selectedPackage.price}
                    </span>
                    <span style={{ color: '#A8A8A8', fontSize: '1.1rem', fontWeight: 500 }}>/mois</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} style={{ color: '#4CAF50' }} />
                    <span style={{ color: '#B0B0B0', fontSize: '0.85rem' }}>Résiliable à tout moment</span>
                  </div>
                </div>

                <div style={{
                  paddingTop: '25px',
                  borderTop: '1px solid rgba(212, 175, 55, 0.15)'
                }}>
                  <p style={{ color: '#808080', fontSize: '0.85rem', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Informations</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#A8A8A8', fontSize: '0.9rem' }}>Étudiant</span>
                      <span style={{ color: '#E8E8E8', fontSize: '0.9rem', fontWeight: 600 }}>{student.name}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#A8A8A8', fontSize: '0.9rem' }}>Email</span>
                      <span style={{ color: '#E8E8E8', fontSize: '0.9rem', fontWeight: 600 }}>{student.email}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#A8A8A8', fontSize: '0.9rem' }}>Pays</span>
                      <span style={{ color: '#E8E8E8', fontSize: '0.9rem', fontWeight: 600 }}>{student.country}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '30px'
                }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div>
                  <h3 style={{ color: '#E8E8E8', marginBottom: '25px', fontSize: '1.3rem', fontWeight: 600 }}>Choisissez votre méthode de paiement</h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <motion.div
                      onClick={() => setPaymentMethod('stripe')}
                      style={{
                        background: paymentMethod === 'stripe'
                          ? 'linear-gradient(135deg, rgba(98, 75, 255, 0.15), rgba(98, 75, 255, 0.05))'
                          : 'rgba(30, 30, 40, 0.6)',
                        backdropFilter: 'blur(20px)',
                        padding: '30px',
                        borderRadius: '16px',
                        border: paymentMethod === 'stripe'
                          ? '2px solid rgba(98, 75, 255, 0.5)'
                          : '2px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease'
                      }}
                      whileHover={{
                        scale: 1.02,
                        borderColor: 'rgba(98, 75, 255, 0.5)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <AnimatePresence>
                        {paymentMethod === 'stripe' && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            style={{
                              position: 'absolute',
                              top: '15px',
                              right: '15px',
                              background: 'linear-gradient(135deg, #624BFF, #4834DF)',
                              borderRadius: '50%',
                              padding: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <CheckCircle2 size={20} style={{ color: '#FFF' }} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{
                          width: '70px',
                          height: '70px',
                          background: 'linear-gradient(135deg, #624BFF, #4834DF)',
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <CreditCard size={32} style={{ color: '#FFF' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ color: '#E8E8E8', marginBottom: '8px', fontSize: '1.3rem', fontWeight: 700 }}>Carte Bancaire</h4>
                          <p style={{ color: '#A8A8A8', fontSize: '0.9rem', marginBottom: '8px' }}>Paiement sécurisé par Stripe</p>
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              color: '#B0B0B0',
                              fontWeight: 600
                            }}>VISA</span>
                            <span style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              color: '#B0B0B0',
                              fontWeight: 600
                            }}>Mastercard</span>
                            <span style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              color: '#B0B0B0',
                              fontWeight: 600
                            }}>AMEX</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      onClick={() => setPaymentMethod('paypal')}
                      style={{
                        background: paymentMethod === 'paypal'
                          ? 'linear-gradient(135deg, rgba(0, 112, 240, 0.15), rgba(0, 112, 240, 0.05))'
                          : 'rgba(30, 30, 40, 0.6)',
                        backdropFilter: 'blur(20px)',
                        padding: '30px',
                        borderRadius: '16px',
                        border: paymentMethod === 'paypal'
                          ? '2px solid rgba(0, 112, 240, 0.5)'
                          : '2px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease'
                      }}
                      whileHover={{
                        scale: 1.02,
                        borderColor: 'rgba(0, 112, 240, 0.5)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <AnimatePresence>
                        {paymentMethod === 'paypal' && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            style={{
                              position: 'absolute',
                              top: '15px',
                              right: '15px',
                              background: 'linear-gradient(135deg, #0070F0, #003087)',
                              borderRadius: '50%',
                              padding: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <CheckCircle2 size={20} style={{ color: '#FFF' }} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{
                          width: '70px',
                          height: '70px',
                          background: 'linear-gradient(135deg, #0070F0, #003087)',
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          fontSize: '1.8rem',
                          fontWeight: 800,
                          color: '#FFF',
                          fontFamily: 'sans-serif'
                        }}>
                          P
                        </div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ color: '#E8E8E8', marginBottom: '8px', fontSize: '1.3rem', fontWeight: 700 }}>PayPal</h4>
                          <p style={{ color: '#A8A8A8', fontSize: '0.9rem', marginBottom: '8px' }}>Paiement rapide et sécurisé</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Lock size={14} style={{ color: '#4CAF50' }} />
                            <span style={{ fontSize: '0.8rem', color: '#4CAF50', fontWeight: 600 }}>Protection acheteur incluse</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                <motion.button
                  onClick={handlePayment}
                  disabled={!paymentMethod || isProcessing}
                  style={{
                    width: '100%',
                    padding: '20px',
                    background: paymentMethod
                      ? 'linear-gradient(135deg, #D4AF37, #F4C430)'
                      : 'rgba(100, 100, 100, 0.3)',
                    border: 'none',
                    borderRadius: '14px',
                    color: paymentMethod ? '#1A1A1A' : '#606060',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    cursor: paymentMethod && !isProcessing ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    boxShadow: paymentMethod ? '0 10px 30px rgba(212, 175, 55, 0.3)' : 'none'
                  }}
                  whileHover={paymentMethod && !isProcessing ? {
                    scale: 1.02,
                    boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)'
                  } : {}}
                  whileTap={paymentMethod && !isProcessing ? { scale: 0.98 } : {}}
                >
                  {isProcessing ? (
                    <>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: '3px solid rgba(0, 0, 0, 0.3)',
                        borderTop: '3px solid #1A1A1A',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }} />
                      Redirection en cours...
                    </>
                  ) : (
                    <>
                      <Lock size={20} />
                      {paymentMethod
                        ? `Procéder au paiement - €${selectedPackage.price}/mois`
                        : 'Sélectionnez une méthode de paiement'
                      }
                      {paymentMethod && <ArrowRight size={20} />}
                    </>
                  )}
                </motion.button>

                <div style={{
                  background: 'rgba(30, 30, 40, 0.4)',
                  backdropFilter: 'blur(10px)',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <Shield size={18} style={{ color: '#4CAF50' }} />
                    <span style={{ color: '#E8E8E8', fontSize: '0.9rem', fontWeight: 600 }}>Garanties de sécurité</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={14} style={{ color: '#4CAF50' }} />
                      <span style={{ color: '#A8A8A8', fontSize: '0.8rem' }}>Cryptage SSL</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={14} style={{ color: '#4CAF50' }} />
                      <span style={{ color: '#A8A8A8', fontSize: '0.8rem' }}>Données protégées</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={14} style={{ color: '#4CAF50' }} />
                      <span style={{ color: '#A8A8A8', fontSize: '0.8rem' }}>PCI-DSS</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={14} style={{ color: '#4CAF50' }} />
                      <span style={{ color: '#A8A8A8', fontSize: '0.8rem' }}>Résiliation libre</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
