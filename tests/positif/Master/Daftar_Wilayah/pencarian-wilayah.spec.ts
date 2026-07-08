import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaWilayah= dataRumahBurung.wilayah2;

test('Melakukan pencarian nama Wilayah yang sudah terdaftar di dalam sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchWilayah(namaWilayah);
    await pageRumahBurung.verifySearchWilayah(namaWilayah);
});