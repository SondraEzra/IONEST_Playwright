import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaWilayah = dataRumahBurung.wilayah;
const namaWilayah2 = dataRumahBurung.wilayah2;
const namaGudang = dataRumahBurung.namaGudang + randomNum + date;
const newNamaGudang = dataRumahBurung.namaGudang + randomNum + 'EDITED';

test('Batal mengedit gudang dengan menekan tombol "Reset"', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarGudang(namaGudang, namaWilayah);
    await pageRumahBurung.editGudangCancel(namaGudang, namaWilayah2, newNamaGudang);
    await pageRumahBurung.verifyEditGudangCancel(namaWilayah, namaGudang);
});