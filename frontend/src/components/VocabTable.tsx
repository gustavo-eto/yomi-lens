import { useState } from "react";
import type { Word } from "../services/api";
import { fetchTranslation } from "../services/api";

interface Props {
  words: Word[];
}

export function VocabTable({ words }: Props) {
  const [translations, setTranslations] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState<string | null>(null);

  if (words.length === 0) return null;

  async function handleRowClick(word: Word) {
    const key = word.dictionary_form;
    if (key in translations || loading === key) return;

    setLoading(key);
    const translation = await fetchTranslation(key);
    setTranslations((prev) => ({ ...prev, [key]: translation }));
    setLoading(null);
  }

  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr>
          {["Word", "Reading", "Dictionary Form", "Type", "Translation (click row to look up)"].map((h) => (
            <th key={h} className="text-left text-xs uppercase tracking-wider text-zinc-500 font-semibold px-3 py-2 border-b border-zinc-700">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {words.map((w, i) => {
          const key = w.dictionary_form;
          const translation = translations[key];
          const isLoading = loading === key;

          return (
            <tr
              key={i}
              onClick={() => handleRowClick(w)}
              className="cursor-pointer hover:bg-zinc-800 transition-colors"
            >
              <td className="px-3 py-2 border-b border-zinc-800">{w.surface}</td>
              <td className="px-3 py-2 border-b border-zinc-800">{w.reading}</td>
              <td className="px-3 py-2 border-b border-zinc-800">{w.dictionary_form}</td>
              <td className="px-3 py-2 border-b border-zinc-800 text-zinc-400">{w.part_of_speech}</td>
              <td className="px-3 py-2 border-b border-zinc-800 text-zinc-300">
                {isLoading ? "..." : (translation ?? "—")}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
