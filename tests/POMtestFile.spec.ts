import { test } from "@playwright/test";
import { LoginPage } from "../pages_prem/loginpage";
import { ProductsPage } from "../pages_prem/productpage";
import data from "../testdata/swags.json";
import { mytest } from "../Fixture/newloginfix";
import dd from "../testdata/dataDrivenPrem.json";
import { reader } from "../utility/excelReader";

test("Swags EOE", async ({ page }) => {
  const logObj = new LoginPage(page);
  await logObj.navigate(data.url);
  await logObj.login(data.un, data.pwd);
  await logObj.assert();
});

mytest("End to End ", async ({ login, page }) => {
  // const logObj = new LoginPage(page);
  // await logObj.navigate(data.url);
  // await logObj.login(data.un, data.pwd);
  const proObj = new ProductsPage(login);
  await proObj.addProductTocart();
  await page.waitForTimeout(2000);
});

// for (let d of dd) {
//   test(`datadriven testing for loginpage ${d.UN} and ${d.pwd}`, async ({
//     page,
//   }) => {
//     const logObj = new LoginPage(page);
//     await logObj.navigate(data.url);
//     await logObj.login(d.UN, d.pwd);
//     await logObj.assert();
//   });
// }

const exceldata = reader();

for (let d of exceldata) {
  test(`datadriven testing for loginpage ${d.username} and ${d.password}`, async ({
    page,
  }) => {
    const logObj = new LoginPage(page);
    await logObj.navigate(data.url);
    await logObj.login(d.username, d.password);
    await logObj.assert();
  });
}
