import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";
import OrderModal from "../components/OrderModal";

const LandingPage = () => {
  const handleExplore = (index) => {
    console.log("Explore Car Listing Page", index);
  };

  const [orderModalVisible, setOrderModalVisible] = useState(false);
  const [orderDefaultType, setOrderDefaultType] = useState(null);

  const handleOrder = (type) => {
    setOrderDefaultType(type || "Sedan");
    setOrderModalVisible(true);
  };

  const [showExplorePanel, setShowExplorePanel] = useState(false);
  const carTypes = [
    {
      id: 1,
      icon: (
        <img
          src="https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Sedan"
          className="w-full h-40 object-cover rounded-lg"
        />
      ),
      title: "Sedan",
      description: "Comfortable, efficient everyday car.",
    },
    {
      id: 2,
      icon: (
        <img
          src="https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="SUV"
          className="w-full h-40 object-cover rounded-lg"
        />
      ),
      title: "SUV",
      description: "Spacious and capable for family trips.",
    },
    {
      id: 3,
      icon: (
        <img
          src="https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Sports Car"
          className="w-full h-40 object-cover rounded-lg"
        />
      ),
      title: "Sports",
      description: "High-performance cars for enthusiasts.",
    },
    {
      id: 4,
      icon: (
        <img
          src="https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Electric Car"
          className="w-full h-40 object-cover rounded-lg"
        />
      ),
      title: "Electric",
      description: "Clean and efficient electric vehicles.",
    },
  ];

  const handleExploreToggle = () => {
    setShowExplorePanel(s => !s);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen w-full">
      <Navbar onGetStarted={() => handleOrder("Sedan")} />

      {/* Hero Section */}
      <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 xl:px-32 py-20 md:py-32 gap-12">
        <div className="w-full md:w-1/2">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
            Drive the Future with{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Style & Power
            </span>
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Discover top-performing cars with modern design, advanced
            technology, and unmatched driving comfort.
          </p>
          <PrimaryButton
            label="Order Now →"
            onClick={() => handleOrder("Sedan")}
            type="primary"
          />
        </div>

        <div className="w-full md:w-1/2">
          <img
            src="https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Luxury Car"
            className="rounded-3xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="w-full py-24 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h3>
            <p className="text-gray-600 text-lg">
              Experience innovation, power, and style with every ride.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              icon="⚡"
              title="Fast Performance"
              description="Experience lightning-fast acceleration and efficient engines designed for maximum performance."
              onClick={() => handleOrder("Sports")}
            />
            <Card
              icon="🧠"
              title="Smart Technology"
              description="Our cars are equipped with cutting-edge AI and safety systems for a smarter drive."
              onClick={() => handleOrder("Electric")}
            />
            <Card
              icon="🎨"
              title="Custom Design"
              description="Tailor your car’s design and interior to match your unique style and personality."
              onClick={() => handleOrder("Sedan")}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white text-center py-20 px-6 md:px-12">
        <div className="w-full">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Launch Your Next Drive?
          </h3>
          <p className="mb-10 text-lg text-indigo-100">
            Join thousands of satisfied drivers who trust our modern car
            technology to deliver unmatched performance and comfort.
          </p>
          <PrimaryButton
            label="Explore Our Cars"
            onClick={handleExploreToggle}
            type="secondary"
          />
        </div>
      </section>

      {/* Explore panel: show different car types */}
      {showExplorePanel && (
        <section className="w-full py-12 px-6 md:px-12 lg:px-20 xl:px-32 bg-white">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold mb-6">Explore Car Types</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {carTypes.map((c) => (
                <Card
                  key={c.id}
                  icon={c.icon}
                  title={c.title}
                  description={c.description}
                  onClick={() => handleOrder(c.title)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <OrderModal
        visible={orderModalVisible}
        onClose={() => setOrderModalVisible(false)}
        defaultType={orderDefaultType}
      />

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-gray-400 text-center py-8">
        <p className="text-sm">
          © 2025 CarBrand. All rights reserved. Designed with ❤️ using React &
          Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
