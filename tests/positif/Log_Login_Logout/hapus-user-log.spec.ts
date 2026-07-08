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

const user = process.env.IONEST_NAMA!;

test('Melakukan aktivitas Hapus User yang akan tertampil sebagai log Hapus User', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addUser(username, password, nama, email, { superAdmin: true });
    await pageRumahBurung.deleteUser(nama);
    await pageRumahBurung.accessLogMenu();
    await pageRumahBurung.verifyLogDeleteUser(user, nama);
});