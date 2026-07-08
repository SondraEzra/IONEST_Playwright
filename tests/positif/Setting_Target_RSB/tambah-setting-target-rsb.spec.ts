import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const wilayah= dataRumahBurung.wilayah;
const subwil= dataRumahBurung.subWil;
const rsb= dataRumahBurung.rsb2;
const targetPetikPop= `${Math.floor(Math.random()*5)+1}`;
const realPop= `${Math.floor(Math.random()*5001)+5000}`;


test('Melakukan tambah setting target RSB', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addSettingTargetRsb(wilayah, subwil, rsb, targetPetikPop, realPop);
    await pageRumahBurung.verifyAddSettingTargetRsb();
});