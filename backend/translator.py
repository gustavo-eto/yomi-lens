from jamdict import Jamdict

_jmd = None


def _get_jmd():
    global _jmd
    if _jmd is None:
        _jmd = Jamdict()
    return _jmd


def lookup(word: str) -> str | None:
    """Return the first English gloss for a word, or None if not found."""
    result = _get_jmd().lookup(word)
    if result.entries:
        senses = result.entries[0].senses
        if senses and senses[0].gloss:
            return senses[0].gloss[0].text
    return None
