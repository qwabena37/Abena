import { FaPhone, FaWhatsapp } from "react-icons/fa";

function Contact() {
  return (
    <section className="py-20">

      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-5xl font-bold mb-6">
          Contact Us
        </h1>

        <p className="mb-5">
          Reach us for bookings and enquiries.
        </p>

        <p className="flex justify-center gap-3">
          <FaPhone />
          +233 50 123 4567
        </p>

        <a
          href="https://wa.me/233501234567"
          className="inline-flex gap-2 bg-green-500 text-white px-6 py-3 mt-5 rounded-full"
        >
          <FaWhatsapp />
          WhatsApp Us
        </a>

      </div>

    </section>
  );
}

export default Contact;