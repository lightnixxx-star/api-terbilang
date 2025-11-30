// Import Express
const express = require("express");
const app = express();

// Port untuk hosting (Render, Vercel, dll.)
const PORT = process.env.PORT || 3000;

// ------------------------------------------------------------
// Fungsi: Angka → Terbilang Bahasa Indonesia
// ------------------------------------------------------------
function terbilang(n) {
  n = Math.floor(Number(n));
  if (isNaN(n)) return "";

  if (n === 0) return "nol";

  const angka = [
    "", "satu", "dua", "tiga", "empat",
    "lima", "enam", "tujuh", "delapan", "sembilan",
    "sepuluh", "sebelas"
  ];

  function toWords(x) {
    x = Math.floor(x);

    if (x < 12) {
      return angka[x];
    } else if (x < 20) {
      return angka[x - 10] + " belas";
    } else if (x < 100) {
      return toWords(x / 10) + " puluh " + toWords(x % 10);
    } else if (x < 200) {
      return "seratus " + toWords(x - 100);
    } else if (x < 1000) {
      return toWords(x / 100) + " ratus " + toWords(x % 100);
    } else if (x < 2000) {
      return "seribu " + toWords(x - 1000);
    } else if (x < 1000000) {
      return toWords(x / 1000) + " ribu " + toWords(x % 1000);
    } else if (x < 1000000000) {
      return toWords(x / 1000000) + " juta " + toWords(x % 1000000);
    } else {
      return "terlalu besar";
    }
  }

  return toWords(n).replace(/\s+/g, " ").trim();
}

// ------------------------------------------------------------
// API: /jumlah?x=..&y=..
// ------------------------------------------------------------
app.get("/jumlah", (req, res) => {
  const x = Number(req.query.x);
  const y = Number(req.query.y);

  if (isNaN(x) || isNaN(y)) {
    return res.status(400).json({
      error: "Parameter x dan y harus angka"
    });
  }

  res.json({
    x: x,
    y: y,
    hasil: x + y
  });
});

// ------------------------------------------------------------
// API: /terbilang?x=12345
// ------------------------------------------------------------
app.get("/terbilang", (req, res) => {
  const x = req.query.x;

  if (x === undefined) {
    return res.status(400).json({
      error: "Parameter x wajib diisi. Contoh: /terbilang?x=15420"
    });
  }

  const n = Number(x);
  if (isNaN(n) || n < 0) {
    return res.status(400).json({
      error: "Parameter x harus angka positif"
    });
  }

  res.json({
    angka: n,
    terbilang: terbilang(n)
  });
});

// ------------------------------------------------------------
// Jalankan Server
// ------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`API berjalan di port ${PORT}`);
});
