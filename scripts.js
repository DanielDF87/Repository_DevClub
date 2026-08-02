const coinElement = document.getElementById('coin');
const faceFront = document.getElementById('faceFront');
const faceBack = document.getElementById('faceBack');

// Datos de las monedas
const monedas = [
    { color: '#4CAF50', texto: 'USD', symbol: '$', bg: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)' }, // Dólar
    { color: '#009c3b', texto: 'BRL', symbol: 'R$', bg: 'linear-gradient(135deg, #009c3b 0%, #006400 100%)' }, // Real
    { color: '#C8102E', texto: 'GBP', symbol: '£', bg: 'linear-gradient(135deg, #C8102E 0%, #8B0000 100%)' }, // Libra
    { color: '#003399', texto: 'EUR', symbol: '€', bg: 'linear-gradient(135deg, #003399 0%, #001a4d 100%)' }, // Euro
    { color: '#F7931A', texto: 'BTC', symbol: '₿', bg: 'linear-gradient(135deg, #F7931A 0%, #FF8C00 100%)' }  // Bitcoin
];

let currentCoinIndex = 0;
let isGenerating = false;

// Función para actualizar la apariencia de la moneda
function actualizarMonedas() {
    const moneda = monedas[currentCoinIndex];
    faceFront.style.background = moneda.bg;
    faceFront.style.color = 'white';
    faceFront.innerHTML = moneda.symbol;

    // La cara trasera tiene el diseño de la siguiente moneda para el efecto de giro
    const siguienteIndex = (currentCoinIndex + 1) % monedas.length;
    const siguienteMoneda = monedas[siguienteIndex];
    faceBack.style.background = siguienteMoneda.bg;
    faceBack.style.color = 'white';
    faceBack.innerHTML = siguienteMoneda.symbol;

    // Rotar la cara trasera 180 grados para que se vea correcta al girar
    faceBack.style.transform = 'rotateY(180deg)';
    faceFront.style.transform = 'rotateY(0deg)';
}

// Inicializar
actualizarMonedas();

// Animación en tiempo real (ya está hecha con CSS en @keyframes)
// Solo necesitamos actualizar el índice cada cierto tiempo para cambiar la moneda

// Cambiar moneda cada 90 grados (aprox 1 segundo en una animación de 4s)
setInterval(() => {
    if (!isGenerating) {
        currentCoinIndex = (currentCoinIndex + 1) % monedas.length;
        actualizarMonedas();
    }
}, 250); // Cambia cada 1/4 de segundo

////////////////////////////////////////////////////////////////////
const convertButton = document.querySelector(".convert_button")
const currencySelectedValuePara = document.querySelector(".currency-Selected-para")
const currencySelectedValueDe = document.querySelector(".currency-Selected-de")

//calcula el valor de la moneda seleccionada en el select "De" para el select "Para"
function convertir_Valores() {

    const inputCurrency = document.querySelector(".input_currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    //valor del R$ Real en otras monedas...
    let real_dolar = 5.2
    let real_euro = 6.2
    let real_libra = 0.14
    let real_bitcoin = 313782.00
    //valor del Dólar en otras monedas...
    let dolar_real = 0.19
    let dolar_euro = 0.94
    let dolar_libra = 0.75
    let dolar_bitcoin = 0.000032
    //valor del Euro en otras monedas...
    let euro_real = 0.16
    let euro_dolar = 1.06
    let euro_libra = 0.80
    let euro_bitcoin = 0.000034
    //valor de la Libra Esterlina en otras monedas...
    let libra_real = 7.14
    let libra_dolar = 1.33
    let libra_euro = 1.25
    let libra_bitcoin = 0.000042
    //valor del Bitcoin en otras monedas...
    let bitcoin_real = 313782.00
    let bitcoin_dolar = 31378.00
    let bitcoin_euro = 29411.00
    let bitcoin_libra = 23529.00
    // const convertedValue = inputCurrency / valor_dolar_today

    // currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    //    style: "currency",
    //    currency: "BRL"
    // }).format(inputCurrency)
    switch (currencySelectedValueDe.value) {
        case "real":
            currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputCurrency)
            switch (currencySelectedValuePara.value) {
                case "real":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    }).format(inputCurrency)
                    break;
                case "dolar":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 4
                    }).format(inputCurrency / real_dolar)
                    break;
                case "euro":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                        style: "currency",
                        currency: "EUR",
                        minimumFractionDigits: 4
                    }).format(inputCurrency / real_euro)
                    break;
                case "libra":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
                        style: "currency",
                        currency: "GBP",
                        minimumFractionDigits: 4
                    }).format(inputCurrency * real_libra)
                    break;
                default:
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        currencyDisplay: 'symbol',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    }).format(inputCurrency / real_bitcoin).replace("$", "₿")
                    break;
            }

            break;
        case "dolar":
            currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 4
            }).format(inputCurrency)

            switch (currencySelectedValuePara.value) {
                case "real":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    }).format(inputCurrency / dolar_real)
                    break;
                case "dolar":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 4
                    }).format(inputCurrency)
                    break;
                case "euro":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                        style: "currency",
                        currency: "EUR",
                        minimumFractionDigits: 4
                    }).format(inputCurrency / dolar_euro)
                    break;
                case "libra":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
                        style: "currency",
                        currency: "GBP",
                        minimumFractionDigits: 4
                    }).format(inputCurrency * dolar_libra)
                    break;
                default:
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        currencyDisplay: 'symbol',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    }).format(inputCurrency * dolar_bitcoin).replace("$", "₿")
                    break;
            }
            break;
        case "euro":
            currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR",
                minimumFractionDigits: 4
            }).format(inputCurrency)

            switch (currencySelectedValuePara.value) {
                case "real":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    }).format(inputCurrency / euro_real)
                    break;
                case "dolar":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 4
                    }).format(inputCurrency / euro_dolar)
                    break;
                case "euro":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                        style: "currency",
                        currency: "EUR",
                        minimumFractionDigits: 4
                    }).format(inputCurrency)
                    break;
                case "libra":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
                        style: "currency",
                        currency: "GBP",
                        minimumFractionDigits: 4
                    }).format(inputCurrency / euro_libra)
                    break;
                default:
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        currencyDisplay: 'symbol',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    }).format(inputCurrency / euro_bitcoin).replace("$", "₿")
                    break;
            }
            break;
        case "libra":
            currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP",
                minimumFractionDigits: 4
            }).format(inputCurrency)
            switch (currencySelectedValuePara.value) {
                case "real":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    }).format(inputCurrency / libra_real)
                    break;
                case "dolar":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 4
                    }).format(inputCurrency * libra_dolar)
                    break;
                case "euro":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                        style: "currency",
                        currency: "EUR",
                        minimumFractionDigits: 4
                    }).format(inputCurrency * libra_euro)
                    break;
                case "libra":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
                        style: "currency",
                        currency: "GBP",
                        minimumFractionDigits: 4
                    }).format(inputCurrency)
                    break;
                default:
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        currencyDisplay: 'symbol',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    }).format(inputCurrency / libra_bitcoin).replace("$", "₿")
                    break;
            }
            break;
        default:
            currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                currencyDisplay: 'symbol',
                minimumFractionDigits: 2,
                maximumFractionDigits: 8
            }).format(inputCurrency).replace("$", "₿")
            switch (currencySelectedValuePara.value) {
                case "real":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                        minimumFractionDigits: 8
                    }).format(inputCurrency * bitcoin_real)
                    break;
                case "dolar":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 8
                    }).format(inputCurrency * bitcoin_dolar)
                    break;
                case "euro":
                    //cambio de imagen
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                        style: "currency",
                        currency: "EUR",
                        minimumFractionDigits: 8
                    }).format(inputCurrency * bitcoin_euro)
                    break;
                case "libra":
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
                        style: "currency",
                        currency: "GBP",
                        minimumFractionDigits: 8
                    }).format(inputCurrency * bitcoin_libra)
                    break;
                default:
                    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        currencyDisplay: 'symbol',
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    }).format(inputCurrency).replace("$", "₿")
                    break;
            }
            break;
    }


}
//cambia la imagen y el nombre de la moneda seleccionada en el select
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyNameDe = document.getElementById("currency-name-de")
    const currencyImg = document.querySelector(".currency-img")
    const currencyImgDe = document.querySelector(".currency-img-de")

    if (currencySelectedValueDe.value == "real") {
        currencyNameDe.innerHTML = "Real Brasileiro"
        currencyImgDe.src = "./assets/real.png"
    }
    if (currencySelectedValueDe.value == "dolar") {
        currencyNameDe.innerHTML = "Dólar Americano"
        currencyImgDe.src = "./assets/USD.png"
    }
    if (currencySelectedValueDe.value == "euro") {
        currencyNameDe.innerHTML = "Euro"
        currencyImgDe.src = "./assets/Euro.png"
    }
    if (currencySelectedValueDe.value == "libra") {
        currencyNameDe.innerHTML = "Libra"
        currencyImgDe.src = "./assets/libra.png"
    }
    if (currencySelectedValueDe.value == "bitcoin") {
        currencyNameDe.innerHTML = "Bitcoin"
        currencyImgDe.src = "./assets/bitcoin.png"
    }
    //de encima y para debajo
    if (currencySelectedValuePara.value == "real") {
        currencyName.innerHTML = "Real Brasileiro"
        currencyImg.src = "./assets/real.png"
    }
    if (currencySelectedValuePara.value == "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./assets/USD.png"
    }
    if (currencySelectedValuePara.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/Euro.png"
    }
    if (currencySelectedValuePara.value == "libra") {
        currencyName.innerHTML = "Libra"
        currencyImg.src = "./assets/libra.png"
    }
    if (currencySelectedValuePara.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"
    }
    convertir_Valores()
}
currencySelectedValuePara.addEventListener("change", changeCurrency)
currencySelectedValueDe.addEventListener("change", changeCurrency)

convertButton.addEventListener("click", convertir_Valores)