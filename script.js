const transactionForm = document.getElementById('form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const transactionsList = document.getElementById('transactions-list');

const balanceDisplay = document.getElementById('balance');
const incomeDisplay = document.getElementById('money-plus');
const expenseDisplay = document.getElementById('money-minus');

let transactions = JSON.parse(localStorage.getItem('minhas_financas')) || [];

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((accumulator, item) => accumulator + item, 0);

    const income = amounts
        .filter(item => item > 0)
        .reduce((accumulator, item) => accumulator + item, 0);

    const expense = amounts
        .filter(item => item < 0)
        .reduce((accumulator, item) => accumulator + item, 0) * -1;

    balanceDisplay.innerText = formatCurrency(total);
    incomeDisplay.innerText = formatCurrency(income);
    expenseDisplay.innerText = formatCurrency(expense);
}


function renderTransactions() {
    transactionsList.innerHTML = '';

    transactions.forEach((transaction) => {
        const li = document.createElement('li');
        
        const isIncome = transaction.amount > 0;
        li.classList.add(isIncome ? 'income-item' : 'expense-item');

        
        li.innerHTML = `
            <div class="li-left-content">
                <span>${transaction.text}</span>
            </div>
            <div>
                <span class="list-amount ${isIncome ? 'plus' : 'minus'}">
                    ${formatCurrency(transaction.amount)}
                </span>
                <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">❌</button>
            </div>
        `;

        transactionsList.appendChild(li);
    });
}


function saveToLocalStorage() {
    localStorage.setItem('minhas_financas', JSON.stringify(transactions));
}


function addTransaction(e) {
    e.preventDefault(); 

    const transactionText = textInput.value.trim();
    const transactionAmount = parseFloat(amountInput.value);

    if (transactionText === '' || isNaN(transactionAmount)) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }

    if (transactionAmount === 0) {
        alert('O valor da transação não pode ser zero.');
        return;
    }

    
    const newTransaction = {
        id: Math.floor(Math.random() * 1000000), 
        text: transactionText,
        amount: transactionAmount
    };

    transactions.push(newTransaction);
    
    saveToLocalStorage();
    init();

    textInput.value = '';
    amountInput.value = '';
    textInput.focus();
}


function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    
    saveToLocalStorage();
    init();
}

function init() {
    renderTransactions();
    updateValues();
}

transactionForm.addEventListener('submit', addTransaction);

init();