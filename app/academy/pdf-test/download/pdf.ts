// One generated page with a receipt reference. No file in the public directory.
export function guide(reference:string) {
  const lines=[
    "0.98 0.83 0.07 rg 0 705 595 137 re f 0 g",
    "BT /F 14 Tf 48 790 Td (LTC ACADEMY    /    GUIDE TEST    01) Tj ET",
    "BT /F 34 Tf 48 735 Td (Écouter un mix) Tj ET",
    ...[
      "01    Le niveau",
      "Baisse le volume. Entends-tu encore la voix et la caisse claire ?",
      "Note ce qui disparaît en premier.",
      "02    L'espace",
      "Passe en mono et repère les instruments qui perdent leur place.",
      "Compare ensuite au casque, à volume constant.",
      "03    Le retour",
      "Choisis un passage de dix secondes. Note le minutage,",
      "le problème entendu et une seule correction à essayer.",
      "EXEMPLAIRE DE DÉMONSTRATION    /    "+reference
    ].map((text,i)=>"BT /F "+(i%3===0 && i<9?20:13)+" Tf 48 "+(635-42*i-30*Math.floor(i/3))+" Td ("+text+") Tj ET")
  ].join("\n")+"\n";
  const objects=[
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Length "+lines.length+" >>\nstream\n"+lines+"endstream"
  ];
  let pdf="%PDF-1.4\n",xref="xref\n0 6\n0000000000 65535 f \n";
  objects.forEach((obj,i)=>{
    xref+=String(pdf.length).padStart(10,"0")+" 00000 n \n";
    pdf+=(i+1)+" 0 obj\n"+obj+"\nendobj\n";
  });
  return Buffer.from(pdf+xref+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+pdf.length+"\n%%EOF\n","latin1");
}
