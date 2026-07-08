import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const authFile = 'playwright/.auth/user.json'

const user= process.env.IONEST_NAMA!;
const username= process.env.IONEST_USERNAME!;
const password= process.env.IONEST_PASSWORD!;
const otp= '0000';

// test.use({ storageState: { cookies: [], origins: [] } });

test('Melakukan aktivitas Logout yang akan tertampil sebagai log Logout', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.logout(user);
    await pageRumahBurung.login(username, password, otp);
    await pageRumahBurung.accessLogMenu();
    await pageRumahBurung.verifyLogLogout(user);

    await page.context().storageState({ path: authFile });
});