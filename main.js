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
      newsletterInput.value = "";
      break;
    case newsletterInput.value.includes(" "):
      validation.innerHTML = "<em id='deny'>*E-mail não pode conter espaços!</em>";
      newsletterInput.value = "";
      break;
    default:
      validation.innerHTML = "Verifique o seu e-mail para confirmação!";
      newsletterInput.value = "";
      break;
  }
}

// form contact JS

let contactName = document.getElementById("fname");
let contactLastName = document.getElementById("lname");
let contactEmail = document.getElementById("email");
let contactPhone = document.getElementById("phone");
let contactMessage = document.getElementById("message");

const validationName = document.getElementById("validationName");
const validationLastName = document.getElementById("validationLastName");
const validationEmail = document.getElementById("validationEmail");
const validationPhone = document.getElementById("validationPhone");
const validationMessage = document.getElementById("validationMessage");


function validateName() {
  switch (true){
    case contactName.value === "":
      validationName.innerHTML = "<em id='deny'>*Campo preenchido está vazio!</em>";
      return false;
      // /\d/ significa procurar dígitos de 0-9 
    case /\d/.test(contactName.value):
      validationName.innerHTML = "<em id='deny'>*Formato inválido de nome!</em>";
      contactName.value = "";
      return false;
      
  }
  validationName.innerHTML = "";
  return true;
}

function validateLastName() {
  switch (true){
    case contactLastName.value === "":
      validationLastName.innerHTML = "<em id='deny'>*Campo preenchido está vazio!</em>";
      return false;
    case /\d/.test(contactLastName.value):
      validationLastName.innerHTML = "<em id='deny'>*Formato inválido de apelido!</em>";
      contactLastName.value = "";
      return false;
  }
  validationLastName.innerHTML = "";
  return true;
}

function validateEmail() {
  switch (true){
    case contactEmail.value === "":
      validationEmail.innerHTML = "<em id='deny'>*Campo preenchido está vazio!</em>";
      return false;
    case !contactEmail.value.includes("@"):
      validationEmail.innerHTML = "<em id='deny'>*Formato inválido de e-mail!</em>";
      contactEmail.value = "";
      return false;
    case contactEmail.value.includes(" "):
      validationEmail.innerHTML = "<em id='deny'>*E-mail não pode conter espaços!</em>";
      contactEmail.value = "";
      return false;
  }
  validationEmail.innerHTML = "";
  return true;
}

function validatePhone() {
  switch (true){
    case contactPhone.value === "":
      validationPhone.innerHTML = "<em id='deny'>*Campo preenchido está vazio!</em>";
      return false;
    case /[a-zA-Z]/.test(contactPhone.value):
      validationPhone.innerHTML = "<em id='deny'>*Formato inválido de telemóvel!</em>";
      contactPhone.value = "";
      return false;
    case contactPhone.value.includes(" "):
      validationPhone.innerHTML = "<em id='deny'>*Telemóvel não pode conter espaços!</em>";
      contactPhone.value = "";
      return false;
  }
  validationPhone.innerHTML = "";
  return true;
}

function validateAll() {
if (contactName.value === "" || contactLastName.value === "" || contactEmail.value === "" || contactPhone.value === "") {
      validationMessage.innerHTML = "Preencha todos os campos!";

  } else if (validateName() && validateLastName() && validateEmail() && validatePhone()) {

    validationName.innerHTML = "";
    validationLastName.innerHTML = "";
    validationEmail.innerHTML = "";
    validationPhone.innerHTML = "";

    validationMessage.innerHTML = "Formulário enviado com sucesso! Obrigado pelo seu contacto.";
      
      contactName.value = "";
      contactLastName.value = "";
      contactEmail.value = "";
      contactPhone.value = "";
      contactMessage.value = "";


  }
}
