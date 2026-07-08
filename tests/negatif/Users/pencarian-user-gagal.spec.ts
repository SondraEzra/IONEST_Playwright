import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const userName= 'salah';

test('Pencarian User Yang Tidak Terdaftar', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchUser(userName);
    await pageRumahBurung.verifySearchUserFailed();
});