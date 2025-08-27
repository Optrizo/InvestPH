import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle } from 'lucide-react';

const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const benefits = benefitsRef.current;
    const buttons = buttonsRef.current;

    if (!section || !content || !title || !subtitle || !benefits || !buttons) return;

    // Set initial states
    gsap.set([title, subtitle], { opacity: 0, y: 80, scale: 0.9 });
    gsap.set(benefits.children, { opacity: 0, x: -50, rotationY: -15 });
    gsap.set(buttons.children, { opacity: 0, y: 50, scale: 0.8 });

    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      onEnter: () => {
        const tl = gsap.timeline();
        
        // Title animation
        tl.to(title, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: "back.out(1.2)"
        })
        // Subtitle animation
        .to(subtitle, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out"
        }, "-=0.8")
        // Benefits animation
        .to(benefits.children, {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1,
          stagger: 0.1,
          ease: "back.out(1.1)"
        }, "-=0.6")
        // Buttons animation
        .to(buttons.children, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "back.out(1.3)"
        }, "-=0.4");
      }
    });

    // Parallax effect
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(content, {
          y: -30 * progress,
          duration: 0.3
        });
      }
    });

    // Interactive button effects
    const buttonElements = buttons.children;
    Array.from(buttonElements).forEach((button) => {
      const buttonElement = button as HTMLElement;
      
      buttonElement.addEventListener('mouseenter', () => {
        gsap.to(buttonElement, {
          scale: 1.05,
          y: -5,
          duration: 0.3,
          ease: "power2.out"
        });
      });
      
      buttonElement.addEventListener('mouseleave', () => {
        gsap.to(buttonElement, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const benefits = [
    "No setup fees or hidden charges",
    "24/7 customer support",
    "Bank-grade security & FDIC insurance",
    "Access to exclusive investment opportunities"
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-green-500 via-green-600 to-green-700 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-green-400/20 to-transparent"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div ref={contentRef} className="space-y-8">
          <h2 ref={titleRef} className="text-4xl lg:text-6xl font-bold text-white">
            Ready to get your <span className="text-green-200">unfair advantage?</span>
          </h2>
          
          <p ref={subtitleRef} className="text-xl text-green-100 max-w-2xl mx-auto">
            Join thousands of smart investors who are already building wealth 
            with InvestPH's innovative investment platform.
          </p>

          <div ref={benefitsRef} className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center text-green-100 group">
                <CheckCircle className="w-5 h-5 text-green-200 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="group-hover:text-white transition-colors duration-300">{benefit}</span>
              </div>
            ))}
          </div>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-green-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 transform hover:scale-105 flex items-center group shadow-xl">
              Apply for Beta Access
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-green-200 text-green-100 px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-green-600 transition-all duration-300 shadow-lg">
              Schedule a Demo
            </button>
          </div>

          <p className="text-green-200 text-sm animate-pulse">
            Limited beta spots available. Join the waitlist today.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;