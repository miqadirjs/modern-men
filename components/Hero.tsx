import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ShieldCheck, Star, Scissors } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const floatingIconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Text animations
      tl.from(textRef.current?.children || [], {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out"
      })
      
      // Image Pop-up
      .from(imageWrapperRef.current, {
        scale: 0.5,
        opacity: 0,
        rotation: -10,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)"
      }, "-=0.5")

      // Floating icons entry
      .from(floatingIconsRef.current?.children || [], {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(2)"
      }, "-=0.8");

      // Continuous floating animation
      gsap.to(".floating-icon", {
        y: -20,
        duration: 2,
        stagger: {
          each: 0.5,
          yoyo: true,
          repeat: -1
        },
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Blobs matching the reference image style */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/30 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-primary/40 rounded-full blur-[120px] -z-10 -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          
          {/* Text Content */}
          <div ref={textRef} className="mb-16 lg:mb-0 text-center lg:text-left z-10 relative">
            <div className="inline-block px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
              <span className="text-brand-accent font-bold tracking-wider text-sm uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Trusted by 5000+ Men
              </span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-lg">
              Precision Cuts. <br />
              <span className="text-brand-accent drop-shadow-[0_2px_10px_rgba(250,204,21,0.3)]">
                Modern Confidence.
              </span>
            </h1>
            
            <p className="text-xl text-brand-light/90 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Transform your look with the precision of a master barber. Secure your style today with The Modern Man.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={onOpenBooking}
                className="bg-brand-accent hover:bg-brand-accentHover text-brand-dark px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_-10px_rgba(250,204,21,0.6)] border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 active:scale-95"
              >
                Book Appointment
              </button>
              <button className="px-8 py-4 rounded-2xl font-bold text-white border-2 border-white/20 hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm active:scale-95">
                Explore Styles
              </button>
            </div>
          </div>

          {/* Image Content - 3D Card Style */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg perspective-1000">
            {/* The Main "Card" Frame */}
            <div ref={imageWrapperRef} className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm p-4 rounded-[40px] border border-white/20 shadow-2xl">
              <div className="relative rounded-[32px] overflow-hidden shadow-inner border border-white/10 bg-brand-dark">
                <img 
                  src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000" 
                  alt="Barber" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Badge - Mimicking "Transaction Completed" */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md text-brand-primary px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 border border-brand-light/50 whitespace-nowrap">
                   <ShieldCheck className="w-5 h-5 text-green-500 fill-current" />
                   <span>Style Guaranteed</span>
                </div>
              </div>

              {/* Decorative elements behind */}
              <div className="absolute -inset-4 bg-brand-accent/20 rounded-[48px] -z-10 blur-xl"></div>
            </div>

            {/* Floating Elements - Mimicking coins/icons in reference */}
            <div ref={floatingIconsRef} className="absolute inset-0 pointer-events-none z-20">
              <div className="floating-icon absolute -top-10 -right-8 bg-brand-accent p-4 rounded-2xl shadow-lg transform rotate-12">
                <Scissors className="w-8 h-8 text-brand-dark" />
              </div>
              <div className="floating-icon absolute bottom-10 -left-8 bg-white p-4 rounded-full shadow-lg transform -rotate-12">
                 <div className="flex gap-1">
                   {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-brand-accent fill-current" />)}
                 </div>
              </div>
              <div className="floating-icon absolute top-1/3 -right-16 bg-brand-primary p-3 rounded-xl shadow-xl border border-white/20 backdrop-blur-md">
                 <span className="text-white font-bold text-lg">100%</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};