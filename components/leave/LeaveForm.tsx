"use client";

import { FC } from 'react';

interface LeaveFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const LeaveForm: FC<LeaveFormProps> = ({ isOpen, onClose }) => {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
        <h3 className="text-xl font-bold mb-4">Apply for Leave</h3>
        <form>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="leaveType" className="block text-sm font-medium text-gray-700">Leave Type</label>
              <select id="leaveType" className="w-full px-3 py-2 mt-1 border rounded-md">
                <option>Annual</option>
                <option>Sick</option>
                <option>Unpaid</option>
              </select>
            </div>
            <div></div>
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
              <input type="date" id="startDate" className="w-full px-3 py-2 mt-1 border rounded-md" />
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">End Date</label>
              <input type="date" id="endDate" className="w-full px-3 py-2 mt-1 border rounded-md" />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Reason</label>
            <textarea id="reason" rows={3} className="w-full px-3 py-2 mt-1 border rounded-md"></textarea>
          </div>
          <div className="mt-6 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeaveForm;
