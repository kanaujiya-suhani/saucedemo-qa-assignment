# SauceDemo QA Assignment

![Tests](https://github.com/kanaujiya-suhani/saucedemo-qa-assignment/actions/workflows/ci.yml/badge.svg)

This repository contains my QA assignment for SauceDemo (https://www.saucedemo.com/) and the ReqRes API (https://reqres.in). It includes a test plan, 38 manual test cases, bug reports raised as GitHub Issues, Playwright UI automation, and automated API tests. The automated suite also runs on GitHub Actions on every push.

## What is in this repo

| Part | Where |
|---|---|
| Test plan | `Test Plan SauceDemo.docx` |
| Test cases (38) | `test cases.xlsx` |
| Bug reports | [Issues tab](https://github.com/kanaujiya-suhani/saucedemo-qa-assignment/issues) and the Project board (Projects tab) |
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

The command above is for Windows PowerShell. On Mac or Linux, use `export REQRES_API_KEY=your_key` instead. Without a key, the API tests are skipped.

## What each test file covers

| File | What it checks |
|---|---|
| `login.spec.js` | Valid login, locked-out user, wrong password, empty username and password, access to the inventory page without logging in, and logout |
| `inventory.spec.js` | Product card contents (name, price, image, button) and all four sort options, checking the actual order |
| `cart-checkout.spec.js` | Adding and removing items, cart badge and persistence, full checkout with total price, required-field errors, special characters, and cancel |
| `known-bugs.spec.js` | Defects found with `problem_user`, written as expected-to-fail tests |
| `reqres.spec.js` | GET list and single user with response shape, POST create user, register and login success, missing-data 400 errors, and 404 not-found cases |

## Bugs found

1. [problem_user] All product images are identical on the Products page
2. [problem_user] Product sorting by Name (Z to A) does not work
3. [problem_user] First Name field is overwritten when entering Last Name during checkout

All three bugs are logged as GitHub Issues with screenshots and are tracked on the Project board (To Do / In Progress / Done).

## Notes

- The tests in `known-bugs.spec.js` are marked as expected to fail on purpose. They document defects that exist on the site, so the suite stays green while the bugs are present and turns red once a bug is fixed.
- The slow-login behaviour of `performance_glitch_user` depends on network speed and was flaky in CI, so it is not part of the automated suite. I checked the login time manually with a stopwatch.
- The API tests need a free ReqRes API key. In GitHub Actions it is stored as the repository secret `REQRES_API_KEY`.
