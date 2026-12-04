import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    let hideTimeout;

    const loadInterval = setInterval(() => {
      current += Math.random() * 15 + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(loadInterval);
        hideTimeout = setTimeout(() => setHidden(true), 400);
      }
      setProgress(current);
    }, 150);

    return () => {
      clearInterval(loadInterval);
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <div className={`loader${hidden ? ' hidden' : ''}`} id="loader">
      <div className="loader-content">
        <div className="loader-logo">
          LU<span>VIA</span>
        </div>
        <div className="loader-bar">
          <div
            className="loader-progress"
            id="loaderProgress"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="loader-tagline">Luxury Redefined.</p>
      </div>
    </div>
  );
}
