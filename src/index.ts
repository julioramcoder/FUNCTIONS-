import { kStringMaxLength } from "node:buffer";
import { log } from "node:console";
import { title } from "node:process";

// ==========================================
// TIPOS E INTERFACES
// ==========================================

type Rol = "frontend" | "backend" | "fullstack" | "QA" | "DevOps";
type Nivel = "junior" | "mid" | "senior" | "lead";
type EstadoBug = "abierto" | "en revisión" | "resuelto" | "cerrado";
type Prioridad = "baja" | "media" | "alta" | "crítica";
type EstadoPR = "borrador" | "abierto" | "aprobado" | "mergeado" | "rechazado";

interface Desarrollador {
  readonly id: number;
  nombre: string;
  rol: Rol;
  nivel: Nivel;
  stack: string[];
  disponible: boolean;
  email: string;
}

interface Bug {
  readonly id: number;
  titulo: string;
  descripcion: string;
  prioridad: Prioridad;
  estado: EstadoBug;
  idAsignado: number;
  fechaReporte: [number, number, number];
  reproducible: boolean;
  ambiente: "desarrollo" | "staging" | "producción";
}

interface PullRequest {
  readonly id: number;
  titulo: string;
  rama: string;
  estado: EstadoPR;
  idAutor: number;
  lineasAgregadas: number;
  lineasEliminadas: number;
  archivosModificados: number;
  revisores: number[];
}

interface Proyecto {
  readonly id: number;
  nombre: string;
  repositorio: string;
  stack: string[];
  bugs: Bug[];
  pullRequests: PullRequest[];
}

interface ResumenDev {
  nombre: string;
  rol: Rol;
  nivel: Nivel;
  bugsAsignados: number;
  bugsResueltos: number;
  prsAbiertos: number;
  disponible: boolean;
}

// ==========================================
// DATOS DE PRUEBA
// ==========================================

//Datos de prueba — ya definidos, no los modifiquen

const dev1: Desarrollador = {
  id: 1,
  nombre: "Valentina Torres",
  rol: "fullstack",
  nivel: "senior",
  stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
  disponible: true,
  email: "v.torres@devteam.co"
};

const dev2: Desarrollador = {
  id: 2,
  nombre: "Sebastián Molina",
  rol: "backend",
  nivel: "mid",
  stack: ["Node.js", "Express", "MongoDB", "Docker"],
  disponible: false,
  email: "s.molina@devteam.co"
};

const dev3: Desarrollador = {
  id: 3,
  nombre: "Camila Ríos",
  rol: "frontend",
  nivel: "junior",
  stack: ["TypeScript", "React", "CSS"],
  disponible: true,
  email: "c.rios@devteam.co"
};

const dev4: Desarrollador = {
  id: 4,
  nombre: "Andrés Peña",
  rol: "QA",
  nivel: "lead",
  stack: ["Cypress", "Jest", "Postman", "TypeScript"],
  disponible: true,
  email: "a.pena@devteam.co"
};

const equipo: Desarrollador[] = [dev1, dev2, dev3, dev4];

const bug1: Bug = {
  id: 101,
  titulo: "Login falla en Safari móvil",
  descripcion: "El botón de login no responde en Safari versión 16 en iOS",
  prioridad: "crítica",
  estado: "abierto",
  idAsignado: 1,
  fechaReporte: [12, 3, 2025],
  reproducible: true,
  ambiente: "producción"
};

const bug2: Bug = {
  id: 102,
  titulo: "Tabla de usuarios no pagina correctamente",
  descripcion: "Al pasar de la página 3 en adelante los datos se repiten",
  prioridad: "alta",
  estado: "en revisión",
  idAsignado: 3,
  fechaReporte: [18, 3, 2025],
  reproducible: true,
  ambiente: "staging"
};

const bug3: Bug = {
  id: 103,
  titulo: "Timeout en endpoint /api/reportes",
  descripcion: "El endpoint demora más de 30 segundos con más de 500 registros",
  prioridad: "baja",
  estado: "abierto",
  idAsignado: 2,
  fechaReporte: [20, 3, 2025],
  reproducible: false,
  ambiente: "producción"
};

const bug4: Bug = {
  id: 104,
  titulo: "Typo en mensaje de confirmación",
  descripcion: "Dice 'guardardo' en vez de 'guardado'",
  prioridad: "baja",
  estado: "resuelto",
  idAsignado: 3,
  fechaReporte: [22, 3, 2025],
  reproducible: true,
  ambiente: "desarrollo"
};

const bug5: Bug = {
  id: 105,
  titulo: "Memory leak en dashboard de métricas",
  descripcion: "El componente no libera suscripciones al desmontar",
  prioridad: "crítica",
  estado: "abierto",
  idAsignado: 1,
  fechaReporte: [25, 3, 2025],
  reproducible: true,
  ambiente: "producción"
};

const bugeos : Bug [] = [bug1, bug2, bug3,bug4,bug5] 

const pr1: PullRequest = {
  id: 201,
  titulo: "feat: autenticación con Google OAuth",
  rama: "feature/google-oauth",
  estado: "abierto",
  idAutor: 1,
  lineasAgregadas: 320,
  lineasEliminadas: 45,
  archivosModificados: 8,
  revisores: [2, 4]
};

const pr2: PullRequest = {
  id: 202,
  titulo: "fix: corregir paginación en tabla de usuarios",
  rama: "fix/paginacion-usuarios",
  estado: "aprobado",
  idAutor: 3,
  lineasAgregadas: 28,
  lineasEliminadas: 15,
  archivosModificados: 2,
  revisores: [1]
};

const pr3: PullRequest = {
  id: 203,
  titulo: "refactor: optimizar queries de reportes",
  rama: "refactor/queries-reportes",
  estado: "borrador",
  idAutor: 2,
  lineasAgregadas: 180,
  lineasEliminadas: 210,
  archivosModificados: 5,
  revisores: []
};

const pr4: PullRequest = {
  id: 204,
  titulo: "chore: actualizar dependencias Q1 2025",
  rama: "chore/deps-q1",
  estado: "rechazado",
  idAutor: 4,
  lineasAgregadas: 12,
  lineasEliminadas: 12,
  archivosModificados: 1,
  revisores: [1, 2]
};

const pullers : PullRequest [] = [pr1, pr2, pr3, pr4]

// ==========================================
// BLOQUE 1 — FUNCIONES DE UTILIDAD
// ==========================================

type arraydate = [day: number, month: number, year: number];

function declaration1(date: arraydate): string {
  const [day, month, year] = date;
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre"
  ];

  if (month < 1 || month > 12) {
    throw new Error("invalid month");
  }

  const dateObject = new Date(year, month - 1, day);
  if (dateObject.getDate() !== day || dateObject.getMonth() !== month - 1 || dateObject.getFullYear() !== year) {
    throw new Error("invalid day");
  }

  return `${day} de ${months[month - 1]} de ${year}`;
}

const date: arraydate = [12, 3, 2026];
console.log(`la fecha que ustd ha solicitado es`, declaration1(date));

function presentDeveloper(dev: Desarrollador): string {
  const nivelMayus = dev.nivel.toUpperCase();
  const disponibleText = dev.disponible ? "Disponible" : "No disponible";
  return `Nivel: ${nivelMayus}, Nombre: ${dev.nombre}, Rol: ${dev.rol}, Estado: ${disponibleText}`;
}

// get a developer 



function developers(dev: Desarrollador): string {
  const nivelMayus = dev.nivel.toUpperCase();
  const disponibleText = dev.disponible ? "Disponible" : "No disponible";

  return `Nivel: ${nivelMayus}, Nombre: ${dev.nombre}, Rol: ${dev.rol}, Estado: ${disponibleText}`;
}

console.log(developers(dev1));

// ==========================================
// BLOQUE 2 — BÚSQUEDA Y FILTRADO
// ==========================================

function clasification(clasifi: Bug): boolean {
  const condition1 = clasifi.prioridad === "alta" || clasifi.prioridad === "crítica";
  const condition2 = clasifi.estado !== "resuelto" && clasifi.estado !== "cerrado";
  const condition3 = clasifi.ambiente === "staging" || clasifi.ambiente === "producción";

  return condition1 && condition2 && condition3;
}

console.log(clasification(bug1));
console.log(clasification(bug2));
console.log(clasification(bug3));
console.log(clasification(bug4));
console.log(clasification(bug5));

const devAvailables = (dev: Desarrollador[]): Desarrollador[] => {
  return dev.filter((p) => p.disponible === true);
};

console.log(devAvailables(equipo).map((d) => d.nombre));

const bugsByEstado = (errores: Bug[], estado: EstadoBug): Bug[] => {
  return errores.filter((p) => p.estado === estado);
};

console.log(bugsByEstado(bugeos, "abierto").map((b) => b.titulo));

const bugsByDeveloperId = (bugsList: Bug[], id: number): Bug[] => {
  return bugsList.filter((p) => p.idAsignado === id);
};

console.log(bugsByDeveloperId(bugeos, 1).map((b) => b.titulo));

const pullR = (puller: PullRequest[]): PullRequest[] => {
  return puller.filter((p) => p.revisores.length === 0);
};

console.log(pullR(pullers).map((pr) => pr.titulo));

// ==========================================
// BLOQUE 3 — ARROW FUNCTIONS DE UNA LÍNEA
// ==========================================

const isSeniorOrLead = (dev: Desarrollador): boolean => dev.nivel === "senior" || dev.nivel === "lead";

const bugTitleBySeverity = (bug: Bug): string =>
  bug.prioridad === "crítica" ? bug.titulo.toUpperCase() : bug.titulo;

const isPullRequestApprovedWithReviewers = (pr: PullRequest): boolean =>
  pr.estado === "aprobado" && pr.revisores.length > 0;

const getDeveloperNameById = (devs: Desarrollador[], id: number): string =>
  devs.find((dev) => dev.id === id)?.nombre ?? `Desarrollador con id ${id} no encontrado`;

// ==========================================
// BLOQUE 4 — CONSTRUCCIÓN Y CÁLCULO
// ==========================================

const buildResumenDev = (dev: Desarrollador, bugsList: Bug[], prsList: PullRequest[]): ResumenDev => {
  const assignedBugs = bugsByDeveloperId(bugsList, dev.id);
  const openPrs = prsList.filter((pr) => pr.idAutor === dev.id && pr.estado === "abierto");

  return {
    nombre: dev.nombre,
    rol: dev.rol,
    nivel: dev.nivel,
    bugsAsignados: assignedBugs.length,
    bugsResueltos: assignedBugs.filter((bug) => bug.estado === "resuelto").length,
    prsAbiertos: openPrs.length,
    disponible: dev.disponible
  };
};

const countBugsByEstado = (bugsList: Bug[]) => {
  return {
    abiertos: bugsByEstado(bugsList, "abierto").length,
    enRevision: bugsByEstado(bugsList, "en revisión").length,
    resueltos: bugsByEstado(bugsList, "resuelto").length,
    cerrados: bugsByEstado(bugsList, "cerrado").length
  };
};

const getAllTechnologies = (devs: Desarrollador[]): string[] => {
  const allTechs = devs.flatMap((dev) => dev.stack.map((tech) => tech.toLowerCase()));
  return Array.from(new Set(allTechs));
};

const printProjectReport = (project: Proyecto, devs: Desarrollador[]): void => {
  console.log("Reporte del proyecto:");
  console.log(`Nombre: ${project.nombre}`);
  console.log(`Repositorio: ${project.repositorio}`);
  console.log(`Bugs totales: ${project.bugs.length}`);
  console.log(`PRs totales: ${project.pullRequests.length}`);
  console.log("Bugs:");
  project.bugs.forEach((bug) => {
    console.log(`- ${bug.titulo} [${bug.estado}]`);
  });
  console.log("Pull requests:");
  project.pullRequests.forEach((pr) => {
    console.log(`- ${pr.titulo} [${pr.estado}]`);
  });
};

// ==========================================
// BLOQUE 5 — AUDITORÍA
// ==========================================

const generateBugAlerts = (bugsList: Bug[], devs: Desarrollador[]): string[] => {
  const alerts: string[] = [];

  bugsList.forEach((bug) => {
    if (bug.prioridad === "crítica" && bug.estado === "abierto" && bug.ambiente === "producción") {
      alerts.push(`Bug crítico abierto en producción: ${bug.titulo}`);
    }
    if (bug.estado === "abierto" && !bug.reproducible) {
      alerts.push(`Bug no reproducible abierto: ${bug.titulo}`);
    }
  });

  const openBugs = bugsList.filter((bug) => bug.estado === "abierto");
  const bugCounts: Record<number, number> = {};

  openBugs.forEach((bug) => {
    bugCounts[bug.idAsignado] = (bugCounts[bug.idAsignado] ?? 0) + 1;
  });

  Object.entries(bugCounts).forEach(([id, count]) => {
    if (count >= 2) {
      alerts.push(`Desarrollador con muchos bugs abiertos: ${getDeveloperNameById(devs, Number(id))}`);
    }
  });

  bugsList.forEach((bug) => {
    const dev = devs.find((d) => d.id === bug.idAsignado);
    if (bug.estado === "en revisión" && dev && !dev.disponible) {
      alerts.push(`Bug en revisión con dev no disponible: ${bug.titulo}`);
    }
  });

  return alerts;
};

const generatePullRequestAlerts = (prs: PullRequest[], devs: Desarrollador[]): string[] => {
  const alerts: string[] = [];

  prs.forEach((pr) => {
    if (pr.estado === "abierto" && pr.revisores.length === 0) {
      alerts.push(`PR abierto sin revisores: ${pr.titulo}`);
    }
    if (pr.estado === "aprobado" && pr.lineasAgregadas + pr.lineasEliminadas > 200) {
      alerts.push(`PR aprobado muy grande: ${pr.titulo}`);
    }
    const autor = devs.find((d) => d.id === pr.idAutor);
    if (autor && !autor.disponible) {
      alerts.push(`PR cuyo autor no está disponible: ${pr.titulo}`);
    }
  });

  return alerts;
};

// ==========================================
// DEMOSTRACIÓN DE FUNCIONES
// ==========================================

console.log(buildResumenDev(dev1, bugeos, pullers));
console.log(countBugsByEstado(bugeos));
console.log(getAllTechnologies(equipo));
printProjectReport({
  id: 1,
  nombre: "Proyecto demo",
  repositorio: "https://github.com/demo/proyecto",
  stack: ["TypeScript", "Node.js"],
  bugs: bugeos,
  pullRequests: pullers
}, equipo);
console.log(generateBugAlerts(bugeos, equipo));
console.log(generatePullRequestAlerts(pullers, equipo));


