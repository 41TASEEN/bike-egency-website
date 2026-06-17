import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import BikeCard from "./BikesCard";
import { bikesData } from "../../data/bikesData";

const Bikes = () => {
  return (
    <section id="bikes" className="py-24">
      <Container>
        <SectionTitle
          subtitle="Featured Bikes"
          title="Explore Popular Bikes"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bikesData.map((bike) => (
            <BikeCard
              key={bike.id}
              {...bike}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Bikes;