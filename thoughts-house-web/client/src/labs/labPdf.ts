type Report = {
  ar: boolean;
  title: string;
  inputs: [string, string][];
  metrics: [string, string][];
  note: string;
};

// Keep the browser's Arabic shaping and bidi layout in every PDF reader.
async function asPdf(canvas: HTMLCanvasElement): Promise<Blob> {
  const jpg = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("JPEG encoding failed")), "image/jpeg", .95)
  );
  const chunks: BlobPart[] = [];
  const offsets = ["0000000000 65535 f \n"];
  let size = 0;
  const append = (value: string | Blob) => {
    const block = typeof value === "string" ? new Blob([value]) : value;
    chunks.push(block);
    size += block.size;
  };
  const object = (body: string, stream?: Blob) => {
    const id = offsets.length;
    offsets.push(String(size).padStart(10, "0") + " 00000 n \n");
    append(id + " 0 obj\n<< " + body);
    if (stream) {
      append(" /Length " + stream.size + " >>\nstream\n");
      append(stream);
      append("\nendstream");
    } else append(" >>");
    append("\nendobj\n");
  };
  append("%PDF-1.4\n%ÿÿÿÿ\n");
  object("/Type /Catalog /Pages 2 0 R");
  object("/Type /Pages /Kids [3 0 R] /Count 1");
  object("/Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /PageArt 4 0 R >> >> /Contents 5 0 R");
  object("/Type /XObject /Subtype /Image /Width " + canvas.width + " /Height " + canvas.height +
    " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode", jpg);
  object("", new Blob(["q 595 0 0 842 0 0 cm /PageArt Do Q"]));
  const xref = size;
  append("xref\n0 " + offsets.length + "\n" + offsets.join("") +
    "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
  return new Blob(chunks, { type: "application/pdf" });
}

export async function downloadReport(data: Report): Promise<void> {
  const { ar, title, inputs, metrics, note } = data;
  const logo = new Image();
  logo.src = "/images/logo-192.png";
  const family = ar ? "Cairo, sans-serif" : "Montserrat, sans-serif";
  await Promise.all([logo.decode(), ...[500, 700].map(w =>
    document.fonts.load(w + " 16px " + family, title + (ar ? " تقرير TH" : " Report TH"))
  )]);
  const canvas = document.createElement("canvas");
  canvas.width = 1588;
  canvas.height = 2246;
  const c = canvas.getContext("2d");
  if (!c) throw new Error("Canvas unavailable");
  c.scale(2, 2);
  const navy = "#0B2850", blue = "#0868BD", muted = "#415C76";
  const rect = (x: number, y: number, w: number, h: number, color: string, r = 0) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  const write = (s: string, x: number, y: number, width: number, px: number,
    color = navy, weight = 700, right = ar, rtl = ar) => {
    c.direction = rtl ? "rtl" : "ltr";
    c.textAlign = right ? "right" : "left";
    c.font = weight + " " + px + "px " + family;
    c.fillStyle = color;
    c.fillText(s, right ? x + width : x, y, width);
  };
  const today = new Date();
  const day = new Intl.DateTimeFormat(ar ? "ar-SA-u-ca-gregory" : "en-GB",
    { dateStyle: "long", timeZone: "Asia/Riyadh" }).format(today);
  rect(0, 0, 794, 1123, "#fff");
  rect(0, 0, 794, 6, blue);
  const ratio = Math.min(76 / logo.naturalWidth, 76 / logo.naturalHeight);
  const w = logo.naturalWidth * ratio, h = logo.naturalHeight * ratio;
  c.drawImage(logo, ar ? 746 - w : 48, 62 - h / 2, w, h);
  write(ar ? "بيت الأفكار" : "Thoughts House", 136, 56, 522, 20);
  write("TH LABS", 136, 82, 522, 13, blue, 700, ar, false);
  write(day, 48, 65, 698, 15, muted, 500, !ar);
  rect(44, 118, 706, 124, navy, 18);
  c.save();
  if (ar) { c.translate(794, 0); c.scale(-1, 1); }
  const nodes = [[560, 162], [601, 202], [647, 150], [701, 182], [669, 224], [733, 143]];
  for (const [x, y] of nodes) {
    for (const [u, v] of nodes) if (u > x && Math.hypot(x - u, y - v) < 90) {
      c.strokeStyle = "#2B719F";
      c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke();
    }
    rect(x - 3, y - 3, 6, 6, "#47CFF3", 3);
  }
  c.restore();
  write(ar ? "تقدير أولي للاحتياجات" : "Planning estimate", ar ? 268 : 70, 161, 456, 15, "#66DAFF");
  write(title, ar ? 268 : 70, 207, 456, 28, "#fff");
  write(ar ? "النتائج التقديرية" : "Estimated results", 48, 288, 698, 20);
  metrics.forEach(([key, value], i) => {
    const x = (i % 2 === 0) === ar ? 404 : 44;
    const y = 308 + Math.floor(i / 2) * 106;
    rect(x, y, 346, 94, "#EDF7FF", 14);
    write(key, x + 17, y + 31, 312, 15, muted, 500);
    write(value, x + 17, y + 70, 312, 23, blue);
  });
  const top = 338 + Math.ceil(metrics.length / 2) * 106;
  write(ar ? "مدخلات الحساب" : "Planning inputs", 48, top, 698, 20);
  inputs.forEach(([key, value], i) => {
    const y = top + 23 + i * 42;
    rect(48, y, 698, 1, "#CFE3F0");
    write(key, ar ? 336 : 48, y + 27, 410, 15, muted, 500);
    write(value, ar ? 48 : 478, y + 27, 268, 16, navy, 700, !ar);
  });
  const box = top + 45 + inputs.length * 42;
  rect(44, box, 706, 1022 - box, "#F2F8FC", 14);
  write(ar ? "ملاحظات قبل التنفيذ" : "Before implementation", 66, box + 32, 662, 16, blue);
  let px = 16, lines: string[];
  do {
    c.font = "500 " + px + "px " + family;
    lines = [""];
    for (const word of note.trim().split(/\s+/)) {
      const next = (lines[lines.length - 1] + " " + word).trim();
      if (c.measureText(next).width > 662) lines.push(word);
      else lines[lines.length - 1] = next;
    }
    if (lines.length * px * 1.55 <= 1022 - box - 53 || px <= 11) break;
    px--;
  } while (true);
  lines.forEach((line, i) => write(line, 66, box + 60 + i * px * 1.55, 662, px, muted, 500));
  rect(48, 1049, 698, 1, "#B9D8EF");
  write("www.thoughtshouse.com", 48, 1085, 698, 14, blue, 700, ar, false);
  write(ar ? "يخضع التقدير للمراجعة الفنية" : "Subject to technical review", 48, 1085, 698, 14, muted, 500, !ar);
  const url = URL.createObjectURL(await asPdf(canvas));
  const link = document.createElement("a");
  link.href = url;
  link.download = "TH-Labs-" + title.replace(/[^\p{L}\p{N}]+/gu, "-") + ".pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

