import { useEffect, useState } from 'react';

const messages = [
  '🔧 Demək olar ki, hazırdır...',
  '⏳ Hazırlanır...',
  '🕐 Gözləyin, zəhmət olmasa...',
  '🚀 Sistem işə düşür...',
  '📡 Serverlə əlaqə qurulur...'
];

const Loading = ({ loadingMessage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(msgInterval);
  }, []);

  return (
    <div className="w-full h-screen bg-olive-900 flex items-center justify-center absolute top-0 left-0 z-[100]">
      <div className="relative w-[700px] h-[450px] rounded-md overflow-hidden">
        {/* Fırlanan xətt kvadrat boyunca */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-[4px] bg-olive-300 animate-top" />
          <div className="absolute top-0 right-0 w-[4px] h-full bg-olive-400 animate-right" />
          <div className="absolute bottom-0 right-0 w-full h-[4px] bg-olive-500 animate-bottom" />
          <div className="absolute bottom-0 left-0 w-[4px] h-full bg-olive-600 animate-left" />
        </div>

        {/* Mesajlar kvadratın içində ortalanmış */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-olive-100 text-xl font-semibold animate-fade">
            {loadingMessage || 'Yüklənir...'}
          </span>
          <span className="text-olive-300 text-lg mt-2 animate-fade-slow">
            {messages[currentIndex]}
          </span>
        </div>
      </div>

      {/* CSS animasiyalar */}
      <style>
        {`
          @keyframes fade {
            0%, 100% { opacity: 0; transform: scale(0.95); }
            50% { opacity: 1; transform: scale(1); }
          }

          @keyframes fade-slow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }

          @keyframes top {
            0% { transform: translateX(-100%); }
            25% { transform: translateX(0); }
            100% { transform: translateX(0); }
          }

          @keyframes right {
            25% { transform: translateY(-100%); }
            50% { transform: translateY(0); }
            100% { transform: translateY(0); }
          }

          @keyframes bottom {
            50% { transform: translateX(100%); }
            75% { transform: translateX(0); }
            100% { transform: translateX(0); }
          }

          @keyframes left {
            75% { transform: translateY(100%); }
            100% { transform: translateY(0); }
          }

          .animate-top {
            animation: top 4s linear infinite;
          }

          .animate-right {
            animation: right 4s linear infinite;
          }

          .animate-bottom {
            animation: bottom 4s linear infinite;
          }

          .animate-left {
            animation: left 4s linear infinite;
          }

          .animate-fade {
            animation: fade 2.5s ease-in-out infinite;
          }

          .animate-fade-slow {
            animation: fade-slow 3s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Loading;
