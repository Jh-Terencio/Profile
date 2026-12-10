// Todo o conteúdo do site fica aqui, em PT e EN.
// Para atualizar o currículo, edite só este arquivo.

export type Lang = 'pt' | 'en'

type Text = Record<Lang, string>

export interface Experience {
  role: Text
  company: string
  period: Text
  bullets: Record<Lang, string[]>
  tags: string[]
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
    tags: ['C#', '.NET', 'Entity Framework', 'React', 'SQL Server', 'Azure', 'Python', 'Snowflake'],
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
    tags: ['C#', '.NET', 'Entity Framework', 'React', 'SQL Server', 'Python'],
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
    tags: ['Python', 'Power Automate', 'SharePoint', 'Power BI', 'Power Query'],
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
    tags: ['PHP', 'JavaScript', 'WordPress'],
    bullets: {
      pt: ['Desenvolvi o portal de ordens de serviço (PHP, JavaScript, APIs) e o site institucional em WordPress; apoiei a infraestrutura de TI.'],
      en: ['Built the service-order portal (PHP, JavaScript, APIs) and the WordPress company website; supported IT infrastructure.'],
    },
  },
  {
    role: { pt: 'Membro da equipe WolfByte', en: 'WolfByte Team Member' },
    company: 'IEEE CEFET-RJ',
    period: { pt: 'mai/2022 – dez/2024', en: 'May 2022 – Dec 2024' },
    tags: ['React', 'React Native', 'Docker', 'Figma'],
    bullets: {
      pt: ['Apps em React Native (Smart Garden, Buzz App) e site do ramo em React, com protótipos no Figma e back-end simulado em Docker.'],
      en: ['React Native apps (Smart Garden, Buzz App) and the branch website in React, with Figma prototypes and a Dockerized mock back end.'],
    },
  },
]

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

export const skills: { area: Text; items: string[] }[] = [
  { area: { pt: 'Back-end', en: 'Back end' }, items: ['C#', '.NET', 'Entity Framework', 'DDD'] },
  { area: { pt: 'Front-end', en: 'Front end' }, items: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'React Native'] },
  { area: { pt: 'Dados', en: 'Data' }, items: ['SQL Server', 'Snowflake', 'Python', 'pandas', 'scikit-learn', 'Power BI'] },
  { area: { pt: 'IA', en: 'AI' }, items: ['LLMs', 'MCP', 'GitHub Copilot', 'Streamlit'] },
  { area: { pt: 'Cloud e ferramentas', en: 'Cloud & tools' }, items: ['Azure', 'Git', 'Docker', 'Camunda BPM'] },
]

// Números de destaque no topo do site
export const highlights: { value: string; label: Text }[] = [
  { value: '3+', label: { pt: 'anos em instituições financeiras', en: 'years in financial institutions' } },
  { value: '1.500+', label: { pt: 'operações de crédito classificadas por mês', en: 'credit operations classified monthly' } },
  { value: '1 h → 10 min', label: { pt: 'por dia com o RPA do jurídico', en: 'a day with the legal RPA' } },
  { value: '10', label: { pt: 'automações governadas no Power BI', en: 'automations governed in Power BI' } },
]

// Projetos em destaque
export const projects: { title: Text; context: string; description: Text; tags: string[]; link?: string }[] = [
  {
    title: { pt: 'Calculadora de estágio', en: 'Credit stage calculator' },
    context: 'BOCOM BBM',
    description: {
      pt: 'Sistema regulatório do Banco Central que classifica mais de 1.500 operações de crédito por mês nos estágios de risco 1, 2 ou 3, base da provisão para perdas esperadas.',
      en: 'Central Bank regulatory system that classifies 1,500+ credit operations a month into risk stages 1, 2 or 3, the basis for expected-loss provisioning.',
    },
    tags: ['C#', '.NET', 'React', 'SQL Server', 'Python'],
  },
  {
    title: { pt: 'QualiAr (TCC, nota máxima)', en: 'QualiAr (thesis, top grade)' },
    context: 'CEFET/RJ',
    description: {
      pt: 'Previsão de internações respiratórias a partir de poluentes e clima: Random Forest com 38 variáveis, erro de cerca de 20% contra 24% a 29% dos modelos de referência, e app em Streamlit.',
      en: 'Forecasts respiratory hospitalizations from pollutants and weather: Random Forest with 38 features, ~20% error versus 24% to 29% for baselines, plus a Streamlit app.',
    },
    tags: ['Python', 'scikit-learn', 'Optuna', 'Streamlit'],
    link: 'https://github.com/AILAB-CEFET-RJ/qualiar',
  },
  {
    title: { pt: 'RPA do jurídico', en: 'Legal department RPA' },
    context: 'BNDES',
    description: {
      pt: 'Busca processos e registra andamentos no Projuris, com entrada via Power Automate e SharePoint. Reduziu 1 hora de trabalho manual por dia para 10 minutos.',
      en: 'Searches lawsuits and logs updates in Projuris, fed by Power Automate and SharePoint. Cut 1 hour of daily manual work to 10 minutes.',
    },
    tags: ['Python', 'Power Automate', 'SharePoint'],
  },
  {
    title: { pt: 'Painel de métricas dos RPAs', en: 'RPA metrics dashboard' },
    context: 'BNDES',
    description: {
      pt: 'Painel no Power BI que consome a API do BMC Remedy via Power Query e apoia a governança de 10 automações do banco.',
      en: 'Power BI dashboard consuming the BMC Remedy API via Power Query, supporting governance of the bank’s 10 automations.',
    },
    tags: ['Power BI', 'Power Query', 'REST API'],
  },
]

export const languages: Text = {
  pt: 'Português nativo · Inglês fluente (profissional) · Espanhol básico',
  en: 'Portuguese (native) · English (full professional) · Spanish (limited working)',
}

// Rótulos da interface
export const ui = {
  about: { pt: 'Sobre', en: 'About' },
  experience: { pt: 'Experiência', en: 'Experience' },
  projects: { pt: 'Projetos', en: 'Projects' },
  focusTitle: { pt: 'Foco atual', en: 'Current focus' },
  available: { pt: 'Aberto a conversas', en: 'Open to conversations' },
  menu: { pt: 'Abrir menu', en: 'Open menu' },
  themeLight: { pt: 'Usar tema claro', en: 'Use light theme' },
  themeDark: { pt: 'Usar tema escuro', en: 'Use dark theme' },
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  sendEmail: { pt: 'Enviar e-mail', en: 'Send email' },
  viewCode: { pt: 'Ver código', en: 'View code' },
  education: { pt: 'Formação', en: 'Education' },
  skills: { pt: 'Competências', en: 'Skills' },
  languages: { pt: 'Idiomas', en: 'Languages' },
  contact: { pt: 'Contato', en: 'Contact' },
  contactText: {
    pt: 'Quer conversar sobre tecnologia, sistemas de crédito ou um projeto? Me chama.',
    en: 'Want to talk about tech, credit systems or a project? Get in touch.',
  },
  certifications: { pt: 'Certificados (Alura)', en: 'Certificates (Alura)' },
  switchTo: { pt: 'EN', en: 'PT' },
  switchLabel: { pt: 'Switch to English', en: 'Mudar para português' },
} satisfies Record<string, Text>
