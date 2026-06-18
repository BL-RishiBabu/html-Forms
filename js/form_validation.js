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

// Initial validation checker placeholder for remaining UCs
function updateFormStatus() {
  const isNameValid = RegExp('^[A-Z]{1}[a-zA-Z]{2,}$').test(text.value);
  const statusBadge = document.querySelector('.summary-badge');
  
  if (isNameValid) {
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
