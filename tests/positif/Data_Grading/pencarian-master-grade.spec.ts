import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const keyword= dataRumahBurung.masterGrade;

test('Melakukan pencarian data grade Master Grade dengan kata kunci yang valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchMasterGrade(keyword);
    await pageRumahBurung.verifySearchMasterGrade(keyword);
    
});