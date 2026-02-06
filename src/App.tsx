import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/mystical.css';
import { PageType, Student } from './types/mystical';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import PackagesPage from './pages/PackagesPage';
import PaymentPage from './pages/PaymentPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [loggedInStudent, setLoggedInStudent] = useState<Student | null>(null);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
  };

  const handleRegister = (student: Student) => {
    setLoggedInStudent(student);
    setCurrentPage('emailVerification');
  };

  const handleEmailVerified = (student: Student) => {
    setLoggedInStudent(student);
    setCurrentPage('packages');
  };

  const handlePackageSelect = (packageId: string) => {
    if (loggedInStudent) {
      const updated = { ...loggedInStudent, packageId };
      setLoggedInStudent(updated);
      setCurrentPage('payment');
    }
  };

  const handlePaymentComplete = (student: Student) => {
    setLoggedInStudent(student);
    setCurrentPage('dashboard');
  };

  const handleLogin = (student: Student) => {
    setLoggedInStudent(student);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setLoggedInStudent(null);
    setCurrentPage('landing');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="mystical-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageVariants}
          transition={{ duration: 0.4 }}
        >
          {currentPage === 'landing' && (
            <LandingPage onNavigate={handleNavigate} />
          )}
          {currentPage === 'register' && (
            <RegisterPage onRegister={handleRegister} onNavigate={handleNavigate} />
          )}
          {currentPage === 'emailVerification' && loggedInStudent && (
            <EmailVerificationPage
              student={loggedInStudent}
              onVerified={handleEmailVerified}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'packages' && loggedInStudent && (
            <PackagesPage
              student={loggedInStudent}
              onPackageSelect={handlePackageSelect}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'payment' && loggedInStudent && (
            <PaymentPage
              student={loggedInStudent}
              onPaymentComplete={handlePaymentComplete}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'dashboard' && loggedInStudent && loggedInStudent.paymentStatus === 'completed' && (
            <DashboardPage
              student={loggedInStudent}
              onLogout={handleLogout}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'login' && (
            <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
