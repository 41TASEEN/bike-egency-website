import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import useSlider from "../../hooks/useSlider";

const images = [
  "/image/hero/hero-bike-1.jpg",
  "/image/hero/hero-bike-2.jpg",
  "/image/hero/hero-bike-3.jpg",
  "/image/hero/hero-bike-4.jpg",
];

const HeroSlider = () => {
  const { current, nextSlide, prevSlide } = useSlider(
    images.length,
    4000
  );

  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-3xl shadow-2xl">
      {/* { Images } */}

      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Bike ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            current === index
              ? "opacity-100 scale-100"
              : "opacity-0 scale-110"
          }`}
        />
      ))}

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Controls */}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full"
      >
        <FaChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full"
      >
        <FaChevronRight />
      </button>

      {/* Dots */}

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-3 w-3 rounded-full ${
              current === index
                ? "bg-orange-500"
                : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;