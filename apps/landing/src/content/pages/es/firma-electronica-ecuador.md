---
title: "Firma electrónica en Ecuador: cómo obtenerla y usarla"
description: "Cómo funciona la firma electrónica en Ecuador: marco legal LCE, ECIs acreditadas por ARCOTEL, validez ante SRI/banco/notario y dónde firmar gratis."
lang: es
datePublished: "2026-05-08"
dateModified: "2026-12-15"
h1: "Firma electrónica en Ecuador"
breadcrumbs:
  - { name: "Firma electrónica en Ecuador", url: "https://firmar.ec/firma-electronica-ecuador/" }
related:
  - { title: "Trámites que piden firma electrónica", href: "/tramites-con-firma-electronica-ecuador/" }
  - { title: "Firmar documentos en línea", href: "/firmar-documentos-en-linea/" }
  - { title: "Cómo firmar un PDF", href: "/como-firmar-pdf/" }
  - { title: "Cómo obtener un certificado", href: "/como-obtener-certificado-firma-electronica/" }
  - { title: "Firma electrónica para empresas", href: "/firma-electronica-para-empresas/" }
  - { title: "Firma electrónica y facturación SRI", href: "/firma-electronica-facturacion-sri/" }
  - { title: "Cómo verificar la firma de un PDF", href: "/verificar-firma-pdf/" }
  - { title: "¿Qué es PAdES?", href: "/que-es-firma-pades/" }
  - { title: "Glosario", href: "/glosario/" }
faq:
  - question: "¿La firma de firmar.ec tiene la misma validez que FirmaEC desktop?"
    answer: "Sí. Ambas producen una firma PAdES B-B con tu certificado; la validez legal depende de que el certificado sea de una ECI acreditada por ARCOTEL."
  - question: "¿Funciona sin internet?"
    answer: "Sí, para verificar y también para firmar con la configuración por defecto (PAdES B-B). Necesitan red el sello de tiempo (TSA) y la validación a largo plazo (LTV), desactivados por defecto, y la primera firma con un .p12 que viene solo con la hoja, porque se descarga el certificado intermedio de la AC."
  - question: "¿Puedo perder mi certificado?"
    answer: "Si pierdes el .p12 y la contraseña, debes solicitar uno nuevo a tu ECI; no es recuperable."
---

En Ecuador, **firmar electrónicamente un documento tiene la misma validez legal que firmarlo a mano**, siempre que se haga con un certificado digital emitido por una **Entidad de Certificación de Información (ECI) acreditada por ARCOTEL**. Esta guía resume el marco legal, los actores autorizados, los formatos válidos y dónde puedes firmar gratis sin instalar Java.

## Marco legal: la LCE

La **Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos** (Ley 2002-67, RO 557 del 17-abr-2002) reconoce que un documento firmado electrónicamente tiene la misma validez que uno con firma manuscrita (art. 14), siempre que cumpla cuatro requisitos:

1. La firma esté **vinculada únicamente al firmante**.
2. Permita **identificarlo**.
3. Haya sido creada con **medios bajo su control exclusivo**.
4. Cualquier alteración posterior del documento sea **detectable**.

Estos cuatro requisitos definen la **firma electrónica avanzada (FEA)**. Las firmas con certificado emitido por una ECI ecuatoriana acreditada son FEA por construcción.

El reglamento de la LCE es el **Decreto Ejecutivo 3496**, que detalla la operación de las ECIs y la supervisión por parte de ARCOTEL.

## ¿Quién puede emitir certificados? Las ECIs acreditadas

En 2026, ARCOTEL mantiene acreditadas las siguientes Entidades de Certificación de Información:

| ECI | Tipo | Notas |
|---|---|---|
| Banco Central del Ecuador (BCE) | Pública | Certificados para personas naturales y jurídicas, incluido en RUC. Token físico opcional. |
| Consejo de la Judicatura (iCert-EC) | Pública | Raíz iCert-EC; certificados del sector justicia. |
| Security Data Seguridad en Datos y Firma Digital S.A. | Privada | Una de las más usadas en SRI, banca, sector privado. |
| ANFAC (ANF AC Ecuador) | Privada | Filial ecuatoriana de ANF Autoridad de Certificación. |
| ArgosData | Privada | Certificación de información y servicios relacionados. |
| Uanataca Ecuador | Privada | Operación regional con respaldo internacional. |
| Eclipse Soft (Soluciones Eclipse) | Privada | Enfoque corporativo. |
| Datil Media | Privada | Conocida por integración con sistemas contables y SRI. |

Además de las anteriores, firmar.ec reconoce las raíces de otras ECIs acreditadas que operan su propia PKI — Lazzate, Alpha Technologies, AppFirmas, CorpNewBest, DarkCam, FirmaSegura, LetMi Ecuador y PrimeCoreLat — para un total de **16 de las 17 ECIs** acreditadas por ARCOTEL (la 17ª, el Registro Civil, firma con certificados de BCE/Security Data, ya cubiertos).

Antes de obtener un certificado, verifica que la ECI esté **vigente** en el [registro público de ARCOTEL](https://www.arcotel.gob.ec).

## ¿Para qué sirve una firma electrónica?

- **SRI**: declaración de impuestos, retenciones, comprobantes electrónicos (los XML de facturación llevan firma XAdES — [detalle del formato y errores comunes](/firma-electronica-facturacion-sri/)).
- **Banca**: apertura de cuentas, contratos de crédito, formularios FATCA.
- **Sector público**: trámites en municipios, ministerios, INCOP, IESS.
- **Empresarial**: contratos, NDAs, addendums laborales, actas, balances auditados — con certificado de [representante legal o miembro de empresa](/firma-electronica-para-empresas/).
- **Personal**: poderes notariales electrónicos (en ciertas jurisdicciones), declaraciones juradas, autorizaciones.

## Formatos válidos

Una firma electrónica no es un solo formato; depende del documento:

- **PAdES** (`.pdf`): el más común para documentos administrativos, contratos, cartas, facturas en PDF. Es lo que firma firmar.ec.
- **XAdES** (`.xml`): obligatorio para comprobantes electrónicos del SRI (factura, retención, nota de crédito, liquidación). Cómo encaja con tu certificado, en [firma electrónica y facturación SRI](/firma-electronica-facturacion-sri/).
- **CAdES** (`.p7s` adjunto): firma detached que acompaña al archivo original; común para integraciones B2B.

## ¿Dónde puedes firmar gratis?

- **firmar.ec** (este sitio) — PWA web, gratis, open-source, 100% en tu navegador. Perfecta para PDFs (PAdES). Sin instalar Java, funciona en móvil.
- **FirmaEC del MINTEL** — app desktop oficial, también gratis. Requiere Java + driver del token. Cubre PAdES, XAdES y CAdES.

Cualquier servicio que cobre por firmar un PDF está cobrando por la **conveniencia**, no por la validez legal: la validez la otorga tu certificado, no el software que lo usa.

## Validez ante el SRI

El SRI valida XML firmados con XAdES-BES siguiendo su propia política. firmar.ec **no produce XAdES** en v1 (solo PAdES); para facturación electrónica usa tu sistema contable o FirmaEC. Sin embargo, **PDFs administrativos** (RUC, declaraciones, autorizaciones que el SRI requiere en formato PDF) firmados con firmar.ec son **plenamente válidos**.

> **¿Vas a facturar electrónicamente?** Con tu firma `.p12` puedes emitir facturas del SRI desde [3tap](https://3tap.ec/). Guía: [firma electrónica para facturar](https://3tap.ec/firma-electronica-para-facturar/).

## Recomendaciones de seguridad

1. **Nunca compartas tu archivo `.p12`**. Es el equivalente digital de tu firma + cédula juntos.
2. **Usa una contraseña fuerte** en tu certificado (mínimo 12 caracteres, mezcla letras+números+símbolos).
3. **Mantén tu certificado vigente**. Las ECIs avisan antes del vencimiento; los pasos y qué pasa con lo ya firmado están en [renovar el certificado](/renovar-certificado-firma-electronica/).
4. **Si vas a firmar con tu certificado en una web, verifica que sea cliente puro** (la llave nunca debe salir de tu navegador). firmar.ec lo es; muchas alternativas no.

Más dudas resueltas en las [preguntas frecuentes](/faq/).

## Recursos oficiales

- [ARCOTEL — Telecomunicaciones y certificación digital](https://www.arcotel.gob.ec)
- [LCE — Ley 2002-67](https://www.derechoecuador.com/registro-oficial/2002/04/registro-oficial-no-557-mi%C3%A9rcoles-17-de-abril-de-2002)
- [SRI — Comprobantes electrónicos](https://www.sri.gob.ec)
