export default function TimeSlotsCard({ slots, selectedTime, onSelectSlot }) {
  return (
    <section className="slots-card" aria-label="Доступное время">
      <h2 className="slots-card__title">Доступное время</h2>
      <div className="slots-grid">
        {slots.map((slot) => {
          if (!slot.available) {
            return (
              <button
                key={slot.time}
                type="button"
                className="time-slot time-slot--busy"
                disabled
              >
                <span className="time-slot__time">{slot.time}</span>
                <span className="time-slot__status">Занято</span>
              </button>
            );
          }

          const cls =
            selectedTime === slot.time
              ? "time-slot time-slot--selected"
              : "time-slot time-slot--available";

          return (
            <button
              key={slot.time}
              type="button"
              className={cls}
              onClick={() => onSelectSlot(slot.time)}
            >
              {slot.time}
            </button>
          );
        })}
      </div>
    </section>
  );
}