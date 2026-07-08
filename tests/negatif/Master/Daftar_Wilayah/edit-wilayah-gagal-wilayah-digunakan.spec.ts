import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaWilayah= dataRumahBurung.namaWilayah+randomNum;
const newNamaWilayah= dataRumahBurung.wilayah2;

test('Gagal mengedit wilayah karena nama wilayah sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarWilayah(namaWilayah);
    await pageRumahBurung.editWilayah(namaWilayah, newNamaWilayah)
    await pageRumahBurung.verifyEditWilayahWilayahDigunakan();
});