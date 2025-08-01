export default function Card() {
  return (
    <div className="flex flex-wrap justify-center gap-6 bg-[#f5f5f5] p-4">
      {[1, 2, 3].map((_, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row items-center bg-[#efc29f] p-5 rounded-2xl w-full md:w-[45%] lg:w-[30%]"
        >
          <div className="text-lg  lg:text-xl mb-4 md:mb-0 md:mr-4 text-center md:text-left">
            Deep lows. Lush mids. Airy highs. All perfectly in balance.
          </div>
          <img
            src="./images/card1.png"
            alt="loading..."
            className="w-full md:w-[50%] object-contain"
          />
        </div>
      ))}
    </div>
  );
}
