// Payment Form Submission
document.getElementById('paymentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const amount = document.getElementById('amount').value;
    const feeType = document.getElementById('feeType').value;
    const month = document.getElementById('month').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Validation
    if (!amount || amount < 1000 || amount > 25000) {
        alert('Please enter a valid amount between ₹1,000 and ₹25,000');
        return;
    }

    if (!feeType || !month) {
        alert('Please select fee type and month');
        return;
    }

    // Simulate payment processing
    processPayment(amount, feeType, month, paymentMethod);
});

function processPayment(amount, feeType, month, paymentMethod) {
    // Simulate loading
    const btn = document.querySelector('.btn-pay');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    setTimeout(() => {
        // Generate transaction ID
        const txnId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const txnDateTime = new Date().toLocaleString();

        // Update modal with transaction details
        document.getElementById('txnId').textContent = txnId;
        document.getElementById('txnAmount').textContent = '₹' + amount;
        document.getElementById('txnDateTime').textContent = txnDateTime;

        // Store transaction in localStorage
        let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        transactions.push({
            id: txnId,
            amount: amount,
            feeType: feeType,
            month: month,
            method: paymentMethod,
            date: txnDateTime,
            status: 'Completed'
        });
        localStorage.setItem('transactions', JSON.stringify(transactions));

        // Show success modal
        const modal = document.getElementById('successModal');
        modal.classList.add('show');

        // Reset form
        document.getElementById('paymentForm').reset();
        btn.disabled = false;
        btn.innerHTML = originalText;

        // Update fee summary
        updateFeeSummary();
    }, 2000);
}

function updateFeeSummary() {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    const totalPaid = transactions.reduce((sum, t) => sum + parseInt(t.amount), 0);
    const remaining = 50000 - totalPaid;
    const percentage = (totalPaid / 50000) * 100;

    document.querySelector('.paid').textContent = '₹' + totalPaid;
    document.querySelector('.balance').textContent = '₹' + remaining;
    document.querySelector('.progress').style.width = percentage + '%';
    document.querySelector('.payment-status').textContent = Math.round(percentage) + '% Paid';

    // Update history table
    updateHistoryTable(transactions);
}

function updateHistoryTable(transactions) {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';

    transactions.forEach(txn => {
        const row = `
            <tr>
                <td>${txn.id}</td>
                <td>₹${txn.amount}</td>
                <td>${txn.feeType.charAt(0).toUpperCase() + txn.feeType.slice(1)}</td>
                <td>${txn.date.split(',')[0]}</td>
                <td><span class="badge ${txn.status === 'Completed' ? 'success' : 'pending'}">${txn.status}</span></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('show');
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateFeeSummary();
});