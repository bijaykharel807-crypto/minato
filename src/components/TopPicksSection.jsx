import React from 'react';
import TopPicksCard from './TopPicksCard';

const TopPicksSection = () => {
  const data = [
    {
      title: "Shop gifts by price",
      linkText: "Discover more for Holiday →",
      linkTo: "/holiday-gifts",
      items: [
        { label: "Under $10", image: "https://images.303magazine.com/uploads/2020/12/117671461_10158387579158898_3495817260039132082_o.jpg" },
        { label: "Under $25", image: "https://tse3.mm.bing.net/th/id/OIP.yWqm8i658bHLHve_0dKFeAHaJ4?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" },
        { label: "Under $50", image: "https://iskcontirupati.info/wp-content/uploads/2021/02/Gifts.jpg" },
        { label: "Deals", image: "https://d2j6dbq0eux0bg.cloudfront.net/images/86432988/3573094936.jpg" }
      ]
    },
    {
      title: "Save more on deals",
      linkText: "Discover more Holiday deals →",
      linkTo: "/deals",
      items: [
        { label: "Fashion", image: "https://fashinnovation.nyc/wp-content/uploads/2023/11/Fashion-Trends.jpg" },
        { label: "Toys", image: "https://th.bing.com/th/id/R.e06ca67264c40c08ae0c47a7f4f25b8a?rik=xriXAAT%2fSvkwjg&pid=ImgRaw&r=0" },
        { label: "Home & Kitchen", image: "https://tse4.mm.bing.net/th/id/OIP.6IDTDVYInw1c0qXj6Gb2pwHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" },
        { label: "Electronics", image: "https://tse4.mm.bing.net/th/id/OIP.v8mhx1HLMGYxCETviUSRgQHaDt?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" }
      ]
    },
    {
      title: "Shop holiday gift guides",
      linkText: "Explore holiday gifts →",
      linkTo: "/gift-guides",
      items: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800" // Single image URL
    },
    {
      title: "Get your game on",
      linkText: "Shop gaming →",
      linkTo: "/gaming",
      items: "https://files.qatarliving.com/post/2021/11/11/hyperX_gaming_accessories_qatar.jpg" // Single image URL
    }
  ];

  return (
    <section className="bg-gray-100 py-10 px-4 md:px-8 lg:px-12">
      <h2 className="text-[28px] font-bold text-[#0f1111] mb-6 tracking-tight">
        Explore Top Picks
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.map((card, index) => (
          <TopPicksCard 
            key={index}
            title={card.title}
            items={card.items}
            linkText={card.linkText}
            linkTo={card.linkTo}
          />
        ))}
      </div>
    </section>
  );
};

export default TopPicksSection;