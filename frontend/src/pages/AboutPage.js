import React, { useEffect, useRef } from 'react';

const AboutPage = () => {
  const playerRef = useRef(null);
  const obstacleRef = useRef(null);
  const isGameStartedRef = useRef(false);

  const handleGameClick = () => {
    if (!isGameStartedRef.current) {
      startGame();
    } else {
      jump();
    }
  };

  const startGame = () => {
    isGameStartedRef.current = true;
    if (obstacleRef.current) {
      obstacleRef.current.classList.add('move-obstacle');
    }
  };

  const jump = () => {
    if (playerRef.current && !playerRef.current.classList.contains('jump')) {
      playerRef.current.classList.add('jump');
      setTimeout(() => {
        if (playerRef.current) {
          playerRef.current.classList.remove('jump');
        }
      }, 500);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!isGameStartedRef.current) startGame();
        jump();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    const gameLoop = setInterval(() => {
      if (!isGameStartedRef.current) return;
      if (!playerRef.current || !obstacleRef.current) return;

      const pBottom = parseInt(window.getComputedStyle(playerRef.current).getPropertyValue('bottom'));
      const oLeft = obstacleRef.current.offsetLeft;

      if (oLeft < 90 && oLeft > 50 && pBottom <= 30) {
        isGameStartedRef.current = false;
        obstacleRef.current.classList.remove('move-obstacle');
        alert('Game Over! Watch the road!');
      }
    }, 10);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearInterval(gameLoop);
    };
  }, []);

  return (
    <div>
      <section>
        <h2>The Mobile Revolution</h2>
        <p>I started <b>Big Boys Photography</b> because I noticed a gap in the car scene. Everyone had expensive cameras, but nobody was pushing the limits of the devices we carry every day.</p>
        <img src="/images/IMG_0602.JPEG" style={{ width: '35%', margin: '20px 0', borderRadius: '8px' }} alt="Mobile Revolution" />
        <blockquote style={{ borderLeft: '4px solid var(--main-red)', paddingLeft: '15px', fontStyle: 'italic', color: '#555' }}>
          <b>"The best camera is the one that's with you."</b> — Chase Jarvis
        </blockquote>
      </section>

      <section>
        <h2>Baguio Drift: Mini Game</h2>
        <p>Click the game area or press <b>Space</b> to start and jump!</p>
        <div id="game-container" onClick={handleGameClick}>
          <div id="player" ref={playerRef}>🏎️</div>
          <div id="obstacle" ref={obstacleRef}>🚧</div>
        </div>
      </section>

      <section>
        <h3>Our Journey</h3>
        <ol style={{ paddingLeft: '20px', lineHeight: '2' }}>
          <li>2024: Started as a hobbyist Instagram page.</li>
          <li>2025: Partnered with local Baguio car enthusiasts.</li>
          <li>2026: Launched the Mobile Masterclass series.</li>
        </ol>
      </section>

      <section>
        <h2>Our Story</h2>
        <p>Big Boys Photography began as a passion project among friends who shared a love for high-performance vehicles and mobile technology. While traditional photographers were lugging around heavy gear, we realized that the best camera is the one you always have in your pocket.</p>
        <p style={{ marginTop: '15px' }}>Founded in 2024, our collective has grown into a dedicated resource for the local automotive community. We believe that photography should be accessible to everyone. By leveraging mobile computational photography, we teach others how to utilize depth control, RAW color grading, and wide-angle lenses to achieve professional results.</p>
        <p style={{ marginTop: '15px' }}>Based in the heart of the Cordilleras, we are inspired by the winding mountain roads and the resilient spirit of the car owners we meet. We treat every vehicle like a legend, ensuring its story is told through high-contrast, high-impact imagery.</p>
      </section>
    </div>
  );
};

export default AboutPage;
