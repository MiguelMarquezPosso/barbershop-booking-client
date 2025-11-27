import {Component, Input} from '@angular/core';
import {Router} from '@angular/router';
import {CitaService} from '../cita.service';
import {CitaDto} from '../../dto/cita-dto';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-cita-agendar',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './cita-agendar.component.html',
  styleUrl: './cita-agendar.component.css'
})
export class CitaAgendarComponent {
  @Input() parametroCita: CitaDto | undefined;

  ngOnInit(): void {
    if (!this.parametroCita) {
      this.parametroCita = new CitaDto(0, 0, '', '', 0, '', '');
    }
  }

  constructor(
    private citaService: CitaService,
    private router: Router
  ) { }

  registrarCita() {
    if (!this.parametroCita) {
      console.error('Error: La cita no está definida');
      alert('No se puede agendar la cita en este momento. La cita no está cargada correctamente.');
      return;
    }

    this.citaService.crearCita(this.parametroCita).subscribe({
      next: (respuesta: CitaDto) => {
        // Actualizamos el modelo local con la respuesta del servidor
        this.parametroCita = respuesta;
        alert("Cita agendada correctamente");
        // Navegamos después de que se confirme la actualización
        this.router.navigate(['']);
      },
      error: (error) => {
        console.error('Error al agendar la cita:', error);
        alert('No se pudo agendar la cita. Por favor, inténtelo de nuevo más tarde.');
      }
    });
  }

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  cancelarCita(): void {
    this.router.navigate(['']);
  }
}
