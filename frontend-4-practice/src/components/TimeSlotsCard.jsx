export default function TimeSlotsCard({
  slots,
  loading,
  error,
  selectedTime,
  onSelectSlot,
}) {
  return (
    <section className="slots-card" aria-label="Доступное время">
      <h2 className="slots-card__title">Доступное время</h2>

      {loading && <p className="slots-card__status">Загрузка слотов...</p>}

      {!loading && error && (
        <p className="slots-card__status slots-card__status--error">
          Не удалось загрузить слоты: {error}
        </p>
      )}

      {!loading && !error && (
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
      )}
    </section>
  );
}