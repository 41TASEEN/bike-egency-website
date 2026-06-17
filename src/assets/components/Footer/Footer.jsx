import Container from "../Common/Container";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <Container>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Bike Agency
            </h3>

            <p>
              Premium bike dealership and
              services.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Company
            </h4>

            <ul className="space-y-2">
              <li>About</li>
              <li>Services</li>
              <li>Features</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Support
            </h4>

            <ul className="space-y-2">
              <li>FAQ</li>
              <li>Contact</li>
              <li>Help Center</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Newsletter
            </h4>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg text-black"
            />
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center">
          © 2026 Bike Agency. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;