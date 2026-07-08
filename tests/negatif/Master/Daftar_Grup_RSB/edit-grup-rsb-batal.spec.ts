import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaSubWil = dataRumahBurung.subWil;
const namaSubWil2 = dataRumahBurung.subWil2;
const namaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum + date;
const newNamaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum + 'EDITED';

test('Batal mengedit Grup RSB dengan menekan tombol Reset', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.editGrupRsbCancel(namaGrupRsb, namaSubWil2, newNamaGrupRsb);
    await pageRumahBurung.verifyEditGrupRsbCancel(namaSubWil, namaGrupRsb);
});