import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Font Weight Test",
};

export default function FontTestPage() {
  const weights = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  const tailwindWeights = [
    "font-thin",
    "font-extralight",
    "font-light",
    "font-normal",
    "font-medium",
    "font-semibold",
    "font-bold",
    "font-extrabold",
    "font-black",
  ];

  return (
    <div className="min-h-screen bg-white text-black p-20 space-y-8 font-sans">
      <h1 className="text-4xl font-bold mb-10">Font Weight Test (Inter)</h1>
      
      <div className="space-y-4">
        {weights.map((weight, i) => (
          <div key={weight} className="flex items-center gap-4">
            <span className="w-32 text-gray-500 font-mono text-sm">
              {weight} / {tailwindWeights[i]}
            </span>
            <p className={`text-4xl ${tailwindWeights[i]}`}>
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-10 border-t border-gray-200">
        <h2 className="text-2xl font-bold mb-4">Comparison</h2>
        <p className="text-4xl font-normal border border-black p-4 inline-block">
          This is font-normal (400)
        </p>
        <p className="text-4xl font-bold border border-black p-4 inline-block ml-4">
          This is font-bold (700)
        </p>
      </div>
    </div>
  );
}
