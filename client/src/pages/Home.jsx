import { ArrowRight, Zap, ShieldCheck, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-50 pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-black/5 text-sm font-medium text-gray-900 mb-6 border border-gray-200">
            Next-Gen Tech Available Now
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto">
            Upgrade your world with premium gear.
          </h1>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
            Discover the latest smartphones, immersive audio, and next-level gaming consoles. Curated for the modern lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/products" className="px-8 py-4 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
              Shop the Collection <ArrowRight size={18} />
            </a>
            <a href="/about" className="px-8 py-4 rounded-full bg-white text-black font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Details / Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-black border border-gray-100">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-gray-500">Experience the newest processors and highest refresh rates on the market.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-black border border-gray-100">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Quality</h3>
              <p className="text-gray-500">Every product we sell is guaranteed authentic and comes with a full warranty.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-black border border-gray-100">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Express Delivery</h3>
              <p className="text-gray-500">Order today and get your new tech delivered to your door in 24 hours.</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}