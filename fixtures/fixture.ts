import { loginPage } from '../pages/login/loginPage';
import { test as base } from '@playwright/test';

type Fixture={

loginPage: loginPage;


}
export const test = base.extend<{Fixture: Fixture}>({
    Fixture : async ({ page }, use) => {
const fixture : Fixture = {

loginPage : new loginPage(page),

    }
    await use(fixture);
}
});
export{Fixture}