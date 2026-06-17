import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      phone: "",
      email: "",
      password: "",
    });

  const handleSignup = () => {
    localStorage.setItem(
      "userName",
      formData.name
    );

    localStorage.setItem(
      "userEmail",
      formData.email
    );

    navigate("/login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/image/hero/Kawasaki-Ninja-2.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="relative z-10 w-full max-w-md p-8 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl"
      >
        <h1 className="text-4xl font-bold text-center text-white">
          Create Account
        </h1>

        <div className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                password:
                  e.target.value,
              })
            }
          />

          <button
            onClick={handleSignup}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 rounded-xl text-white font-semibold"
          >
            Create Account
          </button>
        </div>

        <p className="text-center text-white mt-6">
          Already Have Account?
          <Link
            to="/login"
            className="text-orange-400 ml-2"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;