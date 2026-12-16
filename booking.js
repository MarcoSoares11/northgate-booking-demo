import { confirmationEmail } from "./email.js";

const bookings = [];

// TODO: stop two patients booking the same slot
export async function book(patient, slot, sendEmail) {
  const booking = { id: bookings.length + 1, patient, slot };
  bookings.push(booking);
  await sendEmail(confirmationEmail(booking));
  return booking;
}
