import React from 'react';
import styles from '../styles/Footer.module.scss';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; 2025 My Portfolio. All rights reserved.</p>
        <div className={styles.social}>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
