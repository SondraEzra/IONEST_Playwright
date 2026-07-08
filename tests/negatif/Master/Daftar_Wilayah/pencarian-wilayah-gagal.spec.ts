import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaWilayahSalah= "Tidak Terdaftar";

test('Melakukan pencarian nama Wilayah yang tidak terdaftar di dalam sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchWilayah(namaWilayahSalah);
    await pageRumahBurung.verifySearchWilayahFailed();
});