class Configuracion {
	private static instancia: Configuracion;
	private mapa = new Map<string, any>();

	private constructor() {}

	public static obtenerInstancia(): Configuracion {
		if (!Configuracion.instancia) {
			Configuracion.instancia = new Configuracion();
		}
		return Configuracion.instancia;
	}

	public set(clave: string, valor: any): void {
		this.mapa.set(clave, valor);
	}

	public get<T = any>(clave: string): T | undefined {
		return this.mapa.get(clave);
	}
}

const conf1 = Configuracion.obtenerInstancia();
const conf2 = Configuracion.obtenerInstancia();

conf1.set("modo", "producción");
console.log("Singleton OK:", conf2.get("modo"));