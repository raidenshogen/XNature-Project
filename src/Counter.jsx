import React, { useEffect } from 'react';
import './Counter.css';

function Counter() {
    useEffect(() => {
      const counters = document.querySelectorAll('span[data-count]');
      const speed = 2000; // Duration of the count-up animation (in milliseconds)
      const delay = 2000; // Delay before starting the count-up (in milliseconds)
  
      const startCountUp = (element) => {
        let start = 0;
        const target = parseInt(element.getAttribute('data-count'), 10);
        const stepTime = Math.max(1, Math.floor(speed / target));
        const increment = Math.floor(target / (speed / stepTime));
  
        const interval = setInterval(() => {
          start += increment;
          element.textContent = Math.min(start, target);
  
          if (start >= target) {
            clearInterval(interval);
          }
        }, stepTime);
      };
  
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                entry.target.querySelectorAll('span[data-count]').forEach((counter) => {
                  counter.textContent = '0'; // Reset to 0
                  startCountUp(counter); // Start counting up
                });
              }, delay); // Add a 2-second delay before starting the count-up
            }
          });
        },
        { threshold: 0.5 } // Trigger when 50% of the element is visible
      );
  
      const countersContainer = document.querySelector('.counters');
      if (countersContainer) {
        observer.observe(countersContainer); // Observe the parent container
      }
  
      return () => {
        if (countersContainer) {
          observer.unobserve(countersContainer); // Clean up on unmount
        }
      };
    }, []);

  return (
    <>
      <div style={{ marginTop: '28rem' }}></div>
      <div className="counters">
        <div>
          <div className="img"></div>
          <div className="counter">
            <h1>
              <span data-count="100">0</span>
            </h1>
            <h3>Clients</h3>
          </div>
          <div className="counter">
            <h1>
              <span data-count="50">0</span>+
            </h1>
            <h3>Trips in Year</h3>
          </div>
          <div className="counter">
            <h1>
              <span data-count="80">0</span>%
            </h1>
            <h3>Satisfaction</h3>
          </div>
          <div className="counter">
            <h1>
              <span data-count="25">0</span>+
            </h1>
            <h3>Collaboration</h3>
          </div>
        </div>
      </div>
      <div style={{ marginBottom: '28rem' }}></div>
    </>
  );
}

export default Counter;