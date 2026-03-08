import { useState } from "react";
import type { Word } from "../services/api";
import { fetchTranslation } from "../services/api";

interface Props {
  words: Word[];
}

export function VocabTable({ words }: Props) {
  // Map of dictionary_form -> translation string (cached after first fetch)
  const [translations, setTranslations] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState<string | null>(null); // which word is loading

  if (words.length === 0) return null;

  async function handleRowClick(word: Word) {
    const key = word.dictionary_form;
    if (key in translations || loading === key) return; // already fetched or fetching

    setLoading(key);
    const translation = await fetchTranslation(key);
    setTranslations((prev) => ({ ...prev, [key]: translation }));
    setLoading(null);
  }

  return (
    <table className="vocab-table">
      <thead>
        <tr>
          <th>Word</th>
          <th>Reading</th>
          <th>Dictionary Form</th>
          <th>Type</th>
          <th>Translation (click row to look up)</th>
        </tr>
      </thead>
      <tbody>
        {words.map((w, i) => {
          const key = w.dictionary_form;
          const translation = translations[key];
          const isLoading = loading === key;

          return (
            <tr key={i} onClick={() => handleRowClick(w)} className="clickable-row">
              <td>{w.surface}</td>
              <td>{w.reading}</td>
              <td>{w.dictionary_form}</td>
              <td>{w.part_of_speech}</td>
              <td>{isLoading ? "..." : (translation ?? "—")}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
