import React from 'react';

function SubFooter() {
  const links = [
    { title: "Amazon Music", desc: "Stream millions\nof songs" },
    { title: "Amazon Ads", desc: "Reach customers\nwherever they\nspend their time" },
    { title: "6pm", desc: "Score deals\non fashion brands" },
    { title: "AbeBooks", desc: "Books, art\n& collectibles" },
    { title: "ACX", desc: "Audiobook Publishing\nMade Easy" },
    { title: "Sell on Amazon", desc: "Start a Selling\nAccount" },
    { title: "Veeqo", desc: "Shipping Software\nInventory\nManagement" },
    { title: "Amazon Business", desc: "Everything For\nYour Business" },
    { title: "AmazonGlobal", desc: "Ship Orders\nInternationally" },
    { title: "Amazon Web Services", desc: "Scalable Cloud\nComputing Services" },
    { title: "Audible", desc: "Listen to Books &\nOriginal\nAudio Performances" },
    { title: "Box Office Mojo", desc: "Find Movie\nBox Office Data" },
    { title: "Goodreads", desc: "Book reviews\n&\nrecommendations" },
    { title: "IMDb", desc: "Movies, TV\n& Celebrities" },
    { title: "IMDbPro", desc: "Get Info\nEntertainment\nProfessionals Need" },
    { title: "Kindle Direct Publishing", desc: "Indie Digital &\nPrint Publishing\nMade Easy" },
    { title: "Prime Video Direct", desc: "Video Distribution\nMade Easy" },
    { title: "Shopbop", desc: "Designer\nFashion Brands" },
    { title: "Woot!", desc: "Deals and\nShenanigans" },
    { title: "Zappos", desc: "Shoes &\nClothing" },
    { title: "Ring", desc: "Smart Home\nSecurity Systems" },
    { title: "eero WiFi", desc: "Stream 4K Video\nin Every Room" },
    { title: "Blink", desc: "Smart Security\nfor Every Home" },
    { title: "Neighbors App", desc: "Real-Time Crime\n& Safety Alerts" },
    { title: "Amazon Subscription Boxes", desc: "Top subscription\nboxes – right to\nyour door" },
    { title: "PillPack", desc: "Pharmacy\nSimplified" },
  ];

  return (
    <div className="bg-[#131A22] text-white pt-10 pb-8 px-8 border-t border-gray-800">
      
    
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-x-8 gap-y-6 text-[11px] leading-tight mb-10">
        {links.map((item, index) => (
          <div key={index} className="group cursor-pointer">
            <h6 className="font-semibold text-gray-200 group-hover:underline mb-0.5">
              {item.title}
            </h6>
            <p className="text-gray-400 group-hover:underline whitespace-pre-line">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      
      <div className="flex flex-col items-center justify-center space-y-4 text-xs text-gray-300">
        <div className="flex flex-wrap justify-center gap-4 text-center">
          <p className="hover:underline cursor-pointer">Conditions of Use</p>
          <p className="hover:underline cursor-pointer">Privacy Notice</p>
          <p className="hover:underline cursor-pointer">Consumer Health Data Privacy Disclosure</p>
          <p className="hover:underline cursor-pointer">Your Ads Privacy Choices</p>
        </div>
        
        <p>© 1996-2025, Amazon.com, Inc. or its affiliates</p>
      </div>
    </div>
  );
}

export default SubFooter;