import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const nama = dataRumahBurung.userLapangan2;
const email = dataRumahBurung.email;
const newEmail = '||Edited||' + dataRumahBurung.email;

test('Batal Mengedit User', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchUser(nama);
    await pageRumahBurung.editUser(nama, { email: newEmail, cancelEdit: true });
    await pageRumahBurung.verifyEditUserCancel(nama, { email: email });
});