import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil= dataRumahBurung.subWil2;
const namaGrupRsb= dataRumahBurung.grupRsb2;

test('Gagal menambah Grup RSB karena nama Grup RSB sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.verifyDaftarGrupRsbDigunakan();
});