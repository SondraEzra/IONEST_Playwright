import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama = dataRumahBurung.userHq;

test('Filter User Setting RSB Per Owner', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.filterUserSetRsbOwner(nama);
    await pageRumahBurung.verifyFilterUserSetRsbOwner(nama);

});