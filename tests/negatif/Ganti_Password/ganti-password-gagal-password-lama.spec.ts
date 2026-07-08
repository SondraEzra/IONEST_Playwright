import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const user= process.env.IONEST_NAMA!;
const passwordLama= 'password invalid123';
const passwordBaru= process.env.IONEST_PASSWORD!;
const konfirmasiPassword= process.env.IONEST_PASSWORD!;

test('Ganti password gagal karena mengisi field "Password Lama" dengan value invalid', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.gantiPasswordFailed(user, passwordLama, passwordBaru, konfirmasiPassword, {});
    await pageRumahBurung.verifyGantiPasswordInvalid({passwordlamaInvalid: true});
});