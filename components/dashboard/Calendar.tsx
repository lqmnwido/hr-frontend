"use client";

import { FC, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import EventModal from './EventModal';

export interface CalendarEvent {
  date: string; // YYYY-MM-DD format
  title: string;
  content: string;
}

interface CalendarProps {
  className?: string;
  events?: CalendarEvent[];
}

const truncateWords = (text: string, maxWords: number) => {
  const words = text.split(' ');
  if (words.length > maxWords) {
    return words.slice(0, maxWords).join(' ') + '...';
  }
  return text;
};

const Calendar: FC<CalendarProps> = ({ className, events = [] }) => {
  const [date, setDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const openModal = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const month = date.getMonth();
  const year = date.getFullYear();
  const totalDays = daysInMonth(month, year);
  const startDay = firstDayOfMonth(month, year);
  
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: startDay });

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const prevMonth = () => {
    setDate(new Date(year, month - 1, 1));
  }

  const nextMonth = () => {
    setDate(new Date(year, month + 1, 1));
  }

  const getEventsForDay = (day: number) => {
    const formattedDay = String(day).padStart(2, '0');
    const formattedMonth = String(month + 1).padStart(2, '0'); // month is 0-indexed
    const today = `${year}-${formattedMonth}-${formattedDay}`;
    return events.filter(event => event.date === today);
  };

  return (
    <>
      <div className={clsx("bg-white p-6 rounded-lg shadow-md h-96 flex flex-col", className)}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">{monthNames[month]} {year}</h3>
          <div className="flex space-x-2">
            <button onClick={prevMonth} className="p-1 rounded-full hover:bg-gray-100">
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            </button>
            <button onClick={nextMonth} className="p-1 rounded-full hover:bg-gray-100">
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs sm:text-sm text-gray-800 flex-grow">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="font-semibold text-gray-800">{day}</div>
          ))}
          {emptyDays.map((_, i) => <div key={`empty-${i}`}></div>)}
          {days.map(day => {
            const dayEvents = getEventsForDay(day);
            const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();

            return (
              <div 
                key={day} 
                className={clsx("py-1 rounded-md flex flex-col items-center justify-start text-left relative", {
                  "bg-indigo-600 text-white": isToday,
                  "hover:bg-gray-100 cursor-pointer": !isToday,
                })}
              >
                <span className={clsx("w-full text-center", { "text-white": isToday })}>{day}</span>
                <div className="mt-1 w-full space-y-1">
                  {dayEvents.map(event => (
                    <span 
                      key={event.title}
                      onClick={() => openModal(event)}
                      className={clsx("text-xs block w-full text-center px-1 rounded-md truncate", {
                        "bg-white text-indigo-600": isToday,
                        "bg-indigo-100 text-indigo-800": !isToday,
                      })}
                    >
                      {truncateWords(event.title, 3)}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <EventModal isOpen={isModalOpen} onClose={closeModal} event={selectedEvent} />
    </>
  );
};

export default Calendar;
