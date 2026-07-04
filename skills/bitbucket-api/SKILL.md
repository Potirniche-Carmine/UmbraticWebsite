---
name: bitbucket-api
description: Use when work needs Bitbucket Cloud API commands for repositories, source files, branches, commits, pull requests, reviews, comments, or pipelines.
---

# Bitbucket API

Use this skill when the user asks for Bitbucket Cloud REST API help or wants command-ready examples for repository and pull request operations.

## Setup

- Confirm the Bitbucket workspace, repo slug, branch, commit hash, pull request id, or file path.
- Prefer bearer-token examples for OAuth or API token flows.
- Keep write actions separate from read-only inspection and confirm intent before posting comments, creating pull requests, approving, merging, or changing branch settings.
- Never print tokens, app passwords, cookies, or raw Authorization headers in final answers.

## Commands

```bash
export BITBUCKET_TOKEN="replace-me"
export WORKSPACE="workspace"
export REPO="repo-slug"

curl --request GET \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN" \
  --header "Accept: application/json"

curl --request GET \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO/src/main/README.md" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN"

curl --request GET \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO/commits/main" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN" \
  --header "Accept: application/json"

curl --request GET \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO/pullrequests" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN" \
  --header "Accept: application/json"

curl --request POST \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO/pullrequests/{pull_request_id}/request-changes" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN" \
  --header "Accept: application/json"

curl --request GET \
  --url "https://api.bitbucket.org/2.0/repositories/$WORKSPACE/$REPO/pullrequests/{pull_request_id}/patch" \
  --header "Authorization: Bearer $BITBUCKET_TOKEN"
```

## Workflow

1. Use repository and source endpoints to identify the exact code, branch, and commit under discussion.
2. Use pull request endpoints for review state, comments, commits, conflicts, patches, approvals, request-changes, declines, and merges.
3. Follow pagination before claiming a complete list of repos, commits, or pull requests.
4. Prefer exact URLs with workspace and repo slug over guessed repository names.
5. Report the commands used and redact secrets from every example.
