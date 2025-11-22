
export class FormValidator {
  constructor({ submitSelector = '#submitBtn' } = {}) {
    this.submitSelector = submitSelector; 
    this.submitBtn = null; 
    this.touched = {
      name: false, email: false, phone: false, age: false, password: false, repassword: false
    };
    this.bindAfterRender();
  }

  bindAfterRender() {
    window.addEventListener('contacts:rendered', () => this.attachInputs());
  }

  attachInputs() {
    this.nameInput = document.getElementById('nameInput');
    this.emailInput = document.getElementById('emailInput');
    this.phoneInput = document.getElementById('phoneInput');
    this.ageInput = document.getElementById('ageInput');
    this.passwordInput = document.getElementById('passwordInput');
    this.repasswordInput = document.getElementById('repasswordInput');

    this.submitBtn = document.querySelector(this.submitSelector);

    // console.log('FormValidator.attachInputs -> inputs:', {
    //   name: !!this.nameInput,
    //   email: !!this.emailInput,
    //   phone: !!this.phoneInput,
    //   age: !!this.ageInput,
    //   password: !!this.passwordInput,
    //   repassword: !!this.repasswordInput,
    //   submitBtn: !!this.submitBtn
    // });

    const map = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      age: this.ageInput,
      password: this.passwordInput,
      repassword: this.repasswordInput
    };

    for (let field in map) {
      if (map[field]) {
        map[field].addEventListener('focus', () => this.touched[field] = true);
        map[field].addEventListener('keyup', () => this.validateAll());
        map[field].addEventListener('input', () => this.validateAll());
      }
    }

    this.validateAll();
  }

  validateAll() {
    const validName = this.nameValidation();
    const validEmail = this.emailValidation();
    const validPhone = this.phoneValidation();
    const validAge = this.ageValidation();
    const validPassword = this.passwordValidation();
    const validRepassword = this.repasswordValidation();

    this.toggleAlert('name', validName, 'nameAlert');
    this.toggleAlert('email', validEmail, 'emailAlert');
    this.toggleAlert('phone', validPhone, 'phoneAlert');
    this.toggleAlert('age', validAge, 'ageAlert');
    this.toggleAlert('password', validPassword, 'passwordAlert');
    this.toggleAlert('repassword', validRepassword, 'repasswordAlert');

    const allValid = validName && validEmail && validPhone && validAge && validPassword && validRepassword;

    console.log('validateAll ->', {
      validName, validEmail, validPhone, validAge, validPassword, validRepassword, allValid
    });

    if (this.submitBtn) {
      if (allValid) {
        this.submitBtn.removeAttribute('disabled');
      } else {
        this.submitBtn.setAttribute('disabled', 'true');
      }
    } else {
      console.warn('FormValidator: submitBtn not found yet for selector', this.submitSelector);
    }
  }

  toggleAlert(field, isValid, alertId) {
    let alertEl = document.getElementById(alertId);
    if (!alertEl) return;

    if (this.touched[field]) {
      alertEl.classList.toggle('d-none', isValid);
      alertEl.classList.toggle('d-block', !isValid);
    } else {
      alertEl.classList.add('d-none');
      alertEl.classList.remove('d-block');
    }
  }


  nameValidation() {
    let v = this.nameInput?.value.trim() || '';
    return (/^[\p{L} ]+$/u).test(v);
  }

  emailValidation() {
    let v = this.emailInput?.value.trim() || '';
    return (/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(v);
  }

  phoneValidation() {
    let v = this.phoneInput?.value.trim() || '';
    return (/^(01[0-2,5][0-9]{8}|(\+?\d{1,3})?\d{9,12})$/).test(v);
  }

  ageValidation() {
    let v = this.ageInput?.value.trim() || '';
    return (/^(?:[1-9]|[1-9][0-9]|100)$/).test(v);
  }

  passwordValidation() {
    let v = this.passwordInput?.value || '';
    return (/^(?=.*[a-zA-Z])(?=.*\d).{8,}$/).test(v);
  }

  repasswordValidation() {
    const a = this.passwordInput?.value || '';
    let b = this.repasswordInput?.value || '';
    return a === b && b.length > 0;
  }
}
