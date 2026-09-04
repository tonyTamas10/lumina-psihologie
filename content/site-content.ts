export const siteConfig = {
  name: 'Lumina',
  practitioner: 'Ana Ionescu',
  role: 'Psiholog clinician · Psihoterapeut integrativ',
  email: 'buna@lumina-psihologie.ro',
  phone: '+40 720 000 000',
  phoneHref: '+40720000000',
  address: ['Str. Pictor Arthur Verona', 'București, Sector 1'],
  url: 'https://lumina-psihologie.ro',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Strada+Pictor+Arthur+Verona%2C+Bucure%C8%99ti',
  hours: 'Luni – vineri, 10:00 – 20:00',
  responseTime: 'în maximum 24 de ore lucrătoare',
  // Endpoint HTTP care primește solicitările de programare (Formspree, Web3Forms,
  // o rută proprie etc.). Cât timp este gol, formularul predă mesajul aplicației
  // de e-mail a vizitatorului, fără să pretindă că a fost trimis de site.
  contactEndpoint: '',
} as const;

export const navigationItems = [
  { label: 'Abordare', href: '#abordare' },
  { label: 'Servicii', href: '#servicii' },
  { label: 'Procesul', href: '#proces' },
  { label: 'Despre mine', href: '#despre' },
  { label: 'Experiență', href: '#experienta' },
] as const;

export const approachSignals = [
  { number: '01', title: 'Mintea nu se oprește', text: 'Gânduri repetitive, scenarii și o stare de alertă care îți consumă energia.' },
  { number: '02', title: 'Funcționezi, dar ești epuizat(ă)', text: 'Din exterior pare că te descurci; în interior, nu mai rămâne spațiu pentru tine.' },
  { number: '03', title: 'Aceleași tipare revin', text: 'Conflicte, limite greu de pus sau relații în care ajungi mereu în același loc.' },
  { number: '04', title: 'Treci printr-o schimbare', text: 'O pierdere, o decizie sau un rol nou care îți cere să te reașezi.' },
] as const;

export const approachSteps = [
  { number: '01', title: 'Spațiu fără judecată', text: 'Poți spune lucrurile așa cum sunt, fără să le ordonezi sau să le faci mai ușor de auzit.' },
  { number: '02', title: 'Întrebări cu sens', text: 'Nu căutăm răspunsuri rapide, ci legături care aduc claritate și reduc confuzia.' },
  { number: '03', title: 'Repere pentru viața reală', text: 'Ceea ce descoperim în ședințe se transformă treptat în alegeri pe care le poți trăi.' },
] as const;

export const experienceAssurances = [
  { title: 'Formare continuă', text: 'Învățare și actualizare profesională' },
  { title: 'Practică reflexivă', text: 'Supervizare, etică și atenție la proces' },
] as const;

export const services = [
  {
    id: 'individual',
    number: '01',
    title: 'Consiliere individuală',
    kicker: 'Pentru tine',
    text: 'Un spațiu unu-la-unu pentru anxietate, stres, epuizare, stimă de sine, dificultăți relaționale sau perioade în care simți că ai pierdut direcția.',
    details: ['50 minute', 'Cabinet sau online', 'Adulți 18+'],
    themes: ['Anxietate', 'Burnout', 'Relații', 'Tranziții'],
  },
  {
    id: 'couple',
    number: '02',
    title: 'Psihoterapie de cuplu',
    kicker: 'Pentru voi',
    text: 'Pentru cupluri care vor să înțeleagă conflictele repetitive, să repare conexiunea și să construiască un mod mai sigur de a comunica.',
    details: ['75 minute', 'În cabinet', 'Ritm stabilit împreună'],
    themes: ['Comunicare', 'Încredere', 'Intimitate', 'Separare'],
  },
  {
    id: 'weapon',
    number: '03',
    title: 'Evaluare port-armă',
    kicker: 'Evaluare avizată',
    text: 'Evaluare psihologică realizată într-un cadru profesionist și confidențial. Documentele necesare și etapele evaluării se confirmă înaintea programării.',
    details: ['În cabinet', 'Doar cu programare', 'Eliberare documente'],
    themes: ['Interviu', 'Probe specifice', 'Aviz psihologic'],
  },
  {
    id: 'online',
    number: '04',
    title: 'Psihoterapie online',
    kicker: 'De oriunde',
    text: 'Aceeași prezență și continuitate terapeutică, într-un format flexibil, potrivit dacă locuiești în alt oraș, călătorești sau preferi spațiul propriu.',
    details: ['50 minute', 'Apel video', 'Program flexibil'],
    themes: ['Individual', 'Continuitate', 'Accesibilitate'],
  },
  {
    id: 'clinical',
    number: '05',
    title: 'Evaluare psihologică',
    kicker: 'Claritate clinică',
    text: 'Evaluare structurată pentru înțelegerea funcționării emoționale și cognitive, urmată de feedback clar și recomandări adaptate situației tale.',
    details: ['1–2 întâlniri', 'În cabinet', 'Raport la cerere'],
    themes: ['Evaluare clinică', 'Feedback', 'Recomandări'],
  },
  {
    id: 'parents',
    number: '06',
    title: 'Consiliere parentală',
    kicker: 'Pentru familie',
    text: 'Sprijin pentru părinți care vor să înțeleagă mai bine nevoile copilului, dinamica familiei și propriile reacții în momentele dificile.',
    details: ['50 minute', 'Cabinet sau online', 'Părinte / părinți'],
    themes: ['Limite', 'Conectare', 'Reglare emoțională'],
  },
] as const;

export const processSteps = [
  { number: '01', title: 'Ne auzim', text: 'O discuție de 15 minute, fără cost, ca să vedem dacă simți că putem lucra bine împreună.', meta: '15 min' },
  { number: '02', title: 'Ne cunoaștem', text: 'Primele ședințe sunt despre contextul tău, nevoile tale și schimbarea pe care o cauți.', meta: '1–2 ședințe' },
  { number: '03', title: 'Construim', text: 'Stabilim un ritm, o direcție și repere clare care se potrivesc vieții tale reale.', meta: 'ritmul tău' },
  { number: '04', title: 'Reevaluăm', text: 'Observăm ce se schimbă, ajustăm procesul și consolidăm ceea ce începe să funcționeze.', meta: 'împreună' },
] as const;

export const aboutFacts = [
  { number: '01', label: 'Formare', value: 'Psihoterapie integrativă' },
  { number: '02', label: 'Lucrez cu', value: 'Adulți, în ședințe individuale' },
  { number: '03', label: 'Cadrul', value: 'Confidențial, colaborativ, fără judecată' },
] as const;

export const aboutPrinciples = [
  {
    number: '01',
    title: 'Ascultăm înainte să explicăm',
    text: 'Pornim de la experiența ta, fără concluzii grăbite și fără presiunea de a spune totul din prima.',
  },
  {
    number: '02',
    title: 'Înțelegem înainte să schimbăm',
    text: 'Dăm sens emoțiilor și tiparelor care se repetă, astfel încât schimbarea să nu fie doar o obligație.',
  },
  {
    number: '03',
    title: 'Alegem pași care pot fi trăiți',
    text: 'Construim repere realiste pentru viața ta de acum și le ajustăm împreună, în ritmul tău.',
  },
] as const;

export const experienceEntries = [
  { year: '2014', label: 'Început', title: 'Psihologie clinică', text: 'Absolvirea studiilor de specialitate și primele experiențe de evaluare și consiliere psihologică.' },
  { year: '2017', label: 'Formare', title: 'Psihoterapie integrativă', text: 'Formare profesională aprofundată, practică supervizată și integrarea mai multor perspective terapeutice.' },
  { year: '2020', label: 'Cabinet', title: 'Practică individuală', text: 'Deschiderea cabinetului propriu și consolidarea lucrului individual cu adulți, în format fizic și online.' },
  { year: '2024 — azi', label: 'Evoluție', title: 'Formare continuă', text: 'Supervizare, dezvoltare profesională și specializare în anxietate, relații, atașament și tranziții de viață.' },
] as const;
