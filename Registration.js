let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () =>{
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () =>{
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () =>{
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');

}

window.onscroll = () =>{
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}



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


// function validateForm() {
//   const form = document.getElementById('form');
//   const username = document.getElementById('username');
//   const email = document.getElementById('email');
//   const password = document.getElementById('password');
//   const password2 = document.getElementById('password2');
//   const dob = document.getElementById('dob');
//   const agreement = document.getElementById('agreement');

 
//   function showError(input, message) {
//     const formControl = input.parentElement;
//     formControl.className = 'form-control error';
//     const small = formControl.querySelector('small');
//     small.innerText = message;
//   }


//   function showSuccess(input) {
//     formControl = input.parentElement;
//     formControl.className = 'form-control success';
//     form.submit();
//   }


//   function checkEmail(input) {
//     const email = input.value.trim().toLowerCase();
//     const re = /^[a-z0-9]+@[a-z0-9]+\.[a-z]{2,}$/;
    
//     if (email.length >= 7 && email.length <= 39 && email.includes("@") && email.indexOf("@") > 0 && email.indexOf("@") < email.length - 1 && email.split("@").length === 2 && email.endsWith("gmail.com") &&re.test(email)) 
//     {
//       showSuccess(input);
//     } else {
//       showError(input, "Email is not valid");
//     }
//   }
  


//   function checkRequired(inputArr) {
//     inputArr.forEach(function (input) {
//       if (input.value.trim() === '') {
//         showError(input, `${getFieldName(input)} is required`);
//       } else {
//         showSuccess(input);
//       }
//     });
//   }


//   function checkLength(input, min, max) {
//     if (input.value.length < min) {
//       showError(input, `${getFieldName(input)} must be at least ${min} characters`);
//     } else if (input.value.length > max) {
//       showError(input, `${getFieldName(input)} must be less than ${max} characters`);
//     } else {
//       showSuccess(input);
//     }
//   }

//   function checkPasswordsMatch(input1, input2) {
//     if (input1.value !== input2.value) {
//       showError(input2, 'Passwords do not match');
//     }
//   }


//   function checkAgreement(input) {
//     if (!input.checked) {
//       showError(input, 'You must accept the Terms and Agreements');
//     } else {
//       showSuccess(input);
//     }
//   }


//   function checkDateOfBirth(input) {
//     const selectedDate = new Date(input.value);
//     const currentDate = new Date();
//     if (selectedDate >= currentDate) {
//       showError(input, 'Date of Birth must be in the past');
//     } else {
//       showSuccess(input);
//     }
//   }


//   function getFieldName(input) {
//     return input.id.charAt(0).toUpperCase() + input.id.slice(1);
//   }


//   form.addEventListener('submit', function (event) {
//     event.preventDefault();
//     checkAgreement(agreement);
//     checkDateOfBirth(dob);
//     checkRequired([username, email, password, password2, dob, agreement]);
//     checkLength(username, 3, 15);
//     checkLength(password, 6, 25);
//     checkEmail(email);
//     checkPasswordsMatch(password, password2);
    
    
//   });
// }
