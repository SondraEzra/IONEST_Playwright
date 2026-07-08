import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const wilayah = dataRumahBurung.wilayah;
const wilayahGudang = `${wilayah} - ${dataRumahBurung.gudang}`;
const status = 'Pintu Tertutup';

const keterangan = `test ${randomNum} ${date}`;
const keteranganStatus = `Test Pintu Tertutup ${randomNum} ${date}`
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melihat riwayat status Data Izin Masuk Gudang', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasukGudang(keterangan, tipe, nama, { gudang: wilayahGudang, alasan: alasan, tanggal: true });
    await pageRumahBurung.gantiStatusIzinMasukGudang(nama, keterangan, status, keteranganStatus);
    await pageRumahBurung.riwayatStatusGudang(keterangan, nama);
    await pageRumahBurung.verifyRiwayatStatusIzinMasuk(keteranganStatus, {});
});