import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil= dataRumahBurung.subWil2;
const namaGrupRsb= dataRumahBurung.grupRsb2;
const zonaWaktu= 'WIB';
const jumlahLantai= '2';
const namaRsb= dataRumahBurung.namaRsb+randomNum;
const kodeRbi = dataRumahBurung.rbi;


test('Gagal menambah RSB karena kode RBI sudah digunakan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.daftarRsb(namaSubWil, namaGrupRsb, zonaWaktu, jumlahLantai, namaRsb, kodeRbi);
    await pageRumahBurung.verifyDaftarRsbRbiDigunakan();
});