import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum + date;

test('Gagal mendaftar Grup RSB karena tidak mengisi field Sub Wilayah', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGrupRsbFailed(namaGrupRsb);
    await pageRumahBurung.verifyDaftarGrupRsbFailed(namaGrupRsb);
});