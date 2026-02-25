import { useState, useEffect } from 'react';
import { Bot, Settings, Activity, CheckCircle2, X } from 'lucide-react';
import './index.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Configuracion de servicios
  const [aiLeads, setAiLeads] = useState(false);
  const [automation, setAutomation] = useState(false);
  const [survey, setSurvey] = useState(false);
  const [supportLevel, setSupportLevel] = useState('basico');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prices
  const basePriceSetup = 0;
  const basePriceMonthly = 2500;

  const aiSetup = 20000;
  const aiMonthly = 2400;

  const autoSetup = 25000;
  const autoMonthly = 800;

  const surveySetup = 8500;
  const surveyMonthly = 0;

  const supportPrices = {
    'basico': 0,
    'premium': 3500,
    'profesional': 8500
  };

  const calculateSetup = () => {
    let total = basePriceSetup;
    if (aiLeads) total += aiSetup;
    if (automation) total += autoSetup;
    if (survey) total += surveySetup;
    return total;
  };

  const calculateMonthly = () => {
    let total = basePriceMonthly;
    if (aiLeads) total += aiMonthly;
    if (automation) total += autoMonthly;
    if (survey) total += surveyMonthly;
    total += supportPrices[supportLevel as keyof typeof supportPrices];
    return total;
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(val);
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="logo">
            {/* The user provided a white logo, so we might need a dark background for it or invert it. Since the header is light, let's invert the logo using css class .logo-white in a dark nav or just filter: invert */}
            <img src="/logo.png" alt="Amane" style={{ filter: 'brightness(0) invert(0)' }} />
          </div>
          <button className="btn btn-primary" onClick={() => document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' })}>
            Configurar Propuesta
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="container">
            <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: '3rem' }}>
              <div className="animate-fade-in">
                <h1>Escala Amane con<br />Tecnología Inteligente</h1>
                <p className="delay-100" style={{ marginBottom: '2.5rem' }}>
                  Automatización, Inteligencia Artificial y Optimización Comercial para crecer sin fricción.
                </p>
                <button
                  className="btn btn-primary delay-200"
                  onClick={() => document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Configurar Mi Propuesta
                </button>
              </div>
              <div className="animate-fade-in delay-300 hero-img-container">
                <img src="/hero-image.png" alt="Amane Tecnología Inteligente" className="hero-img" />
              </div>
            </div>
          </div>
        </section>

        {/* EL RETO */}
        <section id="retos">
          <div className="container">
            <div className="challenge-box animate-fade-in">
              <h2 className="mb-4">El Reto de Amane</h2>
              <div className="grid grid-cols-2">
                <div>
                  <p className="text-light mb-2">Actualmente existe una carga operativa que limita el crecimiento exponencial:</p>
                  <ul className="feature-list" style={{ marginTop: '1rem' }}>
                    <li style={{ color: 'var(--color-text-light)' }}>Leads sin seguimiento puntual</li>
                    <li style={{ color: 'var(--color-text-light)' }}>Procesos manuales propensos al error humano</li>
                    <li style={{ color: 'var(--color-text-light)' }}>Coordinación operativa compleja</li>
                    <li style={{ color: 'var(--color-text-light)' }}>Pagos y facturación manual</li>
                    <li style={{ color: 'var(--color-text-light)' }}>Falta de trazabilidad estructurada</li>
                  </ul>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <h3 className="text-accent text-center" style={{ fontSize: '1.8rem', fontStyle: 'italic', fontWeight: '500' }}>
                    "Un modelo de renta requiere procesos impecables."
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LA SOLUCION TECNOLOGICA */}
        <section id="solucion" style={{ background: 'var(--color-surface)' }}>
          <div className="container">
            <h2 className="text-center mb-6">La Solución Tecnológica</h2>
            <div className="grid grid-cols-1" style={{ gap: '2rem' }}>

              {/* Módulo 1 */}
              <div className="card module-card module-card-horizontal">
                <div className="module-header-horizontal">
                  <div className="module-icon large"><Activity size={32} /></div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Módulo 1: CRM Base</h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '600' }}>Base obligatoria del ecosistema</div>
                  </div>
                </div>
                <div className="module-price">
                  $2,500 <span>/mes</span>
                </div>
                <p className="text-light" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  El motor operativo de tu negocio. Centralizamos toda la información de tus clientes y contratos para tener un control total desde la prospección hasta la retención.
                </p>
                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Gestión integral de clientes (CRM)</li>
                    <li>Pipeline de ventas visual</li>
                  </ul>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Registro y control de contratos</li>
                    <li>Seguimiento centralizado unificado</li>
                  </ul>
                </div>
              </div>

              {/* Módulo 2 */}
              <div className="card module-card module-card-horizontal">
                <div className="module-header-horizontal">
                  <div className="module-icon large"><Bot size={32} /></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Módulo 2: Atención Leads AI</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Setup único: $20,000</div>
                      <div style={{ fontSize: '0.75rem', background: 'rgba(0,180,216,0.1)', color: 'var(--color-primary)', padding: '0.15rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>Implementación: 4 semanas</div>
                    </div>
                  </div>
                </div>
                <div className="module-price">
                  $2,400 <span>/mes</span>
                </div>
                <p className="text-light" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  Tu asistente virtual inteligente, disponible 24/7. Califica prospectos de manera automática, responde dudas frecuentes y agenda demostraciones sin intervención humana.
                </p>
                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Respuesta inmediata 24/7</li>
                    <li>Incremento drástico en la conversión</li>
                  </ul>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Calificación de prospectos automática</li>
                    <li>Agendado en calendario sin fricción</li>
                  </ul>
                </div>
              </div>

              {/* Módulo 3 */}
              <div className="card module-card module-card-horizontal">
                <div className="module-header-horizontal">
                  <div className="module-icon large"><Settings size={32} /></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Módulo 3: Automatización de Contratación</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Setup único: $25,000</div>
                      <div style={{ fontSize: '0.75rem', background: 'rgba(0,180,216,0.1)', color: 'var(--color-primary)', padding: '0.15rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>Implementación: 4 semanas</div>
                    </div>
                  </div>
                </div>
                <div className="module-price">
                  $800 <span>/mes</span>
                </div>
                <p className="text-light" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  Elimina el trabajo repetitivo. Automatizamos desde la firma del contrato y el cobro (vía tarjeta de crédito / débito), hasta la calendarización de recambios e instalaciones.
                </p>
                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Embudo / Landing page optimizada</li>
                    <li>Integración pasarela Stripe *</li>
                  </ul>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Calendario de instalación y servicio</li>
                    <li>Flujos automáticos pre y post instalación</li>
                  </ul>
                </div>
                <div className="highlight-box" style={{ fontSize: '0.95rem', maxWidth: '400px', marginTop: '1.5rem' }}>
                  <Settings size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                  Ahorro estimado en tiempo operativo: 40–60%
                </div>
              </div>

              {/* Módulo 4 */}
              <div className="card module-card module-card-horizontal">
                <div className="module-header-horizontal">
                  <div className="module-icon large"><CheckCircle2 size={32} /></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Módulo 4: Encuesta Satisfacción Aut.</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Setup único: $8,500</div>
                      <div style={{ fontSize: '0.75rem', background: 'rgba(0,180,216,0.1)', color: 'var(--color-primary)', padding: '0.15rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>Implementación: 4 semanas</div>
                    </div>
                  </div>
                </div>
                <div className="module-price">
                  $0 <span>/mes</span>
                </div>
                <p className="text-light" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  Asegura la calidad constante y genera embajadores de marca. Recolectamos feedback automático tras cada visita para medir el Net Promoter Score.
                </p>
                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Medición estructurada de NPS (Net Promoter Score)</li>
                    <li>Sistemas de recolección de referidos</li>
                  </ul>
                  <ul className="feature-list" style={{ marginTop: 0 }}>
                    <li>Alertas automáticas por baja calificación</li>
                    <li>Flujos para mejora continua del servicio</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* NIVELES DE SOPORTE */}
        <section id="soporte">
          <div className="container">
            <h2 className="text-center mb-6">Niveles de Soporte Técnico</h2>
            <div className="grid grid-cols-3">

              <div className="support-card">
                <h3 className="mb-2">Básico</h3>
                <div className="text-primary font-semibold mb-4" style={{ fontSize: '1.2rem' }}>Ligado a Licencia CRM</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '600' }}>Incluye:</div>
                <ul className="feature-list" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                  <li>Soporte en horario de oficina</li>
                  <li>Respuesta en menos de 24 hrs hábiles</li>
                  <li>Soporte vía videoconferencia</li>
                  <li>Resolución de problemas técnicos</li>
                  <li>Aclaración de dudas sobre funcionamiento</li>
                </ul>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', fontWeight: '600' }}>No incluye:</div>
                <ul className="feature-list-disabled">
                  <li>Configuración de nuevas automatizaciones</li>
                  <li>Creación de campañas</li>
                  <li>Diseño de flujos</li>
                  <li>Configuración avanzada</li>
                </ul>
              </div>

              <div className="support-card premium">
                <div className="support-label">Popular</div>
                <h3 className="mb-2">Premium</h3>
                <div className="text-primary font-semibold mb-4" style={{ fontSize: '1.2rem' }}>$3,500 /mes</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '1rem', fontStyle: 'italic' }}>Pensado para empresas que quieren crecer pero ejecutan internamente.</p>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '600' }}>Incluye:</div>
                <ul className="feature-list" style={{ marginTop: '0.5rem' }}>
                  <li>Soporte técnico prioritario</li>
                  <li>Asesoría en generación de automatizaciones</li>
                  <li>Apoyo en configuración de campañas</li>
                  <li>Configuración de calendarios</li>
                  <li>Guía estratégica de implementación</li>
                </ul>
              </div>

              <div className="support-card profesional">
                <div className="support-label pro" style={{ fontSize: '0.7rem' }}>Operador Tecnológico Externo</div>
                <h3 className="mb-2">Profesional</h3>
                <div className="text-primary font-semibold mb-4" style={{ fontSize: '1.2rem' }}>$8,500 /mes</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-secondary)', marginBottom: '1rem', fontWeight: 600 }}>Nosotros ejecutamos.</p>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '600' }}>Incluye:</div>
                <ul className="feature-list" style={{ marginTop: '0.5rem' }}>
                  <li>Desarrollo de automatizaciones solicitadas</li>
                  <li>Configuración de campañas</li>
                  <li>Optimización de embudos</li>
                  <li>Ajustes estratégicos mensuales</li>
                  <li>Implementación técnica completa</li>
                </ul>
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0,119,182,0.05)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--color-text)', borderLeft: '3px solid var(--color-primary)' }}>
                  Este nivel convierte a nuestro equipo en el brazo tecnológico operativo de Amane.
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONFIGURADOR INTERACTIVO */}
        <section id="configurator" style={{ background: 'var(--color-surface)' }}>
          <div className="container">
            <div className="configurator">
              <div className="config-header">
                <h2>Configurador de Servicios</h2>
                <p style={{ opacity: 0.9 }}>Diseña el ecosistema a la medida de los requerimientos actuales de Amane.</p>
              </div>
              <div className="config-body">
                <div className="config-options">

                  <h3 className="mb-4 text-primary">Módulos Tecnológicos</h3>

                  <div className="toggle-item">
                    <div>
                      <div className="font-semibold text-secondary">CRM Base (Incluido y Obligatorio)</div>
                      <div className="text-light" style={{ fontSize: '0.9rem' }}>Gestión centralizada de clientes y pipeline de ventas.</div>
                    </div>
                    <div>
                      <label className="switch">
                        <input type="checkbox" checked={true} disabled />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="toggle-item">
                    <div>
                      <div className="font-semibold text-secondary">Atención de Leads con AI</div>
                      <div className="text-light" style={{ fontSize: '0.9rem' }}>Respuesta inmediata, calificación y agenda las 24 horas.</div>
                    </div>
                    <div>
                      <label className="switch">
                        <input type="checkbox" checked={aiLeads} onChange={(e) => setAiLeads(e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="toggle-item">
                    <div>
                      <div className="font-semibold text-secondary">Automatización del Proceso de Contratación</div>
                      <div className="text-light" style={{ fontSize: '0.9rem' }}>Landing page, Stripe, y calendarización automática de instalaciones.</div>
                    </div>
                    <div>
                      <label className="switch">
                        <input type="checkbox" checked={automation} onChange={(e) => setAutomation(e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="toggle-item">
                    <div>
                      <div className="font-semibold text-secondary">Encuesta de Satisfacción Automatizada</div>
                      <div className="text-light" style={{ fontSize: '0.9rem' }}>Medición constante de la satisfacción del cliente y generación de referidos.</div>
                    </div>
                    <div>
                      <label className="switch">
                        <input type="checkbox" checked={survey} onChange={(e) => setSurvey(e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <h3 className="mb-4 mt-6 text-primary">Nivel de Soporte Técnico</h3>
                  <div className="radio-group">
                    <label className={`radio-card ${supportLevel === 'basico' ? 'selected' : ''}`}>
                      <div className="radio-left">
                        <div className="custom-radio"></div>
                        <div>
                          <input type="radio" value="basico" checked={supportLevel === 'basico'} onChange={() => setSupportLevel('basico')} />
                          <div className="font-semibold text-secondary">Básico (Incluido)</div>
                          <div className="text-light" style={{ fontSize: '0.85rem' }}>Horario de oficina, respuesta &lt; 24h hábiles. Videoconferencias y dudas.</div>
                        </div>
                      </div>
                      <div className="font-semibold text-primary">$0 /mes</div>
                    </label>

                    <label className={`radio-card ${supportLevel === 'premium' ? 'selected' : ''}`}>
                      <div className="radio-left">
                        <div className="custom-radio"></div>
                        <div>
                          <input type="radio" value="premium" checked={supportLevel === 'premium'} onChange={() => setSupportLevel('premium')} />
                          <div className="font-semibold text-secondary">Premium</div>
                          <div className="text-light" style={{ fontSize: '0.85rem' }}>Asesoría estratégica y apoyo en configuración. Ustedes ejecutan.</div>
                        </div>
                      </div>
                      <div className="font-semibold text-primary">$3,500 /mes</div>
                    </label>

                    <label className={`radio-card ${supportLevel === 'profesional' ? 'selected' : ''}`}>
                      <div className="radio-left">
                        <div className="custom-radio"></div>
                        <div>
                          <input type="radio" value="profesional" checked={supportLevel === 'profesional'} onChange={() => setSupportLevel('profesional')} />
                          <div className="font-semibold text-secondary">Profesional</div>
                          <div className="text-light" style={{ fontSize: '0.85rem' }}>Implementación técnica completa. Nosotros ejecutamos por ti.</div>
                        </div>
                      </div>
                      <div className="font-semibold text-primary">$8,500 /mes</div>
                    </label>
                  </div>

                </div>

                <div className="config-summary">
                  <div className="summary-card">
                    <h3 className="text-secondary mb-4">Inversión Estimada</h3>

                    <div className="summary-row">
                      <span>CRM Base (Setup)</span>
                      <span>$0</span>
                    </div>
                    <div className={`summary-row ${!aiLeads && 'disabled'}`}>
                      <span>Atención AI (Setup)</span>
                      <span>{formatCurrency(aiSetup)}</span>
                    </div>
                    <div className={`summary-row ${!automation && 'disabled'}`}>
                      <span>Automatización (Setup)</span>
                      <span>{formatCurrency(autoSetup)}</span>
                    </div>
                    <div className={`summary-row ${!survey && 'disabled'}`}>
                      <span>Encuestas (Setup)</span>
                      <span>{formatCurrency(surveySetup)}</span>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">
                      <span>Total Inversión Inicial (Setup)</span>
                      <span>{formatCurrency(calculateSetup())}</span>
                    </div>

                    <div className="summary-divider" style={{ borderStyle: 'dashed', marginTop: '2rem' }}></div>

                    <h4 className="text-secondary mb-4 mt-4">Mensualidad</h4>

                    <div className="summary-row">
                      <span>CRM Base</span>
                      <span>{formatCurrency(basePriceMonthly)}</span>
                    </div>
                    <div className={`summary-row ${!aiLeads && 'disabled'}`}>
                      <span>Atención AI</span>
                      <span>{formatCurrency(aiMonthly)}</span>
                    </div>
                    <div className={`summary-row ${!automation && 'disabled'}`}>
                      <span>Automatización</span>
                      <span>{formatCurrency(autoMonthly)}</span>
                    </div>
                    <div className={`summary-row ${!survey && 'disabled'}`}>
                      <span>Encuestas</span>
                      <span>$0</span>
                    </div>
                    <div className="summary-row">
                      <span>Soporte {supportLevel.charAt(0).toUpperCase() + supportLevel.slice(1)}</span>
                      <span>{formatCurrency(supportPrices[supportLevel as keyof typeof supportPrices])}</span>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total monthly">
                      <span>Total Mensual Estimado</span>
                      <span>{formatCurrency(calculateMonthly())}</span>
                    </div>

                    <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-light)', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                      <p style={{ fontWeight: 600, color: 'var(--color-secondary)' }}>Nota Comercial:</p>
                      <ul style={{ paddingLeft: '1rem', marginTop: '0.5rem' }}>
                        <li>Todos los costos expresados son más <b>I.V.A.</b></li>
                        <li>Las comisiones de plataformas externas (ej. Stripe, WhatsApp API) y facturación no están incluidas.</li>
                        <li>Esta cotización tiene una vigencia de 15 días.</li>
                        <li>El desarrollo inicia a partir de la firma del acuerdo y pago del anticipo correspondiente al setup.</li>
                      </ul>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* IMPACTO ESTRATEGICO */}
        <section id="impacto">
          <div className="container">
            <h2 className="text-center mb-6">Impacto Estratégico</h2>

            <table className="impact-table">
              <thead>
                <tr>
                  <th>Modelo Tradicional (Antes)</th>
                  <th>Modelo Amane Tech (Después)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="antes"><X size={18} /> Procesos manuales lentos</span></td>
                  <td><span className="despues"><CheckCircle2 size={18} /> Automatización ágil e invisible</span></td>
                </tr>
                <tr>
                  <td><span className="antes"><X size={18} /> Límite operativo atado a humanos</span></td>
                  <td><span className="despues"><CheckCircle2 size={18} /> Escalabilidad técnica sin límites</span></td>
                </tr>
                <tr>
                  <td><span className="antes"><X size={18} /> Errores en cotización y seguimiento</span></td>
                  <td><span className="despues"><CheckCircle2 size={18} /> Conversión óptima y seguimiento preciso</span></td>
                </tr>
                <tr>
                  <td><span className="antes"><X size={18} /> Tiempos muertos de respuesta</span></td>
                  <td><span className="despues"><CheckCircle2 size={18} /> Experiencia de servicio ultra-premium 24/7</span></td>
                </tr>
              </tbody>
            </table>

            <div className="text-center mt-6">
              <h3 className="text-secondary" style={{ fontStyle: 'italic', fontSize: '1.8rem', marginTop: '3rem', fontWeight: '400' }}>
                "Amane no vende filtros. Vende tranquilidad mensual.<br /><span className="text-primary font-semibold">La tecnología asegura que esa tranquilidad sea escalable.</span>"
              </h3>
            </div>
          </div>
        </section>

        {/* FOOTER CTA */}
        <section style={{ padding: '0 0 4rem 0' }}>
          <div className="container">
            <div className="footer-cta">
              <h2 className="mb-4" style={{ fontSize: '2.5rem' }}>¿Listos para Escalar Amane?</h2>
              <p className="mb-6" style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
                Revisamos la propuesta configurada, definimos próximos pasos y agendamos el kickoff de implementación.
              </p>
              <button className="btn" style={{ background: 'white', color: 'var(--color-primary)' }} onClick={() => setModalOpen(true)}>
                Solicitar Activación
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Activacion Modal */}
      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false) }}>
        <div className="modal-content">
          <button className="close-modal" onClick={() => setModalOpen(false)}>&times;</button>
          <h3 className="text-primary mb-2">Solicitar Activación</h3>
          <p className="text-light mb-4">Enviaremos tu configuración actual para formalizar el proyecto.</p>

          <div className="highlight-box mb-4 text-left" style={{ textAlign: 'left', fontWeight: 'normal', fontSize: '0.9rem' }}>
            <div className="font-semibold text-secondary mb-2">Resumen de Módulos Activos:</div>
            <ul style={{ listStyle: 'none' }}>
              <li>• CRM Base</li>
              {aiLeads && <li>• Atención de Leads AI</li>}
              {automation && <li>• Automatización Contratación</li>}
              {survey && <li>• Encuesta de Satisfacción</li>}
              <li style={{ marginTop: '0.5rem', fontWeight: 600 }}>Nivel de Soporte: {supportLevel.charAt(0).toUpperCase() + supportLevel.slice(1)}</li>
            </ul>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            setModalOpen(false);

            const name = (e.target as any).elements.name.value;
            const email = (e.target as any).elements.email.value;

            let wText = `*Solicitud de Activación - Amane*%0A`;
            wText += `Nombre: ${name}%0A`;
            wText += `Correo: ${email}%0A%0A`;
            wText += `*Configuración:*%0A`;
            wText += `- CRM Base%0A`;
            if (aiLeads) wText += `- Atención de Leads AI%0A`;
            if (automation) wText += `- Automatización Contratación%0A`;
            if (survey) wText += `- Encuesta de Satisfacción%0A`;
            wText += `- Nivel de Soporte: ${supportLevel.charAt(0).toUpperCase() + supportLevel.slice(1)}%0A%0A`;
            wText += `*Totales Estimados:*%0A`;
            wText += `Setup: ${formatCurrency(calculateSetup())}%0A`;
            wText += `Mensualidad: ${formatCurrency(calculateMonthly())}%0A`;

            window.open(`https://wa.me/524448509982?text=${wText}`, '_blank');
          }}>
            <div className="form-group">
              <label className="form-label">Nombre Completo</label>
              <input name="name" type="text" className="form-control" placeholder="Tu nombre" required />
            </div>
            <div className="form-group">
              <label className="form-label">Correo Electrónico</label>
              <input name="email" type="email" className="form-control" placeholder="correo@ejemplo.com" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Confirmar Proyecto
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
