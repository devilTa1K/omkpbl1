function generateCertificate(courseName) {
  const userName = prompt("Enter your name for the certificate:");
  const doc = new jsPDF();

  doc.setFont("helvetica", "normal");
  doc.setFontSize(18);
  doc.text("Certificate of Completion", 20, 30);
  
  doc.setFontSize(14);
  doc.text(`This is to certify that`, 20, 50);
  doc.text(`${userName}`, 20, 60);
  doc.text(`has successfully completed the course:`, 20, 70);
  doc.text(courseName, 20, 80);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 100);

  doc.save(`${userName}_${courseName}_Certificate.pdf`);
}function generateCertificate() {
  const doc = new jspdf.jsPDF();
  doc.text(`Certificate of Completion`, 50, 40);
  doc.text(`Awarded to: ${username}`, 50, 60);
  doc.save(`${username}_certificate.pdf`);
}

