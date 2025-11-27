import React, { useEffect, useRef } from 'react';
import { Scissors, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.2
      });
    });
    return () => ctx.revert();
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleBookingClick = () => {
    setIsOpen(false);
    onOpenBooking();
  };

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-brand-primary/10 backdrop-blur-md border-b border-white/10 shadow-lg"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div ref={logoRef} className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <div className="p-2 bg-brand-accent rounded-full shadow-lg shadow-brand-accent/20 group-hover:scale-110 transition-transform duration-300">
              <Scissors className="h-6 w-6 text-brand-dark" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white drop-shadow-sm">
              The Modern Man
            </span>
          </div>

          {/* Desktop Links */}
          <div ref={linksRef} className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {['Services', 'Testimonials', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-brand-light/90 hover:text-white font-semibold text-sm transition-colors duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={onOpenBooking}
                className="bg-brand-accent hover:bg-brand-accentHover text-brand-dark px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-[0_4px_14px_0_rgba(250,204,21,0.39)] hover:shadow-[0_6px_20px_rgba(250,204,21,0.23)] active:scale-95"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-brand-dark/95 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {['Services', 'Testimonials', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-brand-light block px-4 py-3 rounded-xl hover:bg-white/10 text-base font-bold"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={handleBookingClick}
              className="w-full mt-4 bg-brand-accent text-brand-dark px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-accent/20 active:scale-95 transition-transform"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};