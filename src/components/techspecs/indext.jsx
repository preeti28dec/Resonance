import React from "react";

const sections = [
  {
    title: "Audio Technology",
    content: [
      "Custom-tuned 40mm Resonance™ drivers for deep bass.",
      "Ultra-low distortion signal processing.",
      "Adaptive Sound Sculpting™ — real-time EQ.",
      "Spatial Audio Calibration with dynamic head tracking.",
      "Natural Voice Isolation for calls, focus, and immersive listening.",
      "Pressure-balancing acoustic vents for long-wear comfort.",
    ],
  },
  {
    title: "Intelligence",
    content: [
      "Dual noise-targeting microphones.",
      "Internal ear-position mic for personalized audio tuning.",
      "Proximity & motion sensors to detect wear and usage.",
      "Gesture-aware force sensor for effortless control.",
      "Accelerometer-assisted voice capture for clarity on the move.",
    ],
  },
  {
    title: "Power",
    content: [
      "Custom-designed R2 Sound Core chip.",
      "Advanced audio algorithms tuned for emotional clarity.",
      "Onboard neural audio engine for Spatial Audio and Adaptive EQ.",
    ],
  },
  {
    title: "Controls",
    content: [
      "Tap once to play/pause or answer a call.",
      "Tap twice to skip forward or end a call.",
      "Tap three times to rewind.",
      "Press and hold to access voice assistant.",
      "Automatic mute when removed, smart resume when worn.",
    ],
  },
  {
    title: "Built For The Elements",
    content: [
      "Rated IPX4 for sweat and weather resistance.",
      "Designed for long sessions, light activity, or relaxed stillness.",
    ],
  },
  {
    title: "Battery",
    content: [
      "Up to 36 hours total listening time with case.",
      "Up to 8 hours on a single charge.",
      "Four extra recharges in the power case.",
      "USB-C charging + Qi-compatible wireless charging.",
      "LED status light + find-my-compatible tone alerts.",
    ],
  },
  {
    title: "Connectivity",
    content: [
      "Bluetooth 5.3 low-latency audio.",
      "Multipoint connection with touch handoff.",
      "Seamless pairing across all your devices.",
    ],
  },
  {
    title: "Materials",
    content: [
      "100% recycled aluminum in external frames.",
      "Eco-blend resin in padding.",
      "Paper-only magnets sourced with reclaimed materials.",
      "Plastic-free, fiber-based packaging.",
      "Assembled in Zero-Waste certified facilities.",
    ],
  },
  {
    title: "Sustainability & Materials",
    content: [
      "100% recycled aluminum in external frames.",
      "Eco-blend resin in padding.",
      "Paper-only magnets sourced with reclaimed materials.",
      "Plastic-free, fiber-based packaging.",
      "Assembled in Zero-Waste certified facilities.",
    ],
  },
];

const Section = ({ title, content }) => (
  <div className="border-b border-black p-6">
    <div className="flex flex-col md:flex-row justify-center p-4 max-w-[1200px] mx-auto">
      <div className="text-2xl font-semibold w-full md:w-[30%] mb-4 md:mb-0">
        {title}
      </div>
      <ul className="w-full md:w-[70%] px-2 text-base leading-relaxed space-y-1 text-gray-700">
        {content.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  </div>
);

export default function TechSpecs() {
  return (
    <div className="bg-[#f5f5f5] text-gray-900 font-sans">
      <div className="border-b border-black">
        <div className="max-w-[1200px] mx-auto px-4 py-6 ">
          <div className="flex flex-col md:flex-row r p-4 max-w-[1200px] mx-auto">
            <div className="text-2xl font-semibold w-full md:w-[30%] mb-4 md:mb-0">
              Color
            </div>
            <div className="flex flex-col items-center">
              <img
                src="./images/Headphonegreen.png"
                alt="loading..."
                className="w-[200px] md:w-[300px] object-contain"
              />
              <div className="flex justify-center items-center flex-wrap mt-4">
                <div className="rounded-full w-10 h-10 mx-2 bg-[#c49822]"></div>
                <div className="rounded-full w-10 h-10 mx-2 bg-[#9c9a6f]"></div>
                <div className="rounded-full w-10 h-10 mx-2 bg-[#8c4440]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {sections.map((section, index) => (
        <Section key={index} title={section.title} content={section.content} />
      ))}
    </div>
  );
}
