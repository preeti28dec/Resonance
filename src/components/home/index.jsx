import YourStyle from "./../yourstyle/index";
import Card from "./../card/index";
import EveryDetails from "./../everydetails/index";
import DreamLike from "./../dreamlike/index";
export default function Home() {
  return (
    <>
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="absolute top-1/4 w-full text-center z-0">
          <h2 className="text-[#b9ad9f] font-semibold sm:text-6xl md:text-9xl">
            Aura Pro II
          </h2>
        </div>
        <img
          src="./images/Headphone.png"
          alt="loading..."
          className="w-94 mx-auto h-[650px] z-10 relative"
        />
        <div className="absolute top-12 w-full text-center z-20">
          <h1 className="text-[#52483e] font-bold sm:text-6xl md:text-9xl">
            Resonance
          </h1>
        </div>
      </div>
      <YourStyle />
      <Card />
      <EveryDetails />
      <DreamLike />
    </>
  );
}
