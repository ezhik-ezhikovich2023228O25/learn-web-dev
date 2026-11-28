import { MONTHS_NOMINATIVE, WEEKDAYS_SHORT } from "../data/booking";
import { buildCalendarGrid, isPastDate } from "../utils/date";

export default function CalendarCard({
  currentMonth,
  currentYear,
  selectedDay,
  selectedMonth,
  selectedYear,
  today,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
}) {
  const weeks = buildCalendarGrid(currentYear, currentMonth);
  const flatCells = weeks.flat();

  return (
    <section className="calendar-card" aria-label="Календарь">
      <div className="calendar-card__top">
        <h2 className="calendar-card__month">
          {MONTHS_NOMINATIVE[currentMonth]} {currentYear}
        </h2>
        <div className="calendar-card__controls">
          <button
            type="button"
            className="month-nav-btn"
            aria-label="Предыдущий месяц"
            onClick={onPrevMonth}
          >
            ‹
          </button>
          <button
            type="button"
            className="month-nav-btn"
            aria-label="Следующий месяц"
            onClick={onNextMonth}
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar-weekdays" aria-hidden="true">
        {WEEKDAYS_SHORT.map((dayLabel) => (
          <span key={dayLabel} className="calendar-weekdays__item">
            {dayLabel}
          </span>
        ))}
      </div>

      <div className="calendar-grid">
        {flatCells.map((cell, cellIndex) => {
          const disabled =
            cell.otherMonth || isPastDate(cell.day, currentMonth, currentYear, today);

          const isSelected =
            !cell.otherMonth &&
            cell.day === selectedDay &&
            currentMonth === selectedMonth &&
            currentYear === selectedYear;

          let cls = "day-cell";
          if (disabled) {
            cls += " day-cell--disabled";
          } else if (isSelected) {
            cls += " day-cell--selected";
          } else {
            cls += " day-cell--available";
          }

          return (
            <button
              key={cellIndex}
              type="button"
              className={cls}
              disabled={disabled}
              onClick={() => onSelectDay(cell.day)}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </section>
  );
}