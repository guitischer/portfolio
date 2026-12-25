<script setup lang="ts">
import {ref, computed, watchEffect} from 'vue'
import {ArrowUpRight, ArrowDown, ArrowUp, Moon, Sun, FileText} from 'lucide-vue-next'
import {language} from './language'
const lang=ref(language(localStorage.lang, navigator.language))
const dark=ref(localStorage.theme ? localStorage.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches)
const t=(pt:string,en:string)=>lang.value==='pt'?pt:en
const role=computed(()=>t('Desenvolvedor Full Stack','Full Stack Developer'))
const linked='https://www.linkedin.com/in/guilherme-tischer/'
const git='https://github.com/guitischer'
const sections=computed(()=>[t('Experiência','Experience'),t('Projetos','Projects'),t('Contato','Contact')])
const skills=computed(()=>[
 [t('Especialidades','Specialties'),'PHP · Laravel · Vue.js · TypeScript'],
 [t('Experiência profissional','Professional experience'),'Java · Dart · JavaScript · React · C · Rust'],
 [t('Conhecimentos complementares','Additional skills'),'Next.js · React Native · Node.js · Spring Boot · Prisma · PostgreSQL · Docker · Tailwind CSS · HTML · CSS · Bulma · Git']
])
const projects=computed(()=>[
 ['Desafio Cooperativismo','desafio-cooperativismo',t('API para abrir sessões de votação em assembleias e apurar os votos.','An API to open voting sessions and tally votes at cooperative meetings.'),'Java · Spring Boot · PostgreSQL'],
 ['Find Your Duo','nlw-esports-web',t('Projeto da NLW para conectar jogadores pelo jogo e pelos horários em comum.','An NLW project to match players by game and availability.'),'React · TypeScript · Node.js'],
 ['Waiter App','waiter-app',t('Projeto de curso com painel para acompanhar pedidos da cozinha até a entrega.','A course project with a dashboard to track orders from kitchen to delivery.'),'React · TypeScript']
])
watchEffect(()=>{
 document.documentElement.lang=lang.value
 document.title='Guilherme Tischer — '+role.value
 document.documentElement.classList.toggle('night',dark.value)
})
function toggleLanguage(){lang.value=lang.value==='pt'?'en':'pt';localStorage.lang=lang.value}
function toggleTheme(){dark.value=!dark.value;localStorage.theme=dark.value?'dark':'light'}
function printCV(){window.print()}
</script>
<template>
<header id="top" class="flex items-center justify-between">
<a href="#top" class="logo" aria-label="Guilherme Tischer">GT<span>.</span></a>
<nav class="hidden md:flex gap-10"><a v-for="(s,i) in sections" :key="i" :href="'#s'+i">{{s}}</a></nav>
<div class="flex items-center gap-4">
<button @click="toggleLanguage" :aria-label="t('Switch to English','Mudar para português')"><b :class="{selected:lang==='pt'}">PT</b> / <b :class="{selected:lang==='en'}">EN</b></button>
<button @click="toggleTheme" :aria-label="t('Alternar tema','Toggle theme')"><component :is="dark?Sun:Moon" :size="19"/></button>
</div>
</header>
<main>
<div class="hero">
<div>
<h1>Guilherme<br>Tischer<span>.</span></h1>
<h2>{{role}}</h2>
<p>{{t('Desenvolvo aplicações web com PHP e Laravel no back-end, Vue.js e TypeScript no front-end.','I build web applications with PHP and Laravel on the back end and Vue.js and TypeScript on the front end.')}}</p>
<div class="actions flex flex-wrap items-center gap-6">
<a class="primary" :href="linked">{{t('Falar no LinkedIn','Get in touch')}} <ArrowUpRight :size="19"/></a>
<button @click="printCV"><FileText :size="17"/>{{t('Currículo / PDF','Résumé / PDF')}}</button>
</div>
</div>
<figure><i/><i/><img src="/guilherme-tischer.jpg" width="400" height="400" alt="Guilherme Tischer"><i/><i/></figure>
</div>
<section id="s0">
<h3><span>01</span>{{sections[0]}}<ArrowDown/></h3>
<div v-for="[name,list] in skills" :key="name" class="row"><strong>{{name}}</strong><p>{{list}}</p></div>
</section>
<section id="s1">
<h3><span>02</span>{{t('Projetos de estudo','Learning projects')}}<ArrowDown/></h3>
<a v-for="[name,path,desc,stack] in projects" :key="path" :href="git+'/'+path" class="row project">
<strong>{{name}}</strong><div>{{desc}}<small>{{stack}}</small></div><ArrowUpRight/>
</a>
</section>
</main>
<footer id="s2">
<h3><span>03</span>{{sections[2]}}<a href="#top" :aria-label="t('Voltar ao topo','Back to top')"><ArrowUp/></a></h3>
<div class="flex gap-8 flex-wrap"><a v-for="url in [linked,git]" :key="url" :href="url">{{url===git?'GitHub':'LinkedIn'}} <ArrowUpRight/><small>{{url}}</small></a></div>
</footer>
</template>
