import { useEffect, useMemo, useState } from "react";

const AnimatedBackground = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Generate stars once
  const stars = useMemo(
    () =>
      Array.from({ length: 35 }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        opacity: 0.2 + Math.random() * 0.8,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050505]">

      {/* Main Aurora */}
      <div
        className="absolute h-[700px] w-[700px] rounded-full blur-[180px] opacity-25 animate-aurora"
        style={{
          background: "#EF5D12",
          left: `calc(50% - 350px + ${mouse.x}px)`,
          top: `calc(45% - 350px + ${mouse.y}px)`,
        }}
      />

      {/* Secondary Glow */}
      <div
        className="absolute h-[450px] w-[450px] rounded-full blur-[150px] opacity-15 animate-aurora2"
        style={{
          background: "#ff8a3d",
          right: "-100px",
          top: "-80px",
        }}
      />

      {/* Stars */}
      {stars.map((star, index) => (
        <span
          key={index}
          className="absolute h-[2px] w-[2px] rounded-full bg-white animate-twinkle"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;