import React from 'react';
import styles from '../styles/Contact.module.scss'; 

const Contact: React.FC = () => {
  return (
    <div className={styles.contactContainer}>
      <div className={styles.contactHeader}> {/* Этот контейнер для заголовка и параграфа */}
        <h2>Контакты</h2>
        <p>Свяжитесь со мной удобным способом:</p>
      </div>
      
      <div className={styles.contactInfo}>
        <p><strong>Телефон:</strong> <a href="tel:+1234567890">+7 (926) 506-90-90</a></p> 
        <p><strong>Email:</strong> <a href="mailto:your.email@example.com">bulka2201@bk.ru</a></p> 
        
        {/* Секция "Связь" с иконками соцсетей в столбик */}
        <div className={styles.socialLinks}>
          <p><strong>Связь:</strong></p>
          <div className={styles.linksContainer}>
            <a href="https://t.me/@Zubkov_Max" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <img src="/images/telegram.png" alt="Telegram" className={styles.icon} />
            </a>
            <a href="https://wa.me/89265069090" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <img src="/images/WhatsApp.png" alt="WhatsApp" className={styles.icon} />
            </a>
            <a href="https://github.com/Maximus311" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <img src="/images/GitHub.png" alt="GitHub" className={styles.icon} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;






