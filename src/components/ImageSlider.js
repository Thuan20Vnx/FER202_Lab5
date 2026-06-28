import { useState } from 'react';
import { slideImages } from '../data/sliderData';
import './ImageSlider.css';

function ImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slideImages[activeIndex];

  return (
    <div className="image-slider">
      <div className="slider-main">
        <img src={process.env.PUBLIC_URL + '/' + activeSlide.image} alt={activeSlide.alt} />
      </div>
      <div className="slider-thumbnails">
        {slideImages.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`thumbnail-btn ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show slide ${slide.id}`}
          >
            <img
              src={process.env.PUBLIC_URL + '/' + (slide.thumbnail || slide.image)}
              alt={slide.alt}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;
