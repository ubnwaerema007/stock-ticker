import {getStockData} from '../fakeStockAPI.js';

setInterval(() => {
  const stockData = getStockData();
  renderStockTicker(stockData); 
}, 1500);

let prevPrice = null;

function renderStockTicker(stockData) {
  const stockDisplayName = document.getElementById('name');
  const stockDisplaySymbol = document.getElementById('symbol');
  const stockDisplayPrice = document.getElementById('price');
  const stockDisplayTime = document.getElementById('time');
  
  const {name, sym, price, time} = stockData;

   stockDisplayPrice.style.color = price > prevPrice
    ? '#046204' : price < prevPrice ? '#cf0606' : '#686565';

  stockDisplayName.textContent = name;
  stockDisplaySymbol.textContent = sym;
  stockDisplayPrice.textContent = price;
  stockDisplayTime.textContent = time;

  prevPrice = price;
}

