import React from 'react';
import { useTheme } from '../hooks/useTheme';
import styles from '../styles/ThemeToggle.module.scss';

const ThemeToggle: React.FC = () => {
  const { toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className={styles.toggle}>
      Переключить тему
    </button>
  );
};

export default ThemeToggle;
