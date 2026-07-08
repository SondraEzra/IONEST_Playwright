import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const username= 'usernamesalah123';
const password= 'passowrdsalah123';

test('Melakukan login dengan kombinasi username/password yang salah', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.loginFailed(username, password);
    await pageRumahBurung.verifyLoginFailed();
});