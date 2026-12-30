import { useState, useEffect, useRef } from 'react';
import './index.css';

const proyectos = [
  {
    id: 'marketplace',
    titulo: 'Marketplace PyME & Suscripciones',
    subtitulo: 'Plataforma E-Commerce Full-Stack · Práctica Profesional',
    descripcion:
      'Plataforma web de comercio electrónico con suscripciones por niveles, verificación documental de tiendas y auditoría de acciones.',
    stack: ['React', 'Django REST', 'PostgreSQL'],
    repo: '', // Vacío = repositorio privado (no muestra link a GitHub)
    estado: 'En desarrollo',
    detalles: {
      rol: 'Desarrollo Full-Stack (Frontend React + API REST en Django)',
      arquitectura:
        'Frontend SPA en React conectado a backend Django REST Framework con base de datos relacional PostgreSQL y control de acceso por roles.',
      puntosClave: [
        'Sistema de planes de suscripción con límites dinámicos de publicación por tienda.',
        'Flujo de carga y revisión administrativa de documentación comercial.',
        'Registro de auditoría de eventos críticos y panel de administración.',
      ],
    },
  },
  {
    id: 'erp-educativo',
    titulo: 'Plataforma ERP & Simuladores Educativos',
    subtitulo: 'Consultoría Full-Stack · Metodología Ágil Scrum (2025)',
    descripcion:
      'Plataforma web tipo ERP desarrollada en equipo para un colegio en contexto de vulnerabilidad, integrando simuladores de Recursos Humanos y gestión Comercial.',
    stack: ['Full-Stack', 'SQL', 'Scrum', 'Git'],
    repo: '', // Vacío = repositorio privado
    estado: 'Completado',
    detalles: {
      rol: 'Desarrollador Full-Stack en equipo ágil (Scrum)',
      arquitectura:
        'Aplicación web modular tipo ERP con lógica de simulación empresarial y persistencia relacional adaptada a un entorno formativo.',
      puntosClave: [
        'Desarrollo de módulos simuladores de Recursos Humanos y área Comercial.',
        'Participación colaborativa aplicando metodología ágil Scrum e integración continua con Git.',
        'Diseño de flujos prácticos orientados a un colegio en contexto de vulnerabilidad.',
      ],
    },
  },
  {
    id: 'heladas',
    titulo: 'Sistema IoT de Alertas de Heladas',
    subtitulo: 'Telemetría & Series Temporales · Proyecto U',
    descripcion:
      'Monitoreo agrícola en tiempo real y alerta temprana ante bajas temperaturas mediante ingestión de sensores y panel web.',
    stack: ['React', 'Django', 'PostgreSQL', 'InfluxDB'],
    repo: '', // Vacío = repositorio privado
    estado: 'Completado',
    detalles: {
      rol: 'Arquitectura de Datos, Backend y Dashboard Web',
      arquitectura:
        'Ingestión de lecturas ambientales en InfluxDB (series temporales), gestión de usuarios y umbrales en PostgreSQL + Django, y visualización en React.',
      puntosClave: [
        'Monitoreo continuo de temperatura y humedad con historial gráfico.',
        'Disparo de alertas tempranas al cruzar umbrales críticos de helada agrícola.',
        'Separación entre datos transaccionales (PostgreSQL) y métricas de sensores (InfluxDB).',
      ],
    },
  },
  {
    id: 'ml',
    titulo: 'Ciencia de Datos & Métodos Numéricos',
    subtitulo: 'Modelado Predictivo & Análisis · Python',
    descripcion:
      'Implementación de algoritmos numéricos, inferencia estadística y modelos supervisados con limpieza y visualización de datos.',
    stack: ['Python', 'Pandas', 'Scikit-Learn', 'Jupyter'],
    repo: 'https://github.com/LazerBlazer1/TrabajosPrograCientifica', // Este sí es público
    estado: 'Público',
    detalles: {
      rol: 'Análisis Exploratorio y Modelado en Python',
      arquitectura:
        'Notebooks reproducibles en Jupyter utilizando Pandas para preprocesamiento, Scikit-Learn para entrenamiento/validación y Matplotlib para gráficos.',
      puntosClave: [
        'Limpieza, normalización y análisis estadístico de conjuntos de datos.',
        'Evaluación comparativa de modelos predictivos y métricas de error.',
        'Implementación desde cero de métodos numéricos en Python científico.',
      ],
    },
  },
];

const stackGrupos = [
  {
    categoria: 'Desarrollo Web & Móvil',
    items: [
      'Python',
      'Django',
      'Django REST',
      'React',
      'Flutter',
      'JavaScript (ES6+)',
      'HTML5 / CSS3',
    ],
  },
  {
    categoria: 'Ciencia de Datos & Bases de Datos',
    items: [
      'Pandas',
      'Scikit-Learn',
      'Jupyter Notebook',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'InfluxDB',
    ],
  },
  {
    categoria: 'Infraestructura & Diseño 3D',
    items: ['Git / GitHub', 'Docker', 'Linux', 'Arduino', 'Autodesk Fusion 360'],
  },
];

const skillsBarra = [
  { nombre: 'Python / Django', pct: 90 },
  { nombre: 'React / Flutter', pct: 85 },
  { nombre: 'SQL / NoSQL / Influx', pct: 85 },
  { nombre: 'Git / Docker / Linux', pct: 80 },
];

export default function App() {
  const [vista, setVista] = useState('inicio');
  const [estiloOS, setEstiloOS] = useState('win7');
  const [busqueda, setBusqueda] = useState('');
  const [maximizado, setMaximizado] = useState(false);
  const [menuInicio, setMenuInicio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [volumen, setVolumen] = useState(0.35);
  const [proyectoModal, setProyectoModal] = useState(null);
  const [hora, setHora] = useState(new Date());

  const audioRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volumen;
    }
  }, [volumen]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        setAudioError(false);
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError(true);
      }
    }
  };

  const proyectosFiltrados = proyectos.filter(
    (p) =>
      p.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.stack.some((t) => t.toLowerCase().includes(busqueda.toLowerCase()))
  );

  const horaStr = hora.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  const fechaStr = hora.toLocaleDateString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const irA = (destino) => {
    setVista(destino);
    setMenuInicio(false);
  };

  const renderTarjetaProyecto = (p) => (
    <article key={p.id} className="aero-card">
      <div className="aero-card-icon">📁</div>
      <div className="aero-card-body">
        <div className="aero-card-top">
          <h3>{p.titulo}</h3>
          <span className="win-badge">{p.estado}</span>
        </div>
        <div className="aero-card-sub">{p.subtitulo}</div>
        <p>{p.descripcion}</p>
        <div className="aero-card-footer">
          <div className="pills">
            {p.stack.map((tech) => (
              <span key={tech} className="win-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="card-actions-group">
            <button
              type="button"
              className="win-detail-btn"
              onClick={() => setProyectoModal(p)}
            >
              Ver ficha técnica
            </button>

            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noreferrer" className="win-btn-link">
                Código público →
              </a>
            ) : (
              <span className="private-tag" title="Código fuente reservado">
                🔒 Privado
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div
      className={`bliss-desktop ${estiloOS === 'xp' ? 'theme-xp' : 'theme-win7'}`}
      onClick={() => menuInicio && setMenuInicio(false)}
    >
      <div className="sky-backdrop" aria-hidden="true">
        <div className="aero-bubble b1" />
        <div className="aero-bubble b2" />
      </div>

      <div className="desktop-grid">
        <nav className="desktop-icons" aria-label="Accesos directos de escritorio">
          <button type="button" className="desk-icon" onClick={() => irA('inicio')}>
            <span className="icon-box computer">💻</span>
            <span>Mi PC</span>
          </button>

          <button type="button" className="desk-icon" onClick={() => irA('proyectos')}>
            <span className="icon-box folder">📁</span>
            <span>Proyectos</span>
          </button>

          <button type="button" className="desk-icon" onClick={() => irA('stack')}>
            <span className="icon-box gear">⚙️</span>
            <span>Stack.dll</span>
          </button>

          <a
            href="https://github.com/LazerBlazer1"
            target="_blank"
            rel="noreferrer"
            className="desk-icon"
          >
            <span className="icon-box net">🌐</span>
            <span>GitHub</span>
          </a>
        </nav>

        <main className={`os-window ${maximizado ? 'maximized' : ''}`}>
          <header className="window-titlebar">
            <div className="titlebar-left">
              <span className="title-icon">🪟</span>
              <span className="title-text">
                {estiloOS === 'win7'
                  ? 'Sistema y Portafolio — Sebastián Contreras (Windows 7 Aero)'
                  : 'Portafolio de Sebastián Contreras — Microsoft Windows XP'}
              </span>
            </div>

            <div className="titlebar-right">
              <div className="os-switcher" title="Cambiar estilo visual">
                <button
                  type="button"
                  className={estiloOS === 'win7' ? 'active' : ''}
                  onClick={() => setEstiloOS('win7')}
                >
                  Win 7
                </button>
                <button
                  type="button"
                  className={estiloOS === 'xp' ? 'active' : ''}
                  onClick={() => setEstiloOS('xp')}
                >
                  Win XP
                </button>
              </div>

              <div className="win-buttons">
                <button
                  type="button"
                  className="ctrl-btn"
                  title="Restaurar tamaño"
                  onClick={() => setMaximizado(false)}
                >
                  _
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  title={maximizado ? 'Restaurar' : 'Maximizar'}
                  onClick={() => setMaximizado(!maximizado)}
                >
                  {maximizado ? '❐' : '□'}
                </button>
                <button
                  type="button"
                  className="ctrl-btn close"
                  title="Ir al inicio"
                  onClick={() => irA('inicio')}
                >
                  ✕
                </button>
              </div>
            </div>
          </header>

          <div className="nav-toolbar">
            <div className="history-btns">
              <button type="button" className="round-nav" onClick={() => irA('inicio')} title="Atrás">
                ◀
              </button>
              <button
                type="button"
                className="round-nav"
                onClick={() => irA('proyectos')}
                title="Adelante"
              >
                ▶
              </button>
            </div>

            <div className="address-input">
              <span className="addr-badge">📁</span>
              <span>C:\Usuarios\Sebastián\Portafolio\</span>
              <strong>
                {vista === 'inicio'
                  ? 'Inicio'
                  : vista === 'proyectos'
                    ? 'Proyectos'
                    : 'Especificaciones'}
              </strong>
            </div>

            <div className="toolbar-search">
              <input
                type="text"
                placeholder="Buscar en Portafolio..."
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value);
                  if (e.target.value.trim() !== '' && vista !== 'proyectos') {
                    setVista('proyectos');
                  }
                }}
              />
              <span>🔍</span>
            </div>
          </div>

          <div className="window-workspace">
            <aside className="explorer-sidebar">
              <div className="sidebar-group">
                <div className="sidebar-header">Favoritos</div>
                <button
                  type="button"
                  className={`side-link ${vista === 'inicio' ? 'active' : ''}`}
                  onClick={() => irA('inicio')}
                >
                  🏠 Vista General
                </button>
                <button
                  type="button"
                  className={`side-link ${vista === 'proyectos' ? 'active' : ''}`}
                  onClick={() => irA('proyectos')}
                >
                  📂 Proyectos ({proyectos.length})
                </button>
                <button
                  type="button"
                  className={`side-link ${vista === 'stack' ? 'active' : ''}`}
                  onClick={() => irA('stack')}
                >
                  ⚙️ Stack Técnico
                </button>
              </div>

              <div className="sidebar-group">
                <div className="sidebar-header">Enlaces Directos</div>
                <a
                  href="https://github.com/LazerBlazer1"
                  target="_blank"
                  rel="noreferrer"
                  className="side-link"
                >
                  🌐 Perfil GitHub
                </a>
                <a href="mailto:tu-correo@ejemplo.com" className="side-link">
                  ✉️ Enviar Correo
                </a>
              </div>

              <div className="wei-card">
                <div className="wei-title">Evaluación del perfil</div>
                <div className="wei-row">
                  <div className="wei-score">7,9</div>
                  <div className="wei-desc">
                    <strong>Índice de Ingeniería</strong>
                    <span>Full-Stack & Data</span>
                  </div>
                </div>
              </div>
            </aside>

            <section className="explorer-main">
              <div className="system-banner">
                <div className="user-avatar-glass">
                  <span>SC</span>
                </div>
                <div className="system-banner-text">
                  <div className="edition-tag">
                    Ing. Civil Informática · 5° Año · Chile
                  </div>
                  <h1>Sebastián Contreras Vargas</h1>
                  <p>
                    Desarrollo web y móvil Full-Stack con <strong>React, Django & Flutter</strong>,
                    bases de datos <strong>PostgreSQL / MySQL / MongoDB / InfluxDB</strong> y
                    análisis de datos en <strong>Python</strong>.
                  </p>
                </div>
              </div>

              {vista === 'inicio' && (
                <>
                  <div className="win-section-bar">
                    <span>Proyectos Destacados</span>
                    <button type="button" onClick={() => irA('proyectos')}>
                      Ver todos ▸
                    </button>
                  </div>

                  <div className="cards-stack">{proyectos.map(renderTarjetaProyecto)}</div>

                  <div className="win-section-bar" style={{ marginTop: '14px' }}>
                    <span>Tecnologías Principales</span>
                    <button type="button" onClick={() => irA('stack')}>
                      Detalle completo ▸
                    </button>
                  </div>

                  <div className="stack-grid-2">
                    {stackGrupos.map((g) => (
                      <div key={g.categoria} className="sub-panel">
                        <h4>{g.categoria}</h4>
                        <div className="pills">
                          {g.items.map((item) => (
                            <span key={item} className="win-pill">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {vista === 'proyectos' && (
                <>
                  <div className="win-section-bar">
                    <span>
                      Explorador de Proyectos ({proyectosFiltrados.length})
                      {busqueda && ` · Filtro: "${busqueda}"`}
                    </span>
                    {busqueda && (
                      <button type="button" onClick={() => setBusqueda('')}>
                        Limpiar filtro ✕
                      </button>
                    )}
                  </div>

                  {proyectosFiltrados.length === 0 ? (
                    <div className="sub-panel">
                      <p>No hay proyectos que coincidan con “{busqueda}”.</p>
                    </div>
                  ) : (
                    <div className="cards-stack">
                      {proyectosFiltrados.map(renderTarjetaProyecto)}
                    </div>
                  )}
                </>
              )}

              {vista === 'stack' && (
                <>
                  <div className="win-section-bar">
                    <span>Especificaciones Técnicas y Herramientas</span>
                  </div>
                  <div className="stack-grid-2">
                    {stackGrupos.map((g) => (
                      <div key={g.categoria} className="sub-panel">
                        <h4>{g.categoria}</h4>
                        <div className="pills">
                          {g.items.map((item) => (
                            <span key={item} className="win-pill">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>

          <footer className="window-statusbar">
            <span>Chile · Disponible para proyectos</span>
            <span>LazerBlazer1.github.io</span>
          </footer>
        </main>

        <aside className="desktop-gadgets" aria-label="Gadgets">
          <div className="glass-gadget">
            <div className="gadget-head">Monitor de Skills</div>
            {skillsBarra.map((s) => (
              <div key={s.nombre} className="skill-meter">
                <div className="skill-meter-top">
                  <span>{s.nombre}</span>
                  <span>{s.pct}%</span>
                </div>
                <div className="win7-bar">
                  <div className="win7-bar-fill" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="glass-gadget">
            <div className="gadget-head">Windows Media Player</div>
            <div className="mini-wmp">

              <audio
                ref={audioRef}
                src="/aero/windfall.mp3"
                loop
                preload="auto"
                onError={() => setAudioError(true)}
              />
              <div className={`wmp-bars ${isPlaying ? 'active' : ''}`}>
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="wmp-song">♫ TheFatRat — Windfall</p>
              <button
                type="button"
                className="wmp-toggle"
                onClick={toggleAudio}
              >
                {isPlaying ? '❚❚ Pausar música' : '▶ Reproducir música'}
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '8px',
                }}
              >
                <span style={{ fontSize: '12px' }}>
                  {volumen === 0 ? '🔇' : '🔊'}
                </span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volumen}
                  aria-label="Volumen"
                  onChange={(e) => setVolumen(parseFloat(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: '#0284c7',
                    cursor: 'pointer',
                  }}
                />
              </div>

              {audioError && (
                <p style={{ fontSize: '10px', color: '#b91c1c', marginTop: '6px' }}>
                  No se encontró public/windfall.mp3
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* MODAL DE FICHA TÉCNICA DEL PROYECTO */}
      {proyectoModal && (
        <div className="modal-backdrop" onClick={() => setProyectoModal(null)}>
          <div className="aero-modal" onClick={(e) => e.stopPropagation()}>
            <div className="window-titlebar">
              <div className="titlebar-left">
                <span className="title-icon">📋</span>
                <span className="title-text">Propiedades: {proyectoModal.titulo}</span>
              </div>
              <button
                type="button"
                className="ctrl-btn close"
                onClick={() => setProyectoModal(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-header-info">
                <h3>{proyectoModal.titulo}</h3>
                <span className="win-badge">{proyectoModal.estado}</span>
              </div>
              <p className="aero-card-sub">{proyectoModal.subtitulo}</p>

              <div className="modal-section">
                <strong>Rol en el proyecto:</strong>
                <p>{proyectoModal.detalles.rol}</p>
              </div>

              <div className="modal-section">
                <strong>Arquitectura y flujo técnico:</strong>
                <p>{proyectoModal.detalles.arquitectura}</p>
              </div>

              <div className="modal-section">
                <strong>Implementación destacada:</strong>
                <ul>
                  {proyectoModal.detalles.puntosClave.map((punto) => (
                    <li key={punto}>{punto}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-footer">
                <div className="pills">
                  {proyectoModal.stack.map((t) => (
                    <span key={t} className="win-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="win-detail-btn"
                  onClick={() => setProyectoModal(null)}
                >
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {menuInicio && (
        <div className="os-start-menu" onClick={(e) => e.stopPropagation()}>
          <div className="start-menu-header">
            <div className="start-avatar">SC</div>
            <div>
              <strong>Sebastián Contreras</strong>
              <span>@LazerBlazer1</span>
            </div>
          </div>

          <div className="start-menu-body">
            <div className="start-col-white">
              <button type="button" onClick={() => irA('inicio')}>
                🏠 Inicio / Resumen
              </button>
              <button type="button" onClick={() => irA('proyectos')}>
                📂 Mis Proyectos
              </button>
              <button type="button" onClick={() => irA('stack')}>
                ⚙️ Stack Técnico
              </button>
              <hr />
              <a href="https://github.com/LazerBlazer1" target="_blank" rel="noreferrer">
                🌐 Perfil GitHub
              </a>
              <a href="mailto:tu-correo@ejemplo.com">✉️ Contactar por Correo</a>
            </div>

            <div className="start-col-blue">
              <span className="start-label">Ubicación</span>
              <p>Chile</p>
              <span className="start-label">Carrera</span>
              <p>Ing. Civil Informática</p>
              <span className="start-label">Estilo visual</span>
              <button
                type="button"
                className="switch-theme-mini"
                onClick={() => setEstiloOS(estiloOS === 'win7' ? 'xp' : 'win7')}
              >
                Cambiar a {estiloOS === 'win7' ? 'Windows XP' : 'Windows 7'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="os-taskbar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={`start-trigger ${menuInicio ? 'open' : ''}`}
          onClick={() => setMenuInicio(!menuInicio)}
        >
          {estiloOS === 'xp' ? (
            <>
              <span className="xp-flag">❖</span>
              <span className="xp-start-word">inicio</span>
            </>
          ) : (
            <span className="win7-orb">❖</span>
          )}
        </button>

        <div className="taskbar-middle">
          <button
            type="button"
            className="running-app-tab"
            onClick={() => setMaximizado(!maximizado)}
          >
            🪟 Portafolio — Sebastián Contreras
          </button>
        </div>

        <div className="taskbar-tray">
          <span title="Red conectada">🌐</span>
          <span title="Sonido">{isPlaying && volumen > 0 ? '🔊' : '🔈'}</span>
          <div className="tray-time">
            <span>{horaStr}</span>
            <span>{fechaStr}</span>
          </div>
        </div>
      </div>
    </div>
  );
}