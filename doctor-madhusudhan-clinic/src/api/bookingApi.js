// src/api/bookingApi.js

// Mock Data for Available Slots
// Represents daily available slots. In a real app, this would come from your DB.
const mockDailySlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];
  
  // Stores booked appointments. In a real app, this would be your database.
  // Format: { 'YYYY-MM-DD': ['HH:MM', 'HH:MM'] }
  const bookedSlots = {
    // Example pre-booked slots
    '2025-01-01': ['09:00', '10:00'],
    '2025-01-02': ['14:30'],
  };
  
  /**
   * Simulates fetching available slots for a given date.
   * @param {Date} date - The date to check for.
   * @returns {Promise<string[]>} A promise that resolves to an array of available time strings (e.g., "09:00").
   */
  export const getAvailableSlots = async (date) => {
    return new Promise((resolve) => {
      setTimeout(() => { // Simulate network delay
        const dateString = date.toISOString().split('T')[0]; // YYYY-MM-DD
        const bookedOnThisDate = bookedSlots[dateString] || [];
  
        const available = mockDailySlots.filter(
          (slot) => !bookedOnThisDate.includes(slot)
        );
        resolve(available);
      }, 500);
    });
  };
  
  /**
   * Simulates booking an appointment.
   * @param {object} appointmentDetails - Details including date, time, patient name, etc.
   * @returns {Promise<object>} A promise that resolves to a confirmation object or rejects on failure.
   */
  export const bookAppointment = async (appointmentDetails) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => { // Simulate network delay
        const dateString = appointmentDetails.date.toISOString().split('T')[0]; // YYYY-MM-DD
        const timeSlot = appointmentDetails.time;
  
        if (!mockDailySlots.includes(timeSlot)) {
          return reject({ message: 'Invalid time slot selected.' });
        }
  
        bookedSlots[dateString] = bookedSlots[dateString] || [];
        if (bookedSlots[dateString].includes(timeSlot)) {
          return reject({ message: 'This slot is already booked.' });
        }
  
        bookedSlots[dateString].push(timeSlot);
        console.log('Booked Slots after new booking:', bookedSlots);
  
        resolve({
          success: true,
          message: 'Appointment booked successfully!',
          details: appointmentDetails,
        });
      }, 1000);
    });
  };
  
  /**
   * (Doctor's Internal API - Not for this public frontend directly)
   * Simulates marking an appointment as complete, potentially making the slot available again
   * or just changing its status. For this app, once booked & completed, the slot is generally
   * considered *used* for that specific instance and not immediately re-bookable.
   * If you truly want it to become available *again on the same day*, you would remove it
   * from the `bookedSlots` array for that date.
   * For now, this is just a placeholder.
   */
  export const markAppointmentComplete = async (date, time) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const dateString = date.toISOString().split('T')[0];
        if (bookedSlots[dateString]) {
          // Find and remove the slot if it exists. This makes it re-available immediately.
          // If you don't want it re-available, simply log or update a 'status' field in your DB
          // without removing it from bookedSlots for that date.
          const initialLength = bookedSlots[dateString].length;
          bookedSlots[dateString] = bookedSlots[dateString].filter(slot => slot !== time);
          if (bookedSlots[dateString].length < initialLength) {
            console.log(`Slot ${time} on ${dateString} marked as complete and made available.`);
          } else {
            console.log(`Slot ${time} on ${dateString} was not found or already completed.`);
          }
        }
        resolve({ success: true, message: 'Appointment status updated.' });
      }, 500);
    });
  };