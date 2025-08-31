const authModal = document.getElementById("authModal");
const openAuth = document.getElementById("openAuth");
const closeAuth = document.getElementById("closeAuth");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegisterBtn = document.getElementById("showRegister");
const userWelcome = document.getElementById("userWelcome");
const logoutBtn = document.getElementById("logoutBtn");

const openOrder = document.getElementById("openOrder");
const orderModal = document.getElementById("orderModal");
const closeOrder = document.getElementById("closeOrder");
const orderForm = document.getElementById("orderForm");

openAuth.addEventListener("click", () => {
  authModal.classList.remove("hidden");
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
});

closeAuth.addEventListener("click", () => {
  authModal.classList.add("hidden");
});

showRegisterBtn.addEventListener("click", () => {
  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");
});

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const ime = registerForm.querySelector("input[placeholder='Ime']").value;
  const prezime = registerForm.querySelector("input[placeholder='Prezime']").value;
  const email = registerForm.querySelector("input[placeholder='Email']").value;
  const lozinka = registerForm.querySelector("input[placeholder='Lozinka']").value;

  const korisnik = { ime, prezime, email, lozinka };

  localStorage.setItem("korisnik", JSON.stringify(korisnik));
  alert("Uspešna registracija! Sada se možete prijaviti.");
  registerForm.reset();
  registerForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const korisnickoIme = loginForm.querySelector("input[placeholder='Korisničko ime']").value;
  const lozinka = loginForm.querySelector("input[placeholder='Lozinka']").value;

  const sacuvaniKorisnik = JSON.parse(localStorage.getItem("korisnik"));

  if (
    sacuvaniKorisnik &&
    (korisnickoIme === sacuvaniKorisnik.email || korisnickoIme === sacuvaniKorisnik.ime) &&
    lozinka === sacuvaniKorisnik.lozinka
  ) {
    localStorage.setItem("ulogovan", "da");
    prikaziDobrodoslicu(sacuvaniKorisnik.ime);
    authModal.classList.add("hidden");
    loginForm.reset();
  } else {
    alert("Neispravni podaci za prijavu.");
  }
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("ulogovan");
  userWelcome.textContent = "";
  userWelcome.classList.add("hidden");
  logoutBtn.classList.add("hidden");
  openAuth.classList.remove("hidden");
});

function prikaziDobrodoslicu(ime) {
  userWelcome.textContent = `Dobrodošli, ${ime}`;
  userWelcome.classList.remove("hidden");
  openAuth.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
}

window.addEventListener("DOMContentLoaded", () => {
  const sacuvaniKorisnik = JSON.parse(localStorage.getItem("korisnik"));
  const ulogovan = localStorage.getItem("ulogovan");

  if (ulogovan === "da" && sacuvaniKorisnik) {
    prikaziDobrodoslicu(sacuvaniKorisnik.ime);
  }
});

// --- ORDER ---
openOrder.addEventListener("click", () => {
  const ulogovan = localStorage.getItem("ulogovan");
  if (ulogovan === "da") {
    orderModal.classList.remove("hidden");
  } else {
    alert("Morate biti prijavljeni da biste poručili!");
  }
});

closeOrder.addEventListener("click", () => {
  orderModal.classList.add("hidden");
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const ime = document.getElementById("orderName").value;
  const adresa = document.getElementById("orderAddress").value;
  const telefon = document.getElementById("orderPhone").value;
  const proizvod = document.getElementById("orderProduct").value;

  if (ime && adresa && telefon && proizvod) {
    alert("Gotovo! Vaša porudžbina je poslata.");
    orderForm.reset();
    orderModal.classList.add("hidden");
  } else {
    alert("Molimo popunite sva polja.");
  }
});
