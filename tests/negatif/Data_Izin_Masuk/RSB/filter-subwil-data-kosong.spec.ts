import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const wilayah= dataRumahBurung.wilayah2;
const subwil= dataRumahBurung.subWil3;
const rsb= dataRumahBurung.rsb5;

const subwilRsb= `${subwil} - ${rsb}`;
const wilayahSubwil= `${wilayah} - ${subwil}`;
const wilayahSubwil2= `${wilayah} - ${subwil}`;

test('Melakukan filter berdasarkan Sub Wilayah yang tidak memiliki Data Izin Masuk RSB', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);
    
    await pageRumahBurung.goto();
    await pageRumahBurung.filterSubwilIzinMasuk(wilayahSubwil, {dataKosong: wilayahSubwil2});
    await pageRumahBurung.verifyFilterWilayahIzinMasuk(subwilRsb, {dataKosong: true});
});