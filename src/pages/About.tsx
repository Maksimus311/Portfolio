import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from '../styles/About.module.scss';

const About: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section className={styles.about}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ''}`} ref={ref}>
        <h2>Обо мне</h2>
        <p>Я Frontend-разработчик, специализирующийся на оптимизации пропроизводительности и создании интуитивных пользовательских интерфейсов. Мои навыки включают React, TypeScript, SCSS и многое другое.</p>
        <ul>
          <li>Опыт: 1+ лет</li>
          <li>- Языки программирования: HTML5, CSS3, JavaScript(ES6+), TypeScript</li>
          <li>- Фреймворки и библиотека: React.js, Next.js, Vue.js, Angular, Redux</li>
          <li>- Инструменты разработки: Git, GitHub, Webpack, npm</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
