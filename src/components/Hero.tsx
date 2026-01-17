import { Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Shield className="w-12 h-12 text-green-400" />
          <Zap className="w-10 h-10 text-green-400" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
          Emergency & Disaster Relief
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          Blockchain System
        </h2>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Transforming humanitarian aid through blockchain technology.
          Ensuring transparency, trust, and accountability in every transaction.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#solution"
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Solution
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 border border-green-500"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700">
            <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
            <div className="text-gray-300">Transparent</div>
          </div>
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700">
            <div className="text-4xl font-bold text-green-400 mb-2">Immutable</div>
            <div className="text-gray-300">Blockchain Ledger</div>
          </div>
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700">
            <div className="text-4xl font-bold text-green-400 mb-2">Real-time</div>
            <div className="text-gray-300">Fund Tracking</div>
          </div>
        </div>
      </div>
    </section>
  );
}
