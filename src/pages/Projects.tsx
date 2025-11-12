import React, { useState } from 'react';
import Carousel from '../components/Carousel';
import Modal from '../components/Modal';
import { projects } from '../data/projects';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import styles from '../styles/Projects.module.scss';

const Projects: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  const openModal = (project: any) => setSelectedProject(project);
  const closeModal = () => setSelectedProject(null);

  return (
    <section className={styles.projects}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ''}`} ref={ref}>
        <h2>Мои проекты</h2>
        <div className={styles.filters}>
          <button onClick={() => setFilter('all')}>Все</button>
          <button onClick={() => setFilter('React')}>React</button>
          <button onClick={() => setFilter('JavaScript')}>JavaScript</button>
          <button onClick={() => setFilter('CSS')}>CSS</button>
        </div>
        <Carousel projects={filteredProjects} onProjectClick={openModal} />
        {selectedProject && <Modal project={selectedProject} onClose={closeModal} />}
      </div>
    </section>
  );
};

export default Projects;
