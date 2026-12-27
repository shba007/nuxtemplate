# NuxTemplate

HTTP API and MCP server built into the NuxTemplate Nuxt app.

## Quick start

1. Start the target and select its environment.
2. Run `RESTful API` or `MCP` from Collections.

| Environment | Start with                     | `base_url`                                    |
| ----------- | ------------------------------ | --------------------------------------------- |
| Development | `bun run dev`                  | `http://localhost:3000`                       |
| Stage       | `docker compose up -d --build` | `http://localhost:4000`                       |
| Production  | Cloud Docker deployment        | Placeholder in Git; never commit the real URL |

## Before running sign-in and push

- `Request Email OTP` is skipped while `test_email` is empty. It sends a real email when `NUXT_PRIVATE_EMAIL_API_URL` is set; otherwise the code is printed in the server log.
- A code works once and expires after 5 minutes. Copy it into `test_otp`, then run `Verify Email OTP` and `Update User Profile`. Both write to the Notion database in `NUXT_PRIVATE_NOTION_DB_ID`.
- `Sign In With Google` checks the redirect to Google. Finish the login in a browser.
- Both send requests are skipped until `server_validation_key` matches `NUXT_PRIVATE_SERVER_VALIDATION_KEY` on the target.
- `Send Push To One` only targets the placeholder subscription created by `Subscribe To Push`.
- `Send Push To All` notifies every real subscriber, so it is skipped until `allow_broadcast` is `true`.

## What is here

| Item                       | Purpose                                                      |
| -------------------------- | ------------------------------------------------------------ |
| Collection RESTful API     | Runnable HTTP requests, tests, and response examples        |
| Collection MCP             | Native MCP requests against `/mcp`                          |
| Spec RESTful API           | OpenAPI contract for the HTTP routes                        |
| Mock RESTful API           | Local stand-in for the HTTP API, generated from the spec    |
| Dataset Profile Validation | Valid, boundary, and invalid input for `Update User Profile` |
| Toolset MCP                | Tool names, descriptions, and schemas with static responses |

## Run the profile validation cases

The cases run without a session, so valid rows return 401, invalid rows return 400, and no row can save a profile.

```bash
postman collection run "./postman/collections/RESTful API" \
  -i "Update User Profile" \
  --environment "./postman/environments/Stage.environment.yaml" \
  --iteration-data-dataset "./postman/datasets/profile-validation/profile-validation.dataset.yaml" \
  --iteration-data-view "All Cases"
```

## Run without the app

```bash
postman mock run "./postman/mocks/restful-api"
```

The mock listens on `http://localhost:4500`. Send `x-mock-response-code: 401` to get a documented error response.
