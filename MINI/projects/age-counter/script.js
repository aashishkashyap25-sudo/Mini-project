const dobInput = document.getElementById('dob');
const calculateBtn = document.getElementById('calculateBtn');
const resultSection = document.getElementById('result');

const yearsEl = document.getElementById('years');
const monthsEl = document.getElementById('months');
const daysEl = document.getElementById('days');
const daysLeftEl = document.getElementById('daysLeft');

function calculateAge() {
    const dobValue = dobInput.value;
    if (!dobValue) {
        alert('Please select your birth date!');
        return;
    }

    const birthDate = new Date(dobValue);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust for negative days/months
    if (days < 0) {
        months--;
        const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += prevMonthLastDay;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Display Results
    yearsEl.innerText = years;
    monthsEl.innerText = months;
    daysEl.innerText = days;

    // Next Birthday Calculation
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const diffTime = Math.abs(nextBirthday - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    daysLeftEl.innerText = diffDays === 365 || diffDays === 366 ? 0 : diffDays;

    resultSection.style.display = 'block';
    
    // Animation effect
    resultSection.style.animation = 'fadeIn 0.5s ease forwards';
}

calculateBtn.addEventListener('click', calculateAge);

// Set max date to today
dobInput.max = new Date().toISOString().split("T")[0];
