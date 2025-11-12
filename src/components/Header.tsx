import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import styles from '../styles/Header.module.scss';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Link to="/">My Portfolio</Link>
        </div>
        <ul className={styles.navList}>
          <li><Link to="/">Главная</Link></li>
          <li><Link to="/about">Обо мне</Link></li>
          <li><Link to="/projects">Проекты</Link></li>
          <li><Link to="/contact">Контакты</Link></li>
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;
