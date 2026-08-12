#!/usr/bin/env python3
"""Generate vegetable icon PNGs via the Gemini image model ('nano banana')."""

import os, base64, json, time, urllib.request, urllib.error

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    raise SystemExit("Set GEMINI_API_KEY environment variable first.")

MODEL = "gemini-2.5-flash-image"
ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"

OUTPUT_DIR = "generated_icons"
os.makedirs(OUTPUT_DIR, exist_ok=True)

STYLE = (
    "bold black outline (4-5px), single flat color fill, no gradients, no shading, "
    "no texture, sticker/marker-doodle aesthetic, transparent background, "
    "centered, simple and instantly recognizable at small size (80x80px), "
    "square-ish composition"
)

VEGETABLES = {
    "tomato": "a single whole tomato, red fill, green stem on top",
    "pepper": "a single bell pepper, orange-red fill",
    "basil": "a small cluster of basil leaves, bright green fill",
    "cucumber": "a single cucumber, deep green fill, elongated shape",
    "lettuce": "a round head of lettuce with ruffled edges, yellow-green fill",
    "carrot": "a single carrot with leafy green top, orange fill",
    "bean": "a curved green bean pod, medium green fill",
    "kale": "a single wavy kale leaf, dark green fill",
}

def generate_icon(subject: str) -> bytes:
    prompt = f"Icon illustration of {subject}. Style: {STYLE}."
    payload = {"contents": [{"parts": [{"text": prompt}]}]}
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": API_KEY},
        method="POST",
    )
    with urllib.request.urlopen(req) as resp:
        result = json.loads(resp.read().decode("utf-8"))
    for part in result["candidates"][0]["content"]["parts"]:
        data = part.get("inlineData") or part.get("inline_data")
        if data:
            return base64.b64decode(data["data"])
    raise RuntimeError(f"No image returned: {result}")

def main():
    for name, subject in VEGETABLES.items():
        print(f"Generating {name}...")
        try:
            image_bytes = generate_icon(subject)
        except (urllib.error.HTTPError, urllib.error.URLError) as e:
            print(f"  Failed: {e}")
            continue
        out_path = os.path.join(OUTPUT_DIR, f"{name}_icon.png")
        with open(out_path, "wb") as f:
            f.write(image_bytes)
        print(f"  Saved to {out_path}")
        time.sleep(1)

if __name__ == "__main__":
    main()
