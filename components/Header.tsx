'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-[1000] px-6 md:px-24 py-8 
                       bg-black/95 backdrop-blur-[20px]
                       border-b border-gold/20 shadow-[0_5px_30px_rgba(212,175,55,0.1)]">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-gradient-to-br from-gold to-gold-light 
                          animate-shimmer"
               style={{
                 clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)'
               }}
          />
          <span className="text-3xl md:text-4xl tracking-[4px] font-serif
                          gold-gradient animate-gold-flow font-normal">
            ELITE BET
          </span>
        </div>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          <Link 
            href="#features" 
            className="text-xs tracking-[3px] uppercase font-medium
                       text-gray-200 hover:text-gold transition-colors duration-300
                       relative py-2"
          >
            Преимущества
          </Link>
          <Link 
            href="#vip" 
            className="text-xs tracking-[3px] uppercase font-medium
                       text-gray-200 hover:text-gold transition-colors duration-300
                       relative py-2"
          >
            VIP клуб
          </Link>
          <Link 
            href="#contact" 
            className="text-xs tracking-[3px] uppercase font-medium
                       text-gray-200 hover:text-gold transition-colors duration-300
                       relative py-2"
          >
            Контакт
          </Link>
        </nav>
      </div>
    </header>
  )
}
