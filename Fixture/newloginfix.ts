import { test as base, Page } from "@playwright/test";
import { LoginPage } from "../pages_prem/loginpage";
import data from "../testdata/swags.json";

export interface myFix {
  login: Page;
}

export const mytest = base.extend<myFix>({
  login: async ({ page }, use) => {
    const logObj = new LoginPage(page);
    await logObj.navigate(data.url);
    await logObj.login(data.un, data.pwd);
    use(page);
  },
});
