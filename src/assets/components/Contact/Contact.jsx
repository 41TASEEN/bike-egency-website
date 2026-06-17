import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    toast.success("Message Sent Successfully");

    reset();
  };

  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionTitle
          subtitle="Contact"
          title="Get In Touch"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}

          <div>
            <h3 className="text-3xl font-bold mb-5">
              Contact Information
            </h3>

            <div className="space-y-4">
              <p>📍 Agwar, Uttar Pradesh</p>
              <p>📞 +91 9876543210</p>
              <p>📧 info@bikeagency.com</p>
            </div>
          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <input
              {...register("name")}
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border"
            />

            <input
              {...register("email")}
              placeholder="Email"
              className="w-full p-4 rounded-xl border"
            />

            <input
              {...register("phone")}
              placeholder="Phone"
              className="w-full p-4 rounded-xl border"
            />

            <textarea
              {...register("message")}
              rows="5"
              placeholder="Message"
              className="w-full p-4 rounded-xl border"
            />

            <button
              className="bg-orange-500 text-white px-8 py-4 rounded-xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
};

export default Contact;