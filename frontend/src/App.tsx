import { useState } from "react";
import { Carousel } from "./components/Carousel";
import { FileUpload } from "./components/FileUpload";
import { VocabTable } from "./components/VocabTable";
import { extractVocabulary } from "./services/api";
import type { Word } from "./services/api";

export default function App() {
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(file: File) {
    setLoading(true);
    setError(null);
    setWords([]);

    try {
      const result = await extractVocabulary(file);
      setWords(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main >
      <Carousel />
      <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-1">Kanji Helper</h1>
      <p className="text-zinc-400 mb-8">Upload a Japanese PDF to extract vocabulary.</p>


      <FileUpload onFileSelect={handleFileSelect} loading={loading} />

      {error && <p className="text-red-400 mb-4">{error}</p>}

      {words.length > 0 && (
        <p className="text-zinc-500 text-sm mb-3">{words.length} unique words found.</p>
      )}

      <VocabTable words={words} />
      </div>
    </main>
  );
}
