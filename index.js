const otr = 240000000;
const dp = 0.2;
const tenor = 18;

const nominalDp = otr * dp;
const pokokHutang = otr - nominalDp;


let bunga;

if (tenor <= 12) {
  bunga = 0.12;
} else if (tenor > 12 && tenor <= 24) {
  bunga = 0.14;
} else if (tenor > 24) {
  bunga = 0.165;
}

const angsuranPerBulan = (pokokHutang + pokokHutang * bunga) / tenor;
const totalBunga = pokokHutang * bunga

const rupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
};

document.getElementById("nominalDp").textContent = rupiah(nominalDp);

document.getElementById("pokokHutang").textContent = rupiah(pokokHutang);

document.getElementById("persentaseBunga").textContent = Math.round(bunga * 100) + "%";

document.getElementById("angsuran").textContent = rupiah(angsuranPerBulan);

result.classList.remove("hidden");
