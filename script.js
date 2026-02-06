// ======================
// PRODUKTET
// ======================
const products = {
  1: {
    sq: { name: "Dekorative Kamin", desc: "Kamin dekorative moderne me dritë LED. Ideale për sallon dhe dhoma." },
    mk: { name: "Декоративен камин", desc: "Модерен декоративен камин со LED светло. Совршен за дом." },
    images: ["image/Kamin.png","image/Kamin2.png","image/Kamin3.png"]
  },
  2: {
    sq: { name: "Tavolinë", desc: "Tavolinë praktike dhe rezistente me dizajn modern." },
    mk: { name: "Маса", desc: "Практична и цврста маса со модерен дизајн." },
    images: ["image/IMG_3348.jpeg","image/IMG_3348_2.jpeg"]
  },
  3: {
    sq: { name: "Organizues", desc: "Organizues shumëfunksional për shtëpi dhe zyrë." },
    mk: { name: "Организер", desc: "Повеќенаменски организер за дом и канцеларија." },
    images: ["image/Peme.png","image/Peme2.png"]
  },
  4: {
    sq: { 
      name: "Dekorativ Llambe 3D", 
      desc: "Llampe dekorative 3D, perfekt për dhomë ose sallon."
    },
    mk: { 
      name: "Декоративна 3D Ламба", 
      desc: "3D декоративни ламби, совршени за соба или дневна."
    },
    images: ["image/Dekorativ llamb 3d.png","image/llambe2.png"]
  },
  5: {
    sq: { name: "Varëse Rroba", desc: "Varëse elegante për dhoma ose korridor." },
    mk: { name: "Закачалка за облека", desc: "Елегантна закачалка за соба или ходник." },
    images: ["image/IMG_3354.jpeg","image/IMG_3354_2.png"]
  },
  6: {
    sq: { name: "Produkt Zbardhim", desc: "Produkt special për zbardhjen e sipërfaqeve të ndryshme." },
    mk: { name: "Производ за белење", desc: "Специјален производ за белење на различни површини." },
    images: ["image/zbardhim.png","image/zbardhim2.png"]
  }
};

// ======================
// VARIABLAT GLOBALE
// ======================
let currentLang = "sq";
let gallery = [];
let index = 0;
let currentProduct = 1;

// ======================
// FUNKSIONET
// ======================

// Zgjidh produktin dhe vendos tek formulari
function selectProduct(id){
  currentProduct = id;
  let product = products[id][currentLang];
  
  let produktText = product.name;
  
  // Nëse është produkti 4, shto çmimin e parë automatikisht
  if(id === 4){
    produktText += " (" + document.getElementById("price4_1").innerText + ")";
  }

  document.getElementById("produktInput").value = produktText;
  document.querySelector(".order").scrollIntoView({behavior:"smooth"});
}

// Hap modal me galeri
function openModal(id){
  currentProduct = id;
  gallery = products[id].images;
  index = 0;
  document.getElementById("modalImg").src = gallery[0];
  document.getElementById("modalDesc").innerText = products[id][currentLang].desc;
  document.getElementById("modal").style.display = "flex";
}

// Foto tjetër
function nextImg(){
  index++;
  if(index >= gallery.length) index = 0;
  document.getElementById("modalImg").src = gallery[index];
}

// Foto më parë
function prevImg(){
  index--;
  if(index < 0) index = gallery.length - 1;
  document.getElementById("modalImg").src = gallery[index];
}

// Mbyll modal
function closeModal(){
  document.getElementById("modal").style.display = "none";
}

// ======================
// NDRYSHIM GJUHE
// ======================
function setLang(lang){
  currentLang = lang;

  // Përditëso emrat e produkteve
  for(let i=1; i<=6; i++){
    document.getElementById("p"+i).innerText = products[i][lang].name;
  }

  // Tituj
  document.getElementById("title").innerText = lang==="sq"?"Produktet tona":"Наши производи";
  document.getElementById("subtitle").innerText = lang==="sq"?"Zgjidh produktin dhe dërgo porosinë":"Изберете производ и нарачајте";
  document.getElementById("orderTitle").innerText = lang==="sq"?"Formulari i Porosisë":"Форма за нарачка";
  document.getElementById("shippingText").innerText = "📦 "+(lang==="sq"?"Maqedoni":"Македонија")+": 150 den | "+(lang==="sq"?"Shqipëri & Kosovë":"Албанија и Косово")+": 5€";

  // Butonat e porosit
  document.querySelectorAll(".orderBtn").forEach(btn=>{
    btn.innerText = lang==="sq" ? "Porosit" : "Нарачај";
  });

  // Placeholder e formularit
  document.getElementById("nameInput").placeholder = lang==="sq" ? "Emri" : "Име";
  document.getElementById("phoneInput").placeholder = lang==="sq" ? "Kontakti" : "Контакт";
  document.getElementById("addressInput").placeholder = lang==="sq" ? "Adresa" : "Адреса";
  document.getElementById("produktInput").placeholder = lang==="sq" ? "Produkti" : "Производот";
  document.getElementById("sendBtn").innerText = lang==="sq" ? "Dërgo Porosinë" : "Испрати нарачка";
  document.getElementById("successMsg").innerText = lang==="sq" ? "✅ Porosia u dërgua me sukses!" : "✅ Нарачката е успешно испратена!";

  // Përshkrimi i modal nëse është hapur
  if(document.getElementById("modal").style.display === "flex"){
    document.getElementById("modalDesc").innerText = products[currentProduct][lang].desc;
  }

  // Përditëso çmimet për produktin 4
  if(lang === "sq") {
    document.getElementById("price4_1").innerText = "1 cope 299 den";
    document.getElementById("price4_2").innerText = "2 cope 450 den";
  } else {
    document.getElementById("price4_1").innerText = "1 парче 299 ден";
    document.getElementById("price4_2").innerText = "2 парчиња 450 ден";
  }

  // Aktiv / jo aktiv buton gjuhësh
  document.getElementById("btnSq").classList.toggle("active", lang==="sq");
  document.getElementById("btnMk").classList.toggle("active", lang==="mk");
}

// Hap faqen me shqip
setLang("sq");

// ======================
// FORMULARI
// ======================
document.getElementById("orderForm").addEventListener("submit", function(e){
  e.preventDefault();

  // LINKU YT I GOOGLE SCRIPT
  const scriptURL = "https://script.google.com/macros/s/AKfycbzTwRwA6fAV4RVgqC33rMfeuN7Ms1QM1rcT5m9WElu7QtCfC0N1aN7T7Z64DbTZ3PZAbg/exec";

  fetch(scriptURL, { 
    method:"POST",
    body: new URLSearchParams(new FormData(this))
  })
  .then(res => res.text())
  .then(data=>{
    document.getElementById("successMsg").style.display = "block";
    document.getElementById("orderForm").reset();
  })
  .catch(err=>{
    alert(currentLang==="sq" ? "Gabim! Porosia nuk u ruajt ❌" : "Грешка! Нарачката не е зачувана ❌");
    console.error(err);
  });
});







