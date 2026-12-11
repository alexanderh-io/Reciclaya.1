document.addEventListener('DOMContentLoaded', () => {
  const alternativasData = [
    {
      id: 1,
      nombre: 'Ciclovía Universitaria + Bicicleta',
      categoria: 'Cero emisiones',
      icono: 'BICI',
      emisionTexto: '0 g CO₂ / km',
      costoTexto: 'S/ 0 por viaje',
      costoNum: 0,
      ceroEmision: true,
      economico: true,
      largaDistancia: false,
      tiempoEstimado: '22 min (hasta 8 km)',
      beneficio: 'Elimina el 100% de emisiones de carbono y mejora la salud cardiovascular.',
      requisitos: ['Uso obligatorio de casco y luz trasera', 'Registro gratuito en cicloparqueadero del campus', 'Candado tipo U recomendado']
    },
    {
      id: 2,
      nombre: 'Bus Universitario / Corredor Verde',
      categoria: 'Transporte colectivo',
      icono: 'BUS',
      emisionTexto: '89 g CO₂ / km (compartido)',
      costoTexto: 'S/ 1.25 medio pasaje',
      costoNum: 1.25,
      ceroEmision: false,
      economico: true,
      largaDistancia: true,
      tiempoEstimado: '35 min (hasta 25 km)',
      beneficio: 'Reduce en un 65% las emisiones por persona frente al auto individual.',
      requisitos: ['Carné universitario vigente', 'Abordaje en paraderos autorizados', 'Horario continuo de 6:30 a.m. a 10:00 p.m.']
    },
    {
      id: 3,
      nombre: 'Auto Compartido Universitario (Carpool)',
      categoria: 'Movilidad colaborativa',
      icono: 'CARPOOL',
      emisionTexto: '45 g CO₂ / km por estudiante',
      costoTexto: 'S/ 3.50 combustible dividido',
      costoNum: 3.5,
      ceroEmision: false,
      economico: false,
      largaDistancia: true,
      tiempoEstimado: '25 min (rutas distritales)',
      beneficio: 'Saca hasta 3 autos particulares de circulación por cada viaje grupal.',
      requisitos: ['Mínimo 3 estudiantes por vehículo', 'Validación con correo institucional', 'Punto de encuentro en puerta principal']
    },
    {
      id: 4,
      nombre: 'Caminata Saludable (Última milla)',
      categoria: 'Cero emisiones',
      icono: 'A PIE',
      emisionTexto: '0 g CO₂ / km',
      costoTexto: 'S/ 0 por viaje',
      costoNum: 0,
      ceroEmision: true,
      economico: true,
      largaDistancia: false,
      tiempoEstimado: '15 min (radio 1.5 km)',
      beneficio: 'Cero impacto ambiental y cero congestión en los accesos al campus.',
      requisitos: ['Uso de senderos peatonales iluminados', 'Hidratación', 'Ideal para combinar con transporte público']
    }
  ];

  // ==========================================
  // NAVEGACIÓN ENTRE APARTADOS
  // ==========================================
  const navTabs = document.querySelectorAll('.nav-item[data-vista]');
  const paneles = document.querySelectorAll('.vista-panel');

  function activarVista(idVista) {
    navTabs.forEach(t => {
      const esActiva = t.dataset.vista === idVista;
      t.classList.toggle('activo', esActiva);
      t.setAttribute('aria-selected', String(esActiva));
    });
    paneles.forEach(p => {
      p.classList.toggle('activo', p.id === idVista);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => activarVista(tab.dataset.vista));
  });

  document.getElementById('btn-abrir-perfil').addEventListener('click', () => activarVista('vista-perfil'));

  document.querySelectorAll('[data-ir]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      activarVista(el.dataset.ir);
    });
  });

  // ==========================================
  // SEGMENTO 1: ALTERNATIVAS, FILTROS, DETALLE Y MAPA
  // ==========================================
  const listaContenedor = document.getElementById('lista-tarjetas-alternativas');
  const contadorAlt = document.getElementById('contador-alternativas');
  const inputBuscar = document.getElementById('input-buscar-alt');
  const btnBuscar = document.getElementById('btn-buscar-alt');
  const chkCero = document.getElementById('chk-cero-emision');
  const chkEco = document.getElementById('chk-economico');
  const chkLarga = document.getElementById('chk-larga-distancia');

  function renderizarAlternativas(lista) {
    listaContenedor.innerHTML = '';
    contadorAlt.textContent = `Mostrando ${lista.length} alternativa(s) ecológica(s)`;

    if (lista.length === 0) {
      listaContenedor.innerHTML = `<p style="padding: 18px; background: var(--color-superficie); border-radius: 10px;">No hay alternativas con los filtros actuales. Prueba desmarcando alguna casilla.</p>`;
      return;
    }

    lista.forEach(alt => {
      const card = document.createElement('article');
      card.className = 'tarjeta-empleo-horizontal';
      card.innerHTML = `
        <div class="caja-logo-empresa" aria-hidden="true">${alt.icono}</div>
        <div class="contenido-tarjeta-empleo">
          <span class="etiqueta-estado estado-activo">${alt.categoria}</span>
          <h3>${alt.nombre}</h3>
          <p class="meta-oferta">${alt.emisionTexto} • ${alt.costoTexto} • ${alt.tiempoEstimado}</p>
          <p>${alt.beneficio}</p>
          <div class="acciones-tarjeta">
            <button type="button" class="btn btn-secundario btn-detalle-alt" data-id="${alt.id}">Ver detalle</button>
          </div>
        </div>
      `;
      listaContenedor.appendChild(card);
    });

    document.querySelectorAll('.btn-detalle-alt').forEach(btn => {
      btn.addEventListener('click', () => abrirModalAlternativa(Number(btn.dataset.id)));
    });
  }

  function filtrarAlternativas() {
    const q = inputBuscar.value.toLowerCase().trim();
    const filtradas = alternativasData.filter(a => {
      const matchTexto = a.nombre.toLowerCase().includes(q) || a.beneficio.toLowerCase().includes(q);
      const matchCero = !chkCero.checked || a.ceroEmision;
      const matchEco = !chkEco.checked || a.economico;
      const matchLarga = !chkLarga.checked || a.largaDistancia;
      return matchTexto && matchCero && matchEco && matchLarga;
    });
    renderizarAlternativas(filtradas);
  }

  btnBuscar.addEventListener('click', filtrarAlternativas);
  inputBuscar.addEventListener('input', filtrarAlternativas);
  [chkCero, chkEco, chkLarga].forEach(c => c.addEventListener('change', filtrarAlternativas));
  renderizarAlternativas(alternativasData);

  // Mapa interactivo y guía al costado (Bicicleta, Bus, Auto)
  const guiasMapa = {
    bicicleta: {
      titulo: 'Guía de uso: Bicicleta / Ciclovía',
      items: [
        '<strong>Carril exclusivo:</strong> Usa la ciclovía universitaria señalizada en verde claro.',
        '<strong>Impacto:</strong> 0 g de CO₂ emitidos y ahorro del 100% en pasajes.',
        '<strong>Seguridad:</strong> Utiliza casco, luces reflectantes y estaciona en los racks de Puerta 2.'
      ]
    },
    bus: {
      titulo: 'Guía de uso: Bus Universitario / Corredor',
      items: [
        '<strong>Paraderos oficiales:</strong> Aborda únicamente en los puntos señalizados con el emblema verde oscuro.',
        '<strong>Impacto:</strong> Reduce en 65% las emisiones frente al auto particular.',
        '<strong>Recomendación:</strong> Ten listo tu carné universitario para tarifa estudiantil.'
      ]
    },
    auto: {
      titulo: 'Guía de uso: Manejo responsable de Auto',
      items: [
        '<strong>Evita viajar solo:</strong> Activa el modo Carpool llevando al menos 2 compañeros.',
        '<strong>Impacto:</strong> El auto individual es el mayor emisor de CO₂ en el campus.',
        '<strong>Conducción eco:</strong> Mantén velocidad constante y apaga el motor en esperas mayores a 1 minuto.'
      ]
    }
  };

  const botonesModoMapa = document.querySelectorAll('.btn-modo-mapa');
  const guiaCostado = document.getElementById('guia-uso-mapa');

  botonesModoMapa.forEach(btn => {
    btn.addEventListener('click', () => {
      botonesModoMapa.forEach(b => {
        b.className = 'btn btn-borde btn-modo-mapa';
      });
      btn.className = 'btn btn-secundario btn-modo-mapa activo';

      const modo = btn.dataset.modo;
      const info = guiasMapa[modo];
      guiaCostado.innerHTML = `
        <h3>${info.titulo}</h3>
        <ul class="lista-guia-mapa">
          ${info.items.map(li => `<li>${li}</li>`).join('')}
        </ul>
      `;

      // Resaltar ruta correspondiente en el SVG
      document.getElementById('ruta-svg-bicicleta').setAttribute('stroke-width', modo === 'bicicleta' ? '8' : '3');
      document.getElementById('ruta-svg-bus').setAttribute('stroke-width', modo === 'bus' ? '8' : '3');
      document.getElementById('ruta-svg-auto').setAttribute('stroke-width', modo === 'auto' ? '8' : '3');
    });
  });

  // Modal de detalle de alternativa
  const modal = document.getElementById('modal-detalle-alt');
  const modalTitulo = document.getElementById('modal-titulo-alt');
  const modalCat = document.getElementById('modal-categoria-alt');
  const modalCuerpo = document.getElementById('modal-cuerpo-alt');

  function abrirModalAlternativa(id) {
    const alt = alternativasData.find(a => a.id === id);
    if (!alt) return;
    modalCat.textContent = `${alt.categoria} • ${alt.tiempoEstimado}`;
    modalTitulo.textContent = alt.nombre;
    modalCuerpo.innerHTML = `
      <p style="margin-bottom: 10px;"><strong>Emisiones:</strong> ${alt.emisionTexto} | <strong>Costo:</strong> ${alt.costoTexto}</p>
      <p style="margin-bottom: 12px;">${alt.beneficio}</p>
      <p style="margin-bottom: 6px;"><strong>Recomendaciones de uso:</strong></p>
      <ul style="padding-left: 20px;">
        ${alt.requisitos.map(r => `<li>${r}</li>`).join('')}
      </ul>
    `;
    modal.classList.add('abierto');
  }

  function cerrarModal() {
    modal.classList.remove('abierto');
  }

  document.getElementById('btn-cerrar-modal-alt').addEventListener('click', cerrarModal);
  document.getElementById('btn-cancelar-modal-alt').addEventListener('click', cerrarModal);
  document.getElementById('btn-adoptar-alternativa').addEventListener('click', () => {
    alert('¡Alternativa añadida a tu plan semanal sostenible en ECOHUELLA Perú!');
    cerrarModal();
  });

  // ==========================================
  // SEGMENTO 2: VER DAÑO (CÁLCULO CO2 + UNIDADES)
  // ==========================================
  const calcTransporte = document.getElementById('calc-transporte');
  const calcKm = document.getElementById('calc-km');
  const calcDias = document.getElementById('calc-dias');
  const calcUnidad = document.getElementById('calc-unidad');

  function formatearUnidadCO2(kgValor, unidad) {
    if (unidad === 'g') {
      return `${Math.round(kgValor * 1000).toLocaleString('es-PE')} g CO₂`;
    }
    if (unidad === 'ton') {
      return `${(kgValor / 1000).toFixed(4)} t CO₂`;
    }
    return `${kgValor.toFixed(2)} kg CO₂`;
  }

  function actualizarCalculoCO2() {
    const factor = parseFloat(calcTransporte.value);
    const km = Math.max(0, parseFloat(calcKm.value) || 0);
    const dias = parseInt(calcDias.value, 10);
    const unidad = calcUnidad.value;

    const semanalKg = factor * km * dias;
    const mensualKg = semanalKg * 4;
    const cicloKg = semanalKg * 16;

    document.getElementById('res-co2-semana').textContent = formatearUnidadCO2(semanalKg, unidad);
    document.getElementById('res-co2-mes').textContent = formatearUnidadCO2(mensualKg, unidad);
    document.getElementById('res-co2-ciclo').textContent = formatearUnidadCO2(cicloKg, unidad);

    const arboles = Math.max(1, Math.ceil(cicloKg / 20));
    document.getElementById('equivalencia-arboles-ia').innerHTML = semanalKg === 0
      ? `¡Excelente! Tu traslado actual genera <strong>0 emisiones</strong>. Estás ayudando directamente a mantener limpio el aire del campus.`
      : `Se necesitan aproximadamente <strong>${arboles} árbol(es) adulto(s)</strong> trabajando todo un año para absorber los <strong>${cicloKg.toFixed(1)} kg de CO₂</strong> de tu ciclo académico.`;

    const recTexto = document.getElementById('texto-recomendacion-dano');
    if (semanalKg === 0) {
      recTexto.textContent = 'Mantén este hábito sostenible. Puedes registrar tus kilómetros en tu Perfil para sumar puntos verdes universitarios.';
    } else if (semanalKg > 8) {
      recTexto.textContent = 'Nivel de emisión alto: Te recomendamos migrar al menos 3 días a Bus Universitario o compartir tu auto con 2 compañeros para reducir tu huella a menos de la mitad.';
    } else {
      recTexto.textContent = 'Nivel de emisión moderado: Combinar tu ruta actual con bicicleta o caminata en tramos cortos llevará tu impacto casi a cero.';
    }
  }

  [calcTransporte, calcKm, calcDias, calcUnidad].forEach(el => {
    el.addEventListener('input', actualizarCalculoCO2);
    el.addEventListener('change', actualizarCalculoCO2);
  });
  actualizarCalculoCO2();

  // ==========================================
  // SEGMENTO 3: COMPARAR ALTERNATIVAS + IA SEGÚN POSIBILIDADES
  // ==========================================
  const selAlt1 = document.getElementById('select-alt-1');
  const selAlt2 = document.getElementById('select-alt-2');
  const datosAlt1 = document.getElementById('datos-alt-1');
  const datosAlt2 = document.getElementById('datos-alt-2');
  const resIAComparar = document.getElementById('resultado-ia-comparar-alt');

  const posPresupuesto = document.getElementById('pos-presupuesto');
  const posDistancia = document.getElementById('pos-distancia');
  const posBicicleta = document.getElementById('pos-bicicleta');

  alternativasData.forEach((a, i) => {
    selAlt1.add(new Option(a.nombre, a.id, i === 0, i === 0));
    selAlt2.add(new Option(a.nombre, a.id, i === 1, i === 1));
  });

  function renderComparadorAlternativas() {
    const a1 = alternativasData.find(a => a.id === Number(selAlt1.value));
    const a2 = alternativasData.find(a => a.id === Number(selAlt2.value));
    if (!a1 || !a2) return;

    datosAlt1.innerHTML = `
      <div class="fila-spec"><span>Emisiones</span><strong>${a1.emisionTexto}</strong></div>
      <div class="fila-spec"><span>Costo</span><strong>${a1.costoTexto}</strong></div>
      <div class="fila-spec"><span>Tiempo</span><strong>${a1.tiempoEstimado}</strong></div>
    `;

    datosAlt2.innerHTML = `
      <div class="fila-spec"><span>Emisiones</span><strong>${a2.emisionTexto}</strong></div>
      <div class="fila-spec"><span>Costo</span><strong>${a2.costoTexto}</strong></div>
      <div class="fila-spec"><span>Tiempo</span><strong>${a2.tiempoEstimado}</strong></div>
    `;

    let consejo = '';
    if (posDistancia.checked) {
      consejo = `Como vives a más de 10 km, la IA recomienda <strong>Bus Universitario</strong> o <strong>Auto Compartido</strong> para cuidar tu energía y reducir emisiones por pasajero.`;
    } else if (posBicicleta.checked && posPresupuesto.checked) {
      consejo = `Al tener bicicleta propia y buscar ahorro, la opción ideal entre <strong>${a1.nombre}</strong> y <strong>${a2.nombre}</strong> es <strong>Ciclovía Universitaria (S/ 0 y 0 g CO₂)</strong>.`;
    } else {
      consejo = `Según tus posibilidades marcadas, prioriza la alternativa con menor emisión por kilómetro (<strong>${a1.costoNum <= a2.costoNum ? a1.nombre : a2.nombre}</strong>) para equilibrar tu economía y el cuidado ambiental.`;
    }

    resIAComparar.innerHTML = `<p>${consejo}</p>`;
  }

  [selAlt1, selAlt2, posPresupuesto, posDistancia, posBicicleta].forEach(el => {
    el.addEventListener('change', renderComparadorAlternativas);
  });
  renderComparadorAlternativas();

  // ==========================================
  // SEGMENTO 4: ACCESIBILIDAD, METAS Y VALIDACIÓN EN TIEMPO REAL
  // ==========================================
  const botonesTamano = document.querySelectorAll('.btn-tamano-texto');
  const estadoAcc = document.getElementById('estado-accesibilidad');

  botonesTamano.forEach(btn => {
    btn.addEventListener('click', () => {
      botonesTamano.forEach(b => { b.className = 'btn btn-borde btn-tamano-texto'; });
      btn.className = 'btn btn-secundario btn-tamano-texto';
      const escala = btn.dataset.escala;
      document.documentElement.style.fontSize = escala;
      estadoAcc.textContent = `Tamaño actual: ${btn.textContent} (${escala})`;
    });
  });

  // Metas y objetivos
  const selectMeta = document.getElementById('meta-mensual-select');
  selectMeta.addEventListener('change', () => {
    const objetivo = Number(selectMeta.value);
    const actual = 18;
    const pct = Math.min(100, Math.round((actual / objetivo) * 100));
    document.getElementById('porcentaje-meta-texto').textContent = `${actual} / ${objetivo} kg CO₂ (${pct}%)`;
    document.getElementById('barra-progreso-meta').style.width = `${pct}%`;
  });

  // Tabs Login / Registro
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const tabReg = document.getElementById('tab-modo-registro');
  const tabLog = document.getElementById('tab-modo-login');
  const formReg = document.getElementById('form-registro');
  const formLog = document.getElementById('form-login');

  tabReg.addEventListener('click', () => {
    formReg.style.display = 'flex';
    formLog.style.display = 'none';
    tabReg.className = 'btn btn-secundario';
    tabLog.className = 'btn btn-borde';
  });

  tabLog.addEventListener('click', () => {
    formReg.style.display = 'none';
    formLog.style.display = 'flex';
    tabLog.className = 'btn btn-secundario';
    tabReg.className = 'btn btn-borde';
  });

  // Validación preventiva en vivo antes de Enter
  const regNombre = document.getElementById('reg-nombre');
  const regEmail = document.getElementById('reg-email');
  const regPass = document.getElementById('reg-pass');
  const medidorRelleno = document.getElementById('medidor-relleno');
  const estadoSeguridad = document.getElementById('estado-seguridad-pass');

  function validarPassEnVivo() {
    const val = regPass.value;
    const okLen = val.length >= 8;
    const okMay = /[A-Z]/.test(val);
    const okNum = /[0-9]/.test(val);

    document.getElementById('item-req-len').className = okLen ? 'req-ok' : 'req-pendiente';
    document.getElementById('item-req-len').textContent = okLen ? '✓ Mínimo 8 caracteres' : '✗ Falta: Mínimo 8 caracteres';

    document.getElementById('item-req-may').className = okMay ? 'req-ok' : 'req-pendiente';
    document.getElementById('item-req-may').textContent = okMay ? '✓ Al menos 1 letra mayúscula' : '✗ Falta: Al menos 1 letra mayúscula';

    document.getElementById('item-req-num').className = okNum ? 'req-ok' : 'req-pendiente';
    document.getElementById('item-req-num').textContent = okNum ? '✓ Al menos 1 número' : '✗ Falta: Al menos 1 número';

    const puntos = [okLen, okMay, okNum].filter(Boolean).length;
    if (val.length === 0) {
      medidorRelleno.style.width = '0%';
      estadoSeguridad.textContent = 'Estado: Escribe una contraseña para verificar seguridad';
      estadoSeguridad.style.color = 'var(--texto-secundario)';
    } else if (puntos === 1) {
      medidorRelleno.style.width = '33%';
      medidorRelleno.style.backgroundColor = 'var(--estado-error)';
      estadoSeguridad.textContent = 'Contraseña débil: aún faltan requisitos.';
      estadoSeguridad.style.color = 'var(--estado-error)';
    } else if (puntos === 2) {
      medidorRelleno.style.width = '66%';
      medidorRelleno.style.backgroundColor = 'var(--estado-alerta)';
      estadoSeguridad.textContent = 'Contraseña media: falta 1 requisito para ser segura.';
      estadoSeguridad.style.color = 'var(--estado-alerta)';
    } else {
      medidorRelleno.style.width = '100%';
      medidorRelleno.style.backgroundColor = 'var(--estado-exito)';
      estadoSeguridad.textContent = '✓ Contraseña segura: cumple todos los estándares.';
      estadoSeguridad.style.color = 'var(--estado-exito)';
    }
    return puntos === 3;
  }

  regNombre.addEventListener('input', () => {
    const fb = document.getElementById('feedback-reg-nombre');
    const ok = regNombre.value.trim().length >= 3;
    fb.textContent = ok ? '✓ Nombre válido' : 'Falta: Mínimo 3 letras.';
    fb.style.color = ok ? 'var(--estado-exito)' : 'var(--estado-alerta)';
  });

  regEmail.addEventListener('input', () => {
    const fb = document.getElementById('feedback-reg-email');
    const ok = regexCorreo.test(regEmail.value.trim());
    fb.textContent = ok ? '✓ Correo válido' : 'Falta: Incluye @ y dominio válido.';
    fb.style.color = ok ? 'var(--estado-exito)' : 'var(--estado-alerta)';
  });

  regPass.addEventListener('input', validarPassEnVivo);

  formReg.addEventListener('submit', (e) => {
    e.preventDefault();
    const alerta = document.getElementById('mensaje-global-registro');
    if (regNombre.value.trim().length < 3 || !regexCorreo.test(regEmail.value.trim()) || !validarPassEnVivo()) {
      alerta.className = 'alerta-estado alerta-error visible';
      alerta.textContent = 'Revisa los requisitos marcados antes de registrar tu perfil.';
      return;
    }
    const compartir = document.querySelector('input[name="compartir-info"]:checked').value;
    const primerNombre = regNombre.value.trim().split(' ')[0];
    document.getElementById('nombre-perfil-header').textContent = primerNombre;
    document.getElementById('avatar-inicial').textContent = primerNombre.charAt(0).toUpperCase();
    alerta.className = 'alerta-estado alerta-exito visible';
    alerta.textContent = `✓ Perfil guardado (Compartir datos: ${compartir.toUpperCase()}).`;
  });

  // Login en vivo
  const loginEmail = document.getElementById('login-email');
  const loginPass = document.getElementById('login-pass');

  loginEmail.addEventListener('input', () => {
    const fb = document.getElementById('feedback-login-email');
    const ok = regexCorreo.test(loginEmail.value.trim());
    fb.textContent = ok ? '✓ Correo válido' : 'Falta: Formato de correo válido.';
    fb.style.color = ok ? 'var(--estado-exito)' : 'var(--estado-alerta)';
  });

  loginPass.addEventListener('input', () => {
    const fb = document.getElementById('feedback-login-pass');
    const ok = loginPass.value.length >= 8;
    fb.textContent = ok ? '✓ Longitud válida' : `Falta: Mínimo 8 caracteres (${loginPass.value.length}/8).`;
    fb.style.color = ok ? 'var(--estado-exito)' : 'var(--estado-alerta)';
  });

  formLog.addEventListener('submit', (e) => {
    e.preventDefault();
    const alerta = document.getElementById('mensaje-global-login');
    if (!regexCorreo.test(loginEmail.value.trim()) || loginPass.value.length < 8) {
      alerta.className = 'alerta-estado alerta-error visible';
      alerta.textContent = 'Completa un correo válido y contraseña de al menos 8 caracteres.';
      return;
    }
    const alias = loginEmail.value.split('@')[0];
    const nombreCap = alias.charAt(0).toUpperCase() + alias.slice(1);
    document.getElementById('nombre-perfil-header').textContent = nombreCap;
    document.getElementById('avatar-inicial').textContent = nombreCap.charAt(0);
    alerta.className = 'alerta-estado alerta-exito visible';
    alerta.textContent = '✓ Sesión iniciada correctamente.';
  });

  // Formulario estándar inferior: Contáctanos
  document.getElementById('form-contacto-estandar').addEventListener('submit', (e) => {
    e.preventDefault();
    const correo = document.getElementById('contacto-correo').value.trim();
    const msg = document.getElementById('contacto-mensaje').value.trim();
    const fb = document.getElementById('feedback-contacto-estandar');

    if (!regexCorreo.test(correo) || msg.length < 6) {
      fb.textContent = 'Ingresa un correo válido y un mensaje de al menos 6 caracteres.';
      fb.style.color = 'var(--estado-error)';
      return;
    }
    fb.textContent = '✓ Mensaje enviado al equipo universitario de ECOHUELLA Perú.';
    fb.style.color = 'var(--estado-exito)';
    e.target.reset();
  });

  document.getElementById('btn-notificaciones').addEventListener('click', () => {
    alert('Alerta ECOHUELLA Perú: Hoy es Día Sin Auto en el campus. ¡Usa la ciclovía o el bus universitario!');
  });
});