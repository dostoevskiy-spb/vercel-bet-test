'use client'

export default function GoldParticles() {
  const dollars = Array.from({ length: 10 }, (_, i) => i)
  
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[1] overflow-hidden">
      {dollars.map((i) => (
        <div
          key={i}
          className="absolute w-20 h-9 bg-gradient-to-br from-[#85bb65] to-[#6b9d54] 
                     border-2 border-[#2d5016] rounded opacity-25 
                     flex items-center justify-center font-bold text-[#2d5016] text-lg
                     shadow-[0_2px_10px_rgba(133,187,101,0.3)]"
          style={{
            left: `${(i + 1) * 10 - 5}%`,
            animation: `fall ${15 + i * 0.5}s linear ${i * 0.5}s infinite`,
            width: `${70 + (i % 3) * 10}px`,
          }}
        >
          $
        </div>
      ))}
      <style jsx>{`
        @keyframes fall {
          0% {
            top: -10%;
            transform: translateX(0) rotate(0deg);
          }
          50% {
            transform: translateX(20px) rotate(180deg);
          }
          100% {
            top: 110%;
            transform: translateX(0) rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}
