import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
}

export function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);

  // Initialize particles
  useEffect(() => {
    const particleCount = 400; // Increased from 50 to 100 for more density
    const newParticles: Particle[] = [];
    
    // Only create particles in the top portion (Hero section - approximately first 100vh)
    const heroHeight = Math.min(window.innerHeight, 800);
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * heroHeight, // Restrict to Hero section
        size: Math.random() * 1 + 1, // Smaller particles: 1-2px (was 2-6px)
        speedX: (Math.random() - 0.5) * 0.3, // Slower movement
        speedY: (Math.random() - 0.5) * 0.3,
      });
    }
    
    setParticles(newParticles);
  }, []);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animate particles
  useEffect(() => {
    const heroHeight = Math.min(window.innerHeight, 800);
    
    const interval = setInterval(() => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) => {
          const dx = mousePosition.x - particle.x;
          const dy = mousePosition.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          let newX = particle.x + particle.speedX;
          let newY = particle.y + particle.speedY;
          
          // Only repel if mouse is in Hero section
          if (distance < 100 && mousePosition.y < heroHeight) {
            const force = (100 - distance) / 100;
            newX -= (dx / distance) * force * 2.5;
            newY -= (dy / distance) * force * 2.5;
          }

          // Keep particles within Hero section bounds
          if (newX < 0) newX = window.innerWidth;
          if (newX > window.innerWidth) newX = 0;
          if (newY < 0) newY = heroHeight;
          if (newY > heroHeight) newY = 0;

          return {
            ...particle,
            x: newX,
            y: newY,
          };
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, [mousePosition]);

  return (
    <div 
      className="fixed pointer-events-none overflow-hidden" 
      style={{ 
        zIndex: 1,
        top: 0,
        left: 0,
        right: 0,
        height: Math.min(window.innerHeight, 800) // Only cover Hero section
      }}
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            boxShadow: `0 0 ${particle.size * 2}px rgba(6, 182, 212, 0.6)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3], // Reduced opacity for subtlety
          }}
          transition={{
            // eslint-disable-next-line react-hooks/purity
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Mouse follower glow - only in Hero section */}
      {mousePosition.y < Math.min(window.innerHeight, 800) && (
        <motion.div
          className="absolute w-48 h-48 rounded-full blur-3xl bg-purple-500/15"
          animate={{
            x: mousePosition.x - 96,
            y: mousePosition.y - 96,
          }}
          transition={{
            type: 'spring',
            damping: 30,
            stiffness: 200,
          }}
        />
      )}
    </div>
  );
}
