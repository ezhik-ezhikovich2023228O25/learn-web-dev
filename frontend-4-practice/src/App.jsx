import { useEffect, useState } from "react";
import "./styles/booking.css";
import { fetchToday, fetchSlots } from "./api";
import { MONTHS_GENITIVE, DAYS_OF_WEEK, STEPS, MASTER_NAME } from "./data/booking";
import Header from "./components/Header";
import StepperBar from "./components/StepperBar";
import CalendarCard from "./components/CalendarCard";
import TimeSlotsCard from "./components/TimeSlotsCard";
import SummaryBar from "./components/SummaryBar";
import Footer from "./components/Footer";

export default function App() {
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);

  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadToday() {
      try {
        setTodayLoading(true);
        setTodayError(null);
        const serverToday = await fetchToday();
        if (cancelled) return;

        setToday(serverToday);
        setCurrentMonth(serverToday.month);
        setCurrentYear(serverToday.year);
        setSelectedDay(serverToday.day);
        setSelectedMonth(serverToday.month);
        setSelectedYear(serverToday.year);
      } catch (err) {
        if (!cancelled) {
          setTodayError(err.message || "Ошибка загрузки даты");
        }
      } finally {
        if (!cancelled) {
          setTodayLoading(false);
        }
      }
    }

    loadToday();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (selectedDay === null || selectedMonth === null || selectedYear === null) {
      return;
    }

    let cancelled = false;
    const targetDate = {
      day: selectedDay,
      month: selectedMonth,
      year: selectedYear,
    };

    async function loadSlots() {
      try {
        setSlotsLoading(true);
        setSlotsError(null);
        const result = await fetchSlots(targetDate);
        if (cancelled) return;

        const resDate = result.date;
        const isCurrentSelection =
          resDate &&
          resDate.day === selectedDay &&
          resDate.month === selectedMonth &&
          resDate.year === selectedYear;

        if (!isCurrentSelection) return;

        const nextSlots = result.slots || [];
        setSlots(nextSlots);
        const firstFree = nextSlots.find((s) => s.available);
        setSelectedTime(firstFree ? firstFree.time : null);
      } catch (err) {
        if (!cancelled) {
          setSlotsError(err.message || "Ошибка загрузки слотов");
          setSlots([]);
          setSelectedTime(null);
        }
      } finally {
        if (!cancelled) {
          setSlotsLoading(false);
        }
      }
    }

    loadSlots();

    return () => {
      cancelled = true;
    };
  }, [selectedDay, selectedMonth, selectedYear]);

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

  if (todayLoading) {
    return (
      <div className="page">
        <Header />
        <main className="booking-main" id="top">
          <div className="container booking-main__inner">
            <p className="page-status">Загрузка...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (todayError || !today) {
    return (
      <div className="page">
        <Header />
        <main className="booking-main" id="top">
          <div className="container booking-main__inner">
            <p className="page-status page-status--error">
              Ошибка загрузки данных: {todayError || "неизвестная ошибка"}
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const selectedDateObj = new Date(selectedYear, selectedMonth, selectedDay);
  const weekDayName = DAYS_OF_WEEK[selectedDateObj.getDay()];
  const monthGenitiveName = MONTHS_GENITIVE[selectedMonth];
  const summaryText = `Выбрано: ${weekDayName}, ${selectedDay} ${monthGenitiveName} ${selectedYear}${
    selectedTime ? ` • ${selectedTime}` : ""
  } • ${MASTER_NAME}`;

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
              loading={slotsLoading}
              error={slotsError}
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