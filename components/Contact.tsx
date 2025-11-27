import React, { useEffect, useRef } from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
     const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
             <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Visit Us</h2>
             <p className="text-brand-light/80">We are ready to give you the look you deserve.</p>
        </div>

        <div ref={cardRef} className="bg-white/10 backdrop-blur-xl rounded-[40px] p-8 md:p-16 border border-white/20 shadow-2xl relative overflow-hidden">
           {/* Decorative circles */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-accent/20 rounded-full blur-[100px]"></div>
           <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-primary/40 rounded-full blur-[80px]"></div>

          <div className="grid lg:grid-cols-3 gap-12 relative z-10">
            {/* Address */}
            <div className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center mb-6 text-brand-dark shadow-lg shadow-brand-accent/30 rotate-3 hover:rotate-0 transition-transform">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Location</h3>
              <p className="text-brand-light">
                123 Style Street, Suite 100<br />
                Modern City, ST 54321
              </p>
            </div>

             {/* Phone */}
             <div className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-white text-brand-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg -rotate-3 hover:rotate-0 transition-transform">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Contact</h3>
              <p className="text-brand-light mb-4">
                (123) 456-7890<br />
                hello@themodernman.com
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent hover:text-brand-dark transition-all"><Instagram className="w-5 h-5"/></a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent hover:text-brand-dark transition-all"><Facebook className="w-5 h-5"/></a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent hover:text-brand-dark transition-all"><Twitter className="w-5 h-5"/></a>
              </div>
            </div>

            {/* Hours */}
             <div className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg rotate-3 hover:rotate-0 transition-transform">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Hours</h3>
              <ul className="text-brand-light space-y-2 w-full max-w-[200px]">
                <li className="flex justify-between border-b border-white/10 pb-1"><span>Mon - Fri:</span> <span className="font-bold">9am - 7pm</span></li>
                <li className="flex justify-between border-b border-white/10 pb-1"><span>Saturday:</span> <span className="font-bold">10am - 5pm</span></li>
                <li className="flex justify-between text-brand-accent"><span>Sunday:</span> <span className="font-bold">Closed</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};