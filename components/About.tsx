import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, Clock, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text Stagger Animation
      gsap.from(textRef.current?.children || [], {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Image Animation
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });
      
      // Floating badge animation
      gsap.to(".experience-badge", {
        y: -15,
        duration: 2.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
        {/* Background elements */}
       <div className="absolute right-0 top-1/4 w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[120px] -z-10 translate-x-1/3"></div>
       <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[100px] -z-10 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Text */}
          <div ref={textRef} className="relative z-10">
            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-brand-accent/10 border border-brand-accent/20">
                <span className="text-brand-accent font-extrabold tracking-widest text-xs uppercase">Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
              Refining the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-100">Art of Grooming.</span>
            </h2>
            
            <p className="text-brand-light/80 text-lg mb-8 leading-relaxed">
              Founded in 2010, The Modern Man wasn't just built to cut hair—it was built to cultivate confidence. We believe that a haircut is an experience, a moment of relaxation, and a ritual of self-care. We blend old-school barbering techniques with modern aesthetics.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                <div className="group p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 duration-300">
                    <div className="mb-3 p-3 bg-brand-primary/20 rounded-xl text-brand-accent w-fit group-hover:scale-110 transition-transform">
                        <Award className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-lg mb-1">Master Barbers</h4>
                        <p className="text-brand-light/60 text-sm">Hand-picked experts certified in precision cuts.</p>
                    </div>
                </div>
                
                <div className="group p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 duration-300">
                    <div className="mb-3 p-3 bg-brand-primary/20 rounded-xl text-brand-accent w-fit group-hover:scale-110 transition-transform">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-lg mb-1">Community</h4>
                        <p className="text-brand-light/60 text-sm">A lounge where you can relax, connect, and recharge.</p>
                    </div>
                </div>
            </div>

            <button className="group flex items-center gap-2 text-white font-bold text-lg hover:text-brand-accent transition-colors">
                <span>Read Our Full History</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Side - Image */}
          <div ref={imageRef} className="relative mx-auto w-full max-w-md lg:max-w-full">
            {/* Main Image Frame */}
            <div className="relative rounded-[40px] overflow-hidden border border-white/20 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out-back z-10 group">
                <div className="absolute inset-0 bg-brand-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img 
                    src="https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&q=80&w=1000" 
                    alt="Barber Shop Interior" 
                    className="w-full h-auto object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000"
                />
            </div>

            {/* Background Decorative Frame */}
            <div className="absolute inset-0 border-2 border-brand-accent/30 rounded-[40px] -z-10 transform -rotate-3 translate-x-4 translate-y-4"></div>

            {/* Floating Stats Badge */}
            <div className="experience-badge absolute -bottom-8 -left-8 md:-left-12 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] max-w-[220px] z-20">
                <div className="flex items-center gap-4 mb-2">
                    <div className="p-3 bg-brand-accent rounded-xl text-brand-dark shadow-lg">
                        <Clock className="w-6 h-6" />
                    </div>
                    <span className="text-4xl font-black text-white">10+</span>
                </div>
                <p className="text-brand-light font-bold leading-tight pl-1">Years of<br/> Excellence</p>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
};