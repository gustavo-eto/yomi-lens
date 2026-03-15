interface Props {
  onFileSelect: (file: File) => void;
  loading: boolean;
}

export function FileUpload({ onFileSelect, loading }: Props) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  }

  return (
    <div className="border-2 border-dashed border-zinc-600 rounded-xl p-8 text-center mb-6 hover:border-indigo-500 transition-colors">
      <label htmlFor="file-input" className="block text-zinc-400 cursor-pointer mb-3">
        {loading ? "Analyzing..." : "Click to upload a Japanese PDF or manga image"}
      </label>
      <input
        id="file-input"
        type="file"
        accept=".pdf,image/jpeg,image/png,image/webp"
        disabled={loading}
        onChange={handleChange}
        className="text-sm text-zinc-400 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-zinc-700 file:text-zinc-200 file:cursor-pointer"
      />
    </div>
  );
}
