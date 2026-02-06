import { motion } from 'framer-motion';

interface LogoProps {
  onClick?: () => void;
  size?: 'small' | 'medium' | 'large';
}

export default function Logo({ onClick, size = 'medium' }: LogoProps) {
  const sizes = {
    small: { img: '50px', title: '1rem', subtitle: '0.55rem' },
    medium: { img: '65px', title: '1.3rem', subtitle: '0.65rem' },
    large: { img: '80px', title: '1.6rem', subtitle: '0.75rem' }
  };

  const currentSize = sizes[size];

  return (
    <motion.button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        padding: 0
      }}
      whileHover={onClick ? { scale: 1.03 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
    >
      <img
        src="https://horizons-cdn.hostinger.com/5dd082c4-8386-4ff2-b7e9-8407eeba777b/2218098ab2c6ac491efa407df6650a3a.png"
        alt="MK5 Logo"
        style={{
          height: currentSize.img,
          width: 'auto',
          objectFit: 'contain'
        }}
      />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        gap: '2px'
      }}>
        <span style={{
          fontSize: currentSize.title,
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '1px',
          lineHeight: '1'
        }}>
          PRORASCIENCE
        </span>
        <span style={{
          fontSize: currentSize.subtitle,
          color: '#A8A8A8',
          letterSpacing: '2px',
          fontWeight: 500,
          textTransform: 'uppercase'
        }}>
          ACADEMY
        </span>
      </div>
    </motion.button>
  );
}
