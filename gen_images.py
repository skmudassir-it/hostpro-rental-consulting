#!/usr/bin/env python3
"""Submit-poll-download 15 images from fal-ai/flux/dev into public/images/."""
import json, os, sys, time, urllib.request

KEY = open('/tmp/fal_key.txt').read().strip()
ENDPOINT = 'https://queue.fal.run/fal-ai/flux/dev'
HDRS = {'Authorization': f'Key {KEY}', 'Content-Type': 'application/json'}
OUT = '/root/sites/hostpro-rental-consulting/public/images'
os.makedirs(OUT, exist_ok=True)

STYLE = "bright, airy short-term rental hospitality style, warm natural sunlight, soft teal and warm-gold tones, modern, photorealistic, high detail, no text, no words, no logos, no placeholders"

IMAGES = [
    ("hero.jpg", "landscape_16_9", f"Wide bright modern vacation rental living room, floor-to-ceiling windows, golden sunlight streaming across a light linen sofa with soft teal cushions, warm gold accent lamps, indoor olive plants, coastal modern decor. {STYLE}"),
    ("service-listing.jpg", "landscape_16_9", f"Elegant short-term rental bedroom staged for a listing photo, crisp white linens, soft teal throw blanket, warm morning light through sheer curtains. {STYLE}"),
    ("service-pricing.jpg", "landscape_16_9", f"Cozy vacation rental balcony with a gentle ocean view, warm golden evening light, soft teal cushions and gold lanterns on a wooden table. {STYLE}"),
    ("service-guest.jpg", "landscape_16_9", f"Bright modern vacation rental kitchen with a bowl of fresh oranges and a small vase of flowers on a warm wood counter, teal backsplash tiles, sunlight. {STYLE}"),
    ("service-cleaning.jpg", "landscape_16_9", f"Spotless bright vacation rental bathroom with neatly folded white towels on a teal accent tile wall, eucalyptus sprig, warm natural light. {STYLE}"),
    ("service-marketing.jpg", "landscape_16_9", f"Sun-drenched vacation rental pool terrace with stylish teal loungers and a gold parasol, palm shadows, warm golden hour light. {STYLE}"),
    ("service-compliance.jpg", "landscape_16_9", f"Charming boutique vacation rental house exterior with a soft teal door, warm lights glowing at dusk, key lockbox by the entrance, inviting path. {STYLE}"),
    ("service-training.jpg", "landscape_16_9", f"Friendly hospitality mentor showing a tablet to a smiling couple at a sunlit vacation rental dining table, bright airy interior with teal and gold decor. {STYLE}"),
    ("about.jpg", "landscape_16_9", f"Small friendly hospitality consulting team collaborating in a bright modern studio office, warm sunlight, soft teal and gold decor, plants, candid. {STYLE}"),
    ("project-coastal.jpg", "landscape_16_9", f"Stylish beach house vacation rental living room, white and soft teal palette, coastal decor with driftwood and rattan, golden sunlight. {STYLE}"),
    ("project-cabin.jpg", "landscape_16_9", f"Cozy mountain cabin vacation rental with warm wood walls, soft teal accents, large windows framing a forest view, golden morning light. {STYLE}"),
    ("project-loft.jpg", "landscape_16_9", f"Trendy downtown loft vacation rental with tall industrial windows, city view, warm gold decor with a soft teal sofa, bright daylight. {STYLE}"),
    ("cta.jpg", "landscape_16_9", f"Inviting vacation rental dining nook with warm golden light, fresh flowers on a wood table, soft teal and gold palette. {STYLE}"),
    ("og.jpg", "landscape_16_9", f"Stunning wide shot of a bright airy vacation rental living room, golden sunlight, soft teal and warm gold accents, premium hospitality style. {STYLE}"),
    ("contact.jpg", "landscape_16_9", f"Sunlit welcome desk of a boutique hospitality studio, warm wood, soft teal accents, green plants, bright and airy. {STYLE}"),
]

def call(url, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=HDRS, method='POST' if payload is not None else 'GET')
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.loads(r.read().decode())

for name, size, prompt in IMAGES:
    dest = os.path.join(OUT, name)
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        print(f'SKIP {name} (exists)')
        continue
    try:
        resp = call(ENDPOINT, {"prompt": prompt, "image_size": size})
        status_url = resp.get('status_url')
        img_url = None
        for i in range(50):
            time.sleep(3)
            st = call(status_url)
            s = st.get('status')
            if s == 'COMPLETED':
                if st.get('images'):
                    img_url = st['images'][0].get('url')
                if not img_url and st.get('response_url'):
                    r2 = call(st['response_url'])
                    img_url = r2['images'][0].get('url')
                break
            if s in ('FAILED', 'ERROR', 'CANCELLED'):
                raise RuntimeError(f'status {s}: {json.dumps(st)[:200]}')
        if not img_url:
            raise RuntimeError('no image url after COMPLETED')
        urllib.request.urlretrieve(img_url, dest)
        print(f'SAVED {name} ({os.path.getsize(dest)} bytes)')
    except Exception as e:
        print(f'ERROR {name}: {e}')

print('DONE')
