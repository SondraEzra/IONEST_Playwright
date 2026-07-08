import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const username= process.env.IONEST_USERNAME!;
const password= process.env.IONEST_PASSWORD!;
const otp= '0000';

const user= process.env.IONEST_NAMA!;

test.use({ storageState: { cookies: [], origins: [] } });

test('Melakukan aktivitas Login yang akan tertampil sebagai log Login', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.login(username, password, otp);
    await pageRumahBurung.accessLogMenu();
    await pageRumahBurung.verifyLogLogin(user);
});