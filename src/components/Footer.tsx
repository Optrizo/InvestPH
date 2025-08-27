import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: "Product",
      links: ["Features", "Security", "Pricing", "API"]
    },
    {
      title: "Company",
      links: ["About", "Careers", "Press", "Contact"]
    },
    {
      title: "Resources",
      links: ["Blog", "Help Center", "Community", "Guides"]
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "Cookie Policy", "Disclaimer"]
    }
  ];

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "#", label: "Email" }
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-4">InvestPH</h3>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              The modern investment platform that gives you an unfair advantage. 
              Smart banking, intelligent investing, and powerful tools for wealth building.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4 text-lg">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-green-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400">
            © 2025 InvestPH. All rights reserved.
          </p>
          <p className="text-gray-400 mt-2 sm:mt-0">
            Made with ❤️ for smart investors
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;