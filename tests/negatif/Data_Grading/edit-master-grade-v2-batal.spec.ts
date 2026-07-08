import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const data= {
    nama: dataRumahBurung.masterGrade,
    grup: dataRumahBurung.grupMasterGrade,
    bentuk: 'BULAT',
    warna: 'HIJAU',
    bulu: 'BAGUS',
    hargaBeli: `${Math.floor(Math.random()*2000)+8000}`,
    hargaJual: `${Math.floor(Math.random()*5000)+10000}`
};

test('Batal melakukan edit grade Master Grade Ver 2.0', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.searchMasterGradeV2(data.nama);
    await pageRumahBurung.editMasterGradeV2Cancel(data);
    await pageRumahBurung.verifyEditMasterGradeV2Cancel();
    
});