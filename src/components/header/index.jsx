import { BiBarChart } from "react-icons/bi";

export default function Header() {
  return (
    <>
      <header className=" flex justify-between items-center px-6 py-4 shadow-sm sticky top-0 bg-[#d4cec8] z-[100]">
        <div className="font-bold text-xl flex items-center"><BiBarChart /> Resonance</div>
        <nav className="hidden md:flex space-x-4">
          <a href="/" className="hover:underline">
            Home
          </a>
          <a href="/tech-specs" className="hover:underline">
           Tech Specs
          </a>
          <button className="rounded-full px-4"><a href="/compare" className="hover:underline">Compare</a></button>
        </nav>
        <div className="md:hidden">
          <button className="text-xl">☰</button>
        </div>
      </header>

     
    </>
  );
}
