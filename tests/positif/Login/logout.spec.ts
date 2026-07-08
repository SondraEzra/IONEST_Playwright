import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const user= process.env.IONEST_NAMA!;
const username= process.env.IONEST_USERNAME!;
const password= process.env.IONEST_PASSWORD!;
const otp= '0000';

test.use({ storageState: { cookies: [], origins: [] } });

test('Keluar dari sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.login(username, password, otp);
    await pageRumahBurung.logout(user);
    await pageRumahBurung.verifyLogout();
});