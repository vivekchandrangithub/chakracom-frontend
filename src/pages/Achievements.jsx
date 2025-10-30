import React from "react";

const Achievements = () => {
  const awards = [
    { year: 2022, title: "Best Regional Ad Campaign", desc: "Awarded by Kerala Marketing Association" },
    { year: 2021, title: "Top Creative Agency in South India", desc: "Recognized for outstanding work" },
  ];

  return (
    <div className="p-10 mt-20 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Our Achievements
      </h1>
      {awards.map((item, index) => (
        <div key={index} className="mb-4 p-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="text-gray-500">{item.desc}</p>
          <span className="text-sm text-gray-400">{item.year}</span>
        </div>
      ))}
    </div>
  );
};

export default Achievements;
