import React from "react";
import { FaMicrochip, FaDroplet } from "react-icons/fa6";
import { IoVolumeMute, IoVolumeHigh } from "react-icons/io5";
import { FaMicrophone, FaMinus } from "react-icons/fa";
import { TiBatteryCharge } from "react-icons/ti";
import { MdOutlineTouchApp, MdHearing } from "react-icons/md";

const Compare = () => {
  const products = [
    {
      name: "Aura Pro II",
      // Placeholder image URL for Aura Pro II, replace with actual image if available
      image: "./images/Headphonegreen.png",
      price: "$320",
      features: [
        { icon: <FaMicrochip size={20} />, description: "R1 Chip" },
        {
          icon: <IoVolumeMute size={20} />,
          description: "2x more Active Noise Cancellation",
        },
        {
          icon: <IoVolumeHigh size={20} />,
          description: "Personalized Spatial Audio",
        },
        { icon: <FaMinus size={20} />, description: "Lossless Audio" },
        { icon: <FaMinus size={20} />, description: "None" },
        { icon: <FaMinus size={20} />, description: "None" },
        {
          icon: <TiBatteryCharge size={20} />,
          description: "Up to 17 hours of listening",
        },
        { icon: <FaMinus size={20} />, description: "None" },
        {
          icon: <FaMicrophone size={20} />,
          description: "5 microphones total",
        },
      ],
    },
    {
      name: "Flow II",
      // Placeholder image URL for Flow II, replace with actual image if available
      image: "./images/flow.png",
      price: "$160",
      features: [
        { icon: <FaMicrochip size={20} />, description: "R2 Chip" },
        {
          icon: <IoVolumeMute size={20} />,
          description: "Active Noise Cancellation",
        },
        {
          icon: <IoVolumeHigh size={20} />,
          description: "Personalized Spatial Audio",
        },
        { icon: <FaMinus size={20} />, description: "None" },
        {
          icon: <MdHearing size={20} />,
          description: "Hearing Test and Hearing Protection",
        },
        { icon: <MdOutlineTouchApp size={20} />, description: "Touch sensor" },
        {
          icon: <TiBatteryCharge size={20} />,
          description: "Up to 6 hours of listening",
        },
        { icon: <FaDroplet size={20} />, description: "Water resistant" },
        {
          icon: <FaMicrophone size={20} />,
          description: "Dual beamforming microphones",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-6xl w-full p-6 md:p-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Compare Resonance Models
          </h1>
          <p className="text-gray-600 text-lg">
            Get help choosing. Chat with a Specialist.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm md:max-w-md border border-gray-200"
            >
              <div className="bg-gray-300 rounded-2xl w-full">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
                  {product.name}
                </h2>
                <div className="mb-6 p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-48 h-48 object-contain rounded-full mx-auto"
                  />
                </div>
                <p className="text-gray-700 text-lg mb-4 text-center">
                  Starting at {product.price}
                </p>
                <div className="text-center">
                  <button className="bg-gray-700 text-white font-medium py-2 px-6 rounded-full hover:bg-gray-800 transition duration-300 mb-8 shadow-md ">
                    Buy Now
                  </button>
                </div>
              </div>
              <div className="w-full">
                {product.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className={`flex items-center justify-center py-3 border-b border-gray-100 ${
                      featureIndex === product.features.length - 1
                        ? "last:border-b-0"
                        : ""
                    }`}
                  >
                    <div className="text-gray-600 mr-3">{feature.icon}</div>
                    <span className="text-gray-700 text-base">
                      {feature.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Compare;
