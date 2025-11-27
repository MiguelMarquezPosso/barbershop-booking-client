import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {MenuService} from '../menu.service';

@Component({
  selector: 'app-menu-vista',
  imports: [],
  templateUrl: './menu-vista.component.html',
  styleUrl: './menu-vista.component.css'
})
export class MenuVistaComponent {
  constructor(
    private menuService: MenuService,
    private router: Router
  ) { }

  agendar() {
    this.router.navigate([`/cita/agendar`]);
  }

  buscar() {
    this.router.navigate([`/cita/lista`]);
  }
}
