export class CitaDto {
  constructor(
    public id: number,
    public cedula: number,
    public nombres: string,
    public apellidos: string,
    public edad: number,
    public fecha: string,
    public hora: string
  ) { }
}
