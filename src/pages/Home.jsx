import React from "react";

const Home = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row justify-between items-center p-10 bg-gray-50">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Creative Advertising Solutions for Modern Brands
          </h1>
          <h3 className="text-lg text-gray-600">
            We help your business reach the right audience with powerful ideas.
          </h3>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Marketing visuals"
            className="rounded-lg transform hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="text-center p-10 bg-white">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">About Us</h2>
        <p className="text-gray-600 mb-4 max-w-3xl mx-auto">
          ChakraCom is a creative agency specializing in digital marketing,
          branding, and production. We craft impactful ideas that drive growth.
        </p>
        <a href="/about" className="text-blue-600 font-medium hover:underline">
          More About Us →
        </a>
      </section>

      {/* Our Services */}
      <section className="p-10 bg-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: "Digital Marketing", link: "#" },
            { title: "Brand Strategy", link: "#" },
            { title: "Video Production", link: "#" },
            { title: "Social Media Management", link: "#" },
            { title: "Graphic Design", link: "#" },
            { title: "Web Development", link: "#" },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-2xl transition"
            >
              <h3 className="text-lg font-bold mb-3">{service.title}</h3>
              <a href={service.link} className="text-blue-600 hover:underline">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Get Quote */}
      <section className="text-center bg-blue-600 text-white py-12">
        <h2 className="text-3xl font-semibold mb-4">Ready to Grow Your Brand?</h2>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-md font-medium">
          Get a Quote
        </button>
      </section>
    </div>
  );
};

export default Home;
