import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const user= process.env.IONEST_NAMA!;
const passwordLama= process.env.IONEST_PASSWORD!;
const passwordBaru= process.env.IONEST_PASSWORD!;
const konfirmasiPassword= 'konfirmasi password invalid123';

test('Ganti password gagal karena mengisi field "Konfirmasi Password" dengan value yang tidak sama dengan field "Password Baru"', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.gantiPasswordFailed(user, passwordLama, passwordBaru, konfirmasiPassword, {});
    await pageRumahBurung.verifyGantiPasswordInvalid({konfirmasiPasswordInvalid: true});
});