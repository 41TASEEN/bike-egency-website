import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import TestimonialsCard from "./TestimonialsCard";
import { testimonialsData } from "../../data/testimonialsData";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24">
      <Container>
        <SectionTitle
          subtitle="Testimonials"
          title="What Customers Say"
        />

        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            1024: {
              slidesPerView: 2,
            },
          }}
        >
          {testimonialsData.map((item) => (
            <SwiperSlide key={item.id}>
              <TestimonialsCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default Testimonials;