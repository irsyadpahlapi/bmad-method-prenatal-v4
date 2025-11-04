// Pregnancy Calculator Script - BMAD Method Prenatal v4

// Constants
const AVERAGE_DAYS_PER_MONTH = 30.44;
const PREGNANCY_DURATION_DAYS = 280;

document.getElementById('pregnancyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculatePregnancy();
});

function calculatePregnancy() {
    // Get input values
    const lmpDate = new Date(document.getElementById('lmpDate').value);
    const cycleLength = parseInt(document.getElementById('cycleLength').value);
    const method = document.getElementById('calculationMethod').value;
    const today = new Date();

    // Validate LMP date
    if (lmpDate > today) {
        alert('Tanggal HPHT tidak boleh di masa depan!');
        return;
    }

    // Calculate based on selected method
    let dueDate, gestationalWeeks, gestationalDays, calculationInfo;

    if (method === 'naegele') {
        const result = calculateNaegele(lmpDate, cycleLength);
        dueDate = result.dueDate;
        gestationalWeeks = result.weeks;
        gestationalDays = result.days;
        calculationInfo = result.info;
    } else if (method === 'four-thirds') {
        const result = calculateFourThirds(lmpDate, today);
        dueDate = result.dueDate;
        gestationalWeeks = result.weeks;
        gestationalDays = result.days;
        calculationInfo = result.info;
    }

    // Calculate additional information
    const trimester = getTrimester(gestationalWeeks);
    const daysRemaining = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    const trimesterInfo = getTrimesterInfo(trimester, gestationalWeeks);

    // Display results
    displayResults({
        gestationalWeeks,
        gestationalDays,
        dueDate,
        trimester,
        daysRemaining,
        today,
        method,
        calculationInfo,
        trimesterInfo
    });
}

function calculateNaegele(lmpDate, cycleLength) {
    // Naegele's Rule: LMP + 7 days - 3 months + 1 year
    // Adjust for cycle length different from 28 days
    const cycleDifference = cycleLength - 28;
    
    const dueDate = new Date(lmpDate);
    dueDate.setDate(dueDate.getDate() + 7 + cycleDifference);
    dueDate.setMonth(dueDate.getMonth() - 3);
    dueDate.setFullYear(dueDate.getFullYear() + 1);

    // Calculate gestational age
    const today = new Date();
    const diffTime = Math.abs(today - lmpDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;

    const info = `
        <p><strong>Metode Naegele:</strong></p>
        <p>• Tanggal HPHT: ${formatDate(lmpDate)}</p>
        <p>• Panjang siklus: ${cycleLength} hari</p>
        <p>• Penyesuaian: ${cycleDifference > 0 ? '+' : ''}${cycleDifference} hari</p>
        <p>• Formula: HPHT + 7 hari - 3 bulan + 1 tahun</p>
        <p>• Total hari kehamilan: ${diffDays} hari</p>
    `;

    return { dueDate, weeks, days, info };
}

function calculateFourThirds(lmpDate, today) {
    // 4 1/3 Rule: (months × 4.33 weeks) + days
    const diffTime = Math.abs(today - lmpDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // Calculate months and remaining days
    const monthsDiff = Math.floor(diffDays / AVERAGE_DAYS_PER_MONTH);
    const remainingDays = diffDays % AVERAGE_DAYS_PER_MONTH;
    
    // Calculate gestational weeks using 4 1/3 rule
    const weeksFromMonths = monthsDiff * 4.33;
    const totalWeeks = weeksFromMonths + (remainingDays / 7);
    
    const weeks = Math.floor(totalWeeks);
    const days = Math.floor((totalWeeks - weeks) * 7);

    // Due date: PREGNANCY_DURATION_DAYS (40 weeks) from LMP
    const dueDate = new Date(lmpDate);
    dueDate.setDate(dueDate.getDate() + PREGNANCY_DURATION_DAYS);

    const info = `
        <p><strong>Metode 4 1/3:</strong></p>
        <p>• Tanggal HPHT: ${formatDate(lmpDate)}</p>
        <p>• Selisih bulan: ${monthsDiff.toFixed(2)} bulan</p>
        <p>• Sisa hari: ${remainingDays.toFixed(0)} hari</p>
        <p>• Formula: (Bulan × 4,33) + (Hari / 7)</p>
        <p>• Perhitungan: (${monthsDiff} × 4,33) + (${remainingDays.toFixed(0)} / 7)</p>
        <p>• Total hari kehamilan: ${diffDays} hari</p>
    `;

    return { dueDate, weeks, days, info };
}

function getTrimester(weeks) {
    if (weeks <= 13) return 1;
    if (weeks <= 26) return 2;
    return 3;
}

function getTrimesterInfo(trimester, weeks) {
    const trimesterData = {
        1: {
            name: "Trimester Pertama",
            range: "Minggu 1-13",
            description: "Periode pembentukan organ-organ vital janin. Penting untuk konsumsi asam folat dan pemeriksaan awal.",
            milestones: [
                "Pembentukan organ vital",
                "Detak jantung mulai terdeteksi (minggu 6-7)",
                "Pembentukan wajah dan anggota tubuh",
                "USG pertama untuk konfirmasi kehamilan"
            ]
        },
        2: {
            name: "Trimester Kedua",
            range: "Minggu 14-26",
            description: "Periode pertumbuhan dan perkembangan janin. Ibu mulai merasakan gerakan janin.",
            milestones: [
                "Gerakan janin mulai terasa (minggu 18-20)",
                "Jenis kelamin dapat diketahui",
                "Perkembangan sistem saraf",
                "USG anatomi detail (minggu 20-22)"
            ]
        },
        3: {
            name: "Trimester Ketiga",
            range: "Minggu 27-40",
            description: "Periode persiapan kelahiran. Janin terus bertambah berat dan siap untuk lahir.",
            milestones: [
                "Perkembangan paru-paru",
                "Pertambahan berat badan janin",
                "Posisi janin untuk persalinan",
                "Pemeriksaan rutin lebih sering"
            ]
        }
    };

    const data = trimesterData[trimester];
    let html = `
        <p><strong>${data.name}</strong> (${data.range})</p>
        <p>${data.description}</p>
        <p><strong>Perkembangan penting:</strong></p>
        <ul style="margin-left: 20px; margin-top: 10px;">
    `;
    
    data.milestones.forEach(milestone => {
        html += `<li style="margin-bottom: 5px;">${milestone}</li>`;
    });
    
    html += `</ul>`;
    
    if (weeks >= 37) {
        html += `<p style="margin-top: 15px; padding: 10px; background: #d4edda; border-left: 4px solid #28a745; border-radius: 4px;"><strong>✓ Kehamilan sudah Full Term</strong><br>Bayi sudah siap lahir kapan saja.</p>`;
    } else if (weeks >= 34) {
        html += `<p style="margin-top: 15px; padding: 10px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 4px;"><strong>Mendekati Full Term</strong><br>Persiapkan keperluan persalinan.</p>`;
    }
    
    return html;
}

function displayResults(data) {
    // Show results section
    document.getElementById('results').style.display = 'block';

    // Populate result fields
    document.getElementById('gestationalAge').textContent = 
        `${data.gestationalWeeks} minggu ${data.gestationalDays} hari`;
    
    document.getElementById('dueDate').textContent = formatDate(data.dueDate);
    
    document.getElementById('trimester').textContent = 
        `Trimester ${data.trimester}`;
    
    document.getElementById('daysRemaining').textContent = 
        data.daysRemaining > 0 
            ? `${data.daysRemaining} hari lagi` 
            : 'Sudah melewati HPL';
    
    document.getElementById('calculationDate').textContent = formatDate(data.today);
    
    document.getElementById('methodUsed').textContent = 
        data.method === 'naegele' ? 'Rumus Naegele' : 'Rumus 4 1/3';

    document.getElementById('trimesterInfo').innerHTML = data.trimesterInfo;
    document.getElementById('calculationDetails').innerHTML = data.calculationInfo;

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('id-ID', options);
}

// Set max date for LMP input to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('lmpDate').setAttribute('max', today);
    
    // Set default date to 12 weeks ago for demonstration
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() - 84); // 12 weeks ago
    document.getElementById('lmpDate').value = defaultDate.toISOString().split('T')[0];
});
