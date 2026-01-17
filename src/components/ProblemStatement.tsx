import { AlertTriangle, TrendingDown, Users, Eye } from 'lucide-react';

export default function ProblemStatement() {
  const problems = [
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-400" />,
      title: "Lack of Transparency",
      description: "Donors have no visibility into how their contributions are being utilized, leading to trust issues."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-red-400" />,
      title: "Fund Mismanagement",
      description: "Significant portions of relief funds are lost to corruption, administrative overhead, and inefficient distribution."
    },
    {
      icon: <Users className="w-8 h-8 text-red-400" />,
      title: "Delayed Distribution",
      description: "Traditional systems involve multiple intermediaries, causing critical delays in reaching those in need."
    },
    {
      icon: <Eye className="w-8 h-8 text-red-400" />,
      title: "Limited Accountability",
      description: "Difficulty in tracking fund allocation makes it challenging to hold organizations accountable for their actions."
    }
  ];

  return (
    <section id="problem" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The <span className="text-red-400">Problem</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Current disaster relief systems face critical challenges that undermine their effectiveness and erode public trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="p-8 bg-gray-800 rounded-lg border border-gray-700 hover:border-red-400 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{problem.title}</h3>
              <p className="text-gray-300 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-red-900/20 border border-red-500/30 rounded-lg">
          <p className="text-lg text-gray-200 text-center">
            <span className="font-bold text-red-400">The Impact:</span> These issues result in billions of dollars lost annually,
            with the most vulnerable populations suffering the consequences of inefficient aid delivery.
          </p>
        </div>
      </div>
    </section>
  );
}
