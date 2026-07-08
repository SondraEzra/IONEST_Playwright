import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const newSuhu = `${Math.floor(Math.random() * 4) + 25}-${Math.floor(Math.random() * 4) + 30}`;
const newKelembapan = `${Math.floor(Math.random() * 14) + 70}-${Math.floor(Math.random() * 15) + 85}`;
const namaRsb = dataRumahBurung.rsb4;



test('Menggunakan tombol Edit pada kolom Actions', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.editSettingSuhu(namaRsb, newSuhu, newKelembapan);
    await pageRumahBurung.verifyEditSettingSuhu();
});