import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const namaSubWil = dataRumahBurung.subWil;
const namaSubWil2 = dataRumahBurung.subWil2;
const namaGrupRsb = dataRumahBurung.grupRsb;
const namaGrupRsb2 = dataRumahBurung.grupRsb2;
const zonaWaktu = 'WIB';
const zonaWaktu2 = 'WITA';
const jumlahLantai = '2';
const jumlahLantai2 = '3';
const namaRsb = dataRumahBurung.namaRsb + randomNum + date;
const namaRsb2 = dataRumahBurung.namaRsb + randomNum + 'EDITED';
const kodeRbi = (() => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const length = 4 + Math.floor(Math.random() * 2); // 4-5 chars

    let result = '';
    for (let i = 0; i < length; i++) {
        result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return result;
})();


test('Batal mengedit RSB karena menekan tombol kembali', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);
    test.setTimeout(60000);
    
    await pageRumahBurung.goto();
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.editRsbCancel(namaRsb, namaSubWil2, namaGrupRsb2, namaRsb2, jumlahLantai2, zonaWaktu2);
    await pageRumahBurung.verifyEditRsbCancel(namaSubWil, namaGrupRsb, namaRsb, jumlahLantai, zonaWaktu);
});