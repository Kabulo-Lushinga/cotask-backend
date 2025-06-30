import PDFDocument from 'pdfkit';
import getStream from 'get-stream';

export const generateTaskPDF = async (tasks = [], title = 'Task Report') => {
  const doc = new PDFDocument();
  let buffers = [];

  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {});

  // Header
  doc.fontSize(20).text(title, { align: 'center' }).moveDown();

  // Task Table
  tasks.forEach((task, index) => {
    doc
      .fontSize(11)
      .text(`${index + 1}. ${task.title} [${task.status}]`, { continued: true })
      .text(` - Assigned to: ${task.assigned_to || 'N/A'}`);
  });

  doc.end();
  return await getStream.buffer(doc);
};
