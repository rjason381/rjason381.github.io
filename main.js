"use strict";

const caletaFront = {
  id: "fachada",
  label: "Fachada",
  place: "Chimbote · Render de fachada",
  img: "caleta-fachada.webp",
  alt: "Render de la fachada y el acceso principal del Hospital La Caleta, en Chimbote",
  model: "caleta-revizto-fachada.png",
  modelAlt: "Fachada principal y explanada del Hospital La Caleta en el modelo de Revizto",
};
const caletaAerial = {
  id: "aerea",
  label: "Vista aérea",
  place: "Chimbote · Render aéreo",
  img: "caleta-aerea.webp",
  alt: "Render aéreo del Hospital La Caleta con el bloque principal y los edificios de servicios",
  model: "caleta-revizto-aerea.png",
  modelAlt: "Vista aérea posterior del conjunto hospitalario y de las redes de cubierta en Revizto",
  cover:
    "En La Caleta coordino el modelado de alumbrado, tomacorrientes y salidas para equipos biomédicos. Reviso los modelos antes de publicarlos en Revizto.",
};
const projects = [
  {
    id: "caleta",
    name: "Hospital La Caleta",
    sector: "salud",
    place: "Chimbote, Áncash",
    img: caletaAerial.img,
    alt: caletaAerial.alt,
    views: [
      caletaFront,
      caletaAerial,
      {
        id: "esquema",
        label: "Esquema",
        img: "caleta.svg",
        alt: "Esquema conceptual de bandejas y luminarias de un módulo hospitalario",
      },
    ],
    role: "Coordinador BIM de instalaciones eléctricas",
    summary: "Coordinación eléctrica y planificación de modelos y planos por bloque y nivel.",
    context:
      "Las bandejas y canalizaciones eléctricas comparten los corredores con otras redes del hospital. Reviso los cruces con los equipos de diseño y modelado para resolver las interferencias antes de emitir los planos.",
    tasks: [
      "Con JeiPlan programo las entregas por bloque y nivel, asigno responsables y comparo el avance semanal con lo previsto.",
      "Coordino el modelado de alumbrado, tomacorrientes y salidas para equipos biomédicos.",
      "Reviso familias, parámetros IFC, tablas de metrados y georreferenciación antes de publicar los modelos en Revizto.",
    ],
    tech: "Revit · IFC · Revizto · JeiPlan · Coordinación MEP",
    company: "Sinohydro",
    period: "Desde agosto de 2026",
  },
  {
    id: "lorena",
    name: "Hospital Antonio Lorena",
    sector: "salud",
    place: "Cusco",
    img: "lorena.webp",
    alt: "Vista del ingreso principal al Hospital Antonio Lorena, en Cusco",
    role: "Coordinación BIM y modelado MEP",
    summary: "Compatibilización de instalaciones y estructuras en un hospital de nivel III-1.",
    context:
      "Participé en distintas etapas del hospital, desde la asistencia de proyecto con Dechini y el modelado con DIAR Ingenieros hasta la coordinación de instalaciones con Cabacor. El reto fue compatibilizar las redes sanitarias, eléctricas, mecánicas y de comunicaciones con la estructura.",
    tasks: [
      "En Cabacor lideré a cinco modeladores en la compatibilización de las instalaciones del hospital.",
      "Coordiné la resolución de interferencias en sesiones ICE y di seguimiento a las correcciones en Revizto.",
      "Automaticé la asignación de códigos UNIFORMAT II y revisé los parámetros utilizados para extraer metrados.",
    ],
    tech: "Revit · Navisworks · Revizto · Autodesk Construction Cloud",
    company: "Dechini · DIAR Ingenieros · Cabacor",
    cover:
      "En el Hospital Antonio Lorena coordiné a cinco modeladores y trabajé con los especialistas para resolver interferencias entre redes y estructuras.",
  },
  {
    id: "santa-rosa",
    name: "Vía Expresa Santa Rosa",
    sector: "infraestructura",
    place: "Callao",
    img: "santa-rosa.webp",
    alt: "Modelo de coordinación del viaducto y sus accesos",
    role: "Coordinador BIM",
    summary: "Planificación del modelado y revisión de interferencias con redes existentes.",
    context:
      "El viaducto y sus accesos exigían coordinar el diseño vial con las redes de servicios. El trabajo combinó la planificación de entregas con la verificación de interferencias en campo.",
    tasks: [
      "Elaboré el Plan de Ejecución BIM y el cronograma de modelado por especialidad.",
      "Modelé las redes de instalaciones y coordiné la revisión de cruces en Navisworks y la reubicación de redes sanitarias.",
      "Desarrollé una aplicación para medir el avance de los entregables según el MIDP y comuniqué al cliente las desviaciones detectadas.",
    ],
    tech: "Navisworks · Planificación 4D · PEB · MIDP",
    extra: "redes.webp",
    company: "Dechini DSE Ingeniería",
    cover:
      "En Dechini preparé el Plan de Ejecución BIM de la Vía Expresa Santa Rosa y coordiné la revisión de cruces con las redes de servicios del Callao.",
  },
  {
    id: "eimi",
    name: "Pabellón EIMI",
    sector: "edificacion",
    place: "Universidad del Pacífico",
    img: "eimi.webp",
    alt: "Modelo BIM del pabellón con estructura y niveles subterráneos",
    role: "Coordinación BIM y gestión VDC",
    summary: "Seguimiento de entregables, procura y costos durante el diseño y la obra.",
    context:
      "El equipo necesitaba relacionar el avance de diseño con los entregables, las compras y el control de la inversión. Organicé la información de las especialidades para poder revisarla en conjunto.",
    tasks: [
      "Configuré el entorno común de datos y gestioné interferencias con Navisworks y Autodesk Construction Cloud.",
      "Integré indicadores VDC en el tablero de control de entregables y comparé el avance con el MIDP.",
      "Preparé el modelo multidisciplinario conforme a obra y extraje metrados para el control del CAPEX.",
    ],
    tech: "Autodesk Construction Cloud · Navisworks · VDC · MIDP",
    company: "Dechini DSE Ingeniería",
  },
  {
    id: "bernales",
    name: "Hospital Sergio E. Bernales",
    sector: "salud",
    place: "Comas, Lima",
    img: "bernales.webp",
    alt: "Vista exterior del proyecto hospitalario Sergio E. Bernales en Collique",
    role: "Coordinación BIM y transformación digital",
    summary: "Control de entregas de diseño y seguimiento de incidencias entre especialidades.",
    context:
      "Para revisar el avance del diseño hospitalario, el equipo de gestión necesitaba saber qué modelos se habían entregado, qué observaciones seguían abiertas y qué entregas requerían atención.",
    tasks: [
      "Acordé con el equipo BIM de la oficina de gestión de proyectos cómo controlar las entregas de cada especialidad.",
      "Coordiné la detección y el seguimiento de interferencias en Revizto.",
      "Desarrollé una aplicación basada en el plan maestro de entrega de información (MIDP) y un tablero para revisar el avance del diseño.",
    ],
    tech: "Revizto · MIDP · Power BI · Gestión de información",
    company: "Dechini DSE Ingeniería",
    cover:
      "En Dechini coordiné las entregas de diseño del Hospital Sergio E. Bernales y desarrollé una aplicación para seguir el avance de cada especialidad.",
  },
  {
    id: "villa",
    name: "Country Club Villa",
    sector: "edificacion",
    place: "Lima",
    img: "villa.webp",
    alt: "Vista del modelo del conjunto recreativo Country Club Villa",
    role: "Coordinación BIM y gestión de diseño",
    summary: "Control de diseño, información de obra y metrados para el presupuesto de inversión.",
    context:
      "Acompañé el proyecto desde la etapa conceptual hasta el desarrollo del modelo conforme a obra. La revisión de información debía ser consistente entre las distintas entregas y especialidades.",
    tasks: [
      "Configuré el entorno de datos, coordiné las interferencias del modelo y preparé un tablero de seguimiento.",
      "Automaticé la revisión de los requisitos de información de los modelos. El tiempo de revisión se redujo entre un 70 % y un 80 %.",
      "Extraje metrados para el control de la inversión y el seguimiento de la procura.",
    ],
    tech: "Autodesk Forma · Navisworks · LOIN · CAPEX",
    company: "Dechini DSE Ingeniería",
  },
  {
    id: "rosales",
    name: "Torre Rosales",
    sector: "edificacion",
    place: "Oficinas y hotel",
    role: "Coordinador BIM",
    summary: "Auditoría de modelos y control de calidad de la información.",
    context:
      "El diseño de uso mixto requería una revisión conjunta de arquitectura, estructuras e instalaciones para detectar inconsistencias antes de la ejecución.",
    tasks: [
      "Comprobé los requisitos de información de los modelos de cada especialidad.",
      "Identifiqué interferencias geométricas y registré las observaciones con los responsables.",
      "Preparé informes de revisión y propuestas de mejora para el equipo de diseño.",
    ],
    tech: "Navisworks Manage · Control de calidad BIM · LOIN",
    company: "Dechini DSE Ingeniería",
  },
  {
    id: "pardo",
    name: "Edificio Pardo 200",
    sector: "edificacion",
    place: "Vivienda multifamiliar",
    role: "Modelado y coordinación de instalaciones",
    summary: "Modelado MEP, compatibilización de redes y documentación técnica.",
    context:
      "Trabajé en la coordinación de redes mecánicas, eléctricas y sanitarias con el diseño arquitectónico y estructural del edificio multifamiliar.",
    tasks: [
      "Modelé las instalaciones de cada especialidad en Revit y elaboré los planos a partir del modelo.",
      "Revisé los cruces entre redes y coordiné el levantamiento de observaciones constructivas.",
      "Preparé documentación técnica de apoyo para el proceso de certificación LEED.",
    ],
    tech: "Revit MEP · Compatibilización · Documentación técnica",
    company: "DIAR Ingenieros",
  },
  {
    id: "real-plaza",
    name: "Real Plaza Nuevo Chimbote",
    sector: "edificacion",
    place: "Nuevo Chimbote",
    company: "Dechini DSE Ingeniería",
    role: "Coordinación y gestión BIM",
    summary: "Auditorías de información, control de metrados y capacitación del equipo.",
    context:
      "En el proyecto comercial de Real Plaza trabajé en el control de calidad de los modelos y en la trazabilidad de incidencias y solicitudes de información.",
    tasks: [
      "Actualicé el Plan de Ejecución BIM y administré el entorno común de datos.",
      "Automaticé las auditorías LOIN y reduje el tiempo de revisión entre un 70 % y un 80 %.",
      "Contrasté metrados para el control del CAPEX y capacité al equipo de Real Plaza.",
    ],
    tech: "Autodesk Forma · Navisworks · Model Coordination · LOIN",
  },
  {
    id: "aeropuerto",
    name: "Aeropuerto Internacional Jorge Chávez",
    sector: "infraestructura",
    place: "Callao",
    company: "Cabacor",
    role: "Modelado y coordinación BIM",
    summary: "Verificación de correcciones con HoloBuilder y documentación conforme a obra.",
    context:
      "La documentación del nuevo aeropuerto requería comprobar que los elementos ejecutados coincidieran con las correcciones del modelo.",
    tasks: [
      "Desarrollé el modelo BIM conforme a obra.",
      "Detecté y registré interferencias en Navisworks y comprobé las correcciones con HoloBuilder.",
      "Generé los planos finales a partir del modelo actualizado.",
    ],
    tech: "Navisworks · HoloBuilder · Modelado as-built",
  },
  {
    id: "caceres",
    name: "Parque Cáceres",
    sector: "infraestructura",
    place: "Espacio público",
    company: "Dechini DSE Ingeniería",
    role: "Coordinación BIM",
    summary: "Requisitos de información y gestión de entregas de los proyectistas.",
    context:
      "En la renovación del parque coordiné los requisitos de información desde la contratación de especialidades hasta la revisión de sus entregables.",
    tasks: [
      "Definí los requisitos de intercambio de información para las especialidades.",
      "Consolidé y aprobé el Plan de Ejecución BIM de los proyectistas.",
      "Desarrollé un portal de accesos y una aplicación para controlar el avance de los entregables.",
    ],
    tech: "Autodesk Forma · EIR · PEB · MIDP",
  },
  {
    id: "promart",
    name: "Tiendas Promart",
    sector: "edificacion",
    place: "Ate y Sullana",
    company: "Cabacor",
    role: "Modelador BIM",
    summary: "Modelado de instalaciones y planos para el expediente municipal.",
    context:
      "Para las tiendas de Ate y Sullana trabajé en los modelos de instalaciones y en la preparación de documentación de seguridad.",
    tasks: [
      "Modelé las instalaciones mecánicas, eléctricas y sanitarias.",
      "Elaboré los planos para el expediente municipal de seguridad.",
    ],
    tech: "Revit · MEP · Documentación técnica",
  },
];

const one = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => [...root.querySelectorAll(s)];
const sector = { salud: "Salud", edificacion: "Edificación", infraestructura: "Infraestructura" };
const icon = (name) => `<svg aria-hidden="true" class="ico ${name}"><use href="#${name}"></use></svg>`;
const projectById = (id) => projects.find((item) => item.id === id);
const imgPath = (file) => "assets/" + file;
const menu = one(".mobile-toggle");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  one(".mast").classList.toggle("expanded", open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});
one(".mast").addEventListener("focusout", (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
});

// The cover stays still until someone changes the slide.
const features = ["caleta", "bernales", "lorena", "santa-rosa"].map(projectById);
const slides = features.flatMap((project) => {
  const views = project.views?.filter((view) => view.model) || [project];
  return views.map((view) => ({ project, view }));
});
const cover = one(".hero-images");
const caption = one(".spotlight");
const initialIntro = one(".intro p").textContent.trim();
one(".total").textContent = String(slides.length).padStart(2, "0");
one(".progress").style.setProperty("--views", slides.length);
let current = 0;
slides.slice(1).forEach(({ view }) => {
  const img = new Image();
  img.alt = "";
  img.dataset.view = view.id;
  img.fetchPriority = "low";
  img.src = imgPath(view.img);
  cover.append(img);
});
function slide(step) {
  current = (current + step + slides.length) % slides.length;
  const { project, view } = slides[current];
  all("img", cover).forEach((el, i) => el.classList.toggle("selected", current === i));
  one(".count b").textContent = String(current + 1).padStart(2, "0");
  one(".progress").style.setProperty("--step", current);
  one("b", caption).textContent = project.name;
  one("small span", caption).textContent = view.place;
  one(".intro p").textContent = view.cover || initialIntro;
  caption.dataset.open = project.id;
}
one(".previous").onclick = () => slide(-1);
one(".next").onclick = () => slide(1);
one(".hero").addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") slide(-1);
  if (event.key === "ArrowRight") slide(1);
});
let touch;
one(".hero").addEventListener(
  "touchstart",
  (event) => {
    touch = event.touches[0];
  },
  { passive: true },
);
one(".hero").addEventListener(
  "touchend",
  (event) => {
    if (!touch) return;
    const delta = event.changedTouches[0].clientX - touch.clientX;
    if (
      Math.abs(delta) > 56 &&
      Math.abs(delta) > 1.5 * Math.abs(event.changedTouches[0].clientY - touch.clientY)
    )
      slide(delta < 0 ? 1 : -1);
    touch = null;
  },
  { passive: true },
);

let filter = "todos";
function matches(item) {
  return filter === "todos" || item.sector === filter;
}
function renderProjects() {
  const cards = [],
    rows = [];
  projects.filter(matches).forEach((item) => {
    const meta = `<span class="project-meta">${sector[item.sector]} <i></i> ${item.place}</span>`;
    const title = `<div class="project-title"><h3><button type="button" aria-haspopup="dialog" data-open="${item.id}">${item.name}${icon("external")}</button></h3><span class="company">${item.company}</span></div>`;
    if (item.img) {
      cards.push(`<article class="card"><div class="media"><img src="${imgPath(item.img)}" alt="${item.alt}" loading="lazy">${item.period ? '<span class="live">En curso</span>' : ""}${item.views ? '<span class="illustration">Render · Modelo BIM</span>' : ""}</div>
        ${meta}${title}<p>${item.summary}</p></article>`);
    } else {
      rows.push(`<article class="row-project">${meta}${title}<p>${item.summary}</p></article>`);
    }
  });
  one("#grid").innerHTML = cards.join("");
  one(".compact-projects").innerHTML = rows.length
    ? '<h3 class="more-title">Otros proyectos</h3>' + rows.join("")
    : "";
  one("#results").textContent =
    `${cards.length + rows.length} proyectos en ${sector[filter] || "todas las categorías"}`;
}
all("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    all("[data-filter]").forEach((other) => other.setAttribute("aria-pressed", String(button === other)));
    renderProjects();
  }),
);
renderProjects();

const dialog = one("#project");
let openItem, opener;
function showViews(media, item) {
  const fromSlide = opener === caption && slides[current].project === item;
  let active = fromSlide ? slides[current].view : item.views.find((view) => view.img === item.img);
  let model = false;
  media.innerHTML = `
    <a class="gallery-image" target="_blank" rel="noopener noreferrer">
      <img alt="">
      <span class="gallery-enlarge" aria-hidden="true">${icon("external")}</span>
    </a>
    <div class="gallery-controls">
      <div class="angles" role="group" aria-label="Vistas del proyecto">
        ${item.views.map((view) => `<button type="button" data-angle="${view.id}">${view.label}</button>`).join("")}
      </div>
      <button type="button" class="source-toggle"></button>
    </div>
    <small aria-live="polite"></small>`;
  const toggle = one(".source-toggle", media);
  const angles = all("[data-angle]", media);
  const link = one(".gallery-image", media);
  const image = one("img", link);
  function updateView() {
    const original = model && active.model;
    image.src = imgPath(original || active.img);
    image.alt = original ? active.modelAlt : active.alt;
    link.href = image.src;
    link.setAttribute("aria-label", "Ampliar en otra pestaña. " + image.alt);
    for (const button of angles)
      button.setAttribute("aria-pressed", String(button.dataset.angle === active.id));
    toggle.hidden = !active.model;
    toggle.textContent = original ? "Ver render" : "Ver captura de Revizto";
    one("small", media).textContent = !active.model
      ? "Esquema ilustrativo de instalaciones eléctricas."
      : original
        ? "Captura original del modelo BIM en Revizto."
        : "Render ilustrativo generado con IA a partir de una captura de Revizto.";
  }
  angles.forEach((button, index) => {
    button.onclick = () => {
      active = item.views[index];
      updateView();
    };
  });
  toggle.onclick = () => {
    model = !model;
    updateView();
  };
  updateView();
}
function displayProject(item) {
  openItem = item;
  one("#sector").textContent = sector[item.sector] + "  /  " + item.place;
  one("#project-name").textContent = item.name;
  one(".role", dialog).textContent = item.company + "  ·  " + item.role;
  const period = one(".period", dialog);
  period.hidden = !item.period;
  period.textContent = item.period || "";
  one(".context", dialog).textContent = item.context;
  one(".tasks", dialog).innerHTML = item.tasks.map((text) => "<li>" + text + "</li>").join("");
  one(".tech", dialog).textContent = item.tech;
  one(".plan-link", dialog).hidden = item.id !== "caleta";
  const media = one(".sheet-image");
  media.hidden = !item.img;
  media.classList.toggle("gallery", Boolean(item.views));
  if (item.views) showViews(media, item);
  else media.innerHTML = item.img ? `<img src="${imgPath(item.img)}" alt="${item.alt}">` : "";
  if (item.extra) {
    const switcher = document.createElement("button");
    switcher.className = "switcher";
    switcher.textContent = "Ver modelo de redes";
    switcher.onclick = () => {
      const alt = switcher.getAttribute("aria-pressed") !== "true";
      const img = one("img", media);
      img.src = imgPath(alt ? item.extra : item.img);
      img.alt = alt ? "Vista del trazado de redes de servicios de la Vía Expresa Santa Rosa" : item.alt;
      switcher.textContent = alt ? "Ver viaducto" : "Ver modelo de redes";
      switcher.setAttribute("aria-pressed", String(alt));
    };
    media.append(switcher);
  }
  const fromCover = opener === caption;
  one(".back", dialog).textContent = fromCover ? "Volver a la portada" : "Volver a proyectos";
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  one(".close", dialog).focus({ preventScroll: true });
}
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-open]");
  if (link) {
    opener = link;
    const project = projectById(link.dataset.open);
    history.pushState({ viaPortfolio: true }, "", "#proyecto/" + project.id);
    displayProject(project);
  }
});
function advance(step) {
  const group = opener === caption ? features : projects.filter(matches);
  const nextItem = group[(group.indexOf(openItem) + step + group.length) % group.length];
  history.replaceState(history.state, "", "#proyecto/" + nextItem.id);
  displayProject(nextItem);
}
one(".more", dialog).onclick = () => advance(1);
one(".close", dialog).onclick = one(".back", dialog).onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
// Each project has a shareable address. Back returns to the same list and filter.
function readProjectAddress() {
  const id = location.hash.match(/^#proyecto\/([a-z0-9-]+)$/)?.[1];
  const item = projectById(id);
  if (!item) {
    if (dialog.open) dialog.close();
    return;
  }
  if (!matches(item)) one('[data-filter="todos"]').click();
  if (!history.state?.viaPortfolio || !opener?.isConnected) {
    opener = one('#proyectos [data-open="' + item.id + '"]');
    one("#proyectos").scrollIntoView({ behavior: "instant" });
  }
  displayProject(item);
}
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  if (location.hash === "#jeiplan") {
    one('[data-gallery="jeiplan"] .open-shot').focus({ preventScroll: true });
    one("#jeiplan").scrollIntoView({ block: "start" });
    return;
  }
  opener?.focus({ preventScroll: true });
  if (!location.hash.startsWith("#proyecto/")) return;
  if (history.state?.viaPortfolio) history.back();
  else {
    history.replaceState(null, "", "#proyectos");
    opener?.scrollIntoView({ block: "center", behavior: "instant" });
  }
});
window.addEventListener("hashchange", readProjectAddress);
readProjectAddress();
dialog.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") advance(-1);
  if (e.key === "ArrowRight") advance(1);
});

// Fictitious weekly snapshots for the portfolio. No connection to the project database.
const weeks = [
  {
    plan: 12,
    real: 12,
    title: "Alumbrado · Nivel 1",
    action: "El equipo valida la ubicación de las luminarias y asigna la revisión del plano.",
  },
  {
    plan: 26,
    real: 24,
    title: "Alumbrado · Nivel 2",
    action: "Falta confirmar la altura del cielo raso. El coordinador solicita la cota a Arquitectura.",
  },
  {
    plan: 44,
    real: 39,
    title: "Bandejas eléctricas · Bloque A",
    action:
      "El modelo muestra un cruce con un ducto. Electricidad y Mecánicas revisan la ruta en conjunto.",
  },
  {
    plan: 60,
    real: 48,
    title: "Bandejas eléctricas · Bloque A",
    action:
      "Una bandeja interfiere con un ducto. El coordinador asigna el cambio de ruta al modelador y reprograma la revisión del plano.",
  },
  {
    plan: 78,
    real: 72,
    title: "Bandejas eléctricas · Bloque A",
    action: "El equipo valida la nueva ruta en el modelo y prioriza los planos que dependen de ella.",
  },
  {
    plan: 92,
    real: 92,
    title: "Cierre semanal · Bloque A",
    action:
      "Los planos corregidos pasan la revisión. El equipo recupera el avance previsto y registra el resultado en el informe semanal.",
  },
];
let selectedWeek = 3;
function createPlanDemo() {
  const panel = one("#plan-example").content.firstElementChild.cloneNode(true);
  const controls = one(".plan-weeks", panel);
  const step = 80;
  const x = (i) => step * (i + 0.5);
  const y = (value) => 152 - value * 1.44;
  const path = (key) => weeks.map((week, i) => (i ? "L" : "M") + x(i) + " " + y(week[key])).join(" ");
  const dots = (key) =>
    weeks
      .map((week, i) => `<circle class="jp-${key}" cx="${x(i)}" cy="${y(week[key])}" r="4.6"/>`)
      .join("");
  one(".plan-chart", panel).innerHTML = `
    <svg viewBox="0 0 480 158" focusable="false">
      <defs>
        <linearGradient id="jp-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#099681" stop-opacity=".22"/>
          <stop offset="1" stop-color="#099681" stop-opacity=".02"/>
        </linearGradient>
      </defs>
      <path d="M20 8H460M20 44H460M20 80H460M20 116H460M20 152H460" stroke="#dce6eb" fill="none"/>
      <path d="${path("real")} L440 152 H40 Z" fill="url(#jp-fill)"/>
      <line class="jp-cut" y1="5" y2="154" stroke="#79939f" stroke-dasharray="3 4"/>
      <path d="${path("plan")}" class="jp-plan" stroke-width="3.2" fill="none" stroke-dasharray="7 6"/>
      <path d="${path("real")}" class="jp-real" stroke-width="3.5" fill="none"/>
      ${dots("plan")}${dots("real")}
      <circle class="jp-focus" r="7.5" stroke="white" stroke-width="3" fill="#087965"/>
    </svg>`;
  function chooseWeek(i) {
    selectedWeek = i;
    const week = weeks[i];
    const gap = week.real - week.plan;
    const metric = one(".plan-gap", panel);
    metric.title = "Diferencia entre avance real y programado, en puntos porcentuales";
    one(".plan-cut", panel).textContent = "Semana " + (i + 1);
    one(".plan-goal", panel).textContent = week.plan + " %";
    one(".plan-actual", panel).textContent = week.real + " %";
    metric.textContent = (gap < 0 ? "−" + Math.abs(gap) : gap) + " pp";
    metric.classList.toggle("delayed", gap < 0);
    one(".plan-status", panel).textContent =
      `Semana ${i + 1}. Avance programado ${week.plan} %. Avance real ${week.real} %. ${gap ? Math.abs(gap) + " puntos porcentuales de retraso." : "Según lo programado."}`;
    one(".plan-action strong", panel).textContent = week.title;
    one(".plan-action p", panel).textContent = week.action;
    for (const attr of ["x1", "x2"]) one(".jp-cut", panel).setAttribute(attr, x(i));
    one(".jp-focus", panel).setAttribute("cx", x(i));
    one(".jp-focus", panel).setAttribute("cy", y(week.real));
    all("button", controls).forEach((b, idx) => b.setAttribute("aria-pressed", String(idx === i)));
  }
  weeks.forEach((week, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "S" + (i + 1);
    button.setAttribute("aria-label", "Semana " + (i + 1));
    button.onclick = () => chooseWeek(i);
    controls.append(button);
  });
  chooseWeek(selectedWeek);
  return panel;
}

// Independent galleries, based on the controls in the original portfolio.
const viewer = one("#software-viewer");
const stage = one(".viewer-stage", viewer);
const planDialog = one("#plan-dialog");
let activeGallery;
function createSlideFromThumb(thumb) {
  return { src: thumb.dataset.src, alt: thumb.dataset.alt, note: thumb.dataset.note };
}
function slideMedia(slide) {
  const image = document.createElement("img");
  image.src = slide.src;
  image.alt = slide.alt;
  return image;
}
function setZoom(zoomed) {
  stage.classList.toggle("zoomed", zoomed);
  const button = one(".zoom-shot", viewer);
  button.textContent = zoomed ? "Ajustar" : "Acercar";
  button.setAttribute("aria-pressed", String(zoomed));
  stage.scrollTop = 0;
  stage.scrollLeft = 0;
}
function renderViewer() {
  const { name, slides, index } = activeGallery;
  const view = slides[index];
  one("#viewer-title").textContent = name;
  one(".viewer-text strong", viewer).textContent = view.alt;
  one(".viewer-text small", viewer).textContent = view.note;
  one(".shot-controls", viewer).hidden = slides.length === 1;
  one("[data-view-counter]").textContent = index + 1 + " / " + slides.length;
  stage.replaceChildren(slideMedia(view));
  setZoom(false);
}
function enableSwipe(element, change) {
  let start = null;
  element.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  element.addEventListener(
    "touchend",
    (e) => {
      if (!start || element.classList.contains("zoomed")) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.7) change(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
all("[data-gallery]").forEach((gallery) => {
  const image = one("[data-gallery-image]", gallery);
  const counter = one("[data-gallery-counter]", gallery);
  const thumbs = all("[data-gallery-thumb]", gallery);
  const slides = thumbs.map(createSlideFromThumb);
  const name = one("h3", gallery.closest("article")).textContent;
  const state = { name, slides, index: 0, change };
  function updateGallery(nextIndex) {
    state.index = (nextIndex + slides.length) % slides.length;
    const currentSlide = slides[state.index];
    image.replaceChildren(slideMedia(currentSlide));
    counter.textContent = state.index + 1 + " / " + slides.length;
    thumbs.forEach((thumb, i) => {
      if (i === state.index) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    if (viewer.open && activeGallery === state) renderViewer();
  }
  function change(step) {
    if (slides.length > 1) updateGallery(state.index + step);
  }
  one("[data-gallery-prev]", gallery).onclick = () => change(-1);
  one("[data-gallery-next]", gallery).onclick = () => change(1);
  thumbs.forEach((thumb, index) => (thumb.onclick = () => updateGallery(index)));
  gallery.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      change(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  enableSwipe(one(".software-screen", gallery), change);
  for (const openButton of all(".open-shot,.open-caption", gallery)) {
    openButton.onclick = () => {
      activeGallery = state;
      viewer.showModal();
      renderViewer();
      one(".exit-viewer", viewer).focus({ preventScroll: true });
    };
  }
});
one("[data-view-prev]").onclick = () => activeGallery.change(-1);
one("[data-view-next]").onclick = () => activeGallery.change(1);
one(".zoom-shot", viewer).onclick = () => setZoom(!stage.classList.contains("zoomed"));
stage.addEventListener("click", () => setZoom(!stage.classList.contains("zoomed")));
viewer.addEventListener("keydown", (e) => {
  if (!stage.classList.contains("zoomed") && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    activeGallery.change(e.key === "ArrowRight" ? 1 : -1);
  }
});
enableSwipe(stage, (step) => activeGallery.change(step));
viewer.addEventListener("close", () => stage.replaceChildren());
for (const modal of [viewer, planDialog]) {
  one(".exit-viewer", modal).onclick = () => modal.close();
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
}
one(".launch-plan").onclick = () => {
  one(".demo-stage").replaceChildren(createPlanDemo());
  planDialog.showModal();
  planDialog.scrollTop = 0;
};
