// Salary Range display logic
const salary = document.querySelector('#salary');
const output = document.querySelector('.salary-output');
output.textContent = salary.value;
salary.addEventListener('input', function() {
  output.textContent = salary.value;
});

// Name Validation logic (UC-1)
const text = document.querySelector('#text');
const textError = document.querySelector('.text-error');
const nameRuleItem = document.querySelector('#rule-name');

text.addEventListener('input', function() {
  let nameRegex = RegExp('^[A-Z]{1}[a-zA-Z]{2,}$');
  const wrapper = text.parentElement;
  
  if (text.value === "") {
    textError.textContent = "";
    wrapper.classList.remove('valid', 'invalid');
    nameRuleItem.classList.remove('rule-valid', 'rule-invalid');
  } else if (nameRegex.test(text.value)) {
    textError.textContent = "";
    wrapper.classList.remove('invalid');
    wrapper.classList.add('valid');
    nameRuleItem.classList.remove('rule-invalid');
    nameRuleItem.classList.add('rule-valid');
  } else {
    textError.textContent = "Name is Incorrect";
    wrapper.classList.remove('valid');
    wrapper.classList.add('invalid');
    nameRuleItem.classList.remove('rule-valid');
    nameRuleItem.classList.add('rule-invalid');
  }
  updateFormStatus();
});

// Email Validation logic (UC-2)
const email = document.querySelector('#email');
const emailError = document.querySelector('.email-error');
const emailRuleItem = document.querySelector('#rule-email');

email.addEventListener('input', function() {
  const emailRegex = /^[a-zA-Z0-9]+([.+_-][a-zA-Z0-9]+)?@[a-zA-Z0-9]+\.[a-zA-Z]{2,3}(\.[a-zA-Z]{2,3})?$/;
  const wrapper = email.parentElement;

  if (email.value === "") {
    emailError.textContent = "";
    wrapper.classList.remove('valid', 'invalid');
    emailRuleItem.classList.remove('rule-valid', 'rule-invalid');
  } else if (emailRegex.test(email.value)) {
    emailError.textContent = "";
    wrapper.classList.remove('invalid');
    wrapper.classList.add('valid');
    emailRuleItem.classList.remove('rule-invalid');
    emailRuleItem.classList.add('rule-valid');
  } else {
    emailError.textContent = "Email is Invalid";
    wrapper.classList.remove('valid');
    wrapper.classList.add('invalid');
    emailRuleItem.classList.remove('rule-valid');
    emailRuleItem.classList.add('rule-invalid');
  }
  updateFormStatus();
});

// Initial validation checker placeholder for remaining UCs
function updateFormStatus() {
  const isNameValid = /^[A-Z]{1}[a-zA-Z]{2,}$/.test(text.value);
  const isEmailValid = /^[a-zA-Z0-9]+([.+_-][a-zA-Z0-9]+)?@[a-zA-Z0-9]+\.[a-zA-Z]{2,3}(\.[a-zA-Z]{2,3})?$/.test(email.value);
  const statusBadge = document.querySelector('.summary-badge');
  
  if (isNameValid && isEmailValid) {
    statusBadge.textContent = "Form Status: Valid";
    statusBadge.classList.remove('status-invalid');
    statusBadge.classList.add('status-valid');
  } else {
    statusBadge.textContent = "Form Status: Invalid";
    statusBadge.classList.remove('status-valid');
    statusBadge.classList.add('status-invalid');
  }
}
updateFormStatus();

