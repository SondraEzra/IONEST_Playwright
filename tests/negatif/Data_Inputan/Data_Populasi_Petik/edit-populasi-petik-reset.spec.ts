import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const namaRsb= dataRumahBurung.rsb3;
const inap= Math.floor(Math.random()*20001)+ 50000;
const populasiSA= Math.floor(Math.random()*6001)+ 19000;
const populasiSP= Math.floor(Math.random()*2001)+ 4000;
const petikSA= Math.floor(Math.random()*3001)+ 7000;
const petikSP= Math.floor(Math.random()*1101)+ 900;
const petikBerat= Math.floor(Math.random()*7001)+ 28000;
const tetasan= Math.floor(Math.random()*2001)+ 8000;

const petikData= {
    rsb: `${dataRumahBurung.subWil2} - ${dataRumahBurung.rsb3}`,
    inap: inap,
    kadarAir: dataRumahBurung.kadarAir,
    kelembapanLuar: dataRumahBurung.kelembapanLuar,
    suhuLuar: dataRumahBurung.suhuLuar,
    populasiSa1: populasiSA,
    populasiSp1: populasiSP,
    petikSa1: petikSA,
    petikSp1: petikSP,
    petikBerat1: petikBerat,
    suhu1: dataRumahBurung.suhu1,
    kelembapan1: dataRumahBurung.kelembapan1,
    populasiSa2: populasiSA,
    populasiSp2: populasiSP,
    petikSa2: petikSA,
    petikSp2: petikSP,
    petikBerat2: petikBerat,
    suhu2: dataRumahBurung.suhu2,
    kelembapan2: dataRumahBurung.kelembapan2,
    tetasan: tetasan,
    keterangan: 'test'+randomNum
};

const newPetikData= {
    namaRsb: namaRsb,
    rsb: `${dataRumahBurung.subWil2} - ${dataRumahBurung.rsb3}`,
    inap: Math.floor(Math.random()*20001)+ 50000,
    kadarAir: `${Math.floor(Math.random()*100)}`,
    kelembapanLuar: `${Math.floor(Math.random()*30)+ 70}`,
    suhuLuar: `${Math.floor(Math.random()*4)+ 27}`,
    populasiSa1: Math.floor(Math.random()*6001)+ 19000,
    populasiSp1: Math.floor(Math.random()*2001)+ 4000,
    petikSa1: Math.floor(Math.random()*3001)+ 7000,
    petikSp1: Math.floor(Math.random()*1101)+ 900,
    petikBerat1: Math.floor(Math.random()*7001)+ 28000,
    suhu1: `${Math.floor(Math.random()*4)+ 27}`,
    kelembapan1: `${Math.floor(Math.random()*30)+ 70}`,
    populasiSa2: Math.floor(Math.random()*6001)+ 19000,
    populasiSp2: Math.floor(Math.random()*2001)+ 4000,
    petikSa2: Math.floor(Math.random()*3001)+ 7000,
    petikSp2: Math.floor(Math.random()*1101)+ 900,
    petikBerat2: Math.floor(Math.random()*7001)+ 28000,
    suhu2: `${Math.floor(Math.random()*4)+ 27}`,
    kelembapan2: `${Math.floor(Math.random()*30)+ 70}`,
    tetasan: Math.floor(Math.random()*2001)+ 8000,
    keterangan: `test ${Math.floor(Math.random() * 10000)}`
};


test('Mereset semua field pada form dengan menekan tombol reset', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.inputPopulasiPetik(petikData);
    await pageRumahBurung.editInputPopulasiPetikReset(newPetikData);
    await pageRumahBurung.verifyEditInputPopulasiPetikReset(petikData);
});