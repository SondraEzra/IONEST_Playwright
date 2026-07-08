# Initial Setup

## 1. Clone the repository

Find a location on your computer where you want to store the project. A directory made for projects is generally a good choice.

Launch a bash console there and clone the project.

`git clone https://github.com/danielandii/mastertester.git`

## 2. cd into the project

You will need to be inside the project directory that was just created, so cd into it.

`cd project_name`

## 3. Install NPM dependencies

NPM manages javascript, and node packages, so make sure to install those dependencies also.

`npm install`

## 4. Copy the .env file

.env files are not generally committed to source control for security reasons. But there is a .env.example which is a template of the .env file that the project requires.

So you should make a copy of the .env.example file and name it .env so that you can setup your local deployment configuration in the next few steps.

`cp .env.example .env`

## 5. Project Structure

Berikut adalah struktur folder dan file utama dalam proyek ini:

```text
ionesttester/
├── data/                       # Berisi data pengujian (contoh: dataRumahBurung.ts)
├── pages/                      # Page Object Model untuk interaksi halaman (contoh: PageRumahBurung.ts)
├── tests/                      # Kumpulan skenario pengujian Playwright
│   ├── cleanup/                # Skrip untuk membersihkan data setelah pengujian
│   ├── negatif/                # Skenario pengujian negatif (Negative test cases)
│   ├── positif/                # Skenario pengujian positif (Positive test cases)
│   ├── auth.setup.ts           # Skrip setup autentikasi
│   └── locator.spec.ts         # Pengujian spesifik untuk locator
├── tests-examples/             # Contoh pengujian bawaan dari Playwright
├── .env                        # File konfigurasi environment (dibuat dari .env.example)
├── package.json                # Dependensi proyek dan skrip npm
├── playwright.config.ts        # Konfigurasi utama Playwright
└── README.md                   # Dokumentasi proyek
```
