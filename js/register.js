function validateForm() {
  const form = document.getElementById('form');
  const username = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const password2 = document.getElementById('password2');
  const dob = document.getElementById('dob');
  const agreement = document.getElementById('agreement');

  function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
  }

  function showSuccess(input) {
    formControl = input.parentElement;
    formControl.className = 'form-control success';
  }

  function checkUsername(input) {
    const value = input.value.trim();
    if (value.length < 6 || value.length > 10) {
      showError(input, 'Username must be between 6 and 10 characters');
    } else {
      showSuccess(input);
    }
  }

  function checkEmail(input) {
    const value = input.value.trim();
    const re = /^[a-z0-9]+@[a-z0-9]+\.[a-z]{2,}$/;
    if (
      value.length < 7 ||
      value.length > 39 ||
      !value.includes('@') ||
      value.indexOf('@') === 0 ||
      value.indexOf('@') === value.length - 1 ||
      value.split('@').length !== 2 ||
      !value.endsWith('gmail.com') ||
      !re.test(value)
    ) {
      showError(input, 'Email is not valid');
    } else {
      showSuccess(input);
      form.submit()
    }
  }

  function checkPassword(input) {
    const value = input.value.trim();
    const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!re.test(value)) {
      showError(input,'Password must be at least 8 characters and and be alphanumeric');
    } else {
      showSuccess(input);
    }
  }

  function checkPasswordMatch(input1, input2) {
    const value1 = input1.value.trim();
    const value2 = input2.value.trim();
    if (value1 !== value2) {
      showError(input2, 'Passwords do not match');
    }
  }

  function checkDateOfBirth(input) {
    const selectedDate = new Date(input.value);
    const currentDate = new Date();
    if (selectedDate >= currentDate) {
      showError(input, 'Date of Birth must be in the past');
    } else {
      showSuccess(input);
    }
  }

  function checkAgreement(input) {
    if (!input.checked) {
      showError(input, 'You must accept the Terms and Agreements');
      return false
    } else {
      showSuccess(input);
      return true
    }
  }

  function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if(checkAgreement(agreement)){
      checkUsername(username);
      checkEmail(email);
      checkPassword(password);
      checkPasswordMatch(password, password2);
      checkDateOfBirth(dob);
    }else{
      alert('You Must Agree to Terms')
    }
    
  });
}
