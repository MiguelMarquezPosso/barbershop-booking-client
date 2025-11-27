import { Routes } from '@angular/router';
import {MenuVistaComponent} from './menu/menu-vista/menu-vista.component';
import {CitaAgendarComponent} from './cita/cita-agendar/cita-agendar.component';
import {CitaListaComponent} from './cita/cita-lista/cita-lista.component';

export const routes: Routes = [
  {path: 'menu', component: MenuVistaComponent},
  {path: 'cita/agendar', component: CitaAgendarComponent},
  {path: 'cita/lista', component: CitaListaComponent}, // Equivalente en Spring Boot:
  {path: '', pathMatch: 'full', redirectTo: 'menu'} // Equivalente en Spring Boot:
];
