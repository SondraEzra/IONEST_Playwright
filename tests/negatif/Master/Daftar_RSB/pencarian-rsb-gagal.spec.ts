import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const namaRsb= 'Tidak Ditemukan';


test('Melakukan pencarian nama RSB yang tidak terdaftar di dalam sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchRsb(namaRsb);
    await pageRumahBurung.verifySearchRsbFailed();
});