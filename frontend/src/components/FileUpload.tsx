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
    <div className="upload-area">
      <label htmlFor="pdf-input" className="upload-label">
        {loading ? "Analyzing..." : "Click to upload a Japanese PDF"}
      </label>
      <input
        id="pdf-input"
        type="file"
        accept=".pdf"
        disabled={loading}
        onChange={handleChange}
      />
    </div>
  );
}
