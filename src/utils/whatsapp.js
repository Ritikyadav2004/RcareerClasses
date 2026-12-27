import { institute } from '../data/institute';

/**
 * Builds a prefilled WhatsApp URL for admission or course enquiries.
 */
export function buildWhatsAppUrl({
  studentName = '',
  parentName = '',
  mobile = '',
  studentClass = '',
  board = '',
  medium = '',
  message = '',
  courseName = '',
} = {}) {
  const lines = ['Hello R. Career Classes, I would like to enquire about admission.'];

  if (courseName) lines.push(`Program: ${courseName}`);
  if (studentName) lines.push(`Student Name: ${studentName}`);
  if (parentName) lines.push(`Parent/Guardian Name: ${parentName}`);
  if (mobile) lines.push(`Mobile Number: ${mobile}`);
  if (studentClass) lines.push(`Class: ${studentClass}`);
  if (board) lines.push(`Board: ${board}`);
  if (medium) lines.push(`Medium: ${medium}`);
  if (message) lines.push(`Message: ${message}`);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${institute.whatsappNumber}?text=${text}`;
}
