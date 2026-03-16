/**
 * Food Business Profit Calculator - Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Input Elements
    const costPerKgInput = document.getElementById('cost-per-kg');
    const totalKgInput = document.getElementById('total-kg');
    const packetSizeInput = document.getElementById('packet-size');
    const sellingPriceInput = document.getElementById('selling-price');
    const commissionPercentInput = document.getElementById('commission-percent');
    const targetProfitInput = document.getElementById('target-profit');
    const packingCostInput = document.getElementById('packing-cost');
    const transportCostInput = document.getElementById('transport-cost');
    const otherCostsInput = document.getElementById('other-costs');

    // Display Elements (Individual Sections)
    const costPerGramDisplay = document.getElementById('cost-per-gram-display');
    const totalGramsDisplay = document.getElementById('total-grams-display');
    const totalPacketsDisplay = document.getElementById('total-packets-display');
    const costPerPacketDisplay = document.getElementById('cost-per-packet-display');
    const profitPerPacketDisplay = document.getElementById('profit-per-packet-display');
    const netProfitFinalDisplay = document.getElementById('net-profit-final-display');
    const commissionAmountDisplay = document.getElementById('commission-amount-display');
    const netReceivedDisplay = document.getElementById('net-received-display');
    const packetsToSellDisplay = document.getElementById('packets-to-sell-display');
    const kgRequiredDisplay = document.getElementById('kg-required-display');
    const extraCostPerPacketDisplay = document.getElementById('extra-cost-per-packet-display');
    const profitMarginDisplay = document.getElementById('profit-margin-display');
    const analysisContainer = document.getElementById('analysis-container');
    const analysisTitle = document.getElementById('analysis-title');
    const analysisText = document.getElementById('analysis-text');
    const analysisIcon = document.getElementById('analysis-icon');

    // Summary Display Elements
    const sumCostKg = document.getElementById('sum-cost-kg');
    const sumCostGram = document.getElementById('sum-cost-gram');
    const sumPacketSize = document.getElementById('sum-packet-size');
    const sumCostPacket = document.getElementById('sum-cost-packet');
    const sumSellingPrice = document.getElementById('sum-selling-price');
    const sumProfitPacket = document.getElementById('sum-profit-packet');
    const sumNetProfit = document.getElementById('sum-net-profit');
    const sumCommission = document.getElementById('sum-commission');
    const sumNetReceived = document.getElementById('sum-net-received');
    const sumTargetGoal = document.getElementById('sum-target-goal');
    const sumPacketsNeeded = document.getElementById('sum-packets-needed');
    const sumKgRequired = document.getElementById('sum-kg-required');
    const sumExpensesPkt = document.getElementById('sum-expenses-pkt');

    // Buttons & Toggles
    const resetBtn = document.getElementById('reset-btn');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');
    const themeToggle = document.getElementById('checkbox');

    /**
     * Core Calculation Function
     */
    function calculate() {
        // Parse Inputs
        const costPerKg = parseFloat(costPerKgInput.value) || 0;
        const totalKg = parseFloat(totalKgInput.value) || 0;
        const packetSize = parseFloat(packetSizeInput.value) || 0;
        const sellingPrice = parseFloat(sellingPriceInput.value) || 0;
        const commissionPercent = parseFloat(commissionPercentInput.value) || 0;
        const targetProfit = parseFloat(targetProfitInput.value) || 0;
        const packingCost = parseFloat(packingCostInput.value) || 0;
        const transportCost = parseFloat(transportCostInput.value) || 0;
        const otherCosts = parseFloat(otherCostsInput.value) || 0;

        // SECTION 1: Raw Material Cost
        const costPerGram = costPerKg / 1000;
        const rawMaterialCostPerPacket = costPerGram * packetSize;
        costPerGramDisplay.textContent = costPerGram.toFixed(2);

        // SECTION 2: Production
        const totalGrams = totalKg * 1000;
        const totalPacketsPossible = packetSize > 0 ? Math.floor(totalGrams / packetSize) : 0;
        totalGramsDisplay.textContent = totalGrams.toLocaleString();
        totalPacketsDisplay.textContent = totalPacketsPossible.toLocaleString();

        // Operational Costs Breakdown
        const transportAndOtherTotal = transportCost + otherCosts;
        const transportAndOtherPerPacket = totalPacketsPossible > 0 ? (transportAndOtherTotal / totalPacketsPossible) : 0;
        const totalExpensesPerPacket = packingCost + transportAndOtherPerPacket;
        extraCostPerPacketDisplay.textContent = totalExpensesPerPacket.toFixed(2);

        // SECTION 3: Cost per Packet (Total Deductions before Selling)
        const totalCostPerPacket = rawMaterialCostPerPacket + totalExpensesPerPacket;
        costPerPacketDisplay.textContent = totalCostPerPacket.toFixed(2);

        // SECTION 4: Gross Profit (Before Commission)
        const grossProfitPerPacket = sellingPrice - totalCostPerPacket;
        profitPerPacketDisplay.textContent = grossProfitPerPacket.toFixed(2);

        // SECTION 5: Commission & Net Received
        const commissionAmount = sellingPrice * (commissionPercent / 100);
        const netAmountReceivedFromSale = sellingPrice - commissionAmount;
        commissionAmountDisplay.textContent = commissionAmount.toFixed(2);
        netReceivedDisplay.textContent = netAmountReceivedFromSale.toFixed(2);

        // FINAL PROFIT PER UNIT (Packet)
        const netProfitPerPacket = netAmountReceivedFromSale - totalCostPerPacket;
        netProfitFinalDisplay.textContent = netProfitPerPacket.toFixed(2);

        // Batch Total Net Profit
        const totalBatchNetProfit = netProfitPerPacket * totalPacketsPossible;

        // Profit Margin Percentage
        const profitMargin = sellingPrice > 0 ? (netProfitPerPacket / sellingPrice) * 100 : 0;
        profitMarginDisplay.textContent = profitMargin.toFixed(1);

        // Business Analysis Logic
        updateAnalysis(netProfitPerPacket, profitMargin, sellingPrice);

        // SECTION 6: Target Profit Requirements
        const packetsToSell = netProfitPerPacket > 0 ? Math.ceil(targetProfit / netProfitPerPacket) : 0;
        const kgRequired = (packetsToSell * packetSize) / 1000;
        packetsToSellDisplay.textContent = packetsToSell.toLocaleString();
        kgRequiredDisplay.textContent = kgRequired.toFixed(2);

        // SECTION 7: Update Business Summary (Now with more detail)
        document.getElementById('sum-cost-kg').textContent = costPerKg.toFixed(2);
        document.getElementById('sum-packet-size').textContent = packetSize;
        document.getElementById('sum-total-packets').textContent = totalPacketsPossible.toLocaleString();

        document.getElementById('sum-raw-cost').textContent = rawMaterialCostPerPacket.toFixed(2);
        document.getElementById('sum-packing-cost').textContent = packingCost.toFixed(2);
        document.getElementById('sum-other-cost').textContent = transportAndOtherPerPacket.toFixed(2);
        document.getElementById('sum-cost-packet').textContent = totalCostPerPacket.toFixed(2);

        document.getElementById('sum-selling-price').textContent = sellingPrice.toFixed(2);
        document.getElementById('sum-commission').textContent = commissionAmount.toFixed(2);
        document.getElementById('sum-net-received').textContent = netAmountReceivedFromSale.toFixed(2);

        document.getElementById('sum-profit-packet').textContent = netProfitPerPacket.toFixed(2);
        document.getElementById('sum-net-profit').textContent = totalBatchNetProfit.toFixed(2);
        document.getElementById('sum-margin').textContent = profitMargin.toFixed(1);

        document.getElementById('sum-target-goal').textContent = targetProfit.toFixed(2);
        document.getElementById('sum-packets-needed').textContent = packetsToSell.toLocaleString();
        document.getElementById('sum-kg-required').textContent = kgRequired.toFixed(2);

        // Styling for negative profit
        const finalProfitElements = [netProfitFinalDisplay, document.getElementById('sum-net-profit'), document.getElementById('sum-profit-packet')];
        finalProfitElements.forEach(el => {
            if (netProfitPerPacket < 0) {
                el.classList.add('text-danger');
            } else {
                el.classList.remove('text-danger');
            }
        });
    }

    /**
     * Updates the Business Analysis visual feedback
     */
    function updateAnalysis(profit, margin, price) {
        // Reset classes
        analysisContainer.classList.remove('status-neutral', 'status-success', 'status-warning', 'status-danger', 'status-excellent');
        
        if (price === 0) {
            analysisContainer.classList.add('status-neutral');
            analysisTitle.textContent = "Awaiting Data";
            analysisText.textContent = "Enter your costs and selling price to see the business health analysis.";
            analysisIcon.setAttribute('data-lucide', 'activity');
        } else if (profit < 0) {
            analysisContainer.classList.add('status-danger');
            analysisTitle.textContent = "Loss Detected (-₹" + Math.abs(profit).toFixed(2) + ")";
            analysisText.textContent = "You are losing money on every unit sold. Your cost per unit (including commission) is higher than the selling price. Increase price or reduce costs immediately.";
            analysisIcon.setAttribute('data-lucide', 'alert-triangle');
        } else if (margin < 15) {
            analysisContainer.classList.add('status-warning');
            analysisTitle.textContent = "Low Profit (" + margin.toFixed(1) + "%)";
            analysisText.textContent = `Your margin is tight. Consider negotiating lower raw material costs or reducing transport costs to make this product more sustainable.`;
            analysisIcon.setAttribute('data-lucide', 'trending-down');
        } else if (margin < 30) {
            analysisContainer.classList.add('status-success');
            analysisTitle.textContent = "Healthy Business (" + margin.toFixed(1) + "%)";
            analysisText.textContent = `Great! A ${margin.toFixed(1)}% margin is very healthy for a food business. Your operations are stable and profitable.`;
            analysisIcon.setAttribute('data-lucide', 'smile');
        } else {
            analysisContainer.classList.add('status-excellent');
            analysisTitle.textContent = "High Profitability (" + margin.toFixed(1) + "%)";
            analysisText.textContent = `Excellent! Your margin is outstanding at ${margin.toFixed(1)}%. This product has high net returns. Consider scaling production.`;
            analysisIcon.setAttribute('data-lucide', 'gem');
        }
        
        // Re-initialize icons
        lucide.createIcons();
    }

    /**
     * Event Listeners for Real-time Updates
     */
    [costPerKgInput, totalKgInput, packetSizeInput, sellingPriceInput, commissionPercentInput, targetProfitInput, packingCostInput, transportCostInput, otherCostsInput].forEach(input => {
        input.addEventListener('input', calculate);
    });

    /**
     * Reset Functionality
     */
    resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all values?')) {
            costPerKgInput.value = '';
            totalKgInput.value = '';
            packetSizeInput.value = '100';
            sellingPriceInput.value = '';
            commissionPercentInput.value = '';
            targetProfitInput.value = '';
            packingCostInput.value = '';
            transportCostInput.value = '';
            otherCostsInput.value = '';
            calculate();
        }
    });

    /**
     * Copy to Clipboard Functionality
     */
    copyBtn.addEventListener('click', () => {
        const summaryText = `
📦 PRODUCTION INFO:
-----------------
Cost per KG: ₹${document.getElementById('sum-cost-kg').textContent}
Packet Size: ${document.getElementById('sum-packet-size').textContent}g
Total Packets: ${document.getElementById('sum-total-packets').textContent}

💰 COST BREAKDOWN (PER UNIT):
-----------------
Raw Material: ₹${document.getElementById('sum-raw-cost').textContent}
Packing Cost: ₹${document.getElementById('sum-packing-cost').textContent}
Transport & Other: ₹${document.getElementById('sum-other-cost').textContent}
TOTAL COST/UNIT: ₹${document.getElementById('sum-cost-packet').textContent}

📈 SALES & REVENUE:
-----------------
Selling Price: ₹${document.getElementById('sum-selling-price').textContent}
Commission: ₹${document.getElementById('sum-commission').textContent}
NET RECEIVED: ₹${document.getElementById('sum-net-received').textContent}

🏆 FINAL PROFIT ANALYSIS:
-----------------
PROFIT PER UNIT: ₹${document.getElementById('sum-profit-packet').textContent}
BATCH NET PROFIT: ₹${document.getElementById('sum-net-profit').textContent}
PROFIT MARGIN: ${document.getElementById('sum-margin').textContent}%

🎯 TARGET GOAL:
-----------------
Goal Amount: ₹${document.getElementById('sum-target-goal').textContent}
Packets Needed: ${document.getElementById('sum-packets-needed').textContent}
Total KG Needed: ${document.getElementById('sum-kg-required').textContent} KG
        `.trim();

        navigator.clipboard.writeText(summaryText).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.style.transform = 'scale(0.95)';
            copyBtn.innerHTML = '<i data-lucide="check" style="width: 18px;"></i> Copied Summary!';
            copyBtn.classList.replace('btn-primary', 'btn-success'); 
            lucide.createIcons();
            
            setTimeout(() => {
                copyBtn.style.transform = 'scale(1)';
                copyBtn.innerHTML = originalHTML;
                copyBtn.classList.replace('btn-success', 'btn-primary');
                lucide.createIcons();
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            alert('Failed to copy to clipboard.');
        });
    });

    /**
     * PDF Download Functionality
     */
    downloadBtn.addEventListener('click', () => {
        // Create a dedicated print container to avoid messing with live UI
        const printElement = document.createElement('div');
        printElement.className = 'pdf-container';
        
        // Branded Professional Header for PDF
        const pdfHeader = `
            <div class="print-header" style="display: block; text-align: center; border-bottom: 3px solid #2E7D32; padding-bottom: 20px; margin-bottom: 30px;">
                <h1 style="color: #2E7D32; margin: 0; font-size: 28px;">Food Business Profit Report</h1>
                <p style="color: #666; margin: 5px 0;">Branding & Profitability Analysis for Small Enterprises</p>
                <p style="font-size: 12px; color: #999;">Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
            </div>
        `;

        // Clone relevant sections for the PDF
        const analysisClone = document.querySelector('.analysis-card').cloneNode(true);
        const summaryClone = document.querySelector('.summary-card').cloneNode(true);
        
        // Clean up clones (remove any interactive elements if any)
        printElement.innerHTML = pdfHeader;
        printElement.appendChild(analysisClone);
        printElement.appendChild(summaryClone);

        // Styling adjustments for the PDF container (forcing light mode theme)
        printElement.style.padding = '40px';
        printElement.style.background = 'white';
        printElement.style.color = '#1a1a1a';
        printElement.style.fontFamily = "'Outfit', sans-serif";

        const opt = {
            margin:       [0.4, 0.4, 0.4, 0.4],
            filename:     `Business_Report_${new Date().toISOString().split('T')[0]}.pdf`,
            image:        { type: 'jpeg', quality: 1 },
            html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
        };

        // Show loading state on button
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<i data-lucide="loader" class="spin"></i> Generating PDF...';
        lucide.createIcons();

        html2pdf().set(opt).from(printElement).save().then(() => {
            downloadBtn.innerHTML = originalText;
            lucide.createIcons();
        });
    });

    /**
     * Dark Mode Toggle
     */
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggle.checked = true;
        }
    }

    // Initial calculation
    calculate();
});
