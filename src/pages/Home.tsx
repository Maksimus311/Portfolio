import React from 'react';
import styles from '../styles/Home.module.scss';

const Home: React.FC = () => {
  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <div className={styles.photoContainer}>
          <img src="/images/logo001.png" alt="" className={styles.photo} />
        </div>
        <div className={styles.text}>
          <h1>Привет, я Зубков Максим</h1>
          <p>Веб-разработчик с опытом в React, TypeScript, JavaScript, HTML5 и SCSS.</p>
          <a href="/projects" className={styles.cta}>Посмотреть проекты</a>
        </div>
      </div>
    </section>
  );
};

export default Home;
