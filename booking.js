import { confirmationEmail } from "./email.js";

const bookings = [];

export async function book(patient, slot, sendEmail) {
  const booking = { id: bookings.length + 1, patient, slot };
  bookings.push(booking);
  await sendEmail(confirmationEmail(booking));
  return booking;
}
