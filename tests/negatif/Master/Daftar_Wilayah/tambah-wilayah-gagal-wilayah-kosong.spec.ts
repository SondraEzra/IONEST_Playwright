import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

test('Gagal menambah wilayah karena kolom nama wilayah tidak diisi', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarWilayahWilayahKosong();
    await pageRumahBurung.verifyDaftarWilayahWilayahKosong();
});