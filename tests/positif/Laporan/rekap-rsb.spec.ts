import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const nama = dataRumahBurung.userLapangan;
const namaWilayah = dataRumahBurung.namaWilayah + randomNum + date;
const namaSubWil = dataRumahBurung.namaSubWil + randomNum + date;
const namaGrupRsb = dataRumahBurung.namaGrupRsb + randomNum + date;
const zonaWaktu = 'WIB';
const jumlahLantai = '2';
const namaRsb = dataRumahBurung.namaRsb + randomNum + date;
const kodeRbi = (() => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const length = 4 + Math.floor(Math.random() * 2); // 4-5 chars

    let result = '';
    for (let i = 0; i < length; i++) {
        result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return result;
})();


test('Rekap RSB', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.daftarWilayah(namaWilayah);
    await pageRumahBurung.daftarSubWilayah(namaWilayah, namaSubWil, nama);
    await pageRumahBurung.daftarGrupRsb(namaSubWil, namaGrupRsb);
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.rekapRsb();
    await pageRumahBurung.verifyRekapRsb(namaWilayah, namaSubWil, '1' /* Total RSB */);
});