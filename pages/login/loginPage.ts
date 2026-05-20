import { expect, Locator, Page } from "@playwright/test";


export class loginPage {

public TitlePage: Locator;
public page: Page;
 readonly loginBtn: Locator;
readonly usernameInput: Locator;
private EmailInput: Locator;
private InscrireBtn: Locator;
private EmailBoxBtn : Locator;
private PassInput : Locator ; 
private ConnectBTN : Locator; 
public MessagErreur : Locator;
public LogedName: Locator;
private logoutBtn : Locator;

constructor(page : Page ) {
this.page = page;
this.TitlePage =page.locator('a').filter({ hasText: 'Maison' }).first()
this.loginBtn = page.getByRole('link', { name: 'Signup / Login' })
this.usernameInput = page.getByPlaceholder('Nom');
this.EmailInput = page.getByPlaceholder('Adresse email').first();
this.InscrireBtn =page.getByRole('button', { name: /S'inscrire/i });
this.EmailBoxBtn = page.locator('form').locator('input').nth(1);
this.PassInput = page.getByPlaceholder('Password');
this.ConnectBTN = page.getByRole('button', { name: 'Login' });
this.MessagErreur = page.getByText('Your email or password is incorrect!', { exact: true });
this.LogedName = page.getByText('Logged in as Mira', { exact: true });
this.logoutBtn = page.getByRole('link', { name: 'Logout' })
}

async VerifiePageHome() {
    await this.page.goto('/');
   // await expect(this.TitlePage).toHaveAttribute('style', 'color: orange;');
}
async Login() {
    
    await this.loginBtn.click();
    await expect(this.page.getByText('Inscription pour les nouveaux utilisateurs !')).toBeVisible();
    await this.usernameInput.fill('Amirat');
    await this.EmailInput.fill('manai@gmail.com');
    await this.InscrireBtn.click();
    
    
}

async Connect (email: string, password: string){
  await this.loginBtn.click();
  await this.EmailBoxBtn.fill(email);
  await this.PassInput.fill(password);
  await this.ConnectBTN.click();


}
async logout (){
  await this.logoutBtn.click();
  
}
}