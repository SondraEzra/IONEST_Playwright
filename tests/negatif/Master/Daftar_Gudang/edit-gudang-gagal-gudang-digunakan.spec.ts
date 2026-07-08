import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaWilayah= dataRumahBurung.wilayah2;
const namaGudang= dataRumahBurung.namaGudang+randomNum;
const newNamaGudang= dataRumahBurung.gudang2;

test('Gagal mengedit Gudang karena nama gudang sudah digunakan di wilayah tersebut', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGudang(namaGudang, namaWilayah);
    await pageRumahBurung.editGudang(namaGudang, namaWilayah, newNamaGudang);
    await pageRumahBurung.verifyEditGudangGagal();
});