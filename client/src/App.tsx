import { Sparkles, Shirt } from "lucide-react";

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FAF7F2]">
      <div className="text-center px-6">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3B18A] text-white">
          <Shirt size={36} />
        </div>

        <h1 className="text-5xl font-bold text-[#292524]">
          StyleMate AI
        </h1>

        <p className="mt-4 text-lg text-stone-500">
          Your Wardrobe. Your Style. Powered by AI.
        </p>

        <button className="mx-auto mt-8 flex items-center gap-2 rounded-full bg-[#292524] px-8 py-3 text-white transition hover:bg-stone-700">
          <Sparkles size={18} />
          Discover Your Style
        </button>
      </div>
    </main>
  );
}

export default App;