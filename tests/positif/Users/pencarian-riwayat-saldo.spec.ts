import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const randomNum2 = Math.floor(Math.random() * 100) + 1;
const randomNum3 = Math.floor(Math.random() * 900) + 100;
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

const nama = dataRumahBurung.userLapangan;
const saldo = randomNum2 + ',' + randomNum3;
const subWil = dataRumahBurung.subWil;
const namaBiaya = `test biaya ${randomNum} ${date}`;
const keterangan = 'beli pertalite 1 liter';
const jumlah = '30000';

test('Pencarian Riwayat Saldo Yang Terdaftar Pada User', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(120000);
    await pageRumahBurung.goto();
    await pageRumahBurung.addMutasiSaldo(nama, saldo);
    await pageRumahBurung.addDataBiaya(subWil, nama, namaBiaya, keterangan, jumlah);
    await pageRumahBurung.riwayatSaldo(nama);
    await pageRumahBurung.searchRiwayatSaldo(namaBiaya);
    await pageRumahBurung.verifySearchRiwayatSaldo(namaBiaya);

});