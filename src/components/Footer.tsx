import { Shield, Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-green-400" />
              <span className="text-xl font-bold">Disaster Relief Blockchain</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Revolutionizing humanitarian aid through blockchain technology.
              Building trust, transparency, and accountability in disaster relief operations worldwide.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@disasterreliefblockchain.com"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#problem" className="text-gray-400 hover:text-green-400 transition-colors">
                  Problem Statement
                </a>
              </li>
              <li>
                <a href="#solution" className="text-gray-400 hover:text-green-400 transition-colors">
                  Our Solution
                </a>
              </li>
              <li>
                <a href="#features" className="text-gray-400 hover:text-green-400 transition-colors">
                  Key Features
                </a>
              </li>
              <li>
                <a href="#tech-stack" className="text-gray-400 hover:text-green-400 transition-colors">
                  Technology Stack
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-green-400">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#architecture" className="text-gray-400 hover:text-green-400 transition-colors">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#use-cases" className="text-gray-400 hover:text-green-400 transition-colors">
                  Use Cases
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-green-400 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              &copy; {currentYear} Emergency & Disaster Relief Blockchain System. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-green-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                Documentation
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
