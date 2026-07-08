import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaWilayah= dataRumahBurung.wilayah2;
const namaSubwil= dataRumahBurung.subWil3;
const namaRsb= dataRumahBurung.rsb5;

const petikData= {
    rsb: `${namaSubwil} - ${namaRsb}`,
    inap: dataRumahBurung.inap,
    kadarAir: dataRumahBurung.kadarAir,
    kelembapanLuar: dataRumahBurung.kelembapanLuar,
    suhuLuar: dataRumahBurung.suhuLuar,
    populasiSa1: dataRumahBurung.populasiSA,
    populasiSp1: dataRumahBurung.populasiSP,
    petikSa1: dataRumahBurung.petikSA,
    petikSp1: dataRumahBurung.petikSP,
    petikBerat1: dataRumahBurung.petikBerat,
    suhu1: dataRumahBurung.suhu1,
    kelembapan1: dataRumahBurung.kelembapan1,
    populasiSa2: dataRumahBurung.populasiSA,
    populasiSp2: dataRumahBurung.populasiSP,
    petikSa2: dataRumahBurung.petikSA,
    petikSp2: dataRumahBurung.petikSP,
    petikBerat2: dataRumahBurung.petikBerat,
    suhu2: dataRumahBurung.suhu2,
    kelembapan2: dataRumahBurung.kelembapan2,
    tetasan: dataRumahBurung.tetasan,
    keterangan: 'test'+randomNum
};


test('Monitoring RSB', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.filterWilayahDashboard(namaWilayah, namaRsb);

    await pageRumahBurung.verifyMonitoringSuhuKelembapan('Luar', petikData.suhuLuar, petikData.kelembapanLuar);
    await pageRumahBurung.verifyMonitoringSuhuKelembapan('Lantai 1', petikData.suhu1, petikData.kelembapan1);
    await pageRumahBurung.verifyMonitoringSuhuKelembapan('Lantai 2', petikData.suhu2, petikData.kelembapan2);
});