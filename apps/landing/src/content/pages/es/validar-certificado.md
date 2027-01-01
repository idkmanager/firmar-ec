---
title: "Valida tu certificado .p12 y mira cuándo vence tu firma"
description: "Abre tu archivo .p12 o .pfx y mira hasta qué fecha sirve tu firma electrónica, a nombre de quién está y quién la emitió. Gratis, sin subir el archivo."
lang: es
datePublished: "2026-05-29"
dateModified: "2027-01-01"
h1: "Valida tu certificado .p12 y mira cuándo vence"
breadcrumbs:
  - { name: "Validar certificado", url: "https://firmar.ec/validar-certificado/" }
related:
  - { title: "Cómo renovar tu firma electrónica", href: "/renovar-certificado-firma-electronica/" }
  - { title: "Cómo verificar la firma de un PDF", href: "/verificar-firma-pdf/" }
  - { title: "Cómo firmar un PDF", href: "/como-firmar-pdf/" }
  - { title: "Cómo obtener un certificado", href: "/como-obtener-certificado-firma-electronica/" }
  - { title: "Renovar la licencia de conducir en línea", href: "/renovar-licencia-de-conducir-en-linea/" }
---

## ¿Cuándo vence mi firma electrónica?

Lo dice tu propio archivo. Ábrelo en [Validar certificado](https://app.firmar.ec/#/validar-certificado) con su contraseña y busca la fecha *válido hasta*: ese día vence tu firma.

- **Si todavía está vigente**, puedes seguir firmando hasta esa fecha. Cuando quedan 30 días o menos, la app te dice cuántos faltan y cómo renovar.
- **Si ya venció**, no la uses para documentos nuevos. Mira [cómo renovarla](/renovar-certificado-firma-electronica/).

## ¿Qué comprueba la validación?

Al validar un certificado `.p12` / `.pfx`, firmar.ec te muestra:

- **Titular** — nombre, cédula o RUC del propietario del certificado.
- **Entidad emisora (ACE)** — qué entidad de certificación acreditada por ARCOTEL lo emitió.
- **Vigencia** — fechas *válido desde / válido hasta* y si hoy está vigente, expirado o aún no vigente.
- **Cadena de confianza** — si el certificado encadena a una **raíz acreditada por ARCOTEL** (lista de confianza TSL embebida en la app). Reconoce incluso los certificados que vienen "solo con la hoja" (sin la CA intermedia), como los de UANATACA.
- **Revocación** — estado OCSP/CRL cuando hay conexión.

## Validar paso a paso

1. Abre [app.firmar.ec/validar-certificado](https://app.firmar.ec/#/validar-certificado).
2. Arrastra o selecciona tu archivo **`.p12` / `.pfx`** (el que recibiste de tu ACE).
3. Escribe la **contraseña** del certificado.
4. Pulsa **Validar certificado** y lee el resultado: titular, emisor, vigencia y cadena de confianza.

Todo el proceso ocurre **dentro de tu navegador**: ni el archivo ni la contraseña ni la llave privada salen de tu dispositivo.

## Entidades de certificación (ACE) compatibles

firmar.ec reconoce los certificados emitidos por las entidades acreditadas por ARCOTEL: **Security Data**, **Banco Central del Ecuador (BCE)**, **UANATACA**, **ANF AC**, **Consejo de la Judicatura (iCert-EC)**, **ArgosData**, **Datil**, **Lazzate**, **Eclipsoft** y el resto. Si tu `.p12` fue emitido por cualquiera de ellas, lo valida sin conexión.

## ¿Por qué validar antes de un trámite?

Antes de firmar un documento para el SRI, el ECUAPASS, una entidad pública o un contrato, conviene confirmar que tu certificado está **vigente** y es **reconocido**. Validarlo evita que descubras —a mitad de un trámite— que caducó o que el sistema no reconoce a tu emisor.

## Preguntas frecuentes

**¿Es seguro subir mi `.p12` aquí?** Sí: no se sube. La validación corre en tu navegador (cliente) y tu llave privada nunca sale de tu equipo. El código es abierto (AGPL-3.0).

**¿Necesito instalar algo?** No. Funciona en cualquier navegador moderno, también en el celular.

**¿Vale para firmar después?** El mismo `.p12` que validas aquí es el que usas para [firmar un PDF](/como-firmar-pdf/) en firmar.ec.
