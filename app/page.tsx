'use client'

import { useEffect, useState } from 'react'
import { Construction, Mail, Clock } from 'lucide-react'

export default function UnderConstructionPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    document.documentElement.classList.add('dark')
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 animate-gradient" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-2xl w-full text-center space-y-8 animate-fade-in">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl animate-pulse" />
            <div className="relative bg-card border border-border rounded-full p-6 shadow-2xl">
              <Construction className="w-12 h-12 text-accent animate-bounce-slow" />
            </div>
          </div>
        </div>

        {/* Main heading */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Site Yapım Aşamasında
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-accent to-primary mx-auto rounded-full" />
        </div>

        {/* Description */}
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
          Sitemiz şu anda geliştirilme aşamasındadır. Yakında sizlerle olacağız.
        </p>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-4 mt-12 max-w-lg mx-auto">
          <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:scale-105">
            <Clock className="w-8 h-8 text-accent mb-3 mx-auto" />
            <h3 className="font-semibold text-foreground mb-2">Çok Yakında</h3>
            <p className="text-sm text-muted-foreground">Yeni sitemiz çok yakında yayında olacak</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:scale-105">
            <Mail className="w-8 h-8 text-accent mb-3 mx-auto" />
            <h3 className="font-semibold text-foreground mb-2">İletişimde Kalın</h3>
            <p className="text-sm text-muted-foreground">Güncellemeler için bizi takip edin</p>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-12 space-y-3">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>İlerleme Durumu</span>
            <span className="text-accent font-semibold">Yapım Aşamasında</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-accent to-primary rounded-full animate-progress" style={{ width: '75%' }} />
          </div>
        </div>

        {/* Footer text */}
        <p className="text-sm text-muted-foreground/60 mt-12">
          Sorularınız için lütfen bizimle iletişime geçin
        </p>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
        .animate-gradient { animation: gradient 8s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .animate-progress { animation: progress 2s ease-out; }
      `}</style>
    </div>
  )
}
