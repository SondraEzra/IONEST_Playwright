import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const username= dataRumahBurung.username+randomNum;
const password= dataRumahBurung.password;
const nama= dataRumahBurung.nama+'Admin'+randomNum;
const email= 'emailInvalid';

test('Gagal Menambahkan User Karena Email Invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addUser(username, password, nama, email, {superAdmin: true});
    await pageRumahBurung.verifyAddUserFailed({invalidEmail: true});

});