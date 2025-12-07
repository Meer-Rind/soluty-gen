import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800">Contact Us</h1>
          <p className="text-lg text-gray-600 mt-4">
            Have questions? Want to work with us? We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Left Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Get in Touch</h2>
          <p className="text-gray-600 mt-4">
            Fill the form and our team will get back to you within 24 hours.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-semibold">support@solutygen.com</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-lg font-semibold">+1 234 567 890</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Office</p>
              <p className="text-lg font-semibold">
                SolutyGen HQ, Silicon Valley, CA
              </p>
            </div>
          </div>
        </div>

        {/* Right Section (Form) */}
        <form className="bg-gray-50 p-8 rounded-2xl shadow-md">
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full mt-2 px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full mt-2 px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold">Message</label>
            <textarea
              placeholder="Your message..."
              rows={5}
              className="w-full mt-2 px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-black"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white font-semibold py-3 rounded-xl hover:bg-gray-800"
          >
            Send Message
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
}
