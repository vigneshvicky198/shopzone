import { Mail, MapPin, PhoneCall, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-6">Get in touch.</h1>
            <p className="text-gray-500 mb-12 text-lg">
              Have a question about a product, your order, or just want to say hi? We're here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-black border border-gray-100">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email Us</p>
                  <p className="text-lg font-semibold text-gray-900">support@shopzone.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-black border border-gray-100">
                  <PhoneCall size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Call Us</p>
                  <p className="text-lg font-semibold text-gray-900">1-800-TECH-NOW</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-black border border-gray-100">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Visit Us</p>
                  <p className="text-lg font-semibold text-gray-900">123 Silicon Valley, CA 94025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none transition-all hover:border-gray-300 focus:bg-white focus:border-black focus:ring-4 focus:ring-black/5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none transition-all hover:border-gray-300 focus:bg-white focus:border-black focus:ring-4 focus:ring-black/5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="How can we help you?" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none transition-all hover:border-gray-300 focus:bg-white focus:border-black focus:ring-4 focus:ring-black/5 resize-none"
                ></textarea>
              </div>

              <button className="w-full py-3 mt-4 rounded-xl font-medium bg-black text-white hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}