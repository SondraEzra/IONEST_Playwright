import {test, expect} from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const rsb= dataRumahBurung.rsb5;
const deviceId= dataRumahBurung.deviceId2;

test('Melihat informasi Device pada setiap RSB', async ({page})=>{
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.infoDevice(rsb);
    await pageRumahBurung.verifyInfoDevice(deviceId);
});