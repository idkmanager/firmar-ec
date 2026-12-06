---
title: "Aviso de Privacidad"
description: "Política de protección de datos personales de firmar.ec conforme a la LOPDP del Ecuador. Versión 1.2."
lang: es
datePublished: "2026-05-08"
dateModified: "2026-12-06"
h1: "Aviso de Privacidad"
breadcrumbs:
  - { name: "Aviso de Privacidad", url: "https://firmar.ec/privacidad/" }
---

**Versión 1.2** · Vigente desde 2026-05-08 · Última actualización 2026-12-06

## Resumen ejecutivo (lo importante en 30 segundos)

- **Nada tuyo llega a nuestros servidores.** firmar.ec no almacena tu certificado, tu contraseña, tus PDFs, ni los firmados. La firma sucede 100% en tu navegador. Ningún CDN ni servicio externo recibe tus archivos.
- **Cookies y medición.** El sitio informativo usa Microsoft Clarity (mapas de calor y grabaciones de la sesión, con los campos de texto ocultos; cookies `_clck` y `_clsk` de hasta 1 año) y podemos usar Google Analytics. Microsoft y Google tratan esos datos según sus propias políticas. La herramienta para firmar y verificar no lleva Clarity ni ningún rastreador, y tus documentos y tu llave privada nunca salen de tu navegador. No usamos Meta Pixel. Detalle y cómo oponerte en la sección 4.
- **Contamos operaciones, no personas.** Llevamos un contador global de cuántas firmas, verificaciones, validaciones e instalaciones ocurren en total. Sin identificador, sin cookie y sin nada del documento. Los totales de firmas, verificaciones y validaciones son públicos en [/estadisticas/](/estadisticas/): ves exactamente el mismo número que nosotros. El de instalaciones aún no se publica ahí; existe en la serie histórica y se publicará cuando la página lo muestre. Detalle en la sección 4.
- **Logs CDN mínimos**: Cloudflare procesa tráfico TLS y guarda logs por hasta 14 días con IP truncada. Esos logs los maneja Cloudflare como subprocesador.
- **De ti no guardamos nada; de las operaciones, solo la cuenta.** En la infraestructura de IDK Manager (origen Ecuador, Swarm IDK) no se retiene ningún documento, certificado ni dato que te identifique. Lo que Clarity recoge en el sitio informativo lo guarda Microsoft y nosotros solo lo vemos en su panel (sección 4). Sí se conserva, sin plazo de borrado y sin identificadores, la serie histórica de cuántas operaciones ocurrieron y cuándo (sección 4).
- **Tus derechos ARCO+** se ejercen contactando al controlador de datos (IDK Manager) vía los canales publicados en [idkmanager.com/contacto](https://idkmanager.com/contacto/). Respondemos en máximo 15 días hábiles.

## 1. Identidad del responsable

- **Responsable**: IDK Manager (Quito, Ecuador). Operador del servicio firmar.ec.
- **Delegado de Protección de Datos (DPO)**: el rol es asumido por IDK Manager como controlador. Canales de contacto en [idkmanager.com/contacto](https://idkmanager.com/contacto/).
- **Domicilio**: Quito, Pichincha, Ecuador.

## 2. Bases de licitud (art. 7 LOPDP)

Al ser una herramienta cliente puro, **no procesamos en nuestros servidores ningún dato que te identifique ni contenido tuyo**. Lo único que se trata del lado servidor son los contadores agregados descritos en la sección 4; los topes contra el abuso operan sobre una dirección interna de nuestra red, no sobre la tuya. Aparte, en el sitio informativo, Microsoft Clarity recoge datos de navegación (sección 4). Las bases de licitud aplicables son:

| Tratamiento | Base de licitud |
|---|---|
| Logs de acceso CDN (IP truncada, user-agent agregado) | Interés legítimo (seguridad operacional) |
| Issues y advisories en GitHub que envíes voluntariamente | Consentimiento del remitente |
| Contadores agregados de uso, sin identificadores (sección 4) | Interés legítimo (saber si el proyecto se usa y publicarlo) |
| Topes técnicos contra el abuso de esos contadores, calculados **sin tu IP** (sección 4) | Interés legítimo (integridad de las cifras publicadas) |
| Microsoft Clarity (y Google Analytics, si lo activamos): medición del sitio informativo, no de la herramienta de firma (sección 4) | Interés legítimo (entender y mejorar el sitio), con derecho de oposición |

## 3. Categorías de datos que NO tratamos

Para evitar dudas, declaramos explícitamente que la herramienta de firma y nuestros servidores **no recolectan, transmiten, almacenan ni procesan**:

- El contenido de tus PDFs antes o después de firmar
- Tu archivo `.p12`, `.pfx` o cualquier otro contenedor de llave privada
- Tu contraseña del certificado
- Tu cédula, RUC, nombre, teléfono ni cualquier otro dato de identidad personal
- Tu ubicación, tu dispositivo ni una huella digital de tu navegador (en el sitio informativo, Clarity sí recibe tipo de dispositivo, navegador y ubicación aproximada: sección 4)
- **Tu historial de uso individual**: no guardamos qué documentos firmaste, ni con qué certificado, ni desde dónde, ni nada que permita atribuirte una operación. Sí queda registrado **que ocurrió una operación y a qué hora** (sección 4), pero desligado de quién la hizo: es una línea que dice "a las 14:32 alguien firmó", sin ese alguien. No permite reconstruir lo que hiciste tú, ni saber cuántas personas distintas hay detrás de la cifra. Aparte, en el sitio informativo, Clarity graba tu navegación por esas páginas (sección 4), nunca lo que haces en la herramienta de firma.

## 4. Datos que SÍ tratamos (y por qué)

- **Logs CDN de Cloudflare**: IP truncada (último octeto eliminado), user-agent agregado por categoría, código HTTP de respuesta, timestamp. Retención 14 días.
- **Issues y advisories en GitHub**: si abres un issue público o un security advisory privado, GitHub almacena ese contenido bajo su propia política de privacidad. firmar.ec no opera servidor de correo ni buzón propio.
- **Contadores agregados de uso**: al completarse una firma, una verificación de firma, una validación de certificado o la instalación de la aplicación, el navegador envía un aviso que contiene **únicamente el tipo de operación** — literalmente una de estas cuatro palabras: `sign` (firma), `verify` (verificación de firma), `cert` (validación de certificado) o `install` (instalación de la app). Nada más: sin identificador, sin sesión, sin cookie, sin referente, sin user-agent, sin marca de tiempo puesta por tu navegador y sin absolutamente nada del documento ni del certificado. Su efecto es doble y lo decimos entero: suma 1 a un contador global **y escribe una fila con esa palabra y la fecha y hora del servidor**. De ahí sale la serie histórica que publicamos en [/estadisticas/](/estadisticas/), agregada por minuto, hora, día, semana, mes y año. Esa fila **no lleva nada que te señale**: ni IP, ni identificador, ni sesión. Se conserva **sin plazo de borrado**, porque es la memoria histórica pública del proyecto. Sirve para saber si se usa y crece; no para saber quién lo usa, y no puede decirlo.
- **Los topes contra el abuso, y por qué no llevan tu IP**: para que nadie infle las cifras hay dos límites, uno de 20 avisos por hora y otro de 100 peticiones por minuto. Los dos se calculan sobre la dirección de red que ve nuestro servidor — y esa dirección **no es la tuya**. Todo el tráfico entra por el túnel de Cloudflare, así que lo que llega a nuestra infraestructura es siempre una dirección **interna de nuestra propia red**. No es una suposición: lo medimos el 2026-08-24 sobre el servicio en producción y de 1.498 peticiones registradas **ninguna** traía una dirección pública. Tampoco hay código que lea las cabeceras donde viajaría tu IP.

  La consecuencia, dicha entera: **los dos topes son globales, no por persona**. No distinguen usuarios porque no pueden. La clave del tope horario vive en Redis hasta 2 horas después del último aviso y la del otro solo en la memoria del proceso; ninguna se cruza con los contadores. Y tiene un efecto secundario que preferimos declarar: si en una misma hora se superan los 20 avisos en total, los sobrantes **se descartan** y la cifra publicada se queda corta. Nunca cuenta de más. Tu IP la ve Cloudflare, con el trato descrito arriba.

### Cookies y medición

En el sitio informativo de firmar.ec (inicio, guías, precios, preguntas frecuentes y este aviso) usamos herramientas para entender cómo se usa y mejorarlo:

- **Microsoft Clarity** (Microsoft Corporation): muestra mapas de calor y grabaciones de cómo se navega por el sitio, con los campos de texto ocultos. Registra las páginas que visitas, los clics, el desplazamiento, el tipo de dispositivo, el navegador y la ubicación aproximada. Usa cookies propias (`_clck`, `_clsk`) que duran hasta 1 año.
- **Google Analytics** (Google LLC): podemos usarlo para contar visitas y páginas vistas; si lo activamos, usa cookies propias (`_ga`, `_ga_*`) que duran hasta 2 años.

Con estos datos medimos el sitio; no los vendemos. Microsoft y Google los tratan según sus propias políticas: [declaración de privacidad de Microsoft](https://privacy.microsoft.com/privacystatement) y [privacidad de Google](https://policies.google.com/privacy). Microsoft puede tratarlos fuera de Ecuador. No usamos Meta Pixel.

La herramienta para firmar y verificar (app.firmar.ec) no carga estas herramientas: ahí no hay Clarity ni ningún rastreador, y tus documentos y tu llave privada nunca salen de tu navegador.

Puedes bloquear o borrar estas cookies desde tu navegador y el sitio seguirá funcionando. Para oponerte o para cualquier consulta sobre tus datos, escríbenos a [soporte@firmar.ec](mailto:soporte@firmar.ec).

## 5. Subprocesadores

| Subprocesador | Función | Datos | Ubicación contractual |
|---|---|---|---|
| Cloudflare | CDN + WAF + Tunnel | Logs CDN ≤14 días | Global edge |
| Let's Encrypt | Emisión certificado TLS | CSR público (sin datos personales) | EU (ISRG) |
| GitHub | Repositorios públicos | Código + commits | US |
| Microsoft (Clarity) | Mapas de calor y grabaciones del sitio informativo | Navegación, dispositivo, ubicación aproximada, cookies `_clck` y `_clsk` | Global (puede ser fuera de Ecuador) |
| Google (Analytics) | Conteo de visitas del sitio informativo, solo si lo activamos | Visitas y páginas vistas, cookies `_ga` y `_ga_*` | Global (puede ser fuera de Ecuador) |

A esta lista hay que añadir dos servicios que **solo intervienen si tú activas la opción correspondiente** (ambas vienen desactivadas de fábrica):

| Servicio | Cuándo | Qué recibe |
|---|---|---|
| Autoridad de sellado de tiempo (freetsa.org) | Solo si activas el sellado de tiempo | El **hash** de tu documento, nunca el documento |
| Respondedores de revocación de las entidades certificadoras acreditadas | Solo si activas la validación a largo plazo | El **número de serie** del certificado consultado |

En los dos casos la petición sale a través de un proxy nuestro que **borra el origen y el referente**, así que el tercero ve la IP de nuestro servidor, no la tuya.

Cualquier transferencia internacional inevitable se cubre bajo cláusulas contractuales modelo y la legislación ecuatoriana de protección de datos. Desde la herramienta de firma no sale ningún dato que te identifique: lo único que sale de nuestra infraestructura es lo descrito en las dos primeras tablas de esta sección, y solo si tú lo activas. Lo que recogen Clarity y Google en el sitio informativo lo tratan ellos, según se explica en «Cookies y medición».

## 6. Tus derechos ARCO+ (art. 12 LOPDP)

Tienes derecho a **A**cceso, **R**ectificación, **C**ancelación, **O**posición, **portabilidad**, **suprimir**, y **oponerte a decisiones automatizadas**. Como no almacenamos datos personales identificables, en la práctica solo aplican:

- Derecho a **acceso/cancelación** de los issues o advisories que hayas enviado: contacta al controlador (IDK Manager) vía [idkmanager.com/contacto](https://idkmanager.com/contacto/) con referencia al hilo original; lo gestionamos dentro de 15 días.
- Derecho de **oposición** a la medición del sitio informativo (Clarity y Google Analytics): bloquea o borra las cookies desde tu navegador, o escríbenos a [soporte@firmar.ec](mailto:soporte@firmar.ec).
- Derecho a **información** (este aviso): siempre publicado en `/privacidad` con histórico de versiones en el repositorio público.

Plazo de respuesta: **15 días hábiles** desde la recepción.

## 7. Notificación de brechas

En caso de detectar una brecha de datos personales, notificaremos a la **Superintendencia de Protección de Datos Personales (SPDP)** en máximo 5 días hábiles (art. 46 LOPDP) y a los titulares afectados si hubiera riesgo significativo. Dado el modelo cliente puro, una brecha de datos personales en nuestros sistemas es prácticamente imposible.

## 8. Auditabilidad

El código fuente del cliente es **íntegramente público** en [github.com/idkmanager/firmar-ec](https://github.com/idkmanager/firmar-ec) bajo licencia AGPL-3.0. Cualquier auditor externo puede verificar:

- Que no hay requests salientes que lleven `.p12` o PDF
- Que el bundle servido coincide con el código publicado (reproducible builds — roadmap, verificación con `diffoscope` aún no realizada)
- Que las releases están firmadas con Sigstore Cosign + Rekor transparency log + SLSA L2 con elementos L3 (ver [`SECURITY.md`](https://github.com/idkmanager/firmar-ec/blob/main/SECURITY.md))

## 9. Cambios a este aviso

Versionamos esta política. La versión vigente está siempre en `/privacidad`. Versiones anteriores se conservan en el historial de git del repositorio. Cualquier cambio sustantivo se anuncia con 30 días de antelación.

**v1.2 (2026-12-06).** Añade un tratamiento nuevo, y lo decimos sin rodeos: el sitio informativo mide la navegación con Microsoft Clarity (y podemos usar Google Analytics), y corrige las frases anteriores que decían que no usábamos cookies, analítica ni terceros. Entra en vigor al publicarse, sin el preaviso de 30 días de esta sección. No cambia nada en la herramienta de firma, y puedes oponerte desde ya (sección 4, «Cookies y medición»).

**v1.1 (2026-08-24).** Esta versión hace dos cosas distintas y conviene no mezclarlas:

1. **Corrige una omisión.** Las versiones anteriores no declaraban los contadores agregados de uso de la sección 4, que ya venían funcionando. Aquí no cabe esperar 30 días: seguir tratando sin declarar sería peor que declararlo hoy.
2. **Añade un contador nuevo**, el de instalaciones de la aplicación, que empieza a funcionar con esta misma versión. Eso **sí es un tratamiento nuevo**, y lo decimos sin rodeos. Se activa sin el preaviso de 30 días porque es de la misma naturaleza que los otros tres — un entero global, sin identificador, sin dato tuyo — y porque su impacto sobre ti es nulo: no hay nada que consentir ni de lo que desvincularse. Si no compartes ese criterio, escríbenos por los canales de la sección 10.

El código que emite estos avisos es público y auditable (sección 8): los cuatro valores literales de la sección 4 se pueden buscar en el repositorio.

## 10. Contacto

- **Datos personales (LOPDP / DPO)**: contacto al controlador IDK Manager en [idkmanager.com/contacto](https://idkmanager.com/contacto/)
- **Soporte**: [GitHub Issues](https://github.com/idkmanager/firmar-ec/issues)
- **Reportes de seguridad**: [GitHub Security Advisories (privado)](https://github.com/idkmanager/firmar-ec/security/advisories/new) — política RFC 9116 en [/.well-known/security.txt](/.well-known/security.txt)
