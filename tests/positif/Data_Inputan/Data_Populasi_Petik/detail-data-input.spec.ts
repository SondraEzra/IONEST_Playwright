import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaSubWil= dataRumahBurung.subWil2;
const namaRsb= dataRumahBurung.rsb3;

const petikData= {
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
    keterangan: 'test'+randomNum
};

const detailData= {
    suhu: petikData.suhuLuar,
    kelembapan: petikData.kelembapanLuar,

    popSa1: `${petikData.populasiSa1}`,
    popSp1: `${petikData.populasiSp1}`,
    popTotalKpg1: `${petikData.populasiSa1 + petikData.populasiSp1}`,
    petSa1: `${petikData.petikSa1}`,
    petSp1: `${petikData.petikSp1}`,
    petTotalKpg1: `${petikData.petikSa1 + petikData.petikSp1}`,
    petGram1: `${petikData.petikBerat1}`,
    petBeratKpg1: `${(petikData.petikBerat1 / petikData.petikSa1).toFixed(2)}`,
    sisaSa1: `${petikData.populasiSa1 - petikData.petikSa1}`,
    sisaSp1: `${petikData.populasiSp1 - petikData.petikSp1}`,
    sisaTotal1: `${(petikData.populasiSa1 + petikData.populasiSp1) - (petikData.petikSa1 + petikData.petikSp1)}`,
    suhu1: petikData.suhu1,
    kelembapan1: petikData.kelembapan1,

    popSa2: `${petikData.populasiSa2}`,
    popSp2: `${petikData.populasiSp2}`,
    popTotalKpg2: `${petikData.populasiSa2 + petikData.populasiSp2}`,
    petSa2: `${petikData.petikSa2}`,
    petSp2: `${petikData.petikSp2}`,
    petTotalKpg2: `${petikData.petikSa2 + petikData.petikSp2}`,
    petGram2: `${petikData.petikBerat2}`,
    petBeratKpg2: `${(petikData.petikBerat2 / petikData.petikSa2).toFixed(2)}`,
    sisaSa2: `${petikData.populasiSa2 - petikData.petikSa2}`,
    sisaSp2: `${petikData.populasiSp2 - petikData.petikSp2}`,
    sisaTotal2: `${(petikData.populasiSa2 + petikData.populasiSp2) - (petikData.petikSa2 + petikData.petikSp2)}`,
    suhu2: petikData.suhu2,
    kelembapan2: petikData.kelembapan2
};



test('Melihat halaman pop-up berisi data inputan Populasi & Petikan', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    test.setTimeout(60000);
    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.searchDataPopulasiPetik(namaRsb);
    await pageRumahBurung.detailDataInput(namaRsb);
    await pageRumahBurung.verifyDetailDataInput(detailData);

});
