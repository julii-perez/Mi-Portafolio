import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface ProjectItem {
  id: string;
  title: string;
  category: 'Recursos Humanos' | 'Tecnología & Quipux' | 'Deporte & Liderazgo';
  summary: string;
  details: string;
  role: string;
  stack: string[];
}

interface SkillGroup {
  title: string;
  accent: string;
  items: { name: string; level: string }[];
}

interface EducationItem {
  program: string;
  institution: string;
  focus: string;
}

interface InterestItem {
  title: string;
  tag: string;
  description: string;
}

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="isDarkMode() ? 'min-h-screen bg-[#1B1724] text-stone-100 transition-colors duration-300' : 'min-h-screen bg-[#FAF7F5] text-[#2D2638] transition-colors duration-300'">
      <!-- Navbar -->
      <header [class]="isDarkMode() ? 'sticky top-0 z-30 border-b border-rose-200/10 bg-[#1B1724]/90 backdrop-blur-md' : 'sticky top-0 z-30 border-b border-rose-200/60 bg-[#FAF7F5]/90 backdrop-blur-md'">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#inicio" (click)="scrollTo($event, 'inicio')" class="flex items-center gap-2.5 font-semibold tracking-tight">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-300 to-violet-300 text-sm font-bold text-[#2D2638] shadow-sm">
              J
            </span>
            <span class="text-base sm:text-lg">Juliana</span>
          </a>

          <nav class="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#sobre-mi" (click)="scrollTo($event, 'sobre-mi')" class="transition-colors hover:text-rose-500">Sobre mí</a>
            <a href="#proyectos" (click)="scrollTo($event, 'proyectos')" class="transition-colors hover:text-rose-500">Experiencia</a>
            <a href="#habilidades" (click)="scrollTo($event, 'habilidades')" class="transition-colors hover:text-rose-500">Habilidades</a>
            <a href="#formacion" (click)="scrollTo($event, 'formacion')" class="transition-colors hover:text-rose-500">Formación</a>
            <a href="#contacto" (click)="scrollTo($event, 'contacto')" class="transition-colors hover:text-rose-500">Contacto</a>
          </nav>

          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="toggleTheme()"
              [attr.aria-label]="isDarkMode() ? 'Cambiar a modo claro pastel' : 'Cambiar a modo nocturno'"
              [class]="isDarkMode() ? 'rounded-xl border border-rose-200/20 bg-[#262033] px-3 py-1.5 text-xs font-medium text-rose-100 hover:bg-[#312942]' : 'rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-medium text-[#4A3E5C] shadow-xs hover:bg-rose-50'">
              {{ isDarkMode() ? 'Modo pastel' : 'Modo noche' }}
            </button>
            <button
              type="button"
              (click)="mobileMenuOpen.set(!mobileMenuOpen())"
              [class]="isDarkMode() ? 'rounded-xl border border-rose-200/20 px-2.5 py-1.5 text-xs font-medium md:hidden' : 'rounded-xl border border-rose-200 px-2.5 py-1.5 text-xs font-medium md:hidden'"
              aria-label="Abrir menú">
              {{ mobileMenuOpen() ? 'Cerrar' : 'Menú' }}
            </button>
          </div>
        </div>

        @if (mobileMenuOpen()) {
          <div [class]="isDarkMode() ? 'border-t border-rose-200/10 bg-[#1B1724] px-4 py-3 md:hidden' : 'border-t border-rose-200/60 bg-[#FAF7F5] px-4 py-3 md:hidden'">
            <div class="flex flex-col gap-1.5 text-sm font-medium">
              <a href="#sobre-mi" (click)="scrollTo($event, 'sobre-mi'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-rose-200/20">Sobre mí</a>
              <a href="#proyectos" (click)="scrollTo($event, 'proyectos'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-rose-200/20">Experiencia</a>
              <a href="#habilidades" (click)="scrollTo($event, 'habilidades'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-rose-200/20">Habilidades</a>
              <a href="#formacion" (click)="scrollTo($event, 'formacion'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-rose-200/20">Formación</a>
              <a href="#contacto" (click)="scrollTo($event, 'contacto'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-rose-200/20">Contacto</a>
            </div>
          </div>
        }
      </header>

      <main class="mx-auto max-w-5xl space-y-20 px-4 py-10 sm:px-6 sm:py-14">
        <!-- Hero -->
        <section id="inicio" class="grid items-center gap-8 md:grid-cols-12">
          <div class="space-y-5 md:col-span-8">
            <div [class]="isDarkMode() ? 'inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-300/10 px-3.5 py-1 text-xs font-medium text-rose-200' : 'inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-medium text-rose-700'">
              <span>La Unión, Antioquia · Técnica en Recursos Humanos & Semillero Quipux</span>
            </div>

            <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">
              Hola, soy <span class="bg-gradient-to-r from-rose-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">Juliana</span>
            </h1>

            <p [class]="isDarkMode() ? 'max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg' : 'max-w-2xl text-base leading-relaxed text-[#574D66] sm:text-lg'">
              Técnica en Recursos Humanos egresada de la Institución Educativa Pío XI y participante activa en Quipux. Combino la gestión humana, el pensamiento analítico y la disciplina deportiva para aportar soluciones organizadas, respetuosas y orientadas a las personas.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#sobre-mi"
                (click)="scrollTo($event, 'sobre-mi')"
                class="rounded-xl bg-gradient-to-r from-rose-400 to-violet-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">
                Conocer sobre mí
              </a>
              <a
                href="#proyectos"
                (click)="scrollTo($event, 'proyectos')"
                [class]="isDarkMode() ? 'rounded-xl border border-rose-200/20 bg-[#262033] px-5 py-2.5 text-sm font-semibold text-stone-200 transition hover:border-rose-300/50' : 'rounded-xl border border-rose-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#3C334B] shadow-xs transition hover:border-rose-300'">
                Ver experiencia
              </a>
            </div>
          </div>

          <div class="md:col-span-4">
            <div [class]="isDarkMode() ? 'rounded-3xl border border-rose-200/15 bg-gradient-to-br from-[#262033] to-[#211C2D] p-6 shadow-lg' : 'rounded-3xl border border-rose-200/70 bg-gradient-to-br from-white via-rose-50/50 to-violet-50/60 p-6 shadow-sm'">
              <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-300 via-fuchsia-200 to-violet-300 text-2xl font-bold text-[#2D2638] shadow-sm">
                J
              </div>
              <h2 [class]="isDarkMode() ? 'text-xs font-semibold uppercase tracking-wider text-rose-300' : 'text-xs font-semibold uppercase tracking-wider text-rose-600'">
                Perfil integral
              </h2>
              <ul [class]="isDarkMode() ? 'mt-3 space-y-2.5 text-sm text-stone-300' : 'mt-3 space-y-2.5 text-sm text-[#574D66]'">
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Formación</span>
                  <span class="font-medium">Recursos Humanos</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Semillero</span>
                  <span class="font-medium">Quipux</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Institución</span>
                  <span class="font-medium">I.E. Pío XI</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Deporte</span>
                  <span class="font-medium">Voleibol · Gimnasio</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Sobre mí (apartado formal expandido) -->
        <section id="sobre-mi" class="space-y-6">
          <div [class]="isDarkMode() ? 'rounded-3xl border border-rose-200/15 bg-[#231D2E] p-6 sm:p-9' : 'rounded-3xl border border-rose-200/70 bg-white p-6 shadow-sm sm:p-9'">
            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span [class]="isDarkMode() ? 'text-xs font-semibold uppercase tracking-widest text-rose-300' : 'text-xs font-semibold uppercase tracking-widest text-rose-500'">
                  Presentación personal
                </span>
                <h2 class="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Sobre mí</h2>
              </div>
              <span [class]="isDarkMode() ? 'w-fit rounded-full bg-violet-300/15 px-3.5 py-1 text-xs font-medium text-violet-200' : 'w-fit rounded-full bg-violet-100 px-3.5 py-1 text-xs font-medium text-violet-700'">
                Disciplina, análisis y calidez humana
              </span>
            </div>

            <div [class]="isDarkMode() ? 'mt-5 space-y-4 text-sm leading-relaxed text-stone-300 sm:text-base' : 'mt-5 space-y-4 text-sm leading-relaxed text-[#4F465E] sm:text-base'">
              <p>
                Me caracterizo por ser una persona amable, respetuosa y comprometida con la excelencia en cada proyecto que emprendo. Poseo una marcada vocación por el estudio y el aprendizaje continuo, lo que me permite abordar nuevos retos académicos y laborales con capacidad analítica, criterio y una actitud siempre receptiva hacia el conocimiento.
              </p>
              <p>
                Entre mis principales intereses académicos se encuentran las matemáticas, disciplina que fortalece mi razonamiento lógico y mi habilidad para resolver problemas de manera estructurada. Complemento este enfoque con el hábito constante de la lectura y la práctica del dibujo, espacios que enriquecen mi sensibilidad estética, mi concentración y mi capacidad de expresión.
              </p>
              <p>
                En el ámbito personal y deportivo, el voleibol ocupa un lugar fundamental como mi deporte favorito. He tenido la oportunidad de representar y competir en diversos campeonatos de voleibol, experiencias que han cultivado en mí valores esenciales como el trabajo en equipo, la comunicación asertiva bajo presión, la perseverancia y el liderazgo. Asimismo, mantengo una rutina constante de entrenamiento en el gimnasio y actividad física orientada al bienestar integral, la salud y la disciplina diaria.
              </p>
            </div>

            <!-- Tarjetas de intereses -->
            <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              @for (interest of interests; track interest.title) {
                <div [class]="isDarkMode() ? 'rounded-2xl border border-rose-200/10 bg-[#1B1724]/80 p-4' : 'rounded-2xl border border-rose-100 bg-[#FDF9F8] p-4'">
                  <span [class]="isDarkMode() ? 'inline-block rounded-lg bg-rose-300/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200' : 'inline-block rounded-lg bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700'">
                    {{ interest.tag }}
                  </span>
                  <h3 class="mt-2.5 text-sm font-bold">{{ interest.title }}</h3>
                  <p [class]="isDarkMode() ? 'mt-1.5 text-xs leading-relaxed text-stone-400' : 'mt-1.5 text-xs leading-relaxed text-[#6B617A]'">
                    {{ interest.description }}
                  </p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- Proyectos y experiencia -->
        <section id="proyectos" class="space-y-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Experiencia y proyectos</h2>
              <p [class]="isDarkMode() ? 'mt-1 text-sm text-stone-400' : 'mt-1 text-sm text-[#6B617A]'">
                Iniciativas en gestión del talento humano, tecnología en Quipux y trayectoria deportiva.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              @for (cat of categories; track cat) {
                <button
                  type="button"
                  (click)="selectedCategory.set(cat)"
                  [class]="selectedCategory() === cat
                    ? 'rounded-xl bg-gradient-to-r from-rose-400 to-violet-400 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs'
                    : (isDarkMode() ? 'rounded-xl border border-rose-200/15 bg-[#262033] px-3.5 py-1.5 text-xs font-medium text-stone-300 hover:border-rose-300/40' : 'rounded-xl border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#4A3E5C] hover:bg-rose-50')">
                  {{ cat }}
                </button>
              }
            </div>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            @for (project of filteredProjects(); track project.id) {
              <article
                [class]="isDarkMode() ? 'flex flex-col justify-between rounded-2xl border border-rose-200/15 bg-[#231D2E] p-6 transition hover:border-rose-300/40' : 'flex flex-col justify-between rounded-2xl border border-rose-200/70 bg-white p-6 shadow-xs transition hover:border-rose-300'">
                <div class="space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span [class]="isDarkMode() ? 'rounded-lg bg-violet-300/15 px-2.5 py-1 text-xs font-medium text-violet-200' : 'rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700'">
                      {{ project.category }}
                    </span>
                    <span [class]="isDarkMode() ? 'text-xs text-stone-400' : 'text-xs text-[#7B708C]'">
                      {{ project.role }}
                    </span>
                  </div>

                  <h3 class="text-lg font-bold">{{ project.title }}</h3>
                  <p [class]="isDarkMode() ? 'text-sm leading-relaxed text-stone-300' : 'text-sm leading-relaxed text-[#574D66]'">
                    {{ project.summary }}
                  </p>
                </div>

                <div class="mt-5 space-y-4">
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of project.stack; track tech) {
                      <span [class]="isDarkMode() ? 'rounded-md bg-[#1B1724] px-2.5 py-1 text-xs text-stone-300' : 'rounded-md bg-[#FAF3F5] px-2.5 py-1 text-xs text-[#574D66]'">
                        {{ tech }}
                      </span>
                    }
                  </div>

                  <button
                    type="button"
                    (click)="selectedProject.set(project)"
                    [class]="isDarkMode() ? 'text-xs font-semibold text-rose-300 hover:text-rose-200' : 'text-xs font-semibold text-rose-600 hover:text-rose-500'">
                    Ver detalles →
                  </button>
                </div>
              </article>
            }
          </div>
        </section>

        <!-- Habilidades -->
        <section id="habilidades" class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Habilidades y fortalezas</h2>
            <p [class]="isDarkMode() ? 'mt-1 text-sm text-stone-400' : 'mt-1 text-sm text-[#6B617A]'">
              Equilibrio entre competencias técnicas, pensamiento lógico y habilidades humanas.
            </p>
          </div>

          <div class="grid gap-5 md:grid-cols-3">
            @for (group of skillGroups; track group.title) {
              <div [class]="isDarkMode() ? 'rounded-2xl border border-rose-200/15 bg-[#231D2E] p-5' : 'rounded-2xl border border-rose-200/70 bg-white p-5 shadow-xs'">
                <h3 [class]="isDarkMode() ? 'mb-4 text-base font-semibold text-rose-300' : 'mb-4 text-base font-semibold text-rose-600'">
                  {{ group.title }}
                </h3>
                <ul class="space-y-3">
                  @for (skill of group.items; track skill.name) {
                    <li class="flex items-center justify-between gap-2 text-sm">
                      <span class="font-medium">{{ skill.name }}</span>
                      <span [class]="isDarkMode() ? 'rounded-full bg-[#1B1724] px-2.5 py-0.5 text-xs text-stone-300' : 'rounded-full bg-rose-50 px-2.5 py-0.5 text-xs text-rose-700'">
                        {{ skill.level }}
                      </span>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </section>

        <!-- Formación -->
        <section id="formacion" class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Formación académica</h2>
            <p [class]="isDarkMode() ? 'mt-1 text-sm text-stone-400' : 'mt-1 text-sm text-[#6B617A]'">
              Preparación técnica, formación media y participación en semilleros de innovación.
            </p>
          </div>

          <div class="grid gap-4 md:grid-cols-3">
            @for (edu of educationList; track edu.program) {
              <div [class]="isDarkMode() ? 'rounded-2xl border border-rose-200/15 bg-[#231D2E] p-5' : 'rounded-2xl border border-rose-200/70 bg-white p-5 shadow-xs'">
                <p [class]="isDarkMode() ? 'text-xs font-semibold uppercase tracking-wider text-violet-300' : 'text-xs font-semibold uppercase tracking-wider text-violet-600'">
                  {{ edu.institution }}
                </p>
                <h3 class="mt-1.5 text-base font-bold">{{ edu.program }}</h3>
                <p [class]="isDarkMode() ? 'mt-2 text-sm leading-relaxed text-stone-300' : 'mt-2 text-sm leading-relaxed text-[#574D66]'">
                  {{ edu.focus }}
                </p>
              </div>
            }
          </div>
        </section>

        <!-- Contacto -->
        <section id="contacto" [class]="isDarkMode() ? 'rounded-3xl border border-rose-200/15 bg-gradient-to-br from-[#231D2E] to-[#1F1A29] p-6 sm:p-8' : 'rounded-3xl border border-rose-200/70 bg-gradient-to-br from-white via-rose-50/40 to-violet-50/50 p-6 shadow-sm sm:p-8'">
          <div class="grid gap-8 md:grid-cols-12">
            <div class="space-y-3 md:col-span-5">
              <h2 class="text-2xl font-bold tracking-tight">Contacto</h2>
              <p [class]="isDarkMode() ? 'text-sm leading-relaxed text-stone-300' : 'text-sm leading-relaxed text-[#574D66]'">
                Si deseas ponerte en contacto conmigo para oportunidades académicas, proyectos en gestión humana o iniciativas colaborativas, estaré encantada de leerte.
              </p>
            </div>

            <form (submit)="submitContact($event)" class="space-y-4 md:col-span-7">
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1 block text-xs font-medium">Nombre</label>
                  <input
                    type="text"
                    [value]="contactName()"
                    (input)="contactName.set($any($event.target).value)"
                    placeholder="Tu nombre"
                    [class]="isDarkMode() ? 'w-full rounded-xl border border-rose-200/20 bg-[#1B1724] px-3.5 py-2 text-sm text-stone-100 focus:border-rose-300 focus:outline-none' : 'w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm text-[#2D2638] focus:border-rose-400 focus:outline-none'" />
                </div>
                <div>
                  <label class="mb-1 block text-xs font-medium">Correo electrónico</label>
                  <input
                    type="email"
                    [value]="contactEmail()"
                    (input)="contactEmail.set($any($event.target).value)"
                    placeholder="correo@ejemplo.com"
                    [class]="isDarkMode() ? 'w-full rounded-xl border border-rose-200/20 bg-[#1B1724] px-3.5 py-2 text-sm text-stone-100 focus:border-rose-300 focus:outline-none' : 'w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm text-[#2D2638] focus:border-rose-400 focus:outline-none'" />
                </div>
              </div>

              <div>
                <label class="mb-1 block text-xs font-medium">Mensaje</label>
                <textarea
                  rows="3"
                  [value]="contactMessage()"
                  (input)="contactMessage.set($any($event.target).value)"
                  placeholder="Escribe aquí tu mensaje..."
                  [class]="isDarkMode() ? 'w-full rounded-xl border border-rose-200/20 bg-[#1B1724] px-3.5 py-2 text-sm text-stone-100 focus:border-rose-300 focus:outline-none' : 'w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm text-[#2D2638] focus:border-rose-400 focus:outline-none'"></textarea>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  class="rounded-xl bg-gradient-to-r from-rose-400 to-violet-400 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:opacity-90">
                  Enviar mensaje
                </button>

                @if (contactFeedback()) {
                  <p [class]="contactError() ? 'text-xs font-medium text-rose-500' : 'text-xs font-medium text-emerald-600'">
                    {{ contactFeedback() }}
                  </p>
                }
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer [class]="isDarkMode() ? 'border-t border-rose-200/10 py-6 text-center text-xs text-stone-400' : 'border-t border-rose-200/60 py-6 text-center text-xs text-[#7B708C]'">
        Juliana · Técnica en Recursos Humanos & Semillero Quipux · Portafolio en Angular
      </footer>

      <!-- Modal de detalle -->
      @if (selectedProject(); as proj) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          (click)="selectedProject.set(null)">
          <div
            (click)="$event.stopPropagation()"
            [class]="isDarkMode() ? 'w-full max-w-lg rounded-3xl border border-rose-200/20 bg-[#231D2E] p-6 shadow-2xl' : 'w-full max-w-lg rounded-3xl border border-rose-200 bg-white p-6 shadow-2xl'">
            <div class="flex items-start justify-between gap-4">
              <div>
                <span [class]="isDarkMode() ? 'rounded-lg bg-violet-300/15 px-2.5 py-1 text-xs font-medium text-violet-200' : 'rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700'">
                  {{ proj.category }}
                </span>
                <h3 class="mt-2 text-xl font-bold">{{ proj.title }}</h3>
              </div>
              <button
                type="button"
                (click)="selectedProject.set(null)"
                [class]="isDarkMode() ? 'rounded-lg px-2.5 py-1 text-sm text-stone-300 hover:bg-[#1B1724]' : 'rounded-lg px-2.5 py-1 text-sm text-[#574D66] hover:bg-rose-50'">
                ✕
              </button>
            </div>

            <p [class]="isDarkMode() ? 'mt-4 text-sm leading-relaxed text-stone-300' : 'mt-4 text-sm leading-relaxed text-[#574D66]'">
              {{ proj.details }}
            </p>

            <div class="mt-4">
              <p class="text-xs font-semibold uppercase tracking-wider opacity-70">Áreas clave</p>
              <div class="mt-2 flex flex-wrap gap-1.5">
                @for (tech of proj.stack; track tech) {
                  <span [class]="isDarkMode() ? 'rounded-md bg-[#1B1724] px-2.5 py-1 text-xs text-stone-200' : 'rounded-md bg-rose-50 px-2.5 py-1 text-xs text-[#4A3E5C]'">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <div class="mt-6 flex justify-end">
              <button
                type="button"
                (click)="selectedProject.set(null)"
                [class]="isDarkMode() ? 'rounded-xl border border-rose-200/20 px-4 py-2 text-xs font-medium text-stone-200 hover:bg-[#1B1724]' : 'rounded-xl border border-rose-200 px-4 py-2 text-xs font-medium text-[#4A3E5C] hover:bg-rose-50'">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
  `,
})
export class App {
  readonly isDarkMode = signal(false);
  readonly mobileMenuOpen = signal(false);

  readonly categories = [
    'Todos',
    'Recursos Humanos',
    'Tecnología & Quipux',
    'Deporte & Liderazgo',
  ] as const;

  readonly selectedCategory = signal<string>('Todos');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly contactName = signal('');
  readonly contactEmail = signal('');
  readonly contactMessage = signal('');
  readonly contactFeedback = signal('');
  readonly contactError = signal(false);

  readonly interests: InterestItem[] = [
    {
      title: 'Voleibol competitivo',
      tag: 'Deporte favorito',
      description: 'Participación en múltiples campeonatos de voleibol, fortaleciendo el trabajo en equipo, la agilidad y la disciplina.',
    },
    {
      title: 'Matemáticas y estudio',
      tag: 'Pensamiento analítico',
      description: 'Gusto por el razonamiento lógico, el aprendizaje constante y la resolución ordenada de problemas.',
    },
    {
      title: 'Gimnasio y bienestar',
      tag: 'Salud física',
      description: 'Entrenamiento físico regular orientado a la constancia, la energía diaria y los hábitos saludables.',
    },
    {
      title: 'Lectura y dibujo',
      tag: 'Arte y reflexión',
      description: 'Espacios creativos que nutren la concentración, la sensibilidad estética y la comunicación.',
    },
  ];

  readonly projects: ProjectItem[] = [
    {
      id: 'rrhh-gestion',
      title: 'Gestión del Talento Humano y Bienestar',
      category: 'Recursos Humanos',
      role: 'Técnica en RR. HH.',
      summary:
        'Acompañamiento en procesos organizacionales, comunicación asertiva, clima laboral y apoyo en documentación de talento humano.',
      details:
        'Aplicación de conocimientos del Técnico en Recursos Humanos del SENA en la organización de procesos internos, trato amable y respetuoso con colaboradores, y soporte a iniciativas de bienestar.',
      stack: ['Recursos Humanos', 'Comunicación Asertiva', 'Organización', 'Clima Laboral'],
    },
    {
      id: 'quipux-semillero',
      title: 'Formación Tecnológica en Semillero Quipux',
      category: 'Tecnología & Quipux',
      role: 'Participante',
      summary:
        'Desarrollo de proyectos colaborativos, pensamiento lógico aplicado y creación de soluciones digitales con herramientas web.',
      details:
        'Participación activa en el semillero de Quipux, integrando habilidades analíticas y matemáticas con el trabajo en equipo para construir entregables tecnológicos.',
      stack: ['Lógica', 'Desarrollo Web', 'Trabajo en Equipo', 'Resolución de Problemas'],
    },
    {
      id: 'voleibol-campeonatos',
      title: 'Participación en Campeonatos de Voleibol',
      category: 'Deporte & Liderazgo',
      role: 'Jugadora',
      summary:
        'Trayectoria deportiva compitiendo en varios torneos de voleibol, desarrollando resiliencia, coordinación y liderazgo en cancha.',
      details:
        'Competencia continua en campeonatos locales y regionales de voleibol, combinada con preparación física en gimnasio para mantener un alto rendimiento y espíritu deportivo.',
      stack: ['Voleibol', 'Trabajo en Equipo', 'Disciplina', 'Preparación Física'],
    },
    {
      id: 'pio-xi-academico',
      title: 'Trayectoria Académica — I.E. Pío XI',
      category: 'Recursos Humanos',
      role: 'Egresada',
      summary:
        'Formación integral destacada por el respeto, la dedicación al estudio y el interés en las áreas matemáticas y humanísticas.',
      details:
        'Etapa escolar culminada en la Institución Educativa Pío XI, consolidando bases sólidas en matemáticas, lectura crítica y participación en actividades deportivas y artísticas.',
      stack: ['Matemáticas', 'Lectura', 'Dibujo', 'Responsabilidad'],
    },
  ];

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'Todos') return this.projects;
    return this.projects.filter((p) => p.category === cat);
  });

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Gestión Humana',
      accent: 'rose',
      items: [
        { name: 'Talento Humano', level: 'Técnica SENA' },
        { name: 'Trato amable y respetuoso', level: 'Fortaleza' },
        { name: 'Trabajo en equipo', level: 'Alto' },
      ],
    },
    {
      title: 'Análisis & Tecnología',
      accent: 'violet',
      items: [
        { name: 'Razonamiento matemático', level: 'Destacado' },
        { name: 'Semillero Quipux', level: 'En formación' },
        { name: 'Aprendizaje autónomo', level: 'Constante' },
      ],
    },
    {
      title: 'Bienestar & Creatividad',
      accent: 'emerald',
      items: [
        { name: 'Voleibol competitivo', level: 'Campeonatos' },
        { name: 'Entrenamiento en gimnasio', level: 'Constante' },
        { name: 'Lectura y dibujo', level: 'Interés activo' },
      ],
    },
  ];

  readonly educationList: EducationItem[] = [
    {
      institution: 'SENA',
      program: 'Técnica en Recursos Humanos',
      focus: 'Gestión de procesos de personal, convivencia organizacional y apoyo administrativo con enfoque humano.',
    },
    {
      institution: 'Quipux',
      program: 'Semillero Tecnológico',
      focus: 'Fortalecimiento de competencias digitales, lógica y construcción colaborativa de soluciones.',
    },
    {
      institution: 'I.E. Pío XI',
      program: 'Bachiller Académico',
      focus: 'Formación integral con énfasis en el estudio dedicado, matemáticas, lectura y deporte.',
    },
  ];

  toggleTheme(): void {
    this.isDarkMode.update((v) => !v);
  }

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  submitContact(event: Event): void {
    event.preventDefault();
    const name = this.contactName().trim();
    const email = this.contactEmail().trim();
    const msg = this.contactMessage().trim();

    if (!name || !email || !msg) {
      this.contactError.set(true);
      this.contactFeedback.set('Por favor completa tu nombre, correo y mensaje.');
      return;
    }

    this.contactError.set(false);
    this.contactFeedback.set(`¡Gracias, ${name}! Tu mensaje ha sido registrado en esta vista previa.`);
    this.contactName.set('');
    this.contactEmail.set('');
    this.contactMessage.set('');
  }
}