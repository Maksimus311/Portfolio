import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from '../styles/Carousel.module.scss';

interface CarouselProps {
  projects: Array<{
    id: number;
    title: string;
    description: string;
    image: string;
    link: string;
    category: string;
  }>;
  onProjectClick: (project: any) => void;
}

const Carousel: React.FC<CarouselProps> = ({ projects, onProjectClick }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className={styles.carousel}>
      <Slider {...settings}>
        {projects.map((project) => (
          <div key={project.id} className={styles.slide} onClick={() => onProjectClick(project)}>
            <img src={project.image} alt={project.title} />
            <h4>{project.title}</h4>
            <p>{project.description.slice(0, 100)}...</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
