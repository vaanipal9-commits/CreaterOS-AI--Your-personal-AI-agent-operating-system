import { useEffect, useState } from 'react';

interface Meteor {
  id: number;
  left: string;
  delay: string;
  duration: string;
}

export default function Meteors() {
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    const newMeteors: Meteor[] = [];
    for (let i = 0; i < 10; i++) {
      newMeteors.push({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${3 + Math.random() * 4}s`,
      });
    }
    setMeteors(newMeteors);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {meteors.map((m) => (
        <div
          key={m.id}
          className="meteor"
          style={{
            left: m.left,
            top: '-10px',
            animationDelay: m.delay,
            animationDuration: m.duration,
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
}
