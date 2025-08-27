import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PieChart, DollarSign, TrendingUp, CreditCard } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const services = servicesRef.current;

    if (!section || !title || !subtitle || !services) return;

    // Set initial states
    gsap.set([title, subtitle], { opacity: 0, y: 80 });
    gsap.set(services.children, { opacity: 0, y: 120, rotationX: -20, scale: 0.9 });

    // Title entrance animation
    ScrollTrigger.create({
      trigger: title,
      start: "top 85%",
      onEnter: () => {
        const tl = gsap.timeline();
        
        tl.to(title, {
          opacity: 1,
          y: 0,
          duration: 1.2,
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

    // Services cards reveal animation
    ScrollTrigger.create({
      trigger: services,
      start: "top 80%",
      onEnter: () => {
        gsap.to(services.children, {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 1.6,
          stagger: 0.25,
          ease: "back.out(1.1)"
        });
      }
    });

    // Parallax scroll effect
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(services.children, {
          y: -40 * progress,
          stagger: 0.1,
          duration: 0.3
        });
      }
    });

    // Interactive hover effects
    const serviceCards = services.children;
    Array.from(serviceCards).forEach((card, index) => {
      const cardElement = card as HTMLElement;
      
      cardElement.addEventListener('mouseenter', () => {
        gsap.to(cardElement, {
          y: -15,
          scale: 1.02,
          duration: 0.4,
          ease: "power2.out"
        });
        
        // Animate other cards slightly down
        Array.from(serviceCards).forEach((otherCard, otherIndex) => {
          if (otherIndex !== index) {
            gsap.to(otherCard, {
              y: 5,
              scale: 0.98,
              duration: 0.4,
              ease: "power2.out"
            });
          }
        });
      });
      
      cardElement.addEventListener('mouseleave', () => {
        gsap.to(serviceCards, {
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

  const services = [
    {
      icon: PieChart,
      title: "Portfolio Management",
      description: "Diversified investment portfolios tailored to your risk tolerance and financial goals.",
      features: ["AI-powered rebalancing", "Tax optimization", "Risk assessment"]
    },
    {
      icon: DollarSign,
      title: "Wealth Building",
      description: "Systematic investment plans and compound growth strategies for long-term wealth creation.",
      features: ["Dollar-cost averaging", "Automated investing", "Growth tracking"]
    },
    {
      icon: TrendingUp,
      title: "Market Analytics",
      description: "Real-time market insights and expert analysis to inform your investment decisions.",
      features: ["Market trends", "Performance metrics", "Custom alerts"]
    },
    {
      icon: CreditCard,
      title: "Business Banking",
      description: "Comprehensive banking solutions designed specifically for growing businesses.",
      features: ["Business accounts", "Corporate cards", "Cash management"]
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl lg:text-6xl font-bold mb-6">
            Complete Investment <span className="text-green-400">Solutions</span>
          </h2>
          <p ref={subtitleRef} className="text-xl text-gray-300 max-w-3xl mx-auto">
            From portfolio management to business banking, we provide everything 
            you need to build and manage your wealth effectively.
          </p>
        </div>

        <div ref={servicesRef} className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden cursor-pointer"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 h-full border border-white/10 transition-all duration-500 group-hover:bg-white/10 group-hover:border-green-400/50 group-hover:shadow-2xl">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-green-400/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-400/30 transition-all duration-300 group-hover:scale-110">
                    <service.icon className="w-8 h-8 text-green-400" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;