import React from 'react';
import { Link } from 'react-router-dom';

const AmazonCardRow = () => {
  
  const cards = [
    {
    id: 1,
      title: "Shop gifts by price",
      type: "quad",
      linkText: "Discover more for Holiday",
      
      items: [
        { label: "Under $10", img: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2025/HOL/Homepage/QC/DQC/HOL25-Peak_10595_HP_DQC_Gifts-by-Price_under10_V1_1x_186x116._SY116_CB797242024_.jpg", bg: "bg-[#880E4F]" }, 
        { label: "Under $25", img: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2025/HOL/Homepage/QC/DQC/HOL25-Peak_10598_HP_DQC_Gifts-by-Price_under25_V1_1x_186x116._SY116_CB797581088_.jpg", bg: "bg-[#880E4F]" }, 
        { label: "Under $50", img: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2025/HOL/Homepage/QC/DQC/HOL25-Peak_10601_HP_DQC_Gifts-by-Price_under50_V1_1x_186x116._SY116_CB797242024_.jpg", bg: "bg-[#880E4F]" }, 
        { label: "Deals",     img: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_SX679_.jpg", bg: "bg-[#880E4F]" }, 
      ]
    },
    {
      id: 2,
      title: "Save more on deals",
      type: "quad",
      linkText: "Discover more Holiday deals",
      items: [
        { label: "Fashion", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80", bg: "bg-[#004D40]" },
        { label: "Toys", img: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=300&q=80", bg: "bg-[#004D40]" },
        { label: "Home & Kitchen", img: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_kitchen_B0126LMDFK_01.23._SY116_CB619238939_.jpg", bg: "bg-[#004D40]" },
        { label: "Electronics", img: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=300&q=80", bg: "bg-[#004D40]" }
      ]
    },
    {
      id: 3,
      title: "Shop holiday gift guides",
      type: "single", 
      linkText: "Explore holiday gifts",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "Get your game on",
      type: "single",
      linkText: "Shop gaming",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-[#eaeded] p-5 flex justify-center items-center font-sans pb-25">
      <div className="flex flex-wrap justify-center gap-5 max-w-[1480px]">
        {cards.map((card) => (
          <div key={card.id} className="bg-white p-5 w-[330px] h-[420px] flex flex-col ">
            
            <h2 className="text-[21px] font-bold text-[#0F1111] mb-3 leading-tight">
              {card.title}
            </h2>

            
            <div className="flex-grow overflow-hidden mb-3">
              {card.type === 'quad' ? (
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 h-full">
                  {card.items.map((item, index) => (
                    <div key={index} className="flex flex-col h-full">
                      <div className={`flex-grow overflow-hidden ${item.bg} p-1 mb-1`}>
                         <img 
                           src={item.img} 
                           alt={item.label} 
                           className="w-full h-[100px] object-cover bg-white" 
                         />
                      </div>
                      <span className="text-[12px] text-[#0F1111] font-medium">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                
                <div className="h-full w-full">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              )}
            </div>

            
            <Link to="#"
              className="text-[#007185] text-[13px] hover:text-[#C7511F] hover:underline mt-auto block"
            >
              {card.linkText}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmazonCardRow;