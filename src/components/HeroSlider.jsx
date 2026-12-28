import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import heroBannerImg from '../assets/home-slider-1.png';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const SLIDES = [
  {
    title: (
      <>
        Fresh Products Delivered
        <br />
        to your Door
      </>
    ),
    subtitle: 'Fresh picks for your everyday shop',
    primaryText: 'Shop Now',
    primaryTo: '/products',
    primaryColor: 'text-green-600',
    secondaryText: 'View Deals',
    secondaryTo: '/products',
  },
  {
    title: (
      <>
        Premium Quality
        <br />
        For Every Day
      </>
    ),
    subtitle: 'Fresh from farm to your table',
    primaryText: 'Shop Now',
    primaryTo: '/products',
    primaryColor: 'text-blue-500',
    secondaryText: 'Learn More',
    secondaryTo: '/products',
  },
  {
    title: (
      <>
        Delivery Made Easy
        <br />
        At Your Door
      </>
    ),
    subtitle: 'Check delivery options at checkout',
    primaryText: 'Order Now',
    primaryTo: '/products',
    primaryColor: 'text-purple-500',
    secondaryText: 'Delivery Info',
    secondaryTo: '/contact',
  },
];

export function HeroSlider() {
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <section className="relative" aria-roledescription="carousel" aria-label="Featured promotions">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={{ prevEl, nextEl }}
        className="hero-swiper h-[400px]"
      >
        {SLIDES.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative flex h-[400px] items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${heroBannerImg})` }}
            >
              <div className="bg-linear-to-r from-green-500/90 to-green-400/50 flex h-full w-full items-center text-white">
                <div className="container mx-auto space-y-4 px-10 sm:px-14 lg:px-16">
                  <h1 className="max-w-xl text-2xl font-bold leading-tight md:text-3xl">
                    {slide.title}
                  </h1>
                  <p className="text-base md:text-lg text-white/95">{slide.subtitle}</p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      to={slide.primaryTo}
                      className={`inline-block rounded-md border-2 border-white bg-white px-6 py-2.5 text-sm font-semibold ${slide.primaryColor} hover:scale-105 transition-transform duration-200`}
                    >
                      {slide.primaryText}
                    </Link>
                    <Link
                      to={slide.secondaryTo}
                      className="inline-block rounded-md border-2 border-white/50 bg-transparent px-6 py-2.5 text-sm font-semibold text-white hover:scale-105 transition-transform duration-200"
                    >
                      {slide.secondaryText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={setPrevEl}
        type="button"
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-600 shadow-md hover:bg-white transition-colors"
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button
        ref={setNextEl}
        type="button"
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-600 shadow-md hover:bg-white transition-colors"
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </section>
  );
}
