from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import tempfile
import os

from services.extractor import extract_text
from services.tokenizer import tokenize
from services.translator import lookup
from services.ocr import extract_text_from_image

app = FastAPI()

# Allow the frontend (running on a different port) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default port
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.post("/extract")
async def extract(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    # Save the uploaded file to a temp location so pdfplumber can read it
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    try:
        text = extract_text(tmp_path)
        words = tokenize(text)
    finally:
        os.unlink(tmp_path)  # clean up temp file

    return {"words": words}


@app.get("/translate")
def translate(word: str):
    return {"translation": lookup(word)}


ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp"}

@app.post("/extract-image")
async def extract_image(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Only JPEG, PNG or WebP images are supported.")

    suffix = "." + file.content_type.split("/")[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    try:
        text = extract_text_from_image(tmp_path)
        words = tokenize(text)
    finally:
        os.unlink(tmp_path)

    return {"words": words, "raw_text": text}
