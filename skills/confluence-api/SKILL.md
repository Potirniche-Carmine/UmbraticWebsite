---
name: confluence-api
description: Use when work needs to read, search, create, or update Confluence Cloud content through the Confluence REST API.
---

# Confluence API

Use this skill when the user asks for Confluence Cloud API help, page lookup, page creation, page updates, content migration, or automation that needs Confluence as the source of truth.

## Setup

- Confirm the Confluence site base URL, for example `https://example.atlassian.net`.
- Confirm the space key or space id, page id, label, or title filter before making narrow calls.
- Use OAuth, app auth, or basic auth with an API token according to the user's environment.
- Never print tokens, cookies, app passwords, or raw Authorization headers in final answers.

## Commands

```bash
export CONFLUENCE_BASE="https://example.atlassian.net"
export CONFLUENCE_TOKEN="replace-me"

curl --request GET \
  --url "$CONFLUENCE_BASE/wiki/api/v2/pages?limit=25&body-format=storage" \
  --header "Authorization: Bearer $CONFLUENCE_TOKEN" \
  --header "Accept: application/json"

curl --request GET \
  --url "$CONFLUENCE_BASE/wiki/api/v2/pages/{page_id}?body-format=storage" \
  --header "Authorization: Bearer $CONFLUENCE_TOKEN" \
  --header "Accept: application/json"

curl --request GET \
  --url "$CONFLUENCE_BASE/wiki/api/v2/spaces?limit=25" \
  --header "Authorization: Bearer $CONFLUENCE_TOKEN" \
  --header "Accept: application/json"
```

## Workflow

1. Start with read-only calls unless the user explicitly asks to create, update, or delete content.
2. For page lists, follow cursor pagination through the `Link` header or `_links.next`.
3. When updating a page, fetch the current page first and preserve its latest version metadata.
4. Summarize the exact pages, spaces, ids, and endpoints used.
5. If docs and user instructions conflict, call out the mismatch before changing Confluence content.
