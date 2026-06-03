const API_URL =
    "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json";

let currencies = [];

// елементи сторінки

const currencyList =
    document.getElementById("currency-list");

const currentDate =
    document.getElementById("current-date");

// конвертер 1

const amountForeign =
    document.getElementById("amount-foreign");

const currencyInput1 =
    document.getElementById("currency-input1");

const amountUAH =
    document.getElementById("amount-uah");

// конвертер 2

const amountUAH2 =
    document.getElementById("amount-uah2");

const currencyInput2 =
    document.getElementById("currency-input2");

const amountForeign2 =
    document.getElementById("amount-foreign2");

// дата

currentDate.textContent =
    new Date().toLocaleDateString("uk-UA");

// завантаження даних

fetch(API_URL)
    .then(response => response.json())
    .then(data => {

        currencies = data;

        renderCurrencies();
        fillDatalists();

    })
    .catch(error => {
        console.error(error);
    });

// список валют

function renderCurrencies() {

    currencyList.innerHTML = "";

    currencies.forEach(currency => {

        const li =
            document.createElement("li");

        li.textContent =
            `${currency.cc} - ${currency.txt}: ${currency.rate}`;

        currencyList.appendChild(li);
    });
}

// datalist

function fillDatalists() {

    const list1 =
        document.getElementById("currency-list1");

    const list2 =
        document.getElementById("currency-list2");

    currencies.forEach(currency => {

        const option1 =
            document.createElement("option");

        option1.value = currency.cc;

        list1.appendChild(option1);

        const option2 =
            document.createElement("option");

        option2.value = currency.cc;

        list2.appendChild(option2);
    });
}

// знайти курс

function getRate(code) {

    const currency =
        currencies.find(item => item.cc === code);

    return currency ? currency.rate : null;
}

// валюта -> грн

function convertToUAH() {

    const amount =
        Number(amountForeign.value);

    const rate =
        getRate(currencyInput1.value);

    if (!amount || !rate) {

        amountUAH.value = "";
        return;
    }

    amountUAH.value =
        (amount * rate).toFixed(2);
}

// грн -> валюта

function convertFromUAH() {

    const amount =
        Number(amountUAH2.value);

    const rate =
        getRate(currencyInput2.value);

    if (!amount || !rate) {

        amountForeign2.value = "";
        return;
    }

    amountForeign2.value =
        (amount / rate).toFixed(2);
}

// події

amountForeign.addEventListener(
    "input",
    convertToUAH
);

currencyInput1.addEventListener(
    "input",
    convertToUAH
);

amountUAH2.addEventListener(
    "input",
    convertFromUAH
);

currencyInput2.addEventListener(
    "input",
    convertFromUAH
);