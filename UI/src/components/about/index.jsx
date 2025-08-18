import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="relative bg-white text-gray-800 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-[#1e3c72] to-[#2a5298] bg-clip-text text-transparent">
              Cartify
            </span>
          </h2>
          <p className="text-lg leading-relaxed mb-4">
            Cartify is your all-in-one shopping destination, designed to make
            online shopping{" "}
            <span className="font-semibold bg-gradient-to-r from-[#1e3c72] to-[#2a5298] bg-clip-text text-transparent">
              smarter, faster, and more enjoyable
            </span>
            . Whether you're searching for fashion, electronics, or home
            essentials, Cartify delivers{" "}
            <span className="bg-gradient-to-r from-[#1e3c72] to-[#2a5298] bg-clip-text text-transparent font-semibold">
              quality products at unbeatable prices
            </span>
            .
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Our mission is simple: to empower customers with a seamless, secure,
            and personalized shopping experience. With{" "}
            <span className="font-semibold bg-gradient-to-r from-[#1e3c72] to-[#2a5298] bg-clip-text text-transparent">
              easy navigation, quick checkout, and reliable delivery
            </span>
            , Cartify brings convenience right to your doorstep.
          </p>
          <Link to="/shop">
            <button className="px-6 py-3 bg-gradient-to-r from-[#1e3c72] to-[#2a5298] text-white font-semibold rounded-2xl shadow-lg hover:opacity-90 transition-all">
              Start Shopping
            </button>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="Cartify Shopping"
            className="w-72 md:w-96 drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
