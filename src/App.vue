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
  t("Formação", "Education"),
  t("Contato", "Contact"),
]);
const institute = "Instituto SENAI de Inovação em Sistemas de Sensoriamento";
const experience = computed(() => [
  {
    title: t("Analista de TI Pleno", "IT Analyst II"),
    period: t("out. 2023 – atual", "Oct 2023 – present"),
    body: t(
      "Em projetos de pesquisa e desenvolvimento para a indústria e o agronegócio, participo da definição de requisitos e da arquitetura de software. Desenvolvo APIs REST, interfaces para máquinas agrícolas e serviços em nuvem. Integro dispositivos via MQTT e modernizo sistemas legados.",
      "I help define requirements and software architecture for industrial and agricultural R&D projects. I build REST APIs, operator interfaces for farm machinery and cloud services. I integrate devices over MQTT and modernize legacy systems.",
    ),
  },
  {
    title: t("Desenvolvedor Full Stack Jr.", "Junior Full Stack Developer"),
    period: t("mar. 2021 – out. 2023", "Mar 2021 – Oct 2023"),
    body: t(
      "Desenvolvi aplicações web e SaaS com Laravel, Vue.js e Spring Boot. Implementei interfaces e APIs REST, integrei bancos relacionais e participei do levantamento de requisitos.",
      "I built web and SaaS applications with Laravel, Vue.js and Spring Boot. I implemented interfaces and REST APIs, integrated relational databases and helped gather requirements.",
    ),
  },
  {
    title: t(
      "Técnico em Manufatura Digital",
      "Digital Manufacturing Technician",
    ),
    period: t("jan. 2018 – mar. 2021", "Jan 2018 – Mar 2021"),
    body: t(
      "Modelei processos industriais por simulação de eventos discretos no Tecnomatix Plant Simulation e processei nuvens de pontos capturadas por varredura a laser.",
      "I modeled industrial processes using discrete-event simulation in Tecnomatix Plant Simulation and processed point clouds from laser scans.",
    ),
  },
]);
const education = computed(() => [
  [
    t(
      "Arquitetura de Software e Cloud Computing",
      "Software Architecture and Cloud Computing",
    ),
    t("Duas especializações", "Two postgraduate specializations"),
    "Universidade Anhanguera São Paulo · 2024",
  ],
  [
    t("Desenvolvimento de Aplicações Web", "Web Application Development"),
    t("Especialização", "Postgraduate specialization"),
    "Instituto Faculeste · 2022",
  ],
  [
    t(
      "Análise e Desenvolvimento de Software",
      "Software Analysis and Development",
    ),
    t("Tecnólogo", "Technology degree"),
    "Universidade do Vale do Rio dos Sinos · 2020",
  ],
]);
const skills = computed(() => [
  [t("Especialidades", "Specialties"), "PHP · Laravel · Vue.js · TypeScript"],
  [
    t("Web e mobile", "Web and mobile"),
    "JavaScript · React · Next.js · Inertia.js · Tailwind CSS · Dart · Flutter",
  ],
  [
    t("APIs e dados", "APIs and data"),
    "Node.js · NestJS · Java · Spring Boot · SQL · PostgreSQL",
  ],
  [
    t("IoT e embarcados", "IoT and embedded systems"),
    "C · C++ · Rust · ISOBUS · CAN Bus · MQTT · Modbus · BLE · LoRaWAN",
  ],
  [
    t("Infraestrutura e testes", "Infrastructure and testing"),
    "AWS · Docker · Linux · Git · Pest",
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
              "Trabalho com tecnologia desde 2015 e desenvolvo software desde 2020. Crio aplicações web e integro dispositivos IoT a serviços em nuvem, com apoio de IA no desenvolvimento.",
              "I’ve worked in IT since 2015 and in software development since 2020. I build web applications and connect IoT devices to cloud services using AI-assisted development.",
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
      <h4 class="employer">{{ institute }}</h4>
      <article v-for="item in experience" :key="item.title" class="row">
        <div class="job">
          <h4>{{ item.title }}</h4>
          <small>{{ item.period }}</small>
        </div>
        <p>{{ item.body }}</p>
      </article>
      <article class="row">
        <h4>
          {{ t("Suporte e infraestrutura", "Support and infrastructure") }}
        </h4>
        <p>
          {{
            t(
              "Antes do SENAI, trabalhei como técnico em informática na ActiveX Informática (2015–2016) e estagiei em infraestrutura na Meta (2016–2017), com suporte e uso do Active Directory.",
              "Before joining SENAI, I worked as an IT technician at ActiveX Informática (2015–2016) and as an infrastructure intern at Meta (2016–2017), providing support and working with Active Directory.",
            )
          }}
        </p>
      </article>
    </section>
    <section id="deliveries">
      <h3>{{ t("Entregas em destaque", "Selected work") }}</h3>
      <article class="row guardian">
        <h4>Guardian</h4>
        <p>
          {{
            t(
              "Participei do desenvolvimento do Guardian, uma plataforma SaaS multi-tenant para gerenciar e monitorar dispositivos IoT. Cada organização acompanha seus próprios dispositivos em um ambiente compartilhado.",
              "I helped build Guardian, a multi-tenant SaaS platform for managing and monitoring IoT devices. Each organization can track its own devices on the shared platform.",
            )
          }}
        </p>
      </article>
      <article class="row">
        <h4>{{ t("Painéis e permissões", "Dashboards and permissions") }}</h4>
        <p>
          {{
            t(
              "Criei gráficos, filtros e exportações para análise de indicadores. Implementei regras de acesso na API e na interface e escrevi testes automatizados para validar as regras de negócio.",
              "I built charts, filters and exports for analyzing metrics. I implemented access controls in the API and user interface and wrote automated tests for business rules.",
            )
          }}
        </p>
      </article>
    </section>
    <section id="s1">
      <h3>{{ sections[1] }}<ArrowDown aria-hidden="true" /></h3>
      <div v-for="[name, list] in skills" :key="name" class="row">
        <strong>{{ name }}</strong>
        <p>{{ list }}</p>
      </div>
    </section>
    <section id="s2">
      <h3>{{ sections[2] }}<ArrowDown aria-hidden="true" /></h3>
      <div
        v-for="[degree, type, school] in education"
        :key="degree"
        class="row education"
      >
        <strong>{{ type }}</strong>
        <p>
          {{ degree }}<small>{{ school }}</small>
        </p>
      </div>
    </section>
  </main>
  <footer id="s3">
    <h3>
      {{ sections[3]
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
