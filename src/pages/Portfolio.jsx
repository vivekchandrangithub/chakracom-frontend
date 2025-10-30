import React from "react";

const Portfolio = () => {
  const works = [
    { title: "TV Ad Campaign - XYZ Brand", img: "https://via.placeholder.com/300x200" },
    { title: "Social Media Strategy - ABC Company", img: "https://via.placeholder.com/300x200" },
    { title: "Product Launch - LMN Brand", img: "https://via.placeholder.com/300x200" },
  ];

  return (
    <div className="p-10 mt-20">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Our Portfolio
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {works.map((item, index) => (
          <div key={index} className="bg-white shadow-lg rounded-lg p-4">
            <img src={item.img} alt={item.title} className="rounded-md mb-3" />
            <h3 className="font-semibold text-gray-700">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
