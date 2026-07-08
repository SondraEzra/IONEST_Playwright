import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum= Math.floor(Math.random() * 9000) + 1000;
const username= process.env.IONEST_USERNAME!;
const password= process.env.IONEST_PASSWORD!;
const otp= `${randomNum}`;

test('Melakukan login dengan mengisi otp yang tidak valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.login(username, password, otp);
    await pageRumahBurung.verifyLoginFailedOtp();
    console.log(`${otp}`);
});