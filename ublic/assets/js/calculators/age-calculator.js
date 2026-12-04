(function initAgeCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function toLocalInputDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseLocalDate(str) {
    if (!str) return null;
    const [y, m, d] = str.split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  const dobInput = document.getElementById('ageDob');
  const targetInput = document.getElementById('ageTargetDate');
  if (targetInput && !targetInput.value) {
    targetInput.value = toLocalInputDate(new Date());
  }

  function calculate() {
    const dob = parseLocalDate(dobInput ? dobInput.value : '');
    const target = parseLocalDate(targetInput ? targetInput.value : '');

    if (!dob || !target) return;

    if (target < dob) {
      document.getElementById('resAgePrimary').textContent = 'Target date must be after Birth Date';
      document.getElementById('resAgeMonths').textContent = '—';
      document.getElementById('resAgeWeeks').textContent = '—';
      document.getElementById('resAgeDays').textContent = '—';
      document.getElementById('resAgeNextBday').textContent = '—';
      document.getElementById('resAgeBornDay').textContent = DAYS_OF_WEEK[dob.getDay()];
      return;
    }

    let years = target.getFullYear() - dob.getFullYear();
    let months = target.getMonth() - dob.getMonth();
    let days = target.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const msPerDay = 24 * 60 * 60 * 1000;
    const totalDays = Math.round((target - dob) / msPerDay);
    const totalWeeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;
    const totalMonths = years * 12 + months;

    // Next birthday countdown
    let nextBday = new Date(target.getFullYear(), dob.getMonth(), dob.getDate());
    if (dob.getMonth() === 1 && dob.getDate() === 29 && nextBday.getMonth() !== 1) {
      nextBday = new Date(target.getFullYear(), 1, 28);
    }
    if (nextBday < target) {
      const nextYear = target.getFullYear() + 1;
      nextBday = new Date(nextYear, dob.getMonth(), dob.getDate());
      if (dob.getMonth() === 1 && dob.getDate() === 29 && nextBday.getMonth() !== 1) {
        nextBday = new Date(nextYear, 1, 28);
      }
    }
    const daysToNextBday = Math.round((nextBday - target) / msPerDay);

    document.getElementById('resAgePrimary').textContent =
      `${years} Years, ${months} Months, ${days} Days`;
    document.getElementById('resAgeMonths').textContent =
      `${U.formatNumber(totalMonths, 0)} Months, ${days} Days`;
    document.getElementById('resAgeWeeks').textContent =
      `${U.formatNumber(totalWeeks, 0)} Weeks, ${remDays} Days`;
    document.getElementById('resAgeDays').textContent =
      `${U.formatNumber(totalDays, 0)} Days`;
    document.getElementById('resAgeNextBday').textContent =
      daysToNextBday === 0 ? 'Happy Birthday Today! 🎉' : `${U.formatNumber(daysToNextBday, 0)} Days`;
    document.getElementById('resAgeBornDay').textContent = DAYS_OF_WEEK[dob.getDay()];
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyAgeResult', () => {
    const primary = document.getElementById('resAgePrimary').textContent;
    const days = document.getElementById('resAgeDays').textContent;
    return `SitPanda Exact Age Result\nAge: ${primary}\nTotal Days: ${days}\nhttps://sitpanda.com/date/age-calculator/`;
  });

  const resetBtn = document.getElementById('resetAgeForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (dobInput) dobInput.value = '1995-12-15';
      if (targetInput) targetInput.value = toLocalInputDate(new Date());
      calculate();
    });
  }

  calculate();
})();
