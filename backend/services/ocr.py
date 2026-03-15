import os
import base64
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

_client = OpenAI(
    api_key=os.environ["OPENROUTER_API_KEY"],
    base_url="https://openrouter.ai/api/v1",
)
_MODEL = "google/gemma-3-27b-it:free"


def extract_text_from_image(image_path: str) -> str:
    """Send image to OpenRouter Vision and extract all Japanese text from it."""
    with open(image_path, "rb") as f:
        image_data = base64.standard_b64encode(f.read()).decode("utf-8")

    mime_type = _get_mime_type(image_path)

    response = _client.chat.completions.create(
        model=_MODEL,
        messages=[{
            "role": "user",
            "content": [
                {"type": "text", "text": "Extract all Japanese text from this image. Return only the raw text, no explanations, no translations, no formatting."},
                {"type": "image_url", "image_url": {"url": f"data:{mime_type};base64,{image_data}"}},
            ],
        }],
    )

    return response.choices[0].message.content.strip()


def _get_mime_type(path: str) -> str:
    ext = path.rsplit(".", 1)[-1].lower()
    return {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "webp": "image/webp"}.get(ext, "image/jpeg")
