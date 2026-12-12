const form = document.getElementById('form');
const username = document.getElementById('ursername');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordConfirmation = document.getElementById('password-confirmation');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    checkInputs();
});

//nao vou usar arrow function pois ela nao tem hoist
function checkInputs() {
    const usernameValue = username.value
    const emailValue = email.value
    const passwordValue = password.value
    const passwordConfirmationValue = passwordConfirmation.value

    if (usernameValue === '') {
        setErrorfor(username, 'O nome de usuário é obrigatório.');
    } else {
        setSuccessfor(username);
    }

    if (emailValue === '') {
        setErrorfor(email, 'O email é obrigatório.');
    } else if (!checkEmail(emailValue)) {
        setErrorfor(email, 'O email não é válido.');
    } else {
        setSuccessfor(email);
    }

    if (passwordValue === '') {
        setErrorfor(password, 'A senha é obrigatória.');
    } else if( passwordValue.length < 7) {
        setErrorfor(password, 'A senha precisa ter no mínimo 7 caractéres.');
    } else {
        setSuccessfor(password);
    }

    if (passwordConfirmationValue === '') {
        setErrorfor(passwordConfirmation, 'A confirmação de senha é obrigatória.');
    } else if (passwordConfirmationValue != passwordValue) {
        setErrorfor(passwordConfirmation, 'A senha não pode ser diferente.');
    } else {
        setSuccessfor(passwordConfirmation);
    }

    //pego apenas os form control. Inicialmente o formControls é um nodeList
    const formControls = form.querySelectorAll('.form-control');

    //aqui converto o formControls para um array padrao do JS e verifco se todos eles tem a classe de sucesso
    const formIsValid = [...formControls].every(formControl => {
        return formControl.className === 'form-control success';
    });

    if (formIsValid) {
        console.log('O formulário está totalmente válido !')
    }
}

//vai retorna a div que é pai do input
function setErrorfor(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');

    //adicionar a mensagem de erro
    small.innerText = message;
    //adicionar a classe de erro
    formControl.className = 'form-control error';
}

function setSuccessfor(input) {
    const formControl = input.parentElement;

    //adicionar a classe de sucesso
    formControl.className = 'form-control success';
}

function checkEmail(email) {
  return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    email
  );
}