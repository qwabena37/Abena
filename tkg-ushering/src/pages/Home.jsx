import HeroCarousel from "../components/HeroCarousel";

function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="py-20">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-8">
            Welcome To TKG
          </h2>

          <p className="text-lg">
            We provide professional ushering services for weddings,
            funerals, church programs, conferences and ceremonies.
          </p>

        </div>
      </section>

      <section className="bg-gray-100 py-20">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-center text-4xl font-bold mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold">
                Wedding Ushering
              </h3>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold">
                Funeral Ushering
              </h3>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold">
                Corporate Events
              </h3>
            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Home;