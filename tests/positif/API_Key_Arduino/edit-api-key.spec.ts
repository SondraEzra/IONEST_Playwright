import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const apiName = dataRumahBurung.namaApiKey + randomNum;
const clientId = dataRumahBurung.clientId + randomNum;
const clientSecret = dataRumahBurung.clientSecret + randomNum + date;
const newData = apiName + 'EDITED'; // Value baru dari data

test('Mengedit API key (Nama, Client ID, atau Client Secret)', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addApiKeyArduino(apiName, clientId, clientSecret);
    await pageRumahBurung.searchApiKey(apiName);
    await pageRumahBurung.editApiKey(apiName, { apiName /* field yang diedit (apiName, clientId, clientSecret) */: newData });
    await pageRumahBurung.verifyEditApiKeyArduino(apiName, { apiName /* field yang diedit (apiName, clientId, clientSecret) */: newData });
});