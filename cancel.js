export function cancel(bookings, id) {
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) return false;
  bookings.splice(index, 1);
  return true;
}
// Still to do: add the button to the patient page
