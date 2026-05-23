// --- 1. Seleção de Elementos do DOM ---
const transactionForm = document.getElementById('form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const transactionsList = document.getElementById('transactions-list');

const balanceDisplay = document.getElementById('balance');
const incomeDisplay = document.getElementById('money-plus');
const expenseDisplay = document.getElementById('money-minus');

// --- 2. Estado da Aplicação (LocalStorage) ---
let transactions = JSON.parse(localStorage.getItem('minhas_financas')) || [];

// --- 3. Função Auxiliar de Formatação de Moeda ---
function formatCurrency(value) {
    // Garante que o valor negativo fique bem formatado e no padrão brasileiro
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// --- 4. Função para Atualizar os Cards de Resumo (.reduce) ---
function updateValues() {
    // Mapeia apenas os valores numéricos das transações
    const amounts = transactions.map(transaction => transaction.amount);

    // Saldo Total: soma tudo
    const total = amounts.reduce((accumulator, item) => accumulator + item, 0);

    // Entradas: filtra os positivos e soma
    const income = amounts
        .filter(item => item > 0)
        .reduce((accumulator, item) => accumulator + item, 0);

    // Saídas: filtra os negativos e soma (multiplica por -1 para exibir o valor positivo no card)
    const expense = amounts
        .filter(item => item < 0)
        .reduce((accumulator, item) => accumulator + item, 0) * -1;

    // Atualiza o texto na tela usando nossa função de formatação
    balanceDisplay.innerText = formatCurrency(total);
    incomeDisplay.innerText = formatCurrency(income);
    expenseDisplay.innerText = formatCurrency(expense);
}

// --- 5. Função para Renderizar a Lista de Transações ---
function renderTransactions() {
    transactionsList.innerHTML = '';

    transactions.forEach((transaction) => {
        const li = document.createElement('li');
        
        // Define a classe da bordinha lateral baseado no tipo
        const isIncome = transaction.amount > 0;
        li.classList.add(isIncome ? 'income-item' : 'expense-item');

        // Cria a estrutura interna do item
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

// --- 6. Persistência no LocalStorage ---
function saveToLocalStorage() {
    localStorage.setItem('minhas_financas', JSON.stringify(transactions));
}

// --- 7. Adicionar uma Nova Transação ---
function addTransaction(e) {
    e.preventDefault(); // Evita que a página recarregue ao submeter o formulário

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

    // Cria o novo objeto de transação
    const newTransaction = {
        id: Math.floor(Math.random() * 1000000), // Gera um ID único simples
        text: transactionText,
        amount: transactionAmount
    };

    // Adiciona ao array, salva e atualiza a interface
    transactions.push(newTransaction);
    
    saveToLocalStorage();
    init();

    // Limpa os inputs
    textInput.value = '';
    amountInput.value = '';
    textInput.focus();
}

// --- 8. Deletar uma Transação ---
function deleteTransaction(id) {
    // Filtra o array removendo o item que possui o ID clicado
    transactions = transactions.filter(transaction => transaction.id !== id);
    
    saveToLocalStorage();
    init();
}

// --- 9. Inicialização do App ---
function init() {
    renderTransactions();
    updateValues();
}

// Ouvinte do formulário
transactionForm.addEventListener('submit', addTransaction);

// Executa o app ao carregar a página
init();