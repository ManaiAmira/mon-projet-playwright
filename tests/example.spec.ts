import {test } from "../fixtures/fixture";
import { expect, Page } from '@playwright/test';


test('has title', async ({ Fixture }) => {
await Fixture.loginPage.VerifiePageHome();
await Fixture.loginPage.Connect('manaiamira1@outlook.com', 'Amira29461627');


});

test('get started link', async ({ Fixture }) => {
await Fixture.loginPage.VerifiePageHome();
await Fixture.loginPage.Connect('manai@outlook.com', 'Am29461627');
await expect (Fixture.loginPage.MessagErreur).toBeVisible();

 
});
test('Verify loged', async ({ Fixture }) => {
await Fixture.loginPage.VerifiePageHome();
await Fixture.loginPage.Connect('manaiamira1@outlook.com', 'Amira29461627');
await expect (Fixture.loginPage.LogedName).toBeVisible();
await Fixture.loginPage.logout();
await expect(Fixture.loginPage.page).toHaveURL('https://automationexercise.com/login');

});