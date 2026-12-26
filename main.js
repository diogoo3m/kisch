// sideNav JS

const sideNav = document.getElementById("sideNav")
const sideNavOverlay = document.getElementById("sideNavOverlay")

function openNav() {
  sideNav.style.width = "210px";
  sideNav.style.padding = "7px 0px 0px 15px";
  sideNavOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
  sideNavOverlay.style.width = '100vw';
  document.body.style.overflow = 'hidden';
  console.log("opened")
}

function closeNav() {
  sideNav.style.width = "0px";
  sideNav.style.padding = "7px 0px 0px 0px";
  sideNavOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
  document.body.style.overflow = 'visible';
  sideNavOverlay.style.width = '0vw';
}

// newsletter JS

let newsletterInput = document.getElementById("newsletter");
const submit = document.getElementById("newsletterSubmit")
const validation = document.getElementById("validation")

function validateNewsletter() {
  switch (true){
    case newsletterInput.value === "":
      validation.innerHTML = "<em id='deny'>*Campo preenchido está vazio!</em>";
      break;
    case !newsletterInput.value.includes("@"):
      validation.innerHTML = "<em id='deny'>*Formato inválido de e-mail!</em>";
      break;
    case newsletterInput.value.includes(" "):
      validation.innerHTML = "<em id='deny'>*E-mail não pode conter espaços!</em>";
      break;
    default:
      validation.innerHTML = "Verifique o seu e-mail para confirmação!";
      newsletterInput.value = "";
      break;
  }
}