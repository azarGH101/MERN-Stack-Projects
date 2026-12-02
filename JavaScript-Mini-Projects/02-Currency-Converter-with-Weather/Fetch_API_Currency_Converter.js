// REAL TIME CURRENCY CONVERTER

const currencyNames = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json';
const currencyExchange = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/';

const currency1 = document.getElementById("currencies1");
const currency2 = document.getElementById("currencies2");
const currencyOption = document.querySelector('.currenciesListOpt');
const convertBtn = document.getElementById("convert001");
const input = document.getElementById("input");
const output = document.getElementById("output");

function addCurrencyOption(element) {
    fetch(currencyNames)
    .then(res => {
        if (res.ok) console.log('SUCCESSFULLY FETCH DATA');
        else console.log('FAILED TO FETCH API');
        return res.json();
    })
    .then(msg => {
        const currencyArray = Object.entries(msg);
        currencyArray.forEach(currency => {
            const option = document.createElement('option');
            option.value = `${currency[0]} - ${currency[1]}`;
            option.textContent = `${currency[0]} - ${currency[1]}`;
            element.appendChild(option);
        });
    })
    .catch(err => console.log(err));
}

addCurrencyOption(currency1);
addCurrencyOption(currency2);

function currencyConverter(url, ccode1, ccode2, cval) {
    fetch(url)
    .then(res => {
        if (res.ok) console.log('SUCCESS');
        else console.log('FAILURE');
        return res.json();
    })
    .then(msg => msg[ccode1])
    .then(result => {
        const finalVal = cval * result[ccode2];
        output.value = finalVal;
        output.textContent = finalVal;
    })
    .catch(error => console.log(error));
}

input.addEventListener("input", () => {
    const baseCurrency = currency1.value.split(' ')[0];
    const convertCurrency = currency2.value.split(' ')[0];
    const apiUrl = currencyExchange + baseCurrency + '.json';
    const countVal = input.value;
    currencyConverter(apiUrl, baseCurrency, convertCurrency, countVal);
});