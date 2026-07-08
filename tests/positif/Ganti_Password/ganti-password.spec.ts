import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const authFile = 'playwright/.auth/user.json'

const username= process.env.IONEST_USERNAME!;
const otp= '0000';
const user= process.env.IONEST_NAMA!;
const passwordLama= process.env.IONEST_PASSWORD!;
const passwordBaru= process.env.IONEST_PASSWORD!;
const konfirmasiPassword= process.env.IONEST_PASSWORD!;

// test.use({ storageState: { cookies: [], origins: [] } });

test('Mengganti password dengan mengisi field "Password Lama", "Password Baru", dan "Konfirmasi Password" dengan value yang valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    // await pageRumahBurung.login(username, passwordLama, otp);
    await pageRumahBurung.gantiPassword(user, passwordLama, passwordBaru, konfirmasiPassword);
    await pageRumahBurung.verifyGantiPassword(username, passwordBaru, otp);

    await page.context().storageState({ path: authFile });
});