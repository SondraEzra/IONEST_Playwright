import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const randomNum2 = Math.floor(Math.random() * 100) + 1;
const randomNum3 = Math.floor(Math.random() * 900) + 100;
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = dataRumahBurung.userLapangan;
const subWil = dataRumahBurung.subWil;
const namaBiaya = 'Test Biaya' + randomNum + date;
const keterangan = `beli pertalite ${randomNum2} liter`;
const jumlah = `${randomNum2}${randomNum3}`;

test('Batal Mengedit Data Biaya', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addDataBiaya(subWil, nama, namaBiaya, keterangan, jumlah);
    await pageRumahBurung.searchDataBiaya(namaBiaya);
    await pageRumahBurung.editDataBiaya(namaBiaya, { subWilayah: dataRumahBurung.subWil2, cancelEdit: true });
    await pageRumahBurung.verifyEditDataBiaya(namaBiaya, { subWilayah: subWil });
});