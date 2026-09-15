import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/common/Navbar';
import { Providers } from '@/components/providers/Providers';

export const metadata: Metadata = {
  title: 'TakeMeThere — Autonomous AI Travel Planner & Route Engine',
  description:
    'Plan personalized, map-based, day-by-day travel itineraries with an autonomous AI travel agent that calculates routes, discovers verified places, and optimizes schedules.',
  keywords: ['AI travel agent', 'itinerary planner', 'route optimizer', 'travel AI', 'Dehradun travel', 'Jaipur travel'],
  icons: {
    icon: [{ url: '/logo.svg', type: 'image/svg+xml' }],
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="apple-touch-icon" href="/logo.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body className="font-sans antialiased bg-[#06080f] text-slate-100 flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Subtle Ambient Decorative Glowing Spotlights */}
        <div className="fixed top-0 left-1/4 w-[500px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />
        <div className="fixed bottom-1/4 right-1/4 w-[450px] h-[350px] bg-emerald-500/08 blur-[150px] rounded-full pointer-events-none -z-10" />
        <div className="fixed top-1/2 right-10 w-[300px] h-[300px] bg-amber-500/05 blur-[130px] rounded-full pointer-events-none -z-10" />

        <Providers>
          <Navbar />
          <main className="flex-1 relative z-0">{children}</main>
          
          {/* Modern High-Contrast Footer */}
          <footer className="border-t border-white/[0.07] bg-[#070b14]/90 backdrop-blur-xl py-8 text-center text-xs text-slate-400 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white tracking-tight">TakeMeThere</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  v2.0
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">Realistic travel routes & verified places</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-slate-300 font-medium">
                  Engineered with precision by <span className="text-cyan-400 font-bold">Abhishek Gautam</span>
                </span>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}

