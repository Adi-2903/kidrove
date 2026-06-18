import { Award, Brain, Code, Cpu, Hammer, Rocket } from 'lucide-react';

export default function Outcomes() {
  const outcomes = [
    {
      icon: <Cpu className="text-brand-teal w-6 h-6" />,
      title: 'Build Virtual & Physical Robots',
      desc: 'Learn assembly blocks, sensor integration, and how robots interpret instructions from their environment.',
      colorClass: 'border-brand-teal/20 text-brand-teal'
    },
    {
      icon: <Brain className="text-brand-primary w-6 h-6" />,
      title: 'Understand Core AI & ML',
      desc: 'Introduce children to neural networks, face detection models, and how computers learn from patterns.',
      colorClass: 'border-brand-primary/20 text-brand-primary'
    },
    {
      icon: <Code className="text-brand-pink w-6 h-6" />,
      title: 'Computational Logic & Programming',
      desc: 'Master loop constructs, conditional branches, and transition from block-based programming into Python syntax.',
      colorClass: 'border-brand-pink/20 text-brand-pink'
    },
    {
      icon: <Hammer className="text-brand-secondary w-6 h-6" />,
      title: 'Engineering Mindset & Design',
      desc: 'Teach children to tackle problems, test solutions, and iteratively debug code like real engineers.',
      colorClass: 'border-brand-secondary/20 text-brand-secondary'
    },
    {
      icon: <Rocket className="text-brand-yellow w-6 h-6" />,
      title: 'Capstone Presentation & Showcase',
      desc: 'Students design and present their own functional AI model in front of parents and instructors.',
      colorClass: 'border-brand-yellow/20 text-brand-yellow'
    }
  ];

  return (
    <section className="relative py-20 px-4">
      <div className="glow-orb-primary bottom-1/4 left-1/4"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-teal via-brand-primary to-brand-pink bg-clip-text text-transparent">
            What Your Child Will Learn
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Practical skills engineered to build their digital future.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((item, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl glass-card border-l-4 transition-all duration-300 hover:border-l-8 hover:translate-x-2 ${item.colorClass}`}
            >
              <div className="bg-slate-900/60 p-3 rounded-xl w-fit mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}

          {/* Certificate Card */}
          <div className="p-8 rounded-2xl glass-card border-l-4 border-brand-teal/20 text-brand-teal flex flex-col justify-between bg-gradient-to-br from-brand-primary/10 to-brand-teal/10">
            <div>
              <div className="bg-slate-900/60 p-3 rounded-xl w-fit mb-6">
                <Award className="text-brand-teal w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Earn a Certificate</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Receive an official certificate of completion from Kidrove to share on portfolios and applications.
              </p>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-teal mt-6">
              VERIFIED CREDENTIAL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
