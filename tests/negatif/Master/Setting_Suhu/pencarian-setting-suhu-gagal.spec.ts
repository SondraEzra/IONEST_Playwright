import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const namaRsb = dataRumahBurung.rsb3;

const keyWord = 'Keyword invalid'; // Kata Kunci Invalid

test('Melakukan pencarian berdasarkan kata kunci invalid', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchSettingSuhu(namaRsb, keyWord);
    await pageRumahBurung.verifySearchRsbSettingSuhuFailed();
});