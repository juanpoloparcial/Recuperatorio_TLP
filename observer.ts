interface IObservador {
  avisar(parametro: any): void;
}

class Soporte implements IObservador {
  constructor(private nombre: string) {}
  avisar(parametro: any): void {
    console.log(`Soporte ${this.nombre} notificado:`, parametro);
  }
}

class Equipo {
  private observadores: IObservador[] = [];
  public estado: string;

  constructor(public nombre: string, public tipo: string, estado: string) {
    this.estado = estado;
  }

  agregarObservador(observador: IObservador): void {
    this.observadores.push(observador);
  }

  eliminarObservador(observador: IObservador): void {
    this.observadores = this.observadores.filter((obs) => obs !== observador);
  }

  cambiarEstado(nuevoEstado: string): void {
    this.estado = nuevoEstado;
    this.notificarObservadores();
  }

  private notificarObservadores(): void {
    this.observadores.forEach((obs) =>
      obs.avisar(`Estado de ${this.nombre}: ${this.estado}`)
    );
  }
}

const soporte = new Soporte("Mesa1");
const equipo = new Equipo("Notebook HP", "Portátil", "Disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("En reparación");