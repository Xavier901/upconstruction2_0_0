// src/hooks/useIsotope.js
import { useEffect } from 'react';

const useIsotope = (dependencies = []) => {
  useEffect(() => {
    const initIsotope = () => {
      if (window.Isotope && document.querySelector('.isotope-container')) {
        const grid = document.querySelector('.isotope-container');
        // Destroy existing instance if any
        if (grid.isotope) {
          grid.isotope.destroy();
        }
        
        new window.Isotope(grid, {
          itemSelector: '.isotope-item',
          layoutMode: 'masonry',
          masonry: {
            columnWidth: '.isotope-item'
          },
          transitionDuration: '0.4s'
        });
      }
    };

    // Initialize on load
    const timeoutId = setTimeout(initIsotope, 100);
    
    // Re-initialize when window resizes
    window.addEventListener('resize', initIsotope);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', initIsotope);
      
      // Cleanup Isotope instance
      const grid = document.querySelector('.isotope-container');
      if (grid && grid.isotope) {
        grid.isotope.destroy();
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

export default useIsotope;