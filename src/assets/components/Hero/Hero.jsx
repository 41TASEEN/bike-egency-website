import { motion } from "framer-motion";
import HeroSlider from "./HeroSlider";
import Container from "../Common/Container";
import Button from "../Common/Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-medium">
              Premium Bike Agency
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Ride Your
              <span className="text-orange-500">
                {" "}
                Dream Bike
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
              Discover premium sports bikes,
              adventure bikes, cruisers and
              electric bikes with affordable
              pricing and trusted support.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button className="bg-orange-500 text-white hover:bg-orange-600">
                Explore Bikes
              </Button>

              <Button className="border border-slate-300 dark:border-slate-700">
                Book Test Ride
              </Button>
            </div>

            {/* Stats */}

            <div className="grid grid-cols-3 gap-5 mt-12">
              <div>
                <h3 className="text-3xl font-bold">
                  5000+
                </h3>

                <p className="text-slate-500">
                  Customers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  200+
                </h3>

                <p className="text-slate-500">
                  Bikes
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  10+
                </h3>

                <p className="text-slate-500">
                  Years
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <HeroSlider />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;