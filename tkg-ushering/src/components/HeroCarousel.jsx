import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import usher1 from "../assets/usher1.jpeg";
import usher2 from "../assets/usher2.jpeg";
import usher3 from "../assets/usher3.jpeg";

function HeroCarousel() {

  const slides = [usher1, usher2, usher3];

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{
        delay: 3000,
      }}
      loop={true}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div
            className="h-screen bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide})`,
            }}
          >
            <div className="h-full bg-black/60 flex justify-center items-center">
              <div className="text-center text-white">

                <h1 className="text-6xl font-bold mb-4">
                  TKG Ushering Services
                </h1>

                <p className="text-xl">
                  Professional Wedding & Funeral Ushering
                </p>

              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroCarousel;