const WHATSAPP = "553390877095";
document.querySelectorAll("[data-wa]").forEach(a=>{
  const what = a.dataset.msg || "um orçamento";
  a.href = "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Olá! Vim pelo site e gostaria de "+what+".");
  a.target = "_blank"; a.rel = "noopener";
});
const ba = document.getElementById("ba");
ba.querySelector("input").addEventListener("input",e=>ba.style.setProperty("--pos",e.target.value+"%"));
