import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const aplikasi = 'Lapangan'; // Pilih aplikasi: Lapangan, Admin, atau Owner
const versi = `Test Playwright ${date}`;
const url = `Test Playwright ${date} "VERSI INI AKAN DIHAPUS BEBERAPA SAAT LAGI"`;

const aplikasiEdit = 'Admin'; // Pilih aplikasi: Lapangan, Admin, atau Owner
const versiEdit = `Test Playwright Edit ${date}`;
const urlEdit = `Test Playwright Edit ${date} "VERSI INI AKAN DIHAPUS BEBERAPA SAAT LAGI"`;

test('Memastikan form Edit Versi kembali ke form Tambah Versi dan menggagalkan edit versi', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addVersion(aplikasi, versi, url);
    await pageRumahBurung.editVersionFailed(versi, aplikasiEdit, versiEdit, urlEdit);
    await pageRumahBurung.verifyEditVersionFailed(versiEdit);

    // Hapus versi supaya tidak mengganggu pop-up mobile
    await pageRumahBurung.deleteVersion(versi);
});