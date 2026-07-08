import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const username= dataRumahBurung.username+randomNum;
const password= dataRumahBurung.password;
const nama= dataRumahBurung.nama+'Admin'+randomNum;
const email= dataRumahBurung.email;
const role= 'Super Admin'; // Pilih role (Super Admin, Admin HQ, Ketua Lapangan, Auditor, atau Engineer)

const fieldKosong= 'Username'; // Pilih field yang ingin dikosongkan (Username, Password, Nama, atau Email)

test('Gagal menambah user baru karena field mandatory (wajib diisi) dibiarkan kosong (Username, Password, Nama, atau Email)', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addUserFailed(username, password, nama, email, role, fieldKosong);
    await pageRumahBurung.verifyAddUserFailed({});

});