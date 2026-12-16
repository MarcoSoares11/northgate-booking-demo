const bookings = [];

export function book(patient, slot) {
  const booking = { id: bookings.length + 1, patient, slot };
  bookings.push(booking);
  return booking;
}
