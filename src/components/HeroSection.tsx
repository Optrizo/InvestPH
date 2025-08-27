import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp } from 'lucide-react';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const card = cardRef.current;
    const background = backgroundRef.current;

    if (!section || !title || !subtitle || !cta || !card || !background) return;

    // Set initial states
    gsap.set([title.children, subtitle, cta, card], { opacity: 0 });
    gsap.set(title.children, { y: 80, rotationX: -15 });
    gsap.set(subtitle, { y: 40, scale: 0.95 });
    gsap.set(cta, { y: 30, scale: 0.9 });
    gsap.set(card, { x: 150, y: 50, rotation: 8, scale: 0.8 });
    gsap.set(background, { scale: 1.1 });

    // Main entrance animation
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.to(background, {
      scale: 1,
      duration: 2,
      ease: "power2.out"
    })
    .to(title.children, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 1.4,
      stagger: 0.15,
      ease: "back.out(1.2)"
    }, "-=1.5")
    .to(subtitle, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.8")
    .to(cta, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "back.out(1.1)"
    }, "-=0.6")
    .to(card, {
      opacity: 1,
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 1.6,
      ease: "power3.out"
    }, "-=1");

    // Parallax scroll effects
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(card, {
          y: -100 * progress,
          rotation: 5 * progress,
          scale: 1 - 0.1 * progress,
          duration: 0.3
        });
        gsap.to(title, {
          y: -50 * progress,
          opacity: 1 - progress * 0.5,
          duration: 0.3
        });
        gsap.to(background, {
          scale: 1 + 0.1 * progress,
          duration: 0.3
        });
      }
    });

    // Continuous floating animation for card
    gsap.to(card, {
      y: "+=15",
      rotation: "+=2",
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen pt-16 relative overflow-hidden">
      <div ref={backgroundRef} className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-green-50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 ref={titleRef} className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block text-gray-900">Give yourself an</span>
              <span className="block text-green-500">unfair advantage.</span>
            </h1>
            
            <p ref={subtitleRef} className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              InvestPH is everything your business bank should be, and more. 
              Smart investing, seamless banking, and powerful tools to grow your wealth.
            </p>
            
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center group">
                Apply for Beta Access
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-green-500 hover:text-green-500 transition-all duration-300">
                Learn More
              </button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-sm text-gray-600">Join 10,000+ investors</span>
              </div>
            </div>
          </div>

          {/* Right Content - Investment Card */}
          <div className="relative">
            <div ref={cardRef} className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 backdrop-blur-sm bg-white/90">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Portfolio Overview</h3>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Value</span>
                  <span className="text-3xl font-bold text-gray-900">$127,843</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">24h Change</span>
                  <span className="text-lg font-semibold text-green-500">+$2,847 (+2.3%)</span>
                </div>
                
                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-600">Stocks</div>
                      <div className="text-lg font-bold text-gray-900">$89,234</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Crypto</div>
                      <div className="text-lg font-bold text-gray-900">$23,445</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Bonds</div>
                      <div className="text-lg font-bold text-gray-900">$15,164</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;