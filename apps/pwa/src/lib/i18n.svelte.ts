export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  es: {
    'app.title': 'firmar.ec — app',
    'hero.eyebrow': 'Firma electrónica · Ecuador',
    'hero.title': 'Firma y verifica PDFs con tu certificado electrónico .p12.',
    'hero.lead':
      '100% en tu navegador. Tu llave nunca sale de tu dispositivo. Open source. Cumple LOPDP por diseño.',
    'hero.cta_primary': 'Verificar PDF',
    'hero.cta_secondary': 'Firmar PDF',
    'hero.cta_tertiary': 'Sitio institucional',
    'footer.description':
      'PWA pública ecuatoriana de firma y verificación de PDFs. Open source. Cumple LOPDP por diseño.',
    'footer.project': 'Proyecto',
    'footer.privacy_heading': 'Privacidad',
    'footer.licencia': 'AGPL-3.0',
    'home.title': '¿Qué quieres hacer?',
    'home.firmar': 'Firmar un PDF',
    'home.lote': '¿Tienes varios? Fírmalos todos de una vez',
    'home.lote_desc':
      'Firma hasta 50 PDFs con el mismo .p12 y descarga un ZIP. 100% en tu navegador.',
    'home.verificar': 'Verificar un PDF',
    'home.verificar_desc':
      'Comprueba si un PDF firmado es auténtico, quién lo firmó y si ha sido modificado.',
    'home.firmar_desc':
      'Firma un PDF con tu certificado electrónico .p12 (ECI ARCOTEL). Tu llave privada nunca sale de tu navegador.',
    'home.sri_anchor':
      'Firma documentos para tus trámites del SRI en gob.ec sin que tu PDF salga del navegador.',
    'home.aces_count': 'Compatible con las 17 ACEs ARCOTEL acreditadas en Ecuador.',
    'home.sri_link': 'Ver los 13 trámites del SRI en gob.ec',
    'verificar.title': 'Verificar firma',
    'verificar.subtitle': 'Todo se procesa en tu navegador. Tu PDF nunca se sube a un servidor.',
    'verificar.dropzone': 'Arrastra un PDF firmado aquí o',
    'verificar.dropzone_pick': 'selecciona un archivo',
    'verificar.dropzone_aria': 'Zona para soltar o seleccionar un PDF firmado',
    'verificar.dropzone_hint': 'PDF · máximo 50 MB',
    'verificar.processing': 'Verificando localmente…',
    'verificar.no_signature': 'Este PDF no contiene una firma electrónica.',
    'verificar.valid': 'Firma válida',
    'verificar.valid_summary': 'La firma es auténtica y el documento no ha sido modificado.',
    'verificar.warning': 'Firma válida con advertencias',
    'verificar.warning_unproven_time': 'Fecha de firma no demostrada',
    'verificar.warning_summary_revoked_after':
      'El certificado del firmante fue revocado después de la fecha probada de la firma. La firma era válida cuando se selló.',
    'verificar.warning_summary_revocation_unchecked':
      'No se pudo terminar de comprobar si el certificado del firmante fue revocado. La firma no se da por válida sin esa comprobación.',
    'verificar.warning_summary_unproven_time':
      'La cadena de certificados no es válida hoy y ningún sello de tiempo prueba cuándo se firmó. Solo sería válida en la fecha que declara el propio firmante, que no puede comprobarse.',
    'verificar.warning_summary':
      'La firma es criptográficamente válida pero hay aspectos que debes revisar.',
    'verificar.invalid': 'Firma inválida',
    'verificar.invalid_summary':
      'La firma no es válida o el documento fue modificado tras la firma.',
    'verificar.invalid_summary_untrusted_root':
      'El certificado del firmante no proviene de una ACE acreditada por ARCOTEL. La firma es criptográficamente correcta pero el emisor no está reconocido en Ecuador.',
    'verificar.invalid_summary_chain_incomplete':
      'No pudimos completar la cadena de confianza de este certificado: puede faltar una autoridad certificadora intermedia que esta versión de firmar.ec todavía no reconoce, o el certificado no proviene de una entidad acreditada por ARCOTEL. Si crees que esto es un error, actualiza la aplicación.',
    'verificar.invalid_summary_revoked':
      'El certificado del firmante fue revocado por la ACE emisora antes o en el momento de la firma.',
    'verificar.invalid_summary_key_usage':
      'El certificado del firmante no está autorizado para firmar documentos: su uso de clave no incluye firma digital ni no repudio.',
    'verificar.invalid_summary_cert_not_valid':
      'El certificado del firmante no estaba vigente en la fecha de la firma (caducado o todavía no emitido).',
    'verificar.invalid_summary_hash_mismatch':
      'El hash del documento no coincide con el de la firma — el contenido del PDF fue alterado tras firmar.',
    'verificar.invalid_summary_bad_signature':
      'La firma criptográfica del documento no se valida con la llave pública del firmante.',
    'verificar.no_signature_summary': 'No se detectó ningún campo de firma PAdES en este PDF.',
    'verificar.detail': 'Ver detalle técnico',
    'verificar.detail_hide': 'Ocultar detalle técnico',
    'verificar.download_report': 'Descargar reporte PDF',
    'verificar.reset': 'Verificar otro PDF',
    'verificar.error_title': 'Error al verificar',
    'verificar.error_too_large': 'El archivo supera 50 MB. Reduce su tamaño antes de verificar.',
    'verificar.error_not_pdf': 'Solo se aceptan archivos PDF (.pdf).',
    'verificar.error_read': 'No se pudo leer el archivo.',
    'verificar.demo_banner_title': 'Verificación en modo demostración',
    'verificar.demo_banner_body':
      '8 de 8 ACEs ARCOTEL activas tienen raíz real cargada (Eclipsoft, Uanataca, ArgosData, Datil, BCE, Security Data, ANFAC, Judicatura iCert-EC). Registro Civil no se cuenta como ACE independiente: sus funcionarios firman con certs emitidos por BCE y Security Data (delegación confirmada por resolución 009-DIGERCIC-2025). Otras 8 ACEs listadas por ARCOTEL no se cuentan por no tener operación pública activa.',
    'validar_cert.title': 'Validar certificado',
    'validar_cert.subtitle':
      'Sube tu certificado .p12/.pfx y verifica su titular, vigencia y si proviene de una ACE acreditada por ARCOTEL. Todo se procesa en tu navegador; la llave privada nunca sale de tu dispositivo.',
    'validar_cert.pin_label': 'Contraseña del certificado',
    'validar_cert.submit': 'Validar certificado',
    'validar_cert.reset': 'Validar otro certificado',
    'validar_cert.field_titular': 'Titular',
    'validar_cert.field_nombres': 'Nombres',
    'validar_cert.field_apellidos': 'Apellidos',
    'validar_cert.field_cedula': 'Cédula',
    'validar_cert.field_ruc': 'RUC',
    'validar_cert.field_ruc_empresa': 'RUC de la empresa',
    'validar_cert.field_razon_social': 'Razón social',
    'validar_cert.field_cargo': 'Cargo',
    'validar_cert.field_emisor': 'Emisor (ACE)',
    'validar_cert.field_serie': 'Número de serie',
    'validar_cert.field_desde': 'Válido desde',
    'validar_cert.field_hasta': 'Válido hasta',
    'validar_cert.field_estado': 'Estado',
    'validar_cert.field_expirado': 'Expirado',
    'validar_cert.field_revocado': 'Revocado',
    'validar_cert.revoked_unknown': 'No verificable',
    'validar_cert.revoked_unchecked': 'No verificado',
    'validar_cert.field_cadena': 'Cadena de confianza',
    'common.yes': 'SÍ',
    'common.no': 'NO',
    'validar_cert.status_valid': 'Vigente',
    'validar_cert.status_expired': 'Expirado',
    'validar_cert.status_not_yet': 'Aún no válido',
    'validar_cert.chain_trusted': 'Válida — encadena a una ACE acreditada por ARCOTEL',
    'validar_cert.chain_untrusted': 'Raíz no acreditada por ARCOTEL',
    'validar_cert.not_accredited':
      'Este certificado no encadena con ninguna ACE acreditada por ARCOTEL en la TSL-EC. El certificado se leyó correctamente, pero su emisor no está reconocido como entidad de certificación en Ecuador.',
    'validar_cert.error_pin': 'La contraseña no coincide con el certificado. Vuelve a intentarlo.',
    'validar_cert.error_parse':
      'No se pudo leer el certificado. Verifica que el archivo .p12/.pfx no esté dañado.',
    'verify.handoff_loading': 'Cargando PDF para verificar…',
    'progress.parse': 'Analizando estructura del PDF',
    'progress.scan': 'Buscando firmas en el documento',
    'progress.cms': 'Decodificando firma CMS',
    'progress.integrity': 'Verificando integridad del documento',
    'progress.sig': 'Validando firma criptográfica',
    'progress.tsa': 'Verificando sello de tiempo',
    'progress.path': 'Construyendo cadena de confianza',
    'progress.chain': 'Construyendo cadena de confianza',
    'progress.ocsp': 'Consultando estado del certificado',
    'progress.ltv': 'Validando a largo plazo (LTV) — puede tardar',
    'progress.verify': 'Verificando firma',
    'detail.title': 'Detalle técnico',
    'detail.signer': 'Firmante',
    'detail.signer_cn': 'Nombre común (CN)',
    'detail.signer_o': 'Organización (O)',
    'detail.signer_ou': 'Unidad organizativa (OU)',
    'detail.signer_serial': 'Cédula / RUC',
    'detail.issuer': 'Emisor',
    'detail.issuer_cn': 'CN del emisor',
    'detail.issuer_o': 'AC raíz',
    'detail.validity': 'Validez del certificado',
    'detail.valid_from': 'Desde',
    'detail.valid_until': 'Hasta',
    'detail.signature': 'Firma',
    'detail.profile': 'Perfil PAdES',
    'detail.digest_algo': 'Algoritmo de hash',
    'detail.sig_algo': 'Algoritmo de firma',
    'detail.signing_time': 'Hora declarada de firma',
    'detail.timestamp_time': 'Hora del TSA',
    'detail.reason': 'Motivo',
    'detail.location': 'Ubicación',
    'detail.contact': 'Contacto',
    'detail.integrity': 'Integridad',
    'detail.digest_match': 'Hash del documento coincide',
    'detail.digest_match_yes': 'Sí (intacto)',
    'detail.digest_match_no': 'No (alterado)',
    'detail.incremental': 'Modificaciones tras la firma',
    'detail.incremental_yes': 'Sí (bytes añadidos)',
    'detail.incremental_no': 'No',
    'detail.covered_bytes': 'Bytes cubiertos',
    'detail.total_bytes': 'Bytes totales',
    'detail.fingerprint': 'Huella SHA-256 del certificado',
    'detail.matched_root': 'Raíz de confianza',
    'detail.ocsp': 'OCSP',
    'detail.ocsp_status': 'Estado',
    'detail.ocsp_source': 'Origen',
    'detail.ocsp_checked_at': 'Consultado en',
    'detail.ocsp_revoked_at': 'Revocado en',
    'detail.ocsp_reason': 'Razón',
    'detail.ocsp_good': 'Vigente',
    'detail.ocsp_revoked': 'Revocado',
    'detail.ocsp_unknown': 'Desconocido',
    'detail.ocsp_not_checked': 'No consultado',
    'detail.ocsp_source_live': 'En vivo',
    'detail.ocsp_source_cached': 'Cacheado',
    'detail.ocsp_source_embedded': 'Embebido',
    'detail.ocsp_source_none': 'Sin consulta',
    'detail.warnings': 'Advertencias',
    'detail.engine_version': 'Versión del motor',
    'detail.verified_at': 'Verificado a las',
    'detail.engine_error': 'Error interno',
    'detail.none': '—',
    'paranoia.title': 'Modo paranoia',
    'paranoia.description': 'Verifica tú mismo que tu llave privada nunca sale del navegador.',
    'paranoia.bundle_hash': 'Hash del bundle activo',
    'paranoia.advanced_warning':
      'Vista técnica avanzada — para usuarios que entienden CMS, ASN.1 y PKI.',
    'paranoia.dropzone_hint': 'Suelta un PDF firmado para inspeccionar su estructura cruda.',
    'paranoia.section_summary': 'Resumen',
    'paranoia.section_cms': 'CMS SignedData (decodificado)',
    'paranoia.section_chain': 'Cadena de certificados (PEM)',
    'paranoia.section_signed_attrs': 'signedAttrs (DER hex)',
    'paranoia.section_ocsp': 'Respuesta OCSP cruda',
    'paranoia.empty': 'Sin datos disponibles para esta sección.',
    'paranoia.copy': 'Copiar',
    'paranoia.copied': 'Copiado',
    'notfound.title': 'No encontramos esta página',
    'notfound.body':
      'La dirección no corresponde a ninguna pantalla de la app. Puede que el enlace esté mal escrito o que sea antiguo.',
    'notfound.path_label': 'Dirección intentada',
    'notfound.cta_home': 'Ir al inicio',
    'about.title': 'Acerca',
    'about.intro':
      'firmar.ec es una PWA pública ecuatoriana de firma y verificación de PDFs, sin fines de lucro, operada por IDK Manager.',
    'about.version': 'Versión',
    'about.more_info': 'Más información',
    'about.license': 'Licencia',
    'about.report_issue': 'Reportar problema',
    'about.bundle_hash': 'Hash del bundle activo',
    'about.aces_title': 'Compatibilidad legal',
    'about.aces_body':
      'Compatible con las 17 entidades de certificación electrónica acreditadas por ARCOTEL en Ecuador. Apto para los 13 trámites del SRI vía gob.ec.',
    'about.aces_link_arcotel': 'Listado oficial ARCOTEL',
    'about.aces_link_sri': 'Trámites SRI en gob.ec',
    'theme.toggle': 'Cambiar tema',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'theme.system': 'Sistema',
    'lang.switch': 'Cambiar idioma',
    'lang.switch_to': 'Cambiar a inglés',
    'nav.home': 'Inicio',
    'nav.verificar': 'Verificar',
    'nav.firmar': 'Firmar',
    'nav.firmar_facil': 'Firmar Fácil',
    'nav.validar_cert': 'Validar certificado',
    'nav.paranoia': 'Paranoia',
    'nav.about': 'Acerca',
    'nav.more': 'Más',
    'nav.menu': 'Menú',
    'nav.menu_open': 'Abrir menú',
    'nav.menu_close': 'Cerrar menú',
    'a11y.skip_to_content': 'Saltar al contenido',
    'verificar.dismiss_demo': 'Cerrar aviso',
    'error.title_pick': 'No pudimos abrir ese archivo',
    'error.title_engine': 'Error al verificar',
    'error.engine_PARSE_ERROR':
      'No pudimos leer la estructura del PDF. Puede estar corrupto o no ser un documento válido.',
    'error.engine_INVALID_PDF': 'Este archivo no parece un PDF válido.',
    'error.engine_NO_SIGNATURE_FIELD': 'No se encontró un campo de firma PAdES en este PDF.',
    'error.engine_TIMEOUT':
      'La verificación no respondió. Suele resolverse recargando la página para actualizar a la última versión (cierra y reabre la app si está instalada).',
    'error.engine_DAMAGED':
      'El documento parece estar incompleto o dañado: la firma cubre más bytes de los que tiene el archivo. Suele pasar cuando la descarga se interrumpió o el archivo se truncó al copiarlo. Vuelve a descargar el PDF original y verifícalo de nuevo.',
    'error.engine_UNKNOWN': 'Ocurrió un error inesperado durante la verificación.',
    'error.engine_show_technical': 'Mostrar detalle técnico',

    // ── F3 wizard (Sprint B adendum) ─────────────────────────────────
    'firmar.title': 'Firmar PDF',
    'firmar.back': 'Atrás',
    'firmar.next': 'Continuar',
    'firmar.skip': 'Saltar',
    'firmar.cancel': 'Cancelar',
    'firmar.step_of': 'Paso {n} de {total}',

    'firmar.step1.title': 'Sube tu PDF',
    'firmar.step1.subtitle': 'Tu PDF nunca sale de tu dispositivo.',
    'firmar.try_guided': '¿Prefieres que te guíe paso a paso con voz? Usa Firmar Fácil',
    'firmar.step1.dropzone_mobile': 'Toca para elegir un PDF',
    'firmar.step1.dropzone_desktop': 'Arrastra un PDF aquí o haz clic para elegir',
    'firmar.step1.hint': 'PDF · máximo 50 MB',
    'firmar.step1.preflight_signatures': 'Detectamos {n} firma(s) previa(s) en este PDF.',

    'firmar.step2.title': 'Coloca tu cuadro de firma',
    'firmar.step2.auto_searching': 'Buscando el mejor sitio para tu firma…',
    'firmar.step2.subtitle_mobile': 'Toca para colocar · arrastra para mover',
    'firmar.step2.subtitle_desktop': 'Arrastra para mover · esquina para redimensionar',
    'firmar.step2.page_label': 'Página',
    'firmar.step2.page_of': 'de {total}',
    'firmar.step2.size_label': 'Tamaño',
    'firmar.step2.size.compact': 'Compacto',
    'firmar.step2.size.standard': 'Estándar',
    'firmar.step2.size.large': 'Grande',
    'firmar.step2.coords_label': 'Coordenadas (puntos PDF)',
    'firmar.step2.previous_banner':
      'Este PDF tiene {n} firma(s) previa(s). La tuya se añadirá sin romperlas.',
    'firmar.step2.preview_cn': 'Firmado por: {cn}',
    'firmar.step2.preview_placeholder': 'Firmado por: [tu nombre del certificado]',
    'firmar.qr_label': 'QR de validación',
    'firmar.box_qr_placeholder': '[QR]',

    'firmar.step3.title': 'Tu certificado .p12',
    'firmar.step3.dropzone': 'Toca para elegir tu certificado .p12 / .pfx',
    'firmar.step3.dropzone_desktop': 'Arrastra tu certificado aquí o haz clic para elegir',
    'firmar.step3.hint': 'P12 · máximo 1 MB',
    'firmar.step3.eci_hint':
      'Es el archivo .p12 que recibiste de tu ACE (BCE, Security Data, ArgosData, ANFAC, etc.) — 17 ACEs soportadas.',
    'firmar.step3.privacy':
      'Tu llave privada nunca sale de tu navegador. Se descarta apenas terminamos de firmar.',
    'firmar.step3.error_too_large': 'El archivo supera 1 MB. ¿Estás seguro que es un .p12 / .pfx?',
    'firmar.step3.error_not_p12': 'Solo se aceptan archivos .p12 o .pfx.',

    'firmar.step4.title': 'Contraseña del certificado',
    'firmar.step4.warn':
      'Tu contraseña se borra inmediatamente tras importar la llave. No se guarda. No se envía a ningún servidor.',
    'firmar.step4.label': 'Contraseña',
    'firmar.step4.show': 'Mostrar contraseña',
    'firmar.step4.hide': 'Ocultar contraseña',
    'firmar.step4.cta': 'Verificar contraseña',
    'firmar.step4.lost':
      'Si olvidaste la contraseña, contacta a tu ECI. firmar.ec no puede ayudarte a recuperarla.',
    'firmar.step4.retype_after_back': 'Por seguridad, vuelve a escribir tu contraseña.',

    'firmar.step5.title': 'Detalles opcionales',
    'firmar.step5.subtitle':
      'Estos datos van como metadatos firmados. No aparecen en el cuadro visible.',
    'firmar.step5.disclosure': 'Añadir razón o lugar (opcional)',
    'firmar.step5.reason_label': 'Razón',
    'firmar.step5.reason_placeholder': 'ej. Aprobado',
    'firmar.step5.location_label': 'Lugar',
    'firmar.step5.location_placeholder': 'ej. Quito, Ecuador',
    'firmar.step5.counter': '{n}/200',

    'firmar.step6.title': 'Listo para firmar',
    'firmar.step6.summary': 'Resumen',
    'firmar.step6.doc_section': 'Documento',
    'firmar.step6.signer_section': 'Firmante',
    'firmar.step6.signer_issued_by': 'Emitido por {issuer}',
    'firmar.step6.signer_valid_until': 'Vigente hasta {date}',
    'firmar.step6.box_section': 'Cuadro de firma',
    'firmar.step6.box_value': 'pág {p} · {size} · ({x},{y})',
    'firmar.step6.attrs_section': 'Detalles',
    'firmar.step6.attrs_no_reason': 'Sin razón',
    'firmar.step6.attrs_no_location': 'Sin lugar',
    'firmar.step6.previous_section': 'Firmas previas',
    'firmar.step6.previous_value': '{n} · tu firma se añadirá',
    'firmar.step6.cta': 'Firmar PDF',
    'firmar.step6.signing': 'Firmando…',
    'firmar.step6.signing_hint': 'Esto toma ~2-5 segundos. No cierres la pestaña.',
    'firmar.step6.stage.parse_pfx': 'Leyendo certificado',
    'firmar.step6.stage.import_key': 'Importando llave',
    'firmar.step6.stage.load_pdf': 'Cargando PDF',
    'firmar.step6.stage.build_cms': 'Construyendo firma CMS',
    'firmar.step6.stage.sign': 'Firmando criptográficamente',
    'firmar.step6.stage.assemble_pades': 'Ensamblando PAdES',
    'firmar.step6.stage.incremental': 'Aplicando actualización incremental',

    'firmar.step7.success_title': 'PDF firmado correctamente',
    'firmar.step7.success_subtitle': 'Listo. Tu PDF firmado está descargado.',
    'firmar.step7.filename_suffix': '-firmado',
    'firmar.step7.size_count': '{kb} KB · {n} firma(s)',
    'firmar.step7.download': 'Descargar',
    'firmar.step7.share': 'Compartir',
    'firmar.step7.verify_now': 'Verificar este PDF',
    'firmar.step7.privacy_done': 'Tu llave y contraseña ya fueron descartadas.',
    'firmar.step7.again': 'Firmar otro PDF',
    'firmar.step7.no_download_hint': '¿No se descargó? Toca de nuevo.',

    'firmar.handoff.heading': 'Enviar documento firmado',
    'firmar.handoff.subtitle':
      'Devuelve el PDF firmado a la aplicación que lo envió. Tu llave y la firma nunca salen de tu dispositivo.',
    'firmar.handoff.send': 'Enviar firmado',
    'firmar.handoff.sending': 'Enviando…',
    'firmar.handoff.success': 'Solicitud registrada y reenviada por WhatsApp.',
    'firmar.handoff.success_no_wa': 'Solicitud registrada. Descarga tu copia firmada por si acaso.',
    'firmar.handoff.error': 'No se pudo enviar. Descarga tu copia firmada y vuelve a intentarlo.',

    'firmar.error.bad_pdf.title': 'PDF inválido',
    'firmar.error.bad_pdf.body': 'Este archivo no parece un PDF válido.',
    'firmar.error.pdf_too_large.title': 'PDF demasiado grande',
    'firmar.error.pdf_too_large.body': 'El PDF supera 50 MB. Reduce su tamaño antes de firmar.',
    'firmar.error.pdf_encrypted.title': 'PDF protegido',
    'firmar.error.pdf_encrypted.body':
      'No podemos firmar un PDF protegido con contraseña. Quítale la protección primero.',
    'firmar.error.bad_p12.title': 'Archivo no es .p12',
    'firmar.error.bad_p12.body': 'Este archivo no parece un certificado .p12 / .pfx válido.',
    'firmar.error.bad_pin.title': 'Contraseña incorrecta',
    'firmar.error.bad_pin.body': 'La contraseña no coincide. Vuelve a intentarlo.',
    'firmar.error.no_signing_cert.title': 'Certificado sin firma',
    'firmar.error.no_signing_cert.body':
      'Este .p12 no contiene un certificado con uso "firma digital".',
    'firmar.error.weak_alg.title': 'Algoritmo deprecado',
    'firmar.error.weak_alg.body':
      'Tu certificado usa un algoritmo deprecado (SHA-1 o RSA<2048) y no es seguro firmar con él. Renuévalo con tu ECI.',
    'firmar.error.cert_expired.title': 'Certificado expirado',
    'firmar.error.cert_expired.body':
      'Tu certificado venció el {date}. Necesitas uno nuevo para firmar.',
    'firmar.error.cert_not_yet_valid.title': 'Certificado no vigente',
    'firmar.error.cert_not_yet_valid.body':
      'Tu certificado no es válido todavía (entra en vigor el {date}).',
    'firmar.error.visible_sig_oob.title': 'Cuadro fuera de página',
    'firmar.error.visible_sig_oob.body':
      'El cuadro de firma quedó fuera de los bordes de la página. Ajústalo y vuelve a intentar.',
    'firmar.error.webcrypto_unsupported.title': 'Navegador incompatible',
    'firmar.error.webcrypto_unsupported.body':
      'Tu navegador no soporta Web Crypto API. Usa Chrome, Firefox o Safari recientes.',
    'firmar.error.sign_failed.title': 'No se pudo firmar',
    'firmar.error.sign_failed.body':
      'Algo falló al construir la firma. Vuelve a intentarlo; si persiste, abre un issue en GitHub.',
    'firmar.error.timeout.title': 'Tiempo agotado',
    'firmar.error.timeout.body': 'La firma tomó demasiado (>30s). Intenta con un PDF más pequeño.',
    'firmar.error.abort.title': 'Cancelado',
    'firmar.error.abort.body': 'Firma cancelada.',
    'firmar.error.unknown.title': 'Error inesperado',
    'firmar.error.unknown.body': 'Algo salió mal. Recarga la página y vuelve a intentar.',

    'firmar.aria.progress': 'Progreso del wizard de firma, paso {n} de {total}',
    'firmar.aria.box_placer': 'Cuadro de firma, arrástralo o usa flechas para mover',
    'firmar.aria.box_position': 'Posición: x {x}, y {y}, ancho {w}, alto {h}',
    'firmar.aria.pin_show': 'Mostrar contraseña',
    'firmar.aria.pin_hide': 'Ocultar contraseña',
    'firmar.aria.dropzone_p12': 'Zona para soltar o elegir certificado .p12 / .pfx',
    'firmar.aria.signing_busy': 'Firmando, no cierres la pestaña',

    // ── v0.4.0 share target & install prompt ─────────────────────────────
    'share.processing': 'Procesando archivo recibido…',
    'share.waiting_hint':
      'Si no pasa nada en unos segundos, vuelve al inicio y elige el PDF manualmente.',
    'share.error.not_pdf': 'Ese archivo no parece un PDF.',
    'share.error.too_big': 'Ese PDF supera 50 MB. Reduce su tamaño antes de enviarlo de nuevo.',
    'share.error.read': 'No pudimos leer el archivo compartido.',
    'share.error.no_file': 'No recibimos ningún archivo. Vuelve a tu app y compártelo de nuevo.',
    'share.error.invalid_pdf': 'El archivo no parece un PDF válido.',
    'share.error.internal': 'Ocurrió un error procesando el archivo. Intenta de nuevo.',
    'share.back_home': 'Volver al inicio',
    'install.prompt.title': 'Instala firmar.ec',
    'install.prompt.body':
      'Instala la app para recibir PDFs directo desde WhatsApp, Gmail y cualquier app de mensajería.',
    'install.prompt.title_desktop': 'Crea un acceso directo',
    'install.prompt.body_desktop':
      'Instala firmar.ec en tu escritorio para abrirla con un clic, en su propia ventana y sin pestañas.',
    'install.prompt.cta': 'Instalar',
    'install.prompt.cta_how': 'Cómo instalar',
    'install.prompt.dismiss': 'Ahora no',
    'install.menu': 'Instalar app',
    'install.guide.title': 'Instala firmar.ec en tu teléfono',
    'install.guide.value':
      'Recibe PDFs desde WhatsApp y fírmalos al instante. Funciona sin conexión y tu llave nunca sale de tu dispositivo.',
    'install.guide.android_cta': 'Instalar ahora',
    'install.guide.ios_title': 'En iPhone o iPad (Safari):',
    'install.guide.ios_step1': 'Toca el botón Compartir en la barra de Safari.',
    'install.guide.ios_step2': 'Desliza y elige «Añadir a pantalla de inicio».',
    'install.guide.ios_step3': 'Toca «Añadir». El ícono queda en tu pantalla de inicio.',
    'install.guide.ios_nonsafari':
      'En iPhone/iPad solo se puede instalar desde Safari. Abre firmar.ec en Safari e inténtalo de nuevo.',
    'install.guide.android_title': 'En Android (Chrome):',
    'install.guide.android_step1': 'Toca el menú ⋮ (arriba a la derecha).',
    'install.guide.android_step2': 'Elige «Instalar app» o «Añadir a pantalla de inicio».',
    'install.guide.android_step3': 'Confirma «Instalar». El ícono queda en tu pantalla de inicio.',
    'install.guide.android_note':
      'Si ya la instalaste antes, Chrome no vuelve a ofrecerla: ábrela desde tu pantalla de inicio o, si la borraste, usa el menú ⋮.',
    'install.guide.generic':
      'Abre el menú de tu navegador (⋮) y elige «Instalar app» o «Agregar a pantalla de inicio».',
    'install.guide.close': 'Entendido',
    'sw.update.title': 'Nueva versión disponible',
    'sw.update.body': 'Recarga para usar la última versión de firmar.ec.',
    'sw.update.cta': 'Recargar',
    'sw.update.applying': 'Aplicando…',
    'sw.update.held.title': 'Hay una versión nueva esperando',
    'sw.update.held.body':
      'No recargamos ahora para no perder el documento que tienes a medias. Termina y recarga cuando quieras.',
    'home.share_anchor.title': 'Recibe un PDF por WhatsApp o Gmail',
    'home.share_anchor.subtitle':
      'firmar.ec aparece como destino del menú Compartir del sistema. Firma o verifica en segundos sin que el archivo quede guardado en ningún lado.',
    'home.share_anchor.step1': 'Toca “Compartir” o “Abrir con” en tu app de mensajería o correo.',
    'home.share_anchor.step2': 'Elige firmar.ec en el menú del sistema.',
    'home.share_anchor.step3': 'Firma o verifica y reenvíalo en segundos.',
    'home.share_anchor.install_hint':
      'Antes debes instalar la app (te aparecerá abajo). En iOS, usa Compartir en Safari → “Añadir a pantalla de inicio”.',
    'home.sponsor.eyebrow': 'Patrocinadores',
    'home.sponsor.cta': 'Tu marca aquí — sé el primer patrocinador',
    'footer.sponsor': 'Patrocinar firmar.ec',
    'home.facil.title': 'Firmar Fácil — con voz que te guía',
    'home.facil.desc':
      '¿Primera vez? Te acompañamos paso a paso, sin apuro y sin términos técnicos.',
    'home.facil.cta': 'Empezar',
    'about.share_target_capability':
      'Compatible con WhatsApp, Gmail, Outlook y cualquier app de mensajería en Android e iOS.',
    'about.qr_title': 'Código QR de validación',
    'about.qr_description':
      'Cada firma incluye un código QR escaneable que lleva a la verificación pública del documento, igual que FirmaEC.',
    'footer.copyright': '© 2026 firmar.ec',
    'footer.privacy_claim': 'Sin tracking. Sin cuentas. Tu PDF nunca sale de tu navegador.',
    'footer.github_repo': 'Código fuente',
    'footer.version_label': 'versión',
    'footer.about_link': 'Acerca de',
    'footer.institutional': 'Sitio institucional',
    'about.full_docs_cta_title': 'Documentación completa en firmar.ec',
    'about.full_docs_cta_body':
      'FAQ, glosario, comparativos, guías legales y todo el contexto del proyecto en el sitio institucional.',
    'about.full_docs_cta_link': 'Ir a firmar.ec',
    'footer.operated_by': 'Operado por',
    'about.idk_credit_label': 'Un proyecto de',
    'about.idk_credit_body':
      'firmar.ec es operado sin fines de lucro por IDKMANAGER, una empresa ecuatoriana de tecnología con sede en Quito.',
    'about.idk_credit_aria': 'IDKMANAGER — visitar idkmanager.com',

    // ── F3.5 WhatsApp inbox ──────────────────────────────────────────────
    'inbox.title': 'Bandeja WhatsApp',
    'inbox.subtitle': 'Recoge los PDFs que te enviaron al bot de firmar.ec.',
    'inbox.empty_state.title': 'Aún no hay PDFs',
    'inbox.empty_state.description':
      'Envía un PDF al bot de WhatsApp y recibirás un código de 6 dígitos para abrirlo aquí.',
    'inbox.otp.label': 'Código de 6 dígitos',
    'inbox.otp.placeholder': '123456',
    'inbox.otp.hint': 'Te lo enviamos al WhatsApp del que mandaste el PDF.',
    'inbox.otp.submit': 'Abrir bandeja',
    'inbox.otp.verifying': 'Verificando…',
    'inbox.otp.error_invalid': 'Código incorrecto o expirado.',
    'inbox.otp.error_rate_limited': 'Demasiados intentos. Espera unos minutos.',
    'inbox.otp.error_generic': 'No pudimos verificar el código. Intenta de nuevo.',
    'inbox.list.title': 'Tus PDFs pendientes',
    'inbox.list.empty': 'No hay PDFs pendientes para este código.',
    'inbox.list.filename_unknown': 'PDF de WhatsApp',
    'inbox.list.filename_caption': 'WhatsApp no preserva el nombre del archivo.',
    'inbox.list.size_kb': '{value} KB',
    'inbox.list.size_mb': '{value} MB',
    'inbox.list.from_masked': 'De {phone}',
    'inbox.list.created_at_just_now': 'recién ahora',
    'inbox.list.created_at_minutes_ago': 'hace {n} min',
    'inbox.list.created_at_hours_ago': 'hace {n} h',
    'inbox.actions.sign': 'Firmar',
    'inbox.actions.verify': 'Verificar',
    'inbox.actions.download': 'Descargar (sin firmar)',
    'inbox.actions.opening': 'Abriendo…',
    'inbox.error.decrypt_failed':
      'No pudimos descifrar el PDF. Verifica que el código sea correcto.',
    'inbox.error.fetch_failed': 'No pudimos descargar el PDF. Revisa tu conexión.',
    'inbox.idle.reentry_required': 'Por seguridad, vuelve a ingresar tu código.',
    'inbox.outbox.heading': 'Reenviar firmado por WhatsApp',
    'inbox.outbox.resend_original': 'Reenviar al remitente original',
    'inbox.outbox.resend_phone': 'Reenviar a otro número',
    'inbox.outbox.phone_label': 'Número de WhatsApp',
    'inbox.outbox.phone_placeholder': '+593 9 1234 5678',
    'inbox.outbox.phone_hint': 'Formato Ecuador: +593 seguido de 9 dígitos.',
    'inbox.outbox.phone_invalid': 'Número inválido. Usa el formato +593XXXXXXXXX.',
    'inbox.outbox.send': 'Enviar',
    'inbox.outbox.sending': 'Enviando…',
    'inbox.outbox.cancel': 'Cancelar',
    'inbox.outbox.success': 'PDF enviado por WhatsApp.',
    'inbox.outbox.error_generic': 'No pudimos enviar el PDF. Intenta de nuevo.',
    'inbox.outbox.error_rate_limited': 'Demasiados envíos. Espera unos minutos.',
    'inbox.outbox.error_unauthorized': 'Sesión expirada. Vuelve a ingresar tu código.',
    // F6 — Configuracion / TSA settings + sign progress + verify badge
    'nav.configuracion': 'Configuración',
    'configuracion.title': 'Configuración',
    'configuracion.subtitle':
      'Ajusta el sello de tiempo y otras preferencias. Todo se guarda solo en este dispositivo.',
    'configuracion.saved': 'Guardado',
    'configuracion.reset': 'Restaurar valores por defecto',
    'configuracion.tsa.section_title': 'Sello de tiempo',
    'configuracion.tsa.section_lead':
      'Opcional. Por defecto está apagado para producir firmas idénticas a las de FirmaEC desktop (PAdES B-B). Al activarlo, cada firma incluye un sello RFC 3161 de FreeTSA que prueba la fecha exacta (perfil B-T).',
    'configuracion.tsa.toggle_label': 'Sellar firmas con sello de tiempo',
    'configuracion.tsa.toggle_hint':
      'Apagado por defecto: el validador del Consejo de la Judicatura rechaza el sello de FreeTSA. Actívalo solo si tu contraparte acepta B-T.',
    'configuracion.tsa.url_label': 'URL de la TSA',
    'configuracion.tsa.url_hint': 'Endpoint RFC 3161. Por defecto FreeTSA público.',
    'configuracion.tsa.url_invalid': 'URL no válida',
    'configuracion.tsa.url_must_be_https': 'La URL debe usar https://',
    'configuracion.tsa.url_csp_warning':
      'Una URL distinta a la predeterminada podría estar bloqueada por la CSP del despliegue.',
    'configuracion.tsa.timeout_label': 'Tiempo de espera (ms)',
    'configuracion.tsa.timeout_hint': 'Entre 1000 y 60000. La firma sigue si la TSA tarda más.',
    'configuracion.tsa.probe_button': 'Probar TSA',
    'configuracion.tsa.probe_running': 'Probando…',
    'configuracion.tsa.probe_ok': 'TSA respondió',
    'configuracion.tsa.probe_error': 'TSA falló',
    // F7 — LTV (B-LT / B-LTA) settings
    'configuracion.ltv.section_title': 'Validez a largo plazo (LT/LTA)',
    'configuracion.ltv.section_lead':
      'Opcional. Apagado por defecto. Embebe estado de revocación (OCSP/CRL) y un sello de archivo en el PDF para resistir expiración de certificados. El validador del Consejo de la Judicatura corre OCSP en vivo por su cuenta, así que LTV no es necesario para validar ante él.',
    'configuracion.ltv.toggle_lt_label': 'Habilitar LT (DSS embebido)',
    'configuracion.ltv.toggle_lt_desc':
      'Anexa OCSP/CRL al PDF tras firmar. Sin LT, la firma seguirá siendo válida.',
    'configuracion.ltv.toggle_lta_label': 'Habilitar LTA (sello de archivo)',
    'configuracion.ltv.toggle_lta_desc':
      'Añade un timestamp del documento final tras embeber el DSS. Solo aplica con LT activo.',
    'configuracion.ltv.ocsp_url_label': 'URL OCSP (opcional)',
    'configuracion.ltv.ocsp_url_hint':
      'Si tu CA expone un responder distinto al de la AIA del certificado. Vacío = AIA automática.',
    'configuracion.ltv.ocsp_url_invalid': 'URL OCSP no válida',
    'configuracion.ltv.ocsp_url_must_be_https': 'La URL OCSP debe usar https://',
    'configuracion.ltv.ocsp_url_csp_warn':
      'URLs personalizadas requieren actualizar la CSP del operador (connect-src). El proxy /api/ocsp está documentado pero aún no implementado (F7.5).',
    'configuracion.ltv.timeout_label': 'Tiempo de espera OCSP/CRL (ms)',
    'configuracion.ltv.timeout_hint': 'Entre 1000 y 60000. Si OCSP excede, se prueba CRL.',
    'configuracion.ltv.probe_button': 'Probar OCSP/CRL',
    'configuracion.ltv.probe_running': 'Probando…',
    'configuracion.ltv.probe_ok': 'Conectividad OCSP/CRL OK',
    'configuracion.ltv.probe_error': 'Conectividad LT falló',
    'configuracion.ltv.probe_no_url': 'Especifica una URL OCSP para probar conectividad.',
    // F7 — LTV badge (verificar + firmar)
    'ltv.badge.lta_title': 'Archivo a largo plazo',
    'ltv.badge.lta_detail': 'Embebe {ocsps} OCSP · {crls} CRL · sellado en {datetime}',
    'ltv.badge.lt_title': 'Validez a largo plazo',
    'ltv.badge.lt_detail': 'Embebe {ocsps} OCSP · {crls} CRL',
    'ltv.badge.tooltip_retrospective_ok': 'Estado de revocación validado retrospectivamente.',
    'ltv.badge.tooltip_retrospective_unverified': 'Estado retrospectivo no concluyente.',
    'ltv.detail.section_title': 'DSS · Validación a largo plazo',
    'ltv.detail.dss_present': 'DSS presente',
    'ltv.detail.dss_absent': 'Sin DSS',
    'ltv.detail.embedded_ocsp': 'OCSP embebidos',
    'ltv.detail.embedded_crl': 'CRL embebidos',
    'ltv.detail.retrospective_valid': 'Validez retrospectiva',
    'ltv.detail.retrospective_yes': 'Sí',
    'ltv.detail.retrospective_no': 'No',
    'ltv.detail.archive_ts': 'Sello de archivo',
    'ltv.detail.archive_none': 'Sin sello de archivo',
    // F7 — sign progress stages
    'firmar.step6.stage.fetch_ocsp': 'Consultando OCSP',
    'firmar.step6.stage.fetch_crl': 'Consultando CRL',
    'firmar.step6.stage.build_dss': 'Construyendo DSS',
    'firmar.step6.stage.document_timestamp': 'Sellando archivo',
    // F6 — Firmar progress / toast / badge
    'firmar.step6.stage.request_timestamp': 'Solicitando sello de tiempo',
    'firmar.tsa.requesting': 'Solicitando sello de tiempo…',
    'firmar.tsa.gold': 'Firma sellada',
    'firmar.tsa.gold_detail': 'Sellada por {tsa} · {datetime}',
    'firmar.tsa.fallback_warn': 'Sello de tiempo no disponible — la firma sigue siendo válida.',
    'firmar.tsa.failed.timeout': 'La TSA no respondió a tiempo.',
    'firmar.tsa.failed.network': 'No pudimos contactar la TSA.',
    'firmar.tsa.failed.rate_limited': 'La TSA limitó las solicitudes. Intenta más tarde.',
    'firmar.tsa.failed.rejected': 'La TSA rechazó la solicitud.',
    'firmar.tsa.failed.malformed': 'La respuesta de la TSA no se pudo procesar.',
    'firmar.tsa.failed.disabled': 'Sello de tiempo deshabilitado en Configuración.',
    // F6.2 — multi-firma informational pill (re-signing already-signed PDF)
    'firmar.tsa.multifirma_pill_title': 'Firma adicional sobre PDF ya firmado',
    'firmar.tsa.multifirma_pill_body':
      'El sello de tiempo RFC 3161 solo aplica a la primera firma de un documento. Tu firma es válida; las firmas anteriores conservan sus propios sellos.',
    // F1 — cadena de intermedios incompleta (bundle + AIA no la resolvieron). No bloquea la descarga.
    'firmar.chain.incomplete_warn':
      'No pudimos confirmar la cadena de confianza completa de tu certificado — el PDF ya está firmado y descargado, pero puede requerir verificación manual en destino.',
    // F6 — Verificar / TimestampBadge
    'verificar.tsa.gold': 'Sellada por TSA',
    'verificar.tsa.gold_detail': 'Emitido por {tsa} · {datetime}',
    'verificar.tsa.silver': 'Sello presente, no verificado',
    'verificar.tsa.silver_reason.imprint_mismatch': 'el huella del sello no coincide con la firma',
    'verificar.tsa.silver_reason.sig_invalid': 'la firma del sello no validó',
    'verificar.tsa.silver_reason.chain_invalid': 'la cadena de la TSA no es de confianza',
    'verificar.tsa.silver_reason.expired': 'el certificado de la TSA expiró',
    'verificar.tsa.silver_reason.malformed': 'el sello no se pudo procesar',
    'verificar.tsa.silver_reason.no_tsa_cert': 'falta el certificado de la TSA en el sello',
    // F6.1 — QR deep-link context (el QR es solo un atajo al verificador; no
    // verifica por sí solo — hay que subir el PDF, igual que el estándar nacional)
    'verificar.qr.banner_title': 'Llegaste desde un QR de firmar.ec',
    'verificar.qr.banner_subtitle':
      'Sube aquí el PDF firmado para validar la firma criptográficamente. Todo ocurre en tu navegador; el QR por sí solo no verifica nada.',
    // F1 modo guiado — "Firmar Fácil" (#/firmar-facil). Copy en pantalla, sin voz todavía.
    'guided.start.title': 'Firmar es fácil',
    'guided.start.subtitle': 'Te acompaño paso a paso.',
    'guided.start.cta': 'Empezar',
    'guided.step1.title': 'Elige tu documento',
    'guided.step1.cta': 'Elegir mi documento',
    'guided.step1.drop_sub': 'Toca aquí para buscar tu PDF',
    'guided.placer.title': '¿Dónde va tu firma?',
    'guided.placer.question': 'Tu firma irá aquí. ¿Está bien?',
    'guided.placer.tap_hint': 'Toca el documento donde quieres tu firma, o confirma la sugerida.',
    'guided.placer.confirm': 'Sí, continuar',
    'guided.placer.change': 'Elegir otro lugar',
    'guided.placer.grid_hint': 'Toca una de las opciones numeradas.',
    'guided.placer.grid_option': 'Opción {n}',
    'guided.placer.grid_confirm': 'Confirmar aquí',
    'guided.placer.grid_back': 'Ver la posición sugerida',
    'guided.cert.title': '¿Tienes tu firma?',
    'guided.cert.question': '¿Tienes tu archivo de firma?',
    'guided.cert.yes': 'Sí, lo tengo',
    'guided.cert.no': 'No tengo / no sé',
    'guided.cert.help': 'No te preocupes, te ayudamos a conseguirla.',
    'guided.cert.buy': 'Comprar mi firma',
    'guided.cert.whatsapp': 'Escríbenos por WhatsApp',
    'guided.cert.pick': 'Buscar mi archivo',
    'guided.pin.title': 'Escribe tu contraseña',
    'guided.pin.hint': 'Es la contraseña de tu firma. Cuida mayúsculas y minúsculas.',
    'guided.pin.error': 'La contraseña no es correcta. Bórrala y escríbela otra vez, despacio.',
    'guided.confirm.title': 'Revisa antes de firmar',
    'guided.confirm.cta': 'Firmar ahora',
    'guided.done.title': '¡Listo! Tu documento está firmado',
    'guided.done.save': 'Guardar',
    'guided.done.share': 'Enviar por WhatsApp',
    'guided.help.sticky': '¿Necesitas ayuda? Escríbenos por WhatsApp',
    'guided.voice.toggle_on': 'Voz activada',
    'guided.voice.toggle_off': 'Voz apagada',
    // F2a modo guiado — guion de narración por paso (docs/plan-modo-guiado-firmar-facil.md §4).
    'guided.voice.play': 'Escuchar',
    'guided.voice.stop': 'Detener',
    'guided.voz.bienvenida':
      "Hola. Te voy a acompañar paso a paso para firmar tu documento. Es fácil. Toca el botón 'Empezar'.",
    'guided.voz.cargar_pdf':
      "Paso uno. Busca el documento que quieres firmar. Toca el botón grande que dice 'Elegir mi documento'.",
    'guided.voz.pdf_ok': 'Muy bien. Ya tengo tu documento. Vamos al siguiente paso.',
    'guided.voz.ubicar_firma':
      "Paso dos. Mira la pantalla. El recuadro muestra dónde irá tu firma. Si está bien, toca 'Sí, continuar'. Si prefieres otro lugar, toca 'Elegir otro lugar'.",
    'guided.voz.cert_pregunta':
      'Paso tres. Para firmar necesitas tu archivo de firma electrónica. También se llama certificado. ¿Lo tienes en este equipo?',
    'guided.voz.cert_no':
      "No te preocupes. Podemos ayudarte a conseguir tu firma. Toca 'Comprar mi firma' para comprarla ahora, o 'Escríbenos por WhatsApp' si prefieres que te ayudemos.",
    'guided.voz.cargar_p12':
      "Busca tu archivo de firma. Suele estar en Descargas y termina en punto pe doce. Toca 'Buscar mi archivo'.",
    'guided.voz.pin':
      'Paso cuatro. Escribe la contraseña de tu firma. Es la que te dieron cuando la compraste. Escríbela con cuidado: las mayúsculas y minúsculas importan.',
    'guided.voz.pin_error':
      'La contraseña no es correcta. Tranquilo, no pasa nada. Bórrala y escríbela otra vez, despacio.',
    'guided.voz.confirmar':
      "Paso cinco. Revisa que todo esté bien: tu nombre y tu documento. Si es correcto, toca 'Firmar ahora'.",
    'guided.voz.firmando': 'Estoy firmando tu documento. Espera un momento, por favor.',
    'guided.voz.listo':
      "¡Listo! Tu documento ya está firmado. Toca 'Descargar' para guardarlo en tu equipo, o 'Compartir' si quieres enviarlo.",
    'guided.voz.ayuda_lugar':
      'Toca el lugar de la página donde quieres tu firma. Puedes elegir la primera o la última hoja.',
    // F3 pulido — mascota "Fe", ayuda contextual <details> y "retomar donde ibas".
    'guided.mascot.welcome': 'Hola, soy Fe. Te acompaño a firmar, es fácil.',
    'guided.mascot.done': '¡Bien hecho! Tu documento quedó firmado.',
    'guided.help.why': '¿Por qué me piden esto?',
    'guided.help.cert':
      'Tu firma electrónica es un archivo especial (certificado) que te identifica legalmente, como una cédula digital. Lo necesitamos para firmar el documento en tu nombre. Nunca sale de tu equipo.',
    'guided.help.pin':
      'Es la contraseña que protege tu firma electrónica. Te la dieron cuando la compraste. Nadie más la conoce, ni siquiera nosotros.',
    'guided.resume.question': '¿Retomamos donde ibas?',
    'guided.resume.body':
      'La última vez llegaste hasta el paso {step}. Por tu seguridad no guardamos tu documento ni tu contraseña, así que vas a elegir tu archivo otra vez.',
    'guided.resume.yes': 'Sí, sigamos',
    'guided.resume.restart': 'Empezar de nuevo',

    // ---- Firma por lotes ----
    'lote.title': 'Firmar varios PDFs',
    'lote.subtitle':
      'Firma hasta {max} documentos con un solo certificado. Todo ocurre en tu navegador: ni los PDFs ni tu contraseña salen de aquí.',
    'lote.step.select': 'Elegir documentos',
    'lote.step.review': 'Revisar',
    'lote.step.sign': 'Firmar',
    'lote.step.done': 'Descargar',

    // Paso 1 — selección
    'lote.select.dropzone': 'Arrastra tus PDFs aquí o',
    'lote.select.pick': 'selecciónalos',
    'lote.select.aria': 'Zona para soltar o seleccionar varios PDFs',
    'lote.select.hint': 'Hasta {max} archivos · máximo {size} cada uno',
    'lote.select.count': '{n} de {max} documentos',
    'lote.select.add_more': 'Añadir más',
    'lote.select.clear': 'Quitar todos',
    'lote.select.remove_aria': 'Quitar {name} del lote',
    'lote.select.empty_title': 'Todavía no has elegido documentos',
    'lote.select.empty_body': 'Puedes soltar varios PDFs a la vez, o elegirlos uno por uno.',
    'lote.select.continue': 'Revisar los {n}',

    // Rechazos — cada uno dice por qué, ninguno desaparece en silencio
    'lote.reject.title': 'No se añadieron {n} archivos',
    'lote.reject.not_pdf': 'no es un PDF',
    'lote.reject.file_too_large': 'supera {size}',
    'lote.reject.empty': 'está vacío',
    'lote.reject.too_many': 'excede el tope de {max}',
    'lote.reject.dismiss': 'Entendido',
    'lote.reject.zip_too_large':
      'El lote no cabe en un solo ZIP. Quita algunos documentos y fírmalos en dos tandas.',

    // Paso 2 — revisión de colocación
    'lote.review.title': 'Dónde va a quedar tu firma',
    'lote.review.subtitle':
      'Revisamos cada documento sin abrir tu certificado. Todavía no te pedimos la contraseña.',
    'lote.review.progress': 'Revisando {n} de {total}…',
    'lote.review.ready': 'Listo para firmar',
    'lote.review.needs_review': 'Necesita colocación manual',
    'lote.review.unreadable': 'No se puede leer',
    'lote.review.page_of': 'pág. {p} de {total}',
    'lote.review.source.empty-field': 'en el campo de firma del documento',
    'lote.review.source.anti-overlap': 'junto a la firma que ya existe',
    'lote.review.source.default-footer': 'al pie de la página',
    'lote.review.source.free-space': 'en el primer espacio libre',
    'lote.review.source.reserved-gap': 'en el hueco reservado para la firma',
    'lote.review.source.text-anchor': 'junto a donde el documento dice "Firma"',
    'lote.review.reason.document_has_no_pages': 'el documento no tiene páginas',
    'lote.review.reason.no_free_slot': 'no queda espacio en blanco donde no tape el texto',
    'lote.review.reason.encrypted': 'el PDF está protegido con contraseña',
    'lote.review.reason.unreadable': 'el archivo está dañado o no es un PDF válido',
    'lote.review.reason.empty_field_conflicts_with_prior_signature':
      'su casilla de firma queda sobre una firma anterior',
    'lote.review.reason.empty_sig_field_page_missing_geometry':
      'no se pudo leer el tamaño de una página con campo de firma vacío — revisa este documento a mano',
    'lote.review.reason.analysis_timeout':
      'el documento tardó demasiado en analizarse; colócala a mano',
    'lote.review.reason.analysis_failed':
      'no se pudo completar el análisis de este documento; colócala a mano',
    'lote.review.reason.file_unavailable':
      'el archivo ya no está disponible — vuelve a seleccionarlo',
    'lote.review.excluded_note':
      'Estos {n} no se firmarán en el lote. Puedes quitarlos, o firmarlos luego uno a uno colocando la firma a mano.',
    'lote.review.all_excluded':
      'Ninguno de los documentos admite firma automática. Revisa la lista antes de seguir.',
    'lote.review.continue': 'Firmar {n} documentos',
    'lote.review.continue_one': 'Firmar 1 documento',
    'lote.review.sign_one_manually': 'Firmar este a mano',
    'lote.review.manual_placed': 'Colocada a mano',
    'lote.review.propagated_exact': 'usa la posición que colocaste',
    'lote.review.propagated_moved': 'en otro sitio libre: el tuyo estaba ocupado',
    'lote.review.propagating': 'Aplicando tu colocación…',
    'lote.review.adjust': 'Ajustar',
    'lote.review.propagation_failed':
      'No se pudo aplicar tu colocación a los demás documentos — puedes colocarlos a mano.',
    'lote.review.propagation_failed_detail': 'no se pudo aplicar tu colocación aquí',

    // Paso 2 (sub-vista) — colocador manual de un documento del lote
    'lote.placer.title': 'Coloca la firma',
    'lote.placer.subtitle':
      'Arrastra el cuadro a donde quieres que quede la firma en este documento. Solo afecta a este archivo.',
    'lote.placer.loading': 'Abriendo el documento…',
    'lote.placer.load_error':
      'No se pudo abrir este documento. Inténtalo de nuevo o quítalo del lote.',
    'lote.placer.confirm': 'Confirmar colocación',
    'lote.placer.cancel': 'Cancelar',
    'lote.placer.overlap_warning':
      'Esta posición se superpone con una firma que ya existe en el documento.',
    'lote.placer.overlap_confirm': 'Sí, colocar aquí de todas formas',
    'lote.placer.scan_incomplete_warning':
      'No se pudo leer parte de este documento: puede haber firmas previas que no se ven. Revísalo antes de continuar.',

    // Paso 3 — certificado, PIN y firma
    'lote.sign.title': 'Tu certificado',
    'lote.sign.subtitle':
      'El mismo certificado firma los {n} documentos. La contraseña se pide una sola vez.',
    'lote.sign.cta': 'Firmar los {n}',
    'lote.sign.running_title': 'Firmando tu lote',
    'lote.sign.running_body': 'No cierres esta pestaña. Puedes detenerlo cuando quieras.',
    'lote.sign.progress': '{done} de {total} firmados',
    'lote.sign.cancel': 'Detener',
    'lote.sign.cancelling': 'Deteniendo…',
    'lote.sign.status.pending': 'En espera',
    'lote.sign.status.signing': 'Firmando…',
    'lote.sign.status.done': 'Firmado',
    'lote.sign.status.failed': 'No se pudo firmar',
    'lote.sign.status.needs_review': 'Sin firmar — necesita colocación manual',
    'lote.sign.status.cancelled': 'Cancelado',

    // Paso 4 — resultado
    'lote.done.title': 'Lote firmado',
    'lote.done.title_partial': 'Lote firmado con excepciones',
    'lote.done.title_none': 'No se firmó ningún documento',
    'lote.done.summary': '{n} documentos firmados y listos para descargar.',
    'lote.done.summary_one': '1 documento firmado y listo para descargar.',
    'lote.done.download': 'Descargar ZIP ({size})',
    'lote.done.downloaded': 'Descargado',
    'lote.done.excluded_title': '{n} quedaron fuera del ZIP',
    'lote.done.excluded.needs_review': 'sin firmar — necesita colocación manual',
    'lote.done.excluded.failed': 'no se pudo firmar',
    'lote.done.excluded.delivery_error': 'firmado, pero no se pudo guardar en el ZIP',
    'lote.done.excluded.cancelled': 'cancelado antes de firmarse',
    'lote.done.degraded_title': '{n} sin sello de tiempo',
    'lote.done.degraded_body':
      'Están firmados y son válidos, pero sin sello de tiempo su validez no sobrevive a la caducidad de tu certificado.',
    'lote.done.restart': 'Firmar otro lote',
    'lote.done.zip_note': 'El ZIP se genera en tu dispositivo. Nada se subió a ningún servidor.',
    'lote.done.recover_signed': 'Descargar de todos modos',
    'lote.done.confirm_leave_unsaved':
      'Tienes documentos firmados sin descargar. Si sales ahora, se pierden y habría que firmarlos de nuevo. ¿Salir de todos modos?',

    // Errores del lote
    'lote.error.title': 'No se pudo completar el lote',
    'lote.error.bad_pin': 'La contraseña del certificado no es correcta.',
    'lote.error.generic': 'Ocurrió un problema al firmar. Vuelve a intentarlo.',
    'lote.error.retry': 'Reintentar',
    'lote.error.stale_app':
      'La app no pudo cargar una de sus piezas, así que ningún documento llegó a firmarse. No es un problema de tus PDFs: recarga la página y vuelve a intentarlo.',
    'lote.error.reload': 'Recargar la página',
    'lote.aria.list': 'Documentos del lote',
    'lote.aria.progress': 'Progreso del lote: {n} de {total}',
  },
  en: {
    'app.title': 'firmar.ec — app',
    'hero.eyebrow': 'Electronic signature · Ecuador',
    'hero.title': 'Sign and verify PDFs with your .p12 electronic certificate.',
    'hero.lead':
      '100% in your browser. Your key never leaves your device. Open source. LOPDP-compliant by design.',
    'hero.cta_primary': 'Verify PDF',
    'hero.cta_secondary': 'Sign PDF',
    'hero.cta_tertiary': 'Institutional site',
    'footer.description':
      'Ecuadorian public PWA for signing and verifying PDFs. Open source. LOPDP-compliant by design.',
    'footer.project': 'Project',
    'footer.privacy_heading': 'Privacy',
    'footer.licencia': 'AGPL-3.0',
    'home.title': 'What would you like to do?',
    'home.firmar': 'Sign a PDF',
    'home.lote': 'Got several? Sign them all at once',
    'home.lote_desc':
      'Sign up to 50 PDFs with the same .p12 and download a ZIP. 100% in your browser.',
    'home.verificar': 'Verify a PDF',
    'home.verificar_desc':
      'Check whether a signed PDF is authentic, who signed it, and whether it was modified.',
    'home.firmar_desc':
      'Sign a PDF with your Ecuadorian digital certificate. Your private key never leaves your browser.',
    'home.sri_anchor':
      'Sign documents for your SRI procedures on gob.ec without your PDF ever leaving your browser.',
    'home.aces_count': 'Compatible with all 17 ARCOTEL-accredited CAs in Ecuador.',
    'home.sri_link': 'See the 13 SRI procedures on gob.ec',
    'verificar.title': 'Verify signature',
    'verificar.subtitle':
      'Everything runs in your browser. Your PDF is never uploaded to a server.',
    'verificar.dropzone': 'Drop a signed PDF here or',
    'verificar.dropzone_pick': 'pick a file',
    'verificar.dropzone_aria': 'Drop zone for a signed PDF',
    'verificar.dropzone_hint': 'PDF · 50 MB max',
    'verificar.processing': 'Verifying locally…',
    'verificar.no_signature': 'This PDF does not contain an electronic signature.',
    'verificar.valid': 'Valid signature',
    'verificar.valid_summary': 'The signature is authentic and the document has not been modified.',
    'verificar.warning': 'Valid signature with warnings',
    'verificar.warning_unproven_time': 'Signing date not proven',
    'verificar.warning_summary_revoked_after':
      "The signer's certificate was revoked after the proven signing date. The signature was valid when it was timestamped.",
    'verificar.warning_summary_revocation_unchecked':
      "We could not finish checking whether the signer's certificate was revoked. The signature is not reported as valid without that check.",
    'verificar.warning_summary_unproven_time':
      'The certificate chain is not valid today and no timestamp proves when this was signed. It would only be valid on the date the signer declared, which cannot be checked.',
    'verificar.warning_summary':
      'The signature is cryptographically valid, but there are points you should review.',
    'verificar.invalid': 'Invalid signature',
    'verificar.invalid_summary':
      'The signature is not valid or the document was modified after signing.',
    'verificar.invalid_summary_untrusted_root':
      "The signer's certificate is not from an ARCOTEL-accredited CA. The signature is cryptographically correct but the issuer is not recognized in Ecuador.",
    'verificar.invalid_summary_chain_incomplete':
      "We could not complete this certificate's trust chain: an intermediate certificate authority that this version of firmar.ec does not recognize yet may be missing, or the certificate may not come from an ARCOTEL-accredited entity. If you believe this is an error, update the app.",
    'verificar.invalid_summary_revoked':
      "The signer's certificate was revoked by the issuing CA before or at the time of signing.",
    'verificar.invalid_summary_key_usage':
      "The signer's certificate is not authorized to sign documents: its key usage includes neither digital signature nor non-repudiation.",
    'verificar.invalid_summary_cert_not_valid':
      "The signer's certificate was not valid on the signing date (expired or not yet issued).",
    'verificar.invalid_summary_hash_mismatch':
      'The document hash does not match the one in the signature — the PDF content was altered after signing.',
    'verificar.invalid_summary_bad_signature':
      "The document's cryptographic signature does not validate with the signer's public key.",
    'verificar.no_signature_summary': 'No PAdES signature field was detected in this PDF.',
    'verificar.detail': 'Show technical detail',
    'verificar.detail_hide': 'Hide technical detail',
    'verificar.download_report': 'Download PDF report',
    'verificar.reset': 'Verify another PDF',
    'verificar.error_title': 'Verification error',
    'verificar.error_too_large': 'File exceeds 50 MB. Reduce its size before verifying.',
    'verificar.error_not_pdf': 'Only PDF files (.pdf) are accepted.',
    'verificar.error_read': 'Could not read file.',
    'verificar.demo_banner_title': 'Demonstration mode',
    'verificar.demo_banner_body':
      '8 of 8 active ARCOTEL CAs have real roots loaded (Eclipsoft, Uanataca, ArgosData, Datil, BCE, Security Data, ANFAC, Judicatura iCert-EC). Registro Civil is not counted as an independent CA: its officials sign with certs issued by BCE and Security Data (delegation confirmed by Resolution 009-DIGERCIC-2025). 8 other ARCOTEL-listed CAs are excluded as inactive (no operational public presence).',
    'validar_cert.title': 'Validate certificate',
    'validar_cert.subtitle':
      'Upload your .p12/.pfx certificate and check its holder, validity period, and whether it comes from an ARCOTEL-accredited CA. Everything runs in your browser; the private key never leaves your device.',
    'validar_cert.pin_label': 'Certificate password',
    'validar_cert.submit': 'Validate certificate',
    'validar_cert.reset': 'Validate another certificate',
    'validar_cert.field_titular': 'Holder',
    'validar_cert.field_nombres': 'Given names',
    'validar_cert.field_apellidos': 'Surnames',
    'validar_cert.field_cedula': 'National ID',
    'validar_cert.field_ruc': 'Tax ID (RUC)',
    'validar_cert.field_ruc_empresa': 'Company tax ID (RUC)',
    'validar_cert.field_razon_social': 'Company',
    'validar_cert.field_cargo': 'Role',
    'validar_cert.field_emisor': 'Issuer (CA)',
    'validar_cert.field_serie': 'Serial number',
    'validar_cert.field_desde': 'Valid from',
    'validar_cert.field_hasta': 'Valid until',
    'validar_cert.field_estado': 'Status',
    'validar_cert.field_expirado': 'Expired',
    'validar_cert.field_revocado': 'Revoked',
    'validar_cert.revoked_unknown': 'Not verifiable',
    'validar_cert.revoked_unchecked': 'Not checked',
    'validar_cert.field_cadena': 'Trust chain',
    'common.yes': 'YES',
    'common.no': 'NO',
    'validar_cert.status_valid': 'Valid',
    'validar_cert.status_expired': 'Expired',
    'validar_cert.status_not_yet': 'Not yet valid',
    'validar_cert.chain_trusted': 'Valid — chains to an ARCOTEL-accredited CA',
    'validar_cert.chain_untrusted': 'Root not accredited by ARCOTEL',
    'validar_cert.not_accredited':
      'This certificate does not chain to any ARCOTEL-accredited CA in the TSL-EC. The certificate was read correctly, but its issuer is not recognized as a certification authority in Ecuador.',
    'validar_cert.error_pin': 'The password does not match the certificate. Please try again.',
    'validar_cert.error_parse':
      'Could not read the certificate. Check that the .p12/.pfx file is not corrupted.',
    'verify.handoff_loading': 'Loading PDF to verify…',
    'progress.parse': 'Parsing PDF structure',
    'progress.scan': 'Scanning document for signatures',
    'progress.cms': 'Decoding CMS signature',
    'progress.integrity': 'Checking document integrity',
    'progress.sig': 'Validating cryptographic signature',
    'progress.tsa': 'Verifying timestamp',
    'progress.path': 'Building trust chain',
    'progress.chain': 'Building trust chain',
    'progress.ocsp': 'Querying certificate status',
    'progress.ltv': 'Long-term validation (LTV) — may take a while',
    'progress.verify': 'Verifying signature',
    'detail.title': 'Technical detail',
    'detail.signer': 'Signer',
    'detail.signer_cn': 'Common Name (CN)',
    'detail.signer_o': 'Organization (O)',
    'detail.signer_ou': 'Organizational Unit (OU)',
    'detail.signer_serial': 'ID / Tax ID',
    'detail.issuer': 'Issuer',
    'detail.issuer_cn': 'Issuer CN',
    'detail.issuer_o': 'Root CA',
    'detail.validity': 'Certificate validity',
    'detail.valid_from': 'From',
    'detail.valid_until': 'Until',
    'detail.signature': 'Signature',
    'detail.profile': 'PAdES profile',
    'detail.digest_algo': 'Hash algorithm',
    'detail.sig_algo': 'Signature algorithm',
    'detail.signing_time': 'Claimed signing time',
    'detail.timestamp_time': 'TSA time',
    'detail.reason': 'Reason',
    'detail.location': 'Location',
    'detail.contact': 'Contact',
    'detail.integrity': 'Integrity',
    'detail.digest_match': 'Document hash matches',
    'detail.digest_match_yes': 'Yes (intact)',
    'detail.digest_match_no': 'No (altered)',
    'detail.incremental': 'Modifications after signing',
    'detail.incremental_yes': 'Yes (appended bytes)',
    'detail.incremental_no': 'No',
    'detail.covered_bytes': 'Covered bytes',
    'detail.total_bytes': 'Total bytes',
    'detail.fingerprint': 'Certificate SHA-256 fingerprint',
    'detail.matched_root': 'Trust root',
    'detail.ocsp': 'OCSP',
    'detail.ocsp_status': 'Status',
    'detail.ocsp_source': 'Source',
    'detail.ocsp_checked_at': 'Checked at',
    'detail.ocsp_revoked_at': 'Revoked at',
    'detail.ocsp_reason': 'Reason',
    'detail.ocsp_good': 'Good',
    'detail.ocsp_revoked': 'Revoked',
    'detail.ocsp_unknown': 'Unknown',
    'detail.ocsp_not_checked': 'Not checked',
    'detail.ocsp_source_live': 'Live',
    'detail.ocsp_source_cached': 'Cached',
    'detail.ocsp_source_embedded': 'Embedded',
    'detail.ocsp_source_none': 'No query',
    'detail.warnings': 'Warnings',
    'detail.engine_version': 'Engine version',
    'detail.verified_at': 'Verified at',
    'detail.engine_error': 'Internal error',
    'detail.none': '—',
    'paranoia.title': 'Paranoia mode',
    'paranoia.description': 'Verify for yourself that your private key never leaves the browser.',
    'paranoia.bundle_hash': 'Active bundle hash',
    'paranoia.advanced_warning':
      'Advanced technical view — for users familiar with CMS, ASN.1, and PKI.',
    'paranoia.dropzone_hint': 'Drop a signed PDF to inspect its raw structure.',
    'paranoia.section_summary': 'Summary',
    'paranoia.section_cms': 'CMS SignedData (decoded)',
    'paranoia.section_chain': 'Certificate chain (PEM)',
    'paranoia.section_signed_attrs': 'signedAttrs (DER hex)',
    'paranoia.section_ocsp': 'Raw OCSP response',
    'paranoia.empty': 'No data available for this section.',
    'paranoia.copy': 'Copy',
    'paranoia.copied': 'Copied',
    'notfound.title': "We couldn't find this page",
    'notfound.body':
      'The address does not match any screen in the app. The link may be misspelled or out of date.',
    'notfound.path_label': 'Attempted address',
    'notfound.cta_home': 'Go to home',
    'about.title': 'About',
    'about.intro':
      'firmar.ec is an Ecuadorian public PWA for signing and verifying PDFs, non-profit, operated by IDK Manager.',
    'about.version': 'Version',
    'about.more_info': 'More info',
    'about.license': 'License',
    'about.report_issue': 'Report issue',
    'about.bundle_hash': 'Active bundle hash',
    'about.aces_title': 'Legal compatibility',
    'about.aces_body':
      'Compatible with all 17 electronic certification authorities accredited by ARCOTEL in Ecuador. Valid for the 13 SRI procedures available on gob.ec.',
    'about.aces_link_arcotel': 'Official ARCOTEL listing',
    'about.aces_link_sri': 'SRI procedures on gob.ec',
    'theme.toggle': 'Toggle theme',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
    'lang.switch': 'Switch language',
    'lang.switch_to': 'Switch to Spanish',
    'nav.home': 'Home',
    'nav.verificar': 'Verify',
    'nav.firmar': 'Sign',
    'nav.firmar_facil': 'Easy Signing',
    'nav.validar_cert': 'Validate certificate',
    'nav.paranoia': 'Paranoia',
    'nav.about': 'About',
    'nav.more': 'More',
    'nav.menu': 'Menu',
    'nav.menu_open': 'Open menu',
    'nav.menu_close': 'Close menu',
    'a11y.skip_to_content': 'Skip to content',
    'verificar.dismiss_demo': 'Dismiss notice',
    'error.title_pick': 'We couldn’t open that file',
    'error.title_engine': 'Verification error',
    'error.engine_PARSE_ERROR':
      'We could not read the PDF structure. It may be corrupted or not a valid document.',
    'error.engine_INVALID_PDF': 'This file does not appear to be a valid PDF.',
    'error.engine_NO_SIGNATURE_FIELD': 'No PAdES signature field was found in this PDF.',
    'error.engine_TIMEOUT':
      'Verification did not respond. This usually clears by reloading the page to update to the latest version (close and reopen the app if installed).',
    'error.engine_DAMAGED':
      'The document looks incomplete or damaged: the signature covers more bytes than the file actually has. This usually happens when the download was interrupted or the file was truncated while copying. Re-download the original PDF and verify it again.',
    'error.engine_UNKNOWN': 'An unexpected error occurred during verification.',
    'error.engine_show_technical': 'Show technical detail',

    // ── F3 wizard (Sprint B adendum) ─────────────────────────────────
    'firmar.title': 'Sign PDF',
    'firmar.back': 'Back',
    'firmar.next': 'Continue',
    'firmar.skip': 'Skip',
    'firmar.cancel': 'Cancel',
    'firmar.step_of': 'Step {n} of {total}',

    'firmar.step1.title': 'Upload your PDF',
    'firmar.step1.subtitle': 'Your PDF never leaves your device.',
    'firmar.try_guided': 'Prefer step-by-step guidance with voice? Use Easy Signing',
    'firmar.step1.dropzone_mobile': 'Tap to pick a PDF',
    'firmar.step1.dropzone_desktop': 'Drop a PDF here or click to pick',
    'firmar.step1.hint': 'PDF · 50 MB max',
    'firmar.step1.preflight_signatures': 'We detected {n} prior signature(s) in this PDF.',

    'firmar.step2.title': 'Place your signature box',
    'firmar.step2.auto_searching': 'Finding the best spot for your signature…',
    'firmar.step2.subtitle_mobile': 'Tap to place · drag to move',
    'firmar.step2.subtitle_desktop': 'Drag to move · corner to resize',
    'firmar.step2.page_label': 'Page',
    'firmar.step2.page_of': 'of {total}',
    'firmar.step2.size_label': 'Size',
    'firmar.step2.size.compact': 'Compact',
    'firmar.step2.size.standard': 'Standard',
    'firmar.step2.size.large': 'Large',
    'firmar.step2.coords_label': 'Coordinates (PDF points)',
    'firmar.step2.previous_banner':
      'This PDF has {n} prior signature(s). Yours will be added without breaking them.',
    'firmar.step2.preview_cn': 'Signed by: {cn}',
    'firmar.step2.preview_placeholder': 'Signed by: [your certificate name]',
    'firmar.qr_label': 'Validation QR',
    'firmar.box_qr_placeholder': '[QR]',

    'firmar.step3.title': 'Your .p12 certificate',
    'firmar.step3.dropzone': 'Tap to pick your .p12 / .pfx certificate',
    'firmar.step3.dropzone_desktop': 'Drop your certificate here or click to pick',
    'firmar.step3.hint': 'P12 · 1 MB max',
    'firmar.step3.eci_hint':
      "It's the .p12 file you received from your CA (BCE, Security Data, ArgosData, ANFAC, etc.) — 17 CAs supported.",
    'firmar.step3.privacy':
      'Your private key never leaves your browser. We discard it as soon as signing finishes.',
    'firmar.step3.error_too_large': 'File exceeds 1 MB. Are you sure this is a .p12 / .pfx?',
    'firmar.step3.error_not_p12': 'Only .p12 or .pfx files are accepted.',

    'firmar.step4.title': 'Certificate password',
    'firmar.step4.warn':
      'Your password is wiped immediately after we import the key. Not stored. Not sent anywhere.',
    'firmar.step4.label': 'Password',
    'firmar.step4.show': 'Show password',
    'firmar.step4.hide': 'Hide password',
    'firmar.step4.cta': 'Verify password',
    'firmar.step4.lost':
      "If you forgot your password, contact your CA. firmar.ec can't help recover it.",
    'firmar.step4.retype_after_back': 'For security, please retype your password.',

    'firmar.step5.title': 'Optional details',
    'firmar.step5.subtitle': "These go as signed metadata. They don't appear in the visible box.",
    'firmar.step5.disclosure': 'Add reason or location (optional)',
    'firmar.step5.reason_label': 'Reason',
    'firmar.step5.reason_placeholder': 'e.g. Approved',
    'firmar.step5.location_label': 'Location',
    'firmar.step5.location_placeholder': 'e.g. Quito, Ecuador',
    'firmar.step5.counter': '{n}/200',

    'firmar.step6.title': 'Ready to sign',
    'firmar.step6.summary': 'Summary',
    'firmar.step6.doc_section': 'Document',
    'firmar.step6.signer_section': 'Signer',
    'firmar.step6.signer_issued_by': 'Issued by {issuer}',
    'firmar.step6.signer_valid_until': 'Valid until {date}',
    'firmar.step6.box_section': 'Signature box',
    'firmar.step6.box_value': 'page {p} · {size} · ({x},{y})',
    'firmar.step6.attrs_section': 'Details',
    'firmar.step6.attrs_no_reason': 'No reason',
    'firmar.step6.attrs_no_location': 'No location',
    'firmar.step6.previous_section': 'Prior signatures',
    'firmar.step6.previous_value': '{n} · yours will be added',
    'firmar.step6.cta': 'Sign PDF',
    'firmar.step6.signing': 'Signing…',
    'firmar.step6.signing_hint': "This takes ~2-5 seconds. Don't close the tab.",
    'firmar.step6.stage.parse_pfx': 'Reading certificate',
    'firmar.step6.stage.import_key': 'Importing key',
    'firmar.step6.stage.load_pdf': 'Loading PDF',
    'firmar.step6.stage.build_cms': 'Building CMS signature',
    'firmar.step6.stage.sign': 'Signing cryptographically',
    'firmar.step6.stage.assemble_pades': 'Assembling PAdES',
    'firmar.step6.stage.incremental': 'Applying incremental update',

    'firmar.step7.success_title': 'PDF signed successfully',
    'firmar.step7.success_subtitle': 'Done. Your signed PDF is downloaded.',
    'firmar.step7.filename_suffix': '-signed',
    'firmar.step7.size_count': '{kb} KB · {n} signature(s)',
    'firmar.step7.download': 'Download',
    'firmar.step7.share': 'Share',
    'firmar.step7.verify_now': 'Verify this PDF',
    'firmar.step7.privacy_done': 'Your key and password have been discarded.',
    'firmar.step7.again': 'Sign another PDF',
    'firmar.step7.no_download_hint': "Didn't download? Tap again.",

    'firmar.handoff.heading': 'Send signed document',
    'firmar.handoff.subtitle':
      'Return the signed PDF to the app that sent it. Your key and the signature never leave your device.',
    'firmar.handoff.send': 'Send signed',
    'firmar.handoff.sending': 'Sending…',
    'firmar.handoff.success': 'Request registered and re-sent over WhatsApp.',
    'firmar.handoff.success_no_wa': 'Request registered. Download your signed copy just in case.',
    'firmar.handoff.error': 'Could not send. Download your signed copy and try again.',

    'firmar.error.bad_pdf.title': 'Invalid PDF',
    'firmar.error.bad_pdf.body': "This file doesn't look like a valid PDF.",
    'firmar.error.pdf_too_large.title': 'PDF too large',
    'firmar.error.pdf_too_large.body': 'The PDF is over 50 MB. Reduce its size before signing.',
    'firmar.error.pdf_encrypted.title': 'Encrypted PDF',
    'firmar.error.pdf_encrypted.body':
      "We can't sign a password-protected PDF. Remove the protection first.",
    'firmar.error.bad_p12.title': 'Not a .p12',
    'firmar.error.bad_p12.body': "This file doesn't look like a valid .p12 / .pfx certificate.",
    'firmar.error.bad_pin.title': 'Wrong password',
    'firmar.error.bad_pin.body': "The password doesn't match. Try again.",
    'firmar.error.no_signing_cert.title': 'No signing cert',
    'firmar.error.no_signing_cert.body':
      'This .p12 has no certificate with "digital signature" usage.',
    'firmar.error.weak_alg.title': 'Deprecated algorithm',
    'firmar.error.weak_alg.body':
      'Your certificate uses a deprecated algorithm (SHA-1 or RSA<2048) and is not safe to sign with. Renew it with your CA.',
    'firmar.error.cert_expired.title': 'Expired certificate',
    'firmar.error.cert_expired.body':
      'Your certificate expired on {date}. You need a new one to sign.',
    'firmar.error.cert_not_yet_valid.title': 'Certificate not yet valid',
    'firmar.error.cert_not_yet_valid.body':
      "Your certificate isn't valid yet (it activates on {date}).",
    'firmar.error.visible_sig_oob.title': 'Box out of bounds',
    'firmar.error.visible_sig_oob.body':
      'The signature box ended up outside the page edges. Adjust it and try again.',
    'firmar.error.webcrypto_unsupported.title': 'Browser not supported',
    'firmar.error.webcrypto_unsupported.body':
      "Your browser doesn't support the Web Crypto API. Use a recent Chrome, Firefox or Safari.",
    'firmar.error.sign_failed.title': 'Signing failed',
    'firmar.error.sign_failed.body':
      'Something failed while building the signature. Try again; if it persists, open an issue on GitHub.',
    'firmar.error.timeout.title': 'Timed out',
    'firmar.error.timeout.body': 'Signing took too long (>30s). Try a smaller PDF.',
    'firmar.error.abort.title': 'Aborted',
    'firmar.error.abort.body': 'Signing aborted.',
    'firmar.error.unknown.title': 'Unexpected error',
    'firmar.error.unknown.body': 'Something went wrong. Reload the page and try again.',

    'firmar.aria.progress': 'Sign wizard progress, step {n} of {total}',
    'firmar.aria.box_placer': 'Signature box, drag or use arrow keys to move',
    'firmar.aria.box_position': 'Position: x {x}, y {y}, width {w}, height {h}',
    'firmar.aria.pin_show': 'Show password',
    'firmar.aria.pin_hide': 'Hide password',
    'firmar.aria.dropzone_p12': 'Drop or pick a .p12 / .pfx certificate',
    'firmar.aria.signing_busy': "Signing, don't close the tab",

    // ── v0.4.0 share target & install prompt ─────────────────────────────
    'share.processing': 'Processing the file you shared…',
    'share.waiting_hint':
      'If nothing happens in a few seconds, go back to the home page and pick the PDF manually.',
    'share.error.not_pdf': 'That file does not look like a PDF.',
    'share.error.too_big': 'That PDF is over 50 MB. Reduce its size before sending it again.',
    'share.error.read': "We couldn't read the shared file.",
    'share.error.no_file': 'No file was received. Go back to your app and share it again.',
    'share.error.invalid_pdf': 'The file does not look like a valid PDF.',
    'share.error.internal': 'An error occurred while processing the file. Try again.',
    'share.back_home': 'Back to home',
    'install.prompt.title': 'Install firmar.ec',
    'install.prompt.body':
      'Install the app to receive PDFs straight from WhatsApp, Gmail and any messaging app.',
    'install.prompt.title_desktop': 'Create a desktop shortcut',
    'install.prompt.body_desktop':
      'Install firmar.ec on your desktop to open it in one click, in its own window with no tabs.',
    'install.prompt.cta': 'Install',
    'install.prompt.cta_how': 'How to install',
    'install.prompt.dismiss': 'Not now',
    'install.menu': 'Install app',
    'install.guide.title': 'Install firmar.ec on your phone',
    'install.guide.value':
      'Receive PDFs from WhatsApp and sign them instantly. Works offline and your key never leaves your device.',
    'install.guide.android_cta': 'Install now',
    'install.guide.ios_title': 'On iPhone or iPad (Safari):',
    'install.guide.ios_step1': 'Tap the Share button in the Safari bar.',
    'install.guide.ios_step2': 'Scroll and choose “Add to Home Screen”.',
    'install.guide.ios_step3': 'Tap “Add”. The icon lands on your home screen.',
    'install.guide.ios_nonsafari':
      'On iPhone/iPad you can only install from Safari. Open firmar.ec in Safari and try again.',
    'install.guide.android_title': 'On Android (Chrome):',
    'install.guide.android_step1': 'Tap the ⋮ menu (top right).',
    'install.guide.android_step2': 'Choose “Install app” or “Add to Home screen”.',
    'install.guide.android_step3': 'Confirm “Install”. The icon lands on your home screen.',
    'install.guide.android_note':
      'If you installed it before, Chrome won’t offer it again: open it from your home screen, or use the ⋮ menu if you removed it.',
    'install.guide.generic':
      'Open your browser menu (⋮) and choose “Install app” or “Add to Home Screen”.',
    'install.guide.close': 'Got it',
    'sw.update.title': 'New version available',
    'sw.update.body': 'Reload to use the latest firmar.ec.',
    'sw.update.cta': 'Reload',
    'sw.update.applying': 'Applying…',
    'sw.update.held.title': 'A new version is waiting',
    'sw.update.held.body':
      'We are not reloading now so you do not lose the document you have in progress. Finish, then reload whenever you want.',
    'home.share_anchor.title': 'Receive a PDF from WhatsApp or Gmail',
    'home.share_anchor.subtitle':
      'firmar.ec acts as a destination for the system Share Sheet. Sign or verify in seconds, without saving the file anywhere.',
    'home.share_anchor.step1': 'Tap “Share” or “Open with” in your messaging or email app.',
    'home.share_anchor.step2': 'Pick firmar.ec from the system menu.',
    'home.share_anchor.step3': 'Sign or verify and send it back in seconds.',
    'home.share_anchor.install_hint':
      'You need to install the app first (the prompt appears below). On iOS, use Safari Share Sheet → “Add to Home Screen”.',
    'home.sponsor.eyebrow': 'Sponsors',
    'home.sponsor.cta': 'Your brand here — be the first sponsor',
    'footer.sponsor': 'Sponsor firmar.ec',
    'home.facil.title': 'Easy Signing — with a voice that guides you',
    'home.facil.desc':
      "First time? We'll walk you through it, step by step, no rush and no jargon.",
    'home.facil.cta': 'Start',
    'about.share_target_capability':
      'Compatible with WhatsApp, Gmail, Outlook and any messaging app on Android and iOS.',
    'about.qr_title': 'Validation QR code',
    'about.qr_description':
      'Every signature includes a scannable QR code that leads to the public verification of the document, just like FirmaEC.',
    'footer.copyright': '© 2026 firmar.ec',
    'footer.privacy_claim': 'No tracking. No accounts. Your PDF never leaves your browser.',
    'footer.github_repo': 'Source code',
    'footer.version_label': 'version',
    'footer.about_link': 'About',
    'footer.institutional': 'Institutional site',
    'about.full_docs_cta_title': 'Full documentation at firmar.ec',
    'about.full_docs_cta_body':
      'FAQ, glossary, comparisons, legal guides and the full project context on the institutional site.',
    'about.full_docs_cta_link': 'Go to firmar.ec',
    'footer.operated_by': 'Operated by',
    'about.idk_credit_label': 'A project by',
    'about.idk_credit_body':
      'firmar.ec is operated non-commercially by IDKMANAGER, an Ecuadorian technology company headquartered in Quito.',
    'about.idk_credit_aria': 'IDKMANAGER — visit idkmanager.com',

    // ── F3.5 WhatsApp inbox ──────────────────────────────────────────────
    'inbox.title': 'WhatsApp inbox',
    'inbox.subtitle': 'Pick up the PDFs sent to the firmar.ec bot.',
    'inbox.empty_state.title': 'No PDFs yet',
    'inbox.empty_state.description':
      'Send a PDF to our WhatsApp bot and you will get a 6-digit code to open it here.',
    'inbox.otp.label': '6-digit code',
    'inbox.otp.placeholder': '123456',
    'inbox.otp.hint': 'We send it to the WhatsApp number you used to send the PDF.',
    'inbox.otp.submit': 'Open inbox',
    'inbox.otp.verifying': 'Verifying…',
    'inbox.otp.error_invalid': 'Wrong or expired code.',
    'inbox.otp.error_rate_limited': 'Too many attempts. Wait a few minutes.',
    'inbox.otp.error_generic': 'We could not verify the code. Try again.',
    'inbox.list.title': 'Your pending PDFs',
    'inbox.list.empty': 'No pending PDFs for this code.',
    'inbox.list.filename_unknown': 'WhatsApp PDF',
    'inbox.list.filename_caption': 'WhatsApp does not keep the original filename.',
    'inbox.list.size_kb': '{value} KB',
    'inbox.list.size_mb': '{value} MB',
    'inbox.list.from_masked': 'From {phone}',
    'inbox.list.created_at_just_now': 'just now',
    'inbox.list.created_at_minutes_ago': '{n} min ago',
    'inbox.list.created_at_hours_ago': '{n} h ago',
    'inbox.actions.sign': 'Sign',
    'inbox.actions.verify': 'Verify',
    'inbox.actions.download': 'Download (unsigned)',
    'inbox.actions.opening': 'Opening…',
    'inbox.error.decrypt_failed': 'We could not decrypt the PDF. Make sure the code is correct.',
    'inbox.error.fetch_failed': 'We could not download the PDF. Check your connection.',
    'inbox.idle.reentry_required': 'For security, please re-enter your code.',
    'inbox.outbox.heading': 'Send signed copy via WhatsApp',
    'inbox.outbox.resend_original': 'Send back to original sender',
    'inbox.outbox.resend_phone': 'Send to another number',
    'inbox.outbox.phone_label': 'WhatsApp number',
    'inbox.outbox.phone_placeholder': '+593 9 1234 5678',
    'inbox.outbox.phone_hint': 'Ecuador format: +593 followed by 9 digits.',
    'inbox.outbox.phone_invalid': 'Invalid number. Use +593XXXXXXXXX.',
    'inbox.outbox.send': 'Send',
    'inbox.outbox.sending': 'Sending…',
    'inbox.outbox.cancel': 'Cancel',
    'inbox.outbox.success': 'PDF sent via WhatsApp.',
    'inbox.outbox.error_generic': 'We could not send the PDF. Try again.',
    'inbox.outbox.error_rate_limited': 'Too many sends. Wait a few minutes.',
    'inbox.outbox.error_unauthorized': 'Session expired. Re-enter your code.',
    // F6 — Configuracion / TSA settings + sign progress + verify badge
    'nav.configuracion': 'Settings',
    'configuracion.title': 'Settings',
    'configuracion.subtitle':
      'Adjust the timestamp authority and other preferences. Everything stays on this device.',
    'configuracion.saved': 'Saved',
    'configuracion.reset': 'Restore defaults',
    'configuracion.tsa.section_title': 'Time-stamp',
    'configuracion.tsa.section_lead':
      'Optional. Off by default so signatures match the FirmaEC desktop output (PAdES B-B). When enabled, each signature embeds an RFC 3161 FreeTSA token proving the exact date (B-T profile).',
    'configuracion.tsa.toggle_label': 'Embed RFC 3161 timestamp',
    'configuracion.tsa.toggle_hint':
      'Off by default: the Ecuadorian Judiciary validator rejects the FreeTSA timestamp. Enable only if your counterparty accepts B-T.',
    'configuracion.tsa.url_label': 'TSA URL',
    'configuracion.tsa.url_hint': 'RFC 3161 endpoint. Default: public FreeTSA.',
    'configuracion.tsa.url_invalid': 'Invalid URL',
    'configuracion.tsa.url_must_be_https': 'URL must use https://',
    'configuracion.tsa.url_csp_warning': 'A non-default URL may be blocked by the deployment CSP.',
    'configuracion.tsa.timeout_label': 'Timeout (ms)',
    'configuracion.tsa.timeout_hint':
      'Between 1000 and 60000. Signing continues even if the TSA is slow.',
    'configuracion.tsa.probe_button': 'Test TSA',
    'configuracion.tsa.probe_running': 'Testing…',
    'configuracion.tsa.probe_ok': 'TSA responded',
    'configuracion.tsa.probe_error': 'TSA failed',
    // F7 — LTV settings
    'configuracion.ltv.section_title': 'Long-term validity (LT/LTA)',
    'configuracion.ltv.section_lead':
      'Optional. Off by default. Embeds revocation material (OCSP/CRL) and an archive timestamp into the PDF to resist certificate expiry. The Ecuadorian Judiciary validator runs live OCSP itself, so LTV is not needed to validate there.',
    'configuracion.ltv.toggle_lt_label': 'Enable LT (embedded DSS)',
    'configuracion.ltv.toggle_lt_desc':
      'Appends OCSP/CRL to the PDF after signing. Without LT, the signature is still valid.',
    'configuracion.ltv.toggle_lta_label': 'Enable LTA (archive timestamp)',
    'configuracion.ltv.toggle_lta_desc':
      'Adds a document-level timestamp after the DSS is embedded. Requires LT.',
    'configuracion.ltv.ocsp_url_label': 'OCSP URL (optional)',
    'configuracion.ltv.ocsp_url_hint':
      "Use only if your CA exposes a responder different from the cert's AIA. Empty = AIA discovery.",
    'configuracion.ltv.ocsp_url_invalid': 'OCSP URL is not valid',
    'configuracion.ltv.ocsp_url_must_be_https': 'OCSP URL must use https://',
    'configuracion.ltv.ocsp_url_csp_warn':
      'Custom URLs require the operator to widen the CSP connect-src directive. The /api/ocsp proxy is documented but not yet implemented (F7.5).',
    'configuracion.ltv.timeout_label': 'OCSP/CRL timeout (ms)',
    'configuracion.ltv.timeout_hint': 'Between 1000 and 60000. CRL is tried if OCSP times out.',
    'configuracion.ltv.probe_button': 'Test OCSP/CRL',
    'configuracion.ltv.probe_running': 'Testing…',
    'configuracion.ltv.probe_ok': 'OCSP/CRL connectivity OK',
    'configuracion.ltv.probe_error': 'LT connectivity failed',
    'configuracion.ltv.probe_no_url': 'Provide an OCSP URL to test connectivity.',
    // F7 — LTV badge (verificar + firmar)
    'ltv.badge.lta_title': 'Long-term archive',
    'ltv.badge.lta_detail': 'Embeds {ocsps} OCSP · {crls} CRL · sealed {datetime}',
    'ltv.badge.lt_title': 'Long-term validity',
    'ltv.badge.lt_detail': 'Embeds {ocsps} OCSP · {crls} CRL',
    'ltv.badge.tooltip_retrospective_ok': 'Revocation status retrospectively validated.',
    'ltv.badge.tooltip_retrospective_unverified': 'Retrospective status inconclusive.',
    'ltv.detail.section_title': 'DSS · Long-term validation',
    'ltv.detail.dss_present': 'DSS present',
    'ltv.detail.dss_absent': 'No DSS',
    'ltv.detail.embedded_ocsp': 'Embedded OCSP',
    'ltv.detail.embedded_crl': 'Embedded CRL',
    'ltv.detail.retrospective_valid': 'Retrospective validity',
    'ltv.detail.retrospective_yes': 'Yes',
    'ltv.detail.retrospective_no': 'No',
    'ltv.detail.archive_ts': 'Archive timestamp',
    'ltv.detail.archive_none': 'No archive timestamp',
    // F7 — sign progress stages
    'firmar.step6.stage.fetch_ocsp': 'Fetching OCSP',
    'firmar.step6.stage.fetch_crl': 'Fetching CRL',
    'firmar.step6.stage.build_dss': 'Building DSS',
    'firmar.step6.stage.document_timestamp': 'Sealing archive',
    // F6 — Firmar progress / toast / badge
    'firmar.step6.stage.request_timestamp': 'Requesting timestamp',
    'firmar.tsa.requesting': 'Requesting timestamp…',
    'firmar.tsa.gold': 'Timestamped signature',
    'firmar.tsa.gold_detail': 'Stamped by {tsa} · {datetime}',
    'firmar.tsa.fallback_warn': 'Timestamp unavailable — the signature is still valid.',
    'firmar.tsa.failed.timeout': 'The TSA did not answer in time.',
    'firmar.tsa.failed.network': 'Could not reach the TSA.',
    'firmar.tsa.failed.rate_limited': 'The TSA rate-limited the request. Try again later.',
    'firmar.tsa.failed.rejected': 'The TSA rejected the request.',
    'firmar.tsa.failed.malformed': 'The TSA response could not be parsed.',
    'firmar.tsa.failed.disabled': 'Timestamp disabled in Settings.',
    // F6.2 — multi-firma informational pill (re-signing already-signed PDF)
    'firmar.tsa.multifirma_pill_title': 'Additional signature on already-signed PDF',
    'firmar.tsa.multifirma_pill_body':
      'RFC 3161 timestamp only applies to the first signature on a document. Your signature is valid; prior signatures keep their own timestamps.',
    // F1 — incomplete intermediate chain (bundle + AIA couldn't resolve it). Never blocks the download.
    'firmar.chain.incomplete_warn':
      "We couldn't confirm your certificate's full trust chain — the PDF is already signed and downloaded, but it may need manual verification at the destination.",
    // F6 — Verificar / TimestampBadge
    'verificar.tsa.gold': 'TSA-stamped',
    'verificar.tsa.gold_detail': 'Issued by {tsa} · {datetime}',
    'verificar.tsa.silver': 'Timestamp present, not verified',
    'verificar.tsa.silver_reason.imprint_mismatch': 'stamp imprint does not match the signature',
    'verificar.tsa.silver_reason.sig_invalid': 'TSA signature did not validate',
    'verificar.tsa.silver_reason.chain_invalid': 'TSA chain is not trusted',
    'verificar.tsa.silver_reason.expired': 'TSA certificate expired',
    'verificar.tsa.silver_reason.malformed': 'stamp could not be parsed',
    'verificar.tsa.silver_reason.no_tsa_cert': 'TSA certificate missing in the stamp',
    // F6.1 — QR deep-link context (the QR is just a shortcut to the verifier;
    // it does not verify on its own — you must upload the PDF, like the national standard)
    'verificar.qr.banner_title': 'You arrived from a firmar.ec QR',
    'verificar.qr.banner_subtitle':
      'Upload the signed PDF here to validate its signature cryptographically. Everything happens in your browser; the QR alone verifies nothing.',
    // F1 guided mode — "Easy Sign" (#/firmar-facil). On-screen copy, no voice yet.
    'guided.start.title': 'Signing is easy',
    'guided.start.subtitle': "I'll guide you step by step.",
    'guided.start.cta': 'Start',
    'guided.step1.title': 'Choose your document',
    'guided.step1.cta': 'Choose my document',
    'guided.step1.drop_sub': 'Tap here to find your PDF',
    'guided.placer.title': 'Where does your signature go?',
    'guided.placer.question': 'Your signature will go here. Is that okay?',
    'guided.placer.tap_hint':
      'Tap the document where you want your signature, or confirm the suggested spot.',
    'guided.placer.confirm': 'Yes, continue',
    'guided.placer.change': 'Choose another spot',
    'guided.placer.grid_hint': 'Tap one of the numbered options.',
    'guided.placer.grid_option': 'Option {n}',
    'guided.placer.grid_confirm': 'Confirm here',
    'guided.placer.grid_back': 'See the suggested position',
    'guided.cert.title': 'Do you have your signature?',
    'guided.cert.question': 'Do you have your signature file?',
    'guided.cert.yes': 'Yes, I have it',
    'guided.cert.no': "No / I don't know",
    'guided.cert.help': "Don't worry, we'll help you get it.",
    'guided.cert.buy': 'Buy my signature',
    'guided.cert.whatsapp': 'Message us on WhatsApp',
    'guided.cert.pick': 'Find my file',
    'guided.pin.title': 'Enter your password',
    'guided.pin.hint': "It's your signature's password. Watch upper- and lowercase letters.",
    'guided.pin.error': 'The password is incorrect. Clear it and type it again, slowly.',
    'guided.confirm.title': 'Review before signing',
    'guided.confirm.cta': 'Sign now',
    'guided.done.title': 'Done! Your document is signed',
    'guided.done.save': 'Save',
    'guided.done.share': 'Send via WhatsApp',
    'guided.help.sticky': 'Need help? Message us on WhatsApp',
    'guided.voice.toggle_on': 'Voice on',
    'guided.voice.toggle_off': 'Voice off',
    // F2a guided mode — per-step narration script (docs/plan-modo-guiado-firmar-facil.md §4).
    'guided.voice.play': 'Listen',
    'guided.voice.stop': 'Stop',
    'guided.voz.bienvenida':
      "Hi. I'll walk you through signing your document, step by step. It's easy. Tap the 'Start' button.",
    'guided.voz.cargar_pdf':
      "Step one. Find the document you want to sign. Tap the big button that says 'Choose my document'.",
    'guided.voz.pdf_ok': "Great. I've got your document. Let's move to the next step.",
    'guided.voz.ubicar_firma':
      "Step two. Look at the screen. The box shows where your signature will go. If it looks right, tap 'Yes, continue'. If you'd rather choose another spot, tap 'Choose another spot'.",
    'guided.voz.cert_pregunta':
      'Step three. To sign, you need your electronic signature file. It is also called a certificate. Do you have it on this device?',
    'guided.voz.cert_no':
      "Don't worry. We can help you get your signature. Tap 'Buy my signature' to buy it now, or 'Message us on WhatsApp' if you'd like us to help.",
    'guided.voz.cargar_p12':
      "Find your signature file. It's usually in Downloads and ends in dot p one two. Tap 'Find my file'.",
    'guided.voz.pin':
      "Step four. Type your signature's password. It's the one you got when you bought it. Type it carefully: upper and lower case letters matter.",
    'guided.voz.pin_error':
      "The password is not correct. Don't worry, it's okay. Clear it and type it again, slowly.",
    'guided.voz.confirmar':
      "Step five. Check that everything looks right: your name and your document. If it's correct, tap 'Sign now'.",
    'guided.voz.firmando': "I'm signing your document. Please wait a moment.",
    'guided.voz.listo':
      "Done! Your document is now signed. Tap 'Download' to save it, or 'Share' if you want to send it.",
    'guided.voz.ayuda_lugar':
      'Tap the spot on the page where you want your signature. You can choose the first or the last page.',
    // F3 polish — "Fe" mascot, contextual <details> help, and "resume where you left off".
    'guided.mascot.welcome': "Hi, I'm Fe. I'll help you sign, it's easy.",
    'guided.mascot.done': 'Well done! Your document is now signed.',
    'guided.help.why': 'Why do you need this?',
    'guided.help.cert':
      'Your electronic signature is a special file (a certificate) that identifies you legally, like a digital ID card. We need it to sign the document on your behalf. It never leaves your device.',
    'guided.help.pin':
      "It's the password that protects your electronic signature. You got it when you bought it. No one else knows it, not even us.",
    'guided.resume.question': 'Pick up where you left off?',
    'guided.resume.body':
      "Last time you reached step {step}. For your safety we don't save your document or password, so you'll choose your file again.",
    'guided.resume.yes': "Yes, let's continue",
    'guided.resume.restart': 'Start over',

    // ---- Batch signing ----
    'lote.title': 'Sign several PDFs',
    'lote.subtitle':
      'Sign up to {max} documents with one certificate. Everything happens in your browser: neither the PDFs nor your password leave this device.',
    'lote.step.select': 'Choose documents',
    'lote.step.review': 'Review',
    'lote.step.sign': 'Sign',
    'lote.step.done': 'Download',

    // Step 1 — selection
    'lote.select.dropzone': 'Drop your PDFs here or',
    'lote.select.pick': 'choose them',
    'lote.select.aria': 'Area to drop or choose several PDFs',
    'lote.select.hint': 'Up to {max} files · {size} max each',
    'lote.select.count': '{n} of {max} documents',
    'lote.select.add_more': 'Add more',
    'lote.select.clear': 'Remove all',
    'lote.select.remove_aria': 'Remove {name} from the batch',
    'lote.select.empty_title': "You haven't chosen any documents yet",
    'lote.select.empty_body': 'You can drop several PDFs at once, or pick them one by one.',
    'lote.select.continue': 'Review all {n}',

    // Rejections — each one says why; none vanishes silently
    'lote.reject.title': "{n} files weren't added",
    'lote.reject.not_pdf': 'is not a PDF',
    'lote.reject.file_too_large': 'is over {size}',
    'lote.reject.empty': 'is empty',
    'lote.reject.too_many': 'exceeds the {max} limit',
    'lote.reject.dismiss': 'Got it',
    'lote.reject.zip_too_large':
      "The batch doesn't fit in a single ZIP. Remove some documents and sign them in two rounds.",

    // Step 2 — placement review
    'lote.review.title': 'Where your signature will land',
    'lote.review.subtitle':
      "We check every document without opening your certificate. We haven't asked for your password yet.",
    'lote.review.progress': 'Checking {n} of {total}…',
    'lote.review.ready': 'Ready to sign',
    'lote.review.needs_review': 'Needs manual placement',
    'lote.review.unreadable': 'Cannot be read',
    'lote.review.page_of': 'page {p} of {total}',
    'lote.review.source.empty-field': "in the document's own signature field",
    'lote.review.source.anti-overlap': 'next to the signature already there',
    'lote.review.source.default-footer': 'at the foot of the page',
    'lote.review.source.free-space': 'in the first free space',
    'lote.review.source.reserved-gap': 'in the reserved signature gap',
    'lote.review.source.text-anchor': 'near where the document says "Signature"',
    'lote.review.reason.document_has_no_pages': 'the document has no pages',
    'lote.review.reason.no_free_slot': 'no blank space left that would not cover the text',
    'lote.review.reason.encrypted': 'the PDF is password-protected',
    'lote.review.reason.unreadable': 'the file is damaged or not a valid PDF',
    'lote.review.reason.empty_sig_field_page_missing_geometry':
      "couldn't read the page size for an empty signature field — review this document manually",
    'lote.review.reason.empty_field_conflicts_with_prior_signature':
      'its signature box falls on top of an earlier signature',
    'lote.review.reason.analysis_timeout':
      'the document took too long to analyze; place it by hand',
    'lote.review.reason.analysis_failed':
      "this document's analysis could not complete; place it by hand",
    'lote.review.reason.file_unavailable': 'the file is no longer available — pick it again',
    'lote.review.excluded_note':
      "These {n} won't be signed in the batch. You can remove them, or sign them later one by one placing the signature by hand.",
    'lote.review.all_excluded':
      'None of the documents can be signed automatically. Review the list before continuing.',
    'lote.review.continue': 'Sign {n} documents',
    'lote.review.continue_one': 'Sign 1 document',
    'lote.review.sign_one_manually': 'Sign this one by hand',
    'lote.review.manual_placed': 'Placed by hand',
    'lote.review.propagated_exact': 'uses the position you placed',
    'lote.review.propagated_moved': 'in another free spot: yours was taken',
    'lote.review.propagating': 'Applying your placement…',
    'lote.review.adjust': 'Adjust',
    'lote.review.propagation_failed':
      "Couldn't apply your placement to the other documents — you can place them by hand.",
    'lote.review.propagation_failed_detail': "couldn't apply your placement here",

    // Step 2 (sub-view) — manual placer for one document in the batch
    'lote.placer.title': 'Place the signature',
    'lote.placer.subtitle':
      'Drag the box to where you want the signature to land in this document. It only affects this file.',
    'lote.placer.loading': 'Opening the document…',
    'lote.placer.load_error':
      "This document couldn't be opened. Try again or remove it from the batch.",
    'lote.placer.confirm': 'Confirm placement',
    'lote.placer.cancel': 'Cancel',
    'lote.placer.overlap_warning':
      'This position overlaps a signature that already exists in the document.',
    'lote.placer.scan_incomplete_warning':
      'Part of this document could not be read: there may be prior signatures you cannot see. Check it before continuing.',
    'lote.placer.overlap_confirm': 'Yes, place it here anyway',

    // Step 3 — certificate, PIN and signing
    'lote.sign.title': 'Your certificate',
    'lote.sign.subtitle':
      'The same certificate signs all {n} documents. The password is asked once.',
    'lote.sign.cta': 'Sign all {n}',
    'lote.sign.running_title': 'Signing your batch',
    'lote.sign.running_body': "Don't close this tab. You can stop it whenever you want.",
    'lote.sign.progress': '{done} of {total} signed',
    'lote.sign.cancel': 'Stop',
    'lote.sign.cancelling': 'Stopping…',
    'lote.sign.status.pending': 'Waiting',
    'lote.sign.status.signing': 'Signing…',
    'lote.sign.status.done': 'Signed',
    'lote.sign.status.failed': 'Could not be signed',
    'lote.sign.status.needs_review': 'Unsigned — needs manual placement',
    'lote.sign.status.cancelled': 'Cancelled',

    // Step 4 — result
    'lote.done.title': 'Batch signed',
    'lote.done.title_partial': 'Batch signed with exceptions',
    'lote.done.title_none': 'No document was signed',
    'lote.done.summary': '{n} documents signed and ready to download.',
    'lote.done.summary_one': '1 document signed and ready to download.',
    'lote.done.download': 'Download ZIP ({size})',
    'lote.done.downloaded': 'Downloaded',
    'lote.done.excluded_title': '{n} were left out of the ZIP',
    'lote.done.excluded.needs_review': 'unsigned — needs manual placement',
    'lote.done.excluded.failed': 'could not be signed',
    'lote.done.excluded.delivery_error': 'signed, but could not be stored in the ZIP',
    'lote.done.excluded.cancelled': 'cancelled before being signed',
    'lote.done.degraded_title': '{n} without a timestamp',
    'lote.done.degraded_body':
      "They are signed and valid, but without a timestamp their validity won't outlive your certificate's expiry.",
    'lote.done.restart': 'Sign another batch',
    'lote.done.zip_note': 'The ZIP is built on your device. Nothing was uploaded to any server.',
    'lote.done.recover_signed': 'Download anyway',
    'lote.done.confirm_leave_unsaved':
      'You have signed documents you have not downloaded yet. Leaving now loses them and they would need to be signed again. Leave anyway?',

    // Batch errors
    'lote.error.title': 'The batch could not be completed',
    'lote.error.bad_pin': 'The certificate password is not correct.',
    'lote.error.generic': 'Something went wrong while signing. Please try again.',
    'lote.error.retry': 'Retry',
    'lote.error.stale_app':
      "The app could not load one of its own pieces, so no document was signed. It's not a problem with your PDFs: reload the page and try again.",
    'lote.error.reload': 'Reload the page',
    'lote.aria.list': 'Documents in the batch',
    'lote.aria.progress': 'Batch progress: {n} of {total}',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['es'];

// Reactive global lang state via Svelte 5 runes (.svelte.ts extension required)
let _lang = $state<Lang>(initialLang());

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = localStorage.getItem('lang') as Lang | null;
    if (saved === 'es' || saved === 'en') return saved;
  } catch (_) {}
  const nav = navigator?.language ?? 'es';
  return nav.startsWith('en') ? 'en' : 'es';
}

export function getLang(): Lang {
  return _lang;
}
export function setLang(next: Lang): void {
  _lang = next;
  try {
    localStorage.setItem('lang', next);
  } catch (_) {}
  document.documentElement.lang = next === 'es' ? 'es-EC' : 'en-US';
}

export function t(key: UIKey): string {
  return (
    (ui[_lang] as Record<string, string>)[key] ?? (ui.es as Record<string, string>)[key] ?? key
  );
}

/**
 * Translate + interpolate `{name}` placeholders. Missing args render as empty string.
 * Used for keys with parameters: `firmar.step_of` ({n}), `firmar.step6.box_value` ({p,size,x,y}).
 */
export function tp(key: UIKey, params: Record<string, string | number>): string {
  const raw = t(key);
  return raw.replace(/\{(\w+)\}/g, (_, name) => {
    const v = params[name];
    return v === undefined || v === null ? '' : String(v);
  });
}
