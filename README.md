# SauceDemo QA Assignment

![Tests](https://github.com/kanaujiya-suhani/saucedemo-qa-assignment/actions/workflows/ci.yml/badge.svg)

This repository contains my QA assignment for SauceDemo (https://www.saucedemo.com/) and the ReqRes API (https://reqres.in). It includes a test plan, 38 manual test cases, bug reports raised as GitHub Issues, Playwright UI automation, and automated API tests. The automated suite also runs on GitHub Actions on every push.)

## What is in this repo

| Part | Where |
|---|---|
| Test plan | `Test Plan SauceDemo.docx` |
| Test cases (38) | `test cases.xlsx` |
| Bug reports | Issues tab and the Project board (Projects tab) |
| UI automation | `tests/ui` |
| API tests | `tests/api` |
| CI | `.github/workflows/ci.yml` |

## How to run the tests

```
npm install
npm run test:ui
```

For the API tests you need a free key from https://reqres.in:

```
$env:REQRES_API_KEY="your_key"
npm run test:api
```

The command above is for Windows PowerShell. On Mac or Linux, use `export REQRES_API_KEY=your_key` instead.

## What each test file covers

| File | What it checks |
|---|---|
| `login.spec.js` | (...) |
| `inventory.spec.js` | (...) |
| `cart-checkout.spec.js` | (...) |
| `known-bugs.spec.js` | (...) |
| `reqres.spec.js` | (...) |

## Bugs found

1. (BUG-01 title)
2. (BUG-02 title)
3. (BUG-03 title)

All three bugs are logged as GitHub Issues with screenshots and are tracked on the Project board (To Do / In Progress / Done).

## Notes

- The tests in `known-bugs.spec.js` are marked as expected to fail on purpose. They document defects that exist on the site, so the suite stays green while the bugs are present and turns red once a bug is fixed.
- The slow-login test for `performance_glitch_user` depended on network speed and was flaky in CI, so I removed it from the automated suite and checked the login time manually with a stopwatch.
- The API tests need a free ReqRes API key. In GitHub Actions it is stored as the repository secret `REQRES_API_KEY`.
