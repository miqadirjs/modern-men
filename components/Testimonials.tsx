import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Testimonial } from '../types';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John D.",
    quote: "Best haircut I've had in years. The attention to detail is unmatched. I won't go anywhere else.",
    avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5
  },
  {
    id: 2,
    name: "Mark S.",
    quote: "The hot towel shave is an incredible experience. Super relaxing and my skin has never felt smoother.",
    avatarUrl: "https://randomuser.me/api/portraits/men/44.jpg",
    rating: 5
  },
  {
    id: 3,
    name: "David L.",
    quote: "Finally found a barber who understands how to properly shape a beard. The team is super friendly.",
    avatarUrl: "https://randomuser.me/api/portraits/men/86.jpg",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current?.children || [], {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
        },
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.15,
        ease: "elastic.out(1, 0.75)"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Client Stories</h2>
            <p className="text-brand-light text-lg">Don't take our word for it. Trust the community.</p>
          </div>
          <div className="hidden md:flex flex-col items-end mt-4 md:mt-0">
             <div className="flex gap-1 text-brand-accent mb-2">
               {[1,2,3,4,5].map(i => <Star key={i} className="fill-current w-6 h-6 drop-shadow-md" />)}
             </div>
             <span className="text-brand-light font-bold text-lg">5.0 Star Rating</span>
          </div>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-brand-secondary/20 backdrop-blur-md border border-white/10 p-8 rounded-3xl relative hover:-translate-y-2 transition-transform duration-300 shadow-xl group">
              <div className="absolute -top-4 -right-4 bg-brand-accent text-brand-dark p-3 rounded-full shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform">
                <Quote className="h-5 w-5 fill-current" />
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-1 bg-white/20 rounded-full">
                  <img 
                    src={t.avatarUrl} 
                    alt={t.name} 
                    className="w-14 h-14 rounded-full object-cover" 
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.name}</h4>
                  <div className="flex text-brand-accent text-xs mt-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="fill-current w-3 h-3" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-brand-light leading-relaxed relative z-10 font-medium">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};