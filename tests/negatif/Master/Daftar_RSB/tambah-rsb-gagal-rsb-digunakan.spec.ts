import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil= dataRumahBurung.subWil2;
const namaGrupRsb= dataRumahBurung.grupRsb2;
const zonaWaktu= 'WIB';
const jumlahLantai= '2';
const namaRsb= dataRumahBurung.rsb3;
const kodeRbi = (() => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const length = 4 + Math.floor(Math.random() * 2); // 4-5 chars

    let result = '';
    for (let i = 0; i < length; i++) {
        result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return result;
})();


test('Gagal menambah RSB karena nama RSB sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.verifyDaftarRsbDigunakan();
});