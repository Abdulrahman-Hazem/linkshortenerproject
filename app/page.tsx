import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Link2, BarChart3, Zap, Shield, Copy, TrendingUp } from "lucide-react";
import { AuthRedirect } from "@/components/auth/AuthRedirect";

export const metadata = {
  title: "Link Shortener - Create & Manage Short URLs",
  description:
    "Shorten your long URLs, create custom slugs, track analytics, and manage your links in one powerful platform.",
};

export default async function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Client-side redirect for signed-in users */}
      <AuthRedirect />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 px-4 py-20 sm:py-32 md:py-40 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-slate-800/50 p-3 ring-1 ring-slate-700">
              <Link2 className="h-8 w-8 text-blue-400" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Shorten Your Links,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Amplify Your Reach
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform long, unwieldy URLs into clean, memorable short links.
            Create custom slugs, track every click, and manage your entire link
            portfolio in one intuitive platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal" redirectUrl="/dashboard">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Get Started Free
              </Button>
            </SignUpButton>
            <SignInButton mode="modal" redirectUrl="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800"
              >
                Sign In
              </Button>
            </SignInButton>
          </div>

          <p className="text-sm text-slate-400 mt-6">
            No credit card required. Start shortening links instantly.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 sm:py-20 md:py-24 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Everything you need to create, share, and track your shortened
              links
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: Custom Slugs */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-blue-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <Link2 className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Custom Slugs
              </h3>
              <p className="text-slate-400">
                Create memorable, branded URLs with custom slugs that match your
                brand identity and are easy to remember.
              </p>
            </div>

            {/* Feature 2: Analytics */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-cyan-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Click Analytics
              </h3>
              <p className="text-slate-400">
                Track every click, view detailed analytics, and understand your
                audience engagement with comprehensive insights.
              </p>
            </div>

            {/* Feature 3: Lightning Fast */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-yellow-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-slate-400">
                Lightning-fast URL redirection with global CDN infrastructure
                ensuring your links work seamlessly worldwide.
              </p>
            </div>

            {/* Feature 4: Secure & Reliable */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-green-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Secure & Reliable
              </h3>
              <p className="text-slate-400">
                Enterprise-grade security and 99.9% uptime guarantee. Your links
                are always available when you need them.
              </p>
            </div>

            {/* Feature 5: Easy to Share */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-pink-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <Copy className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                One-Click Copy
              </h3>
              <p className="text-slate-400">
                Copy shortened links with a single click. Easily share across
                social media, emails, messages, and more.
              </p>
            </div>

            {/* Feature 6: Smart Management */}
            <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="rounded-lg bg-purple-900/20 w-12 h-12 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Smart Management
              </h3>
              <p className="text-slate-400">
                Organize, edit, and delete your links easily. Keep your link
                portfolio clean and organized in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-16 sm:py-20 md:py-24 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-blue-400 mb-2">
                Millions
              </div>
              <p className="text-slate-400 text-lg">Links shortened globally</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-2">
                99.9%
              </div>
              <p className="text-slate-400 text-lg">Uptime guarantee</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-purple-400 mb-2">
                Zero
              </div>
              <p className="text-slate-400 text-lg">Setup fee - forever free</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 sm:py-20 md:py-24 bg-gradient-to-r from-blue-900 via-slate-900 to-purple-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Links?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already shortening and tracking
            their links with ease. Start your free account today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Start for Free
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-400 text-white hover:bg-slate-800"
              >
                Sign In to Your Account
              </Button>
            </SignInButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <p className="text-slate-400 flex items-center gap-2">
                <Link2 className="h-5 w-5" />
                <span className="font-semibold">Link Shortener</span>
              </p>
            </div>
            <div className="text-center md:text-right text-slate-500 text-sm">
              <p>&copy; 2026 Link Shortener. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
