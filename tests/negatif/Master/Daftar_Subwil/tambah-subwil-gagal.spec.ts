import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const ketuaLapangan= dataRumahBurung.userLapangan;
const namaSubWil= dataRumahBurung.namaSubWil+randomNum;

test('Gagal mendaftar Sub Wilayah karena tidak mengisi field Wilayah', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarSubWilayahFailed(namaSubWil, ketuaLapangan);
    await pageRumahBurung.verifyDaftarSubWilFailed();
});