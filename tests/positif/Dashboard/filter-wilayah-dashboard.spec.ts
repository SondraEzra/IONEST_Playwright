import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const namaWilayah= dataRumahBurung.wilayah2;
const namaRsb= dataRumahBurung.rsb5;

test('Filter Monitor RSB Berdasarkan Nama Wilayah', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterWilayahDashboard(namaWilayah, namaRsb);
    await pageRumahBurung.verifyFilterWilayahDashboard(namaRsb);
});