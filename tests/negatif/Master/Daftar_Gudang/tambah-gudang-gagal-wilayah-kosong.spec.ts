import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaGudang= dataRumahBurung.namaGudang+randomNum;

test('Gagal mendaftar gudang karena tidak mengisi field "Wilayah"', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGudangFailed(namaGudang);
    await pageRumahBurung.verifyDaftarGudangGagal();
});