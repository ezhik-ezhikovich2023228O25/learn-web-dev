// Данные

const SLOTS_DATA = [
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "13:00", available: false },
  { time: "14:00", available: true },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
];

const MONTHS_NOMINATIVE = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const DAYS_OF_WEEK = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];

const MASTER_NAME = "Дмитрий";

const now = new Date();
const TODAY = {
  day: now.getDate(),
  month: now.getMonth(),
  year: now.getFullYear(),
};

// Состояния

const state = {
  currentMonth: TODAY.month,
  currentYear: TODAY.year,
  selectedDay: TODAY.day,
  selectedMonth: TODAY.month,
  selectedYear: TODAY.year,
  selectedTime: null,
  slots: SLOTS_DATA.map((slot) => ({ ...slot })),
};

// Функции

function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = offset - 1; i >= 0; i--) {
    cells.push({ day: prevMonthLastDay - i, otherMonth: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, otherMonth: false });
  }
  const totalCells = Math.ceil(cells.length / 7) * 7;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({ day: nextDay, otherMonth: true });
    nextDay++;
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

function isPastDate(day, month, year, today) {
  if (year !== today.year) return year < today.year;
  if (month !== today.month) return month < today.month;
  return day < today.day;
}

// Отрисовка

function renderCalendar() {
  const monthEl = document.getElementById("calendarMonth");
  const gridEl = document.getElementById("calendarGrid");

  monthEl.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;

  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
  let html = "";

  for (const week of weeks) {
    for (const cell of week) {
      const disabled =
        cell.otherMonth ||
        isPastDate(cell.day, state.currentMonth, state.currentYear, TODAY);

      const isSelected =
        !cell.otherMonth &&
        cell.day === state.selectedDay &&
        state.currentMonth === state.selectedMonth &&
        state.currentYear === state.selectedYear;

      let cls = "day-cell";
      if (disabled) {
        cls += " day-cell--disabled";
      } else if (isSelected) {
        cls += " day-cell--selected";
      } else {
        cls += " day-cell--available";
      }

      html += `<button type="button" class="${cls}" data-day="${cell.day}" ${disabled ? "disabled" : ""}>${cell.day}</button>`;
    }
  }

  gridEl.innerHTML = html;

  gridEl.querySelectorAll(".day-cell:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", onDayClick);
  });
}

function renderSlots() {
  const slotsEl = document.getElementById("slotsGrid");
  let html = "";

  for (const slot of state.slots) {
    if (!slot.available) {
      html += `
        <button type="button" class="time-slot time-slot--busy" disabled>
          <span class="time-slot__time">${slot.time}</span>
          <span class="time-slot__status">Занято</span>
        </button>
      `;
    } else {
      const cls =
        state.selectedTime === slot.time
          ? "time-slot time-slot--selected"
          : "time-slot time-slot--available";

      html += `<button type="button" class="${cls}" data-time="${slot.time}">${slot.time}</button>`;
    }
  }

  slotsEl.innerHTML = html;

  slotsEl.querySelectorAll(".time-slot:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", onSlotClick);
  });
}

function updateBottomBar() {
  const infoEl = document.getElementById("summaryInfo");
  const dateObj = new Date(
    state.selectedYear,
    state.selectedMonth,
    state.selectedDay
  );
  const weekDay = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[state.selectedMonth];
  const timeText = state.selectedTime ? ` • ${state.selectedTime}` : "";

  infoEl.textContent = `Выбрано: ${weekDay}, ${state.selectedDay} ${monthName} ${state.selectedYear}${timeText} • ${MASTER_NAME}`;
}

function onDayClick(event) {
  const btn = event.currentTarget;
  state.selectedDay = Number(btn.dataset.day);
  state.selectedMonth = state.currentMonth;
  state.selectedYear = state.currentYear;
  state.selectedTime = null;
  state.slots = SLOTS_DATA.map((slot) => ({ ...slot }));

  renderCalendar();
  renderSlots();
  updateBottomBar();
}

function onSlotClick(event) {
  state.selectedTime = event.currentTarget.dataset.time;
  renderSlots();
  updateBottomBar();
}

function setupMonthNav() {
  document.getElementById("prevMonthBtn").addEventListener("click", () => {
    if (state.currentMonth === 0) {
      state.currentMonth = 11;
      state.currentYear -= 1;
    } else {
      state.currentMonth -= 1;
    }
    renderCalendar();
  });

  document.getElementById("nextMonthBtn").addEventListener("click", () => {
    if (state.currentMonth === 11) {
      state.currentMonth = 0;
      state.currentYear += 1;
    } else {
      state.currentMonth += 1;
    }
    renderCalendar();
  });
}

function setupNextButton() {
  document.getElementById("nextStepBtn").addEventListener("click", () => {
    if (!state.selectedTime) {
      alert("Выберите время.");
      return;
    }
    localStorage.setItem(
      "kult-booking",
      JSON.stringify({
        master: MASTER_NAME,
        day: state.selectedDay,
        month: state.selectedMonth,
        year: state.selectedYear,
        time: state.selectedTime,
      })
    );
  });
}

// Инициализация

function init() {
  const firstFree = state.slots.find((s) => s.available);
  state.selectedTime = firstFree ? firstFree.time : null;

  renderCalendar();
  renderSlots();
  updateBottomBar();
  setupMonthNav();
  setupNextButton();
}

document.addEventListener("DOMContentLoaded", init);