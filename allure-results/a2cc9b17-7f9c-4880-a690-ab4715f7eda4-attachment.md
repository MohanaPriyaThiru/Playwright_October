# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POMtestFile.spec.ts >> datadriven testing for loginpage standard_user and 
- Location: tests\POMtestFile.spec.ts:39:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    12 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": standard_user
    - textbox "Password"
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Password is required"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import { Locator, Page, expect } from "@playwright/test";
  2  | export class LoginPage {
  3  |   userName: Locator;
  4  |   password: Locator;
  5  |   login_Btn: Locator;
  6  |   errorMessage: Locator;
  7  |   page: Page;
  8  | 
  9  |   constructor(page: Page) {
  10 |     this.userName = page.locator("#user-name");
  11 |     this.password = page.getByPlaceholder("Password");
  12 |     this.login_Btn = page.getByRole("button");
  13 |     this.errorMessage = page.locator(".error-message-container");
  14 |     this.page = page;
  15 |   }
  16 | 
  17 |   async navigate(url: string) {
  18 |     await this.page.goto(url);
  19 |   }
  20 | 
  21 |   async login(UN: string, PASS: string) {
  22 |     await this.userName.fill(UN);
  23 |     await this.password.fill(PASS);
  24 |     await this.login_Btn.click();
  25 |   }
  26 |   async assert() {
> 27 |     await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  28 |   }
  29 | }
  30 | 
```