import React from 'react';
import { Home, Globe, DollarSign } from 'lucide-react';

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: "Get to Know Us",
      links: ["Careers", "Blog", "About Explore", "Investor Relations", "Explore Devices", "Explore Science"]
    },
    {
      title: "Make Money with Us",
      links: ["Sell products on Explore", "Sell on Explore Business", "Sell apps on Explore", "Become an Affiliate", "Advertise Your Products", "Self-Publish with Us"]
    },
    {
      title: "Explore Payment Products",
      links: ["Explore Business Card", "Shop with Points", "Reload Your Balance", "Explore Currency Converter"]
    },
    {
      title: "Let Us Help You",
      links: ["Explore and COVID-19", "Your Account", "Your Orders", "Shipping Rates & Policies", "Returns & Replacements", "Help"]
    }
  ];

  return (
    <footer className="w-full font-sans text-white">
      <button 
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] py-4 text-sm font-medium transition-colors"
      >
        Back to top
      </button>

    
      <div className="bg-[#232f3e] py-12 px-4 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col gap-2">
              <h4 className="font-bold text-base mb-2">{section.title}</h4>
              {section.links.map((link, i) => (
                <a key={i} href="#" className="text-sm text-gray-300 hover:underline">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>


        <div className="border-t border-gray-600 mt-12 pt-8 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-1 opacity-90">
            <Home size={24} fill="white" />
            <span className="text-xl font-bold">Explore</span>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 border border-gray-500 rounded px-3 py-1.5 text-xs text-gray-300 hover:border-white">
              <Globe size={14} /> English
            </button>
            <button className="flex items-center gap-2 border border-gray-500 rounded px-3 py-1.5 text-xs text-gray-300 hover:border-white">
              <DollarSign size={14} /> USD - U.S. Dollar
            </button>
            <button className="flex items-center gap-2 border border-gray-500 rounded px-3 py-1.5 text-xs text-gray-300 hover:border-white">
               🇳🇵 Nepal
            </button>
          </div>
        </div>
      </div>

    
      <div className="bg-[#131a22] py-8 px-4 text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-300 mb-4">
          <a href="#" className="hover:underline">Conditions of Use</a>
          <a href="#" className="hover:underline">Privacy Notice</a>
          <a href="#" className="hover:underline">Your Ads Privacy Choices</a>
        </div>
        <p className="text-[11px] text-gray-400">
          © 1996-2025, Explore.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  );
};

export default Footer;