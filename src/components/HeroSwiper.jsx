import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade'; 

const HeroSwiper = () => {
  
  const slides = [
    {
      id: 1,
      image: "https://cdn.mos.cms.futurecdn.net/boXyTsnmUEAjxCYrYR2AdR-970-80.png",
      title: "Holiday Tech Deals",
      desc: "Save big on the latest gadgets and electronics for the season.",
      btnText: "Shop Electronics",
      color: "from-black/60"
    },
    {
      id: 2,
      image: "https://resource.logitechg.com/w_1800,h_1800,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/pro-series-fps-lp/gaming-fps-pro-lp-cross-link-fps.jpg?v=1",
      title: "Pro Gaming Gear",
      desc: "Level up your experience with high-performance peripherals.",
      btnText: "Explore Gaming",
      color: "from-blue-900/60"
    },
    {
      id: 3,
      image: "https://tse4.mm.bing.net/th/id/OIP.bkIdFrNx3mLgC7zF_A4kEAHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Smart Home Living",
      desc: "Automate your world with the latest smart devices and lighting.",
      btnText: "Shop Smart Home",
      color: "from-green-900/60"
    },
    {
      id: 4,
      image: "https://pyxis.nymag.com/v1/imgs/81f/2f2/86815cf75739c6a75e808278eb4aa21fee-sale-lede.1x.rsocial.w1200.jpg",
      title: "Winter Fashion Sale",
      desc: "Stay warm and stylish with our exclusive holiday collection.",
      btnText: "View Collection",
      color: "from-purple-900/60"
    },
    {
      id: 5,
      image: "https://th.bing.com/th/id/R.ca1e5398c81284ab2d858d1add26ccdb?rik=bmJJTBRLFmF0%2fA&pid=ImgRaw&r=0",
      title: "Ultimate Workstations",
      desc: "Powerful laptops and monitors built for creators and pros.",
      btnText: "Shop Laptops",
      color: "from-gray-900/60"
    }
  ];

  return (
    <section className="relative group h-[500px] lg:h-[650px] w-full bg-gray-200">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade" 
        speed={800}
        loop={true}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{
          clickable: true,
          el: '.swiper-pagination-custom',
          bulletClass: 'swiper-pagination-bullet-custom',
          bulletActiveClass: 'swiper-pagination-bullet-active-custom',
        }}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              
              <img 
                src={slide.image} 
                className="absolute inset-0 w-full h-full object-cover" 
                alt={slide.title} 
              />
              
        
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} via-transparent to-transparent z-10`} />


              <div className="relative z-20 h-full flex flex-col justify-center px-10 md:px-20 max-w-5xl">
                <h1 className="text-white text-6xl lg:text-[85px] font-black leading-[0.85] mb-6 drop-shadow-2xl tracking-tighter uppercase">
                  {slide.title.split(' ').map((word, i, arr) => (
                    <React.Fragment key={i}>
                      {word}{' '}
                      
                      {i === 1 && <br />}
                    </React.Fragment>
                  ))}
                </h1>
                <p className="text-white text-xl lg:text-3xl font-bold mb-10 drop-shadow-lg max-w-xl leading-snug opacity-95">
                  {slide.desc}
                </p>
                <button className="bg-[#00d5fa] hover:bg-white hover:text-[#1a9fb4] text-black font-black py-4 px-12 rounded-full text-xl w-fit shadow-2xl transition-all duration-300 transform active:scale-95 uppercase tracking-widest">
                  {slide.btnText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}


        <button className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-30 text-[#0095ff] hover:text-white transition-all duration-300 hover:scale-110 drop-shadow-md">
          <ChevronLeft size={90} strokeWidth={1} />
        </button>
        <button className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-30 text-[#0095ff] hover:text-white transition-all duration-300 hover:scale-110 drop-shadow-md">
          <ChevronRight size={90} strokeWidth={1} />
        </button>


        <div className="swiper-pagination-custom absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
    
        </div>
      </Swiper>

      
      <style dangerouslySetInnerHTML={{ __html: `
        .swiper-pagination-bullet-custom {
          width: 14px;
          height: 14px;
          background-color: white;
          border-radius: 50%;
          display: inline-block;
          cursor: pointer;
          opacity: 0.4;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .swiper-pagination-bullet-active-custom {
          background-color: #0095ff;
          opacity: 1;
          transform: scale(1.3);
          box-shadow: 0 0 10px rgba(0,149,255,0.5);
        }
      `}} />
    </section>
  );
};

export default HeroSwiper;