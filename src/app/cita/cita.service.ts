import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {CitaDto} from '../dto/cita-dto';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CitaService {

  private httpOptions = {
    headers: new HttpHeaders(
      {
        "Content-Type": "application/json"
      }
    )
  }

  constructor(
    private http: HttpClient
  ) { }

  crearCita(citaDTO: CitaDto): Observable<CitaDto> {
    return this.http.post<CitaDto>(
      `${environment.serverUrl}/cita`,
      citaDTO,
      this.httpOptions
    )
  }

  listarCitasPorFecha(fechaCitas: string): Observable<CitaDto[]> {
    return this.http.get<CitaDto[]>(`${environment.serverUrl}/cita/lista/${fechaCitas}`);
  }
}
