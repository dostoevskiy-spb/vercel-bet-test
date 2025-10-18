'use client'

import { Zap, Target, Shield } from 'lucide-react'
import { useTelegram } from '@/hooks/useTelegram'

export default function Hero() {
  const { user, openTelegramLink } = useTelegram()
  
  const handleJoin = () => {
    // Открываем канал в Telegram
    openTelegramLink('https://t.me/your_channel')
  }
  
  const features = [
    {
      icon: <Zap className="w-7 h-7" />,
      text: 'Выплаты за 60 секунд'
    },
    {
      icon: <Target className="w-7 h-7" />,
      text: 'Коэффициенты до 50.00'
    },
    {
      icon: <Shield className="w-7 h-7" />,
      text: 'Лицензия и безопасность'
    }
  ]
  
  return (
    <section className="pt-56 pb-36 px-6 md:px-24 min-h-screen flex items-center justify-center
                        bg-gradient-to-br from-gold/15 via-transparent to-transparent
                        relative">
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          background: 'radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.08), transparent 50%)'
        }}
      />
      
      <div className="max-w-4xl relative z-[2] text-center">
        {/* Label */}
        <div className="text-xs tracking-[5px] text-gold mb-8 uppercase font-bold">
          Эксклюзивно
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-[82px] mb-9 font-normal leading-[1.1] 
                       text-white font-serif">
          Ставки класса <span className="gold-gradient animate-gold-flow font-bold italic">люкс</span>
        </h1>
        
        {/* Description */}
        <p className="text-xl text-gray-300 mb-12 leading-relaxed font-light max-w-3xl mx-auto">
          Присоединяйтесь к элитному сообществу профессионалов. Персональный консьерж-сервис, 
          эксклюзивные условия и привилегии для тех, кто ценит безупречное качество.
        </p>
        
        {/* Features */}
        <div className="flex flex-wrap gap-8 mb-14 justify-center">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glass-effect flex flex-col items-center gap-4 
                         flex-1 min-w-[200px] max-w-[250px] px-5 py-6 rounded-2xl
                         transition-all duration-400 hover:-translate-y-1 
                         hover:border-gold/50 hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-gold/25 to-gold/10 
                             rounded-[14px] flex items-center justify-center
                             text-gold border border-gold/40">
                {feature.icon}
              </div>
              <div className="text-[15px] text-gray-300 font-medium text-center leading-snug">
                {feature.text}
              </div>
            </div>
          ))}
        </div>
        
        {/* Buttons */}
        <div className="flex flex-wrap gap-6 justify-center items-center">
          <button 
            onClick={handleJoin}
            className="relative px-16 md:px-20 py-6 
                       gold-gradient-bg text-black font-bold text-[15px] 
                       tracking-[3px] uppercase rounded transition-transform duration-400
                       hover:-translate-y-1 animate-aurora-pulse
                       overflow-hidden group"
          >
            <span className="relative z-[1]">Стать членом</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent 
                           via-white/30 to-transparent -translate-x-full 
                           group-hover:translate-x-full transition-transform duration-600" />
          </button>
          
          <a 
            href="#features"
            className="px-16 md:px-20 py-6 bg-transparent text-gold border-2 border-gold
                       font-bold text-[15px] tracking-[3px] uppercase rounded
                       transition-all duration-400 hover:border-gold-light hover:text-gold-light
                       hover:-translate-y-1 relative overflow-hidden group"
          >
            <span className="relative z-[1]">Узнать больше</span>
            <div className="absolute inset-0 bg-gold/10 -left-full group-hover:left-0 
                           transition-all duration-400" />
          </a>
        </div>
        
        {/* User greeting if logged in via Telegram */}
        {user && (
          <div className="mt-8 text-gold-light text-sm tracking-wider">
            Добро пожаловать, {user.first_name}! 👑
          </div>
        )}
      </div>
    </section>
  )
}
