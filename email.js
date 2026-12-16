export function confirmationEmail({ patient, slot }) {
  return {
    to: patient.email,
    subject: "Your Northgate Physio appointment",
    text: `Hi ${patient.name}, you are booked for ${slot}. Reply to this email if you need to change it.`,
  };
}
