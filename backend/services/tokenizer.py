import sudachipy
from sudachipy import tokenizer as sudachi_tokenizer, dictionary

# Parts of speech we care about — skip punctuation, symbols, particles, whitespace, etc.
USEFUL_POS = {"名詞", "動詞", "形容詞", "副詞", "代名詞"}  # noun, verb, adjective, adverb, pronoun

_tokenizer = None


def _get_tokenizer():
    """Lazy-load the tokenizer (it's slow to initialize)."""
    global _tokenizer
    if _tokenizer is None:
        _tokenizer = dictionary.Dictionary().create()
    return _tokenizer


CHUNK_SIZE = 40000  # bytes — safely under SudachiPy's 49149 byte limit


def _split_into_chunks(text: str) -> list[str]:
    """Split text into chunks that fit within SudachiPy's byte limit."""
    chunks = []
    while text:
        chunk = text[:CHUNK_SIZE]
        # Avoid cutting in the middle of a character (Japanese chars are multi-byte)
        while chunk and len(chunk.encode("utf-8")) > CHUNK_SIZE:
            chunk = chunk[:-1]
        chunks.append(chunk)
        text = text[len(chunk):]
    return chunks


def tokenize(text: str) -> list[dict]:
    """
    Tokenize Japanese text and return a list of unique, meaningful words.

    Each word is a dict with:
      - surface: the exact form found in the text (e.g. 食べた)
      - reading: hiragana reading (e.g. たべた)
      - dictionary_form: base form of the word (e.g. 食べる)
      - part_of_speech: noun / verb / adjective / adverb
    """
    t = _get_tokenizer()
    chunks = _split_into_chunks(text)
    morphemes = []
    for chunk in chunks:
        morphemes.extend(t.tokenize(chunk, sudachi_tokenizer.Tokenizer.SplitMode.C))

    seen = set()
    words = []

    for m in morphemes:
        pos = m.part_of_speech()[0]  # top-level part of speech in Japanese
        if pos not in USEFUL_POS:
            continue

        dictionary_form = m.dictionary_form()

        # Skip already-seen dictionary forms and pure kana single chars (noise)
        is_single_kana = len(dictionary_form) == 1 and not any("\u4e00" <= c <= "\u9fff" for c in dictionary_form)
        if is_single_kana or dictionary_form in seen:
            continue

        seen.add(dictionary_form)

        # reading() returns katakana; convert to hiragana for readability
        reading_kata = m.reading_form()
        reading_hira = katakana_to_hiragana(reading_kata)

        words.append({
            "surface": m.surface(),
            "reading": reading_hira,
            "dictionary_form": dictionary_form,
            "part_of_speech": pos_japanese_to_english(pos),
        })

    return words


def katakana_to_hiragana(text: str) -> str:
    """Convert katakana characters to hiragana (shift unicode block by 96)."""
    return "".join(
        chr(ord(c) - 0x60) if "ァ" <= c <= "ン" else c
        for c in text
    )


def pos_japanese_to_english(pos: str) -> str:
    mapping = {
        "名詞": "noun",
        "動詞": "verb",
        "形容詞": "adjective",
        "副詞": "adverb",
        "代名詞": "pronoun",
    }
    return mapping.get(pos, pos)
