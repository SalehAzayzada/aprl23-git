let ad = prompt("Adınız nədir?");
alert("Salam, " + ad + "!");

let eded1 = Number(prompt("Birinci ədədi daxil edin:"));
let eded2 = Number(prompt("İkinci ədədi daxil edin:"));

alert(
    "Cəm: " + (eded1 + eded2) + "\n" +
    "Fərq: " + (eded1 - eded2) + "\n" +
    "Hasil: " + (eded1 * eded2) + "\n" +
    "Qismət: " + (eded1 / eded2)
);

let dogumIli = Number(prompt("Doğum ilinizi daxil edin:"));
let yas = new Date().getFullYear() - dogumIli;
alert("Yaşınız: " + yas);

let bolunen = Number(prompt("Birinci ədədi daxil edin:"));
let bolen = Number(prompt("İkinci ədədi daxil edin:"));
alert("Qalıq: " + (bolunen % bolen));

let qiymet = Number(prompt("Məhsulun qiyməti:"));
let say = Number(prompt("Ədəd sayı:"));
let umumi = qiymet * say;

if (confirm("Ümumi məbləğ: " + umumi + ". Təsdiqləyirsinizmi?")) {
    alert("Sifarişiniz qəbul edildi!");
} else {
    alert("Sifariş ləğv edildi!");
}