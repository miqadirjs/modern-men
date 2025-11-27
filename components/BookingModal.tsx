import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, User, Phone, Calendar, Scissors, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Handle animation on open/close
  useEffect(() => {
    if (isOpen) {
      const ctx = gsap.context(() => {
        // Overlay fade in
        gsap.fromTo(overlayRef.current, 
          { opacity: 0 }, 
          { opacity: 1, duration: 0.3 }
        );

        // Modal elastic pop in
        gsap.fromTo(modalRef.current,
          { scale: 0.5, opacity: 0, y: 50 },
          { 
            scale: 1, 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: "elastic.out(1, 0.75)",
            delay: 0.1 
          }
        );

        // Form elements stagger in
        gsap.from(formRef.current?.children || [], {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.3
        });
      });
      return () => ctx.revert();
    }
  }, [isOpen]);

  const handleClose = () => {
    const ctx = gsap.context(() => {
      gsap.to(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.2,
        ease: "power2.in"
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        onComplete: onClose
      });
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        ref={overlayRef}
        onClick={handleClose}
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm cursor-pointer"
      ></div>

      {/* Modal Container */}
      <div 
        ref={modalRef}
        className="relative w-full max-w-lg bg-gradient-to-br from-white/10 to-brand-primary/20 backdrop-blur-xl border border-white/20 rounded-[32px] shadow-2xl overflow-hidden"
      >
        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2"></div>

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h3 className="text-2xl font-extrabold text-white">Book Your Slot</h3>
            <p className="text-brand-light/70 text-sm">Secure your style today.</p>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors group"
          >
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Form */}
        <div className="p-8">
          <form ref={formRef} className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
            
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-brand-light ml-2">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-brand-accent" />
                </div>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 text-white placeholder-white/30 outline-none transition-all"
                />
              </div>
            </div>

            {/* Service & Date Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-brand-light ml-2">Service</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Scissors className="h-5 w-5 text-brand-accent" />
                  </div>
                  <select className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 text-white outline-none appearance-none transition-all">
                    <option className="bg-brand-dark">Classic Cut</option>
                    <option className="bg-brand-dark">Beard Trim</option>
                    <option className="bg-brand-dark">Hot Towel Shave</option>
                    <option className="bg-brand-dark">Full Package</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-brand-light ml-2">Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-brand-accent" />
                  </div>
                  <input 
                    type="date" 
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 text-white outline-none transition-all [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* Phone Input */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-brand-light ml-2">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-brand-accent" />
                </div>
                <input 
                  type="tel" 
                  placeholder="(123) 456-7890"
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 text-white placeholder-white/30 outline-none transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-brand-accent hover:bg-brand-accentHover text-brand-dark font-extrabold py-4 rounded-xl shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 mt-4"
            >
              <span>Confirm Appointment</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};