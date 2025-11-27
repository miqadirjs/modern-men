import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Service } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services: Service[] = [
  {
    id: 1,
    title: "Haircut",
    description: "Classic, modern, fade, or custom styles tailored to you.",
    price: "$45",
    imageUrl: "https://images.unsplash.com/photo-1599351431202-6e0000000000?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Beard Trim & Shaping",
    description: "Precision trimming, shaping, and styling for the perfect look.",
    price: "$30",
    imageUrl: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Shave",
    description: "Traditional straight razor or modern shave experience.",
    price: "$55",
    imageUrl: "https://images.unsplash.com/photo-1503951914875-befbb7135952?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    title: "Hair Coloring",
    description: "Highlights, lowlights, or full hair color services.",
    price: "$60+",
    imageUrl: "https://images.unsplash.com/photo-1634480656644-8d4cb2f57a66?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 5,
    title: "Hair Wash & Conditioning",
    description: "Relaxing scalp massage with premium shampoo & conditioner.",
    price: "$20",
    imageUrl: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    title: "Hot Towel Treatment",
    description: "Relaxing facial and skin treatment with steamed hot towels.",
    price: "$35",
    imageUrl: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 7,
    title: "Mustache Grooming",
    description: "Expert trimming and styling of mustache.",
    price: "$15",
    imageUrl: "https://images.unsplash.com/photo-1555447728-66b96e6d152c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 8,
    title: "Kids Haircut",
    description: "Specialized, patient, and fun haircut experience for children.",
    price: "$35",
    imageUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 9,
    title: "Hair Styling",
    description: "Professional styling for events, parties, or your daily look.",
    price: "$25",
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 10,
    title: "Scalp Treatment",
    description: "Hair & scalp therapy for dryness, dandruff, or hair growth.",
    price: "$40",
    imageUrl: "https://images.unsplash.com/photo-1580618672502-d2edcca98943?auto=format&fit=crop&q=80&w=600"
  }
];

interface ServicesProps {
  onOpenBooking: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  // We duplicate the list to create a seamless loop
  const displayServices = [...services, ...services];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Fade in the whole section on scroll
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out"
      });

      // 2. Infinite Horizontal Loop
      const totalWidthPercent = 100; // Moving -50% effectively moves one full set length if doubled
      
      // We animate the xPercent of the container from 0 to -50%
      // -50% corresponds to the width of the first set of items (since we have 2 sets)
      // When it reaches -50%, it snaps back to 0 due to repeat: -1, creating a seamless loop.
      tweenRef.current = gsap.to(sliderRef.current, {
        xPercent: -50, 
        duration: 40, // Adjust speed here (seconds)
        ease: "none",
        repeat: -1
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smart Hover Handlers
  const handleMouseEnter = (index: number) => {
    // Pause the infinite scroll
    tweenRef.current?.timeScale(0); 

    // Animate focus
    gsap.to(cardsRef.current[index], {
      scale: 1.05,
      y: -10,
      filter: "brightness(1.1) blur(0px)",
      opacity: 1,
      zIndex: 10,
      duration: 0.4,
      ease: "power2.out"
    });

    // Dim others
    cardsRef.current.forEach((card, i) => {
      if (i !== index && card) {
        gsap.to(card, {
          scale: 0.95,
          filter: "brightness(0.7) blur(2px)",
          opacity: 0.6,
          duration: 0.4,
          ease: "power2.out"
        });
      }
    });
  };

  const handleMouseLeave = () => {
    // Resume scroll smoothly
    gsap.to(tweenRef.current, { timeScale: 1, duration: 1 });

    // Reset all cards
    cardsRef.current.forEach((card) => {
      if (card) {
        gsap.to(card, {
          scale: 1,
          y: 0,
          filter: "brightness(1) blur(0px)",
          opacity: 1,
          zIndex: 1,
          duration: 0.4,
          ease: "power2.out"
        });
      }
    });
  };

  return (
    <section id="services" ref={sectionRef} className="py-24 relative overflow-hidden">
       {/* Background wave/shape */}
       <div className="absolute inset-0 bg-brand-primary/5 clip-path-slant pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-brand-accent font-bold tracking-widest uppercase mb-2 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-md">Premium Services</h2>
          <p className="text-brand-light text-lg opacity-90">
             Explore our range of 10 precision grooming services designed for the modern gentleman.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Slider Container */}
      <div className="relative w-full overflow-hidden py-10">
        <div 
          ref={sliderRef}
          className="flex gap-8 w-fit px-4"
          onMouseLeave={handleMouseLeave} // Reset when leaving the whole track
        >
          {displayServices.map((service, index) => (
            <div 
              key={`${service.id}-${index}`} 
              ref={(el) => { cardsRef.current[index] = el; }}
              onMouseEnter={() => handleMouseEnter(index)}
              className="relative w-[320px] md:w-[380px] flex-shrink-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-300 shadow-xl"
            >
              <div className="h-60 overflow-hidden relative">
                <img 
                  src={service.imageUrl} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-brand-accent text-brand-dark font-bold px-3 py-1 rounded-full text-sm shadow-lg">
                    {service.price}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col h-[280px]">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                
                <p className="text-brand-light/80 mb-6 leading-relaxed text-sm flex-grow">
                  {service.description}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center text-xs text-brand-light/70">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent mr-2" /> 
                    <span>Expert Stylist</span>
                  </div>

                  <button 
                    onClick={onOpenBooking}
                    className="w-full py-3 rounded-xl bg-brand-primary/30 border border-brand-primary/50 text-white font-bold hover:bg-brand-accent hover:text-brand-dark hover:border-brand-accent transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};