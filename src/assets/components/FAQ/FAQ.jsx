import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import FAQItem from "./FAQItem";
import { faqData } from "../../data/faqData";

const FAQ = () => {
  return (
    <section id="faq" className="py-24">
      <Container>
        <SectionTitle
          subtitle="FAQ"
          title="Frequently Asked Questions"
        />

        <div className="max-w-4xl mx-auto space-y-5">
          {faqData.map((item) => (
            <FAQItem
              key={item.id}
              {...item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;