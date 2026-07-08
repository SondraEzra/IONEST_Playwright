import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const randomNum2= Math.floor(Math.random()* 100)+ 1;
const randomNum3= Math.floor(Math.random()* 900)+ 100;
const nama= dataRumahBurung.userLapangan;
const subWil= dataRumahBurung.subWil;
const namaBiaya= 'Test Biaya' + randomNum;
const keterangan= `beli pertalite ${randomNum2} liter`;
const jumlah= `${randomNum2}${randomNum3}`;

test('Gagal menambahkan biaya pada user karena tidak mengisi field mandatory (wajib diisi: Sub Wilayah atau User)', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addDataBiayaFailed(subWil, nama, namaBiaya, keterangan, jumlah, {subWil/* Pilih field yang ingin dikosongkan (subWil atau user) */: true});
    await pageRumahBurung.verifyAddDataBiayaFailed({subWil/* Pilih field yang ingin dikosongkan (subWil atau user) */: true});

});