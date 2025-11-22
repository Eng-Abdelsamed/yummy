// main.js
import { ApiService } from './abi.module.js';
import { Renderer } from './display.module.js';
import { SideNav } from './sideNav.module.js';
import { FormValidator } from './validation.module.js';

let renderer = new Renderer();
let sideNav = new SideNav('#sideNav');
let validator = new FormValidator({ submitSelector: '#submitBtn' });

let globalLoading = document.querySelector('.loading-screen');
function hideGlobalLoading() {
  if (globalLoading) {
    globalLoading.classList.add('hidden');
    globalLoading.classList.remove('visible');
  }
}
function showGlobalLoading() {
  if (globalLoading) {
    globalLoading.classList.remove('hidden');
    globalLoading.classList.add('visible');
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  showGlobalLoading();
  try {
    let res = await ApiService.searchByName('');
    renderer.renderMeals(res.meals || []);
  } catch (e) {
    console.error(e);
    renderer.renderMeals([]);
  } finally {
    hideGlobalLoading();
    document.body.style.overflow = 'visible';
  }
});

window.addEventListener('nav:showSearch', () => {
  renderer.renderSearchInputs();
});
window.addEventListener('nav:showCategories', async () => {
  renderer.showInnerLoading();
  try {
    let res = await ApiService.getCategories();
    renderer.renderCategories(res.categories || []);
  } catch (e) {
    console.error(e);
  } finally {
    renderer.hideInnerLoading();
  }
});
window.addEventListener('nav:showArea', async () => {
  renderer.showInnerLoading();
  try {
    let res = await ApiService.getAreaList();
    renderer.renderAreas(res.meals || []);
  } catch (e) { console.error(e); }
  finally { renderer.hideInnerLoading(); }
});
window.addEventListener('nav:showIngredients', async () => {
  renderer.showInnerLoading();
  try {
    let res = await ApiService.getIngredientsList();
    renderer.renderIngredients((res.meals || []).slice(0,20));
  } catch (e) { console.error(e); }
  finally { renderer.hideInnerLoading(); }
});
window.addEventListener('nav:showContacts', () => {
  renderer.renderContacts();
});

window.addEventListener('search:name', async (e) => {
  let term = e.detail.term;
  sideNav.close();
  renderer.showInnerLoading();
  try {
    const res = await ApiService.searchByName(term);
    renderer.renderMeals(res.meals || []);
  } catch (err) { console.error(err); renderer.renderMeals([]); }
  finally { renderer.hideInnerLoading(); }
});
window.addEventListener('search:letter', async (e) => {
  let term = e.detail.term;
  sideNav.close();
  renderer.showInnerLoading();
  if (!term) term = 'a';
  try {
    const res = await ApiService.searchByFirstLetter(term);
    renderer.renderMeals(res.meals || []);
  } catch (err) { console.error(err); renderer.renderMeals([]); }
  finally { renderer.hideInnerLoading(); }
});

window.addEventListener('category:clicked', async (e) => {
  const category = e.detail.category;
  renderer.showInnerLoading();
  try {
    const res = await ApiService.getMealsByFilter({ c: category });
    renderer.renderMeals((res.meals || []).slice(0,20));
  } catch (err) { console.error(err); renderer.renderMeals([]); }
  finally { renderer.hideInnerLoading(); }
});
window.addEventListener('area:clicked', async (e) => {
  const area = e.detail.area;
  renderer.showInnerLoading();
  try {
    const res = await ApiService.getMealsByFilter({ a: area });
    renderer.renderMeals((res.meals || []).slice(0,20));
  } catch (err) { console.error(err); renderer.renderMeals([]); }
  finally { renderer.hideInnerLoading(); }
});
window.addEventListener('ingredient:clicked', async (e) => {
  const ingredient = e.detail.ingredient;
  renderer.showInnerLoading();
  try {
    const res = await ApiService.getMealsByFilter({ i: ingredient });
    renderer.renderMeals((res.meals || []).slice(0,20));
  } catch (err) { console.error(err); renderer.renderMeals([]); }
  finally { renderer.hideInnerLoading(); }
});

window.addEventListener('meal:clicked', async (e) => {
  const id = e.detail.id;
  sideNav.close();
  renderer.showInnerLoading();
  try {
    const res = await ApiService.getMealById(id);
    if (res.meals && res.meals[0]) renderer.renderMealDetails(res.meals[0]);
  } catch (err) { console.error(err); }
  finally { renderer.hideInnerLoading(); }
});

window.mealApp = {
  renderer, sideNav, ApiService
};
