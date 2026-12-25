<script setup lang="ts">
import { ref, computed, watchEffect } from "vue";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Moon,
  Sun,
  FileText,
} from "lucide-vue-next";
import { language } from "./language";
const lang = ref(language(localStorage.lang, navigator.language));
const dark = ref(
  localStorage.theme
    ? localStorage.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches,
);
const t = (pt: string, en: string) => (lang.value === "pt" ? pt : en);
const role = computed(() =>
  t("Desenvolvedor Full Stack", "Full Stack Developer"),
);
const linked = "https://www.linkedin.com/in/guilherme-tischer/";
const git = "https://github.com/guitischer";
const sections = computed(() => [
  t("Experiência", "Experience"),
  t("Tecnologias", "Technologies"),
  t("Contato", "Contact"),
]);
const experience = computed(() => [
  {
    title: t("Painéis e relatórios", "Dashboards and reports"),
    body: t(
      "Desenvolvi gráficos, filtros e exportações para que os usuários possam consultar indicadores e levar os dados para planilhas.",
      "I built charts, filters and exports so users can explore metrics and work with the data in spreadsheets.",
    ),
    stack: "Java · TypeScript · PHP · Vue.js",
  },
  {
    title: t("Controle de acesso", "Access control"),
    body: t(
      "Implementei regras de permissão em sistemas que atendem várias organizações. Ajustei tanto as validações no servidor quanto as ações disponíveis na interface.",
      "I implemented permission rules for multi-tenant applications, adjusting both server-side checks and the actions available in the interface.",
    ),
    stack: "PHP · Laravel · Vue.js",
  },
  {
    title: t("Telemetria e integração", "Telemetry and integration"),
    body: t(
      "Integrei dispositivos a serviços de monitoramento via MQTT e trabalhei na sincronização de dados entre sistemas.",
      "I connected devices to monitoring services over MQTT and worked on data synchronization across systems.",
    ),
    stack: "MQTT · APIs",
  },
  {
    title: t("Qualidade de software", "Software quality"),
    body: t(
      "Investiguei falhas, corrigi regras de negócio e escrevi testes automatizados para verificar o comportamento das aplicações a cada mudança.",
      "I investigated defects, corrected business rules and wrote automated tests to check application behavior as the code changed.",
    ),
    stack: "Pest · PHP · Java · Docker",
  },
]);
const skills = computed(() => [
  [t("Especialidades", "Specialties"), "PHP · Laravel · Vue.js · TypeScript"],
  [
    t("Interfaces web", "Web interfaces"),
    "JavaScript · React · Inertia.js · Tailwind CSS",
  ],
  [
    t("Linguagens e dados", "Languages and data"),
    "Java · Dart · C · Rust · SQL",
  ],
  [
    t("Integração e testes", "Integration and testing"),
    "MQTT · Docker · Pest · Git",
  ],
]);
watchEffect(() => {
  document.documentElement.lang = lang.value;
  document.title = "Guilherme Tischer — " + role.value;
  document.documentElement.classList.toggle("night", dark.value);
});
function toggleLanguage() {
  lang.value = lang.value === "pt" ? "en" : "pt";
  localStorage.lang = lang.value;
}
function toggleTheme() {
  dark.value = !dark.value;
  localStorage.theme = dark.value ? "dark" : "light";
}
function printCV() {
  window.print();
}
</script>
<template>
  <header id="top" class="flex items-center justify-between">
    <a href="#top" class="logo" aria-label="Guilherme Tischer"
      >GT<span>.</span></a
    >
    <nav class="hidden md:flex gap-10">
      <a v-for="(s, i) in sections" :key="i" :href="'#s' + i">{{ s }}</a>
    </nav>
    <div class="flex items-center gap-4">
      <button
        @click="toggleLanguage"
        :aria-label="t('Switch to English', 'Mudar para português')"
      >
        <b :class="{ selected: lang === 'pt' }">PT</b> /
        <b :class="{ selected: lang === 'en' }">EN</b>
      </button>
      <button
        @click="toggleTheme"
        :aria-label="t('Alternar tema', 'Toggle theme')"
      >
        <component :is="dark ? Sun : Moon" :size="19" />
      </button>
    </div>
  </header>
  <main>
    <div class="hero">
      <div>
        <h1>Guilherme<br />Tischer<span>.</span></h1>
        <h2>{{ role }}</h2>
        <p>
          {{
            t(
              "Crio aplicações web com Laravel, Vue.js e TypeScript. Trabalho da integração de dispositivos à visualização dos dados, com apoio de inteligência artificial no desenvolvimento.",
              "I build web applications with Laravel, Vue.js and TypeScript. My work spans device integration and data visualization, with AI-assisted development.",
            )
          }}
        </p>
        <div class="actions flex flex-wrap items-center gap-6">
          <a class="primary" :href="linked"
            >{{ t("Falar no LinkedIn", "Get in touch") }}
            <ArrowUpRight :size="19"
          /></a>
          <button @click="printCV">
            <FileText :size="17" />{{ t("Currículo / PDF", "Résumé / PDF") }}
          </button>
        </div>
      </div>
      <figure>
        <i /><i /><img
          src="/guilherme-tischer.jpg"
          width="400"
          height="400"
          alt="Guilherme Tischer"
        /><i /><i />
      </figure>
    </div>
    <section id="s0">
      <h3>{{ sections[0] }}<ArrowDown aria-hidden="true" /></h3>
      <article v-for="item in experience" :key="item.title" class="row">
        <h4>{{ item.title }}</h4>
        <div>
          <p>{{ item.body }}</p>
          <small>{{ item.stack }}</small>
        </div>
      </article>
    </section>
    <section id="s1">
      <h3>{{ sections[1] }}<ArrowDown aria-hidden="true" /></h3>
      <div v-for="[name, list] in skills" :key="name" class="row">
        <strong>{{ name }}</strong>
        <p>{{ list }}</p>
      </div>
    </section>
  </main>
  <footer id="s2">
    <h3>
      {{ sections[2]
      }}<a href="#top" :aria-label="t('Voltar ao topo', 'Back to top')"
        ><ArrowUp
      /></a>
    </h3>
    <div class="flex gap-8 flex-wrap">
      <a v-for="url in [linked, git]" :key="url" :href="url"
        >{{ url === git ? "GitHub" : "LinkedIn" }} <ArrowUpRight /><small>{{
          url
        }}</small></a
      >
    </div>
  </footer>
</template>
