import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const user= process.env.IONEST_NAMA!;

test('Melakukan filter pencarian data berdasarkan Kolom List menu Login & Logout dengan kata kunci valid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchLog(user);
    await pageRumahBurung.verifySearchLog(user);
});