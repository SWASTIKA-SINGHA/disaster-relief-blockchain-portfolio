import { Blocks, Lock, GitBranch, Globe } from 'lucide-react';

export default function Solution() {
  const solutions = [
    {
      icon: <Blocks className="w-10 h-10 text-green-400" />,
      title: "Decentralized Ledger",
      description: "All transactions are recorded on an immutable blockchain, creating a permanent and tamper-proof record of fund distribution."
    },
    {
      icon: <Lock className="w-10 h-10 text-green-400" />,
      title: "Smart Contracts",
      description: "Automated fund release based on predefined conditions ensures that aid reaches recipients quickly and without intermediary interference."
    },
    {
      icon: <GitBranch className="w-10 h-10 text-green-400" />,
      title: "Multi-Party Verification",
      description: "Consensus mechanisms require approval from multiple stakeholders before funds can be disbursed, preventing fraud."
    },
    {
      icon: <Globe className="w-10 h-10 text-green-400" />,
      title: "Public Transparency",
      description: "Donors and the public can track every transaction in real-time, ensuring complete accountability and building trust."
    }
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-green-400">Solution</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Leveraging blockchain technology to create a transparent, efficient, and fraud-resistant disaster relief ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="p-8 bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-green-400 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="mb-4">{solution.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{solution.title}</h3>
              <p className="text-gray-300 leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-900/40 to-green-800/40 border border-green-500/30 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4 text-green-400">How It Works</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Donation Registration</h4>
                <p className="text-gray-300">Donors contribute funds which are immediately recorded on the blockchain with a unique transaction ID.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Smart Contract Execution</h4>
                <p className="text-gray-300">Predefined conditions trigger automatic fund release to verified relief organizations and beneficiaries.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Real-Time Tracking</h4>
                <p className="text-gray-300">All stakeholders can monitor fund flow from donation to distribution through a transparent dashboard.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Immutable Audit Trail</h4>
                <p className="text-gray-300">Every transaction is permanently recorded, creating an indisputable history for accountability and reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
