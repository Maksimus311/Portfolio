import React from 'react';
import styles from '../styles/Modal.module.scss';

interface ModalProps {
  project: {
    id: number;
    title: string;
    description: string;
    image: string;
    link: string;
    category: string;
  };
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ project, onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>×</button>
        <img src={project.image} alt={project.title} className={styles.image} />
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p><strong>Категория:</strong> {project.category}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer">Посмотреть проект</a>
      </div>
    </div>
  );
};

export default Modal;
