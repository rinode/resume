import { icons, type Icon } from './icons';

export type Tech = { name: string; short: string; icon?: Icon };
export type Role = { title: Text; period: Text; bullets: Text[] };
export type Stage = { org: string; location: Text; roles: Role[]; tech: Tech[]; skills: Text[] };
export type Letter = { role: string; vacancy: string; paragraphs: string[] };
export type Private = {
  contact: { address: string[]; phone: string; email: string };
  recipient: string[];
  salutation: string;
  date: string;
  letters: Record<string, Letter>;
};

export const local = Object.values(import.meta.glob<Private>('./private.ts', { eager: true, import: 'default' }))[0];

const t = {
  aws: { name: 'AWS', short: 'AWS', icon: icons.aws },
  kubernetes: { name: 'Kubernetes', short: 'K8s', icon: icons.kubernetes },
  terraform: { name: 'Terraform', short: 'TF', icon: icons.terraform },
  argo: { name: 'Argo CD', short: 'Argo', icon: icons.argo },
  kustomize: { name: 'Kustomize', short: 'Kz', icon: icons.kustomize },
  karpenter: { name: 'Karpenter', short: 'Kp', icon: icons.karpenter },
  docker: { name: 'Docker', short: 'Dk', icon: icons.docker },
  githubActions: { name: 'GitHub Actions', short: 'GHA', icon: icons.githubActions },
  sigstore: { name: 'cosign', short: 'sig', icon: icons.sigstore },
  typescript: { name: 'TypeScript', short: 'TS', icon: icons.typescript },
  react: { name: 'React', short: 'Re', icon: icons.react },
  jenkins: { name: 'Jenkins', short: 'Jk', icon: icons.jenkins },
  playwright: { name: 'Playwright', short: 'PW', icon: icons.playwright },
  storybook: { name: 'Storybook', short: 'SB', icon: icons.storybook },
  laravel: { name: 'Laravel', short: 'Lv', icon: icons.laravel },
  elasticsearch: { name: 'Elasticsearch', short: 'ES', icon: icons.elasticsearch },
  rabbitmq: { name: 'RabbitMQ', short: 'RMQ', icon: icons.rabbitmq },
  teamcity: { name: 'TeamCity', short: 'TC', icon: icons.teamcity },
  artifactory: { name: 'Artifactory', short: 'Art', icon: icons.artifactory },
  git: { name: 'Git', short: 'Git', icon: icons.git },
  cpp: { name: 'C++', short: 'C++', icon: icons.cpp },
  python: { name: 'Python', short: 'Py', icon: icons.python },
  cypress: { name: 'Cypress', short: 'Cy', icon: icons.cypress },
  lua: { name: 'Lua', short: 'Lua', icon: icons.lua },
  rust: { name: 'Rust', short: 'Rs', icon: icons.rust },
  unreal: { name: 'Unreal Engine', short: 'UE', icon: icons.unreal },
  perforce: { name: 'Perforce', short: 'P4', icon: icons.perforce },
  blender: { name: 'Blender', short: 'Bl', icon: icons.blender },
  xpression: { name: 'XPression', short: 'XP', icon: icons.xpression },
  html: { name: 'HTML5', short: 'HTML', icon: icons.html },
  moodle: { name: 'Moodle', short: 'Md', icon: icons.moodle },
  k3s: { name: 'k3s', short: 'k3s', icon: icons.k3s },
  zarf: { name: 'Zarf', short: 'Zf', icon: icons.zarf },
  helm: { name: 'Helm', short: 'Helm', icon: icons.helm },
  grafana: { name: 'Grafana', short: 'Gf', icon: icons.grafana },
  turborepo: { name: 'Turborepo', short: 'Tb', icon: icons.turborepo },
  pnpm: { name: 'pnpm', short: 'pnpm', icon: icons.pnpm },
  analytics: { name: 'Google Analytics', short: 'GA', icon: icons.analytics },
  flash: { name: 'Adobe Flash', short: 'Fl', icon: icons.flash },
  illustrator: { name: 'Adobe Illustrator', short: 'Ai', icon: icons.illustrator },
  indesign: { name: 'Adobe InDesign', short: 'Id', icon: icons.indesign },
  photoshop: { name: 'Adobe Photoshop', short: 'Ps', icon: icons.photoshop },
  premiere: { name: 'Adobe Premiere Pro', short: 'Pr', icon: icons.premiere },
  afterEffects: { name: 'Adobe After Effects', short: 'Ae', icon: icons.afterEffects },
  dreamweaver: { name: 'Adobe Dreamweaver', short: 'Dw', icon: icons.dreamweaver },
  wordpress: { name: 'WordPress', short: 'WP', icon: icons.wordpress },
  max: { name: 'Autodesk 3ds Max', short: '3ds', icon: icons.max },
  mfc: { name: 'MFC', short: 'MFC', icon: icons.mfc },
  lerna: { name: 'Lerna', short: 'Ln', icon: icons.lerna },
  css: { name: 'CSS', short: 'CSS', icon: icons.css },
  javascript: { name: 'JavaScript', short: 'JS', icon: icons.javascript },
  renovate: { name: 'Renovate', short: 'Rn', icon: icons.renovate },
  trivy: { name: 'Trivy', short: 'Tv', icon: icons.trivy },
  backbone: { name: 'Backbone.js', short: 'Bb', icon: icons.backbone },
  ansible: { name: 'Ansible', short: 'Ans', icon: icons.ansible },
  rds: { name: 'Amazon RDS', short: 'RDS', icon: icons.rds },
  documentdb: { name: 'Amazon DocumentDB', short: 'DocDB', icon: icons.documentdb },
  postgres: { name: 'PostgreSQL', short: 'PG', icon: icons.postgres },
  mongodb: { name: 'MongoDB', short: 'Mongo', icon: icons.mongodb },
  mariadb: { name: 'MariaDB', short: 'Maria', icon: icons.mariadb },
  sqlite: { name: 'SQLite', short: 'SQLite', icon: icons.sqlite },
} satisfies Record<string, Tech>;

export type Lang = 'en' | 'nl';
export type Text = Record<Lang, string>;

const both = (s: string): Text => ({ en: s, nl: s });
const NL_MONTHS: Record<string, string> = { Mar: 'mrt', May: 'mei', Oct: 'okt', Present: 'heden' };
const period = (en: string): Text => ({ en, nl: en.replace(/[A-Z][a-z]+/g, (m) => NL_MONTHS[m] ?? m.toLowerCase()) });

export const ui = {
  stage: { en: 'Stage', nl: 'Fase' },
  flow: { en: 'Flow: past → present', nl: 'Stroom: verleden → heden' },
  more: { en: 'more', nl: 'meer' },
  print: { en: 'Print', nl: 'Afdrukken' },
} satisfies Record<string, Text>;

export const profile = {
  name: 'Marino van Meurs',
  title: both('Platform Engineer'),
  location: { en: 'Maarssen, Netherlands', nl: 'Maarssen, Nederland' },
  summary: {
    en:
      'Platform engineer who automates infrastructure and delivery, in the cloud and on-prem, so developers can ship safely on their own. ' +
      'I bring infrastructure as code, GitOps, CI/CD and security scanning to teams that work without them, and help those teams adopt them. ' +
      'Ten years in live broadcast, where a failure goes out on air, made reliability a habit; a full-stack background means I build platforms developers want to use.',
    nl:
      'Platform engineer die infrastructuur en delivery automatiseert, in de cloud en on-prem, zodat developers zelfstandig en veilig kunnen opleveren. ' +
      'Ik introduceer infrastructure as code, GitOps, CI/CD en security scanning bij teams die er nog niet mee werken, en begeleid hen bij de invoering. ' +
      'Door tien jaar live broadcast, waar elke storing direct op tv te zien is, zit betrouwbaarheid in mijn systeem. Dankzij mijn full-stack achtergrond bouw ik platforms waar developers graag mee werken.',
  },
  toolchain: [
    { group: both('Cloud & on-prem'), items: 'AWS (EKS, ECS, S3, ECR), k3s, Proxmox' },
    { group: { en: 'Orchestration', nl: 'Orkestratie' }, items: 'Kubernetes, Helm, Kustomize, Karpenter, Zarf' },
    { group: both('IaC & GitOps'), items: 'Terraform, Ansible, Argo CD' },
    { group: both('CI/CD'), items: 'GitHub Actions, Jenkins (Configuration as Code), TeamCity, Artifactory, Changesets, cosign' },
    { group: both('Observability'), items: 'Grafana, Loki, Mimir, Tempo, OpenTelemetry' },
    { group: { en: 'Languages', nl: 'Talen' }, items: 'TypeScript, C++, Bash, Python, Lua' },
  ],
};

export const stages: Stage[] = [
  {
    org: 'MXMZ',
    location: both('Amsterdam'),
    roles: [
      {
        title: both('Platform Engineer'),
        period: period('Sep 2026 - Present'),
        bullets: [
          {
            en: 'Lead platform engineering in a team of six engineers, moving a manually managed product to infrastructure as code and GitOps.',
            nl: 'Leiding over platform engineering in een team van zes engineers, waarbij een handmatig beheerd product overgaat op infrastructure as code en GitOps.',
          },
          {
            en: 'Built EU staging and EU and US production environments on Kubernetes from one blueprint, with monitoring, keyless cloud access and drift detection.',
            nl: 'Staging in de EU en productie in de EU en de VS op Kubernetes opgezet vanuit één blauwdruk, met monitoring, keyless cloudtoegang en driftdetectie.',
          },
          {
            en: 'Built an air-gapped on-prem edition from the same blueprint: one architecture in the cloud and on-prem, with per-site add-ons, a site CLI and signed releases, now rolling out to broadcasters.',
            nl: 'Air-gapped on-prem editie gebouwd vanuit dezelfde blauwdruk: één architectuur in de cloud en on-prem, met add-ons per site, een site-CLI en ondertekende releases, die nu bij omroepen in gebruik wordt genomen.',
          },
        ],
      },
      {
        title: { en: 'Software Engineer (part-time)', nl: 'Software Engineer (parttime)' },
        period: period('Mar 2026 - Aug 2026'),
        bullets: [
          {
            en: 'Planned and led the migration of about 35 repositories into one monorepo with automated releases, keeping each app’s history.',
            nl: 'Migratie van zo’n 35 repositories naar één monorepo met geautomatiseerde releases gepland en geleid, met behoud van de historie per app.',
          },
          {
            en: 'Built the monorepo’s CI/CD and tuned it for speed, with automated security scanning and dependency updates.',
            nl: 'CI/CD voor de monorepo gebouwd en versneld, met geautomatiseerde securityscans en dependency-updates.',
          },
        ],
      },
    ],
    tech: [t.aws, t.kubernetes, t.terraform, t.argo, t.ansible, t.zarf, t.k3s, t.helm, t.githubActions, t.sigstore, t.grafana, t.rds, t.documentdb, t.postgres, t.mongodb, t.karpenter, t.kustomize, t.turborepo, t.pnpm, t.trivy, t.renovate],
    skills: [
      { en: 'Platform architecture', nl: 'Platformarchitectuur' },
      both('Infrastructure as code'),
      both('GitOps'),
      both('Supply-chain security'),
      both('Air-gapped delivery'),
      both('Developer enablement'),
      { en: 'Technical leadership', nl: 'Technisch leiderschap' },
      { en: 'Monorepo migration', nl: 'Monorepo-migratie' },
    ],
  },
  {
    org: 'NOS',
    location: both('Hilversum'),
    roles: [
      {
        title: both('Software Engineer'),
        period: period('Oct 2024 - Sep 2026'),
        bullets: [
          {
            en: 'Built the CI/CD platform from scratch, fully defined as code, with automated test environments.',
            nl: 'CI/CD-platform vanaf nul opgezet, volledig als code, met geautomatiseerde testomgevingen.',
          },
          {
            en: 'Built the end-to-end testing framework from scratch.',
            nl: 'Framework voor end-to-endtests vanaf nul gebouwd.',
          },
          {
            en: 'Co-designed on-prem Kubernetes clusters to replace the bare-metal servers running iNOS.',
            nl: 'On-prem Kubernetes-clusters mee ontworpen ter vervanging van de bare-metal servers van iNOS.',
          },
          {
            en: 'Designed the migration from a legacy frontend framework to a modern one and guided a team of six through it.',
            nl: 'Migratie van een verouderd frontendframework naar een modern framework ontworpen en een team van zes door de overstap begeleid.',
          },
        ],
      },
    ],
    tech: [t.jenkins, t.kubernetes, t.docker, t.githubActions, t.playwright, t.storybook, t.react, t.backbone, t.elasticsearch, t.rabbitmq, t.mariadb, t.laravel],
    skills: [
      { en: 'CI/CD design', nl: 'CI/CD-ontwerp' },
      both('Configuration as Code'),
      { en: 'Test automation', nl: 'Testautomatisering' },
      { en: 'Cluster design', nl: 'Clusterontwerp' },
      { en: 'Frontend migration', nl: 'Frontendmigratie' },
      both('Mentoring'),
    ],
  },
  {
    org: 'EVS Broadcast Equipment',
    location: { en: 'Gilze and remote (UK)', nl: 'Gilze en remote (VK)' },
    roles: [
      {
        title: both('Software Engineer'),
        period: period('Sep 2022 - Oct 2024'),
        bullets: [
          {
            en: 'Built pipelines that test, version and publish Cerebrum and its shared libraries.',
            nl: 'Pipelines gebouwd die Cerebrum en de gedeelde libraries testen, versioneren en publiceren.',
          },
          {
            en: 'Built most of the features that brought the Cerebrum web client to parity with the desktop client.',
            nl: 'Het grootste deel van de functionaliteit gebouwd waarmee de Cerebrum-webclient op gelijke hoogte kwam met de desktopclient.',
          },
          {
            en: 'Designed a new control protocol so web-native components outside the server can be controlled remotely.',
            nl: 'Nieuw besturingsprotocol ontworpen waarmee web-native componenten buiten de server op afstand te bedienen zijn.',
          },
          {
            en: 'As part of the cross-department UI team, helped lead the organisation’s frontend ecosystem for 250+ developers: a UI boilerplate with full CI/CD and unit, interaction, visual regression and end-to-end tests.',
            nl: 'Als lid van het afdelingsoverstijgende UI-team het voortouw genomen in het frontend-ecosysteem voor ruim 250 developers: een UI-boilerplate met volledige CI/CD en unit-, interactie-, visuele regressie- en end-to-endtests.',
          },
        ],
      },
      {
        title: both('Application Engineer'),
        period: period('Jun 2021 - Aug 2022'),
        bullets: [
          {
            en: 'Built the proof of concept for Tactiq, now EVS’s modular control room interface for video, audio, graphics and lighting.',
            nl: 'Proof of concept gebouwd voor Tactiq, inmiddels de modulaire regie-interface van EVS voor video, audio, graphics en licht.',
          },
          {
            en: 'Moved the team from file transfers to version control and CI/CD, with automatically generated documentation.',
            nl: 'Het team overgezet van losse bestandsoverdracht naar versiebeheer en CI/CD, met automatisch gegenereerde documentatie.',
          },
          {
            en: 'Built control and monitoring applications for the BBC, ITN and ORF, and a package framework for the in-house scripting language.',
            nl: 'Besturings- en monitoringapplicaties gebouwd voor de BBC, ITN en ORF, en een packageframework voor de eigen scripttaal.',
          },
        ],
      },
    ],
    tech: [t.teamcity, t.artifactory, t.git, t.docker, t.cpp, t.react, t.typescript, t.turborepo, t.lerna, t.mfc, t.python, t.cypress],
    skills: [
      { en: 'Build and release engineering', nl: 'Build- en release-engineering' },
      { en: 'Automated versioning', nl: 'Automatische versienummering' },
      { en: 'Web architecture', nl: 'Webarchitectuur' },
      { en: 'Cross-team standards', nl: 'Teamoverstijgende standaarden' },
      { en: 'Version control adoption', nl: 'Invoering van versiebeheer' },
      { en: 'Broadcaster delivery', nl: 'Oplevering aan omroepen' },
    ],
  },
  {
    org: 'NEP The Netherlands',
    location: both('Hilversum'),
    roles: [
      {
        title: both('Software Engineer'),
        period: period('Aug 2020 - Jun 2021'),
        bullets: [
          {
            en: 'Rebuilt the broadcast control platform, used for the Eurovision Song Contest, Extreme E and Sky News Arabia, and led its UI development.',
            nl: 'Besturingsplatform voor uitzendingen opnieuw gebouwd en leiding gegeven aan de UI-ontwikkeling. Ingezet bij het Eurovisie Songfestival, Extreme E en Sky News Arabia.',
          },
          {
            en: 'Implemented third-party protocols over HTTP, WebSockets, raw TCP and UDP.',
            nl: 'Protocollen van derden geïmplementeerd via HTTP, WebSockets, raw TCP en UDP.',
          },
        ],
      },
      {
        title: both('Technical Artist'),
        period: period('Dec 2018 - Aug 2020'),
        bullets: [
          {
            en: 'Built a package manager with dependency resolution for versioned 3D assets and code, used across the graphics team.',
            nl: 'Package manager met dependency resolution gebouwd voor geversioneerde 3D-assets en code, in gebruik bij het hele graphicsteam.',
          },
          {
            en: 'Programmed real-time graphics and shaders, including a coalition builder for the Dutch elections and graphics for NFL Super Bowl coverage.',
            nl: 'Realtime graphics en shaders geprogrammeerd, waaronder een coalitiebouwer voor de Nederlandse verkiezingen en graphics voor de uitzendingen van de NFL Super Bowl.',
          },
        ],
      },
    ],
    tech: [t.cpp, t.lua, t.git, t.perforce, t.python, t.sqlite, t.rust, t.unreal, t.blender],
    skills: [
      both('Broadcast engineering'),
      { en: 'Platform rebuild', nl: 'Platformvernieuwing' },
      { en: 'UI leadership', nl: 'UI-leiderschap' },
      { en: 'Network protocols', nl: 'Netwerkprotocollen' },
      both('Package management'),
      { en: 'Real-time graphics', nl: 'Realtime graphics' },
      both('Virtual production'),
      { en: 'Game development', nl: 'Gameontwikkeling' },
      { en: 'Shader programming', nl: 'Shaderprogrammering' },
    ],
  },
  {
    org: 'Gravity Media NL',
    location: both('Hilversum'),
    roles: [
      {
        title: both('Technical Artist'),
        period: period('Jul 2016 - Dec 2018'),
        bullets: [
          {
            en: 'Designed and scripted augmented-reality graphics driven by live data feeds for the Dutch elections and the 2017 FIFA World Cup on Mediaset.',
            nl: 'AR-graphics op basis van live datafeeds ontworpen en gescript voor de Nederlandse verkiezingen en het FIFA WK 2017 bij Mediaset.',
          },
        ],
      },
      {
        title: both('Graphics Operator'),
        period: period('Jul 2016 - Dec 2018'),
        bullets: [
          {
            en: 'Created, scripted and operated real-time graphics for live TV, from daily talk shows to international outside broadcasts.',
            nl: 'Realtime graphics gemaakt, gescript en live bediend voor tv, van dagelijkse talkshows tot internationale buitenuitzendingen.',
          },
        ],
      },
    ],
    tech: [t.unreal, t.xpression, t.max, t.afterEffects, t.photoshop],
    skills: [
      both('Broadcast engineering'),
      { en: 'Game development', nl: 'Gameontwikkeling' },
      { en: 'Shader programming', nl: 'Shaderprogrammering' },
      both('Virtual production'),
      { en: 'Data-driven graphics', nl: 'Datagedreven graphics' },
      both('Scripting'),
      { en: 'Live operation', nl: 'Livebediening' },
    ],
  },
  {
    org: 'Utrecht University',
    location: both('Utrecht'),
    roles: [
      {
        title: both('Media Developer'),
        period: period('Jan 2015 - Jul 2016'),
        bullets: [
          {
            en: 'Developed the e-learning platform of Elevate Health, the university’s online academy for international health professionals, and moderated its community.',
            nl: 'E-learningplatform ontwikkeld voor Elevate Health, de online academie van de universiteit voor internationale zorgprofessionals, en de community gemodereerd.',
          },
        ],
      },
    ],
    tech: [t.moodle, t.html, t.css, t.javascript, t.premiere, t.afterEffects],
    skills: [
      { en: 'E-learning development', nl: 'E-learningontwikkeling' },
      { en: 'Community moderation', nl: 'Communitymoderatie' },
    ],
  },
  {
    org: 'OOSEOO Internetmarketing',
    location: both('Amersfoort'),
    roles: [
      {
        title: both('Media Developer'),
        period: period('Jan 2013 - Dec 2014'),
        bullets: [
          {
            en: 'Produced video and handled search engine optimisation for an internet marketing agency.',
            nl: 'Video geproduceerd en zoekmachineoptimalisatie verzorgd voor een internetmarketingbureau.',
          },
        ],
      },
    ],
    tech: [t.wordpress, t.analytics, t.premiere, t.afterEffects, t.photoshop],
    skills: [
      { en: 'Video production', nl: 'Videoproductie' },
      { en: 'Search engine optimisation', nl: 'Zoekmachineoptimalisatie' },
    ],
  },
  {
    org: 'Hogeschool Utrecht',
    location: both('Utrecht'),
    roles: [
      {
        title: { en: 'Bachelor’s, Journalism', nl: 'Bachelor Journalistiek' },
        period: period('2013 - 2014'),
        bullets: [
          { en: 'Specialised in television.', nl: 'Gespecialiseerd in televisie.' },
          { en: 'Served on the Board of Appeals and the Disputes Advisory Committee.', nl: 'Lid van het College van Beroep en de Geschillenadviescommissie.' },
        ],
      },
    ],
    tech: [t.wordpress, t.indesign, t.photoshop],
    skills: [{ en: 'Television journalism', nl: 'Televisiejournalistiek' }, both('Governance')],
  },
  {
    org: 'Grafisch Lyceum Utrecht',
    location: both('Utrecht'),
    roles: [
      {
        title: { en: 'MBO 4, Media Management', nl: 'mbo 4, Mediamanagement' },
        period: period('2010 - 2013'),
        bullets: [
          {
            en: 'Completed the accelerated course, specialising as a media intermediary.',
            nl: 'Versneld traject afgerond, met specialisatie media-intermediair.',
          },
        ],
      },
      {
        title: { en: 'Technical Producer (internship)', nl: 'Technical Producer (stage)' },
        period: period('2012 - 2013'),
        bullets: [{ en: 'Handled technical production for De Telegraaf’s online TV channel.', nl: 'Technische productie verzorgd voor het online tv-kanaal van De Telegraaf.' }],
      },
      {
        title: { en: 'Online Marketer (internship)', nl: 'Online Marketeer (stage)' },
        period: period('2011 - 2012'),
        bullets: [{ en: 'Worked on online marketing for publisher Unieboek | Het Spectrum.', nl: 'Meegewerkt aan online marketing voor uitgeverij Unieboek | Het Spectrum.' }],
      },
    ],
    tech: [t.html, t.css, t.javascript, t.photoshop, t.illustrator, t.indesign, t.premiere, t.afterEffects, t.flash],
    skills: [
      { en: 'Media management', nl: 'Mediamanagement' },
      both('Online marketing'),
      { en: 'Technical production', nl: 'Technische productie' },
    ],
  },
  {
    org: "'t Atrium",
    location: both('Amersfoort'),
    roles: [
      {
        title: { en: 'MAVO, Economics', nl: 'mavo, Economie' },
        period: period('2005 - 2009'),
        bullets: [
          { en: 'Took the sports programme.', nl: 'Sportklas gevolgd.' },
          { en: 'Taught myself web design in my free time.', nl: 'In mijn vrije tijd mezelf webdesign aangeleerd.' },
        ],
      },
    ],
    tech: [t.html, t.css, t.javascript, t.dreamweaver, t.photoshop],
    skills: [both('Web design')],
  },
];
