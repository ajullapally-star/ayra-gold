document.addEventListener('DOMContentLoaded', () => {
    // Current Indian Market Gold Rates (Mock Data - In production, fetch from API)
    // Prices per gram in ₹ based on Karat
    const current24KRate = 15500; // Estimated value
    const GOLD_RATES = {
        '24': current24KRate,
        '22': current24KRate * 0.90,  // 90% formula
        '20': current24KRate * 0.833, // 83.3%
        '18': current24KRate * 0.75   // 75%
    };

    const form = document.getElementById('valuation-form');
    const resultsPanel = document.getElementById('calculator-results');
    const recalculateBtn = document.getElementById('recalculate-btn');

    // Result Elements
    const resTotalValue = document.getElementById('res-total-value');
    const resLoanAmount = document.getElementById('res-loan-amount');
    const resSurplus = document.getElementById('res-surplus');

    // Utility to format currency INR
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Values
        const weightStr = document.getElementById('gold-weight').value;
        const netWeightStr = document.getElementById('net-weight').value;
        const purityStr = document.getElementById('gold-purity').value;
        const loanStr = document.getElementById('loan-amount').value;

        const weight = parseFloat(weightStr);
        const netWeight = parseFloat(netWeightStr);
        const purity = parseInt(purityStr);
        const loanAmount = parseFloat(loanStr);

        if (isNaN(weight) || isNaN(netWeight) || isNaN(purity) || isNaN(loanAmount) || weight <= 0 || netWeight <= 0 || netWeight > weight) {
            alert("Please enter valid positive numbers. Net weight cannot exceed gross weight.");
            return;
        }

        // Calculation Logic
        const ratePerGram = GOLD_RATES[purity.toString()];
        const totalGoldValue = netWeight * ratePerGram;
        const surplusValue = totalGoldValue - loanAmount;

        // Update UI
        resTotalValue.textContent = formatCurrency(totalGoldValue);
        resLoanAmount.textContent = "- " + formatCurrency(loanAmount);
        
        if (surplusValue > 0) {
            resSurplus.textContent = formatCurrency(surplusValue);
            resSurplus.style.color = 'var(--gold-primary)';
        } else {
            resSurplus.innerHTML = `<span style="color: #ef4444; font-size: 1.2rem;">₹0 (Loan exceeds gold value)</span>`;
        }

        // Toggle Views
        form.classList.add('hidden');
        resultsPanel.classList.remove('hidden');
    });

    recalculateBtn.addEventListener('click', () => {
        resultsPanel.classList.add('hidden');
        form.classList.remove('hidden');
        
        // Optional: clear small fields or keep them to adjust
        // document.getElementById('gold-weight').focus();
    });

    // Mobile Menu Toggle logic
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
             // Basic mobile menu toggle (can be expanded with a full overlay)
             const isHidden = getComputedStyle(navLinks).display === 'none';
             if (isHidden) {
                 navLinks.style.display = 'flex';
                 navLinks.style.flexDirection = 'column';
                 navLinks.style.position = 'absolute';
                 navLinks.style.top = '100%';
                 navLinks.style.right = '0';
                 navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
                 navLinks.style.width = '100%';
                 navLinks.style.padding = '2rem';
                 navLinks.style.borderBottom = '1px solid var(--border-highlight)';
             } else {
                 navLinks.style.display = 'none';
             }
        });
    }
});
