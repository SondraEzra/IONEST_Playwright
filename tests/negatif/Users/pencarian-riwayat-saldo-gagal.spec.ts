import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const randomNum2 = Math.floor(Math.random() * 100) + 1;
const randomNum3 = Math.floor(Math.random() * 900) + 100;
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const username = dataRumahBurung.username + randomNum + date;
const password = dataRumahBurung.password;
const nama = dataRumahBurung.nama + 'Lap' + randomNum + date;
const email = dataRumahBurung.email;
const saldo = randomNum2 + ',' + randomNum3;
const subWil = dataRumahBurung.subWil;
const namaBiaya = 'Bensin';
const namaBiayaTidakTerdaftar = 'tidak terdaftar';
const keterangan = 'beli pertalite 1 liter';
const jumlah = '30000';

test('Pencarian Riwayat Saldo Yang Tidak Terdaftar Pada User', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(120000);
    await pageRumahBurung.goto();
    await pageRumahBurung.addUser(username, password, nama, email, { ketuaLapangan: true });
    await pageRumahBurung.addMutasiSaldo(nama, saldo);
    await pageRumahBurung.addDataBiaya(subWil, nama, namaBiaya, keterangan, jumlah);
    await pageRumahBurung.riwayatSaldo(nama);
    await pageRumahBurung.searchRiwayatSaldo(namaBiayaTidakTerdaftar);
    await pageRumahBurung.verifySearchRiwayatSaldoFailed();

    // Delete User Supaya Tidak Numpuk
    // await pageRumahBurung.userMenu.click();
    // await page.waitForLoadState('networkidle');
    // await pageRumahBurung.deleteUser(nama);
});