import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const navbarRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLHeadingElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  useEffect(() => {
    const navbar = navbarRef.current;
    const logo = logoRef.current;
    const menu = menuRef.current;
    const cta = ctaRef.current;

    if (!navbar || !logo || !menu || !cta) return;

    // Set initial states
    gsap.set([logo, menu.children, cta.children], { opacity: 0, y: -30 });

    // Initial navbar entrance animation
    const tl = gsap.timeline({ delay: 0.1 });
    
    tl.to(navbar, {
      opacity: 1,
      duration: 0.1
    })
    .to(logo, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "back.out(1.4)"
    })
    .to(menu.children, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.4")
    .to(cta.children, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3");

    // Navbar scroll animation
    ScrollTrigger.create({
      start: "top -50",
      end: "99999",
      toggleClass: { className: "scrolled", targets: navbar },
      onUpdate: (self) => {
        if (self.direction === 1) {
          // Scrolling down
          gsap.to(navbar, {
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      }
    });

    // Logo hover animation
    logo.addEventListener('mouseenter', () => {
      gsap.to(logo, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    logo.addEventListener('mouseleave', () => {
      gsap.to(logo, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'Our Users', href: '#users' },
    { name: 'Community', href: '#community' },
  ];

  return (
    <nav 
      ref={navbarRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 navbar-transparent"
      style={{ opacity: 0 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 ref={logoRef} className="text-2xl font-bold text-gray-900 cursor-pointer">
              InvestPH
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div ref={menuRef} className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-500 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-green-500 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105">
              Log In
            </button>
            <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Apply for Beta Access
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-500 p-2 transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-xl border border-gray-100">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-500 block px-3 py-2 text-base font-medium transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-2 space-y-2">
                <button className="w-full text-left text-gray-700 hover:text-green-500 px-3 py-2 text-base font-medium transition-colors duration-300">
                  Log In
                </button>
                <button className="w-full bg-black text-white px-3 py-2 rounded-full text-base font-medium hover:bg-gray-800 transition-colors duration-300">
                  Apply for Beta Access
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .navbar-transparent {
          background-color: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .scrolled {
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;