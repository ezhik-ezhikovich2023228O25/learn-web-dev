export default function SummaryBar({ summaryText, onNextStep }) {
  return (
    <section className="summary-bar" aria-label="Выбранная запись">
      <p className="summary-bar__info">{summaryText}</p>
      <button type="button" className="primary-btn" onClick={onNextStep}>
        Далее →
      </button>
    </section>
  );
}