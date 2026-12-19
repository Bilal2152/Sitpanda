(function initAgeCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function parseLocalDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
    const [y, m, d] = isoStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return dt;
  }

  function formatIsoDate(dt) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysInMonth(year, monthZeroIndexed) {
    return new Date(year, monthZeroIndexed + 1, 0).getDate();
  }

  function calculate() {
    const dobInput = document.getElementById('ageDob');
    const targetInput = document.getElementById('ageTargetDate');
    if (!dobInput || !targetInput) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!targetInput.value) {
      targetInput.value = formatIsoDate(today);
    }

    const dob = parseLocalDate(dobInput.value);
    const target = parseLocalDate(targetInput.value);

    const primaryEl = document.getElementById('resAgePrimary');
    const monthsEl = document.getElementById('resAgeMonths');
    const weeksEl = document.getElementById('resAgeWeeks');
    const daysEl = document.getElementById('resAgeDays');
    const nextBdayEl = document.getElementById('resAgeNextBday');
    const bornDayEl = document.getElementById('resAgeBornDay');

    const RESULT_IDS = [
      'resAgePrimary', 'resAgeMonths', 'resAgeWeeks',
      'resAgeDays', 'resAgeNextBday', 'resAgeBornDay'
    ];

    if (!dobInput.value || !dob) {
      return C.showError('Please enter a valid date of birth.', RESULT_IDS);
    }
    if (!target) {
      return C.showError('Please enter a valid target date.', RESULT_IDS);
    }
    if (dob.getFullYear() < 1900) {
      return C.showError('Date of birth must be in 1900 or later.', RESULT_IDS);
    }
    if (dob > today) {
      return C.showError('Date of birth cannot be in the future.', RESULT_IDS);
    }
    if (target < dob) {
      return C.showError('Target date must be on or after the birth date.', RESULT_IDS);
    }
    C.clearError();

    if (bornDayEl) {
      bornDayEl.textContent = DAYS_OF_WEEK[dob.getDay()];
    }

    let years = target.getFullYear() - dob.getFullYear();
    let months = target.getMonth() - dob.getMonth();
    let days = target.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthIndex = (target.getMonth() - 1 + 12) % 12;
      const prevMonthYear = prevMonthIndex === 11 ? target.getFullYear() - 1 : target.getFullYear();
      days += daysInMonth(prevMonthYear, prevMonthIndex);
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const msPerDay = 24 * 60 * 60 * 1000;
    const totalDays = Math.round((target - dob) / msPerDay);
    const totalMonths = years * 12 + months;
    const totalWeeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    let nextBdayYear = target.getFullYear();
    const bMonth = dob.getMonth();
    const bDay = dob.getDate();

    function getBirthdayForYear(yr) {
      if (bMonth === 1 && bDay === 29 && daysInMonth(yr, 1) < 29) {
        return new Date(yr, 2, 1);
      }
      return new Date(yr, bMonth, bDay);
    }

    let nextBday = getBirthdayForYear(nextBdayYear);
    if (nextBday < target) {
      nextBday = getBirthdayForYear(nextBdayYear + 1);
    }
    const daysToNextBday = Math.round((nextBday - target) / msPerDay);

    if (primaryEl) {
      primaryEl.textContent = `${years} Years, ${months} Months, ${days} Days`;
    }
    if (monthsEl) {
      monthsEl.textContent = `${U.formatNumber(totalMonths, 0)} Months, ${days} Days`;
    }
    if (weeksEl) {
      weeksEl.textContent = `${U.formatNumber(totalWeeks, 0)} Weeks, ${remDays} Days`;
    }
    if (daysEl) {
      daysEl.textContent = `${U.formatNumber(totalDays, 0)} Days`;
    }
    if (nextBdayEl) {
      nextBdayEl.textContent = daysToNextBday === 0 ? 'Today! 🎉' : `${U.formatNumber(daysToNextBday, 0)} Days`;
    }
  }

  function init() {
    const todayStr = formatIsoDate(new Date());
    const targetInput = document.getElementById('ageTargetDate');
    if (targetInput && !targetInput.value) {
      targetInput.value = todayStr;
    }

    C.onAnyChange(calculate);

    C.bindCopy('copyAgeResult', () => {
      const age = document.getElementById('resAgePrimary')?.textContent || '';
      const days = document.getElementById('resAgeDays')?.textContent || '';
      const nextBday = document.getElementById('resAgeNextBday')?.textContent || '';
      return `Exact Age: ${age}\nTotal Days Lived: ${days}\nNext Birthday: ${nextBday}\nCalculated via SitPanda (https://sitpanda.com/date/age-calculator/)`;
    });

    C.bindReset(
      'resetAgeForm',
      {
        ageDob: '1995-12-15',
        ageTargetDate: formatIsoDate(new Date())
      },
      calculate
    );

    calculate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
