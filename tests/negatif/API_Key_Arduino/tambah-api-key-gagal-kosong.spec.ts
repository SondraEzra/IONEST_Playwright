import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const apiName= dataRumahBurung.namaApiKey+randomNum;
const clientId= dataRumahBurung.clientId;
const clientSecret= dataRumahBurung.clientSecret;

const fieldKosong= 'Client ID'; //Pilih field yang ingin dikosongkan (Client ID atau Client Secret)

test('Gagal menambahkan API key karena tidak mengisi field mandatory (wajib diisi: Client ID atau Client Secret)', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addApiKeyFailed(apiName, clientId, clientSecret, fieldKosong);
    await pageRumahBurung.verifyApiKeyFailed(fieldKosong);
});