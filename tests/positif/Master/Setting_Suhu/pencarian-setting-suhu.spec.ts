import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const namaRsb = dataRumahBurung.rsb3;

const keyWord = '00:00 - 00:59';

test('Melakukan pencarian berdasarkan kata kunci yang valid', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchSettingSuhu(namaRsb, keyWord);
    await pageRumahBurung.verifySearchRsbSettingSuhu(keyWord);
});