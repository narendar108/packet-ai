import SignupForm from "./components/SignupForm";
import Logo from "./components/Logo";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo size={32} />
            <span className="text-xl font-bold text-zinc-900">packet.ai</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-600">
            <a href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</a>
            <a href="#features" className="hover:text-zinc-900 transition-colors">Features</a>
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
              Sign In
            </a>
            <a
              href="#signup"
              className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Copy */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-zinc-100 border border-zinc-200 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-zinc-600">GPUs available now</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                <span className="gradient-text">$2/hour</span>
                <br />
                <span className="text-zinc-900">per GPU, on-demand</span>
              </h1>

              <p className="text-xl text-zinc-600 max-w-xl mb-8">
                NVIDIA B200 Blackwell GPUs hosted in Sweden. No contracts, no interruptions.
                From signup to operational in under 5 minutes.
              </p>

              <div className="hidden lg:flex items-center gap-8 text-sm text-zinc-500">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  180 GB HBM3e
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  99.9% Uptime
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  SSH Access
                </div>
              </div>
            </div>

            {/* Right side - Form */}
            <div id="signup">
              <SignupForm />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 border-y border-zinc-200 bg-zinc-50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-zinc-900 mb-2">180 GB</div>
            <div className="text-sm text-zinc-500">HBM3e Memory</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-zinc-900 mb-2">&lt;5 min</div>
            <div className="text-sm text-zinc-500">Signup to Access</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-zinc-900 mb-2">99.9%</div>
            <div className="text-sm text-zinc-500">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-zinc-900 mb-2">24/7</div>
            <div className="text-sm text-zinc-500">Support</div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-zinc-900">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-600 text-center mb-16 max-w-2xl mx-auto">
            Pay only for what you use. No hidden fees, no long-term commitments.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* On-Demand */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 card-glow">
              <div className="text-sm text-zinc-500 uppercase tracking-wide mb-4">On-Demand</div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold text-zinc-900">$2</span>
                <span className="text-zinc-500">/hour per GPU</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  No contracts or commitments
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  No interruptions
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  $100 minimum deposit (refundable)
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Direct SSH access
                </li>
              </ul>
              <a
                href="#signup"
                className="block w-full bg-zinc-900 text-white text-center py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors"
              >
                Get Started
              </a>
            </div>

            {/* Monthly */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 relative card-glow">
              <div className="absolute -top-3 right-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                Best Value
              </div>
              <div className="text-sm text-zinc-500 uppercase tracking-wide mb-4">Monthly</div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold text-zinc-900">$1,440</span>
                <span className="text-zinc-500">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  720 hours included
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Priority support
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Reserved capacity
                </li>
                <li className="flex items-center gap-3 text-zinc-700">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Direct SSH access
                </li>
              </ul>
              <a
                href="#signup"
                className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Subscribe Monthly
              </a>
            </div>
          </div>

          {/* Storage pricing */}
          <div className="mt-8 text-center text-zinc-500">
            Persistent storage: <span className="text-zinc-900 font-medium">$0.01 per 100GB/hour</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-zinc-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-zinc-900">
            Built for developers
          </h2>
          <p className="text-zinc-600 text-center mb-16 max-w-2xl mx-auto">
            Get direct access to powerful GPUs with the flexibility you need.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">Direct SSH Access</h3>
              <p className="text-zinc-600">
                Full root access to raw nodes. Install anything, configure everything.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">UI Deployment</h3>
              <p className="text-zinc-600">
                Deploy models and scripts through our intuitive hosted.ai platform.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">Instant Provisioning</h3>
              <p className="text-zinc-600">
                From signup to running workloads in under 5 minutes.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">99.9% Uptime</h3>
              <p className="text-zinc-600">
                Enterprise-grade reliability with SLA guarantees.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">Sweden Hosted</h3>
              <p className="text-zinc-600">
                Low-latency European infrastructure with green energy.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-6 card-glow">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-zinc-900">Persistent Storage</h3>
              <p className="text-zinc-600">
                Keep your data between sessions at just $0.01 per 100GB/hour.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-zinc-900">
            Ready to start computing?
          </h2>
          <p className="text-xl text-zinc-600 mb-10">
            Get access to B200 GPUs in minutes. No contracts, pay only for what you use.
          </p>
          <a
            href="#signup"
            className="inline-block bg-zinc-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-zinc-800 transition-colors"
          >
            Join the Waitlist
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-zinc-200 py-16 px-6 bg-zinc-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Logo size={32} />
                <span className="text-xl font-bold text-zinc-900">packet.ai</span>
              </div>
              <p className="text-sm text-zinc-500">
                GPU cloud computing, simplified.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-900">Product</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</a></li>
                <li><a href="#features" className="hover:text-zinc-900 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-900">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-900">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-zinc-500">
              Built by hosted.ai
            </p>
            <p className="text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} Packet.ai. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
