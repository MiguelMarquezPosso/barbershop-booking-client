import {Component, Input} from '@angular/core';
import {CitaDto} from '../../dto/cita-dto';
import {CitaService} from '../cita.service';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-cita-lista',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './cita-lista.component.html',
  styleUrl: './cita-lista.component.css'
})
export class CitaListaComponent {
  @Input()
  parametroFecha: string | undefined;
  @Input()
  parametroCitas: CitaDto[] | undefined;

  constructor(
    private citaService: CitaService,
    private router: Router
  ) { }

  buscarCitas() {
    if (!this.parametroFecha) {
      console.error('Error: La fecha no está definida');
      alert('No se puede buscar citas en este momento. La fecha no está cargada correctamente.');
      return;
    }

    this.citaService.listarCitasPorFecha(this.parametroFecha).subscribe({
      next: (listaCitas) => {
        this.parametroCitas = listaCitas;
      },
      error: (error) => {
        console.error('Error al buscar citas:', error);
        if (error.status === 404) {
          alert('No se encontraron citas para la fecha seleccionada.');
          this.parametroCitas = []; // para que se muestre el mensaje "no hay citas"
        } else {
          alert('Error al buscar citas. Intente nuevamente más tarde.');
        }
      }
    });
  }

  cancelarBusqueda(): void {
    this.router.navigate(['']);
  }
}
