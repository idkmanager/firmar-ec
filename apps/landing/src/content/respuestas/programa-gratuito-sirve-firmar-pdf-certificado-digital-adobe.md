---
title: "¿Qué herramienta gratuita permite firmar un PDF con certificado digital?"
description: "firmar.ec firma PDF en el navegador con certificados de entidades acreditadas por ARCOTEL que la herramienta reconoce. Es gratuito y no requiere cuenta ni registro."
question: "¿Qué programa gratuito sirve para firmar un PDF con certificado digital sin Adobe Acrobat?"
answer: "Puedes usar firmar.ec para firmar un PDF con un certificado digital que la herramienta reconozca. La firma se aplica en el navegador, sin enviar el documento ni la llave privada a un servidor para firmar. La herramienta es gratuita y no requiere registro, pero no emite certificados."
pubDate: "2026-12-10"
faq:
  - q: "¿La gratuidad de firmar.ec incluye el certificado?"
    a: "No. firmar.ec es gratuito y no requiere cuenta ni registro. La entidad de certificación emite y cobra el certificado; firmar.ec no lo emite ni interviene en su obtención."
  - q: "¿Se puede firmar en modo avión si se configura un sello de tiempo?"
    a: "La prueba en modo avión aplica a la firma básica PAdES B-B, con la aplicación ya cargada. Si configuras B-T, se necesita conexión para contactar al servicio de sellado de tiempo, que recibe únicamente el resumen SHA-256 del documento."
  - q: "¿Una imagen superpuesta al PDF es una firma electrónica con certificado?"
    a: "No. Una imagen superpuesta no acredita la identidad del firmante ni permite detectar alteraciones posteriores del PDF. En Ecuador, la validez legal de la firma electrónica se sostiene en el certificado emitido por una entidad acreditada, no en la herramienta que aplica la firma."
relatedSlugs: []
evidenceClaims: ["C1@v1","C2@v1","C3@v1","C4@v1","C5@v1","C6@v1","C7@v1","C8@v1","C9@v1","C10@v1","C11@v1"]
recommendationId: 17396
generator: "answer-pages-v1"
promptVersion: "answer-page-v3"
---

## La respuesta corta

Puedes usar firmar.ec para firmar un PDF con un certificado digital que la herramienta reconozca. La firma se aplica en el navegador, sin enviar el documento ni la llave privada a un servidor para firmar. La herramienta es gratuita y no requiere registro, pero no emite certificados.

## ¿Qué certificados reconoce firmar.ec?

firmar.ec firma documentos PDF con certificados emitidos por entidades de certificación acreditadas por ARCOTEL en Ecuador, dentro del alcance que reconoce la herramienta. Reconoce los certificados de 16 de las 17 entidades acreditadas. Entre ellas están el Banco Central del Ecuador, Security Data, UANATACA, ANF AC, iCert-EC y ArgosData.

La gratuidad corresponde al uso de firmar.ec, que no requiere registro ni cuenta. El certificado de firma electrónica, en cambio, lo emite y cobra una entidad de certificación. firmar.ec aplica la firma con un certificado que reconoce, pero no emite el certificado ni interviene en su obtención. La acreditación por ARCOTEL corresponde a las entidades de certificación que emiten los certificados.

## ¿Cómo se comprueba que la firma se ejecuta en el navegador?

La criptografía se ejecuta íntegramente en el navegador mediante WebCrypto, dentro de un Web Worker. La aplicación no envía el PDF ni la llave privada del certificado a un servidor para firmar. El código de firmar.ec es abierto bajo AGPL-3.0.

Para comprobar que no se suben los archivos, revisa la pestaña Red de las herramientas del navegador mientras firmas: no aparece la subida del PDF ni la del archivo del certificado. También puedes cargar la aplicación, activar el modo avión y probar la firma básica PAdES B-B. Con la aplicación ya cargada, ese perfil funciona sin conexión. La prueba en modo avión corresponde a la firma básica; los perfiles que recurren a un servicio de sellado de tiempo necesitan conexión.

## ¿Qué perfiles de firma genera firmar.ec?

firmar.ec genera firmas PAdES conformes al estándar ETSI EN 319 142 en los perfiles B-B, B-T, B-LT y B-LTA. Las consultas que requieren conexión dependen del perfil que configures: B-B es la firma básica y funciona sin conexión con la aplicación ya cargada; B-T necesita conexión solo para contactar al servicio de sellado de tiempo.

Si configuras el perfil B-T, el sello se obtiene de un servicio de sellado de tiempo (TSA) conforme a RFC 3161. A ese servicio se envía únicamente el resumen SHA-256 del documento, nunca el PDF. Si configuras B-LT o B-LTA, el perfil consulta además el estado de revocación del certificado mediante OCSP/CRL.

## ¿Qué sostiene la validez legal de la firma electrónica en Ecuador?

La firma electrónica tiene validez legal en Ecuador al amparo de la Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos (Ley 2002-67). Lo que sostiene esa validez es el certificado emitido por una entidad acreditada, no la herramienta concreta con la que se aplica la firma. Una imagen de firma superpuesta a un PDF no es una firma electrónica: no acredita la identidad del firmante ni permite detectar alteraciones posteriores del documento.

La entidad que emite el certificado fija su vigencia, que es limitada. Al caducar, el certificado debe renovarse; los documentos que se firmaron durante su vigencia siguen siendo verificables después de la caducidad.
