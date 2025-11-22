export class ApiService {
  static base = 'https://www.themealdb.com/api/json/v1/1';

  static async getCategories() {
    const res = await fetch(`${this.base}/categories.php`);
    return res.json();
  }

  static async getAreaList() {
    const res = await fetch(`${this.base}/list.php?a=list`);
    return res.json();
  }

  static async getIngredientsList() {
    const res = await fetch(`${this.base}/list.php?i=list`);
    return res.json();
  }

  static async getMealsByFilter(params) {
    const key = Object.keys(params)[0];
    const res = await fetch(`${this.base}/filter.php?${key}=${encodeURIComponent(params[key])}`);
    return res.json();
  }

  static async searchByName(term) {
    const res = await fetch(`${this.base}/search.php?s=${encodeURIComponent(term)}`);
    return res.json();
  }

  static async searchByFirstLetter(letter) {
    const res = await fetch(`${this.base}/search.php?f=${encodeURIComponent(letter)}`);
    return res.json();
  }

  static async getMealById(id) {
    const res = await fetch(`${this.base}/lookup.php?i=${encodeURIComponent(id)}`);
    return res.json();
  }
}
