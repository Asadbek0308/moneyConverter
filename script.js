const fetchSource = "https://v6.exchangerate-api.com/v6/12c01cc3defdc698af581d44/latest/USD";
const input = document.querySelector("#input");
const result = document.querySelector("#result");
const form = document.querySelector("#form");
const convertFrom = document.querySelector("#convertFrom");
const convertTo = document.querySelector("#convertTo");

let rates = [];

async function fetchApi() {
    try{
        const res = await fetch(fetchSource);
        const data = await res.json();

        rates = data;
        renderSelectOptions(rates.conversion_rates);
        console.log(rates);
    }
    catch(error){
        console.log("API error: ",error)
    }
    finally{
        console.log("Loaded")
    }
}

fetchApi();

function renderSelectOptions(object){
    const options = Object.keys(object);

    options.forEach(key => {
        const optionFrom = document.createElement("option");
        optionFrom.innerText = key;
        optionFrom.value = key;
        convertFrom.appendChild(optionFrom);
        
        const optionTo = document.createElement("option");
        optionTo.innerText = key;
        optionTo.value = key;
        convertTo.appendChild(optionTo);
    })

    convertFrom.value = "USD";
    convertTo.value = "UZS";
}

function convert(){
    const amount = Number(input.value);
    const from = convertFrom.value;
    const to = convertTo.value;

    const fromRate = rates.conversion_rates[from];
    const toRate = rates.conversion_rates[to];

    const conversionResult = amount * (toRate / fromRate);

    console.log(conversionResult);

    result.textContent = `${Math.floor(conversionResult)} ${to}`;
}

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    convert();
})