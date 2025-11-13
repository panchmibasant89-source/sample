import { motion } from 'framer-motion';

interface Shape {
  id: number;
  type: 'circle' | 'square' | 'triangle';
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

const AnimatedBackground = ({ color = 'primary' }: { color?: string }) => {
  const shapes: Shape[] = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    type: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)] as Shape['type'],
    size: Math.random() * 80 + 40,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: Math.random() * 10 + 15,
  }));

  const renderShape = (shape: Shape) => {
    const baseClasses = `absolute opacity-10`;

    switch (shape.type) {
      case 'circle':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses} rounded-full bg-gradient-to-br from-${color}-300 to-${color}-500`}
            style={{
              width: shape.size,
              height: shape.size,
              left: `${shape.x}%`,
              top: `${shape.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      case 'square':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses} bg-gradient-to-br from-${color}-400 to-${color}-600`}
            style={{
              width: shape.size,
              height: shape.size,
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              borderRadius: '20%',
            }}
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
              rotate: [0, -90, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      case 'triangle':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses}`}
            style={{
              width: 0,
              height: 0,
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              borderLeft: `${shape.size / 2}px solid transparent`,
              borderRight: `${shape.size / 2}px solid transparent`,
              borderBottom: `${shape.size}px solid rgba(14, 165, 233, 0.3)`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              rotate: [0, 120, 240, 360],
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(renderShape)}
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-white/80" />
    </div>
  );
};

export default AnimatedBackground;
