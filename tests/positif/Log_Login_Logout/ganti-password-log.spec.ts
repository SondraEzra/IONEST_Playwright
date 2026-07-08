import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const authFile = 'playwright/.auth/user.json';

const username= process.env.IONEST_USERNAME!;
const otp= '0000';
const user= process.env.IONEST_NAMA!;
const passwordLama= process.env.IONEST_PASSWORD!;
const passwordBaru= process.env.IONEST_PASSWORD!;
const konfirmasiPassword= process.env.IONEST_PASSWORD!;

// test.use({ storageState: { cookies: [], origins: [] } });

test('Melakukan aktivitas Ganti Password yang akan tertampil sebagai log Ganti Password', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    // await pageRumahBurung.login(username, passwordLama, otp);
    await pageRumahBurung.gantiPassword(user, passwordLama, passwordBaru, konfirmasiPassword);
    await pageRumahBurung.login(username, passwordLama, otp);
    await pageRumahBurung.accessLogMenu();
    await pageRumahBurung.verifyLogChangePassword(username);

    await page.context().storageState({ path: authFile });
});