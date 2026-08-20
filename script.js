// Daftar Quote Mutiara Seputar Kebersamaan Kost & Terang Listrik
const quotesList = [
    '"Kebersamaan dan disiplin membuat suasana kost tetap hangat dan terang."',
    '"Listrik terang, pikiran tenang, belajar pun makin fokus."',
    '"Tepat waktu mengisi giliran, bukti kepedulian antar penghuni kost."',
    '"Listrik secukupnya, kebersamaan selamanya."',
    '"Satu token diisi, terang dirasakan bersama."'
];

// State Management
let members = JSON.parse(localStorage.getItem('lk_members')) || ['Penghuni 1', 'Penghuni 2', 'Penghuni 3', 'Penghuni 4'];
let currentIndex = parseInt(localStorage.getItem('lk_currentIndex')) || 0;
let history = JSON.parse(localStorage.getItem('lk_history')) || [];
let plnId = localStorage.getItem('lk_plnId') || '32117662554'; // No. ID Pelanggan PLN Default
let tokenNumber = '32117662554'; // No. Token Listrik
let isDarkMode = localStorage.getItem('lk_darkMode') === 'true';
let activeReceiptData = null;
let pendingActionCallback = null;

// DOM Elements
const currentPayerEl = document.getElementById('currentPayer');
const nextPayerEl = document.getElementById('nextPayer');
const payerSelect = document.getElementById('payerName');
const memberListEl = document.getElementById('memberList');
const historyTableBody = document.getElementById('historyTableBody');
const paymentForm = document.getElementById('paymentForm');
const addMemberForm = document.getElementById('addMemberForm');
const btnClearHistory = document.getElementById('btnClearHistory');
const btnExportCSV = document.getElementById('btnExportCSV');
const btnDarkModeToggle = document.getElementById('btnDarkModeToggle');

// Quote DOM Elements
const mainQuoteText = document.getElementById('mainQuoteText');
const recQuoteText = document.getElementById('recQuoteText');

// PLN ID DOM Elements
const displayPlnId = document.getElementById('displayPlnId');
const btnCopyPln = document.getElementById('btnCopyPln');
const btnEditPln = document.getElementById('btnEditPln');

// Modal Elements
const receiptModal = document.getElementById('receiptModal');
const closeModal = document.querySelector('.close-modal');
const btnDownloadPDF = document.getElementById('btnDownloadPDF');

// Pop-up Konfirmasi & Edit Elements
const confirmModal = document.getElementById('confirmModal');
const confirmTitle = document.getElementById('confirmTitle');
const confirmMessage = document.getElementById('confirmMessage');
const btnCancelConfirm = document.getElementById('btnCancelConfirm');
const btnExecuteConfirm = document.getElementById('btnExecuteConfirm');

const editPlnModal = document.getElementById('editPlnModal');
const inputPlnId = document.getElementById('inputPlnId');
const btnCancelEditPln = document.getElementById('btnCancelEditPln');
const btnSaveEditPln = document.getElementById('btnSaveEditPln');

// Init
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('payDate').valueAsDate = new Date();
    applyTheme();
    renderPlnId();
    getRandomQuote();
    renderUI();
});

// Pilih Quote Acak
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotesList.length);
    const selectedQuote = quotesList[randomIndex];
    if (mainQuoteText) mainQuoteText.textContent = selectedQuote;
    if (recQuoteText) recQuoteText.textContent = selectedQuote;
}

// Kelola ID Pelanggan PLN
function renderPlnId() {
    displayPlnId.textContent = plnId;
}

btnCopyPln.addEventListener('click', () => {
    navigator.clipboard.writeText(plnId).then(() => {
        alert(`ID PLN (${plnId} a.n Ade Purkon) berhasil disalin!`);
    }).catch(() => {
        alert('Gagal menyalin ID PLN.');
    });
});

// Pop-up Edit ID PLN
btnEditPln.addEventListener('click', () => {
    inputPlnId.value = plnId;
    editPlnModal.style.display = 'flex';
});

btnCancelEditPln.addEventListener('click', () => {
    editPlnModal.style.display = 'none';
});

btnSaveEditPln.addEventListener('click', () => {
    const newId = inputPlnId.value.trim();
    if (newId !== '') {
        plnId = newId;
        localStorage.setItem('lk_plnId', plnId);
        renderPlnId();
        editPlnModal.style.display = 'none';
    } else {
        alert('ID PLN tidak boleh kosong!');
    }
});

// Helper Fungsi Pop-up Konfirmasi Hapus
function showConfirmModal(title, message, callback) {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    pendingActionCallback = callback;
    confirmModal.style.display = 'flex';
}

btnCancelConfirm.addEventListener('click', () => {
    confirmModal.style.display = 'none';
    pendingActionCallback = null;
});

btnExecuteConfirm.addEventListener('click', () => {
    if (pendingActionCallback) {
        pendingActionCallback();
    }
    confirmModal.style.display = 'none';
    pendingActionCallback = null;
});

// Dark Mode Toggle
btnDarkModeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    localStorage.setItem('lk_darkMode', isDarkMode.toString());
    applyTheme();
});

function applyTheme() {
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        btnDarkModeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        btnDarkModeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

// Save Data
function saveData() {
    localStorage.setItem('lk_members', JSON.stringify(members));
    localStorage.setItem('lk_currentIndex', currentIndex.toString());
    localStorage.setItem('lk_history', JSON.stringify(history));
}

// Render UI
function renderUI() {
    if (members.length === 0) {
        currentIndex = 0;
    } else if (currentIndex >= members.length) {
        currentIndex = 0;
    }

    if (members.length > 0) {
        const currentPayer = members[currentIndex];
        const nextIndex = (currentIndex + 1) % members.length;
        const nextPayer = members[nextIndex];

        currentPayerEl.textContent = currentPayer;
        nextPayerEl.textContent = nextPayer;

        payerSelect.innerHTML = members.map((m, idx) => 
            `<option value="${idx}" ${idx === currentIndex ? 'selected' : ''}>${m}</option>`
        ).join('');
    } else {
        currentPayerEl.textContent = "Belum Ada Penghuni";
        nextPayerEl.textContent = "--";
        payerSelect.innerHTML = '<option value="">-- Tambah Penghuni Dulu --</option>';
    }

    renderMemberList();
    renderHistoryTable();
}

// Render Daftar Penghuni & Fitur Swap Turn
function renderMemberList() {
    memberListEl.innerHTML = '';
    members.forEach((member, idx) => {
        const li = document.createElement('li');
        li.className = `member-item ${idx === currentIndex ? 'active' : ''}`;
        
        const nextIdx = (idx + 1) % members.length;

        li.innerHTML = `
            <span><strong>Giliran #${idx + 1}:</strong> ${member} ${idx === currentIndex ? '<small style="color:#2563eb;">(Dapat Giliran)</small>' : ''}</span>
            <div class="member-actions">
                <button class="btn-icon" title="Tukar Giliran dengan Bawah" onclick="swapTurn(${idx}, ${nextIdx})"><i class="fa-solid fa-arrows-rotate" style="color:#0d9488;"></i></button>
                <button class="btn-icon" onclick="moveMember(${idx}, -1)" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-up"></i></button>
                <button class="btn-icon" onclick="moveMember(${idx}, 1)" ${idx === members.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-arrow-down"></i></button>
                <button class="btn-icon" onclick="deleteMember(${idx})"><i class="fa-solid fa-trash" style="color: #ef4444;"></i></button>
            </div>
        `;
        memberListEl.appendChild(li);
    });
}

function swapTurn(idx1, idx2) {
    if (members.length < 2) return;
    showConfirmModal('Konfirmasi Swap Turn', `Tukar urutan giliran antara ${members[idx1]} dan ${members[idx2]}?`, () => {
        const temp = members[idx1];
        members[idx1] = members[idx2];
        members[idx2] = temp;
        saveData();
        renderUI();
    });
}

// Render Tabel Riwayat Utama dengan Pemisah Bulan
function renderHistoryTable() {
    historyTableBody.innerHTML = '';
    if (history.length === 0) {
        historyTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: #94a3b8;">Belum ada riwayat pengisian listrik.</td></tr>`;
        return;
    }

    let currentMonthHeader = '';

    history.slice().reverse().forEach((item, index) => {
        const itemMonthHeader = getMonthYearHeader(item.date);

        if (itemMonthHeader !== currentMonthHeader) {
            currentMonthHeader = itemMonthHeader;
            const monthTr = document.createElement('tr');
            monthTr.className = 'month-row';
            monthTr.innerHTML = `<td colspan="4"><i class="fa-regular fa-calendar-days"></i> Bulan: ${currentMonthHeader}</td>`;
            historyTableBody.appendChild(monthTr);
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${history.length - index}</td>
            <td>${formatDate(item.date)}</td>
            <td><strong>${item.payer}</strong></td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="showReceiptModal(${history.length - 1 - index})">
                    <i class="fa-solid fa-download"></i> Download Bukti
                </button>
            </td>
        `;
        historyTableBody.appendChild(tr);
    });
}

// Export Data ke Excel (CSV)
btnExportCSV.addEventListener('click', () => {
    if (history.length === 0) {
        alert("Belum ada riwayat pengisian untuk diexport.");
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,No,ID PLN,Pemilik ID,No Token,Tanggal Isi,Nama Isi,Giliran Berikutnya,Waktu Catat\n";
    history.forEach((item, index) => {
        csvContent += `${index + 1},"${plnId}","Ade Purkon","${tokenNumber}",${item.date},"${item.payer}","${item.nextPayer}","${item.timestamp}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Rekap_Giliran_Listrik_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Form Kelola Urutan
addMemberForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('newMemberName');
    const name = nameInput.value.trim();
    if (name) {
        members.push(name);
        nameInput.value = '';
        saveData();
        renderUI();
    }
});

function moveMember(index, direction) {
    const newIndex = index + direction;
    if (newIndex >= 0 && newIndex < members.length) {
        const temp = members[index];
        members[index] = members[newIndex];
        members[newIndex] = temp;

        if (currentIndex === index) currentIndex = newIndex;
        else if (currentIndex === newIndex) currentIndex = index;

        saveData();
        renderUI();
    }
}

function deleteMember(index) {
    showConfirmModal('Hapus Penghuni', `Yakin ingin menghapus ${members[index]} dari daftar giliran?`, () => {
        members.splice(index, 1);
        if (currentIndex >= members.length) currentIndex = 0;
        saveData();
        renderUI();
    });
}

// Form Submit: Pengisian Giliran Listrik
paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (members.length === 0) {
        alert("Silakan tambahkan nama penghuni terlebih dahulu!");
        return;
    }

    const selectedPayerIndex = parseInt(payerSelect.value);
    const payerName = members[selectedPayerIndex];
    const date = document.getElementById('payDate').value;

    const nextIndex = (selectedPayerIndex + 1) % members.length;
    const nextPayerName = members[nextIndex];

    const record = {
        payer: payerName,
        date: date,
        nextPayer: nextPayerName,
        timestamp: new Date().toLocaleString('id-ID')
    };

    history.push(record);
    currentIndex = nextIndex;

    saveData();
    renderUI();

    paymentForm.reset();
    document.getElementById('payDate').valueAsDate = new Date();

    showReceiptModal(history.length - 1);
});

btnClearHistory.addEventListener('click', () => {
    if (history.length === 0) return;
    showConfirmModal('Hapus Semua Riwayat', 'Yakin ingin menghapus seluruh riwayat pengisian listrik kost?', () => {
        history = [];
        saveData();
        renderUI();
    });
});

// Modal & Tampilan Struk Download
function showReceiptModal(historyIndex) {
    const record = history[historyIndex];
    activeReceiptData = record;

    document.getElementById('recPlnId').textContent = plnId;
    document.getElementById('recTokenNum').textContent = tokenNumber;
    document.getElementById('recDate').textContent = formatDate(record.date);
    document.getElementById('recPayer').textContent = record.payer;
    document.getElementById('recNextPayer').textContent = record.nextPayer;
    document.getElementById('recTimestamp').textContent = 'Printed: ' + record.timestamp;

    getRandomQuote(); // Pilih quote mutiara acak setiap modal dipanggil

    const recHistoryTableBody = document.getElementById('recHistoryTableBody');
    recHistoryTableBody.innerHTML = '';
    
    if (history.length === 0) {
        recHistoryTableBody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Belum ada data.</td></tr>';
    } else {
        let currentMonthHeader = '';

        history.slice().reverse().forEach((item, idx) => {
            const itemMonthHeader = getMonthYearHeader(item.date);

            if (itemMonthHeader !== currentMonthHeader) {
                currentMonthHeader = itemMonthHeader;
                const monthTr = document.createElement('tr');
                monthTr.className = 'receipt-month-row';
                monthTr.innerHTML = `<td colspan="3">${currentMonthHeader}</td>`;
                recHistoryTableBody.appendChild(monthTr);
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${history.length - idx}</td>
                <td>${formatDate(item.date)}</td>
                <td><strong>${item.payer}</strong></td>
            `;
            recHistoryTableBody.appendChild(tr);
        });
    }

    receiptModal.style.display = 'flex';
}

closeModal.onclick = () => { receiptModal.style.display = 'none'; };

// Tutup Modal jika area luar diklik
window.onclick = (e) => { 
    if (e.target == receiptModal) receiptModal.style.display = 'none'; 
    if (e.target == confirmModal) confirmModal.style.display = 'none'; 
    if (e.target == editPlnModal) editPlnModal.style.display = 'none'; 
};

// Download PDF
btnDownloadPDF.addEventListener('click', () => {
    const element = document.getElementById('receiptPrintArea');
    const opt = {
        margin:       10,
        filename:     `Bukti_Giliran_Listrik_${activeReceiptData.payer}_${activeReceiptData.date}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, scrollY: 0 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
});

// Helpers
function formatDate(dateStr) {
    if (!dateStr) return '-';
    const parts = dateStr.split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateStr;
}

function getMonthYearHeader(dateStr) {
    if (!dateStr) return 'Lainnya';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}