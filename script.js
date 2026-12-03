var ism = prompt("Ismingizni kiriting:");
var mahsulot = prompt("Mahsulot nomini kiriting:");
var telefon = prompt("Telefon raqamingizni kiriting:");
var soni = prompt("Mahsulot sonini kiriting:");

ism = ism.trim();
mahsulot = mahsulot.trimStart();
mahsulot = mahsulot.trimEnd();

mahsulot = mahsulot.replace(" ", "-");
ism = ism.replaceAll(" ", "_");

var raqam = "1";
raqam = raqam.padStart(5, "0");

mahsulot = mahsulot.padEnd(20, "*");

var quti = "🎁";
quti = quti.repeat(soni);

var ismQismlari = ism.split("_");

if (soni > 0) {
  console.log("Buyurtma qabul qilindi!");
  console.log("Ism:", ism);
  console.log("Ism qismlari:", ismQismlari);
  console.log("Mahsulot:", mahsulot);
  console.log("Telefon:", telefon);
  console.log("Buyurtma raqami:", raqam);
  console.log("Qutilar:", quti);
} else {
  console.log("Mahsulot soni noto'g'ri!");
}
