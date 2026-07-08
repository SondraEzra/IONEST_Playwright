import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = `${dataRumahBurung.nama}${randomNum}${date}`;
const subwilRsb = `${dataRumahBurung.subWil} - ${dataRumahBurung.rsb}`;
const status = 'Pintu Terbuka';
const statusSebelum = 'Pengajuan';

const keterangan = `test ${randomNum} ${date}`;
const keteranganStatus = `Test Pintu Terbuka ${randomNum} ${date}`;
const alasan = dataRumahBurung.alasan;
const tipe = 'Keluar';



test('Batal mengganti status proses izin masuk RSB', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahIzinMasuk(keterangan, tipe, nama, { rsb: subwilRsb, alasan: alasan, tanggal: true });
    await pageRumahBurung.gantiStatusIzinMasuk(nama, keterangan, status, keteranganStatus, true);
    await pageRumahBurung.verifyGantiStatusIzinMasuk(statusSebelum, keterangan, nama, true);
});