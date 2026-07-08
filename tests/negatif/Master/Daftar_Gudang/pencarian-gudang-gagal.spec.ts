import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaGudang= 'Tidak Terdaftar';

test('Melakukan pencarian nama Gudang  yang tidak terdaftar di dalam sistem', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchGudang(namaGudang);
    await pageRumahBurung.verifySearchGudangFailed();
});