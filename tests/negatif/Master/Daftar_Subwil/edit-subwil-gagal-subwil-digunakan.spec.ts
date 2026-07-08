import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const ketuaLapangan= dataRumahBurung.userLapangan;
const newKetua= dataRumahBurung.userLapangan2;
const namaWilayah= dataRumahBurung.wilayah;
const namaSubWil= dataRumahBurung.namaSubWil+randomNum;
const namaSubwil2= dataRumahBurung.subWil2;

test('Gagal mengedit Sub Wilayah karena nama Sub Wilayah sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarSubWilayah(namaWilayah, namaSubWil, ketuaLapangan);
    await pageRumahBurung.editSubwil(namaSubWil, namaWilayah, namaSubwil2, newKetua);
    await pageRumahBurung.verifyEditSubwilSubwilDigunakan();
});