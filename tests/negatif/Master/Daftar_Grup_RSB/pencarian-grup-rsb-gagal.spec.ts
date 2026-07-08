import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaGrupRsb= 'Tidak Terdaftar';

test('Melakukan pencarian nama Grup RSB yang tidak terdaftar di dalam sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchGrupRsb(namaGrupRsb);
    await pageRumahBurung.verifySearchGrupRsbFailed();
});