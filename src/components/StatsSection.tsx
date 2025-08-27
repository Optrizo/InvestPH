import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const stats = statsRef.current;

    if (!section || !title || !subtitle || !stats) return;

    // Set initial states
    gsap.set([title, subtitle], { opacity: 0, y: 60 });
    gsap.set(stats.children, { opacity: 0, y: 100, scale: 0.8, rotationY: -15 });

    // Title animation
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

    // Stats animation with counter effect
    ScrollTrigger.create({
      trigger: stats,
      start: "top 75%",
      onEnter: () => {
        // Animate the stat cards first
        gsap.to(stats.children, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: "back.out(1.2)"
        });

        // Then animate the numbers counting up
        setTimeout(() => {
          stats.querySelectorAll('[data-count]').forEach((el, index) => {
            const target = parseInt(el.getAttribute('data-count') || '0');
            gsap.fromTo(el, 
              { innerText: 0 },
              {
                innerText: target,
                duration: 2.5,
                delay: index * 0.2,
                ease: "power2.out",
                snap: { innerText: 1 },
                onUpdate: function() {
                  const current = Math.ceil(this.targets()[0].innerText);
                  el.textContent = current.toLocaleString();
                }
              }
            );
          });
        }, 500);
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
        gsap.to(stats.children, {
          y: -20 * progress,
          stagger: 0.1,
          duration: 0.3
        });
      }
    });

    // Interactive hover effects
    const statCards = stats.children;
    Array.from(statCards).forEach((card) => {
      const cardElement = card as HTMLElement;
      
      cardElement.addEventListener('mouseenter', () => {
        gsap.to(cardElement, {
          scale: 1.08,
          y: -10,
          duration: 0.4,
          ease: "power2.out"
        });
      });
      
      cardElement.addEventListener('mouseleave', () => {
        gsap.to(cardElement, {
          scale: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const stats = [
    { number: "10000", suffix: "+", label: "Active Investors" },
    { number: "500", suffix: "M+", label: "Assets Under Management" },
    { number: "98", suffix: "%", label: "Client Satisfaction" },
    { number: "24", suffix: "/7", label: "Support Available" }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-r from-green-500 via-green-600 to-green-500 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-400/20 to-transparent"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Trusted by thousands of investors worldwide
          </h2>
          <p ref={subtitleRef} className="text-xl text-green-100 max-w-3xl mx-auto">
            Join a growing community of smart investors who trust InvestPH 
            with their financial future.
          </p>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 transition-all duration-500 group-hover:bg-white/20 border border-white/20 group-hover:border-white/40">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  <span data-count={stat.number}>0</span>
                  <span>{stat.suffix}</span>
                </div>
                <div className="text-green-100 text-lg font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;