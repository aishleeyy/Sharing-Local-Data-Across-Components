import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employee {

  constructor() { }

  getEmployees() {
    return [
      {
        id: 101,
        firstname: 'Aishley',
        lastname: 'Bundalian',
        email: 'lazaroaishley776@gmail.com',
      },
      {
        id: 102,
        firstname: 'Carl',
        lastname: 'Tiglaw',
        email: 'ctiglaw@hau.edu.ph',
      },
      {
        id: 103,
        firstname: 'John',
        lastname: 'Cena',
        email: 'jcena@hau.edu.ph',
      },
      {
        id: 104,
        firstname: 'Gab',
        lastname: 'Pregnantzy',
        email: 'Gpregnant123@hau.edu.ph',
      },
      {
        id: 105,
        firstname: 'Sean',
        lastname: 'Tienzo',
        email: 'stienzo@hau.edu.ph',
      },
    ];
  }
}
