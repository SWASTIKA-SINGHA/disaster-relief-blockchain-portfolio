import { Layers, ArrowRight } from 'lucide-react';

export default function Architecture() {
  const layers = [
    {
      name: "Presentation Layer",
      color: "border-green-400 bg-green-900/20",
      components: [
        "Responsive Web Dashboard",
        "Mobile Application Interface",
        "Admin Control Panel",
        "Real-time Monitoring Display"
      ]
    },
    {
      name: "Application Layer",
      color: "border-blue-400 bg-blue-900/20",
      components: [
        "User Authentication Service",
        "Transaction Processing Engine",
        "Smart Contract Interface",
        "Notification System"
      ]
    },
    {
      name: "Blockchain Layer",
      color: "border-purple-400 bg-purple-900/20",
      components: [
        "Ethereum Network",
        "Smart Contracts (Solidity)",
        "Consensus Mechanism",
        "Cryptographic Validation"
      ]
    },
    {
      name: "Data Layer",
      color: "border-yellow-400 bg-yellow-900/20",
      components: [
        "MongoDB Database",
        "IPFS Distributed Storage",
        "Cache Management",
        "Analytics Engine"
      ]
    }
  ];

  return (
    <section id="architecture" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Layers className="w-12 h-12 text-green-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            System <span className="text-green-400">Architecture</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A robust multi-layered architecture designed for security, scalability, and reliability.
          </p>
        </div>

        <div className="space-y-6">
          {layers.map((layer, index) => (
            <div key={index}>
              <div className={`p-8 rounded-lg border-2 ${layer.color} transition-all duration-300 hover:transform hover:scale-[1.02]`}>
                <h3 className="text-2xl font-bold mb-6 text-white">{layer.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {layer.components.map((component, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-gray-300">
                      <ArrowRight className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span>{component}</span>
                    </div>
                  ))}
                </div>
              </div>
              {index < layers.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="w-1 h-8 bg-gradient-to-b from-green-400 to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-green-400">Data Flow</h3>
            <ol className="space-y-3 text-gray-300">
              <li className="flex gap-3">
                <span className="font-bold text-green-400">1.</span>
                <span>User submits donation or transaction request through frontend</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-400">2.</span>
                <span>Application layer validates and processes the request</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-400">3.</span>
                <span>Smart contract executes transaction on blockchain</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-400">4.</span>
                <span>Transaction data is recorded in distributed ledger</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-400">5.</span>
                <span>Confirmation and updates propagate back to user</span>
              </li>
            </ol>
          </div>

          <div className="p-8 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-green-400">Security Measures</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>End-to-end encryption for all data transmission</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Multi-signature wallets for fund management</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Smart contract auditing and formal verification</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Role-based access control (RBAC)</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>Regular security audits and penetration testing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
