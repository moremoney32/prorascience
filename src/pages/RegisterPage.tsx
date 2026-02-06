import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageType, Student } from '../types/mystical';
import { mockStudents } from '../data/mysticalData';
import { AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';

interface RegisterPageProps {
  onRegister: (student: Student) => void;
  onNavigate: (page: PageType) => void;
}

export default function RegisterPage({ onRegister, onNavigate }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    photo: ''
  });

  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.country || !formData.photo) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    const emailExists = mockStudents.some(s => s.email.toLowerCase() === formData.email.toLowerCase());
    if (emailExists) {
      setError('Cet email est déjà utilisé. Veuillez utiliser une autre adresse email.');
      return;
    }

    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      country: formData.country,
      photo: photoPreview || formData.photo,
      packageId: '',
      enrolledAt: new Date()
    };

    onRegister(newStudent);
  };

  return (
    <div style={{
      minHeight: '100vh',
      height: '100vh',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0A0E12 0%, #1a1a2e 50%, #16213e 100%)',
      position: 'relative'
    }}>
      {[...Array(60)].map((_, i) => (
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

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        height: '100vh',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        {/* LEFT SIDE - LOGO & BRANDING */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '30px 40px',
            position: 'relative'
          }}
        >
          <motion.div
            style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: '25px' }}>
              <Logo size="large" />
            </div>

            <h1 style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: '10px',
              lineHeight: '1.2'
            }}>
              École de Métaphysique
            </h1>

            <div style={{
              width: '70px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #D4A574, transparent)',
              margin: '0 auto 20px'
            }} />

            <p style={{
              fontSize: '0.9rem',
              color: '#B8B8B8',
              lineHeight: '1.7',
              maxWidth: '380px',
              margin: '0 auto'
            }}>
              De la prophétie à la raison, de la raison à la science.
              <br />
              Rejoignez notre communauté et commencez votre voyage initiatique.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - FORM */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '30px 50px 30px 30px'
          }}
        >
          <div style={{
            background: 'rgba(30, 30, 40, 0.8)',
            backdropFilter: 'blur(20px)',
            borderRadius: '18px',
            padding: '30px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 15px 50px rgba(0, 0, 0, 0.5)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{
              fontSize: '1.6rem',
              fontWeight: 600,
              color: '#FFFFFF',
              marginBottom: '8px',
              textAlign: 'center'
            }}>
              Inscription
            </h2>
            <p style={{
              fontSize: '0.85rem',
              color: '#B8B8B8',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              Créez votre compte pour accéder aux formations
            </p>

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
                      padding: '14px',
                      borderRadius: '10px',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <AlertCircle size={18} />
                    <span style={{ fontSize: '0.85rem' }}>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div style={{ marginBottom: '15px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  color: '#D4A574',
                  marginBottom: '6px',
                  fontWeight: 500
                }}>
                  Nom Complet
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.borderColor = '#D4A574';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  color: '#D4A574',
                  marginBottom: '6px',
                  fontWeight: 500
                }}>
                  Adresse Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.borderColor = '#D4A574';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  color: '#D4A574',
                  marginBottom: '6px',
                  fontWeight: 500
                }}>
                  Pays
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    color: formData.country ? '#FFF' : '#888',
                    fontSize: '0.9rem',
                    outline: 'none',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.borderColor = '#D4A574';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <option value="">Sélectionner votre pays</option>
                  <option value="Sénégal">Sénégal</option>
                  <option value="Ghana">Ghana</option>
                  <option value="Cameroun">Cameroun</option>
                  <option value="Mali">Mali</option>
                  <option value="Burkina Faso">Burkina Faso</option>
                  <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                  <option value="Bénin">Bénin</option>
                  <option value="Togo">Togo</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  color: '#D4A574',
                  marginBottom: '6px',
                  fontWeight: 500
                }}>
                  Photo de Profil
                </label>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    color: '#FFF',
                    fontSize: '0.85rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                />
                {photoPreview && (
                  <motion.img
                    src={photoPreview}
                    alt="Aperçu"
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '15px',
                      marginTop: '12px',
                      objectFit: 'cover',
                      border: '2px solid #D4A574',
                      display: 'block',
                      margin: '12px auto 0'
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>

              <motion.button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'linear-gradient(135deg, #D4A574 0%, #C79864 100%)',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#000',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(212, 165, 116, 0.3)'
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 6px 20px rgba(212, 165, 116, 0.5)'
                }}
                whileTap={{ scale: 0.98 }}
              >
                Continuer vers les Formations
              </motion.button>

              <p style={{
                textAlign: 'center',
                marginTop: '15px',
                fontSize: '0.85rem',
                color: '#B8B8B8'
              }}>
                Déjà inscrit?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#D4A574',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.85rem'
                  }}
                >
                  Se connecter
                </button>
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
