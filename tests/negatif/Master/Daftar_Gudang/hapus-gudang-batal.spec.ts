import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaWilayah = dataRumahBurung.wilayah2;
const namaGudang = dataRumahBurung.namaGudang + randomNum + date;

test('Batal menghapus gudang', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGudang(namaGudang, namaWilayah);
    await pageRumahBurung.deleteGudang(namaGudang, { batal: true });
    await pageRumahBurung.verifyDeleteGudangCancel(namaGudang);
});