---
title: "Firmar documentos en línea con firma electrónica en Ecuador"
description: "Firma documentos PDF en línea con tu certificado .p12 o .pfx en Ecuador. Herramienta gratis, pasos de firma, privacidad y requisitos para entregar tu PDF."
lang: es
datePublished: "2026-06-14"
dateModified: "2026-12-15"
h1: "Firmar documentos en línea con firma electrónica en Ecuador"
breadcrumbs:
  - { name: "Firmar documentos en línea", url: "https://firmar.ec/firmar-documentos-en-linea/" }
related:
  - { title: "Firmar con un certificado Security Data", href: "/como-firmar-con-certificado-security-data/" }
  - { title: "Cómo obtener un certificado", href: "/como-obtener-certificado-firma-electronica/" }
  - { title: "Precios de firma electrónica", href: "/precios/" }
  - { title: "Cómo verificar la firma de un PDF", href: "/verificar-firma-pdf/" }
  - { title: "Firmar un PDF desde el celular", href: "/firmar-pdf-desde-el-celular/" }
  - { title: "Firma electrónica en Ecuador: marco legal", href: "/firma-electronica-ecuador/" }
  - { title: "Comparativa de firmar.ec y FirmaEC", href: "/comparativos/firmaec/" }
faq:
  - question: "¿Cómo se firma electrónicamente un documento en Ecuador?"
    answer: "Para firmar un PDF en firmar.ec necesitas un certificado electrónico en archivo .p12 o .pfx y su contraseña. Selecciona el PDF, coloca la firma visible, carga el certificado, revisa el resumen y firma. Descarga el resultado y verifica la firma antes de entregarlo."
  - question: "¿Puedo firmar documentos en línea gratis?"
    answer: "Sí. La herramienta web de firmar.ec permite firmar PDFs gratis y sin crear una cuenta. Necesitas tu propio certificado electrónico: su emisión y renovación tienen las condiciones y tarifas del proveedor que elijas."
  - question: "¿Puedo firmar un documento Word o una factura XML?"
    answer: "Este flujo firma PDFs. Exporta tu documento Word a PDF antes de empezar. Una factura electrónica XML requiere el flujo de facturación correspondiente; firmar su representación en PDF no firma el XML."
  - question: "¿Mi certificado y mi PDF se envían a un servidor para firmar?"
    answer: "No. En este flujo de firma, el PDF, el archivo .p12 o .pfx y su contraseña se procesan en el navegador. Las funciones de sello de tiempo o consulta del estado del certificado pueden necesitar conexiones externas."
  - question: "¿Puedo firmar desde el celular con un token USB?"
    answer: "El flujo web usa archivos .p12 o .pfx seleccionados desde tu dispositivo y no admite tokens USB. Para un token, consulta la aplicación y los controladores indicados por su emisor."
  - question: "¿Necesito FirmaEC para firmar un documento?"
    answer: "No. FirmaEC es la aplicación oficial del MINTEL y se instala; firmar.ec firma el mismo PDF en el navegador con tu certificado .p12 o .pfx. Las dos producen una firma PAdES con la misma validez legal si el certificado es de una ECI acreditada por ARCOTEL. Para comprobantes del SRI (XAdES) o un token USB sí necesitas FirmaEC u otro programa instalado."
  - question: "¿Cómo pongo mi firma electrónica en un documento?"
    answer: "Abre app.firmar.ec/firmar, carga el PDF, coloca el cuadro de firma donde quieras que se vea, elige tu archivo .p12 o .pfx, escribe su contraseña y descarga el PDF firmado. Si tu documento está en Word, expórtalo antes a PDF."
---

**Puedes firmar documentos PDF en línea con tu firma electrónica en Ecuador usando un certificado `.p12` o `.pfx` y su contraseña.** firmar.ec permite hacerlo gratis desde el navegador de tu computadora o celular: seleccionas el PDF, cargas tu certificado y descargas el documento firmado. No necesitas instalar una aplicación de escritorio ni crear una cuenta.

**El certificado y el firmador son cosas distintas.** El certificado identifica al titular y lo emite un proveedor; firmar.ec es la herramienta que lo utiliza para firmar el PDF. Si buscas comprar una firma electrónica, empieza por [cómo obtener un certificado](/como-obtener-certificado-firma-electronica/) y [cuánto cuesta](/precios/).

[Firmar un documento ahora →](https://app.firmar.ec/firmar)

## ¿Qué necesitas para firmar documentos en línea?

- **Un PDF** con el contenido definitivo. Si está en Word u otro editor, expórtalo a PDF.
- **Tu certificado electrónico en archivo `.p12` o `.pfx`** y su contraseña. Verifica que corresponde al titular que debe firmar y que está vigente.
- **Un navegador actualizado**, también disponible en celular.

Si tu certificado es de Security Data, consulta la [guía específica para firmar con Security Data](/como-firmar-con-certificado-security-data/). Si es de otro emisor, puedes empezar por [validar el certificado](/validar-certificado/). Los tokens USB y las credenciales que solo funcionan en la nube del proveedor requieren su propio flujo.

## Cómo firmar un documento PDF paso a paso

1. **Abre la app.** Visita app.firmar.ec/firmar en tu navegador.
2. **Selecciona el PDF y coloca la firma visible.** Elige la página y la posición del cuadro de firma.
3. **Selecciona tu certificado.** Carga el archivo .p12 o .pfx del titular que debe firmar.
4. **Comprueba la contraseña y firma.** Introduce la contraseña del archivo, revisa el titular y el resumen, y pulsa Firmar PDF.
5. **Descarga y verifica.** Guarda el PDF firmado y comprueba su firma antes de entregarlo.

La guía [cómo firmar un PDF](/como-firmar-pdf/) amplía el procedimiento. Para revisar el resultado, abre [Verificar PDF](https://app.firmar.ec/verificar) y selecciona el archivo descargado. Conserva ese PDF: imprimirlo o convertirlo en una imagen no conserva la firma criptográfica para su verificación.

## ¿Qué documentos puedes firmar?

Puedes utilizar el flujo con contratos, actas, formularios, oficios y otros documentos **en PDF**. Antes de entregarlos, consulta los requisitos de quien los recibe: puede pedir un formato, una plataforma o evidencias adicionales.

Para facturación electrónica, distingue el comprobante **XML** de su representación en PDF. Este firmador de PDF no reemplaza el sistema que genera y firma el XML para el SRI.

> **¿Vas a facturar electrónicamente?** Con tu firma `.p12` puedes emitir facturas del SRI desde [3tap](https://3tap.ec/). Guía: [firma electrónica para facturar](https://3tap.ec/firma-electronica-para-facturar/).

## ¿Dónde se procesan el PDF y la clave privada?

La firma se calcula en tu navegador. **El PDF, el certificado `.p12` y la contraseña no se envían a un servidor de firma.** Si eliges compartir el resultado después de descargarlo, se lo estarás enviando al destinatario que selecciones.

Algunas operaciones sí pueden necesitar internet: cargar la aplicación, obtener certificados intermedios, solicitar un sello de tiempo o consultar el estado de un certificado. No confundas el procesamiento local del documento con la ausencia absoluta de conexiones de red.

## ¿Qué validez tiene la firma electrónica en Ecuador?

El artículo 14 de la [Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos, publicada por ARCOTEL](https://www.arcotel.gob.ec/wp-content/uploads/2015/12/ley-comercio-electronico-firmas-electronicas-y-mensaje-de-datos.pdf) reconoce efectos jurídicos equivalentes a la firma manuscrita. El artículo 15 establece requisitos de validez, entre ellos la vinculación con el titular y la posibilidad de comprobar su identidad e integridad.

**Usar un firmador no garantiza por sí solo la aceptación de cualquier trámite.** Revisa el certificado, verifica la firma del PDF y confirma las exigencias de la entidad receptora. Encontrarás más contexto en [firma electrónica en Ecuador](/firma-electronica-ecuador/).

## ¿Firmar en línea o con FirmaEC?

FirmaEC es la aplicación oficial del MINTEL; firmar.ec es una herramienta web independiente. Las dos firman PDF en formato PAdES con tu certificado `.p12`, y la firma tiene la misma validez legal. Cambia lo que necesitas para empezar:

| | firmar.ec | FirmaEC |
|---|---|---|
| Dónde funciona | En el navegador, también en el celular | Escritorio con Java; app móvil desde la tienda |
| Instalación | Ninguna | Java JRE 8+ en escritorio; app en el celular |
| Tamaño máximo por PDF | 50 MB | 4 MB en móvil · 512 MB en escritorio |
| Comprobantes del SRI (XAdES) | No | Sí |
| Token USB | No (usa el archivo `.p12`) | Sí |

Límites de FirmaEC según su [registro de cambios oficial](https://www.firmadigital.gob.ec/registro-de-cambios-de-firmaecchangelog/) (consultado el 23 de agosto de 2026). Más detalle en [alternativa a FirmaEC](/alternativa-firmaec/).

## ¿Qué pagas al firmar?

El uso de la herramienta web para firmar PDFs es gratuito. El **certificado electrónico** se obtiene aparte: cada emisor establece sus tarifas, vigencias y condiciones de renovación. Consulta [precios de certificados](/precios/) para comparar ofertas en la misma modalidad y con el IVA identificado.

[Ya tengo mi certificado: abrir el firmador →](https://app.firmar.ec/firmar)
