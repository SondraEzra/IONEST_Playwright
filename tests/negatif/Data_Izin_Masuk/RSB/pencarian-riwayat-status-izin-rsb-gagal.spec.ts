import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const subwilRsb = `${dataRumahBurung.subWil} - ${dataRumahBurung.rsb}`;
const status = 'Pintu Terbuka';
const status2 = 'Pintu Tertutup';

const keterangan = `test ${randomNum} ${date}`;
const keteranganStatus = `Test ${status} ${randomNum} ${date}`;
const keteranganStatus2 = `Test ${status2} ${randomNum} ${date}`;
const keteranganStatusSalah = 'salah123';
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melakukan pencarian riwayat status tidak ditemukan', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.gantiStatusIzinMasuk(nama, keterangan, status, keteranganStatus);
    await pageRumahBurung.gantiStatusIzinMasuk(nama, keterangan, status2, keteranganStatus2);
    await pageRumahBurung.riwayatStatus(keterangan, nama);
    await pageRumahBurung.searchRiwayatStatus(keteranganStatusSalah);
    await pageRumahBurung.verifyRiwayatStatusIzinMasuk(keteranganStatus, { gagal: true });
});