
class ExchangeRate {
    static baseApiUrl = "https://api.exchangerate-api.com/v4/latest/"
    static async getRate(c1 = 'usd', c2 = 'bdt') {
        const apiUrl = ExchangeRate.baseApiUrl + c1
        const responose = await fetch(apiUrl)
        const data = await responose.json()
        const rate = data.rates[c2.toUpperCase()]
        return rate;

    }
    static async convertAmount(amount = 0, c1 = 'usd', c2 = 'bdt') {
        const apiUrl = ExchangeRate.baseApiUrl + c1
        const responose = await fetch(apiUrl)
        const data = await responose.json()
        const rate = data.rates[c2.toUpperCase()]
        return rate*amount;
    }
}

const rate = await ExchangeRate.getRate('eur')
console.log(rate)

const amount = 500
const usdToBDT = await ExchangeRate.convertAmount(amount)
const gbpToBDT = await ExchangeRate.convertAmount(amount, 'gbp')
const usdToINR = await ExchangeRate.convertAmount(amount, 'usd','inr')
console.log(`USD ${amount} to BDT = ${usdToBDT}`)
console.log(`GBP ${amount} to BDT = ${gbpToBDT}`)
console.log(`USD ${amount} to INR = ${usdToINR}`)