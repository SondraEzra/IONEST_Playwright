import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const namaWilayah= dataRumahBurung.wilayah2;

test('Gagal menambah wilayah karena nama wilayah sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarWilayah(namaWilayah);
    await pageRumahBurung.verifyDaftarWilayahWilayahDigunakan();
});