import hashlib
import hmac
import json
import os
import time
import urllib.request


def verify_webhook_signature(raw_body: str, signature_header: str, secret: str) -> bool:
    parts = dict(
        item.strip().split("=", 1)
        for item in (signature_header or "").split(",")
        if "=" in item
    )
    ts, sig = parts.get("t"), parts.get("v1")
    if not ts or not sig:
        return False
    expected = hmac.new(
        secret.encode("utf-8"),
        f"{ts}.{raw_body}".encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(sig, expected)


if __name__ == "__main__":
    api_key = os.environ["POSTFORAI_API_KEY"]
    payload = json.dumps({
        "caption": "Published from Python using PostForAI sandbox.",
        "social_accounts": ["test_x:demo", "test_linkedin:demo"],
        "scheduled_at": None,
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://postforai.com/v1/posts",
        data=payload,
        method="POST",
        headers={
            "X-API-Key": api_key,
            "Idempotency-Key": f"py-example-{int(time.time())}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req) as resp:
        print("HTTP", resp.status, resp.read().decode("utf-8"))
