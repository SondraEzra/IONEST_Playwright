import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const username = dataRumahBurung.username + randomNum + date;
const password = dataRumahBurung.password;
const nama = dataRumahBurung.nama + 'Admin' + randomNum + date;
const email = dataRumahBurung.email;

test('Batal Menghapus User', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addUser(username, password, nama, email, { superAdmin: true });
    await pageRumahBurung.cancelDeleteUser(nama);
    await pageRumahBurung.verifyDeleteUserFailed(nama);

    // Delete User Supaya Tidak Numpuk
    // await pageRumahBurung.userMenu.click();
    // await page.waitForLoadState('networkidle');
    // await pageRumahBurung.deleteUser(nama);
});