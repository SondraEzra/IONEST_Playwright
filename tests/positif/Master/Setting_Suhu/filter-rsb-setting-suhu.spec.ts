import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung'

const namaRsb = dataRumahBurung.rsb3;

test('Filter RSB setting suhu', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.fiterRsbSettingSuhu(namaRsb);
    await pageRumahBurung.verifyFilterRsbSettingSuhu(namaRsb);
});