import { test, expect } from '@playwright/test';
import { dataRumahBurung } from '../../../data/dataRumahBurung';
import { PageRumahBurung } from '../../../pages/PageRumahBurung';

const randomNum = Math.floor(Math.random() * 10000);
const now = new Date();
const date = `${now.toISOString().split('T')[0]}-${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
const apiName = dataRumahBurung.namaApiKey + randomNum + date;
const clientId = dataRumahBurung.clientId + randomNum;
const clientSecret = dataRumahBurung.clientSecret + randomNum;
const newClientId = dataRumahBurung.newClienid + randomNum;
const newClientSecret = dataRumahBurung.clientSecret + randomNum;

test('Batal Mengubah API Key Arduino', async ({ page }) => {
    const pageRumahBurung = new PageRumahBurung(page);

    await pageRumahBurung.goto();
    await pageRumahBurung.addApiKeyArduino(apiName, clientId, clientSecret);
    await pageRumahBurung.searchApiKey(apiName);
    await pageRumahBurung.editApiKey(apiName, { clientId: newClientId, clientSecret: newClientSecret, cancelEdit: true });
    await pageRumahBurung.verifyCancelEditApiKeyArduino(apiName, { clientId: clientId, clientSecret: clientSecret });
});