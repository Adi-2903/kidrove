import { Users, Calendar, Clock, Monitor, CreditCard } from 'lucide-react';

export default function Details() {
  const specs = [
    {
      icon: <Users className="w-8 h-8 text-brand-teal" />,
      title: 'Age Group',
      value: '8–14 Years',
      desc: 'Tailored for young creators',
      cardClass: 'glass-card-teal'
    },
    {
      icon: <Clock className="w-8 h-8 text-brand-primary" />,
      title: 'Duration',
      value: '4 Weeks',
      desc: 'Interactive live sessions',
      cardClass: 'glass-card-purple'
    },
    {
      icon: <Monitor className="w-8 h-8 text-brand-pink" />,
      title: 'Learning Mode',
      value: '100% Online',
      desc: 'Learn from home safely',
      cardClass: 'glass-card'
    },
    {
      icon: <CreditCard className="w-8 h-8 text-brand-secondary" />,
      title: 'Workshop Fee',
      value: '₹2,999',
      desc: 'All virtual software kits included',
      cardClass: 'glass-card-orange'
    },
    {
      icon: <Calendar className="w-8 h-8 text-brand-yellow" />,
      title: 'Start Date',
      value: '15 July 2026',
      desc: 'Registrations closing soon!',
      cardClass: 'glass-card'
    }
  ];

  return (
    <section id="details" className="relative py-20 px-4">
      <div className="glow-orb-orange top-1/3 right-10"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-yellow to-brand-secondary bg-clip-text text-transparent">
            Workshop Quick Details
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Everything you need to know about our upcoming summer camp cohort.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {specs.map((spec, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${spec.cardClass}`}
            >
              <div className="mb-6 bg-slate-900/60 p-3 rounded-xl w-fit">
                {spec.icon}
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                  {spec.title}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{spec.value}</h3>
                <p className="text-sm text-slate-400">{spec.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
