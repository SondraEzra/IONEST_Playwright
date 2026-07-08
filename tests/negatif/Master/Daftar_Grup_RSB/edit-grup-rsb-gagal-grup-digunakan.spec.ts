import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil= dataRumahBurung.subWil;
const namaSubWil2= dataRumahBurung.subWil2;
const namaGrupRsb= dataRumahBurung.namaGrupRsb+randomNum;
const namaGrupRsb2= dataRumahBurung.grupRsb2;

test('Gagal mengedit Grup RSB karena nama Grup RSB sudah digunakan', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.editGrupRsb(namaGrupRsb, namaSubWil2, namaGrupRsb2);
    await pageRumahBurung.verifyEditGrupRsbDigunakan();
});