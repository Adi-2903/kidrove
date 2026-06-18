import { Bot, Sparkles, Rocket } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Background glow effects */}
      <div className="glow-orb-primary top-10 left-1/4"></div>
      <div className="glow-orb-pink bottom-10 right-1/4"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-brand-teal/30 text-brand-teal mb-6 animate-pulse-subtle">
          <Sparkles className="w-4 h-4 text-brand-yellow" />
          <span className="text-sm font-semibold tracking-wider uppercase">SUMMER CAMP 2026</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Unleash Creativity with the <br />
          <span className="bg-gradient-to-r from-brand-teal via-brand-primary to-brand-pink bg-clip-text text-transparent drop-shadow-sm">
            AI & Robotics
          </span>{' '}
          Summer Workshop
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Embark on an exciting 4-week online adventure! Children aged 8–14 will build smart machines, master coding concepts, and learn how real Artificial Intelligence works.
        </p>

        {/* Buttons & Floating Icons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
          {/* Floating Robot Icon */}
          <div className="absolute -left-12 -top-12 hidden md:block animate-float">
            <Bot className="w-16 h-16 text-brand-teal drop-shadow-[0_0_15px_rgba(0,245,212,0.4)]" />
          </div>

          {/* Floating Rocket Icon */}
          <div className="absolute -right-12 -bottom-10 hidden md:block animate-float-delayed">
            <Rocket className="w-16 h-16 text-brand-pink drop-shadow-[0_0_15px_rgba(241,91,181,0.4)]" />
          </div>

          <a
            href="#register"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-secondary to-brand-pink hover:from-brand-pink hover:to-brand-secondary text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-brand-secondary/30 focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-offset-2 focus:ring-offset-brand-dark"
          >
            Enroll Now (Save 50%)
          </a>
          
          <a
            href="#details"
            className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold text-lg rounded-xl border border-slate-700 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
