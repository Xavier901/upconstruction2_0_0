import { useEffect } from 'react';

const useGLightbox = () => {
  useEffect(() => {
    let lightbox;
    
    const initGLightbox = () => {
      if (window.GLightbox) {
        lightbox = window.GLightbox({
          selector: '.glightbox',
          touchNavigation: true,
          loop: true,
          autoplayVideos: true
        });
      }
    };

    // Initialize with a small delay to ensure DOM is ready
    const timeoutId = setTimeout(initGLightbox, 100);

    return () => {
      clearTimeout(timeoutId);
      if (lightbox) {
        lightbox.destroy();
      }
    };
  }, []);
};

export default useGLightbox;