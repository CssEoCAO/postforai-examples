#!/usr/bin/env bash
set -euo pipefail

: "${POSTFORAI_API_KEY:?Set POSTFORAI_API_KEY (sp_test_... for sandbox)}"

curl -sS -X POST "https://postforai.com/v1/posts" \
  -H "X-API-Key: ${POSTFORAI_API_KEY}" \
  -H "Idempotency-Key: sandbox-demo-$(date -u +%Y%m%dT%H%M%SZ)" \
  -H "Content-Type: application/json" \
  -d '{
    "caption": "Shipping across 11 official platforms via PostForAI.",
    "social_accounts": ["test_x:demo", "test_linkedin:demo"],
    "scheduled_at": null
  }' | cat
echo ""
