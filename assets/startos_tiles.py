from functools import lru_cache
from io import BytesIO
from PIL import Image

@lru_cache(maxsize=1)
def blank():
    buffer = BytesIO()
    Image.new("RGB", (256, 256), "#e3ebe8").save(buffer, format="PNG")
    return buffer.getvalue()
