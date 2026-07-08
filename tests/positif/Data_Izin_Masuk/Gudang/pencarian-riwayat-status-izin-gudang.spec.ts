import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const wilayah = dataRumahBurung.wilayah;
const wilayahGudang = `${wilayah} - ${dataRumahBurung.gudang}`;
const status = 'Pintu Terbuka';
const status2 = 'Pintu Tertutup';

const keterangan = `test ${randomNum} ${date}`;
const keteranganStatus = `Test ${status} ${randomNum} ${date}`;
const keteranganStatus2 = `Test ${status2} ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Melakukan pencarian riwayat status', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasukGudang(keterangan, tipe, nama, { gudang: wilayahGudang, alasan: alasan, tanggal: true });
    await pageRumahBurung.gantiStatusIzinMasukGudang(nama, keterangan, status, keteranganStatus);
    await pageRumahBurung.gantiStatusIzinMasukGudang(nama, keterangan, status2, keteranganStatus2);
    await pageRumahBurung.riwayatStatusGudang(keterangan, nama);
    await pageRumahBurung.searchRiwayatStatus(keteranganStatus);
    await pageRumahBurung.verifyRiwayatStatusIzinMasuk(keteranganStatus, {});
});