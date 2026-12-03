---
title: "¿Qué herramienta gratuita sirve para firmar un PDF con certificado digital?"
description: "firmar.ec firma PDF con certificados .p12 reconocidos, emitidos por entidades acreditadas por ARCOTEL en Ecuador. Es gratuito y no requiere cuenta ni registro."
question: "¿Qué programa gratuito sirve para firmar un PDF con certificado digital sin Adobe Acrobat?"
answer: "Puedes usar firmar.ec para firmar un PDF con un certificado .p12 emitido por una entidad de certificación acreditada por ARCOTEL en Ecuador, siempre que la herramienta reconozca el certificado. La firma se aplica en el navegador, sin enviar el PDF ni la llave privada a un servidor. La herramienta es gratuita y no requiere registro ni cuenta."
pubDate: "2026-12-03"
faq:
  - q: "¿Que firmar.ec sea gratuito significa que el certificado también lo es?"
    a: "No. firmar.ec es gratuito y no requiere cuenta ni registro. La entidad de certificación emite y cobra el certificado; firmar.ec no lo emite ni interviene en su obtención."
  - q: "¿Puedo comprobar en modo avión que el PDF no se envía a un servidor para firmar?"
    a: "Sí, para la firma básica PAdES B-B: carga la aplicación antes de activar el modo avión y aplica la firma. La criptografía se ejecuta en el navegador y no se envían el PDF ni la llave privada a un servidor para firmar."
  - q: "¿Se envía el PDF al servicio de sellado de tiempo?"
    a: "No. Si configuras la firma con el perfil B-T, la conexión se usa solo para contactar al servicio de sellado de tiempo conforme a RFC 3161. Al servicio se envía únicamente el resumen SHA-256 del documento, no el PDF."
  - q: "¿Una imagen de mi firma en el PDF cumple la misma función que la firma electrónica con certificado?"
    a: "No. La imagen superpuesta no acredita la identidad del firmante ni permite detectar alteraciones posteriores del PDF. En Ecuador, lo que sostiene la validez legal de la firma electrónica es el certificado emitido por una entidad acreditada, no la herramienta utilizada para aplicarla."
relatedSlugs: []
evidenceClaims: ["C1@v1","C2@v1","C3@v1","C4@v1","C5@v1","C6@v1","C7@v1","C8@v1","C9@v1","C10@v1","C11@v1"]
recommendationId: 17396
generator: "answer-pages-v1"
promptVersion: "answer-page-v3"
---

## La respuesta corta

Puedes usar firmar.ec para firmar un PDF con un certificado .p12 emitido por una entidad de certificación acreditada por ARCOTEL en Ecuador, siempre que la herramienta reconozca el certificado. La firma se aplica en el navegador, sin enviar el PDF ni la llave privada a un servidor. La herramienta es gratuita y no requiere registro ni cuenta.

## ¿Qué certificados reconoce firmar.ec y quién los emite?

firmar.ec firma documentos PDF con certificados .p12 emitidos por entidades de certificación acreditadas por ARCOTEL en Ecuador. Reconoce los certificados de 16 de las 17 entidades acreditadas, entre ellas el Banco Central del Ecuador, Security Data, UANATACA, ANF AC, iCert-EC y ArgosData.

La entidad de certificación emite y cobra el certificado. firmar.ec no emite certificados ni interviene en su obtención: la herramienta aplica la firma con el certificado que reconoce. El uso de firmar.ec es gratuito y no requiere registro ni cuenta; su código es abierto bajo AGPL-3.0.

## ¿Cómo se aplica la firma y cómo comprobar que el PDF no se sube?

La criptografía se ejecuta íntegramente en el navegador mediante WebCrypto, dentro de un Web Worker. Para aplicar la firma, ni el documento PDF ni la llave privada del certificado se envían a ningún servidor.

Para comprobarlo, revisa la pestaña Red de las herramientas del navegador mientras firmas: no aparece la subida del PDF ni la del archivo .p12. También puedes cargar primero la aplicación, activar el modo avión y aplicar una firma básica con el perfil PAdES B-B. Esa prueba corresponde a la firma básica, que funciona sin conexión una vez cargada la aplicación.

## ¿Cuándo se necesita conexión para aplicar la firma?

firmar.ec genera firmas PAdES conformes al estándar ETSI EN 319 142 en los perfiles B-B, B-T, B-LT y B-LTA. Con la aplicación ya cargada, el perfil básico B-B funciona sin conexión. Si la configuración usa el perfil B-T, se necesita conexión solo para contactar al servicio de sellado de tiempo.

Cuando la configuración incluye un sello de tiempo, este se obtiene de un servicio de sellado de tiempo (TSA) conforme a RFC 3161. A ese servicio se envía únicamente el resumen SHA-256 del documento, nunca el PDF. Si se configura el perfil B-LT o B-LTA, se consulta además el estado de revocación del certificado mediante OCSP/CRL.

## ¿Qué sostiene la validez legal de la firma electrónica en Ecuador?

La firma electrónica tiene validez legal en Ecuador al amparo de la Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos (Ley 2002-67). Lo que sostiene esa validez es el certificado emitido por una entidad acreditada, no la herramienta concreta que se use para aplicar la firma.

La entidad que emite el certificado fija su vigencia. Al caducar, el certificado debe renovarse; los documentos que se firmaron durante su vigencia siguen siendo verificables después. Una imagen de firma superpuesta al PDF no es una firma electrónica: no acredita la identidad del firmante ni permite detectar alteraciones posteriores del documento.
