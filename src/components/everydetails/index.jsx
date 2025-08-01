export default function EveryDetails(params) {
  return (
    <>
     <section className="text-center py-10 bg-gray-50">
          <h2 className="text-2xl font-bold mb-6">Every Detail Matters</h2>
          <div className="text-center mb-3">From the stitch to the signal, precision lives here.</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 max-w-5xl mx-auto">
            <img
              src="./images/img2green.png"
              alt="Strap"
              className="rounded-lg"
            />
            <img
              src="./images/img1green.png"
              alt="Cushion"
              className="rounded-lg"
            />
            <img
              src="./images/img3green.png"
              alt="Logo"
              className="rounded-lg"
            />
          </div>
        </section>
    </>
  );
}
