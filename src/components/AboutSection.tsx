import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Zap, Target } from 'lucide-react';

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !subtitle || !cards) return;

    // Set initial states
    gsap.set([title.children, subtitle], { opacity: 0, y: 60 });
    gsap.set(cards.children, { opacity: 0, y: 100, rotationY: -20, scale: 0.8 });

    // Title and subtitle animation
    ScrollTrigger.create({
      trigger: title,
      start: "top 85%",
      onEnter: () => {
        const tl = gsap.timeline();
        
        tl.to(title.children, {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out"
        })
        .to(subtitle, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.6");
      }
    });

    // Cards stagger animation with 3D effect
    ScrollTrigger.create({
      trigger: cards,
      start: "top 75%",
      onEnter: () => {
        gsap.to(cards.children, {
          opacity: 1,
          y: 0,
          rotationY: 0,
          scale: 1,
          duration: 1.4,
          stagger: 0.2,
          ease: "back.out(1.2)"
        });
      }
    });

    // Parallax effect for cards
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(cards.children, {
          y: -30 * progress,
          stagger: 0.1,
          duration: 0.3
        });
      }
    });

    // Subtle hover animations
    const cardElements = cards.children;
    Array.from(cardElements).forEach((card) => {
      const cardElement = card as HTMLElement;
      
      cardElement.addEventListener('mouseenter', () => {
        gsap.to(cardElement, {
          y: -10,
          scale: 1.05,
          duration: 0.4,
          ease: "power2.out"
        });
      });
      
      cardElement.addEventListener('mouseleave', () => {
        gsap.to(cardElement, {
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Secure & Trusted",
      description: "Bank-grade security with FDIC insurance and advanced encryption to protect your investments."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds and access your funds instantly with our cutting-edge technology."
    },
    {
      icon: Target,
      title: "Smart Investing",
      description: "AI-powered portfolio management and personalized investment strategies for optimal returns."
    }
  ];

  return (
    <section ref={sectionRef} id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-100 rounded-full opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-blue-100 rounded-full opacity-20"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="block">Why choose</span>
            <span className="block text-green-500">InvestPH?</span>
          </h2>
          <p ref={subtitleRef} className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of investment banking with our innovative platform 
            designed for modern investors and businesses.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-gray-50 rounded-3xl p-8 h-full transform transition-all duration-500 group-hover:bg-green-50 border border-transparent group-hover:border-green-200">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-all duration-300 group-hover:scale-110">
                  <feature.icon className="w-8 h-8 text-green-600" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;