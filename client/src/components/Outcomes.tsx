import { Award, Brain, Code, Cpu, Hammer, Rocket } from 'lucide-react';

export default function Outcomes() {
  const outcomes = [
    {
      icon: <Cpu className="text-brand-green w-6 h-6" />,
      title: 'Build Virtual & Physical Robots',
      desc: 'Learn assembly blocks, sensor integration, and how robots interpret instructions from their environment.',
      colorClass: 'border-brand-green/30 text-brand-green hover:border-brand-green'
    },
    {
      icon: <Brain className="text-brand-pink w-6 h-6" />,
      title: 'Understand Core AI & ML',
      desc: 'Introduce children to neural networks, face detection models, and how computers learn from patterns.',
      colorClass: 'border-brand-pink/30 text-brand-pink hover:border-brand-pink'
    },
    {
      icon: <Code className="text-brand-orange w-6 h-6" />,
      title: 'Computational Logic & Programming',
      desc: 'Master loop constructs, conditional branches, and transition from block-based programming into Python syntax.',
      colorClass: 'border-brand-orange/30 text-brand-orange hover:border-brand-orange'
    },
    {
      icon: <Hammer className="text-brand-orange w-6 h-6" />,
      title: 'Engineering Mindset & Design',
      desc: 'Teach children to tackle problems, test solutions, and iteratively debug code like real engineers.',
      colorClass: 'border-brand-orange/30 text-brand-orange hover:border-brand-orange'
    },
    {
      icon: <Rocket className="text-brand-yellow w-6 h-6" />,
      title: 'Capstone Presentation & Showcase',
      desc: 'Students design and present their own functional AI model in front of parents and instructors.',
      colorClass: 'border-brand-yellow/40 text-brand-yellow hover:border-brand-yellow'
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-white">
      <div className="glow-orb-green bottom-1/4 left-1/4"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-green via-brand-orange to-brand-pink bg-clip-text text-transparent">
            What Your Child Will Learn
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Practical skills engineered to build their digital future.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((item, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl bg-white border-1 border-slate-100 border-l-4 shadow-sm transition-all duration-300 hover:shadow-md hover:border-l-8 hover:translate-x-2 ${item.colorClass}`}
            >
              <div className="bg-slate-50 p-3 rounded-xl w-fit mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}

          {/* Certificate Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-orange/5 to-brand-pink/5 border-1 border-brand-pink/20 border-l-4 border-brand-pink text-brand-pink flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-white p-3 rounded-xl w-fit mb-6 shadow-sm">
                <Award className="text-brand-pink w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Earn a Certificate</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Receive an official certificate of completion from Kidrove to share on portfolios and applications.
              </p>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-pink mt-6">
              VERIFIED CREDENTIAL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
