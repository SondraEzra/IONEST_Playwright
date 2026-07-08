import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil = dataRumahBurung.subWil2;
const namaRsb = dataRumahBurung.rsb3;
const biji = '50';
const filterKeyword = `${namaSubWil} || ${namaRsb}`;

const petikData = {
    rsb: `${namaSubWil} - ${namaRsb}`,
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
    keterangan: 'test' + randomNum
};


test('Melakukan filter berdasarkan RSB yang dipilih', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.inputDataSampling(biji, namaRsb);
    await pageRumahBurung.filterRsbDataSampling(filterKeyword);
    await pageRumahBurung.verifyFilterRsbDataSampling(filterKeyword, process.env.IONEST_NAMA!);
});