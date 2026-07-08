import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const grup= dataRumahBurung.grupMasterGrade;

test('Melakukan filter grup pada pencarian data grade Master Grade', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterGrupMasterGrade(grup);
    await pageRumahBurung.verifyFilterGrupMasterGrade(grup);
    
});