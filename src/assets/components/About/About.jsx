import { motion } from "framer-motion";
import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";

const About = () => {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle
          subtitle="About Us"
          title="Trusted Bike Agency Since 2015"
        />

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.img
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            src="/image/hero/about-bike-1.jpg"
            alt="About Bike Agency"
            className="rounded-3xl shadow-xl"
          />
 
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-4xl font-bold mb-6">
              Premium Bikes. Trusted Service.
            </h3>

            <p className="text-slate-600 dark:text-slate-300 mb-6">
              We help riders discover the perfect
              motorcycle with trusted support,
              transparent pricing, and excellent
              customer service.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <h4 className="text-3xl font-bold text-orange-500">
                  10+
                </h4>
                <p>Years</p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-orange-500">
                  5000+
                </h4>
                <p>Customers</p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-orange-500">
                  200+
                </h4>
                <p>Bikes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;