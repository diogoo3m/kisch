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
      return false;
    case contactEmail.value.includes(" "):
      validationEmail.innerHTML = "<em id='deny'>*E-mail não pode conter espaços!</em>";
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
    validateName();
    validateLastName();
    validateEmail();
    validatePhone();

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
