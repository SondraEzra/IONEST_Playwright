import { test, Expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const alasan = dataRumahBurung.alasan2;

test('Melakukan pencarian alasan izin masuk berdasarkan kata kunci yang valid', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchAlasanIzin(alasan);
    await pageRumahBurung.verifySearchAlasanIzin(alasan);
});