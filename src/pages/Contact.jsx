import React from "react";

const Contact = () => {
  return (
    <div className="p-10 mt-20 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Contact Us</h1>

      <p className="text-gray-600 mb-6">
        We’d love to hear from you! Fill out the form below to get in touch.
      </p>

      <form className="grid gap-4">
        <input type="text" placeholder="Name" className="border rounded p-2" />
        <input type="email" placeholder="Email" className="border rounded p-2" />
        <textarea placeholder="Message" className="border rounded p-2" rows="5"></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
