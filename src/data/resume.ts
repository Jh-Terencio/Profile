// Todo o conteúdo do site fica aqui, em PT e EN.
// Para atualizar o currículo, edite só este arquivo.

export type Lang = 'pt' | 'en'

type Text = Record<Lang, string>

export interface Experience {
  role: Text
  company: string
  period: Text
  bullets: Record<Lang, string[]>
}

export const profile = {
  name: 'João Terêncio',
  headline: {
    pt: 'Analista de Sistemas Full Stack',
    en: 'Full Stack Systems Analyst',
  },
  stack: 'C# · .NET · React · SQL Server',
  focus: { pt: 'IA generativa e agentes', en: 'Generative AI and agents' },
  location: 'Rio de Janeiro, RJ',
  links: {
    email: 'jh.terencio@gmail.com',
    linkedin: 'https://www.linkedin.com/in/joao-terencio/',
    github: 'https://github.com/Jh-Terencio',
  },
  summary: {
    pt: 'Analista de Sistemas Full Stack no BOCOM BBM, com mais de 3 anos em instituições financeiras. Construo sistemas de crédito de ponta a ponta com C#/.NET, React e SQL Server, além de ETLs em Python. Foco atual em IA generativa e agentes aplicados à engenharia de software, com o objetivo de me tornar arquiteto de software especializado em IA, desenhando sistemas que unam boa arquitetura a agentes e LLMs.',
    en: 'Full Stack Systems Analyst at BOCOM BBM, with 3+ years in financial institutions. I build credit systems end to end with C#/.NET, React and SQL Server, plus Python ETLs. Currently focused on generative AI and agents applied to software engineering, aiming to become a software architect specialized in AI, designing systems that combine solid architecture with agents and LLMs.',
  },
}

export const experience: Experience[] = [
  {
    role: { pt: 'Analista de Sistemas Full Stack', en: 'Full Stack Systems Analyst' },
    company: 'Banco BOCOM BBM',
    period: { pt: 'jul/2026 – atual', en: 'Jul 2026 – Present' },
    bullets: {
      pt: [
        'Desenvolvo sistemas full stack para a área de controle de crédito, do levantamento de requisitos à produção, com C#/.NET, Entity Framework, React, SQL Server e Azure.',
        'Construo ETLs em Python e aplicações de consulta em Snowflake e SQL Server.',
        'Criei skills de IA que automatizam tarefas do time, como a migração de ETLs.',
        'Integro as aplicações com o gateway Layer7 e o ambiente Azure, junto com o time de DevOps.',
      ],
      en: [
        'Build full stack systems for the credit control area, from requirements to production, with C#/.NET, Entity Framework, React, SQL Server and Azure.',
        'Build Python ETLs and query applications on Snowflake and SQL Server.',
        'Created AI skills that automate team tasks, such as ETL migration.',
        'Integrate applications with the Layer7 gateway and Azure, together with the DevOps team.',
      ],
    },
  },
  {
    role: { pt: 'Estagiário em Análise de Sistemas, Crédito', en: 'Systems Analyst Intern, Credit' },
    company: 'Banco BOCOM BBM',
    period: { pt: 'jan/2025 – jul/2026', en: 'Jan 2025 – Jul 2026' },
    bullets: {
      pt: [
        'Desenvolvi full stack a calculadora de estágio, exigência regulatória do Banco Central: classifica mensalmente mais de 1.500 operações de crédito nos estágios de risco 1, 2 ou 3, base da provisão para perdas esperadas.',
        'Substituí o controle em planilhas por um processo automatizado e auditável.',
      ],
      en: [
        'Built, full stack, the stage calculator required by Brazil’s Central Bank regulation: it classifies 1,500+ credit operations monthly into risk stages 1, 2 or 3, the basis for expected-loss provisioning.',
        'Replaced spreadsheet-based control with an automated, auditable process.',
      ],
    },
  },
  {
    role: { pt: 'Estagiário em Análise de Sistemas, Gerência de RPA', en: 'Systems Analyst Intern, RPA Team' },
    company: 'BNDES',
    period: { pt: 'nov/2023 – dez/2024', en: 'Nov 2023 – Dec 2024' },
    bullets: {
      pt: [
        'Automatizei em Python a busca de processos e o registro de andamentos no Projuris para o jurídico (com Power Automate e SharePoint): de 1 h por dia para 10 min.',
        'Automatizei a geração da lista de municípios elegíveis à linha emergencial: de 3 h para 1 h.',
        'Automatizei os pedidos de cadastro em cursos a partir de notas fiscais para a área de aprendizagem corporativa.',
        'Criei o painel de métricas dos RPAs no Power BI (API do BMC Remedy via Power Query), usado na governança de 10 automações.',
      ],
      en: [
        'Automated in Python the lawsuit search and progress logging in Projuris for the legal team (with Power Automate and SharePoint): from 1 h a day to 10 min.',
        'Automated the list of municipalities eligible for the emergency credit line: from 3 h to 1 h.',
        'Automated course enrollment requests from invoices for the corporate learning team.',
        'Built the RPA metrics dashboard in Power BI (BMC Remedy API via Power Query), used to govern 10 automations.',
      ],
    },
  },
  {
    role: { pt: 'Estagiário de TI', en: 'IT Intern' },
    company: 'Centauro Engenharia',
    period: { pt: 'mai/2023 – nov/2023', en: 'May 2023 – Nov 2023' },
    bullets: {
      pt: ['Desenvolvi o portal de ordens de serviço (PHP, JavaScript, APIs) e o site institucional em WordPress; apoiei a infraestrutura de TI.'],
      en: ['Built the service-order portal (PHP, JavaScript, APIs) and the WordPress company website; supported IT infrastructure.'],
    },
  },
  {
    role: { pt: 'Membro da equipe WolfByte', en: 'WolfByte Team Member' },
    company: 'IEEE CEFET-RJ',
    period: { pt: 'mai/2022 – dez/2024', en: 'May 2022 – Dec 2024' },
    bullets: {
      pt: ['Apps em React Native (Smart Garden, Buzz App) e site do ramo em React, com protótipos no Figma e back-end simulado em Docker.'],
      en: ['React Native apps (Smart Garden, Buzz App) and the branch website in React, with Figma prototypes and a Dockerized mock back end.'],
    },
  },
]

export const academicProject = {
  title: {
    pt: 'TCC: Modelagem preditiva de internações respiratórias a partir de poluentes atmosféricos e variáveis meteorológicas',
    en: 'Thesis: Predictive modeling of respiratory hospitalizations from air pollutants and weather variables',
  },
  badge: { pt: 'Nota máxima', en: 'Top grade' },
  bullets: {
    pt: [
      'Pipeline em Python (coleta automatizada, séries temporais, engenharia de features) e modelo Random Forest com 38 variáveis, Optuna e validação walk-forward: erro médio de cerca de 20% no teste de 2018, contra 24% a 29% dos modelos de referência.',
      'Aplicação em Streamlit com o mapa dos hospitais e das estações de monitoramento.',
    ],
    en: [
      'Python pipeline (automated collection, time series, feature engineering) and a Random Forest model with 38 variables, Optuna and walk-forward validation: about 20% mean error on the 2018 test set, versus 24% to 29% for baseline models.',
      'Streamlit app mapping hospitals and monitoring stations.',
    ],
  },
  // TODO: colocar o link do repositório do TCC
  repo: '',
}

export const education: { degree: Text; school: string; period: Text }[] = [
  {
    degree: { pt: 'Bacharelado em Ciência da Computação', en: 'B.Sc. in Computer Science' },
    school: 'CEFET/RJ (atual UFCI/RJ)',
    period: { pt: '2021 – jun/2026', en: '2021 – Jun 2026' },
  },
  {
    degree: { pt: 'Curso Master, Língua Inglesa', en: 'Master Course, English Language' },
    school: 'Cultura Inglesa',
    period: { pt: '2010 – 2019', en: '2010 – 2019' },
  },
]

export const learning: { now: Text; certifications: string[] } = {
  now: {
    pt: 'Em andamento: carreira Desenvolvimento Back-End .NET (Alura), com módulos de back-end com IA até arquitetura de software.',
    en: 'In progress: .NET Back-End Developer career (Alura), including AI-assisted back-end modules up to software architecture.',
  },
  certifications: [
    'C#: aplicando Orientação a Objetos',
    'C#: dominando Orientação a Objetos',
    'Pandas: conhecendo a biblioteca',
    'Pandas I/O: trabalhando com diferentes formatos de arquivos',
    'NumPy: análise numérica eficiente com Python',
  ],
}

export const skills: { area: Text; items: string | Text }[] = [
  { area: { pt: 'Back-end', en: 'Back end' }, items: 'C#, .NET, Entity Framework, DDD' },
  { area: { pt: 'Front-end', en: 'Front end' }, items: 'React, JavaScript, HTML/CSS, React Native' },
  { area: { pt: 'Dados', en: 'Data' }, items: 'SQL Server, Snowflake, Python (ETL, pandas, scikit-learn), Power BI' },
  { area: { pt: 'IA', en: 'AI' }, items: { pt: 'IA generativa, MCP, GitHub Copilot, Streamlit', en: 'Generative AI, MCP, GitHub Copilot, Streamlit' } },
  { area: { pt: 'Cloud e ferramentas', en: 'Cloud & tools' }, items: 'Azure, Git, Docker, Camunda BPM' },
]

export const languages: Text = {
  pt: 'Português nativo · Inglês fluente (profissional) · Espanhol básico',
  en: 'Portuguese (native) · English (full professional) · Spanish (limited working)',
}

// Rótulos da interface
export const ui = {
  about: { pt: 'Sobre', en: 'About' },
  experience: { pt: 'Experiência', en: 'Experience' },
  project: { pt: 'Projeto acadêmico', en: 'Academic project' },
  education: { pt: 'Formação', en: 'Education' },
  skills: { pt: 'Competências', en: 'Skills' },
  languages: { pt: 'Idiomas', en: 'Languages' },
  contact: { pt: 'Contato', en: 'Contact' },
  contactText: {
    pt: 'Quer conversar sobre tecnologia, sistemas de crédito ou um projeto? Me chama.',
    en: 'Want to talk about tech, credit systems or a project? Get in touch.',
  },
  repo: { pt: 'Repositório', en: 'Repository' },
  certifications: { pt: 'Certificados (Alura)', en: 'Certificates (Alura)' },
  switchTo: { pt: 'EN', en: 'PT' },
  switchLabel: { pt: 'Switch to English', en: 'Mudar para português' },
} satisfies Record<string, Text>
