import { Blocks, Server, Database, Code, Layout, Lock } from 'lucide-react';

export default function TechStack() {
  const technologies = [
    {
      category: "Blockchain Layer",
      icon: <Blocks className="w-10 h-10 text-green-400" />,
      items: [
        { name: "Ethereum", description: "Smart contract platform for decentralized applications" },
        { name: "Solidity", description: "Programming language for writing smart contracts" },
        { name: "Web3.js", description: "JavaScript library for blockchain interaction" }
      ]
    },
    {
      category: "Backend",
      icon: <Server className="w-10 h-10 text-green-400" />,
      items: [
        { name: "Node.js", description: "Runtime environment for server-side JavaScript" },
        { name: "Express.js", description: "Web application framework for API development" },
        { name: "REST API", description: "Architectural style for web services" }
      ]
    },
    {
      category: "Database",
      icon: <Database className="w-10 h-10 text-green-400" />,
      items: [
        { name: "MongoDB", description: "NoSQL database for flexible data storage" },
        { name: "IPFS", description: "Decentralized storage for large files and documents" },
        { name: "Mongoose", description: "ODM for MongoDB and Node.js" }
      ]
    },
    {
      category: "Frontend",
      icon: <Layout className="w-10 h-10 text-green-400" />,
      items: [
        { name: "React", description: "UI library for building interactive interfaces" },
        { name: "TypeScript", description: "Typed superset of JavaScript" },
        { name: "Tailwind CSS", description: "Utility-first CSS framework" }
      ]
    },
    {
      category: "Development Tools",
      icon: <Code className="w-10 h-10 text-green-400" />,
      items: [
        { name: "Hardhat", description: "Ethereum development environment" },
        { name: "Truffle", description: "Development framework for blockchain" },
        { name: "Ganache", description: "Local blockchain for testing" }
      ]
    },
    {
      category: "Security",
      icon: <Lock className="w-10 h-10 text-green-400" />,
      items: [
        { name: "Cryptography", description: "Secure data encryption and hashing" },
        { name: "Multi-sig Wallets", description: "Multiple approvals for transactions" },
        { name: "Audit Tools", description: "Smart contract security verification" }
      ]
    }
  ];

  return (
    <section id="tech-stack" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technology <span className="text-green-400">Stack</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built with cutting-edge technologies to ensure reliability, security, and scalability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="p-8 bg-gray-900/70 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-green-400 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                {tech.icon}
                <h3 className="text-2xl font-semibold text-white">{tech.category}</h3>
              </div>
              <div className="space-y-4">
                {tech.items.map((item, idx) => (
                  <div key={idx} className="border-l-2 border-green-500 pl-4">
                    <h4 className="font-semibold text-lg text-green-400 mb-1">{item.name}</h4>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-green-900/20 border border-green-500/30 rounded-lg">
          <h3 className="text-2xl font-bold mb-4 text-green-400 text-center">Why This Stack?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">Scalable</div>
              <p className="text-gray-300">Handles millions of transactions efficiently</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">Secure</div>
              <p className="text-gray-300">Industry-leading security standards</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">Proven</div>
              <p className="text-gray-300">Battle-tested in production environments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
