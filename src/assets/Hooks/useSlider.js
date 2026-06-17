import { useEffect, useState } from "react";

const useSlider = (length, delay = 5000) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % length);
    }, delay);

    return () => clearInterval(slider);
  }, [length, delay]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? length - 1 : prev - 1
    );
  };

  return {
    current,
    nextSlide,
    prevSlide,
  };
};

export default useSlider;