
import { dom } from './dom.module.js';
export class Renderer {
  constructor({
    rowSelector = '#rowData',
    searchContainerSelector = '#searchContainer',
    innerLoadingSelector = '.inner-screen'
  } = {}) {
    this.rowEl = dom.select(rowSelector);
    this.searchContainerEl = dom.select(searchContainerSelector);
    this.innerLoadingEl = dom.select(innerLoadingSelector);
  }

  showInnerLoading() { dom.show(this.innerLoadingEl); }
  hideInnerLoading() { dom.hide(this.innerLoadingEl); }

  renderMeals(arr = []) {
    let html = '';
    for (let meal of arr) {
      html += `
      <div class="col-md-3">
        <div data-meal-id="${meal.idMeal}" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
          <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
            <h3>${meal.strMeal}</h3>
          </div>
        </div>
      </div>`;
    }
    dom.setHTML(this.rowEl, html);

    dom.selectAll('.meal', this.rowEl).forEach(me => {
      me.addEventListener('click', () => {
        let id = me.dataset.mealId;
        window.dispatchEvent(new CustomEvent('meal:clicked', { detail: { id } }));
      });
    });
  }
  renderCategories(arr = []) {
    let html = '';
    for (let c of arr) {
      html += `
      <div class="col-md-3">
        <div data-category="${c.strCategory}" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
          <img class="w-100" src="${c.strCategoryThumb}" alt="${c.strCategory}">
          <div class="meal-layer position-absolute text-center text-black p-2">
            <h3>${c.strCategory}</h3>
            <p>${c.strCategoryDescription.split(" ").slice(0,20).join(" ")}</p>
          </div>
        </div>
      </div>`;
    }
    dom.setHTML(this.rowEl, html);

    dom.selectAll('[data-category]', this.rowEl).forEach(el => {
      el.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('category:clicked', { detail: { category: el.dataset.category } }));
      });
    });
  }

  renderAreas(arr = []) {
    let html = '';
    for (let a of arr) {
      html += `
      <div class="col-md-3">
        <div data-area="${a.strArea}" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-house-laptop fa-4x"></i>
          <h3>${a.strArea}</h3>
        </div>
      </div>`;
    }
    dom.setHTML(this.rowEl, html);
    dom.selectAll('[data-area]', this.rowEl).forEach(el => {
      el.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('area:clicked', { detail: { area: el.dataset.area } }));
      });
    });
  }

  renderIngredients(arr = []) {
    let html = '';
    for (let ing of arr) {
      html += `
      <div class="col-md-3">
        <div data-ingredient="${ing.strIngredient}" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-drumstick-bite fa-4x"></i>
          <h3>${ing.strIngredient}</h3>
          <p>${(ing.strDescription || '').split(" ").slice(0,20).join(" ")}</p>
        </div>
      </div>`;
    }
    dom.setHTML(this.rowEl, html);
    dom.selectAll('[data-ingredient]', this.rowEl).forEach(el => {
      el.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('ingredient:clicked', { detail: { ingredient: el.dataset.ingredient } }));
      });
    });
  }

  renderMealDetails(meal) {
    this.searchContainerEl.innerHTML = '';
    let ingredients = '';
    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
      }
    }
    let tags = meal.strTags ? meal.strTags.split(',') : [];
    let tagsStr = tags.map(t => `<li class="alert alert-danger m-2 p-1">${t}</li>`).join('');

    let html = `
      <div class="col-md-4">
        <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="">
        <h2>${meal.strMeal}</h2>
      </div>
      <div class="col-md-8">
        <h2>Instructions</h2>
        <p>${meal.strInstructions}</p>
        <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
        <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
        <h3>Recipes :</h3>
        <ul class="list-unstyled d-flex g-3 flex-wrap">${ingredients}</ul>
        <h3>Tags :</h3>
        <ul class="list-unstyled d-flex g-3 flex-wrap">${tagsStr}</ul>
        <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
        <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
      </div>`;
    dom.setHTML(this.rowEl, html);
  }

  renderSearchInputs() {
    let html = `
      <div class="row py-4 ">
        <div class="col-md-6 ">
          <input id="searchByNameInput" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
          <input id="searchByLetterInput" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
        </div>
      </div>`;
    dom.setHTML(this.searchContainerEl, html);

    let nameInput = dom.select('#searchByNameInput');
    let letterInput = dom.select('#searchByLetterInput');

    if (nameInput) nameInput.addEventListener('keyup', (e) => {
      window.dispatchEvent(new CustomEvent('search:name', { detail: { term: e.target.value } }));
    });
    if (letterInput) letterInput.addEventListener('keyup', (e) => {
      window.dispatchEvent(new CustomEvent('search:letter', { detail: { term: e.target.value } }));
    });

    dom.setHTML(this.rowEl, ''); 
  }

  renderContacts() {
    let html = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
      <div class="container w-75 text-center">
        <div class="row g-4">
          <div class="col-md-6"><input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name"><div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">Special characters and numbers not allowed</div></div>
          <div class="col-md-6"><input id="emailInput" type="email" class="form-control" placeholder="Enter Your Email"><div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">Email not valid *exemple@yyy.zzz</div></div>
          <div class="col-md-6"><input id="phoneInput" type="text" class="form-control" placeholder="Enter Your Phone"><div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid Phone Number</div></div>
          <div class="col-md-6"><input id="ageInput" type="number" class="form-control" placeholder="Enter Your Age"><div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid age</div></div>
          <div class="col-md-6"><input id="passwordInput" type="password" class="form-control" placeholder="Enter Your Password"><div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid password *Minimum eight characters, at least one letter and one number:*</div></div>
          <div class="col-md-6"><input id="repasswordInput" type="password" class="form-control" placeholder="Repassword"><div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid repassword</div></div>
        </div>
        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
      </div>
    </div>`;
    dom.setHTML(this.rowEl, html);
    window.dispatchEvent(new CustomEvent('contacts:rendered'));
  }
}
