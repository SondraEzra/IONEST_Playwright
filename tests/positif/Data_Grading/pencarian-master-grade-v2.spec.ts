import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const namaGrade= dataRumahBurung.masterGrade;

test('Melakukan filter pencarian data grade Master Grade Ver 2.0 dengan kata kunci yang valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchMasterGradeV2(namaGrade);
    await pageRumahBurung.verifySearchMasterGradeV2(namaGrade);
    
});