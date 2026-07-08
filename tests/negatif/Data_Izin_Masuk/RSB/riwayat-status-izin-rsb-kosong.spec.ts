import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}`;
const subwilRsb = `${dataRumahBurung.subWil} - ${dataRumahBurung.rsb}`;

const keterangan = `test ${randomNum}`;
const keteranganStatus = `Test Pintu Tertutup ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Riwayat status Data Izin Masuk RSB kosong', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.riwayatStatus(keterangan, nama);
    await pageRumahBurung.verifyRiwayatStatusIzinMasuk(keteranganStatus, { kosong: true });
});