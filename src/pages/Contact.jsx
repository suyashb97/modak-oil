function Contact() {
  return (
    <section className="container mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">
        Contact Us
      </h1>

      <form className="max-w-xl mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded h-32"
        />
        <button className="w-full bg-yellow-600 text-white py-3 rounded">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;