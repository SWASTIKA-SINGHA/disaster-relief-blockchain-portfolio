import { Eye, Database, Activity, Shield, Clock, Users } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Eye className="w-12 h-12 text-green-400" />,
      title: "Complete Transparency",
      description: "Every transaction is publicly visible on the blockchain, allowing donors to track exactly where their money goes.",
      benefits: ["Real-time tracking", "Public ledger access", "Donation verification"]
    },
    {
      icon: <Database className="w-12 h-12 text-green-400" />,
      title: "Immutable Records",
      description: "Once recorded, transaction data cannot be altered or deleted, ensuring a permanent and trustworthy audit trail.",
      benefits: ["Tamper-proof data", "Permanent history", "Fraud prevention"]
    },
    {
      icon: <Activity className="w-12 h-12 text-green-400" />,
      title: "Real-Time Tracking",
      description: "Monitor fund distribution as it happens with instant updates and notifications for all stakeholders.",
      benefits: ["Live updates", "Instant notifications", "Progress monitoring"]
    },
    {
      icon: <Shield className="w-12 h-12 text-green-400" />,
      title: "Enhanced Security",
      description: "Cryptographic security and distributed consensus protect against unauthorized access and fraudulent activities.",
      benefits: ["Encryption", "Multi-signature approval", "Secure transactions"]
    },
    {
      icon: <Clock className="w-12 h-12 text-green-400" />,
      title: "Faster Distribution",
      description: "Smart contracts automate fund release, eliminating intermediaries and reducing distribution time from weeks to minutes.",
      benefits: ["Automated processing", "No intermediaries", "Instant transfers"]
    },
    {
      icon: <Users className="w-12 h-12 text-green-400" />,
      title: "Stakeholder Trust",
      description: "Build confidence among donors, NGOs, and beneficiaries through verifiable and transparent operations.",
      benefits: ["Public accountability", "Verified recipients", "Trust building"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Key <span className="text-green-400">Features</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful capabilities that revolutionize humanitarian aid distribution and management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 hover:border-green-400 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-6 flex justify-center">{feature.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-white">{feature.title}</h3>
              <p className="text-gray-300 mb-6 text-center leading-relaxed">{feature.description}</p>
              <div className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
