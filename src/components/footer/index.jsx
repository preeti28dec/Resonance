import { BiBarChart } from "react-icons/bi";
import { AiOutlineDiscord, AiOutlineX } from "react-icons/ai";
import { BsInfinity } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#f7f5f2] to-[#e5e3e0] font-sans">
      <div className="text-center py-10 px-4">
        <h2 className="text-4xl font-bold text-neutral-800 mb-4">
          Sound. Presence. Purpose.
        </h2>
        <p className="text-neutral-500 text-lg font-medium mb-1">
          Focused on crafting immersive audio experiences.
        </p>
        <p className="text-neutral-500 text-lg font-medium">
          We believe sound should not just be heard—it should move you.
        </p>
        <div className="mt-6 space-x-4">
          <button className="rounded-full bg-white border border-neutral-300 text-sm px-6 py-2 shadow-sm hover:shadow-md transition">
            Aura Pro II
          </button>
          <button className="rounded-full bg-white border border-neutral-300 text-sm px-6 py-2 shadow-sm hover:shadow-md transition">
            Flow II
          </button>
        </div>
      </div>

      <div className="border-t border-neutral-300">
        <div className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 text-sm text-neutral-600">
          <div className="flex items-center font-semibold text-lg mb-2 sm:mb-0">
            <BiBarChart className="mr-2 text-xl" />
            Resonance
          </div>
          <div className="flex items-center space-x-4">
            <p>© 2025 Resonance. All rights reserved.</p>
            <AiOutlineDiscord className="text-2xl hover:text-neutral-800 cursor-pointer" />
            <AiOutlineX className="text-2xl hover:text-neutral-800 cursor-pointer" />
            <BsInfinity className="text-2xl hover:text-neutral-800 cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
