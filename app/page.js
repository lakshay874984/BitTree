"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const [text, setText] = useState("")

  const createTree = () => { 
    if (text.trim()) {
      router.push(`/generate?handle=${text}`)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      createTree()
    }
  }

  return (
    <main className="overflow-x-hidden">
     
      <section className="bg-gradient-to-br from-[#1a3d14] via-[#254f1a] to-[#2d5f20] min-h-screen relative overflow-hidden">
    
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center min-h-screen px-6 lg:px-20 py-20">
          {/* Left Content */}
          <div className="flex flex-col gap-6 max-w-2xl ">
            <div className="inline-block animate-pulse">
              <span className="bg-yellow-300/20  text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold border border-yellow-300/30">
                ✨ Join 50M+ creators
              </span>
            </div>

            <h1 className="space-y-2">
              <p className="text-yellow-300 font-bold text-5xl lg:text-7xl leading-tight animate-fade-in">
                Everything you
              </p>
              <p className="text-yellow-300 font-bold text-5xl lg:text-7xl leading-tight animate-fade-in delay-100">
                are. In one,
              </p>
              <p className="text-yellow-300 font-bold text-5xl lg:text-7xl leading-tight animate-fade-in delay-200">
                simple link in bio.
              </p>
            </h1>

            <p className="text-yellow-100 text-lg lg:text-xl leading-relaxed max-w-xl">
              One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
            </p>

            {/* Input Section */}
            <div className="mt-6">
              <div className="bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl p-2 flex flex-col sm:flex-row gap-3 shadow-2xl">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-semibold">
                    bittree.com/
                  </span>
                  <input 
                    value={text} 
                    onChange={(e)=> setText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full pl-32 pr-4 py-4 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 text-gray-800 font-medium" 
                    type="text" 
                    placeholder="yourname" 
                  />
                </div>
                <button 
                  onClick={()=> createTree()} 
                  disabled={!text.trim()}
                  className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white rounded-xl px-8 py-4 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  Claim your BitTree →
                </button>
              </div>
              <p className="text-yellow-200/60 text-sm mt-3 ml-2">
                🔒 Free forever. No credit card required.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-4 items-center">
              <div className="flex items-center gap-2">
                <span className="text-3xl">⭐</span>
                <div>
                  <p className="text-yellow-300 font-bold text-lg">4.9/5</p>
                  <p className="text-yellow-100/60 text-xs">User Rating</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl">🚀</span>
                <div>
                  <p className="text-yellow-300 font-bold text-lg">50M+</p>
                  <p className="text-yellow-100/60 text-xs">Active Users</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl">⚡</span>
                <div>
                  <p className="text-yellow-300 font-bold text-lg">2 min</p>
                  <p className="text-yellow-100/60 text-xs">Setup Time</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-300 to-yellow-300 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              <img 
                src="/home.png" 
                alt="BitTree Preview" 
                className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300 max-w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-yellow-300/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-yellow-300 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 min-h-screen py-20 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Features
            </span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-6 mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Everything you need
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Powerful features to help you share your content and grow your audience
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                🔗
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Unlimited Links</h3>
              <p className="text-gray-600 leading-relaxed">
                Add as many links as you want. No restrictions, no limits. Share everything that matters.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                🎨
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Custom Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Personalize your page with colors, fonts, and layouts that match your brand.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                📊
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Track clicks, views, and engagement. Understand what resonates with your audience.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                ⚡
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Your page loads instantly. No waiting, no delays. Just share and go.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                📱
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Mobile First</h3>
              <p className="text-gray-600 leading-relaxed">
                Optimized for mobile devices. Your links look great everywhere.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg">
                🔒
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Secure & Private</h3>
              <p className="text-gray-600 leading-relaxed">
                Your data is safe with us. SSL encryption and privacy-first approach.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200"
            >
              Get Started Free →
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </main>
  );
}