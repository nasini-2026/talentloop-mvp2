import { useState } from "react";

const C = {
  magenta:"#CE0058", violet:"#6B2D8B", mint:"#B2D8D8", mintLight:"#E8F5F5",
  dark:"#2A2D2F", gray:"#6B7280", grayLight:"#F4F6F8", white:"#FFFFFF",
  border:"#E5E7EB", gold:"#F59E0B", goldLight:"#FEF3C7",
  green:"#065F46", greenLight:"#D1FAE5",
};

// ── DATA ────────────────────────────────────────────────────────
const SPECIALISTS = {
  lucia:   { id:"lucia",   initials:"LF", avColor:"#CE0058", name:"Lucía Fernández",   role:"RRHH Sr. — Gestión del Cambio",             company:"Distribuidora Del Campo SRL", area:"RRHH",          mode:"Dedicación parcial", hoursAvail:8, score:81, rating:4.9, reviews:3,
    badges:["empresa","entrevista","skills","multiproyecto"],
    exp:"12 años en RRHH estratégico en pymes de hasta 200 empleados. Lideró 4 procesos de reestructura organizacional con retención del 85% del equipo clave. Especialista en transformación cultural, diseño de estructuras y liderazgo situacional.",
    skills:["Gestión del Cambio","Cultura Organizacional","Liderazgo","OKRs","Comunicación Interna","People Analytics"],
    project:"Reestructura interna — Krealo Tech (3 meses · ★★★★★)",
    modalities:["Dedicación parcial","Proyecto acotado","Mentoring"],
    review:"\"Transformó nuestra cultura en 3 meses. Llegó, entendió el equipo y ejecutó con una claridad que no esperábamos.\" — Krealo Tech",
    trajectory:[
      { company:"Distribuidora Del Campo SRL", role:"RRHH Sr.", years:"2019–presente", highlight:"Redujo rotación del área operativa de 38% a 14% en 18 meses." },
      { company:"Grupo Logístico Pampa", role:"RRHH Manager", years:"2015–2019", highlight:"Lideró expansión de 40 a 120 empleados manteniendo cultura organizacional." },
    ],
    recommendations:[
      { name:"Martín Krebs", role:"CEO", company:"Krealo Tech", text:"Lucía entendió nuestra cultura desde la primera semana. No solo ejecutó — nos enseñó a hacerlo solos después.", date:"Mayo 2026" },
      { name:"Paula Ríos", role:"Gerente de Operaciones", company:"Distribuidora Del Campo SRL", text:"Referente indiscutida del área. Su capacidad de escuchar antes de actuar es lo que la diferencia.", date:"Marzo 2026" },
    ]
  },
  martin:  { id:"martin",  initials:"MS", avColor:"#6B2D8B", name:"Martín Suárez",     role:"Data & AI Lead — Transformación data-driven", company:"FinSmart SA",                area:"Data & IA",     mode:"Proyecto acotado",   hoursAvail:6, score:87, rating:5.0, reviews:2,
    badges:["empresa","entrevista","skills","topperformer"],
    exp:"9 años transformando pymes hacia modelos basados en datos. Diagnóstico de madurez analítica, construcción de pipelines de datos y formación de equipos internos. Habla el lenguaje del negocio, no solo el técnico.",
    skills:["Análisis de datos","Machine Learning","Python","Power BI","Estrategia data-driven","SQL"],
    project:"Analítica operativa — Distribuidora Del Campo SRL (2 meses · ★★★★★)",
    modalities:["Proyecto acotado","Mentoring técnico"],
    review:"\"En 2 meses teníamos un dashboard operativo real. Claridad total desde el día uno.\" — Distribuidora Del Campo SRL",
    trajectory:[
      { company:"FinSmart SA", role:"Data & AI Lead", years:"2021–presente", highlight:"Construyó el área de datos desde cero. Hoy toma el 80% de decisiones de pricing basadas en modelos." },
      { company:"Agro Analytics", role:"Data Scientist Sr.", years:"2018–2021", highlight:"Implementó modelo predictivo de demanda que redujo stock inmovilizado 30%." },
    ],
    recommendations:[
      { name:"Roberto Méndez", role:"CFO Fractional", company:"Capital BA Inversiones", text:"Martín tiene el don de hacer simple lo complejo. El equipo de Distribuidora Del Campo lo adopto en días.", date:"Abril 2026" },
      { name:"Ana Peralta", role:"Legal Sr.", company:"FinSmart SA", text:"No solo entrega el análisis — explica qué hacer con él. Eso es lo que necesita una pyme.", date:"Febrero 2026" },
    ]
  },
  carolina:{ id:"carolina",initials:"CI", avColor:"#059669", name:"Carolina Ibáñez",   role:"Desarrollo Organizacional y Cultura",         company:"Krealo Tech",                area:"Desarrollo Org.",mode:"Mentoring",           hoursAvail:4, score:72, rating:4.8, reviews:2,
    badges:["empresa","entrevista","skills"],
    exp:"8 años acompañando startups y pymes en la profesionalización de sus áreas de personas. Especialista en estructuración de equipos para etapas de escala, diseño de onboarding y employer branding.",
    skills:["Diseño Organizacional","Cultura empresarial","Employer Branding","People Analytics","Onboarding","Gestión del Talento"],
    project:"Diseño área de personas — FinSmart SA (en curso · ★★★★★)",
    modalities:["Mentoring","Proyecto acotado"],
    review:"\"Nos ayudó a diseñar el área de personas antes de nuestra ronda seed. Sin ella no hubiéramos sabido por dónde arrancar.\" — FinSmart SA",
    trajectory:[
      { company:"Krealo Tech", role:"People & Culture Lead", years:"2022–presente", highlight:"Diseñó la estructura de personas para escalar de 15 a 35 empleados en 18 meses." },
      { company:"StartHub Argentina", role:"Talent Manager", years:"2019–2022", highlight:"Acompañó a 12 startups en sus primeros procesos de selección y cultura." },
    ],
    recommendations:[
      { name:"Lucas Ferreyra", role:"COO", company:"FinSmart SA", text:"Carolina nos dio claridad sobre quiénes somos como empresa antes de contratar a nadie más. Eso vale oro.", date:"Junio 2026" },
    ]
  },
  roberto: { id:"roberto", initials:"RM", avColor:"#0891B2", name:"Roberto Méndez",    role:"CFO Fractional — Dirección Financiera",       company:"Capital BA Inversiones",     area:"Finanzas",      mode:"Dedicación parcial",  hoursAvail:6, score:92, rating:5.0, reviews:4,
    badges:["empresa","entrevista","skills","topperformer","multiproyecto"],
    exp:"15 años en dirección financiera de pymes en etapas de escala. Acompañó más de 20 procesos de financiamiento, reestructura de deuda y preparación para rondas de inversión. Habla con inversores y con el equipo operativo con la misma claridad.",
    skills:["Dirección financiera","Planificación estratégica","Fundraising","Estructuras de capital","Reporting","Cashflow"],
    project:"Estructura financiera pre-ronda — Krealo Tech (3 meses · ★★★★★)",
    modalities:["Dedicación parcial","Proyecto acotado"],
    review:"\"Indispensable para estructurar nuestras finanzas antes de la ronda de inversión. Habla con inversores y con el equipo operativo con la misma claridad.\" — Krealo Tech",
    trajectory:[
      { company:"Capital BA Inversiones", role:"CFO", years:"2018–presente", highlight:"Lideró 8 procesos de financiamiento para clientes pyme. Total estructurado: USD 12M." },
      { company:"Banco del Sur", role:"Gerente de Banca Empresas", years:"2013–2018", highlight:"Gestionó cartera de 80 pymes con exposición total de USD 45M." },
    ],
    recommendations:[
      { name:"Martín Krebs", role:"CEO", company:"Krealo Tech", text:"Roberto nos preparó para la ronda en 3 meses. Sin él hubiéramos tardado el doble y con menos chances.", date:"Mayo 2026" },
      { name:"Valeria Sosa", role:"Comercial Sr.", company:"Capital BA Inversiones", text:"El mejor CFO fractional que conozco. Su capacidad de simplificar lo financiero para no financieros es única.", date:"Enero 2026" },
    ]
  },
  valeria: { id:"valeria", initials:"VS", avColor:"#D97706", name:"Valeria Sosa",       role:"Comercial — Mercado de Capitales",            company:"Capital BA Inversiones",     area:"Comercial",     mode:"Proyecto acotado",    hoursAvail:5, score:83, rating:4.9, reviews:3,
    badges:["empresa","entrevista","skills","multiproyecto"],
    exp:"11 años en desarrollo comercial en el mercado de capitales argentino. Especialista en abrir canales de financiamiento para pymes que nunca accedieron al mercado de capitales formal.",
    skills:["Mercado de capitales","Desarrollo comercial","Negociación","Acceso a financiamiento","Estrategia B2B","Fideicomisos"],
    project:"Acceso a financiamiento — Distribuidora Del Campo SRL (2 meses · ★★★★★)",
    modalities:["Proyecto acotado","Consultoría estratégica"],
    review:"\"Nos abrió puertas que no sabíamos que existían. En 2 meses teníamos opciones de financiamiento que nunca habíamos considerado.\" — Distribuidora Del Campo SRL",
    trajectory:[
      { company:"Capital BA Inversiones", role:"Directora Comercial", years:"2020–presente", highlight:"Incorporó 15 pymes al mercado de capitales. Financiamiento total gestionado: USD 8M." },
      { company:"SBS Group", role:"Analista Sr. de Mercados", years:"2016–2020", highlight:"Desarrolló productos de inversión para segmento pyme con AUM de USD 30M." },
    ],
    recommendations:[
      { name:"Diego Herrera", role:"Analista Financiero Sr.", company:"Capital BA Inversiones", text:"Valeria tiene la habilidad de explicar el mercado de capitales en términos que cualquier CEO de pyme entiende.", date:"Marzo 2026" },
    ]
  },
  diego:   { id:"diego",   initials:"DH", avColor:"#7C3AED", name:"Diego Herrera",      role:"Analista Financiero Sr.",                     company:"Capital BA Inversiones",     area:"Finanzas",      mode:"Dedicación parcial",  hoursAvail:8, score:78, rating:4.8, reviews:3,
    badges:["empresa","entrevista","skills"],
    exp:"10 años en análisis financiero para pymes. Especialista en proyecciones de mediano plazo, análisis de rentabilidad por unidad de negocio y estructuración de reportes para directorio.",
    skills:["Análisis financiero","Cashflow","Proyecciones","Rentabilidad","Modelos financieros","Excel avanzado"],
    project:"Modelo financiero anual — FinSmart SA (en curso · ★★★★★)",
    modalities:["Dedicación parcial","Proyecto acotado"],
    review:"\"Por primera vez entendimos realmente nuestro cashflow. Un antes y un después en la forma de tomar decisiones financieras.\" — FinSmart SA",
    trajectory:[
      { company:"Capital BA Inversiones", role:"Analista Financiero Sr.", years:"2020–presente", highlight:"Construyó modelos financieros para 18 pymes. Precisión promedio en proyecciones: 92%." },
      { company:"Ernst & Young Argentina", role:"Consultor Financiero", years:"2016–2020", highlight:"Auditoría y due diligence en operaciones de M&A para empresas medianas." },
    ],
    recommendations:[
      { name:"Roberto Méndez", role:"CFO Fractional", company:"Capital BA Inversiones", text:"Diego es el analista que toda pyme necesita pero no puede pagar full time. TalentLoop resuelve exactamente eso.", date:"Abril 2026" },
    ]
  },
  sofia:   { id:"sofia",   initials:"SG", avColor:"#DB2777", name:"Sofía González",     role:"Marketing B2B — Estrategia y Contenidos",     company:"Krealo Tech",                area:"Marketing",     mode:"Dedicación parcial",  hoursAvail:6, score:68, rating:4.7, reviews:2,
    badges:["empresa","skills"],
    exp:"9 años en marketing B2B para pymes tech y de servicios. Especialista en generación de demanda, posicionamiento de marca en mercados de nicho y automatización de marketing.",
    skills:["Marketing B2B","Estrategia de contenidos","LinkedIn Ads","Inbound Marketing","HubSpot","CRM"],
    project:"Estrategia de contenidos — Capital BA Inversiones (2 meses · ★★★★★)",
    modalities:["Dedicación parcial","Mentoring","Proyecto acotado"],
    review:"\"Estructuró nuestra estrategia de contenidos en semanas. Los resultados se vieron desde el primer mes.\" — Capital BA Inversiones",
    trajectory:[
      { company:"Krealo Tech", role:"Marketing Lead", years:"2021–presente", highlight:"Generó 40% del pipeline comercial a través de inbound marketing en 12 meses." },
      { company:"Agencia Singular", role:"Account Manager B2B", years:"2018–2021", highlight:"Manejó cuentas de 8 clientes pyme con presupuesto total de USD 500K anuales." },
    ],
    recommendations:[
      { name:"Martín Krebs", role:"CEO", company:"Krealo Tech", text:"Sofía entiende el marketing B2B de verdad. No vende likes — vende pipeline.", date:"Febrero 2026" },
    ]
  },
  julian:  { id:"julian",  initials:"JR", avColor:"#0E7B7B", name:"Julián Rodríguez",   role:"Operaciones & Supply Chain",                  company:"Krealo Tech",                area:"Operaciones",   mode:"Proyecto acotado",    hoursAvail:5, score:71, rating:4.8, reviews:2,
    badges:["empresa","entrevista","skills"],
    exp:"12 años en optimización de operaciones y cadena de suministro. Especialista en procesos de agroindustria, distribución y manufactura con demanda estacional.",
    skills:["Supply chain","Logística","Procesos operativos","KPIs operativos","Gestión de proveedores","Lean Manufacturing"],
    project:"Logística estacional — Distribuidora Del Campo SRL (3 meses · ★★★★★)",
    modalities:["Proyecto acotado","Consultoría operativa"],
    review:"\"Optimizó nuestra logística estacional en tiempo récord. Impacto inmediato en costos y en la operación.\" — Distribuidora Del Campo SRL",
    trajectory:[
      { company:"Krealo Tech", role:"Operations Manager", years:"2020–presente", highlight:"Redujo costos logísticos 22% implementando modelo de distribución hub-and-spoke." },
      { company:"Frío Express SA", role:"Jefe de Logística", years:"2015–2020", highlight:"Gestionó flota de 80 unidades y red de distribución de 3 provincias." },
    ],
    recommendations:[
      { name:"Lucía Fernández", role:"RRHH Sr.", company:"Distribuidora Del Campo SRL", text:"Julián llegó a la cosecha y la operación mejoró desde la primera semana. Eso es expertise real.", date:"Marzo 2026" },
    ]
  },
  ana:     { id:"ana",     initials:"AP", avColor:"#6B2D8B", name:"Ana Peralta",         role:"Legal & Compliance Sr.",                      company:"FinSmart SA",                area:"Legal",         mode:"Dedicación parcial",  hoursAvail:4, score:75, rating:4.9, reviews:2,
    badges:["empresa","entrevista","skills","topperformer"],
    exp:"10 años en asesoría legal para pymes y startups. Especialista en contratos B2B, compliance regulatorio y marcos legales para modelos de negocio innovadores en Argentina.",
    skills:["Derecho comercial","Compliance","Contratos B2B","Regulación financiera","Societario","Propiedad intelectual"],
    project:"Marco contractual inter-empresa — Krealo Tech (en curso · ★★★★★)",
    modalities:["Dedicación parcial","Consultoría puntual"],
    review:"\"Por fin tenemos claridad legal sin pagar un estudio de cabecera. Exactamente lo que necesitábamos para crecer con confianza.\" — Krealo Tech",
    trajectory:[
      { company:"FinSmart SA", role:"Legal & Compliance Sr.", years:"2019–presente", highlight:"Estructuró el marco legal de 3 productos financieros nuevos bajo regulación CNV." },
      { company:"Estudio Peralta & Asociados", role:"Asociada", years:"2015–2019", highlight:"Asesoró a 25 pymes en contratos comerciales y societario." },
    ],
    recommendations:[
      { name:"Martín Suárez", role:"Data & AI Lead", company:"FinSmart SA", text:"Ana hace que los contratos legales sean comprensibles para no abogados. En una pyme eso vale muchísimo.", date:"Mayo 2026" },
    ]
  },
};

const COMPANIES = {
  AGRISUR2026:   { code:"AGRISUR2026",   initial:"D", name:"Distribuidora Del Campo SRL", meta:"85 empleados · Agroindustria · Rosario",        color:"#CE0058", balance:1240, posted:["lucia","valeria"],                    canRequest:["martin","carolina","roberto","diego","sofia","julian","ana"], history:[{ icon:"📊", title:"Cedió a Lucía → Krealo Tech",          meta:"3 meses · RRHH Sr.",      coins:+1944, rating:5 },{ icon:"💼", title:"Recibió a Martín Suárez", meta:"2 meses · Data & IA",      coins:-2088, rating:5 }] },
  FINSMART2026:  { code:"FINSMART2026",  initial:"F", name:"FinSmart SA",                  meta:"70 empleados · Servicios financieros · Bs. As.", color:"#6B2D8B", balance:3360, posted:["martin","roberto","valeria","diego","ana"], canRequest:["lucia","carolina","sofia","julian"],                          history:[{ icon:"🌱", title:"Cedió a Martín → Distribuidora",     meta:"2 meses · Data & IA",     coins:+2088, rating:5 },{ icon:"🔄", title:"Recibió a Carolina",   meta:"En curso · Dev. Org.",     coins:-1152, rating:5 }] },
  KREALO2026:    { code:"KREALO2026",    initial:"K", name:"Krealo Tech",                  meta:"35 empleados · Tecnología · Rosario",            color:"#059669", balance:880,  posted:["carolina","sofia","julian"],              canRequest:["lucia","martin","roberto","valeria","diego","ana"],           history:[{ icon:"🔄", title:"Cedió a Carolina → FinSmart",        meta:"En curso · Dev. Org.",     coins:+1152, rating:5 },{ icon:"💡", title:"Recibió a Roberto",    meta:"3 meses · CFO Fractional", coins:-3312, rating:5 }] },
  CAPITALBA2026: { code:"CAPITALBA2026", initial:"C", name:"Capital BA Inversiones",       meta:"55 empleados · Mercado de capitales · Bs. As.", color:"#0891B2", balance:2100, posted:["roberto","valeria","diego"],              canRequest:["lucia","martin","carolina","sofia","julian","ana"],           history:[{ icon:"💼", title:"Cedió a Roberto → Krealo Tech",      meta:"3 meses · CFO Fractional", coins:+3312, rating:5 },{ icon:"📈", title:"Recibió a Sofía",      meta:"2 meses · Marketing B2B",  coins:-1632, rating:5 }] },
  OWNER2026:     { code:"OWNER2026", isOwner:true, initial:"TL", name:"TalentLoop Admin", meta:"Panel de administración", color:"#CE0058", balance:0, posted:[], canRequest:[], history:[] },
};

const AREAS = ["Todos","RRHH","Data & IA","Desarrollo Org.","Finanzas","Comercial","Marketing","Operaciones","Legal"];
const PLANS = [
  { name:"Starter", icon:"🥉", price:99,  color:"#6B7280", features:["Cargás hasta 3 especialistas de tu empresa en la red","Accedés a hasta 2 especialistas externos en simultáneo","Verificación de empresa cedente","Contrato estándar incluido","500 TalentCoins de bienvenida","Soporte por email"] },
  { name:"Growth",  icon:"🥈", price:249, color:"#D97706", features:["Cargás hasta 8 especialistas de tu empresa en la red","Accedés a hasta 5 especialistas externos en simultáneo","Verificación doble capa (empresa + TalentLoop)","Insignias de verificación visibles","Contrato estándar incluido","1.500 TalentCoins de bienvenida","Soporte prioritario"], highlight:true },
  { name:"Scale",   icon:"🥇", price:499, color:"#CE0058", features:["Especialistas ilimitados en la red","Solicitudes externas ilimitadas en simultáneo","Triple verificación + Skills comprobados","Panel de analytics del intercambio","Contratos automáticos generados por la plataforma","4.000 TalentCoins de bienvenida","Account manager dedicado"] },
];

const BADGE_INFO = {
  empresa:       { icon:"🏢", label:"Empresa verificada",        desc:"La empresa cedente está activa y verificada en la red TalentLoop." },
  entrevista:    { icon:"🎯", label:"Entrevistado por TalentLoop",desc:"TalentLoop realizó una entrevista técnica y validó experiencia y trayectoria." },
  skills:        { icon:"✅", label:"Skills comprobados",         desc:"Los skills fueron verificados con ejercicios o casos prácticos por la plataforma." },
  topperformer:  { icon:"⭐", label:"Top Performer",             desc:"Score ≥ 85 y al menos 3 proyectos completados con calificación perfecta." },
  multiproyecto: { icon:"🔁", label:"Multi-proyecto",            desc:"Completó 3 o más intercambios exitosos en la red TalentLoop." },
};

const scoreColor = s => s>=85?"#065F46":s>=70?"#6B2D8B":s>=55?"#D97706":"#6B7280";
const scoreBg    = s => s>=85?"#D1FAE5":s>=70?"#F3E8FF":s>=55?"#FEF3C7":"#F4F6F8";

// ── STYLES ──────────────────────────────────────────────────────
const S = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Montserrat',sans-serif;color:#2A2D2F;background:#fff;}

.nav{position:fixed;top:0;left:0;right:0;z-index:100;background:#fff;border-bottom:1px solid #E5E7EB;padding:0 20px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:8px;}
.nav-logo{font-size:20px;font-weight:800;color:#CE0058;cursor:pointer;white-space:nowrap;}
.nav-logo span{color:#6B2D8B;}
.nav-links{display:flex;gap:2px;align-items:center;flex-wrap:wrap;}
.nl{background:none;border:none;font-family:'Montserrat',sans-serif;font-size:12px;font-weight:600;color:#2A2D2F;cursor:pointer;padding:7px 10px;border-radius:8px;transition:background .2s;white-space:nowrap;}
.nl:hover{background:#F4F6F8;}
.nl.active{color:#CE0058;}
.nav-cta{background:#CE0058;color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:12px;font-weight:700;padding:9px 14px;border-radius:8px;cursor:pointer;white-space:nowrap;}
.nav-badge{background:#E8F5F5;color:#0E7B7B;font-size:11px;font-weight:700;padding:4px 9px;border-radius:100px;}
.nav-tc{background:#FEF3C7;color:#92400E;font-size:11px;font-weight:700;padding:4px 9px;border-radius:100px;cursor:pointer;}

.page{padding-top:64px;min-height:100vh;}
.sec-eye{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#CE0058;margin-bottom:10px;}
.sec-h2{font-size:clamp(20px,3vw,32px);font-weight:800;color:#2A2D2F;line-height:1.25;}
.sec-h2.center{text-align:center;}
.inner{max-width:1040px;margin:0 auto;padding:0 24px;}

/* LOGIN */
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#6B2D8B,#CE0058);padding:24px;}
.login-box{background:#fff;border-radius:24px;padding:40px 36px;max-width:400px;width:100%;box-shadow:0 24px 64px rgba(0,0,0,.15);}
.login-logo{font-size:24px;font-weight:800;color:#CE0058;text-align:center;margin-bottom:3px;}
.login-logo span{color:#6B2D8B;}
.login-tag{text-align:center;font-size:11px;color:#6B7280;margin-bottom:24px;}
.form-lbl{display:block;font-size:11px;font-weight:700;margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px;}
.form-inp{width:100%;padding:12px 14px;border:1.5px solid #E5E7EB;border-radius:10px;font-family:'Montserrat',sans-serif;font-size:14px;outline:none;transition:border-color .2s;letter-spacing:1px;}
.form-inp:focus{border-color:#CE0058;}
.btn-login{width:100%;margin-top:14px;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;padding:13px;border-radius:10px;cursor:pointer;}
.hint-box{margin-top:16px;background:#F4F6F8;border-radius:10px;padding:12px;}
.hint-box p{font-size:10px;font-weight:700;color:#6B7280;margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px;}
.code-tag{display:inline-block;background:#fff;border:1px solid #E5E7EB;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:700;color:#CE0058;margin:2px;cursor:pointer;}
.login-err{color:#CE0058;font-size:11px;font-weight:600;margin-top:7px;text-align:center;}

/* HERO */
.hero{background:linear-gradient(135deg,#6B2D8B 0%,#CE0058 100%);padding:80px 32px 72px;text-align:center;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;top:-80px;right:-80px;width:320px;height:320px;border-radius:50%;background:rgba(255,255,255,.05);pointer-events:none;}
.hero-eye{display:inline-block;background:rgba(255,255,255,.15);color:#fff;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:6px 16px;border-radius:100px;margin-bottom:22px;}
.hero h1{font-size:clamp(22px,4vw,44px);font-weight:800;color:#fff;max-width:740px;margin:0 auto 22px;line-height:1.2;}
.hero h1 em{font-style:normal;color:#B2D8D8;}
.hero-sub{font-size:15px;color:rgba(255,255,255,.88);max-width:580px;margin:0 auto 36px;line-height:1.7;}
.hero-sub strong{color:#fff;font-weight:700;}
.hero-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
.btn-w{background:#fff;color:#CE0058;border:none;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;padding:12px 22px;border-radius:9px;cursor:pointer;transition:transform .15s,box-shadow .15s;}
.btn-w:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.15);}
.btn-o{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.45);font-family:'Montserrat',sans-serif;font-size:13px;font-weight:600;padding:12px 22px;border-radius:9px;cursor:pointer;transition:border-color .2s;}
.btn-o:hover{border-color:#fff;}

/* TRUST STRIP */
.trust-strip{background:#F4F6F8;padding:20px 32px;border-bottom:1px solid #E5E7EB;}
.trust-inner{max-width:900px;margin:0 auto;display:flex;gap:32px;align-items:center;justify-content:center;flex-wrap:wrap;}
.trust-item{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#2A2D2F;}
.trust-icon{font-size:16px;}

/* STATS */
.stats-section{background:#fff;padding:48px 32px;}
.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:20px;max-width:800px;margin:0 auto;text-align:center;}
.stat-num{font-size:30px;font-weight:800;color:#CE0058;}
.stat-lbl{font-size:11px;color:#6B7280;font-weight:500;margin-top:3px;}

/* HOW IT WORKS */
.how{padding:64px 32px;background:#F4F6F8;}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;max-width:920px;margin:0 auto;}
.step{background:#fff;border-radius:14px;padding:22px;text-align:center;border:1.5px solid #E5E7EB;}
.step-num{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;}
.step h3{font-size:13px;font-weight:700;margin-bottom:6px;}
.step p{font-size:11px;color:#6B7280;line-height:1.6;}

/* LOCKED TEASER */
.teaser-section{padding:56px 32px;background:#fff;}
.teaser-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin-bottom:24px;}
.teaser-card{border:1.5px solid #E5E7EB;border-radius:14px;padding:18px;background:#fff;filter:blur(3px);pointer-events:none;user-select:none;}
.teaser-lock{text-align:center;background:#fff;border:1.5px solid #E5E7EB;border-radius:16px;padding:28px 32px;max-width:420px;margin:0 auto;}

/* BETWEEN COMPANIES */
.between-section{padding:64px 32px;background:#F4F6F8;}
.between-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;max-width:920px;margin:24px auto 0;}
.between-card{background:#fff;border-radius:14px;padding:20px;border:1.5px solid #E5E7EB;text-align:center;}
.between-icon{font-size:28px;margin-bottom:10px;}
.between-card h3{font-size:13px;font-weight:700;margin-bottom:6px;}
.between-card p{font-size:11px;color:#6B7280;line-height:1.5;}

/* HOW EXCHANGE */
.exchange-page{padding:56px 24px;max-width:960px;margin:0 auto;}
.exchange-flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:28px 0 48px;}
.flow-step{background:#fff;border:1.5px solid #E5E7EB;border-radius:14px;padding:20px;position:relative;}
.flow-num{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-bottom:10px;}
.flow-step h3{font-size:13px;font-weight:700;margin-bottom:6px;}
.flow-step p{font-size:11px;color:#6B7280;line-height:1.5;}
.example-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:20px 0 48px;}
.ex-card{border-radius:14px;padding:20px;border:1.5px solid #E5E7EB;}
.ex-card-title{font-size:12px;font-weight:800;margin-bottom:12px;display:flex;align-items:center;gap:8px;}
.ex-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F4F6F8;font-size:11px;}
.ex-row:last-child{border-bottom:none;}
.ex-label{color:#6B7280;}
.ex-val{font-weight:700;}
.ex-green{color:#065F46;}
.ex-red{color:#CE0058;}
.ex-total-row{background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;border-radius:8px;padding:10px 12px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;}
.score-ref{background:#F4F6F8;border-radius:14px;padding:24px;margin-top:8px;}
.score-table{width:100%;border-collapse:collapse;}
.score-table th{font-size:11px;font-weight:700;color:#6B7280;text-align:left;padding:8px 10px;border-bottom:1px solid #E5E7EB;text-transform:uppercase;letter-spacing:.5px;}
.score-table td{font-size:12px;padding:8px 10px;border-bottom:1px solid #F4F6F8;}

/* LEGAL PAGE */
.legal-page{padding:56px 24px;max-width:900px;margin:0 auto;}
.legal-hero{background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:20px;padding:40px;text-align:center;margin-bottom:40px;color:#fff;}
.legal-hero h1{font-size:clamp(20px,3vw,32px);font-weight:800;margin-bottom:12px;}
.legal-hero p{font-size:14px;opacity:.85;line-height:1.7;max-width:520px;margin:0 auto;}
.legal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:40px;}
.legal-card{border:1.5px solid #E5E7EB;border-radius:14px;padding:22px;}
.legal-card-icon{font-size:24px;margin-bottom:10px;}
.legal-card h3{font-size:14px;font-weight:700;margin-bottom:8px;}
.legal-card p{font-size:12px;color:#6B7280;line-height:1.6;}
.legal-seal{background:#D1FAE5;border:1.5px solid #A7F3D0;border-radius:14px;padding:20px 24px;display:flex;align-items:center;gap:16px;margin-bottom:40px;}
.seal-icon{font-size:36px;flex-shrink:0;}
.seal-text h3{font-size:14px;font-weight:700;color:#065F46;margin-bottom:4px;}
.seal-text p{font-size:12px;color:#065F46;opacity:.85;line-height:1.5;}

/* PLANS PAGE */
.plans-page{padding:56px 24px;max-width:1000px;margin:0 auto;}
.plans-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin:28px 0 48px;}
.plan-card{border:1.5px solid #E5E7EB;border-radius:18px;padding:28px;position:relative;}
.plan-card.highlight{border-color:#CE0058;box-shadow:0 4px 24px rgba(206,0,88,.12);}
.plan-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#CE0058;color:#fff;font-size:10px;font-weight:700;padding:4px 14px;border-radius:100px;white-space:nowrap;}
.plan-icon{font-size:28px;margin-bottom:10px;}
.plan-name{font-size:18px;font-weight:800;margin-bottom:4px;}
.plan-price{font-size:32px;font-weight:800;color:#CE0058;margin-bottom:4px;}
.plan-price span{font-size:14px;font-weight:500;color:#6B7280;}
.plan-tc{font-size:12px;color:#D97706;font-weight:700;margin-bottom:16px;}
.plan-features{list-style:none;margin-bottom:20px;}
.plan-features li{font-size:12px;padding:5px 0;border-bottom:1px solid #F4F6F8;display:flex;gap:7px;align-items:flex-start;}
.plan-features li:last-child{border-bottom:none;}
.pf-check{color:#10B981;flex-shrink:0;font-size:13px;}
.btn-plan{width:100%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;padding:12px;border-radius:10px;cursor:pointer;}

/* VS TABLE */
.vs-section{background:#F4F6F8;border-radius:18px;padding:28px;margin-bottom:48px;}
.vs-section h3{font-size:16px;font-weight:800;margin-bottom:20px;text-align:center;}
.vs-table{width:100%;border-collapse:collapse;}
.vs-table th{padding:10px 14px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;}
.vs-table th:first-child{text-align:left;}
.vs-table th:nth-child(2){background:#FEE2E2;color:#991B1B;border-radius:8px 8px 0 0;}
.vs-table th:nth-child(3){background:#D1FAE5;color:#065F46;border-radius:8px 8px 0 0;}
.vs-table td{padding:10px 14px;font-size:12px;border-bottom:1px solid #E5E7EB;text-align:center;}
.vs-table td:first-child{text-align:left;font-weight:600;}
.vs-red{color:#991B1B;font-weight:700;}
.vs-green{color:#065F46;font-weight:700;}

/* NETWORK */
.network-page{padding:48px 24px;}
.network-inner{max-width:1060px;margin:0 auto;}
.filters{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:24px;}
.fb{background:#F4F6F8;border:1.5px solid #E5E7EB;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:600;color:#2A2D2F;padding:6px 12px;border-radius:100px;cursor:pointer;transition:all .15s;}
.fb.active{background:#CE0058;border-color:#CE0058;color:#fff;}
.fb:hover:not(.active){border-color:#CE0058;color:#CE0058;}
.specs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;}
.spec-card{border:1.5px solid #E5E7EB;border-radius:16px;padding:18px;background:#fff;transition:box-shadow .2s,transform .2s;cursor:pointer;}
.spec-card:hover{box-shadow:0 6px 24px rgba(0,0,0,.08);transform:translateY(-2px);}
.card-top{display:flex;gap:10px;align-items:flex-start;margin-bottom:11px;}
.avatar{width:44px;height:44px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:#fff;}
.card-name{font-size:13px;font-weight:700;margin-bottom:2px;}
.card-role{font-size:11px;color:#CE0058;font-weight:600;}
.card-co{font-size:10px;color:#6B7280;margin-top:1px;}
.score-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;}
.score-badge{font-size:11px;font-weight:800;padding:3px 9px;border-radius:7px;}
.tc-label{font-size:10px;color:#6B7280;font-weight:700;}
.tc-label strong{color:#CE0058;font-size:12px;}
.badges{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:9px;}
.bdg{font-size:9px;font-weight:700;padding:2px 7px;border-radius:100px;}
.b-area{background:#E8F5F5;color:#0E7B7B;}
.b-mode{background:#F3E8FF;color:#6B2D8B;}
.verify-bar{background:#F4F6F8;border-radius:7px;padding:6px 10px;display:flex;gap:10px;flex-wrap:wrap;margin-bottom:9px;}
.vi{display:flex;align-items:center;gap:3px;font-size:10px;font-weight:600;color:#065F46;}
.vck{color:#10B981;font-size:11px;}
.stars{color:#F59E0B;font-size:11px;margin-bottom:2px;}
.rev-text{font-size:10px;color:#6B7280;font-style:italic;line-height:1.5;}
.btn-view{width:100%;margin-top:11px;background:#CE0058;color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;padding:9px;border-radius:8px;cursor:pointer;}
.balance-alert{background:#FEF3C7;border:1.5px solid #F59E0B;border-radius:9px;padding:8px 12px;margin-bottom:18px;font-size:11px;font-weight:600;color:#92400E;}

/* DASHBOARD */
.dash-page{padding:32px 20px;max-width:920px;margin:0 auto;}
.dash-hdr{display:flex;align-items:center;gap:12px;margin-bottom:20px;padding:18px 22px;background:linear-gradient(135deg,#6B2D8B,#CE0058);border-radius:14px;}
.dash-logo{width:44px;height:44px;border-radius:9px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;font-weight:800;flex-shrink:0;}
.dash-name{font-size:17px;font-weight:800;color:#fff;}
.dash-meta{font-size:11px;color:rgba(255,255,255,.75);margin-top:1px;}
.balance-card{background:linear-gradient(135deg,#F59E0B,#D97706);border-radius:13px;padding:18px 22px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;}
.bal-lbl{font-size:11px;font-weight:700;color:rgba(255,255,255,.85);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px;}
.bal-amt{font-size:28px;font-weight:800;color:#fff;}
.bal-usd{font-size:12px;color:rgba(255,255,255,.8);margin-top:1px;}
.dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px;}
@media(max-width:560px){.dash-grid{grid-template-columns:1fr;}}
.dash-card{border:1.5px solid #E5E7EB;border-radius:13px;padding:16px;background:#fff;}
.dc-title{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#CE0058;margin-bottom:10px;}
.posted-item{display:flex;align-items:center;justify-content:space-between;padding:9px;background:#F4F6F8;border-radius:8px;margin-bottom:6px;}
.pi-name{font-size:11px;font-weight:700;}
.pi-role{font-size:10px;color:#6B7280;margin-top:1px;}
.pi-tc{font-size:10px;font-weight:700;color:#CE0058;}
.st-bdg{font-size:9px;font-weight:700;padding:2px 7px;border-radius:100px;}
.s-active{background:#D1FAE5;color:#065F46;}
.s-project{background:#FEF3C7;color:#92400E;}
.hist-item{display:flex;gap:9px;padding:9px 0;border-bottom:1px solid #E5E7EB;}
.hist-item:last-child{border-bottom:none;}
.hist-icon{width:30px;height:30px;border-radius:7px;background:#E8F5F5;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;}
.hi-title{font-size:11px;font-weight:600;margin-bottom:1px;}
.hi-meta{font-size:10px;color:#6B7280;}
.hi-coins{font-size:10px;font-weight:700;margin-top:1px;}
.hc-green{color:#065F46;}
.hc-red{color:#CE0058;}
.btn-explore{background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;padding:12px;border-radius:10px;cursor:pointer;width:100%;}

/* OWNER PANEL */
.owner-page{padding:32px 20px;max-width:1060px;margin:0 auto;}
.owner-hdr{background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:14px;padding:20px 24px;margin-bottom:24px;display:flex;align-items:center;gap:14px;}
.owner-logo{width:44px;height:44px;border-radius:9px;background:linear-gradient(135deg,#CE0058,#6B2D8B);display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;font-weight:800;}
.owner-title{font-size:18px;font-weight:800;color:#fff;}
.owner-sub{font-size:11px;color:rgba(255,255,255,.6);margin-top:1px;}
.metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:24px;}
.metric-card{background:#fff;border:1.5px solid #E5E7EB;border-radius:12px;padding:16px;text-align:center;}
.metric-num{font-size:28px;font-weight:800;color:#CE0058;}
.metric-lbl{font-size:10px;color:#6B7280;font-weight:600;margin-top:3px;}
.owner-section{margin-bottom:24px;}
.owner-section h3{font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#CE0058;margin-bottom:12px;}
.owner-table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;border:1.5px solid #E5E7EB;}
.owner-table th{background:#2A2D2F;color:#fff;padding:10px 14px;font-size:10px;font-weight:700;text-align:left;letter-spacing:.5px;text-transform:uppercase;}
.owner-table td{padding:10px 14px;font-size:11px;border-bottom:1px solid #F4F6F8;}
.owner-table tr:last-child td{border-bottom:none;}
.pending-badge{background:#FEF3C7;color:#92400E;font-size:9px;font-weight:700;padding:2px 8px;border-radius:100px;}
.verified-badge{background:#D1FAE5;color:#065F46;font-size:9px;font-weight:700;padding:2px 8px;border-radius:100px;}

/* MODAL */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal{background:#fff;border-radius:20px;max-width:520px;width:100%;max-height:92vh;overflow-y:auto;padding:26px;}
.modal-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;}
.modal-close{background:none;border:none;font-size:18px;cursor:pointer;color:#6B7280;padding:3px;line-height:1;}
.modal h2{font-size:18px;font-weight:800;}
.modal-role{font-size:11px;color:#CE0058;font-weight:600;margin-top:2px;}
.modal-co{font-size:10px;color:#6B7280;margin-top:1px;}
.msec{margin-bottom:14px;}
.msec h4{font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#CE0058;margin-bottom:6px;}
.msec p{font-size:12px;color:#2A2D2F;line-height:1.6;}
.skill-tags{display:flex;gap:4px;flex-wrap:wrap;}
.skill-tag{background:#E8F5F5;color:#0E7B7B;font-size:10px;font-weight:600;padding:3px 8px;border-radius:100px;}
.avail-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}
.avail-item{background:#F4F6F8;border-radius:8px;padding:9px;}
.av-lbl{font-size:9px;color:#6B7280;font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px;}
.av-val{font-size:12px;font-weight:700;}
.badge-row{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:4px;}
.badge-pill{display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700;padding:4px 9px;border-radius:100px;background:#F4F6F8;cursor:help;}
.traj-item{padding:10px 0;border-bottom:1px solid #F4F6F8;}
.traj-item:last-child{border-bottom:none;}
.traj-co{font-size:12px;font-weight:700;}
.traj-role{font-size:11px;color:#CE0058;font-weight:600;}
.traj-years{font-size:10px;color:#6B7280;margin-top:1px;}
.traj-hi{font-size:11px;color:#2A2D2F;margin-top:4px;font-style:italic;}
.reco-item{background:#F4F6F8;border-radius:10px;padding:12px;margin-bottom:8px;}
.reco-text{font-size:11px;color:#2A2D2F;font-style:italic;line-height:1.5;margin-bottom:8px;}
.reco-author{display:flex;align-items:center;gap:6px;}
.reco-avatar{width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.reco-name{font-size:10px;font-weight:700;}
.reco-role{font-size:10px;color:#6B7280;}
.reco-date{font-size:9px;color:#6B7280;margin-left:auto;}

/* COST CALC */
.cost-box{background:#FEF3C7;border:1.5px solid #F59E0B;border-radius:11px;padding:14px;margin-bottom:13px;}
.cost-title{font-size:10px;font-weight:700;color:#92400E;text-transform:uppercase;letter-spacing:.5px;margin-bottom:9px;}
.cost-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;font-size:11px;}
.cost-lbl{color:#6B7280;}
.cost-val{font-weight:700;}
.cost-div{border:none;border-top:1px solid #F59E0B;margin:7px 0;}
.cost-total{display:flex;justify-content:space-between;}
.ct-lbl{font-size:12px;font-weight:700;color:#92400E;}
.ct-val{font-size:15px;font-weight:800;color:#CE0058;}
.bal-ok{background:#D1FAE5;border:1.5px solid #A7F3D0;border-radius:9px;padding:9px 12px;font-size:11px;color:#065F46;font-weight:600;margin-bottom:12px;}
.bal-warn{background:#FEE2E2;border:1.5px solid #FECACA;border-radius:9px;padding:9px 12px;font-size:11px;color:#991B1B;font-weight:600;margin-bottom:12px;}
.req-textarea{width:100%;padding:10px;border:1.5px solid #E5E7EB;border-radius:8px;font-family:'Montserrat',sans-serif;font-size:11px;resize:vertical;min-height:65px;outline:none;margin-bottom:9px;}
.req-textarea:focus{border-color:#CE0058;}
.req-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:11px;}
.req-sel{width:100%;padding:9px 10px;border:1.5px solid #E5E7EB;border-radius:8px;font-family:'Montserrat',sans-serif;font-size:11px;background:#fff;outline:none;}
.btn-req{width:100%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;border:none;font-family:'Montserrat',sans-serif;font-size:12px;font-weight:700;padding:12px;border-radius:9px;cursor:pointer;}

/* CONFIRM */
.confirm-box{background:linear-gradient(135deg,#6B2D8B,#CE0058);border-radius:13px;padding:22px;text-align:center;color:#fff;margin-bottom:14px;}
.cf-icon{font-size:34px;margin-bottom:9px;}
.confirm-box h3{font-size:16px;font-weight:800;margin-bottom:6px;}
.confirm-box p{font-size:11px;opacity:.9;line-height:1.5;}
.txn-box{background:#F4F6F8;border-radius:11px;padding:14px;margin-bottom:14px;}
.txn-title{font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#CE0058;margin-bottom:9px;}
.txn-row{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #E5E7EB;font-size:11px;}
.txn-row:last-child{border-bottom:none;}
.txn-lbl{color:#6B7280;}
.txn-val{font-weight:700;}
.txn-g{color:#065F46;}
.txn-r{color:#CE0058;}
.next-steps h4{font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#CE0058;margin-bottom:8px;}
.si{display:flex;gap:9px;padding:7px 0;border-bottom:1px solid #E5E7EB;}
.si:last-child{border-bottom:none;}
.sc{width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#6B2D8B,#CE0058);color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.st{font-size:11px;line-height:1.5;}

/* RATING */
.rating-wrap{text-align:center;padding:8px 0;}
.rating-wrap h3{font-size:17px;font-weight:800;margin-bottom:7px;}
.rating-wrap p{font-size:12px;color:#6B7280;margin-bottom:16px;line-height:1.5;}
.star-row{display:flex;justify-content:center;gap:7px;margin-bottom:16px;}
.star-btn{background:none;border:none;font-size:28px;cursor:pointer;transition:transform .1s;}
.star-btn:hover{transform:scale(1.2);}
.rate-done{background:#D1FAE5;border-radius:12px;padding:18px;text-align:center;}
.rate-done p{font-size:12px;color:#065F46;font-weight:600;}

/* CTA */
.cta-section{background:linear-gradient(135deg,#6B2D8B,#CE0058);padding:52px 32px;text-align:center;}
.cta-section h2{font-size:clamp(18px,3vw,28px);font-weight:800;color:#fff;margin-bottom:12px;max-width:480px;margin-left:auto;margin-right:auto;}
.cta-section p{font-size:13px;color:rgba(255,255,255,.85);margin-bottom:22px;}

/* FOOTER */
.footer{background:#2A2D2F;padding:28px;text-align:center;}
.footer-logo{font-size:16px;font-weight:800;color:#fff;margin-bottom:4px;}
.footer-logo span{color:#B2D8D8;}
.footer-sub{font-size:10px;color:rgba(255,255,255,.35);}
`;

// ── APP ─────────────────────────────────────────────────────────
export default function TalentLoop() {
  const [co, setCo]           = useState(null);
  const [bal, setBal]         = useState(0);
  const [code, setCode]       = useState("");
  const [codeErr, setCodeErr] = useState(false);
  const [page, setPage]       = useState("home");
  const [filter, setFilter]   = useState("Todos");
  const [sel, setSel]         = useState(null);
  const [mStep, setMStep]     = useState("profile");
  const [reqHrs, setReqHrs]   = useState("");
  const [reqDur, setReqDur]   = useState("");
  const [reqDesc, setReqDesc] = useState("");
  const [hoverStar, setHS]    = useState(0);
  const [rateDone, setRD]     = useState(false);
  const [tooltip, setTT]      = useState(null);
  const [search, setSearch]   = useState("");

  const nav = p => { setPage(p); window.scrollTo(0,0); };

  const doLogin = () => {
    const c = COMPANIES[code.toUpperCase().trim()];
    if (c) { setCo(c); setBal(c.balance); setCodeErr(false); nav(c.isOwner ? "owner" : "dashboard"); }
    else setCodeErr(true);
  };

  const logout = () => { setCo(null); setCode(""); nav("home"); };

  const openSpec = s => { setSel(s); setMStep("profile"); setRD(false); setReqHrs(""); setReqDur(""); setReqDesc(""); };

  const weeks = d => d==="1 mes"?4:d==="2 meses"?8:d==="3 meses"?12:24;

  const confirmReq = () => {
    if (!sel||!reqHrs||!reqDur) return;
    const cost = sel.score * parseInt(reqHrs) * weeks(reqDur);
    setBal(b => Math.max(0, b - cost));
    setMStep("confirm");
  };

  const rawSpecs = co ? co.canRequest.map(id => SPECIALISTS[id]).filter(Boolean) : [];
  const filtered = rawSpecs
    .filter(s => filter==="Todos" || s.area===filter)
    .filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()) || s.area.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <style>{S}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => nav(co ? (co.isOwner ? "owner" : "dashboard") : "home")}>Talent<span>Loop</span></div>
        <div className="nav-links">
          {co && !co.isOwner ? <>
            <button className={`nl${page==="dashboard"?" active":""}`} onClick={() => nav("dashboard")}>Mi empresa</button>
            <button className={`nl${page==="network"?" active":""}`} onClick={() => nav("network")}>Red de talento</button>
            <button className={`nl${page==="exchange"?" active":""}`} onClick={() => nav("exchange")}>Cómo funciona</button>
            <button className={`nl${page==="legal"?" active":""}`} onClick={() => nav("legal")}>Legal & Seguridad</button>
            <div className="nav-tc" onClick={() => nav("dashboard")}>🪙 {bal.toLocaleString()} TC</div>
            <span className="nav-badge">{co.name.split(" ")[0]}</span>
            <button className="nl" style={{fontSize:10,color:"#6B7280"}} onClick={logout}>Salir</button>
          </> : co?.isOwner ? <>
            <button className="nl" onClick={() => nav("owner")}>Panel Admin</button>
            <button className="nl" style={{fontSize:10,color:"#6B7280"}} onClick={logout}>Salir</button>
          </> : <>
            <button className={`nl${page==="exchange"?" active":""}`} onClick={() => nav("exchange")}>Cómo funciona</button>
            <button className={`nl${page==="legal"?" active":""}`} onClick={() => nav("legal")}>Legal & Seguridad</button>
            <button className={`nl${page==="plans"?" active":""}`} onClick={() => nav("plans")}>Planes y precios</button>
            <button className="nav-cta" onClick={() => nav("login")}>Acceder a la red</button>
          </>}
        </div>
      </nav>

      <div className="page">

        {/* ── HOME ── */}
        {page==="home" && <>
          <section className="hero">
            <div className="hero-eye">Red B2B de talento especializado · Argentina</div>
            <h1>¿Necesitás talento especializado para hacer crecer tu pyme pero <em>no podés pagarlo full time?</em></h1>
            <p className="hero-sub">El intercambio de talento entre empresas ya pasa todos los días de forma informal. <strong>TalentLoop le da la estructura, la confianza y el marco legal para que funcione de verdad.</strong></p>
            <div className="hero-btns">
              <button className="btn-w" onClick={() => nav("plans")}>Ver planes y precios</button>
              <button className="btn-o" onClick={() => nav("exchange")}>Cómo funciona el intercambio</button>
            </div>
          </section>

          <div className="trust-strip">
            <div className="trust-inner">
              {[["🔒","Red cerrada y verificada"],["⚖️","Marco legal incluido"],["🤝","Contrato estándar en todos los planes"],["🛡️","Confidencialidad garantizada"],["✅","Triple verificación de especialistas"]].map(([i,t])=>(
                <div key={t} className="trust-item"><span className="trust-icon">{i}</span>{t}</div>
              ))}
            </div>
          </div>

          <section className="stats-section">
            <div className="stats-grid">
              <div><div className="stat-num">9</div><div className="stat-lbl">especialistas activos</div></div>
              <div><div className="stat-num">4</div><div className="stat-lbl">empresas en la red</div></div>
              <div><div className="stat-num">100%</div><div className="stat-lbl">skills verificados</div></div>
              <div><div className="stat-num">-80%</div><div className="stat-lbl">vs costo de selección tradicional</div></div>
            </div>
          </section>

          <section className="how">
            <div className="inner">
              <div className="sec-eye" style={{textAlign:"center"}}>Cómo funciona</div>
              <h2 className="sec-h2 center" style={{marginBottom:28}}>Simple, transparente y sin intermediarios</h2>
              <div className="steps">
                {[["1","Tu empresa se une","Elegís tu plan, cargás tus especialistas y accedés a la red con tu código único."],["2","Cedés y acumulás TalentCoins","Cada hora que cedés genera TalentCoins. El TalentScore del especialista define el precio."],["3","Solicitás lo que necesitás","Usás tus TalentCoins para acceder al talento de otras empresas. Si te excedés, pagás la diferencia en USD."],["4","Marco legal listo","TalentLoop genera el contrato estándar entre empresas. Sin abogados, sin tiempo perdido."]].map(([n,t,d])=>(
                  <div key={n} className="step"><div className="step-num">{n}</div><h3>{t}</h3><p>{d}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section className="between-section">
            <div className="inner">
              <div className="sec-eye" style={{textAlign:"center"}}>¿Entre qué empresas?</div>
              <h2 className="sec-h2 center" style={{marginBottom:8}}>Diseñado para pymes y startups de menos de 200 empleados</h2>
              <p style={{textAlign:"center",fontSize:13,color:"#6B7280",marginBottom:28,maxWidth:560,margin:"0 auto 28px"}}>Las empresas de la red no compiten entre sí — se complementan. El intercambio funciona mejor entre rubros distintos o en etapas de crecimiento diferentes.</p>
              <div className="between-grid">
                {[["🌾","Agroindustria y logística","Ceden en temporada baja, reciben en temporada alta. El caso más inmediato y con mayor ROI."],["💡","Startups en escala","Necesitan expertise senior para etapas críticas sin comprometer equity ni sueldos permanentes."],["📊","Servicios financieros","Tienen especialistas en datos y finanzas con capacidad ociosa que otras pymes necesitan urgente."],["⚙️","Tecnología","Ceden perfiles tech y de operaciones. Reciben RRHH, comercial y legal que no tienen internamente."],["🏗️","Manufactura y construcción","Demanda estacional clara. Intercambio de supervisores y especialistas operativos entre temporadas."],["🏪","Servicios y retail","Necesitan marketing B2B, finanzas y legal sin pagar full time. Tienen talento comercial para ceder."]].map(([i,t,d])=>(
                  <div key={t} className="between-card"><div className="between-icon">{i}</div><h3>{t}</h3><p>{d}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section className="teaser-section">
            <div className="inner">
              <div className="sec-eye" style={{textAlign:"center"}}>Red de talento</div>
              <h2 className="sec-h2 center" style={{marginBottom:24}}>Especialistas disponibles para empresas de la red</h2>
              <div className="teaser-grid">
                {["RRHH","Data & IA","CFO Fractional","Comercial","Legal","Marketing"].map((a,i)=>(
                  <div key={i} className="teaser-card">
                    <div style={{width:40,height:40,borderRadius:"50%",background:"#E5E7EB",marginBottom:8}}/>
                    <div style={{height:12,background:"#E5E7EB",borderRadius:6,marginBottom:5,width:"70%"}}/>
                    <div style={{height:10,background:"#F4F6F8",borderRadius:6,marginBottom:10,width:"90%"}}/>
                    <div style={{display:"flex",gap:4}}><span style={{background:"#E8F5F5",color:"#0E7B7B",fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:100}}>{a}</span></div>
                  </div>
                ))}
              </div>
              <div className="teaser-lock">
                <div style={{fontSize:28,marginBottom:8}}>🔒</div>
                <h3 style={{fontSize:15,fontWeight:800,marginBottom:7}}>La red es cerrada</h3>
                <p style={{fontSize:12,color:"#6B7280",lineHeight:1.6,marginBottom:18}}>Los perfiles de especialistas solo son visibles para empresas verificadas de la red. Accedé con tu código de empresa.</p>
                <button className="btn-req" style={{maxWidth:220,margin:"0 auto",display:"block"}} onClick={() => nav("login")}>Acceder a la red →</button>
              </div>
            </div>
          </section>

          <section className="cta-section">
            <h2>El talento que necesitás existe. Hoy trabaja en otra empresa.</h2>
            <p>Sumate a la red y empezá a intercambiar talento especializado.</p>
            <button className="btn-w" onClick={() => nav("plans")}>Ver planes y precios →</button>
          </section>

          <footer className="footer">
            <div className="footer-logo">Talent<span>Loop</span></div>
            <div className="footer-sub">Red B2B de intercambio de talento · Pymes y startups de menos de 200 empleados · Argentina</div>
          </footer>
        </>}

        {/* ── HOW EXCHANGE ── */}
        {page==="exchange" && (
          <div className="exchange-page">
            <div className="sec-eye">Cómo funciona el intercambio</div>
            <h2 className="sec-h2" style={{marginBottom:8}}>Cedés talento, acumulás TalentCoins, accedés a lo que necesitás</h2>
            <p style={{fontSize:13,color:"#6B7280",marginBottom:32,lineHeight:1.7}}>El intercambio es simple: cada hora que cedés genera TalentCoins. Cada hora que solicitás descuenta TalentCoins. Si te excedés o querés acceder sin ceder, pagás la diferencia en USD. <strong style={{color:"#2A2D2F"}}>1 TalentCoin = 1 USD. Sin conversiones.</strong></p>

            <div className="exchange-flow">
              {[["1","Cargás tus especialistas","Los postulás en la red con su perfil, skills y disponibilidad. TalentLoop los verifica."],["2","Otra empresa los solicita","Elige la modalidad, las horas y la duración. El costo se calcula automáticamente en TalentCoins."],["3","Acumulás TalentCoins","Por cada hora cedida acumulás TalentCoins equivalentes al TalentScore del especialista."],["4","Usás tus TalentCoins","Solicitás talento de otras empresas. Si tu balance no alcanza, pagás la diferencia en USD."]].map(([n,t,d])=>(
                <div key={n} className="flow-step"><div className="flow-num">{n}</div><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>

            <div className="sec-eye">TalentScore = precio</div>
            <h2 className="sec-h2" style={{marginBottom:8}}>El score define el valor. Sin rangos, sin tablas complejas.</h2>
            <p style={{fontSize:13,color:"#6B7280",marginBottom:20,lineHeight:1.6}}>Cada especialista tiene un TalentScore de 1 a 100. Ese número ES el precio por hora en TalentCoins. Score 87 = 87 TC/hora = USD 87/hora.</p>
            <div className="score-ref">
              <table className="score-table">
                <thead><tr><th>Especialista</th><th>Área</th><th>TalentScore</th><th>TC/hora</th><th>Equivalente USD</th></tr></thead>
                <tbody>
                  {Object.values(SPECIALISTS).sort((a,b)=>b.score-a.score).map(s=>(
                    <tr key={s.id}>
                      <td style={{fontWeight:700}}>{s.name}</td>
                      <td style={{color:"#6B7280"}}>{s.area}</td>
                      <td><span style={{background:scoreBg(s.score),color:scoreColor(s.score),fontWeight:800,padding:"2px 8px",borderRadius:6,fontSize:12}}>{s.score}</span></td>
                      <td style={{fontWeight:700,color:"#CE0058"}}>{s.score} TC</td>
                      <td style={{color:"#6B7280"}}>≈ USD {s.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sec-eye" style={{marginTop:40}}>Ejemplos reales</div>
            <h2 className="sec-h2" style={{marginBottom:20}}>Tres casos de uso concretos</h2>
            <div className="example-cards">
              {[
                { title:"🌾 Distribuidora Del Campo", sub:"Agroindustria · temporada baja",
                  rows:[["Cede a Lucía (RRHH, score 81) · 8 hs/sem · 3 meses","+7.776 TC",true],["Solicita a Martín (Data, score 87) · 6 hs/sem · 2 meses","-4.176 TC",false]],
                  total:"+3.600 TC = USD 3.600 a favor" },
                { title:"💡 Krealo Tech", sub:"Startup tech · etapa de escala",
                  rows:[["Cede a Carolina (Dev Org, score 72) · 4 hs/sem · 2 meses","+2.304 TC",true],["Cede a Julián (Operaciones, score 71) · 5 hs/sem · 2 meses","+2.272 TC",true],["Solicita a Roberto (CFO, score 92) · 4 hs/sem · 1 mes","-1.472 TC",false]],
                  total:"+3.104 TC = USD 3.104 a favor" },
                { title:"📊 FinSmart SA", sub:"Servicios financieros · Bs. As.",
                  rows:[["Cede a Martín (Data, score 87) · 6 hs/sem · 2 meses","+4.176 TC",true],["Solicita a Lucía (RRHH, score 81) · 4 hs/sem · 1 mes","-1.296 TC",false]],
                  total:"+2.880 TC = USD 2.880 a favor" },
              ].map((ex,i)=>(
                <div key={i} className="ex-card">
                  <div className="ex-card-title">{ex.title}<span style={{fontSize:10,color:"#6B7280",fontWeight:500}}>{ex.sub}</span></div>
                  {ex.rows.map(([l,v,pos])=>(
                    <div key={l} className="ex-row"><span className="ex-label">{l}</span><span className={`ex-val ${pos?"ex-green":"ex-red"}`}>{v}</span></div>
                  ))}
                  <div className="ex-total-row"><span>Balance del período</span><span>{ex.total}</span></div>
                </div>
              ))}
            </div>

            <div style={{textAlign:"center",marginTop:8}}>
              <button className="btn-req" style={{maxWidth:260,margin:"0 auto",display:"block"}} onClick={() => nav(co ? "network" : "login")}>
                {co ? "Ver especialistas disponibles →" : "Acceder a la red →"}
              </button>
            </div>
          </div>
        )}

        {/* ── LEGAL PAGE ── */}
        {page==="legal" && (
          <div className="legal-page">
            <div className="legal-hero">
              <div style={{fontSize:36,marginBottom:14}}>⚖️</div>
              <h1>Legal, seguro y confidencial</h1>
              <p>Sabemos que el mayor freno para compartir talento es la incertidumbre legal. Por eso TalentLoop resolvió cada punto de dolor antes de que tengas que preguntarlo.</p>
            </div>

            <div className="legal-seal">
              <div className="seal-icon">🛡️</div>
              <div className="seal-text">
                <h3>Marco contractual incluido en todos los planes</h3>
                <p>TalentLoop genera el contrato estándar de locación de servicios entre empresas sin costo adicional. Sin abogados, sin tiempos de espera, sin letra chica.</p>
              </div>
            </div>

            <div className="legal-grid">
              {[
                ["⚖️","¿Quién es el empleador?","Siempre la empresa original. El especialista mantiene su relación de dependencia con su empleador durante todo el intercambio. No hay transferencia de empleados ni riesgo laboral para ninguna de las dos partes."],
                ["📄","¿Cómo se formaliza?","Con un contrato estándar de locación de servicios entre personas jurídicas — una figura legal clara y ya existente en Argentina. TalentLoop lo genera automáticamente con los datos del intercambio."],
                ["🤝","¿Qué pasa con el convenio colectivo?","El convenio colectivo aplica solo en la empresa original del especialista. En el proyecto externo, el vínculo es entre empresas — no entre el especialista y la empresa demandante."],
                ["🔒","¿Es confidencial?","Sí. Las empresas solo se ven entre sí cuando hay un match confirmado. Los perfiles no son públicos ni indexados. Ninguna empresa puede ver quién está en la red sin acceso verificado."],
                ["💰","¿Cuánto cuesta en comparación?","Sin fee de selección (USD 3.000–8.000 en una consultora). Sin proceso de 60–120 días. Sin salario full time para una necesidad parcial. Solo pagás por lo que usás."],
                ["🇦🇷","¿Funciona en Argentina?","Sí. El modelo usa figuras legales ya existentes en la legislación comercial argentina. No requiere nueva regulación ni cambios en el contrato laboral del especialista."],
              ].map(([icon,title,desc])=>(
                <div key={title} className="legal-card">
                  <div className="legal-card-icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>

            <div style={{background:"#F4F6F8",borderRadius:14,padding:24,marginBottom:32}}>
              <h3 style={{fontSize:15,fontWeight:800,marginBottom:16}}>¿Qué incluye el contrato estándar de TalentLoop?</h3>
              {[["Identificación de ambas empresas y del especialista involucrado"],["Descripción del proyecto, objetivos y entregables esperados"],["Duración del intercambio y condiciones de renovación"],["Modalidad de pago y distribución de TalentCoins"],["Cláusula de confidencialidad y no divulgación de información"],["Mantenimiento del vínculo laboral con la empresa cedente"],["Responsabilidades de cada parte ante incumplimiento"],["Resolución de disputas mediante mediación comercial"]].map(([t],i)=>(
                <div key={i} style={{display:"flex",gap:9,padding:"7px 0",borderBottom:"1px solid #E5E7EB",fontSize:12}}>
                  <span style={{color:"#10B981",fontWeight:700,flexShrink:0}}>✓</span>{t}
                </div>
              ))}
            </div>

            <div style={{textAlign:"center"}}>
              <button className="btn-req" style={{maxWidth:260,margin:"0 auto",display:"block"}} onClick={() => nav(co ? "dashboard" : "plans")}>
                {co ? "Volver a mi empresa →" : "Ver planes →"}
              </button>
            </div>
          </div>
        )}

        {/* ── PLANS PAGE ── */}
        {page==="plans" && (
          <div className="plans-page">
            <div style={{textAlign:"center",marginBottom:36}}>
              <div className="sec-eye" style={{textAlign:"center"}}>Planes y precios</div>
              <h2 className="sec-h2 center" style={{marginBottom:10}}>Elegí el plan que se adapta a tu empresa</h2>
              <p style={{fontSize:13,color:"#6B7280",maxWidth:480,margin:"0 auto"}}>Todos los planes incluyen el contrato estándar, acceso a la red cerrada y TalentCoins de bienvenida para empezar a intercambiar desde el primer día.</p>
            </div>

            <div className="plans-grid">
              {PLANS.map(p=>(
                <div key={p.name} className={`plan-card${p.highlight?" highlight":""}`}>
                  {p.highlight && <div className="plan-badge">⭐ Más elegido</div>}
                  <div className="plan-icon">{p.icon}</div>
                  <div className="plan-name">{p.name}</div>
                  <div className="plan-price">USD {p.price}<span>/mes</span></div>
                  <div className="plan-tc">🪙 {p.features.find(f=>f.includes("TalentCoins"))}</div>
                  <ul className="plan-features">
                    {p.features.filter(f=>!f.includes("TalentCoins")).map((f,i)=>(
                      <li key={i}><span className="pf-check">✓</span>{f}</li>
                    ))}
                  </ul>
                  <button className="btn-plan" onClick={() => nav("login")}>Empezar con {p.name}</button>
                </div>
              ))}
            </div>

            <div className="vs-section">
              <h3>TalentLoop vs el proceso tradicional — ¿cuánto te ahorrás?</h3>
              <table className="vs-table">
                <thead>
                  <tr>
                    <th style={{textAlign:"left",padding:"10px 14px",fontSize:11,fontWeight:700}}>Concepto</th>
                    <th>Sin TalentLoop</th>
                    <th>Con TalentLoop</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Fee de selección (consultora)","USD 3.000–8.000","USD 0 — incluido en el plan"],
                    ["Tiempo hasta tener al especialista","60–120 días","2–5 días"],
                    ["Costo mensual del especialista","USD 3.000–8.000 (full time)","USD 300–900 (solo lo que usás)"],
                    ["Proceso de validación del perfil","Desde cero · 30–60 días","Llega verificado · inmediato"],
                    ["Marco contractual","USD 500–1.500 con abogado","Incluido en el plan"],
                    ["Riesgo si no funciona","Alto — ya gastaste en selección","Bajo — calificás y cambiás"],
                    ["Costo total primer año","USD 40.000–100.000","USD 5.000–15.000"],
                  ].map(([c,sin,con],i)=>(
                    <tr key={i}>
                      <td style={{fontWeight:600,textAlign:"left"}}>{c}</td>
                      <td className="vs-red">{sin}</td>
                      <td className="vs-green">{con}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{textAlign:"center",marginBottom:40}}>
              <p style={{fontSize:12,color:"#6B7280",marginBottom:16}}>¿Tenés dudas? Escribinos a hola@talentloop.com.ar</p>
              <button className="btn-req" style={{maxWidth:280,margin:"0 auto",display:"block"}} onClick={() => nav("login")}>Acceder a la red →</button>
            </div>
          </div>
        )}

        {/* ── LOGIN ── */}
        {page==="login" && (
          <div className="login-wrap">
            <div className="login-box">
              <div className="login-logo">Talent<span>Loop</span></div>
              <div className="login-tag">Red B2B de talento especializado · Argentina</div>
              <div style={{marginBottom:16}}>
                <label className="form-lbl">Código de acceso</label>
                <input className="form-inp" placeholder="Ej: FINSMART2026"
                  value={code} onChange={e=>{setCode(e.target.value);setCodeErr(false);}}
                  onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
                {codeErr && <div className="login-err">Código no encontrado. Verificá e intentá de nuevo.</div>}
              </div>
              <button className="btn-login" onClick={doLogin}>Entrar →</button>
              <div className="hint-box">
                <p>Códigos de prueba:</p>
                {Object.keys(COMPANIES).map(k=>(
                  <span key={k} className="code-tag" onClick={()=>setCode(k)}>{k}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── DASHBOARD ── */}
        {page==="dashboard" && co && !co.isOwner && (
          <div className="dash-page">
            <div className="dash-hdr">
              <div className="dash-logo">{co.initial}</div>
              <div><div className="dash-name">{co.name}</div><div className="dash-meta">{co.meta}</div></div>
            </div>
            <div className="balance-card">
              <div>
                <div className="bal-lbl">Balance TalentCoins</div>
                <div className="bal-amt">{bal.toLocaleString()} TC</div>
                <div className="bal-usd">≈ USD {bal.toLocaleString()} disponibles</div>
              </div>
              <div style={{fontSize:36}}>🪙</div>
            </div>
            <div className="dash-grid">
              <div className="dash-card">
                <div className="dc-title">Talento postulado en la red</div>
                {co.posted.map(id=>{
                  const s=SPECIALISTS[id]; if(!s) return null;
                  return <div key={id} className="posted-item">
                    <div><div className="pi-name">{s.name}</div><div className="pi-role">{s.role}</div><div className="pi-tc">Score {s.score} · {s.score} TC/hs</div></div>
                    <span className={`st-bdg ${s.project.includes("curso")?"s-project":"s-active"}`}>{s.project.includes("curso")?"En proyecto":"Disponible"}</span>
                  </div>;
                })}
              </div>
              <div className="dash-card">
                <div className="dc-title">Historial de intercambios</div>
                {co.history.map((h,i)=>(
                  <div key={i} className="hist-item">
                    <div className="hist-icon">{h.icon}</div>
                    <div><div className="hi-title">{h.title}</div><div className="hi-meta">{h.meta}</div>
                    <div className={`hi-coins ${h.coins>0?"hc-green":"hc-red"}`}>{h.coins>0?"+":""}{h.coins.toLocaleString()} TC {"★".repeat(h.rating)}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <button className="btn-explore" onClick={()=>nav("network")}>Explorar especialistas disponibles →</button>
          </div>
        )}

        {/* ── NETWORK ── */}
        {page==="network" && co && !co.isOwner && (
          <section className="network-page">
            <div className="network-inner">
              <div className="sec-eye">Red de talento</div>
              <h2 className="sec-h2" style={{marginBottom:16}}>Especialistas disponibles para {co.name.split(" ")[0]}</h2>
              <div className="balance-alert">🪙 Tu balance: <strong>{bal.toLocaleString()} TC</strong> (≈ USD {bal.toLocaleString()}) · El costo de cada solicitud se calcula antes de confirmar</div>
              <div style={{marginBottom:16}}>
                <input style={{width:"100%",padding:"10px 14px",border:"1.5px solid #E5E7EB",borderRadius:10,fontFamily:"'Montserrat',sans-serif",fontSize:13,outline:"none"}}
                  placeholder="Buscar por nombre, área o especialidad..."
                  value={search} onChange={e=>setSearch(e.target.value)}/>
              </div>
              <div className="filters">
                {AREAS.map(a=><button key={a} className={`fb${filter===a?" active":""}`} onClick={()=>setFilter(a)}>{a}</button>)}
              </div>
              <div className="specs-grid">
                {filtered.map(s=>(
                  <div key={s.id} className="spec-card" onClick={()=>openSpec(s)}>
                    <div className="card-top">
                      <div className="avatar" style={{background:s.avColor}}>{s.initials}</div>
                      <div><div className="card-name">{s.name}</div><div className="card-role">{s.role}</div><div className="card-co">Postulado por {s.company}</div></div>
                    </div>
                    <div className="score-row">
                      <span className="score-badge" style={{background:scoreBg(s.score),color:scoreColor(s.score)}}>Score {s.score}</span>
                      <span className="tc-label"><strong>{s.score} TC</strong>/hs · USD {s.score}/hs</span>
                    </div>
                    <div className="badges">
                      <span className="bdg b-area">{s.area}</span>
                      <span className="bdg b-mode">{s.mode}</span>
                      {s.badges.map(b=><span key={b} className="bdg" style={{background:"#F4F6F8",color:"#6B7280"}} title={BADGE_INFO[b]?.desc}>{BADGE_INFO[b]?.icon}</span>)}
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#6B7280",marginBottom:9}}>
                      <span style={{width:6,height:6,borderRadius:"50%",background:"#10B981",flexShrink:0,display:"inline-block"}}/>
                      {s.hoursAvail} hs semanales disponibles
                    </div>
                    <div className="verify-bar">
                      <div className="vi"><span className="vck">✓</span>Empresa verificada</div>
                      <div className="vi"><span className="vck">✓</span>Evaluado por TalentLoop</div>
                    </div>
                    <div className="stars">{"★".repeat(Math.round(s.rating))} <span style={{fontSize:9,color:"#6B7280"}}>{s.rating} · {s.reviews} proyectos</span></div>
                    <div className="rev-text">{s.review}</div>
                    <button className="btn-view" onClick={e=>{e.stopPropagation();openSpec(s);}}>Ver perfil completo →</button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── OWNER PANEL ── */}
        {page==="owner" && co?.isOwner && (
          <div className="owner-page">
            <div className="owner-hdr">
              <div className="owner-logo">TL</div>
              <div><div className="owner-title">Panel de Administración TalentLoop</div><div className="owner-sub">Vista exclusiva para owners · Acceso: OWNER2026</div></div>
            </div>
            <div className="metrics-grid">
              {[["4","Empresas activas"],["9","Especialistas en red"],["12","Intercambios completados"],["7.648","TalentCoins circulando"],["4,85","Rating promedio red"],["3","Pendientes verificación"]].map(([n,l])=>(
                <div key={l} className="metric-card"><div className="metric-num">{n}</div><div className="metric-lbl">{l}</div></div>
              ))}
            </div>
            <div className="owner-section">
              <h3>Empresas en la red</h3>
              <table className="owner-table">
                <thead><tr><th>Empresa</th><th>Plan</th><th>Balance TC</th><th>Intercambios</th><th>Estado</th></tr></thead>
                <tbody>
                  {[
                    ["Distribuidora Del Campo SRL","Growth","1.240 TC","3","Activa"],
                    ["FinSmart SA","Scale","3.360 TC","4","Activa"],
                    ["Krealo Tech","Growth","880 TC","3","Activa"],
                    ["Capital BA Inversiones","Scale","2.100 TC","2","Activa"],
                  ].map(([n,p,b,i,s])=>(
                    <tr key={n}><td style={{fontWeight:700}}>{n}</td><td>{p}</td><td style={{fontWeight:700,color:"#CE0058"}}>{b}</td><td>{i}</td><td><span className="verified-badge">{s}</span></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="owner-section">
              <h3>Especialistas — estado de verificación</h3>
              <table className="owner-table">
                <thead><tr><th>Especialista</th><th>Empresa</th><th>Score</th><th>Proyectos</th><th>Verificación</th></tr></thead>
                <tbody>
                  {Object.values(SPECIALISTS).sort((a,b)=>b.score-a.score).map(s=>(
                    <tr key={s.id}>
                      <td style={{fontWeight:700}}>{s.name}</td>
                      <td style={{color:"#6B7280"}}>{s.company}</td>
                      <td><span style={{background:scoreBg(s.score),color:scoreColor(s.score),fontWeight:800,padding:"2px 8px",borderRadius:6,fontSize:11}}>{s.score}</span></td>
                      <td>{s.reviews}</td>
                      <td>{s.badges.map(b=><span key={b} title={BADGE_INFO[b]?.label} style={{marginRight:3,cursor:"help"}}>{BADGE_INFO[b]?.icon}</span>)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="owner-section">
              <h3>Pendientes de verificación</h3>
              <table className="owner-table">
                <thead><tr><th>Especialista</th><th>Empresa</th><th>Área</th><th>Pendiente</th><th>Acción</th></tr></thead>
                <tbody>
                  {[
                    ["Sofía González","Krealo Tech","Marketing","Entrevista TalentLoop"],
                    ["Julián Rodríguez","Krealo Tech","Operaciones","Skills comprobados"],
                    ["Diego Herrera","Capital BA","Finanzas","Top Performer (falta 1 proyecto)"],
                  ].map(([n,e,a,p])=>(
                    <tr key={n}><td style={{fontWeight:700}}>{n}</td><td>{e}</td><td>{a}</td><td><span className="pending-badge">{p}</span></td><td><button style={{background:"none",border:"1.5px solid #CE0058",color:"#CE0058",borderRadius:6,padding:"3px 10px",fontSize:10,fontWeight:700,cursor:"pointer"}}>Programar</button></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Redirect network without login */}
        {page==="network" && !co && (() => { nav("login"); return null; })()}
      </div>

      {/* ── SPECIALIST MODAL ── */}
      {sel && (
        <div className="overlay" onClick={()=>setSel(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-hdr">
              <div>
                <h2>{sel.name}</h2>
                <div className="modal-role">{sel.role}</div>
                <div className="modal-co">Postulado por {sel.company}</div>
              </div>
              <button className="modal-close" onClick={()=>setSel(null)}>✕</button>
            </div>

            {mStep==="profile" && <>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                <span className="score-badge" style={{background:scoreBg(sel.score),color:scoreColor(sel.score),fontSize:13,padding:"5px 12px"}}> TalentScore {sel.score}</span>
                <span style={{fontSize:12,fontWeight:700,color:"#CE0058"}}>{sel.score} TC/hora · USD {sel.score}/hs</span>
              </div>

              <div className="msec">
                <h4>Insignias de verificación</h4>
                <div className="badge-row">
                  {sel.badges.map(b=>(
                    <div key={b} className="badge-pill" style={{background:b==="topperformer"?"#FEF3C7":b==="multiproyecto"?"#E8F5F5":"#F3E8FF"}} title={BADGE_INFO[b]?.desc}>
                      {BADGE_INFO[b]?.icon} <span style={{fontSize:10}}>{BADGE_INFO[b]?.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="msec"><h4>Experiencia</h4><p>{sel.exp}</p></div>
              <div className="msec"><h4>Skills verificados</h4>
                <div className="skill-tags">{sel.skills.map(sk=><span key={sk} className="skill-tag">{sk}</span>)}</div>
              </div>
              <div className="msec"><h4>Disponibilidad</h4>
                <div className="avail-grid">
                  <div className="avail-item"><div className="av-lbl">Horas semanales</div><div className="av-val">{sel.hoursAvail} hs</div></div>
                  <div className="avail-item"><div className="av-lbl">Modalidades</div><div className="av-val" style={{fontSize:10}}>{sel.modalities.join(" · ")}</div></div>
                </div>
              </div>

              <div className="msec"><h4>Trayectoria verificada</h4>
                {sel.trajectory.map((t,i)=>(
                  <div key={i} className="traj-item">
                    <div className="traj-co">{t.company}</div>
                    <div className="traj-role">{t.role}</div>
                    <div className="traj-years">{t.years}</div>
                    <div className="traj-hi">📌 {t.highlight}</div>
                  </div>
                ))}
              </div>

              <div className="msec"><h4>Verificación doble capa</h4>
                <div className="verify-bar"><div className="vi"><span className="vck">✓</span>{sel.company} — empresa cedente verificada · vínculo laboral activo y protegido</div></div>
                <div className="verify-bar" style={{marginTop:5}}><div className="vi"><span className="vck">✓</span>TalentLoop — skills y trayectoria confirmados por la plataforma</div></div>
              </div>

              <div className="msec"><h4>Recomendaciones con evidencia</h4>
                {sel.recommendations.map((r,i)=>(
                  <div key={i} className="reco-item">
                    <div className="reco-text">"{r.text}"</div>
                    <div className="reco-author">
                      <div className="reco-avatar">{r.name.split(" ").map(w=>w[0]).join("")}</div>
                      <div><div className="reco-name">{r.name}</div><div className="reco-role">{r.role} · {r.company}</div></div>
                      <div className="reco-date">{r.date}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="msec">
                <div className="stars" style={{fontSize:14}}>{"★".repeat(Math.round(sel.rating))} <span style={{fontSize:10,color:"#6B7280"}}>{sel.rating} · {sel.reviews} proyectos completados en la red</span></div>
                <div style={{fontSize:10,color:"#6B7280",fontStyle:"italic",marginTop:3,lineHeight:1.5}}>{sel.review}</div>
              </div>

              {co && !co.isOwner
                ? <button className="btn-req" onClick={()=>setMStep("request")}>Solicitar a {sel.name.split(" ")[0]} →</button>
                : <button className="btn-req" onClick={()=>{setSel(null);nav("login");}}>Accedé a la red para solicitar →</button>
              }
            </>}

            {mStep==="request" && <>
              <div className="msec"><h4>Calculá el costo antes de solicitar</h4></div>
              <div className="req-grid">
                <div>
                  <label className="form-lbl" style={{fontSize:10}}>Horas semanales</label>
                  <select className="req-sel" value={reqHrs} onChange={e=>setReqHrs(e.target.value)}>
                    <option value="">Seleccioná</option>
                    {[2,4,6,8].map(h=><option key={h} value={h}>{h} hs/semana</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-lbl" style={{fontSize:10}}>Duración</label>
                  <select className="req-sel" value={reqDur} onChange={e=>setReqDur(e.target.value)}>
                    <option value="">Seleccioná</option>
                    {["1 mes","2 meses","3 meses","6 meses"].map(d=><option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              {reqHrs&&reqDur&&(()=>{
                const w=weeks(reqDur), tc=sel.score*parseInt(reqHrs)*w, diff=bal-tc;
                return <>
                  <div className="cost-box">
                    <div className="cost-title">Estimación de costo</div>
                    <div className="cost-row"><span className="cost-lbl">Score {sel.name.split(" ")[0]}</span><span className="cost-val">{sel.score} TC/hs</span></div>
                    <div className="cost-row"><span className="cost-lbl">{reqHrs} hs × {w} semanas</span><span className="cost-val">{(sel.score*parseInt(reqHrs)*w).toLocaleString()} TC</span></div>
                    <hr className="cost-div"/>
                    <div className="cost-total"><span className="ct-lbl">Total</span><span className="ct-val">{tc.toLocaleString()} TC</span></div>
                  </div>
                  {diff>=0
                    ? <div className="bal-ok">✓ Tu balance ({bal.toLocaleString()} TC) cubre el costo. Sobrante: {diff.toLocaleString()} TC.</div>
                    : <div className="bal-warn">⚠ Tu balance ({bal.toLocaleString()} TC) no alcanza. Diferencia a abonar: USD {Math.abs(diff).toLocaleString()}.</div>
                  }
                </>;
              })()}
              <textarea className="req-textarea" placeholder={`Describí el proyecto o necesidad para ${sel.name.split(" ")[0]}...`} value={reqDesc} onChange={e=>setReqDesc(e.target.value)}/>
              <button className="btn-req" onClick={confirmReq} style={{opacity:reqHrs&&reqDur&&reqDesc?1:.5}}>Confirmar solicitud →</button>
            </>}

            {mStep==="confirm" && (()=>{
              const w=weeks(reqDur), tc=sel.score*parseInt(reqHrs)*w, orig=co.balance, diff=orig-tc;
              return <>
                <div className="confirm-box"><div className="cf-icon">✅</div><h3>¡Intercambio confirmado!</h3><p><strong>{sel.company}</strong> confirmó la disponibilidad de <strong>{sel.name}</strong>.</p></div>
                <div className="txn-box">
                  <div className="txn-title">Resumen de la transacción</div>
                  {[["Especialista",sel.name],["Duración",`${reqHrs} hs/sem · ${reqDur}`],["Costo total",`−${tc.toLocaleString()} TC`,"r"],["Balance anterior",`${orig.toLocaleString()} TC`],["Nuevo balance",diff>=0?`${diff.toLocaleString()} TC`:`0 TC + USD ${Math.abs(diff).toLocaleString()} a abonar`,diff>=0?"g":"r"]].map(([l,v,c])=>(
                    <div key={l} className="txn-row"><span className="txn-lbl">{l}</span><span className={`txn-val${c==="g"?" txn-g":c==="r"?" txn-r":""}`}>{v}</span></div>
                  ))}
                </div>
                <div className="next-steps">
                  <h4>Próximos pasos</h4>
                  {[["1","Marco contractual","TalentLoop genera el contrato estándar entre empresas. Ambas partes lo firman en 24 hs."],["2","Reunión de kickoff","Las dos empresas y el especialista alinean objetivos, entregables y modalidad."],["3","Inicio del proyecto","El especialista comienza. TalentLoop acompaña el seguimiento."],["4","Calificación y cierre","Al finalizar, ambas empresas califican. El TalentScore se actualiza automáticamente."]].map(([n,t,d])=>(
                    <div key={n} className="si"><div className="sc">{n}</div><div className="st"><strong>{t}:</strong> {d}</div></div>
                  ))}
                </div>
                <button className="btn-req" style={{marginTop:12}} onClick={()=>setMStep("rate")}>Calificar experiencia →</button>
              </>;
            })()}

            {mStep==="rate" && (
              <div className="rating-wrap">
                {!rateDone ? <>
                  <h3>¿Cómo fue la experiencia?</h3>
                  <p>Tu calificación actualiza el TalentScore de {sel.name.split(" ")[0]} y construye la reputación de {sel.company} en la red.</p>
                  <div className="star-row">
                    {[1,2,3,4,5].map(n=>(
                      <button key={n} className="star-btn" onMouseEnter={()=>setHS(n)} onMouseLeave={()=>setHS(0)} onClick={()=>setRD(true)}>
                        {n<=(hoverStar||0)?"★":"☆"}
                      </button>
                    ))}
                  </div>
                  <textarea className="req-textarea" placeholder={`¿Qué destacás del trabajo de ${sel.name.split(" ")[0]}?`}/>
                  <button className="btn-req" onClick={()=>setRD(true)}>Enviar calificación</button>
                </> : (
                  <div className="rate-done">
                    <div style={{fontSize:30,marginBottom:8}}>⭐</div>
                    <p>¡Gracias! El TalentScore de {sel.name.split(" ")[0]} se actualizó automáticamente en la red.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
