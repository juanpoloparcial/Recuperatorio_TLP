interface Equipo {
  detalle(): string;
}

class Servi implements Equipo {
  constructor(
    public modelo: string,
    public memoria: string,
    public procesador: string
  ) {}

  detalle(): string {
    return `Equipo: Servidor | Modelo: ${this.modelo} | Memoria: ${this.memoria} | CPU: ${this.procesador}`;
  }
}

class Lapt implements Equipo {
  constructor(
    public modelo: string,
    public memoria: string,
    public procesador: string
  ) {}

  detalle(): string {
    return `Equipo: Laptop | Modelo: ${this.modelo} | Memoria: ${this.memoria} | CPU: ${this.procesador}`;
  }
}

class EquipoFactory {
  crearEquipo(
    tipo: string,
    modelo: string,
    memoria: string,
    procesador: string
  ): Equipo {
    const t = tipo.toLowerCase();
    if (t === "servidor") return new Servi(modelo, memoria, procesador);
    if (t === "laptop") return new Lapt(modelo, memoria, procesador);
    throw new Error("Tipo no reconocido: " + tipo);
  }
}

const factory = new EquipoFactory();
const server = factory.crearEquipo("Servidor", "Dell PowerEdge", "32 GB", "Xeon");
console.log(server.detalle());

