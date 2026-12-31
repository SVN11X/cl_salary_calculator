// Configuración por defecto y manejo de almacenamiento local
export const CONFIG_DEFAULT = {
    // Respaldo si mindicador.cl no responde: UF del 1 de enero y UTM de enero de 2027
    UF: 41686.55,
    UTM: 73239,
    // Topes de 2026. Rigen hasta que la Superintendencia de Pensiones informe los de 2027, a comienzos de año:
    // https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html
    TOPE_IMPONIBLE_UF: 90.0,
    TOPE_CESANTIA_UF: 135.2,
    TASA_AFP_OBLIGATORIA: 0.10,
    // Aporte del trabajador. En plazo fijo paga todo el empleador:
    // https://www.afc.cl/empleadores/esta-formando-una-empresa/cotizaciones-cuanto-y-como-debo-pagar/
    TASA_CESANTIA_INDEFINIDO: 0.006,
    TASA_CESANTIA_PLAZO_FIJO: 0,
    TASA_FONASA: 0.07,
};

// Comisiones consultadas el 31-12-2026: https://www.spensiones.cl/portal/institucional/594/w3-article-2815.html
export const AFP_LIST = [
    { nombre: 'Capital', comision: 1.44 },
    { nombre: 'Cuprum', comision: 1.44 },
    { nombre: 'Habitat', comision: 1.27 },
    { nombre: 'PlanVital', comision: 1.16 },
    { nombre: 'ProVida', comision: 1.45 },
    { nombre: 'Modelo', comision: 0.58 },
    { nombre: 'Uno', comision: 0.46 },
];

// Tramos mensuales del impuesto único en UTM: https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2027.htm
export const TRAMOS_IMPUESTO = [
    { desde: 0, hasta: 13.5, factor: 0.00, rebaja: 0.00 },
    { desde: 13.5, hasta: 30.0, factor: 0.04, rebaja: 0.54 },
    { desde: 30.0, hasta: 50.0, factor: 0.08, rebaja: 1.74 },
    { desde: 50.0, hasta: 70.0, factor: 0.135, rebaja: 4.49 },
    { desde: 70.0, hasta: 90.0, factor: 0.23, rebaja: 11.14 },
    { desde: 90.0, hasta: 120.0, factor: 0.304, rebaja: 17.80 },
    { desde: 120.0, hasta: 310.0, factor: 0.35, rebaja: 23.32 },
    { desde: 310.0, hasta: Infinity, factor: 0.40, rebaja: 38.82 },
];

// Clave para localStorage. La versión anterior guardaba también las tasas, y las antiguas volvían en cada visita.
const STORAGE_KEY = 'cl_salary_calc_config_v2';

// Cargar configuración guardada o usar default
export function loadConfig() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            return { ...CONFIG_DEFAULT, ...JSON.parse(saved) };
        } catch (e) {
            console.warn('Error al leer configuración guardada');
        }
    }
    return { ...CONFIG_DEFAULT };
}

// Guardar solo lo que difiere del valor por defecto, para que un cambio de topes o tasas llegue a todos
export function saveConfig(config) {
    const cambios = Object.entries(config).filter(([clave, valor]) => valor !== CONFIG_DEFAULT[clave]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(cambios)));
}

// Resetear a valores por defecto
export function resetConfig() {
    localStorage.removeItem(STORAGE_KEY);
    return { ...CONFIG_DEFAULT };
}
