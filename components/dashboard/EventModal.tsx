"use client";

import { FC, useEffect } from "react";
import { createPortal } from "react-dom";
import { CalendarEvent } from "./Calendar";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: CalendarEvent | null;
}

const EventModal: FC<EventModalProps> = ({ isOpen, onClose, event }) => {
  // ESC key close
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg"
        onClick={(e) => e.stopPropagation()} // prevent close on modal click
      >
        <h3 className="text-2xl font-bold mb-2 text-gray-900">{event.title}</h3>
        <p className="text-sm text-gray-500 mb-4">Date: {event.date}</p>
        <hr></hr>
        <p className="text-lg font-bold mb-2 mt-2 text-gray-900">Description: </p>
        <p className="text-gray-700">{event.content}</p>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default EventModal;
