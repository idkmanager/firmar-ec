# PWA changelog

## 0.30.0 — sin publicar

- «Validar certificado»: si la firma ya venció o le quedan 30 días o menos, dice cuántos y ofrece comprar la nueva en tienda.firmar.ec. Antes solo mostraba la fecha.
- «Firmar»: con un certificado vencido, el error ofrecía un recordatorio de calendario; ahora lleva a comprar uno nuevo.
- El aviso es el mismo que ya salía después de firmar, con enlaces medibles por pantalla (`validar_cert`, `firmar_cert_expired`, `firmar_expiry`).

## 0.29.3 — 2026-12-14

- node-forge 1.4.1 y vite 6.4.4+ por parches de seguridad.
- Firmar en lote: un .p12 con un número de iteraciones de MAC fuera de rango ya no se muestra como «PIN incorrecto».

## 0.29.2 — 2026-12-09

- «Recordármelo» descarga un calendario de renovación generado en el dispositivo cuando se conoce el vencimiento del certificado. El evento se programa 30 días antes de vencer o para mañana si esa fecha ya pasó.

## 0.29.1 — 2026-10-22

- QR de la estampa: el cargo (`2.5.4.12`) y el identificador de la organización (`2.5.4.97`) del DN del certificado salen ahora
  como `title=` y `organizationIdentifier=` en vez de su número, que el teléfono subrayaba como si fueran enlaces. Firmador 0.13.1.

## 0.29.0 — 2026-10-22

- El QR de la estampa de firma ahora muestra, al escanearlo, lo mismo que el de FirmaEC y Security Data: quién firmó, el DN completo del certificado, con qué se firmó y la fecha, más el enlace de verificación en su propia línea. Antes solo llevaba el enlace. El QR es un dato declarado por el firmante: no verifica el documento ni el certificado (eso lo hace el verificador).
- Si el texto no cabe con módulos legibles (al menos 0,8 pt), el QR baja primero a nombre + número de serie y, como último recurso, al enlace solo; la firma nunca se aborta por el QR. La anotación de enlace sobre el QR sigue apuntando al verificador.
- Firmador 0.13.0.

## 0.28.4 — 2026-09-24

- Motor de verificación 0.10.4: una CRL demasiado grande para leerla entera que puede ser indirecta, o cuyo emisor comparte nombre con una CA de la cadena, deja pendiente también la revisión de las CA (una respuesta en vivo sobre el firmante no la resuelve); sin aviso de «revocación no verificada» por CRL ajenas a la firma.

## 0.28.3 — 2026-09-24

- Motor de verificación 0.10.3: si la revisión de revocación se corta por tiempo, tampoco se dan por comprobadas las CA de la cadena; el material de revocación omitido se atribuye por nombre del emisor (sin falsos avisos por CRL ajenas a la firma); nuevo aviso en español cuando el servicio de revocación ya no informa sobre un certificado caducado.

## 0.28.2 — 2026-09-24

- Motor de verificación 0.10.2 (seguridad): el OCSP en vivo tampoco acepta un «no revocado» emitido después de caducar el certificado; material de revocación omitido que afecta a una CA de la cadena ya no se da por resuelto con la respuesta del firmante; las CRL indirectas no se interpretan por número de serie.

## 0.28.1 — 2026-09-24

- Motor de verificación 0.10.1 (seguridad), tras una revisión independiente de lo desplegado en 0.28.0: una revocación listada en una CRL con alcance parcial o delta vuelve a contar (incluidas las ARL de CA, que se descartaban); la evidencia de «no revocado» emitida después de caducar el certificado ya no cuenta; material de revocación omitido obliga a consultar el OCSP en vivo; un certificado de sellado de tiempo debe tener `timeStamping` como único uso extendido y crítico.

## 0.28.0 — 2026-09-24

- Motor de verificación 0.10.0 (seguridad). El verificador comprobaba la cadena del último certificado de la lista y no la del firmante: un certificado forjado bajo el nombre de una CA acreditada podía salir «Firma válida», y en documentos con varias firmas una firma legítima podía salir «Firma inválida». Afectaba a «Verificar firma» y a «Validar certificado». Detalle técnico en el CHANGELOG raíz.
- Los sellos de tiempo se autentican de verdad (no se puede reescribir su fecha), la consulta de revocación (OCSP) se autentica, y una revocación solo invalida una firma si ocurrió antes de la hora probada.
- Se reconocen los sellos de tiempo de las ECI acreditadas por ARCOTEL (Security Data, BCE, UANATACA Ecuador, MINTEL TSU02…) y las firmas de APPFIRMAS 2025.
- Nuevos avisos: «Fecha de firma no demostrada» (certificado caducado y sin sello válido), revocación posterior a la firma y revocación no comprobada.

## 0.27.0 — 2026-09-14

- El QR de los nuevos PDF firmados se puede pulsar para abrir el verificador. El receptor selecciona el PDF y la comprobación sigue siendo local. Incluye multifirma y páginas giradas.
- QA E2E de descarga y segunda firma, clic en el enlace renderizado por PDF.js y verificación del archivo, en escritorio y móvil.

## 0.26.3 — 2026-09-11

- Cuenta una operación por lote completado sin contar un PIN incorrecto ni cada PDF como firma individual.
- QA E2E local y postdespliegue en escritorio y móvil: descarga PDF y ZIP, verificación criptográfica independiente y recuperación de PIN incorrecto. Las pruebas live interceptan estadísticas para evitar contaminar métricas.
