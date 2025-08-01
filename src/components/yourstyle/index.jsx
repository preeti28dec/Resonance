import { useState } from "react";

const images = [
  { src: "./images/Headphoneyellow.png", color: "#c49822" },
  { src: "./images/Headphonegreen.png", color: "#9c9a6f" },
  { src: "./images/Headphonepink.png", color: "#8c4440" },
];

export default function YourStyle() {
  const [selected, setSelected] = useState(1);

  return (
    <div className="bg-[#f5f5f5] py-12 px-4">
      <div className="text-center text-3xl md:text-4xl font-semibold">
        Your Style. Your Sound.
      </div>
      <div className="text-center text-lg md:text-xl my-3 text-gray-600">
        Studio-grade acoustics that dissolve distractions and awaken clarity.
      </div>
      <div className="flex justify-center items-center transition-all duration-500">
        {images.map((item, index) => (
          <img
            key={index}
            src={item.src}
            alt="headphone"
            onClick={() => setSelected(index)}
            className={`cursor-pointer transition-all duration-500 mx-2
              ${
                selected === index
                  ? "w-3/4 md:w-1/2 scale-100 opacity-100 z-10"
                  : "hidden md:block md:w-1/4 scale-90 opacity-40 z-0"
              }`}
          />
        ))}
      </div>
      <div className="flex justify-center mt-6 mb-4">
        {images.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelected(index)}
            className={`w-6 h-6 mx-2 rounded-full cursor-pointer border-2 transition-transform duration-300 ${
              selected === index
                ? "border-black scale-110"
                : "border-transparent"
            }`}
            style={{ backgroundColor: item.color }}
          ></div>
        ))}
      </div>

      <p className="text-sm text-center text-gray-500">
        Choose a color that fits your flow.
      </p>
    </div>
  );
}
