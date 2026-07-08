import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const inap= Math.floor(Math.random()*20001)+ 50000;
const tetasan= Math.floor(Math.random()*2001)+ 8000;
const rampasan= Math.floor(Math.random()*2001)+ 8000;

const petikData= {
    rsb: `${dataRumahBurung.subWil2} - ${dataRumahBurung.rsb3}`,
    inap: inap,
    kadarAir: dataRumahBurung.kadarAir,
    kelembapanLuar: dataRumahBurung.kelembapanLuar,
    suhuLuar: dataRumahBurung.suhuLuar,
    tetasan: tetasan,
    rampasan: rampasan
};


test('Menyimpan form input survey dengan mengisi rampasan tanpa Petik', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.inputSurveyFailed(petikData, {rampasan: true});
    await pageRumahBurung.verifyInputSurveyFailed({rampasan: true});
});