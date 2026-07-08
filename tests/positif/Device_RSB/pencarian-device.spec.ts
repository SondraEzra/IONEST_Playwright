import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const rsb= dataRumahBurung.rsb2;

test('Melakukan pencarian data device RSB menggunakan kata kunci yang valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchDeviceRsb(rsb);
    await pageRumahBurung.verifySearchDeviceRsb(rsb);
});