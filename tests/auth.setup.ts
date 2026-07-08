import { test as setup, expect } from '@playwright/test';
import { PageRumahBurung } from '../pages/PageRumahBurung';

const authFile = 'playwright/.auth/user.json';
const otpStatic= '0000';

setup('Login IONEST', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    await pageRumahBurung.goto();
    await pageRumahBurung.login(process.env.IONEST_USERNAME!, process.env.IONEST_PASSWORD!, otpStatic);
    await pageRumahBurung.verifyLogin();

    const response = await page.request.get('https://rsb.noretest.com/api/getuser');
    expect(response.ok()).toBeTruthy();

    await page.context().storageState({ path: authFile });
});