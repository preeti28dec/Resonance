export default function DreamLike() {
  return (
    <>
      <div className="relative mx-auto">
        <img
          src="./images/dreamlike.png"
          alt="loding..."
          className="w-full h-[600px]"
        />
        <div className="absolute top-0 left-[30%] ">
        <div className="text-center">
          <div className="sm:text-4xl md:text-6xl text-white font-semibold pt-6">Dreamlike Sound</div>
          <div className="text-white my-6">Starting at $320 — Available Now.</div>
          <button className=" rounded-full bg-white border text-sm px-4 py-2 mx-2">
            Buy Now
          </button>
          </div>
        </div>
      </div>
    </>
  );
}
