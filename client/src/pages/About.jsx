import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-4xl mx-auto px-6">
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-8 text-center">
          Redefining how you buy tech.
        </h1>
        
        <p className="text-xl text-gray-500 leading-relaxed mb-16 text-center">
          Shopzone was founded with a simple idea: bringing the world's most innovative technology to you with a seamless, premium shopping experience. We believe that buying cutting-edge gear should feel as good as using it.
        </p>

        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
          <h2 className="text-2xl font-bold mb-6">Our Commitment</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-black mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">Curated Excellence</h3>
                <p className="text-gray-500">We don't sell everything. We only sell the best. From the latest PlayStations to noise-canceling AirPods, our inventory is hand-picked.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-black mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">Customer First</h3>
                <p className="text-gray-500">A smooth UI, secure payments, and a support team that actually responds. You are our priority.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}