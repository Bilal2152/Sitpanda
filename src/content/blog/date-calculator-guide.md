---
quickAnswer: "Counting days between dates sounds trivial until leap years, inclusive counting and month lengths get involved. From 1 January 2026 to 20 December 2026 is 353 days — or 354 counting both the first and last day, where most disagreements start. Leap years add a 29th day to February: 28 February to 1 March is 2 days in 2024 but 1 day in 2023. Age, business days and adding months have their own pitfalls, such as what 31 January plus one month means. A date calculator handles the calendar rules, but asking the right question — difference or inclusive count, calendar or working days — makes the answer right."
faqs:
  - q: "How many days are there between two dates?"
    a: "Subtract the earlier date from the later one: 1 January 2026 to 20 December 2026 is 353 days. To count both start and end dates themselves — how many days an event spans including its first and last day — add one, giving 354. Most off-by-one arguments come from mixing up these definitions."
  - q: "Why does February sometimes have 29 days?"
    a: "A year is about 365.2422 days, so the calendar adds a leap day to stay aligned with the seasons. The rule: years divisible by 4 are leap years, except century years, which must be divisible by 400. So 2024 and 2000 are leap years; 1900 and 2100 are not. That extra day makes 28 February to 1 March span 2 days in 2024 but 1 in 2023."
  - q: "How is age in years, months and days calculated?"
    a: "By borrowing, like column subtraction. Someone born on 15 March 1990 is, on 20 December 2026, exactly 36 years, 9 months and 5 days old — 13,429 days in total. When the current day number is smaller than the birth day number, borrow a month: born 25 December 1990, on 20 December 2026 the age is 35 years, 11 months and 25 days, borrowing November's 30 days. An age calculator applies this automatically."
  - q: "What is the difference between calendar days and business days?"
    a: "Calendar days count every day; business (working) days count only weekdays, often excluding public holidays. From 20 December 2026 to 1 January 2027 is 12 calendar days but only 10 weekdays — fewer once Christmas Day and New Year's Day are removed. Contracts and delivery estimates specify one or the other, so check which applies."
---

"How many days until…?" is among the most common questions people search for, and among the easiest to answer wrong by one. The calendar is irregular by design: months run 28 to 31 days, February gains a day in leap years, and conventions differ on whether both endpoints count. This guide explains how a date calculator works, where the pitfalls hide, and how to choose the right calculation for your question.

## Days between dates: difference vs inclusive count

The core operation is subtraction. Pick two dates and count the steps from one to the other:

<p class="formula-block">Days between = later date − earlier date; inclusive count = days between + 1</p>

From **1 January 2026 to 20 December 2026** the difference is **353 days**; counting both endpoints gives **354**. Neither is wrong — they answer different questions. Deadlines, interest and age use the difference; "how many days does the festival run, including first and last day?" uses the inclusive count. Hotel nights trap many people: 20 December to 1 January is 12 nights, though the stay touches 13 calendar dates. The [Date Difference Calculator](/date/date-difference-calculator/) reports both figures.

Sanity check: the same date a year apart is 365 days, or 366 when a 29 February falls between — 1 January 2024 to 1 January 2025 is 366 days.

## Leap years: the 29 February effect

Earth takes about 365.2422 days to orbit the Sun, so a plain 365-day calendar would drift by roughly a day every four years. The Gregorian calendar fixes this with a leap day, using a rule slightly subtler than "every four years":

- A year divisible by 4 is a leap year (2024, 2028).
- Except years divisible by 100, which are not (1900, 2100).
- Unless also divisible by 400, which are leap years again (2000).

From **28 February 2024 to 1 March 2024 is 2 days**, because 29 February sits between; the same dates in **2023 give 1 day**. People born on 29 February feel this directly — their birthday occurs only in leap years, and legal age thresholds in other years vary by jurisdiction.

## Age calculation: years, months and days

Age looks simple until you need it exactly. The standard method mirrors column subtraction, borrowing from the next unit when needed:

- Born **15 March 1990**, on **20 December 2026**: 2026 − 1990 = 36 years, December − March = 9 months, 20 − 15 = 5 days. Age: **36 years, 9 months, 5 days**, or 13,429 days in total.
- Born **25 December 1990**, on **20 December 2026**: the day subtraction (20 − 25) goes negative, so borrow one month. November has 30 days, giving 20 + 30 − 25 = 25 days, and the months drop from 12 to 11. Age: **35 years, 11 months, 25 days** — five days short of turning 36.

Borrowing is where manual age maths slips, especially across February. The [Age Calculator](/date/age-calculator/) handles it and also reports total months, weeks and days. Note that "age at last birthday", what most forms want, is just completed years — 35 in the second example.

## Countdowns, time zones and daylight saving

A countdown to a date is just the difference; a countdown to a moment — midnight on New Year's Day, a flight departure — also depends on where you are. From **20 December 2026 to 1 January 2027 is 12 days**, but exact hours remaining depend on your time zone: midnight reaches Auckland long before London or New York. For events in another city, convert the target time first with the [Time Zone Converter](/date/time-zone-converter/), then count down with the [Countdown Calculator](/date/countdown-calculator/).

Daylight saving adds a twist: the spring-forward day is 23 hours, the fall-back day 25. So "7 days from now at 9 a.m." and "168 hours from now" can land an hour apart across a clock change. For anything precise, count in absolute time, not calendar days.

## Business days vs calendar days

Contracts, shipping estimates and notice periods often count **business days**: Monday to Friday, excluding public holidays. From 20 December 2026 (a Sunday) to 1 January 2027 (a Friday) is 12 calendar days, but only **10 weekdays** fall after the start date up to and including 1 January — and Christmas Day and New Year's Day, both Fridays here, are holidays in many countries, reducing working days further.

Two questions decide any such calculation: does counting start on the next working day, and whose holiday calendar applies? A "5 business days" promise made before a holiday weekend can mean well over a calendar week. The [Working Days Calculator](/date/working-days-calculator/) counts the weekdays; allow for local holidays on top.

## Adding months: the 31 January problem

Adding days is unambiguous; adding months is not. What is **31 January plus one month**? February 2026 has 28 days, so no 31 February exists. Conventions differ: clamp to 28 February, or overflow to 3 March (31 − 28 days past February's end). Most calendar apps clamp, but contracts and billing cycles may do either — and repeated clamping drifts: 31 January → 28 February → 28 March, never returning to the 31st.

The same applies to 31 March plus a month (30 April) and anniversaries of 29 February. For subscriptions, rent and legal notice periods, confirm which convention applies; three days can matter.

## Choosing the right calculation

Match the tool to the question: the [Date Calculator](/date/date-calculator/) for adding or subtracting days, weeks, months and years from a start date (with month-end clamping) or counting days between dates, date difference for "how many days between" plus one if both endpoints count, age when years, months and days all matter, countdown for future events (converting time zones first), and working days when a contract says so. Verify month-end overflow whenever months are added. With those distinctions clear, the calendar's irregularities become simple arithmetic.

## Sources

The calendar rules and time references above follow these sources:

- [timeanddate.com](https://www.timeanddate.com/) — calendar, leap-year, time-zone and daylight-saving references.
- [National Institute of Standards and Technology (NIST)](https://www.nist.gov/) — official U.S. timekeeping and calendar standards.
- [Time.gov](https://www.time.gov/) — official U.S. time service run by NIST.
