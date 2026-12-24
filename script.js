// تصفية المجموعة
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product");
function filterProducts(type) { products.forEach(product => { product.hidden = type !== "all" && product.dataset.category !== type; }); }
filters.forEach(button => button.addEventListener("click", () => { filters.forEach(b => { b.classList.toggle("active", b === button); b.setAttribute("aria-pressed", String(b === button)); }); filterProducts(button.dataset.filter); }));
// الحقيبة مؤقتة في ذاكرة الصفحة فقط
let bag = [];
const bagList = document.getElementById("bag-items");
function renderBag() { bagList.replaceChildren(); if (bag.length === 0) { const li = document.createElement("li"); li.textContent = "لم تضيفي أي قطعة بعد."; bagList.append(li); } else { bag.forEach(item => { const li = document.createElement("li"); li.textContent = item.name + " — " + item.price + " د.ل"; bagList.append(li); }); } document.getElementById("count").textContent = bag.length; document.getElementById("total").textContent = bag.reduce((sum, item) => sum + item.price, 0) + " د.ل"; }
document.querySelectorAll(".add").forEach(button => button.addEventListener("click", () => { bag.push({ name: button.dataset.name + " (" + button.closest(".product").querySelector("select").value + ")", price: Number(button.dataset.price) }); renderBag(); button.textContent = "تمت الإضافة ✓"; setTimeout(() => { button.textContent = "+ أضيفي للحقيبة"; }, 1200); }));
document.getElementById("clear-bag").addEventListener("click", () => { bag = []; renderBag(); });
// التحقق من النموذج دون إرسال البيانات أو حفظها
const form = document.getElementById("contact-form");
function validateForm(event) { event.preventDefault(); const name = document.getElementById("name"); const email = document.getElementById("email"); const message = document.getElementById("message"); const status = document.getElementById("form-status"); if (name.value.trim().length < 2) { status.textContent = "يرجى إدخال اسم من حرفين على الأقل."; name.focus(); } else if (!email.value.trim() || !email.validity.valid) { status.textContent = "يرجى إدخال بريد إلكتروني صحيح."; email.focus(); } else if (message.value.trim().length < 5) { status.textContent = "يرجى كتابة رسالة من خمسة أحرف على الأقل."; message.focus(); } else { status.textContent = "شكراً! هذا نموذج تجريبي ولم تُرسل البيانات."; form.reset(); } }
form.addEventListener("submit", validateForm);


const pages = [...document.querySelectorAll("main > section")];
function showPage() {
  const active = pages.find(page => "#" + page.id === location.hash) || pages[0];
  pages.forEach(page => page.hidden = page !== active);
  document.querySelectorAll("nav a, .bag-link").forEach(link => {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({top: 0, behavior: "instant"});
}
window.addEventListener("hashchange", showPage);
showPage();
