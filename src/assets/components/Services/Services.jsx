import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import ServiceCard from "./ServicesCard";
import { servicesData } from "../../data/servicesData";

const Services = () => {
  return (
    <section id="services" className="py-24">
      <Container>
        <SectionTitle
          subtitle="Our Services"
          title="Everything You Need"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              {...service}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;