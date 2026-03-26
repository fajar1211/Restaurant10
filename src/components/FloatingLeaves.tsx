import { useEffect, useState } from "react";

interface Leaf {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

const FloatingLeaves = () => {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const generated: Leaf[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 15 + Math.random() * 10,
      size: 12 + Math.random() * 16,
      opacity: 0.3 + Math.random() * 0.4,
    }));
    setLeaves(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute animate-drift"
          style={{
            left: `${leaf.left}%`,
            top: "-20px",
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${leaf.duration}s`,
            opacity: leaf.opacity,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size * 1.5}
            viewBox="0 0 24 36"
            fill="none"
            className="animate-sway"
            style={{ animationDelay: `${leaf.delay * 0.5}s` }}
          >
            <path
              d="M12 0C12 0 4 8 4 18C4 28 12 36 12 36C12 36 20 28 20 18C20 8 12 0 12 0Z"
              fill="hsl(var(--emerald) / 0.6)"
            />
            <line x1="12" y1="4" x2="12" y2="32" stroke="hsl(var(--emerald) / 0.3)" strokeWidth="0.5" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FloatingLeaves;
