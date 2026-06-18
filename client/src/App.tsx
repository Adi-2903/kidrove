import { useState } from 'react';
import Hero from './components/Hero';
import Details from './components/Details';
import Outcomes from './components/Outcomes';
import FAQ from './components/FAQ';
import Form from './components/Form';
import Testimonials from './components/Testimonials';
import Recommender from './components/Recommender';
import { Sparkles, Menu, X, ArrowUp } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-brand-orange selection:text-white">
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 w-full glass-card border-b border-slate-200/80 bg-white/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-orange to-brand-pink flex items-center justify-center shadow-md group-hover:rotate-6 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">
              Kid<span className="bg-gradient-to-r from-brand-orange to-brand-pink bg-clip-text text-transparent">rove</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#details" className="hover:text-brand-orange transition-colors">Details</a>
            <a href="#quiz" className="hover:text-brand-orange transition-colors">Track Finder</a>
            <a href="#outcomes" className="hover:text-brand-green transition-colors">Curriculum</a>
            <a href="#testimonials" className="hover:text-brand-pink transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-brand-pink transition-colors">FAQs</a>
            <a
              href="#register"
              className="px-5 py-2.5 bg-gradient-to-r from-brand-orange to-brand-pink hover:opacity-95 hover:shadow-md text-white rounded-lg transition-all transform hover:scale-[1.03]"
            >
              Enroll Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-lg px-4 py-6 space-y-4 text-center shadow-lg">
            <a
              href="#details"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-600 hover:text-brand-orange py-2"
            >
              Details
            </a>
            <a
              href="#quiz"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-600 hover:text-brand-orange py-2"
            >
              Track Finder
            </a>
            <a
              href="#outcomes"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-600 hover:text-brand-green py-2"
            >
              Curriculum
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-600 hover:text-brand-pink py-2"
            >
              Reviews
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-600 hover:text-brand-pink py-2"
            >
              FAQs
            </a>
            <a
              href="#register"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-3 bg-gradient-to-r from-brand-orange to-brand-pink text-white font-bold rounded-xl"
            >
              Enroll Now
            </a>
          </div>
        )}
      </header>

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* Divider SVG Wave */}
        <div className="w-full overflow-hidden leading-[0] text-slate-100 bg-white">
          <svg className="relative block w-full h-[50px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.74,27.15,142.3,42.87,201.81,67.2,321.39,56.44Z" fill="currentColor"></path>
          </svg>
        </div>

        {/* 2. Details Grid */}
        <Details />

        {/* 3. Track Finder Questionnaire */}
        <div id="quiz">
          <Recommender />
        </div>

        {/* 4. Learning Outcomes Section */}
        <div id="outcomes">
          <Outcomes />
        </div>

        {/* 5. Testimonials Section */}
        <div id="testimonials">
          <Testimonials />
        </div>

        {/* 6. FAQ Section */}
        <div id="faq">
          <FAQ />
        </div>

        {/* 7. Registration Form */}
        <Form />
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-16 px-4 text-slate-600">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-orange to-brand-pink flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-black text-slate-900">Kidrove</span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm mb-6 leading-relaxed">
              Empowering the next generation of engineers, builders, and thinkers through immersive project-based courses in emerging technologies.
            </p>
            <div className="text-xs text-slate-400">
              © {new Date().getFullYear()} www.kidrove.com. All rights reserved.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-950 font-bold text-sm uppercase tracking-wider mb-4">Workshop</h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li><a href="#details" className="hover:text-brand-orange transition-colors">Details</a></li>
              <li><a href="#quiz" className="hover:text-brand-orange transition-colors">Track Finder</a></li>
              <li><a href="#outcomes" className="hover:text-brand-green transition-colors">Curriculum</a></li>
              <li><a href="#testimonials" className="hover:text-brand-pink transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-brand-pink transition-colors">FAQs</a></li>
              <li><a href="#register" className="hover:text-brand-orange transition-colors">Register</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-slate-950 font-bold text-sm uppercase tracking-wider mb-4">Contact Support</h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li>Email: contact@kidrove.com</li>
              <li>Phone: +91 98765 43210</li>
              <li className="pt-2 text-xs text-slate-400">Available Mon-Sat: 10 AM - 6 PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-6xl mx-auto pt-8 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <p>Designed for Kidrove AI & Robotics cohort evaluation.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-brand-orange transition-colors cursor-pointer text-slate-500"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
