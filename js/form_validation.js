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

// Tel/Mobile Validation logic (UC-3)
const tel = document.querySelector('#tel');
const telError = document.querySelector('.tel-error');
const telRuleItem = document.querySelector('#rule-mobile');

tel.addEventListener('input', function() {
  const telRegex = /^[0-9]{2} [0-9]{10}$/;
  const wrapper = tel.parentElement;

  if (tel.value === "") {
    telError.textContent = "";
    wrapper.classList.remove('valid', 'invalid');
    telRuleItem.classList.remove('rule-valid', 'rule-invalid');
  } else if (telRegex.test(tel.value)) {
    telError.textContent = "";
    wrapper.classList.remove('invalid');
    wrapper.classList.add('valid');
    telRuleItem.classList.remove('rule-invalid');
    telRuleItem.classList.add('rule-valid');
  } else {
    telError.textContent = "Mobile format is invalid (e.g., 91 9919819801)";
    wrapper.classList.remove('valid');
    wrapper.classList.add('invalid');
    telRuleItem.classList.remove('rule-valid');
    telRuleItem.classList.add('rule-invalid');
  }
  updateFormStatus();
});

// Password Validation logic (UC-5)
const pwd = document.querySelector('#pwd');
const pwdError = document.querySelector('.pwd-error');
const pwdRuleItem = document.querySelector('#rule-password');
const ruleMin8 = document.querySelector('#pwd-min8');
const ruleUpper = document.querySelector('#pwd-upper');
const ruleDigit = document.querySelector('#pwd-digit');
const ruleSpecial = document.querySelector('#pwd-special');

pwd.addEventListener('input', function() {
  const wrapper = pwd.parentElement;
  const val = pwd.value;
  
  // Rule checks
  const isMin8 = val.length >= 8;
  const hasUpper = /[A-Z]/.test(val);
  const hasDigit = /[0-9]/.test(val);
  const specialMatches = val.match(/[^a-zA-Z0-9]/g);
  const hasExactlyOneSpecial = specialMatches !== null && specialMatches.length === 1;
  
  // Update UI checklist
  if (isMin8) ruleMin8.classList.add('pwd-rule-passed');
  else ruleMin8.classList.remove('pwd-rule-passed');
  
  if (hasUpper) ruleUpper.classList.add('pwd-rule-passed');
  else ruleUpper.classList.remove('pwd-rule-passed');
  
  if (hasDigit) ruleDigit.classList.add('pwd-rule-passed');
  else ruleDigit.classList.remove('pwd-rule-passed');
  
  if (hasExactlyOneSpecial) ruleSpecial.classList.add('pwd-rule-passed');
  else ruleSpecial.classList.remove('pwd-rule-passed');
  
  const isPwdValid = isMin8 && hasUpper && hasDigit && hasExactlyOneSpecial;

  if (val === "") {
    pwdError.textContent = "";
    wrapper.classList.remove('valid', 'invalid');
    pwdRuleItem.classList.remove('rule-valid', 'rule-invalid');
  } else if (isPwdValid) {
    pwdError.textContent = "";
    wrapper.classList.remove('invalid');
    wrapper.classList.add('valid');
    pwdRuleItem.classList.remove('rule-invalid');
    pwdRuleItem.classList.add('rule-valid');
  } else {
    pwdError.textContent = "Password requirements not met";
    wrapper.classList.remove('valid');
    wrapper.classList.add('invalid');
    pwdRuleItem.classList.remove('rule-valid');
    pwdRuleItem.classList.add('rule-invalid');
  }
  updateFormStatus();
});

// Initial validation checker placeholder for remaining UCs
function updateFormStatus() {
  const isNameValid = /^[A-Z]{1}[a-zA-Z]{2,}$/.test(text.value);
  const isEmailValid = /^[a-zA-Z0-9]+([.+_-][a-zA-Z0-9]+)?@[a-zA-Z0-9]+\.[a-zA-Z]{2,3}(\.[a-zA-Z]{2,3})?$/.test(email.value);
  const isTelValid = /^[0-9]{2} [0-9]{10}$/.test(tel.value);
  
  const val = pwd.value;
  const isMin8 = val.length >= 8;
  const hasUpper = /[A-Z]/.test(val);
  const hasDigit = /[0-9]/.test(val);
  const specialMatches = val.match(/[^a-zA-Z0-9]/g);
  const hasExactlyOneSpecial = specialMatches !== null && specialMatches.length === 1;
  const isPwdValid = isMin8 && hasUpper && hasDigit && hasExactlyOneSpecial;

  const statusBadge = document.querySelector('.summary-badge');
  
  if (isNameValid && isEmailValid && isTelValid && isPwdValid) {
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




