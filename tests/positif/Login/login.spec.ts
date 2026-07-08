import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const username= process.env.IONEST_USERNAME!;
const password= process.env.IONEST_PASSWORD!;
const otp= '0000';

test('Melakukan login dengan username, password, dan otp yang valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.login(username, password, otp);
    await pageRumahBurung.verifyLogin();
});