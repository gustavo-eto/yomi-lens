const API_URL = import.meta.env.VITE_API_URL;

export interface Word {
  surface: string;
  reading: string;
  dictionary_form: string;
  part_of_speech: string;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? `Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function extractVocabulary(file: File): Promise<Word[]> {
  const form = new FormData();
  form.append("file", file);

  const isImage = file.type.startsWith("image/");
  const endpoint = isImage ? "/extract-image" : "/extract";

  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    body: form,
  });

  const data = await handleResponse<{ words: Word[] }>(res);
  return data.words;
}

export async function fetchTranslation(word: string): Promise<string | null> {
  const res = await fetch(`${API_URL}/translate?word=${encodeURIComponent(word)}`);
  const data = await handleResponse<{ translation: string | null }>(res);
  return data.translation;
}
