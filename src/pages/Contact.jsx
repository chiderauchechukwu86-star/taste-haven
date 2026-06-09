export default function Contact() {
  return (
    <div className="min-h-screen bg-[#f8f8f8] pt-28 px-6">

      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
          Get in Touch
        </p>

        <h1 className="text-5xl font-light mt-4">
          Contact Us
        </h1>

        <p className="text-gray-600 mt-6">
          We’re here to help with reservations, inquiries, or special requests.
        </p>
      </div>

      {/* CONTACT BOX */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-10 grid md:grid-cols-2 gap-10">

        {/* INFO */}
        <div className="space-y-6">

          <div>
            <h3 className="text-lg font-semibold">📍 Location</h3>
            <p className="text-gray-600">Abuja, Nigeria</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">📞 Phone</h3>
            <p className="text-gray-600">+234 800 000 0000</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">📧 Email</h3>
            <p className="text-gray-600">support@tastehaven.com</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">⏰ Hours</h3>
            <p className="text-gray-600">
              Mon – Sun <br />
              9:00 AM – 10:00 PM
            </p>
          </div>

        </div>

        {/* FORM */}
        <form className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border p-3 rounded-lg"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
          >
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}