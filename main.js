class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const numbers = this.getAttribute('numbers').split(',');
        const container = document.createElement('div');
        container.setAttribute('class', 'lotto-numbers');

        numbers.forEach(number => {
            const numEl = document.createElement('div');
            numEl.setAttribute('class', 'number');
            numEl.textContent = number;
            container.appendChild(numEl);
        });

        const style = document.createElement('style');
        style.textContent = `
            .lotto-numbers {
                display: flex;
                gap: 0.5rem;
            }
            .number {
                width: 3rem;
                height: 3rem;
                background-color: var(--number-color, #f5f5f5);
                color: var(--background-color, #121212);
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.5rem;
                font-weight: bold;
            }
        `;

        this.shadowRoot.append(style, container);
    }
}

customElements.define('lotto-numbers', LottoNumbers);

const generateButton = document.getElementById('generate');
const currentNumbersContainer = document.getElementById('current-numbers');
const historyContainer = document.getElementById('history');
const themeToggle = document.getElementById('theme-toggle');

// Market cards. `symbol` shows a TradingView mini chart.
// `krxCode` shows a link card instead: TradingView does not allow KRX symbols in embedded widgets.
const MARKET_ITEMS = [
    { title: 'WTI 유가', symbol: 'TVC:USOIL' },
    { title: '은', symbol: 'TVC:SILVER' },
    { title: '삼성전자', krxCode: '005930' },
    { title: 'SK하이닉스', krxCode: '000660' },
    { title: '삼성에스디에스', krxCode: '018260' },
    { title: 'AMD', symbol: 'NASDAQ:AMD' },
    { title: '테슬라', symbol: 'NASDAQ:TSLA' },
    { title: '스페이스X', symbol: 'NASDAQ:SPCX' }
];

function createChart(symbol, theme) {
    const container = document.createElement('div');
    container.className = 'tradingview-widget-container';
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.async = true;
    script.textContent = JSON.stringify({
        symbol,
        width: '100%',
        height: '100%',
        locale: 'kr',
        dateRange: '1D',
        colorTheme: theme,
        isTransparent: true,
        autosize: true,
        largeChartUrl: ''
    });
    container.appendChild(script);
    return container;
}

function createStockLink(item) {
    const link = document.createElement('a');
    link.className = 'stock-link';
    link.href = `https://finance.naver.com/item/main.naver?code=${item.krxCode}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `${item.title} 시세, 네이버 증권 새 창`);
    const code = document.createElement('span');
    code.className = 'stock-code';
    code.textContent = item.krxCode;
    const action = document.createElement('span');
    action.className = 'stock-action';
    action.textContent = '네이버에서 시세 보기';
    link.append(code, action);
    return link;
}

function renderMarketWidgets(isLight) {
    const theme = isLight ? 'light' : 'dark';
    const cards = MARKET_ITEMS.map(item => {
        const card = document.createElement('div');
        card.className = 'market-card';
        const title = document.createElement('div');
        title.className = 'market-title';
        title.textContent = item.title;
        card.append(title, item.symbol ? createChart(item.symbol, theme) : createStockLink(item));
        return card;
    });
    document.getElementById('market-ticker').replaceChildren(...cards);
}

// Theme Toggle Logic
function setTheme(isLight) {
    if (isLight) {
        document.body.classList.add('light-mode');
        themeToggle.textContent = 'Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.remove('light-mode');
        themeToggle.textContent = 'Light Mode';
        localStorage.setItem('theme', 'dark');
    }
    renderMarketWidgets(isLight);
}

// Initialize theme and widgets
const savedTheme = localStorage.getItem('theme');
const initialIsLight = savedTheme === 'light';
setTheme(initialIsLight);

themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-mode');
    setTheme(!isLight);
});

function generateLottoNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

generateButton.addEventListener('click', () => {
    const currentNumbers = currentNumbersContainer.querySelector('lotto-numbers');
    if (currentNumbers) {
        const oldNumbers = document.createElement('lotto-numbers');
        oldNumbers.setAttribute('numbers', currentNumbers.getAttribute('numbers'));
        
        // Limit history to 5 items
        if (historyContainer.children.length >= 5) {
            historyContainer.removeChild(historyContainer.lastElementChild);
        }
        
        historyContainer.prepend(oldNumbers);
    }

    const newNumbers = generateLottoNumbers();
    currentNumbersContainer.innerHTML = '';
    const newNumbersEl = document.createElement('lotto-numbers');
    newNumbersEl.setAttribute('numbers', newNumbers.join(','));
    currentNumbersContainer.appendChild(newNumbersEl);
});