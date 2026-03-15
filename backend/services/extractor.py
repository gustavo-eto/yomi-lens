import pdfplumber


def extract_text(pdf_path: str) -> str:
    """Extract all text from a PDF file, joining pages with a newline."""
    pages = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text = page.extract_text()
            if text:
                pages.append(text)
    return "\n".join(pages)
