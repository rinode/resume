<script lang="ts">
  import {
    Envelope,
    Phone,
    Home,
    Cake,
    Identification,
    Language,
  } from "@steeze-ui/heroicons";
  import Education from "./lib/components/Experience/Education/Education.svelte";
  import ExperienceSection from "./lib/components/Experience/ExperienceSection.svelte";
  import { JobLocation } from "./lib/components/Experience/Job";
  import Job from "./lib/components/Experience/Job/Job.svelte";
  import Skills from "./lib/components/Experience/Skills/Skills.svelte";
  import IconBadge from "./lib/components/IconBadge/IconBadge.svelte";
  import ButtonPdf from "./lib/components/ButtonPDF/ButtonPDF.svelte";
  import { pdfUrl, printFile } from "./lib/helpers";
  import { reverse } from "lodash";

  const revStr = (str: string) => reverse(str.split('')).join('')

  window.onbeforeprint = (e) => {
    printFile(pdfUrl);
    e.preventDefault();
  };
</script>

<main>
  <div
    class="fixed w-lvw h-lvh max-h-[1064px] bg-mountains bg-fixed 2xl:bg-cover opacity-10 pointer-events-none print:hidden"
  >
    <div
      class="absolute w-full h-1/4 bottom-0 bg-gradient-to-b from-transparent to-white to-50%"
    />
  </div>
  <div class="flex justify-center">
    <div class="space-y-8 m-8 max-w-prose print:max-w-full">
      <div class="space-y-2">
        <h1
          class="pl-0 sm:pl-8 text-slate-800 font-mono uppercase font-extrabold text-4xl sm:text-3xl text-center sm:text-left"
        >
          Marino Rottier
        </h1>
        <div
          class="p-4 break-inside-avoid overflow-hidden border border-slate-500 border-opacity-20 mx-3 rounded-xl space-y-1"
        >
          <div class="sm:flex sm:flex-row-reverse gap-4">
            <div class="avatar ml-auto">
              <div
                class="w-full sm:w-40 rounded-md bg-mountains bg-fixed bg-auto 2xl:bg-cover print:bg-local print:bg-cover"
              >
                <img
                  alt="Marino Rottier"
                  src="rino.png"
                  class="backdrop-blur-sm rounded-md"
                />
              </div>
            </div>
            <div class="space-y-3 h-full">
              <div class="flex flex-row items-center">
                <p class="text-slate-500 text-sm h-fit">
                  Software engineer from The Netherlands with expertise in fullstack web development and low-level application programming. 
                  Self-taught programmer with a background in broadcast engineering and realtime graphics for the television industry. 
                  Passionate about modern UI, CI/CD, and QA/QC.
                </p>
              </div>
              <div class="flex flex-row flex-wrap gap-1">
                <IconBadge
                  href={"tel:hidden"}
                  icon={Phone}
                  label={"On Request"}
                />
                <IconBadge
                  href={"mailto:hidden"}
                  icon={Envelope}
                  label={"On Request"}
                />
                <IconBadge
                  href={revStr(
                    "nessraaM/ecalp/spam/moc.elgoog.www//:sptth",
                  )}
                  icon={Home}
                  label={revStr("sdnalrehteN eht ,nessraaM")}
                />
                <IconBadge
                  icon={Identification}
                  label={revStr("MA + B esneciL gnivirD")}
                />
                <IconBadge
                  href={revStr(
                    "8/rebmetpes/3991/etad/moc.yadsihtno.www//:sptth",
                  )}
                  icon={Cake}
                  label={revStr("3991-90-80")}
                />
                <IconBadge icon={Language} label={revStr("hsilgnE + hctuD")} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ExperienceSection sectionName="Competencies">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Skills
            skillSetName="Development"
            skills={[
              "TypeScript",
              "JavaScript",
              "C++",
              "Rust",
              "PHP",
              "Python",
              "React.js",
              "Node.js",
              "Laravel",
              "GraphQL",
              "Rest APIs",
              "MariaDB",
              "Git",
              "Docker",
              "Kubernetes",
              "Jest",
              "Cypress",
              "Webpack",
              "Svelte",
              "Tailwind CSS",
            ]}
          />
          <Skills
            skillSetName="Working Practices"
            skills={[
              "Technical Investigation",
              "Architecture Diagrams",
              "Technical Documentation",
              "Scrum",
              "Scaled Agile",
              "Code Reviews",
              "Mentoring",
              "CI/CD",
              "QA/QC",
              "Test-Driven Development",
              "Automation",
              "Prototyping",
            ]}
          />
          <Skills
            skillSetName="Hobbies"
            skills={[
              "Drums",
              "Guitar",
              "Football",
              "Music Discovery",
              "Camping",
              "Hardware Engineering",
              "Video Games",
              "Interior Design",
            ]}
          />
          <Skills
            skillSetName="Social"
            skills={[
              "Problem Solver",
              "Analytical",
              "Teamplayer",
              "Mentoring",
              "Sharing is Caring",
              "Autodidactic",
              "Realistic",
              "Eager",
              "Extravert",
              "Humorous",
            ]}
          />
        </div>
      </ExperienceSection>
      <ExperienceSection sectionName="Experience">
        <Job
          companyName="NOS"
          companyWebsite="https://www.nos.nl"
          companyLocation="Hilversum, The Netherlands"
          jobLocation={JobLocation.Hybrid}
          roles={["Software Developer"]}
          yearStart={2024}
          yearEnd={0}
          jobDescription={"Leading the migration from Backbone.js to React.js for the iNOS editorial and newsroom system, mentoring the team in modern development practices including React patterns, TypeScript, test-driven development, design patterns, and component-driven architecture. Set up automated end-to-end test suite with Playwright and component testing suite using Storybook. Developed POC for new GraphQL API with subscriptions for real-time updates. Modernized CI/CD pipelines with automated testing and deployment, implementing QA/QC processes. Fullstack development across the whole iNOS stack."}
          techStack={[
            "React.js",
            "Laravel",
            "TypeScript",
            "PHP",
            "MySQL",
            "MariaDB",
            "Backbone.js",
            "Redux.js",
            "Node.js",
            "Jenkins",
            "Playwright",
            "Kubernetes",
            "Elasticsearch",
            "Docker",
            "SASS",
            "RabbitMQ",
            "GraphQL",
            "Socket.io",
          ]}
        />
        <Job
          companyName="EVS Broadcast Equipment"
          companyWebsite="http://evs.com"
          companyLocation="Wokingham, England, United Kingdom"
          jobLocation={JobLocation.Remote}
          roles={["Application Engineer", "Software Engineer"]}
          yearStart={2021}
          yearEnd={2024}
          jobDescription={"Full-stack development on Cerebrum, EVS' broadcast control and monitoring system, combining React/TypeScript frontend with C++ backend. Built web-based control interfaces (WebSocket-driven React SPAs) and extended the C++ UI/workflow application, mentoring team members on modern web development practices. Delivered control and monitoring solutions for critical broadcast operations at major broadcasters including BBC, ITN, and ORF. Established team development infrastructure (version control, CI/CD, documentation generation) and created a package/module framework for the proprietary scripting language. Prototyped applications using Figma and modernized CI/CD pipelines for products and shared libraries. Co-led an interdepartmental UI team to standardize and improve frontend practices and tooling across 250+ developers."}
          techStack={[
            "C++",
            "React.js",
            "TypeScript",
            "MFC",
            "Continuous Integration (CI)",
            "Node.js",
            "SASS",
            "WebSocket",
            "REST APIs",
            "Docker",
            "Cypress",
            "Git",
            "Jest",
            "Webpack",
            "Lerna",
            "Figma",
            "Turborepo",
            "Google Test",
            "React Testing Library",
            "Artifactory",
            "TeamCity",
            "Python",
            "Bash",
            "Cerebrum",
          ]}
        />
        <Job
          companyName="NEP The Netherlands"
          companyWebsite="http://nepworldwide.nl"
          companyLocation="Hilversum, The Netherlands"
          jobLocation={JobLocation.Hybrid}
          roles={["Technical Artist", "Software Engineer"]}
          yearStart={2018}
          yearEnd={2021}
          jobDescription={"Developed on a C++/Lua based broadcast control system for virtual production and realtime graphics, used for large scale television productions such as the Eurovision Song Contest, Extreme E and Sky News Arabia. Implementing third party protocols (HTTP, WebSockets, 'raw' TCP and UDP based) and creating a GUI framework that is completely configurable from Lua, aimed for technical artists and operators to quickly compose workspaces and playlists to control time-critical broadcasting operations. Programming real-time graphics pipelines and applications for (live) TV broadcasting and webcasting, specialized in virtual production. Shader programming, UI scripting, building show logic and creating an internal package manager for reusing 3D assets and code. Built a coalition builder for the Dutch elections, contributed to several high profile productions such as the NFL Super Bowl coverage of Nordic Entertainment Group and the award ceremony of the Gouden Televizier-Ring."}
          techStack={[
            "C++",
            "Rust",
            "C#",
            "Lua",
            "SQLite",
            "Bash",
            "Dear ImGui",
            "WebSocket",
            "Network Protocols",
            "Continuous Integration (CI)",
            "Git",
            "Visual Basic",
            "Python",
            "Unreal Engine",
            "Perforce",
            "Blender",
          ]}
        />
        <Job
          companyName="Gravity Media NL"
          companyWebsite="https://www.gravitymedia.com/nl/"
          companyLocation="Hilversum, The Netherlands"
          jobLocation={JobLocation.OnSite}
          roles={["Graphics Operator", "Technical Artist"]}
          yearStart={2016}
          yearEnd={2018}
          jobDescription={"My broadcasting career began as a graphics operator, where I created, scripted, and operated real-time graphics for live TV productions, from Dutch daily talk shows to international broadcasts. To enhance the company's augmented reality offerings, I transitioned to a technical artist, self-teaching gaming technology principles. In this role, I programmed real-time graphics pipelines and applications for live TV, specializing in virtual production. I developed data-driven augmented reality graphics for several Dutch elections and the 2017 FIFA World Cup coverage on Mediaset in Italy."}
          techStack={[
            "Unreal Engine",
            "Visual Basic",
            "XPression",
            "Photoshop",
          ]}
        />
        <Job
          companyName="Utrecht University"
          companyWebsite="http://www.elevatehealth.eu"
          companyLocation="Utrecht, The Netherlands"
          jobLocation={JobLocation.OnSite}
          roles={["Media Developer"]}
          yearStart={2015}
          yearEnd={2016}
          jobDescription={"E-learning (platform/web) development, media management and moderation for the virtual learning environment of Elevate Health, an in-house startup of the Utrecht University that develops an online academy for international health professionals."}
          techStack={[
            "HTML5",
            "CSS",
            "Moodle",
            "Articulate Storyline",
            "Adobe Premiere",
          ]}
        />
        <Job
          companyName="OOSEOO Internetmarketing"
          companyWebsite="http://www.ooseoo.com"
          companyLocation="Amersfoort, The Netherlands"
          jobLocation={JobLocation.OnSite}
          roles={["Media Developer"]}
          yearStart={2013}
          yearEnd={2014}
          jobDescription={"Audiovisual media development and search engine optimization for an internet marketing agency."}
          techStack={["Google AdWords", "Google Analytics", "After Effects"]}
        />
      </ExperienceSection>
      <ExperienceSection sectionName="Education">
        <Education
          schoolName="University of Applied Sciences"
          schoolLocation="Utrecht, The Netherlands"
          schoolWebsite="http://hu.nl"
          degree="Bachelor's Degree, Journalism"
          degreeDescription="Specialized in television. Member of the Board of Appeals and the Dispute Committee."
          yearStart={2013}
          yearEnd={2014}
        />
        <Education
          schoolName="Grafisch Lyceum"
          schoolLocation="Utrecht, The Netherlands"
          schoolWebsite="http://glu.nl"
          degree="Mbo-4, Media Management"
          degreeDescription="Specialized as a media intermediary, accelerated course. Interned as an online marketeer at a book publisher and a technical producer for the online TV channel of a Dutch national newspaper."
          yearStart={2010}
          yearEnd={2013}
        />
        <Education
          schoolName="'t Atrium"
          schoolLocation="Amersfoort, The Netherlands"
          degree="MAVO, Economics"
          degreeDescription="Followed the sports study program."
          yearStart={2005}
          yearEnd={2009}
        />
      </ExperienceSection>
    </div>
  </div>
  <div class="fixed flex flex-col gap-2 bottom-0 right-0 p-2 print:hidden">
    <ButtonPdf print={true} />
    <ButtonPdf />
  </div>
</main>
