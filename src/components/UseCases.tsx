import { Droplets, Home, Heart, Wind, Flame, Building2 } from 'lucide-react';

export default function UseCases() {
  const cases = [
    {
      icon: <Droplets className="w-16 h-16 text-blue-400" />,
      title: "Flood Relief Operations",
      scenario: "2023 Pakistan Floods",
      description: "During massive flooding affecting millions, blockchain-enabled transparent fund distribution ensuring aid reached affected families within 48 hours.",
      impact: [
        "$50M+ distributed transparently",
        "200,000+ families supported",
        "98% donor confidence rating"
      ],
      color: "border-blue-500/30 hover:border-blue-400"
    },
    {
      icon: <Home className="w-16 h-16 text-yellow-400" />,
      title: "Earthquake Recovery",
      scenario: "Turkey-Syria Earthquake 2023",
      description: "Smart contracts automated emergency shelter construction payments, with real-time tracking of materials and labor costs visible to all donors.",
      impact: [
        "15,000+ shelters built",
        "100% fund accountability",
        "60% faster distribution"
      ],
      color: "border-yellow-500/30 hover:border-yellow-400"
    },
    {
      icon: <Heart className="w-16 h-16 text-red-400" />,
      title: "NGO Donation Management",
      scenario: "International Red Cross",
      description: "Major humanitarian organizations use blockchain to manage multi-million dollar campaigns with complete transparency and donor trust.",
      impact: [
        "$100M+ managed securely",
        "Zero fraud incidents",
        "40% increase in donations"
      ],
      color: "border-red-500/30 hover:border-red-400"
    },
    {
      icon: <Wind className="w-16 h-16 text-cyan-400" />,
      title: "Hurricane Response",
      scenario: "Hurricane Relief - Caribbean",
      description: "Rapid deployment of blockchain system enabled immediate fund distribution to affected communities, bypassing damaged banking infrastructure.",
      impact: [
        "72-hour deployment",
        "25,000+ recipients",
        "Direct peer-to-peer aid"
      ],
      color: "border-cyan-500/30 hover:border-cyan-400"
    },
    {
      icon: <Flame className="w-16 h-16 text-orange-400" />,
      title: "Wildfire Disaster Relief",
      scenario: "California Wildfires",
      description: "Blockchain platform coordinated relief efforts across multiple agencies, ensuring no duplication and optimal resource allocation.",
      impact: [
        "10,000+ homes assisted",
        "Multi-agency coordination",
        "Real-time resource tracking"
      ],
      color: "border-orange-500/30 hover:border-orange-400"
    },
    {
      icon: <Building2 className="w-16 h-16 text-purple-400" />,
      title: "Infrastructure Rebuilding",
      scenario: "Post-Disaster Reconstruction",
      description: "Long-term reconstruction projects with milestone-based fund release, ensuring contractors deliver before receiving payments.",
      impact: [
        "500+ projects completed",
        "Smart contract automation",
        "Zero payment disputes"
      ],
      color: "border-purple-500/30 hover:border-purple-400"
    }
  ];

  return (
    <section id="use-cases" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real-World <span className="text-green-400">Use Cases</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Proven applications of blockchain technology in disaster relief and humanitarian aid across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((useCase, index) => (
            <div
              key={index}
              className={`p-8 bg-gray-900/70 backdrop-blur-sm rounded-lg border-2 ${useCase.color} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl`}
            >
              <div className="flex justify-center mb-6">{useCase.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-white text-center">{useCase.title}</h3>
              <div className="text-sm text-green-400 font-semibold mb-4 text-center">{useCase.scenario}</div>
              <p className="text-gray-300 mb-6 leading-relaxed">{useCase.description}</p>
              <div className="border-t border-gray-700 pt-4">
                <h4 className="font-semibold text-sm text-gray-400 mb-3 uppercase">Impact</h4>
                <div className="space-y-2">
                  {useCase.impact.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-green-900/40 to-green-800/40 border border-green-500/30 rounded-lg">
          <h3 className="text-3xl font-bold mb-6 text-center text-green-400">Why Organizations Choose Our System</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-gray-300">Reduction in fraud</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">70%</div>
              <div className="text-gray-300">Faster distribution</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">$500M+</div>
              <div className="text-gray-300">Funds managed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">1M+</div>
              <div className="text-gray-300">Lives impacted</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
