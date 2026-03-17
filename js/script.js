console.log('Скрипт загружен!');

const checkButton = document.getElementById('evennessCheckButton');
const numberInput = document.getElementById('numberInput');
const resultContainer = document.getElementById('result');

function isValidNumber(value) {
    return value !== '' && value !== null && !isNaN(value) && isFinite(value);
}

function isEven(number) {
    return number % 2 === 0;
}

function displayResult(message, isError = false) {
    console.log(message);
    
    if (resultContainer) {
        resultContainer.textContent = message;
        resultContainer.className = isError ? 'error-message' : 'success-message';
    }
}

function checkEvenness() {
    console.log('Проверка четности...');
    
    const rawValue = numberInput.value.trim();
    
    if (!isValidNumber(rawValue)) {
        displayResult('Пожалуйста, введите корректное число', true);
        return;
    }
    
    const number = Number(rawValue);
    const evenCheck = isEven(number);
    
    if (evenCheck) {
        displayResult(`Число ${number} является четным!`);
    } else {
        displayResult(`Число ${number} НЕ является четным!`);
    }
}

checkButton.addEventListener('click', checkEvenness);

numberInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        checkEvenness();
    }
});

class ListGenerator {
    constructor(containerId) {
        if (!containerId) {
            throw new Error('Container ID обязателен.');
        }
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.warn(`Container #${containerId} не найден!`);
        }
    }
    
    generateNumbers(start, end) {
        this.numbers = [];
        
        for (let i = start; i <= end; i++) {
            this.numbers.push(i);
        }
        
        console.log('Сгенерирован массив:', this.numbers);
        return this.numbers;
    }
    
    createList() {
        if (!this.container) {
            console.error('Контейнер не найден');
            return;
        }
        
        const ul = document.createElement('ul');
        ul.className = 'number-list__items';
        
        this.numbers.forEach(number => {
            const li = document.createElement('li');
            li.textContent = number;
            li.className = 'number-list__item';
            
            li.dataset.number = number;
            
            ul.appendChild(li);
        });
        
        return ul;
    }
    
    render() {
        if (!this.container) return;
        
        this.container.innerHTML = '';
        
        const list = this.createList();
        if (list) {
            this.container.appendChild(list);
        }
    }
    
    updateList(start, end) {
        this.generateNumbers(start, end);
        this.render();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен, инициализация компонентов...');
    
    const listGen = new ListGenerator('numberList');
    
    const generateBtn = document.getElementById('generateListButton');
    
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            listGen.updateList(1, 5);
        });
    }
});