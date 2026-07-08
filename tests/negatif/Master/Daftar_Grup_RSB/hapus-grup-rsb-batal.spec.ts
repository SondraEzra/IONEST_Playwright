import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaSubWil = dataRumahBurung.subWil2;
const namaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum + date;

test('Batal menghapus Grup RSB', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.deleteGrupRsb(namaGrupRsb, { batal: true });
    await pageRumahBurung.verifyHapusGrupRsbCancel(namaGrupRsb);
});