import React from "react";
import "./testimonials.css";
import { Data } from "./Data";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

const Testimonials = () => {
  return (
    <section className="testimonial section">
      <h2 className="section__title">What people say</h2>
      <span className="section__subtitle">Testimonials</span>

      <Swiper
        className="testimonial__container container"
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        // Removed loopAdditionalSlides to fix the "skipping" issue
        grabCursor={true}
        // observer fixes the "missing card" / "swipe not working" issue in React
        observer={true}
        observeParents={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
      >
        {Data.map(({ id, image, title, description }) => (
          <SwiperSlide key={id}>
            <div className="testimonial__card">
              <img src={image} alt={title} className="testimonial__img" />
              <h3 className="testimonial__name">{title}</h3>
              <p className="testimonial__description">{description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;