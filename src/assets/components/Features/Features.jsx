import {
  FaMotorcycle,
  FaTools,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";

const features = [
  {
    id: 1,
    icon: <FaMotorcycle />,
    title: "Premium Bikes",
    description:
      "Choose from a wide range of premium sports, cruiser and adventure bikes.",
  },
  {
    id: 2,
    icon: <FaTools />,
    title: "Expert Service",
    description:
      "Professional maintenance and servicing by experienced technicians.",
  },
  {
    id: 3,
    icon: <FaShieldAlt />,
    title: "Warranty Support",
    description:
      "Extended warranty and complete support for peace of mind.",
  },
  {
    id: 4,
    icon: <FaHeadset />,
    title: "24/7 Assistance",
    description:
      "Dedicated customer support whenever you need help.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 bg-slate-50 dark:bg-slate-900"
    >
      <Container>
        <SectionTitle
          subtitle="Features"
          title="Why Choose Our Bike Agency"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl text-orange-500 mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;