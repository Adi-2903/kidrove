import { useState } from 'react';
import { HelpCircle, ChevronRight, CheckCircle2, RotateCcw } from 'lucide-react';

type AgeGroup = 'junior' | 'senior' | null;
type Interest = 'build' | 'code' | null;

export default function Recommender() {
  const [age, setAge] = useState<AgeGroup>(null);
  const [interest, setInterest] = useState<Interest>(null);
  const [showResult, setShowResult] = useState(false);

  const handleReset = () => {
    setAge(null);
    setInterest(null);
    setShowResult(false);
  };

  const getRecommendation = () => {
    if (age === 'junior' && interest === 'build') {
      return {
        title: 'Robo-Explorer Track',
        desc: 'Best suited for ages 8–10 who love physical toys, blocks, and mechanics.',
        highlights: [
          'Drag-and-drop code blocks',
          'Basics of motors & sensors',
          'Simulated robot racing mazes'
        ],
        badgeColor: 'bg-brand-green/10 text-brand-green border-brand-green/20'
      };
    } else if (age === 'junior' && interest === 'code') {
      return {
        title: 'Scratch Logic Coders Track',
        desc: 'Ideal for younger kids interested in making visual mini-games and animations.',
        highlights: [
          'Creating simple arcade games',
          'Loops and logic sequencing',
          'Animating cartoon characters'
        ],
        badgeColor: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20'
      };
    } else if (age === 'senior' && interest === 'build') {
      return {
        title: 'Cybernetic Maker Track',
        desc: 'Perfect for ages 11–14 who want to learn advanced physics, sensors, and structural mechanics.',
        highlights: [
          'Simulated autonomous driving models',
          'Ultrasonic and infrared sensor nodes',
          'Introduction to robot kinematics'
        ],
        badgeColor: 'bg-brand-pink/10 text-brand-pink border-brand-pink/20'
      };
    } else {
      return {
        title: 'Python AI Pioneer Track',
        desc: 'Perfect for teens who want to write text-based code and explore smart computer vision models.',
        highlights: [
          'Transitioning from blocks to Python',
          'Training simple machine learning classifiers',
          'Face and gesture tracking apps'
        ],
        badgeColor: 'bg-brand-yellow/20 text-slate-800 border-brand-yellow/30'
      };
    }
  };

  const recommendation = showResult ? getRecommendation() : null;

  return (
    <section className="relative py-20 px-4 bg-white">
      <div className="glow-orb-green top-10 right-1/4"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-orange via-brand-pink to-brand-green bg-clip-text text-transparent">
            Track Finder Quiz
          </h2>
          <p className="text-slate-600">
            Answer 2 quick questions to find the ideal workshop curriculum for your child.
          </p>
        </div>

        {/* Wizard Box */}
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-md">
          {!showResult ? (
            <div className="space-y-8">
              {/* Question 1: Age */}
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-3">
                  Step 1: Select Child's Age Group
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setAge('junior')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${
                      age === 'junior'
                        ? 'border-brand-pink bg-white shadow-sm'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-extrabold text-slate-800 text-lg">8–10 Years Old</h4>
                    <p className="text-xs text-slate-500 mt-1">Focuses on visual learning & basic mechanics</p>
                  </button>

                  <button
                    onClick={() => setAge('senior')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${
                      age === 'senior'
                        ? 'border-brand-pink bg-white shadow-sm'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-extrabold text-slate-800 text-lg">11–14 Years Old</h4>
                    <p className="text-xs text-slate-500 mt-1">Focuses on text logic, Python, & hardware rules</p>
                  </button>
                </div>
              </div>

              {/* Question 2: Interest */}
              <div className={age ? 'opacity-100 transition-opacity duration-300' : 'opacity-40 pointer-events-none'}>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-3">
                  Step 2: Select Core Interest
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setInterest('build')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${
                      interest === 'build'
                        ? 'border-brand-green bg-white shadow-sm'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-extrabold text-slate-800 text-lg">Building & Robotics</h4>
                    <p className="text-xs text-slate-500 mt-1">Loves assembly, gears, sensors, and structural toys</p>
                  </button>

                  <button
                    onClick={() => setInterest('code')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${
                      interest === 'code'
                        ? 'border-brand-green bg-white shadow-sm'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-extrabold text-slate-800 text-lg">Coding & Computer Apps</h4>
                    <p className="text-xs text-slate-500 mt-1">Loves playing video games, logic math, or drawing apps</p>
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={!age || !interest}
                onClick={() => setShowResult(true)}
                className="w-full py-4 bg-gradient-to-r from-brand-orange to-brand-pink text-white font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none hover:shadow-md transition-all cursor-pointer"
              >
                Find My Recommendation <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            /* Result Screen */
            <div className="text-center py-4 animate-pulse-subtle">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border mb-4 font-extrabold text-sm uppercase tracking-wider shadow-sm bg-white">
                <HelpCircle className="w-4 h-4 text-brand-orange" /> Perfect Fit
              </div>
              <h3 className={`text-3xl font-black mb-2`}>{recommendation?.title}</h3>
              <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm md:text-base">
                {recommendation?.desc}
              </p>

              {/* Highlights */}
              <div className="max-w-md mx-auto bg-white rounded-2xl p-6 border border-slate-200 text-left space-y-3 mb-8 shadow-sm">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  What they will learn:
                </span>
                {recommendation?.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-slate-700 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleReset}
                  className="px-6 py-3 border border-slate-200 text-slate-500 bg-white hover:bg-slate-50 rounded-xl flex items-center justify-center gap-2 font-bold transition-all text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Start Over
                </button>

                <a
                  href="#register"
                  className="px-8 py-3 bg-brand-orange text-white hover:bg-brand-orange/95 rounded-xl font-bold flex items-center justify-center shadow-md hover:shadow-lg transition-all text-sm"
                >
                  Register For This Track Now
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
