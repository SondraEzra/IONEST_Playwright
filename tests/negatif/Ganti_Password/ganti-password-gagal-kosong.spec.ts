import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const user= process.env.IONEST_NAMA!;
const passwordLama= process.env.IONEST_PASSWORD!;
const passwordBaru= process.env.IONEST_PASSWORD!;
const konfirmasiPassword= process.env.IONEST_PASSWORD!;
const fieldKosong= 'Password Lama'; // Pilih field yang ingin dikosongkan ('Password Lama' atau 'Konfirmasi Password')


test('Gagal mengganti password karena tidak mengisi field mandatory (Wajid diisi: Password Lama atau Konfirmasi password)', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.gantiPasswordFailed(user, passwordLama, passwordBaru, konfirmasiPassword, {kosong: fieldKosong});
    await pageRumahBurung.verifyGantiPasswordInvalid({kosong: true});
});