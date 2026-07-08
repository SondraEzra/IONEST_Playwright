import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';


const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

const data = {
    nama: `TEST PLAYWRIGHT GRADE V2 ${randomNum} ${date}`,
    grup: dataRumahBurung.grupMasterGrade,
    bentuk: 'BULAT',
    warna: 'HIJAU',
    bulu: 'BAGUS',
    hargaBeli: '10000',
    hargaJual: '12000'
};

test('Batal melakukan tambah grade Master Grade Ver 2.0 dengan menekan tombol reset', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.tambahGradeMasterV2Reset(data);
    await pageRumahBurung.verifyTambahGradeMasterV2Reset();

});