import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const randomNum = Math.floor(Math.random() * 10000);
const suhu = Math.floor(Math.random() * 4) + 25;
const suhu2 = Math.floor(Math.random() * 4) + 30;
const kelembapan = Math.floor(Math.random() * 14) + 70;
const kelembapan2 = Math.floor(Math.random() * 15) + 85;
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaSubWil = dataRumahBurung.subWil2;
const namaGrupRsb = dataRumahBurung.grupRsb2;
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



test('Menambahkan pengaturan batas suhu dan kelembapan baru', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.addSettingSuhu(namaSubWil, namaRsb, `${suhu}-${suhu2}`, `${kelembapan}-${kelembapan2}`);
    await pageRumahBurung.verifyAddSettingSuhu();
});