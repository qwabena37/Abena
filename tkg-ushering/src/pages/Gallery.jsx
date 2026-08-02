function Gallery() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">

      <h1 className="text-5xl text-center font-bold mb-10">
        Gallery
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <img src="/images/1.jpg" alt="" />
        <img src="/images/2.jpg" alt="" />
        <img src="/images/3.jpg" alt="" />
        <img src="/images/4.jpg" alt="" />
        <img src="/images/5.jpg" alt="" />
        <img src="/images/6.jpg" alt="" />

      </div>

    </section>
  );
}

export default Gallery;