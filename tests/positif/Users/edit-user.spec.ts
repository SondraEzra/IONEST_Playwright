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
const dataBaru = 'Ketua Lapangan'; // Value baru dari data

test('Melakukan perubahan data pada user (Username, Password, Nama, Email, atau Role)', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addUser(username, password, nama, email, { superAdmin: true });
    await pageRumahBurung.searchUser(nama);
    await pageRumahBurung.editUser(nama, { role/* field yang diedit (username, password, nama, email, role)*/: dataBaru });
    await pageRumahBurung.verifyEditUser(nama, { role/* field yang diedit (username, password, nama, email, role)*/: dataBaru });

    // Delete User Supaya Tidak Numpuk
    // await pageRumahBurung.userMenu.click();
    // await page.waitForLoadState('networkidle');
    // await pageRumahBurung.deleteUser(nama);
});