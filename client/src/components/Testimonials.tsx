import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Priya Mehta',
      relation: 'Mother of Aarav (9 Yrs)',
      text: 'My son built his first virtual sensor-robot and now wants to learn coding all day! The instructors are extremely patient and make learning feel like a game.',
      stars: 5,
      borderClass: 'border-brand-green/30'
    },
    {
      name: 'Rajesh Kumar',
      relation: 'Father of Neha (12 Yrs)',
      text: 'Excellent course structure. The transition from drag-and-drop blocks to textual logic was very smooth. The ₹2,999 fee is worth every single rupee.',
      stars: 5,
      borderClass: 'border-brand-orange/30'
    },
    {
      name: 'Sarah Thomas',
      relation: 'Mother of Ananya (14 Yrs)',
      text: 'The capstone showcase was a proud moment for us. I was amazed to see my daughter explain artificial neural networks and build her own image recognizer!',
      stars: 5,
      borderClass: 'border-brand-pink/30'
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-slate-50">
      <div className="glow-orb-orange top-10 left-1/4"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-brand-orange to-brand-pink bg-clip-text text-transparent">
            Loved by Parents
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            See how past cohorts have ignited a passion for technology in children.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className={`p-8 rounded-3xl bg-white border-2 ${rev.borderClass} shadow-sm hover:shadow-md transition-all duration-300 relative`}
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-6 text-slate-100">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(rev.stars)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-brand-yellow text-brand-yellow" />
                ))}
              </div>

              <p className="text-slate-600 italic mb-6 relative z-10 leading-relaxed text-sm md:text-base">
                "{rev.text}"
              </p>

              <div>
                <h4 className="font-extrabold text-slate-800">{rev.name}</h4>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{rev.relation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
