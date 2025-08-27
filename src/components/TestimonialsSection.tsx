import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const testimonials = testimonialsRef.current;

    if (!section || !title || !subtitle || !testimonials) return;

    // Set initial states
    gsap.set([title, subtitle], { opacity: 0, y: 60 });
    gsap.set(testimonials.children, { opacity: 0, y: 120, rotationY: -25, scale: 0.8 });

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

    // Testimonials reveal animation
    ScrollTrigger.create({
      trigger: testimonials,
      start: "top 80%",
      onEnter: () => {
        gsap.to(testimonials.children, {
          opacity: 1,
          y: 0,
          rotationY: 0,
          scale: 1,
          duration: 1.6,
          stagger: 0.2,
          ease: "back.out(1.1)"
        });
      }
    });

    // Continuous subtle animation
    gsap.to(testimonials.children, {
      y: "+=10",
      duration: 4,
      ease: "sine.inOut",
      stagger: 0.5,
      yoyo: true,
      repeat: -1
    });

    // Interactive hover effects
    const testimonialCards = testimonials.children;
    Array.from(testimonialCards).forEach((card, index) => {
      const cardElement = card as HTMLElement;
      
      cardElement.addEventListener('mouseenter', () => {
        gsap.to(cardElement, {
          y: -20,
          scale: 1.05,
          rotationY: 5,
          duration: 0.5,
          ease: "power2.out"
        });
        
        // Subtle effect on other cards
        Array.from(testimonialCards).forEach((otherCard, otherIndex) => {
          if (otherIndex !== index) {
            gsap.to(otherCard, {
              scale: 0.95,
              opacity: 0.7,
              duration: 0.5,
              ease: "power2.out"
            });
          }
        });
      });
      
      cardElement.addEventListener('mouseleave', () => {
        gsap.to(testimonialCards, {
          y: 0,
          scale: 1,
          rotationY: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Tech Entrepreneur",
      content: "InvestPH transformed how I manage my business finances. The AI-powered insights have helped me optimize my investment strategy and grow my portfolio by 40% this year.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Michael Rodriguez",
      role: "Small Business Owner",
      content: "The seamless integration between banking and investing is exactly what I needed. InvestPH's platform makes complex financial decisions simple and intuitive.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Emily Johnson",
      role: "Financial Advisor",
      content: "I recommend InvestPH to all my clients. The security, transparency, and performance are unmatched in the industry. It's the future of investment banking.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-40 h-40 bg-green-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-60 h-60 bg-blue-200/30 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What our clients say about <span className="text-green-500">InvestPH</span>
          </h2>
          <p ref={subtitleRef} className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real investors and 
            business owners have to say about their experience with InvestPH.
          </p>
        </div>

        <div ref={testimonialsRef} className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-white rounded-3xl p-8 shadow-lg h-full transform transition-all duration-500 group-hover:shadow-2xl border border-gray-100 group-hover:border-green-200">
                <div className="flex items-center mb-6">
                  <Quote className="w-8 h-8 text-green-500 mr-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }} />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 text-lg group-hover:text-gray-800 transition-colors duration-300">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-300">{testimonial.name}</div>
                    <div className="text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;