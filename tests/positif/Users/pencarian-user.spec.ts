import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama = dataRumahBurung.userLapangan;

test('Pencarian User Yang Terdaftar', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchUser(nama);
    await pageRumahBurung.verifySearchUser(nama);

});