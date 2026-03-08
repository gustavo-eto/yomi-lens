import { useState } from "react";
import { FileUpload } from "./components/FileUpload";
import { VocabTable } from "./components/VocabTable";
import { extractVocabulary } from "./services/api";
import type { Word } from "./services/api";
import "./App.css";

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
    <main>
      <h1>Kanji Helper</h1>
      <p className="subtitle">Upload a Japanese PDF to extract vocabulary.</p>

      <FileUpload onFileSelect={handleFileSelect} loading={loading} />

      {error && <p className="error">{error}</p>}

      {words.length > 0 && (
        <p className="count">{words.length} unique words found.</p>
      )}

      <VocabTable words={words} />
    </main>
  );
}
