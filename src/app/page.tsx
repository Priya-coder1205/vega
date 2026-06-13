import TypingTest from "@/components/TypingTest";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-7xl font-bold tracking-tight mb-6">
          VEGA
        </h1>

        <p className="text-2xl text-gray-400 mb-10">
          Master Your Speed. Measure Your Precision.
        </p>

        <div className="flex gap-4 justify-center">
          <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
            Start Typing
          </button>

          <button className="px-6 py-3 rounded-xl border border-gray-700 hover:bg-gray-900 transition">
            Leaderboards
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              Lightning Fast
            </h3>
            <p className="text-gray-400">
              Track WPM and accuracy in real time.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              AI Insights
            </h3>
            <p className="text-gray-400">
              Discover weaknesses and improve faster.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              Coding Mode
            </h3>
            <p className="text-gray-400">
              Practice typing real code snippets.
            </p>
          </div>
        </div>
      </div>
      <TypingTest />
    </main>
  );
}