import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const apiName= 'salah123';

test('Pencarian Api Key Arduino Tidak Ditemukan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchApiKey(apiName);
    await pageRumahBurung.verifySearchApiKeyFailed();

});