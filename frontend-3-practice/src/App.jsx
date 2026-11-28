import { useState } from "react";
import "./styles/booking.css";
import {
  SLOTS_DATA,
  MONTHS_GENITIVE,
  DAYS_OF_WEEK,
  STEPS,
  MASTER_NAME,
} from "./data/booking";
import { getToday } from "./utils/date";
import Header from "./components/Header";
import StepperBar from "./components/StepperBar";
import CalendarCard from "./components/CalendarCard";
import TimeSlotsCard from "./components/TimeSlotsCard";
import SummaryBar from "./components/SummaryBar";
import Footer from "./components/Footer";

const today = getToday();

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(today.month);
  const [currentYear, setCurrentYear] = useState(today.year);

  const [selectedDay, setSelectedDay] = useState(today.day);
  const [selectedMonth, setSelectedMonth] = useState(today.month);
  const [selectedYear, setSelectedYear] = useState(today.year);

  const [slots, setSlots] = useState(() => SLOTS_DATA.map((slot) => ({ ...slot })));
  const [selectedTime, setSelectedTime] = useState(() => {
    const firstFree = SLOTS_DATA.find((s) => s.available);
    return firstFree ? firstFree.time : null;
  });

  const selectedDateObj = new Date(selectedYear, selectedMonth, selectedDay);
  const weekDayName = DAYS_OF_WEEK[selectedDateObj.getDay()];
  const monthGenitiveName = MONTHS_GENITIVE[selectedMonth];
  const summaryText = `Выбрано: ${weekDayName}, ${selectedDay} ${monthGenitiveName} ${selectedYear}${
    selectedTime ? ` • ${selectedTime}` : ""
  } • ${MASTER_NAME}`;

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }

  function handleSelectDay(day) {
    setSelectedDay(day);
    setSelectedMonth(currentMonth);
    setSelectedYear(currentYear);
    setSelectedTime(null);
    setSlots(SLOTS_DATA.map((slot) => ({ ...slot })));
  }

  function handleSelectSlot(time) {
    setSelectedTime(time);
  }

  function handleNextStep() {
    if (!selectedTime) {
      alert("Выберите время.");
      return;
    }
    localStorage.setItem(
      "kult-booking",
      JSON.stringify({
        master: MASTER_NAME,
        day: selectedDay,
        month: selectedMonth,
        year: selectedYear,
        time: selectedTime,
      })
    );
  }

  return (
    <div className="page">
      <Header />
      <StepperBar steps={STEPS} />

      <main className="booking-main" id="top">
        <div className="container booking-main__inner">
          <div className="booking-heading">
            <a href="#prev-step" className="back-link">← Назад</a>
            <h1 className="page-title">Выберите дату и время</h1>
          </div>

          <div className="picker-layout">
            <CalendarCard
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedDay={selectedDay}
              selectedMonth={selectedMonth}
              selectedYear={selectedYear}
              today={today}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onSelectDay={handleSelectDay}
            />

            <TimeSlotsCard
              slots={slots}
              selectedTime={selectedTime}
              onSelectSlot={handleSelectSlot}
            />
          </div>

          <SummaryBar summaryText={summaryText} onNextStep={handleNextStep} />
        </div>
      </main>

      <Footer />
    </div>
  );
}