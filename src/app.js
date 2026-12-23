"use strict";
const LOGO_COTO = "@@ASSET:assets/logo-coto.png@@",
  LOGO_APR = "@@ASSET:assets/logo-aprendizaje.png@@";
function logoLockup(conTitulo) {
  // En la barra superior el espacio es lo que escasea: ahí el logo de la
  // Dirección de RRHH sale y en su lugar entra el nombre de la app, dentro de
  // la misma píldora. La marca institucional completa sigue en la pantalla de
  // ingreso y en el pie, que es donde corresponde y donde sobra lugar.
  return (
    '<span class="logo-lockup"><img class="logo-img" src="' +
    LOGO_COTO +
    '" alt="COTO CICSA"><span class="logo-div"></span>' +
    (conTitulo
      ? '<span class="logo-t">Cotonetes Forever</span>'
      : '<img class="logo-img" src="' + LOGO_APR + '" alt="Aprendizaje">') +
    "</span>"
  );
}
const EDU_DB = [
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Reconocimiento de Pesos",
      tipo: "PDF",
      nota: "Reemplazar por nuevo 15, 16 y 27 (separarlo del manual) · Pre publi",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Reconocimiento de Dólares",
      tipo: "PDF",
      nota: "Reempalzar por resumen · Post publi",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Rreconocimiento de Euros",
      tipo: "PDF",
      nota: "Reemplazar por nuevo 19 y 20 manual + resumen (juntarlo en un mismo pdf) · De cero",
      est: "nuevo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Billetera - Cuenta DNI",
      tipo: "PDF",
      nota: "Ok (darle la onda) · Gasti pre publi",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Billetera - Mercado Pago",
      tipo: "PDF",
      nota: "Modificar existente con pantalla de cash luego del cobro",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Billetera - MODO",
      tipo: "PDF",
      nota: "Manual de cajas pag. 26 manual + armar desde el word",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Tecnología NFC",
      tipo: "PDF",
      nota: "Curso medios de pagos ( billeteras virtuales)",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Manual de cajas",
      tipo: "PDF",
      nota: "46136 · Ok // Actualizar diseño",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Manual de cajero inductores",
      tipo: "PDF",
      nota: "Ok (darle la onda)",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Circuito de cajas",
      tipo: "IMG",
      nota: "Ok (darle la onda)",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "MANUALES",
      nom: "Ayuda memoria de Funciones",
      tipo: "IMG",
      nota: "Pag 5 manual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Inicio del día",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Ingreso de dotación",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Venta - Fase 1",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Venta - Fase 2",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Cash back - Mercado Pago",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Cash back - Débito",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Retiro de fondos con MAE",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco) y chequear colores intro",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Retiro de fondos con bala",
      tipo: "VIDEO",
      nota: "X · ELIMINADO",
      est: "eliminado",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Billetera - Mercado pago",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Billetera - Cuenta DNI",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Billetera - MODO",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Posnet / Verifone",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco) y chequear colores intro",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Cobro del resumen TCI",
      tipo: "VIDEO",
      nota: "Nuevo desarrollo",
      est: "nuevo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CONTENIDO AUDIOVISUAL",
      nom: "Tecnología NFC",
      tipo: "VIDEO",
      nota: "Ok  // Corregir marca Aprendizaje (cambiar gris por blanco)",
      est: "revisar",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Manual a distancia",
      tipo: "PDF",
      nota: "Ok (darle la onda)",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Desconexión de caja - Sin arqueo",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título // La intro esta rapidísima y chequear colores",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Desconexión de caja - Con arqueo",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título // La intro esta rapidísima y chequear colores",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Calculadora",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título // Esta mal encuadrada la intro // Chequear colores",
      est: "rehacer",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Posnet / Verifone",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Retiro de fondos con MAE",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Retiro de fondos con bala",
      tipo: "VIDEO",
      nota: "X · ELIMINADO",
      est: "eliminado",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Billetera - Mercado pago",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Billetera - Cuenta DNI",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Billetera - MODO",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Cash back - Mercado Pago",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Cash back - Débito",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CURSO A DISTANCIA",
      nom: "Tecnología NFC",
      tipo: "VIDEO",
      nota: "Igual que el de contenido audiovisual",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Manual Multi Game Z",
      tipo: "PDF",
      nota: "Ok (darle la onda)",
      est: "listo",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Manual de Comanda",
      tipo: "PDF",
      nota: "- · Desarrollo a futuro (Hay algo de material, falta diseño)",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Conexión",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Ingreso de dotación",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Desconexión con arqueo",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Carga de tarjetas",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Consuta de últimos movimientos",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Cobro de Multirrubro",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Bajada de pre-ticket",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Cobro con efectivo + Controles",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Cobro con tarjetas + Controles",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "cajas",
      secNom: "CAJAS",
      sub: "CAJAS ZONA E!",
      nom: "Cobro con billeteras + Controles",
      tipo: "VIDEO",
      nota: "- · Desarrollo a futuro",
      est: "pendiente",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Colita de cuadril",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Picaña",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Cuadril y riñonada",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Tapa de nalga",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Nalga",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Tortuguita",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Peceto",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Cuadrada",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Chiquizuela",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Bola de lomo",
      tipo: "VIDEO",
      nota: "46136 · Ok // Esta muy espaciado",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Arañita",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Osobuco y Hueso con Carne",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Osobuco del rey",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto trasero - Máquina de milanesas",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife a 10 costillas",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Modo 1",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Modo 2",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Modo 3",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife con lomo",
      tipo: "VIDEO",
      nota: "46136 · Ok  // Va lento // ESTA ROSA!",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife angosto",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife ancho",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Asado de bife",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife parrilla",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento // ESTA ROSA!",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Lomo",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Marucha",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Bife de chorizo",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Ojo de bife",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Tomahawk",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Entraña",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Matambre",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Vacío",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Tapa de asado",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Cuarto delantero - Asado",
      tipo: "VIDEO",
      nota: "46136 · Ok  // Va lento // ESTA ROSA!",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Azotillo",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Carnaza común",
      tipo: "VIDEO",
      nota: "46136 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Espinazo",
      tipo: "VIDEO",
      nota: "46136 · Ok // Va lento",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Hueso con carne",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Paleta y Bife americano",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Palomita",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Parrillada de puchero",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Roast beaf",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CORTES DE MEDIA RES",
      nom: "Pecho - Picadas",
      tipo: "VIDEO",
      nota: "46136 · Ok para publicar",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de góndola de carne",
      tipo: "VIDEO",
      nota: "46136 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de góndola de cerdo",
      tipo: "VIDEO",
      nota: "46136 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Góndola de carne",
      tipo: "PDF",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Góndola de cerdo",
      tipo: "PDF",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTROL DE CALIDAD",
      nom: "Limpieza de picadora",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTROL DE CALIDAD",
      nom: "Limpieza de sierra sin fin",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTROL DE CALIDAD",
      nom: "Limpieza de milanesera",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTROL DE CALIDAD",
      nom: "Limpieza de resinitadora",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTROL DE CALIDAD",
      nom: "Limpieza de mesa de trabajo",
      tipo: "VIDEO",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-1",
      secNom: "CARNICERÍA",
      sub: "CONTENIDOS EXTRA",
      nom: "Reunión de Frescos 1 14/04/2026",
      tipo: "PDF",
      nota: "46136 · Ok",
      est: "listo",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Exhibición en heladeras",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Exibición en pozos",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Producto rebozado",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Armado de mostrador",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Exhibición en mostrador",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Acopio de producto congelado",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "PESCADERÍA",
      sub: "EXHIBICIÓN DE PRODUCTOS DE PESCADERÍA",
      nom: "Acopio de producto descongelado",
      tipo: "VIDEO",
      nota: "Ok // Actualizar diseño audiosual (intro y outro)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "QUESOS Y FIAMBRES",
      sub: "ARMADO DE PICADAS",
      nom: "Preparación de los productos",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar salmón por amarillo, actualizar marca Aprendizaje y corregir tipografías)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "QUESOS Y FIAMBRES",
      sub: "ARMADO DE PICADAS",
      nom: "Picada tradicional",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar salmón por amarillo, actualizar marca Aprendizaje y corregir tipografías)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "QUESOS Y FIAMBRES",
      sub: "ARMADO DE PICADAS",
      nom: "Picada variada",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar salmón por amarillo, actualizar marca Aprendizaje y corregir tipografías)",
      est: "revisar",
    },
    {
      sec: "frescos-2",
      secNom: "QUESOS Y FIAMBRES",
      sub: "ARMADO DE PICADAS",
      nom: "Picada premium",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar salmón por amarillo, actualizar marca Aprendizaje y corregir tipografías)",
      est: "revisar",
    },
    {
      sec: "elaborados",
      secNom: "ROTISERÍA",
      sub: "-",
      nom: "-",
      tipo: "",
      nota: "- · - · -",
      est: "pendiente",
    },
    {
      sec: "elaborados",
      secNom: "PANADERÍA",
      sub: "ELABORACIÓN DE FACTURAS",
      nom: "-",
      tipo: "",
      nota: "- · - · Gasti busca videos",
      est: "pendiente",
    },
    {
      sec: "elaborados",
      secNom: "PANADERÍA",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · - · -",
      est: "pendiente",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "CAPACITACIÓN ANUAL 2026",
      nom: "Riesgo de incendio",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "CAPACITACIÓN ANUAL 2026",
      nom: "Plan de evacuación",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "CAPACITACIÓN ANUAL 2026",
      nom: "Uso seguro de montacargas",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "NORMAS BÁSICAS",
      nom: "Accidente e incidente",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "NORMAS BÁSICAS",
      nom: "EPP, máquinas y equipos",
      tipo: "VIDEO",
      nota: "46190 · Ok CORREGIR TÍTULO EN WEB NO ES MÁQUINAS ES EQUIPO",
      est: "revisar",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "NORMAS BÁSICAS",
      nom: "Uso de extintor",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar marca Aprendizaje",
      est: "revisar",
    },
    {
      sec: "seguridad-higiene",
      secNom: "SEGURIDAD E HIGIENE",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · - · -",
      est: "pendiente",
    },
    {
      sec: "salon",
      secNom: "SALÓN",
      sub: "SURTIDO SIN VENTA",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "salon",
      secNom: "SALÓN",
      sub: "FLUJO DEL HUECO",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "salon",
      secNom: "SALÓN",
      sub: "PRIORIDAD DE REPOSICIÓN",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "salon",
      secNom: "SALÓN",
      sub: "RELEVAMIENTO DE CLASES",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "salon",
      secNom: "SALÓN",
      sub: "TRASPASOS A 126",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de verduras",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar rojo por verde)",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de bananero",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar rojo por verde)",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de frutas",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar rojo por verde)",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado del módulo de frutas",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar rojo por verde)",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "ARMADO DE GÓNDOLA",
      nom: "Armado de hortalizas pesadas",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual (cambiar rojo por verde)",
      est: "revisar",
    },
    {
      sec: "frescos-1",
      secNom: "VERDULERÍA",
      sub: "CONTENIDOS EXTRAS",
      nom: "Reunión de Frescos 1 14/04/2026",
      tipo: "PDF",
      nota: "Preguntar a Valdez si repite el archivo acá",
      est: "pendiente",
    },
    {
      sec: "mantenimiento",
      secNom: "MANTENIMIENTO",
      sub: "CONTROL DE VEHÍCULOS INDUSTRIALES",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "mantenimiento",
      secNom: "MANTENIMIENTO",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Explicación de equipo DUAL",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título DUAL en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Explicación del equipo UNI",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título UNI en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Carga y uso de GR520 y LV100 en DUAL",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título DUAL en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Carga y uso de GR520 en pulverizador",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Carga y uso de LF1212 en UNI",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título UNI en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Uso del GR545 en UNI",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título UNI en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON ECONOR",
      nom: "Uso del GRHSC en UNI",
      tipo: "VIDEO",
      nota: "46190 · Ok // Corregir título UNI en mayúscula",
      est: "revisar",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "LIMPIEZA CON VICTORY",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "FRESCOS",
      nom: "Limpieza de picadora",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "FRESCOS",
      nom: "Limpieza de sierra sin fin",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "FRESCOS",
      nom: "Limpieza de milanesera",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "FRESCOS",
      nom: "Limpieza de resinitadora",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "FRESCOS",
      nom: "Limpieza de mesa de trabajo",
      tipo: "VIDEO",
      nota: "46190 · Ok",
      est: "listo",
    },
    {
      sec: "control-de-calidad",
      secNom: "CONTROL DE CALIDAD",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Inicio del día y preparación",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Comenzamos nuestro pedido",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Productos faltantes y posibles errores",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Sectores de producción",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Pesaje y puesto de aduana",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "ARMADORES",
      nom: "Cierre del pedido y cobro",
      tipo: "VIDEO",
      nota: "Ok // Futuro rediseño completo (Falta locución en título)",
      est: "rehacer",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Facturación de reservas",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Control de reservas",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Solicitud de cupones",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Reclamos CRM",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Atenciones",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Control de reimpresiones",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Control de OC pendientes de cancelar",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Control de OC genéricas o ya emitidas",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Diferencia de precio por motivo",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Mesa de rendiciones",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "AUXILIARES ADMINISTRATIVOS",
      nom: "Mesa de ticket",
      tipo: "VIDEO",
      nota: "Ok",
      est: "listo",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- PRIORIDAD DE REPOSICIÓN",
      nom: "Aplicación de Reportes Generales NOA",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- PRIORIDAD DE REPOSICIÓN",
      nom: "Prioridad de reposición GESCOM - Acceso 1",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- PRIORIDAD DE REPOSICIÓN",
      nom: "Prioridad de reposición GESCOM - Acceso 2",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- PRIORIDAD DE REPOSICIÓN",
      nom: "Prioridad de reposición Sucursales 3",
      tipo: "VIDEO",
      nota: "46190 · Ok // Actualizar diseño audiovisual",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "Consulta GESCOM",
      tipo: "VIDEO",
      nota: "46190 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "Consulta Sucursales 3",
      tipo: "VIDEO",
      nota: "46190 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "Uso de PDA",
      tipo: "VIDEO",
      nota: "46190 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "Análisis GESCOM",
      tipo: "VIDEO",
      nota: "46190 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "Análisis Sucursales 3",
      tipo: "VIDEO",
      nota: "46190 · Ok // Cambiar marca Formación por Aprendizaje",
      est: "revisar",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "- RELEVAMIENTO DE CLASES",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "TEXTIL Y BAZAR",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "COTO HOGAR",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "coto-digital",
      secNom: "COTO DIGITAL",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "administracion",
      secNom: "STOCK Y MERMAS / ADMINISTRACIÓN",
      sub: "-",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "MODALIDADES DE HURTO",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "CONTROLES DE SEGURIDAD",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "CUMPLES DE ZONA",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "ZONA GOURMET",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "CAJAS DE ZONA",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
    {
      sec: "seguridad",
      secNom: "SEGURIDAD",
      sub: "CONTENIDOS EXTRAS",
      nom: "-",
      tipo: "",
      nota: "- · -",
      est: "pendiente",
    },
  ],
  EST_META = {
    listo: {
      l: "Listo",
      c: "#2E9E8F",
    },
    revisar: {
      l: "Revisar",
      c: "#E2A03F",
    },
    rehacer: {
      l: "Rehacer",
      c: "#E2671E",
    },
    pendiente: {
      l: "Pendiente",
      c: "#8A97B4",
    },
    nuevo: {
      l: "Nuevo",
      c: "#2896E6",
    },
    eliminado: {
      l: "Eliminado",
      c: "#D8553F",
    },
  },
  EDU_TIPO_IC = {
    PDF: "📄",
    IMG: "🖼️",
    VIDEO: "🎬",
  },
  TEAM = [
    {
      id: "vivi",
      nombre: "Vivi",
      rol: "Jefa de Aprendizaje",
      color: "#00466E",
    },
    {
      id: "dami",
      nombre: "Dami",
      rol: "Líder e-Learning",
      color: "#006EA0",
      admin: true,
    },
    {
      id: "vane",
      nombre: "Vane",
      rol: "Identidad visual · Auditoría",
      color: "#7E57C2",
    },
    {
      id: "eve",
      nombre: "Eve",
      rol: "Audiovisual",
      color: "#E5736F",
    },
    {
      id: "flor",
      nombre: "Flor",
      rol: "Contenido · Instruccional",
      color: "#2E9E8F",
    },
    {
      id: "gasti",
      nombre: "Gasti",
      rol: "Storyline · Gamificación",
      color: "#E2A03F",
    },
  ];
function ensureTeam() {
  const miembro = TEAM.find((miembro2) => miembro2.id === "dami");
  miembro && miembro.nombre === "Damián" && ((miembro.nombre = "Dami"), (miembro.rol = "Líder e-Learning"));
  if (!TEAM.find((miembro2) => miembro2.id === "vivi"))
    TEAM.unshift({
      id: "vivi",
      nombre: "Vivi",
      rol: "Jefa de Aprendizaje",
      color: "#00466E",
    });
  TEAM.forEach((miembro2) => {
    if (miembro2.email == null) miembro2.email = "";
  });
  // Quién administra es un dato del equipo, sincronizado como el resto. Un
  // equipo guardado antes de que esto existiera no tiene a nadie marcado: ahí
  // queda Dami, que es quien pidió administrar la app, y desde Ajustes ella
  // reparte el permiso. De ahí en más manda el dato y no esta constante.
  if (!TEAM.some((miembro2) => miembro2.admin)) {
    const elegida = TEAM.find((miembro2) => miembro2.id === ADMIN_POR_DEFECTO) || TEAM[0];
    if (elegida) elegida.admin = true;
  }
}
const ADMIN_POR_DEFECTO = "dami";
// Las etapas de un proyecto, en el orden en que avanza. Son las de la planilla
// del área (octubre 2026) y las comparten los dos Planner: el de columnas y el
// B, que las apila de abajo hacia arriba. Los ids de antes se conservaron
// —pendiente, en-desarrollo, en-revision, finalizado— para que cada tarjeta
// existente caiga sola en su etapa y todo lo que ya contaba por estado (la
// revisión que espera, lo finalizado) siga contando igual.
const ESTADOS = [
    {
      id: "pendiente",
      nombre: "Próximo a desarrollar",
      corto: "Próximos",
      dot: "#8A97B4",
      soft: "#F2F4F8",
      ink: "#4F5868",
    },
    // Diciembre 2026: «Diseño en desarrollo», «Diseño listo – falta
    // exportar» y «En desarrollo con Claude» se juntaron en «En producción».
    // Las etapas dicen cuánto avanzó el trabajo, no con qué se hace: con qué
    // se hace es el campo Herramientas de la tarjeta (ver HERRAMIENTAS). Las
    // tarjetas de las dos etapas que se fueron se mudan solas al cargar
    // (ver migrarEtapasViejas).
    {
      id: "en-desarrollo",
      nombre: "En producción",
      corto: "En producción",
      dot: "#D2652A",
      soft: "#FBEADF",
      ink: "#94401A",
    },
    {
      id: "en-revision",
      nombre: "En test – esperando aprobación",
      corto: "En test",
      dot: "#2A6FB0",
      soft: "#E3EEF8",
      ink: "#1D5690",
    },
    {
      id: "finalizado",
      nombre: "Publicado",
      corto: "Publicado",
      dot: "#2E9E8F",
      soft: "#E1F3EF",
      ink: "#17675C",
    },
    {
      id: "stand-by",
      nombre: "Stand by",
      corto: "Stand by",
      dot: "#7C8597",
      soft: "#EEF0F3",
      ink: "#4A5160",
    },
  ],
  // "retirado: true" saca el tipo del selector de Nueva tarjeta sin borrarlo:
  // las tarjetas viejas que lo usan siguen viéndose con su nombre y su ícono,
  // y el tipo sigue eligible desde el panel de esa tarjeta.
  TIPOS = {
    curso: {
      nombre: "Curso",
      icon: "🎓",
    },
    "actualizacion-curso": {
      nombre: "Actualización de curso",
      icon: "♻️",
    },
    video: {
      nombre: "Video / Filmación",
      icon: "🎬",
    },
    presencial: {
      nombre: "Capacitación presencial",
      icon: "🧑‍🏫",
    },
    "edu-point": {
      nombre: "Edu Point",
      icon: "📍",
    },
    poes: {
      nombre: "POES / Validación",
      retirado: true,
      icon: "🧪",
    },
    guia: {
      nombre: "Guía",
      icon: "📖",
    },
    "pedido-insumos": {
      nombre: "Pedido de insumos",
      retirado: true,
      icon: "📦",
    },
    "app-web": {
      nombre: "Aplicativo web",
      icon: "🖥️",
    },
    "base-sistema": {
      nombre: "Base del sistema",
      retirado: true,
      icon: "🗄️",
    },
    libre: {
      nombre: "Libre",
      icon: "📝",
    },
  },
  SECTORES = {
    cajas: {
      nombre: "Cajas",
      cat: "#F02850",
    },
    "frescos-1": {
      nombre: "Frescos 1",
      cat: "#F0281E",
    },
    "frescos-2": {
      nombre: "Frescos 2",
      cat: "#FA463C",
    },
    elaborados: {
      nombre: "Elaborados",
      cat: "#FF8200",
    },
    salon: {
      nombre: "Salón",
      cat: "#F0BE00",
    },
    mantenimiento: {
      nombre: "Mantenimiento",
      cat: "#00C88C",
    },
    "coto-digital": {
      nombre: "Coto Digital",
      cat: "#2896E6",
    },
    "flota-propia": {
      nombre: "Flota Propia",
      cat: "#1E5AD2",
    },
    "no-alimentos": {
      nombre: "No Alimentos",
      cat: "#0032C8",
    },
    administracion: {
      nombre: "Administración",
      cat: "#5A1ED2",
    },
    "recursos-humanos": {
      nombre: "Recursos Humanos",
      cat: "#8232C8",
    },
    "gestion-comercial": {
      nombre: "Gestión Comercial",
      cat: "#AA28A0",
    },
    "atencion-al-cliente": {
      nombre: "Atención al Cliente",
      cat: "#BE1478",
    },
    tci: {
      nombre: "TCI",
      cat: "#D71E50",
    },
    seguridad: {
      nombre: "Seguridad",
      cat: "#646464",
    },
    sistemas: {
      nombre: "Sistemas",
      cat: "#1E78DC",
    },
    "control-de-calidad": {
      nombre: "Control de Calidad",
      cat: "#1EAADC",
    },
    "servicio-medico": {
      nombre: "Servicio Médico",
      cat: "#1EB4BE",
    },
    "panol-base-12": {
      nombre: "Pañol y Base 12",
      cat: "#6EBE50",
    },
    // La clave sigue siendo "seguridad-higiene" a propósito: la usan las
    // tarjetas ya cargadas, el Excel de Técnico y los archivos de Edu Point.
    // Lo que cambia es cómo se llama el sector para el equipo.
    "seguridad-higiene": {
      nombre: "PRL",
      cat: "#F0A032",
    },
    "zona-e": {
      nombre: "Zona E!",
      cat: "#5A5A5A",
    },
    "zona-gourmet": {
      nombre: "Zona Gourmet",
      cat: "#CD1E1E",
    },
    "zona-cumples": {
      nombre: "Zona Cumples",
      cat: "#6E328C",
    },
    aprendizaje: {
      nombre: "Aprendizaje",
      cat: "#006EA0",
    },
  },
  OFFICIAL_CATS = new Set(Object.keys(SECTORES)),
  SLUG_MAP = {
    calidad: "control-de-calidad",
    medico: "servicio-medico",
    flota: "flota-propia",
    "seg-higiene": "seguridad-higiene",
    frescos1: "frescos-1",
    frescos2: "frescos-2",
    cajas: "cajas",
    mantenimiento: "mantenimiento",
    digital: "coto-digital",
    sistemas: "sistemas",
    rrhh: "recursos-humanos",
    admin: "administracion",
    salon: "salon",
    elaborados: "elaborados",
    fyv: "frescos-1",
    frutas: "frescos-1",
    verduras: "frescos-1",
    carniceria: "frescos-1",
    pescaderia: "frescos-1",
    lacteos: "frescos-2",
    congelados: "frescos-2",
    fiambres: "frescos-2",
    quesos: "frescos-2",
    panaderia: "elaborados",
    carnes: "frescos-1",
    almacen: "no-alimentos",
    bebidas: "no-alimentos",
    perfumeria: "no-alimentos",
    textil: "no-alimentos",
    bazar: "no-alimentos",
    limpieza: "mantenimiento",
    qr: "coto-digital",
    carteles: "coto-digital",
    "frutas-y-verduras": "frescos-1",
    "lacteos-y-congelados": "frescos-2",
    "carteles-qr": "coto-digital",
  };
function toSector(categoria) {
  if (!categoria) return null;
  const txt = String(categoria).toLowerCase().trim();
  if (SECTORES[txt]) return txt;
  if (SLUG_MAP[txt]) return SLUG_MAP[txt];
  return txt;
}
const TEMPLATES = {
    curso: {
      // Sin nombrar herramientas: con qué se arma va en Herramientas.
      fases: ["Guion", "Diseño visual", "Desarrollo", "Revisión", "Publicación"],
      checklist: [
        "Brief aprobado",
        "Objetivos de aprendizaje",
        "Guion validado",
        "Maqueta visual",
        "Desarrollo del curso",
        "Alta en Moodle",
      ],
    },
    "actualizacion-curso": {
      fases: ["Relevamiento de cambios", "Reescritura", "Rearmado", "Revisión", "Republicación"],
      checklist: ["Detectar desactualizaciones", "Actualizar guion", "Actualizar piezas", "Republicar en Moodle"],
    },
    video: {
      fases: ["Pre-producción", "Rodaje", "Post-producción"],
      checklist: [
        "Guion / storyboard",
        "Coordinar rodaje",
        "Filmación",
        "Edición",
        "Musicalización",
        "Aprobación",
        "Entrega final",
      ],
    },
    presencial: {
      fases: ["Preparación", "Dictado", "Cierre"],
      checklist: [
        "Definir temario",
        "Material de soporte",
        "Convocatoria",
        "Logística de sala",
        "Dictado",
        "Registro de asistencia",
      ],
    },
    "edu-point": {
      fases: [],
      checklist: [
        "Definir contenido",
        "Diseño de pieza",
        "Generar QR",
        "Validar enlace",
        "Impresión",
        "Colocación en sala",
      ],
    },
    poes: {
      fases: [],
      checklist: ["Relevar procedimiento", "Redactar POES", "Validación técnica", "Aprobación"],
    },
    guia: {
      fases: [],
      checklist: ["Esquema", "Redacción", "Diseño", "Revisión", "Publicación"],
    },
    "pedido-insumos": {
      fases: [],
      checklist: ["Detectar necesidad", "Cotizar", "Aprobar", "Comprar", "Recibir"],
    },
    "app-web": {
      fases: ["Relevamiento", "Desarrollo", "QA", "Puesta en producción"],
      checklist: ["Definir alcance", "Diseño de interfaz", "Desarrollo", "Pruebas", "Deploy"],
    },
    "base-sistema": {
      fases: [],
      checklist: ["Definir esquema", "Cargar datos", "Validar", "Documentar"],
    },
    libre: {
      fases: [],
      checklist: [],
    },
  },
  CURSOS = [
    {
      categoria: "administracion",
      titulo: "Administración de personal - Operatoria de cajas",
      bajada: "Organizá tu equipo y asegurá la cobertura de la línea de cajas.",
      anio: 2016,
      duracion: "Curso medio",
      imagen: "assets/cursos/0.jpg",
      personas: "Postulantes a Auxiliar, Auxiliares, postulantes a Jefe de Caja y Jefes de Caja.",
      descripcion:
        "Este curso reúne las tareas vinculadas a la administración del personal de Cajas en la sucursal. Aprendemos a calcular y controlar el FTE, generar requerimientos de dotación y cargar horarios web. Además, abordamos la organización diaria de cajeros y el uso de herramientas clave como reuniones de equipo e informes de transferencia de sector.",
    },
    {
      categoria: "administracion",
      titulo: "Análisis de Mermas",
      bajada: "Identificá causas, circuitos y estándares para interpretar los reportes de merma..",
      anio: 2016,
      duracion: "Curso medio",
      imagen: "assets/cursos/1.jpg",
      personas: "Gerentes, Jefes de todos los sectores y empleados de Administración",
      descripcion:
        "Este curso brinda las herramientas necesarias para comprender qué es una merma, cómo se calcula y cuáles son sus causas, tanto naturales como no naturales. Aprendemos a leer e interpretar los reportes del circuito de análisis, desde la detección de desvíos hasta la elaboración del informe y el seguimiento de los resultados en la sucursal.",
    },
    {
      categoria: "administracion",
      titulo: "Cajas - Apertura del sector",
      bajada:
        "Un repaso por las tareas necesarias para abrir correctamente el sector de cajas antes de la atención al público.",
      anio: 2016,
      duracion: "Curso medio",
      imagen: "assets/cursos/2.jpg",
      personas: "Jefes de Administración y Cajas.",
      descripcion:
        "Este curso guía el procedimiento de apertura para que todo esté listo antes de recibir al cliente. Repasamos el inicio de la jornada: encendido y control de terminales, validación de precios y promociones, gestión del fondo fijo, registro de novedades del sector y verificación del correcto funcionamiento de las cajas de autocobro.",
    },
    {
      categoria: "administracion",
      titulo: "Qué es un inventario",
      bajada:
        "Conceptos fundamentales para comprender el inventario y su impacto en la gestión diaria de la sucursal.",
      anio: 2020,
      duracion: "Curso medio",
      imagen: "assets/cursos/3.jpg",
      personas: "Auxiliares y Jefes de Administración y Jefes de todos los sectores.",
      descripcion:
        "En este curso abordamos la diferencia entre stock físico y stock teórico, y cómo realizar conteos mediante RF o PDA, considerando el impacto de ventas, recepciones y decomisos. Además, analizamos por qué un inventario correctamente ejecutado es clave para detectar desvíos y tomar decisiones operativas acertadas.",
    },
    {
      categoria: "administracion",
      titulo: "Stock - Conceptos Básicos",
      bajada:
        "Introducción al circuito de la mercadería y a los principios fundamentales de la gestión de stock.",
      anio: 2015,
      duracion: "Curso largo",
      imagen: "assets/cursos/4.jpg",
      personas: "Auxiliares y Jefes de Administración, Gerentes de Sucursales y Jefes de todos los sectores.",
      descripcion:
        "En este curso aprenderemos qué es el stock y cómo funciona el circuito de la mercadería desde el pedido hasta la venta. Abordaremos los conceptos generales, los movimientos de stock y los estados en los que puede encontrarse la mercadería, junto con el rol del sistema GDM y su interacción con otros sistemas para el análisis y control del stock.",
    },
    {
      categoria: "administracion",
      titulo: "Introductorio de toma de inventario",
      bajada: "Bases para el control de stock y prevención de mermas.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/5.jpg",
      personas: "Todos los colaboradores, postulantes a jefes, jefes y gerentes de Sucursal.",
      descripcion:
        "En este curso aprenderán las bases teóricas y prácticas para realizar inventarios correctos. Veremos la diferencia entre stock físico y teórico para evitar mermas, los tipos de inventarios generales y parciales, y cómo la planificación asegura la disponibilidad de mercadería en cada sucursal.",
    },
    {
      categoria: "administracion",
      titulo: "Uso de balanzas",
      bajada: "Funcionamiento del sistema de balanzas y procesos de actualización de precios en la sucursal.",
      anio: 2019,
      duracion: "Curso medio",
      imagen: "assets/cursos/6.jpg",
      personas: "Gerentes de Sucursal, Jefes de todos los sectores y Personal de Administración.",
      descripcion:
        "En este curso nos enfocaremos en el sistema de balanzas, su funcionamiento y los distintos tipos de actualización de precios. Abordaremos los procesos de Novedades, Cambios Online, Total y Completo, y aprenderemos cómo actuar ante una desactualización de precios en la sucursal. El objetivo es garantizar que los precios se mantengan siempre actualizados.",
    },
    {
      categoria: "administracion",
      titulo: "Tipos de Inventario",
      bajada:
        "Un recorrido por los distintos tipos de inventarios que utilizamos en Coto y su planificación.",
      anio: 2020,
      duracion: "Curso largo",
      imagen: "assets/cursos/7.jpg",
      personas: "Auxiliares y Jefes de Administración, Gerentes de Sucursal y Jefes de todos los sectores.",
      descripcion:
        "Aquí aprendemos a identificar los dos grandes grupos de inventarios (parciales y totales), sus objetivos, formas de ejecución y responsables. Vemos ejemplos como rebalance, inventarios críticos, falsos stocks y sorpresas. Además, distinguimos los niveles de planificación y analizamos qué tipo de toma corresponde a cada situación.",
    },
    {
      categoria: "administracion",
      titulo: "Toma de inventario - Electro",
      bajada: "Bases para el control de stock y prevención de mermas.",
      anio: 2026,
      duracion: "Curso largo",
      imagen: "assets/cursos/8.jpg",
      personas: "Colaboradores del sector Electro, postulantes a jefes, jefes y gerentes de Sucursal.",
      descripcion:
        "En este curso se abordan los conceptos fundamentales del inventario aplicados al sector Electro. Se desarrollan nociones de stock, su clasificación, la diferencia entre stock real y distorsionado, los tipos de inventarios y la planificación necesaria para una correcta organización del proceso.",
    },
    {
      categoria: "tci",
      titulo: "Uso del aplicativo – Tarjeta TCI",
      bajada: "Gestión integral de solicitudes y consultas de Tarjeta TCI desde el aplicativo.",
      anio: 2025,
      duracion: "Curso medio",
      imagen: "assets/cursos/9.jpg",
      personas: "Jefes y Auxiliares de Cajas.",
      descripcion:
        "En este curso aprenderemos a utilizar el aplicativo TCI para gestionar solicitudes de Tarjeta TCI, desde la carga de clientes hasta el seguimiento de estados y la atención de consultas frecuentes. Abordaremos cómo actuar ante los distintos resultados de una solicitud para acompañar correctamente cada trámite.",
    },
    {
      categoria: "tci",
      titulo: "Contrato de la tarjeta TCI",
      bajada:
        "Guía práctica para asistir al cliente en la correcta confección del contrato de la Tarjeta TCI.",
      anio: 2025,
      duracion: "Curso medio",
      imagen: "assets/cursos/10.jpg",
      personas: "Jefes y Auxiliares de Cajas.",
      descripcion:
        "En este curso aprenderemos cómo asistir al cliente en la correcta confección del contrato de la Tarjeta TCI y su documentación anexa. Abordaremos las partes del contrato, las firmas requeridas, los controles a realizar y el correcto cierre, envío y resguardo del legajo en la sucursal, asegurando una gestión prolija y conforme a los procedimientos.",
    },
    {
      categoria: "tci",
      titulo: "Prevención de LA/FT/FP",
      bajada: "Gestión de riesgos y cumplimiento normativo para Tarjeta Coto Inteligente.",
      anio: 2025,
      duracion: "Curso corto",
      imagen: "assets/cursos/11.jpg",
      personas: "Directores, gerentes, jefaturas y colaboradores cuyas funciones impacten en la TCI.",
      descripcion:
        "En este curso conocerás las obligaciones, responsabilidades y procedimientos vinculados a la prevención del Lavado de Activos (LA), Financiación del Terrorismo (FT) y de la Proliferación (FP). Su objetivo es asegurar el cumplimiento del marco legal y regulatorio vigente en la operatoria de la Tarjeta Coto Inteligente (TCI).",
    },
    {
      categoria: "atencion-al-cliente",
      titulo: "Conociendo al Cliente",
      bajada: "Herramientas prácticas para mejorar la calidad de atención y el vínculo con el cliente.",
      anio: 2013,
      duracion: "Curso largo",
      imagen: "assets/cursos/12.jpg",
      personas: "Jefes de sectores, Postulantes, Personal de línea y Personal de atención al cliente.",
      descripcion:
        "En este curso trabajaremos las habilidades blandas necesarias para brindar una atención de calidad, poniendo el foco en la escucha activa, la empatía y la comunicación clara. Analizaremos distintos perfiles de clientes y cómo responder de forma adecuada ante consultas, reclamos y situaciones de conflicto, fortaleciendo el vínculo y la experiencia de atención.",
    },
    {
      categoria: "cajas",
      titulo: "Cajas – Resolución de conflictos",
      bajada:
        "Pautas para gestionar situaciones sensibles en la línea de cajas de manera respetuosa y profesional.",
      anio: 2018,
      duracion: "Curso medio",
      imagen: "assets/cursos/13.jpg",
      personas: "Cajeros, Auxiliares de Cajas y Jefes de Caja.",
      descripcion:
        "En este curso aprenderemos a gestionar situaciones sensibles en la línea de cajas, especialmente al solicitar al cliente que muestre su bolso o changuito. Abordaremos estrategias de comunicación basadas en el respeto y la empatía, y veremos cómo ofrecer alternativas y aplicar la normativa vigente para actuar de manera profesional ante una negativa.",
    },
    {
      categoria: "cajas",
      titulo: "Envíos – Conceptos básicos",
      bajada: "Todo lo que necesitás saber para la gestión del circuito de envíos.",
      anio: 2016,
      duracion: "Curso largo",
      imagen: "assets/cursos/14.jpg",
      personas: "Jefes, postulantes y auxiliares de Cajas.",
      descripcion:
        "Este curso presenta el circuito completo de un pedido, desde la carga de clientes en Coto Servicios hasta el seguimiento y cierre de los envíos. Se abordan los controles diarios, la gestión de pedidos pendientes, el uso de los sistemas de envíos y las funciones del módulo de Pedidos y Viajes, junto con tareas administrativas clave de la operatoria.",
    },
    {
      categoria: "cajas",
      titulo: "Cadetes de Cajas",
      bajada: "Guía práctica para acompañar el trabajo diario de los cadetes en la línea de cajas.",
      anio: 2017,
      duracion: "Curso medio",
      imagen: "assets/cursos/15.jpg",
      personas: "Cadetes de línea de cajas.",
      descripcion:
        "En este curso aprenderemos las tareas clave que realizan los cadetes durante la jornada laboral, desde la apertura y cierre de la sucursal hasta la gestión de envíos a domicilio. Abordaremos buenas prácticas de orden y limpieza, atención al cliente, uso correcto de los elementos de traslado y criterios para una operatoria segura y eficiente.",
    },
    {
      categoria: "cajas",
      titulo: "Medios de pago",
      bajada: "Procedimientos y buenas prácticas para el cobro en línea de cajas.",
      anio: 2026,
      duracion: "Curso largo",
      imagen: "assets/cursos/16.jpg",
      personas: "Jefes, auxiliares y cajeros de línea de Cajas.",
      descripcion:
        "En este curso se desarrollan los medios de pago habilitados en Coto y sus medidas de seguridad. Se repasan los procedimientos de cobro con efectivo, tarjetas, documentos y billeteras virtuales, incluyendo control de validez, acreditación de identidad y servicio de extracción de efectivo.",
    },
    {
      categoria: "cajas",
      titulo: "Reconocimiento de billetes – Euros",
      bajada: "Herramientas para identificar los euros auténticos y operar con seguridad.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/17.jpg",
      personas: "Personal de línea de cajas y personas afectadas al sector o interesadas en la temática.",
      descripcion:
        "Este curso brinda nociones para reconocer los billetes de euro en circulación, sus series y principales diferencias. Se abordan las denominaciones aceptadas en sucursal, las medidas de seguridad vigentes y la identificación de hologramas, marcas visibles y elementos a trasluz, para una correcta validación durante la operatoria diaria.",
    },
    {
      categoria: "cajas",
      titulo: "Reconocimiento de billetes – Dólares",
      bajada: "riterios básicos para identificar billetes de dólar auténticos en la línea de cajas.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/18.jpg",
      personas: "Personal de línea de cajas y personas afectadas al sector o interesadas en la temática.",
      descripcion:
        "Este curso brinda nociones para reconocer los billetes de dólar en circulación, sus series y denominaciones. Se trabajan las principales medidas de seguridad, la identificación de la serie alfanumérica y los procedimientos ante la recepción de moneda extranjera, incluyendo el uso de la Lista Negra y las acciones a seguir ante billetes dudosos en la operatoria diaria.",
    },
    {
      categoria: "cajas",
      titulo: "Reconocimiento de billetes – Pesos",
      bajada: "Una mirada práctica para identificar billetes auténticos y garantizar operaciones seguras.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/19.jpg",
      personas: "Personal de línea de cajas y personas afectadas al sector o interesadas en la temática.",
      descripcion:
        "Este curso brinda nociones para reconocer los billetes de pesos en circulación, identificando sus distintas series y denominaciones. Se presentan las principales medidas de seguridad a observar al tacto, a simple vista y a trasluz, con el objetivo de facilitar una correcta identificación y prevenir errores durante la operatoria diaria en cajas.",
    },
    {
      categoria: "control-de-calidad",
      titulo: "Productos ECONOR",
      bajada: "Uso de equipamientos y productos ECONOR para los procesos de higiene en la sucursal.",
      anio: 2023,
      duracion: "Curso medio",
      imagen: "assets/cursos/20.jpg",
      personas:
        "Personal operativo de carnicería, pescadería, verdulería, panadería, cocina, rotisería, fiambrería y salón.",
      descripcion:
        "Este curso brinda los conocimientos necesarios para utilizar correctamente los equipamientos y productos del sistema ECONOR en los procesos de higiene de la sucursal. Se abordan los distintos productos de limpieza, su aplicación específica, el funcionamiento de los dosificadores UNI y DUAL, y las pautas generales de uso seguro, incluyendo el proceso de limpieza y el uso adecuado de los EPP.",
    },
    {
      categoria: "control-de-calidad",
      titulo: "Inspecciones – Conceptos básicos",
      bajada: "Qué hacer cuando llega una inspección: procedimientos y responsabilidades.",
      anio: 2012,
      duracion: "Curso medio",
      imagen: "assets/cursos/21.jpg",
      personas: "Gerentes de sucursal y postulantes a Gerencia.",
      descripcion:
        "Este curso presenta los tipos de inspecciones que pueden realizar organismos gubernamentales en la sucursal y los eventos más frecuentes asociados a estos controles. Además, se detalla el procedimiento a seguir ante una inspección, los pasos clave de actuación y las responsabilidades del gerente durante todo el proceso.",
    },
    {
      categoria: "control-de-calidad",
      titulo: "Productos VICTORY",
      bajada: "Uso correcto de productos y equipamiento para los procesos de limpieza y desinfección.",
      anio: 2024,
      duracion: "Curso medio",
      imagen: "assets/cursos/22.jpg",
      personas:
        "Personal operativo de carnicería, pescadería, verdulería, panadería, cocina, rotisería, fiambrería y salón.",
      descripcion:
        "Este curso aborda el uso adecuado de los productos del sistema VICTORY según sector, superficie y tipo de suciedad, junto con el funcionamiento de los dosificadores UNI y DUAL. Además, se trabajan los pasos correctos de limpieza y desinfección, las condiciones de seguridad operativa y el uso responsable de los elementos de protección personal (EPP) en la sucursal.",
    },
    {
      categoria: "control-de-calidad",
      titulo: "Seguridad Alimentaria",
      bajada: "Buenas prácticas para cuidar la salud de los consumidores.",
      anio: 2015,
      duracion: "Curso medio",
      imagen: "assets/cursos/23.jpg",
      personas: "Todo el personal de la compañía (colaboradores, jefes y gerentes).",
      descripcion:
        "Este curso aborda los conceptos básicos de seguridad alimentaria, diferenciando alimentos inocuos, alterados y contaminados. Se trabajan las buenas prácticas de higiene personal y de los ambientes, la prevención de ETAs, el control de temperaturas y la correcta manipulación de los alimentos para evitar la contaminación cruzada durante la operatoria diaria.",
    },
    {
      categoria: "coto-digital",
      titulo: "Armadores de Coto Digital",
      bajada: "Todo lo que necesitás saber para preparar pedidos de Coto Digital.",
      anio: 2023,
      duracion: "Curso medio",
      imagen: "assets/cursos/24.jpg",
      personas: "Personal de Coto Digital.",
      descripcion:
        "Este curso aborda el proceso completo de armado de pedidos de Coto Digital, desde la preparación inicial del armador y el uso de la PDA, hasta el picking, el manejo de faltantes y la organización por sectores. También se trabajan el pesaje, los controles finales, el cierre del pedido y el cobro en la mesa de control, junto con las normas de higiene y seguridad necesarias durante la operatoria.",
    },
    {
      categoria: "coto-digital",
      titulo: "Auxiliares administrativos de Coto Digital - Parte 1",
      bajada: "Control de activos, reservas y gestión administrativa inicial.",
      anio: 2025,
      duracion: "Curso medio",
      imagen: "assets/cursos/25.jpg",
      personas: "Auxiliares, postulantes a jefes y jefes de Coto Digital.",
      descripcion:
        "En este curso vas a aprender a controlar los activos del sector, gestionar las reservas y realizar los controles administrativos esenciales del área. Abordaremos en detalle la planilla de control diario, los procedimientos de facturación y resguardo de mercadería, y la solicitud de cupones, brindándote las herramientas para una gestión eficaz.",
    },
    {
      categoria: "coto-digital",
      titulo: "Auxiliares administrativos de Coto Digital - Parte 2",
      bajada: "Procesos avanzados, devoluciones y resolución de reclamos.",
      anio: 2025,
      duracion: "Curso medio",
      imagen: "assets/cursos/26.jpg",
      personas: "Auxiliares, postulantes a jefes y jefes de Coto Digital.",
      descripcion:
        "En este curso vamos a profundizar en los procesos administrativos del sector y el uso correcto de las herramientas de gestión. Te capacitarás en el control de órdenes de compra, diferencias de precio y manejo de la caja de devoluciones. También veremos la mesa de rendiciones y la gestión de reclamos CRM para resolver incidencias operativas.",
    },
    {
      categoria: "coto-digital",
      titulo: "Coto Digital – Picking",
      bajada: "Los primeros pasos para comenzar el armado de pedidos en Coto Digital.",
      anio: 2020,
      duracion: "Curso medio",
      imagen: "assets/cursos/27.jpg",
      personas: "Gerentes y personal de Coto Digital.",
      descripcion:
        "Este curso introduce el concepto de picking y los elementos necesarios para el armado de pedidos en Coto Digital. Se aborda el uso de la PDA, la carga y seguimiento de la orden, la preparación del carrito y la lógica de armado según el layout del salón, junto con los controles básicos que garantizan un proceso ordenado y eficiente.",
    },
    {
      categoria: "coto-digital",
      titulo: "Coto Digital - Conceptos básicos",
      bajada: "Cómo funciona el circuito completo de compra y entrega en Coto Digital.",
      anio: 2020,
      duracion: "Curso medio",
      imagen: "assets/cursos/28.jpg",
      personas: "Gerentes y personal del sector Coto Digital.",
      descripcion:
        "Este curso presenta el circuito completo de un pedido en Coto Digital, desde la compra realizada por el cliente en la web o la app hasta la entrega final y la rendición. Se repasan los roles involucrados y los pasos clave del proceso, como el armado, el cobro, la logística de distribución y la entrega del pedido.",
    },
    {
      categoria: "elaborados",
      titulo: "Elaboración de facturas",
      bajada: "Lineamientos de elaboración y presentación de facturas en el sector Elaborados.",
      anio: 2020,
      duracion: "Curso medio",
      imagen: "assets/cursos/29.jpg",
      personas: "Personal del sector Elaborados. Flota Propia",
      descripcion:
        "Este curso enseña a elaborar las principales variedades de facturas: medialunas, vigilantes, tortitas negras, cañoncitos, lengüitas rellenas y surtidas. Se trabajan reposo de masas, armado, pintado, horneado, relleno y decoración, respetando recetas, tiempos y presentación.",
    },
    {
      categoria: "flota-propia",
      titulo: "Choferes de Flota Propia",
      bajada: "Todo lo que necesitás saber para desempeñarte como chofer de la Flota Propia de Coto Digital.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/30.jpg",
      personas: "Choferes de Flota Propia de Coto Digital.",
      descripcion:
        "Este curso recorre la jornada del chofer de Flota Propia, desde la asignación del móvil y los controles previos hasta la entrega de pedidos y el cierre del día. Se abordan las responsabilidades del rol, la documentación requerida, el checklist del vehículo, los controles de seguridad y los procedimientos ante imprevistos durante el recorrido.",
    },
    {
      categoria: "frescos-1",
      titulo: "Cortes de media res - Cuarto delantero",
      bajada: "Técnicas de desposte y presentación de cortes del cuarto delantero.",
      anio: 2024,
      duracion: "Curso largo",
      imagen: "assets/cursos/31.jpg",
      personas: "Personal del sector Frescos",
      descripcion:
        "Este curso aborda el desposte y corte del cuarto delantero de la media res, la obtención de los principales cortes y bifes y las distintas formas de armado del bife a 10 costillas. Además, se trabaja el uso correcto de cuchilla y sierra, la presentación de las piezas y los criterios básicos de higiene y calidad.",
    },
    {
      categoria: "frescos-1",
      titulo: "Cortes de media res - Cuarto trasero",
      bajada: "Cortes, técnicas y presentaciones del cuarto trasero de la media res.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/32.jpg",
      personas: "Personal del sector Frescos.",
      descripcion:
        "Este curso desarrolla técnicas de corte, limpieza y presentación del cuarto trasero de la media res, trabajando piezas internas y externas. Se estudian cortes como cuadril, peceto, nalga, tortuguita, bola de lomo y osobuco, además de emprolijado, milanesas y uso correcto de cuchilla y sierra, cumpliendo normas de calidad y seguridad.",
    },
    {
      categoria: "frescos-1",
      titulo: "Frutas y verduras – Conceptos básicos",
      bajada: "Criterios esenciales para el cuidado, control de calidad y exhibición de frutas y verduras.",
      anio: 2017,
      duracion: "Curso largo",
      imagen: "assets/cursos/33.jpg",
      personas: "Personal del sector Verdulería.",
      descripcion:
        "Este curso aborda los conceptos fundamentales del sector de frutas y verduras, como la clasificación de productos, la estacionalidad y los controles de calidad. Se trabajan criterios de almacenamiento, control de temperaturas y buenas prácticas de exhibición e higiene para prevenir mermas y asegurar productos frescos y seguros para el consumo.",
    },
    {
      categoria: "frescos-1",
      titulo: "Desposte de media res",
      bajada: "Fundamentos clave para el desposte seguro y correcto de la media res.",
      anio: 2016,
      duracion: "Curso largo",
      imagen: "assets/cursos/34.jpg",
      personas: "Personal del sector Frescos",
      descripcion:
        "Este curso presenta los conceptos generales del desposte, abordando herramientas, elementos de seguridad, técnicas de corte y clasificación de piezas. Se aprende a distinguir cortes delanteros y pistola, junto con los cuidados necesarios para el correcto almacenamiento, manipulación y conservación de la carne, respetando normas de calidad e higiene.",
    },
    {
      categoria: "frescos-1",
      titulo: "Cortes de media res - Pecho",
      bajada: "Cortes, técnicas y presentaciones del pecho de la media res.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/35.jpg",
      personas: "Colaboradores, postulantes a jefes / jefes de Carnicería y gerentes de sucursal.",
      descripcion:
        "En este curso aprenderán cómo se obtienen, limpian y presentan los cortes del pecho de la media res. Nos enfocaremos en las técnicas correctas de desposte y exhibición para garantizar el correcto aprovechamiento de la pieza, cumpliendo rigurosamente con los estándares de calidad y frescura definidos para nuestra carnicería.",
    },
    {
      categoria: "frescos-1",
      titulo: "Introducción al sector de Carnicería",
      bajada: "Conceptos básicos de recepción, producción y exhibición en el sector Carnicería.",
      anio: 2016,
      duracion: "Curso largo",
      imagen: "assets/cursos/36.jpg",
      personas: "Personal del sector Carnicería.",
      descripcion:
        "Este curso presenta los conceptos fundamentales del sector Carnicería, incluyendo clasificación de la hacienda, recepción, almacenamiento, controles de calidad y seguridad. También aborda producción operativa, uso de maquinarias, limpieza y exhibición en mostrador y góndola para reducir mermas y mejorar la atención al cliente.",
    },
    {
      categoria: "frescos-1",
      titulo: "Uso de la máquina ULMA – Empaquetadora",
      bajada: "Instrucciones clave para operar la empaquetadora ULMA de forma segura y eficiente.",
      anio: 2013,
      duracion: "Curso corto",
      imagen: "assets/cursos/37.jpg",
      personas: "Personal del sector Carnicería.",
      descripcion:
        "Este curso brinda instrucciones para el uso seguro y eficiente de la empaquetadora ULMA en el sector Frescos. Aborda qué productos pueden y no pueden empaquetarse, el manejo del panel de mando, el control del sellado, las malas prácticas a evitar y los procedimientos de limpieza, lubricación y verificación básica por turno.",
    },
    {
      categoria: "frescos-2",
      titulo: "Armado de picadas",
      bajada: "Claves para preparar picadas con buena presentación, peso y frescura.",
      anio: 2020,
      duracion: "Curso corto",
      imagen: "assets/cursos/38.jpg",
      personas: "Personal de Quesos y Fiambres.",
      descripcion:
        "Este curso enseña el armado de picadas de quesos y fiambres, considerando bandeja, cuchillo y orden de armado. Aborda peso estándar, variedades, durabilidad y criterios de higiene y presentación, para lograr una exhibición atractiva y asegurar la aptitud de consumo en góndola según procedimientos del sector.",
    },
    {
      categoria: "frescos-2",
      titulo: "Corte de quesos",
      bajada:
        "Técnicas de corte, manipulación y exhibición para quesos y dulces, priorizando seguridad, calidad y presentación.",
      anio: 2020,
      duracion: "Curso medio",
      imagen: "assets/cursos/39.jpg",
      personas: "Personal de Quesos y Fiambres.",
      descripcion:
        "Este curso enseña técnicas correctas de corte y manipulación de quesos y dulces, diferenciando tipos, herramientas y formas de presentación. Aborda criterios de seguridad, exhibición con o sin bandeja y cuidados específicos de cada variedad, para garantizar productos frescos, seguros y bien presentados en góndola.",
    },
    {
      categoria: "frescos-2",
      titulo: "Pescadería – Exhibición de productos",
      bajada: "Todo lo que necesitás saber para conservar, exhibir y ordenar los productos de pescadería.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/40.jpg",
      personas: "Personal del sector Pescadería. g.",
      descripcion:
        "Este curso enseña cómo conservar y presentar correctamente los productos del sector en mostrador, heladeras y pozos. Se abordan temperaturas de referencia, clasificación, almacenamiento seguro, uso del hielo, rotación y normas de higiene, junto con prácticas a evitar para preservar la calidad y prevenir la contaminación.",
    },
    {
      categoria: "gestion-comercial",
      titulo: "Panel de control",
      bajada: "Conocé cómo usar Panel de Control para visualizar y",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/41.jpg",
      personas: "Personal del área Comercial.",
      descripcion:
        "tomar decisiones basadas en las ventas. Este curso introduce la aplicación Panel de Control en iPad, enseñando a visualizar y comparar ventas a distintos niveles: cadena, sucursal, grupo comercial, departamento, clase, proveedor y PLU. Se aprende a navegar la información, interpretar indicadores y realizar análisis según cada necesidad para optimizar la gestión y la toma de decisiones comerciales.",
    },
    {
      categoria: "gestion-comercial",
      titulo: "Gestión Comercial – Conceptos básicos",
      bajada: "Conocé los procesos, herramientas y estrategias que",
      anio: 2014,
      duracion: "Curso largo",
      imagen: "assets/cursos/42.jpg",
      personas: "Personal de los sectores comerciales y de Administración.",
      descripcion:
        "permiten organizar y optimizar la gestión comercial en Coto. Este curso introduce los fundamentos de la gestión comercial, abordando mantenimiento de artículos, uso de PLU, definición de surtido y reposición, manejo y control de stock, valorización y análisis de precios y competencia, utilizando herramientas internas, sistemas de la compañía y un glosario de términos clave para la gestión diaria.",
    },
    {
      categoria: "gestion-comercial",
      titulo: "Estudio de casos: Clavos",
      bajada: "Aprendé a identificar y gestionar productos que no",
      anio: 2016,
      duracion: "Curso medio",
      imagen: "assets/cursos/43.jpg",
      personas: "Personal del área Comercial.",
      descripcion:
        "rotan para optimizar la venta en sucursales. Este curso enseña a identificar “clavos” o productos sin rotación mediante el uso de iPad y sistema VACA. Se analiza rotación, stock, kardex, precios y relevamientos, y se aplican soluciones específicas según cada caso, con ejemplos prácticos basados en situaciones reales de sucursales que facilitan la toma de decisiones comerciales.",
    },
    {
      categoria: "gestion-comercial",
      titulo: "Uso de aplicativo – Sucursales 3",
      bajada: "Herramienta clave para controlar mercadería, rotación y surtido de tu sucursal desde el iPad.",
      anio: 2019,
      duracion: "Curso corto",
      imagen: "assets/cursos/44.jpg",
      personas: "Gerentes de Sucursal.",
      descripcion:
        "Este curso muestra cómo utilizar el módulo Surtido de Sucursales3 en iPad para consultar y analizar datos de stock, frecuencia de venta y disponibilidad de productos. Se trabaja la interpretación de la información para tomar decisiones estratégicas sobre surtido, rotación, reposición y una gestión eficiente del espacio y la sucursal.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Electricidad – Conceptos básicos",
      bajada: "Fundamentos esenciales para comprender instalaciones eléctricas y trabajar con seguridad.",
      anio: 2014,
      duracion: "Curso medio",
      imagen: "assets/cursos/45.jpg",
      personas:
        "Personal de Mantenimiento y colaboradores que realicen tareas relacionadas con instalaciones eléctricas",
      descripcion:
        "Este curso introduce los conceptos básicos de electricidad, abordando magnitudes eléctricas, tipos de corriente monofásica y trifásica, elementos de maniobra y protección, uso de instrumentos de medición, representación de circuitos y análisis básico de instalaciones, para trabajar con criterio técnico, prevención de riesgos y seguridad operativa.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Detección de incendios",
      bajada: "Conocé los sistemas, dispositivos y procedimientos",
      anio: 2013,
      duracion: "Curso medio",
      imagen: "assets/cursos/46.jpg",
      personas: "Gerentes y jefes de sectores.",
      descripcion:
        "para detectar y actuar ante incendios Este curso brinda conocimientos sobre los sistemas de detección de incendios en sucursales, abordando normativa, tipos de detectores térmicos, de humo, gas y manuales, funcionamiento de la central de alarma, señalización acústica y visual, discador/llamador y sistemas convencionales y analógicos para actuar de forma rápida y correcta ante emergencias.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Circuito de Service",
      bajada: "Cómo gestionar correctamente los pedidos de mantenimiento en la sucursal.",
      anio: 2018,
      duracion: "Curso medio",
      imagen: "assets/cursos/47.jpg",
      personas:
        "Jefes, postulantes y empleados de línea de los sectores Mantenimiento, Administración y Operaciones",
      descripcion:
        "Este curso enseña a gestionar los pedidos de mantenimiento en sucursal, diferenciando Service automáticos y no automáticos. Se abordan todas las etapas del proceso: generación, seguimiento, carga y control de presupuestos, supervisión, valorización y cierre, garantizando un manejo eficiente, correcto y debidamente documentado de cada solicitud.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Puesta a punto de la máquina ULMA",
      bajada: "Ajustes clave para garantizar el funcionamiento seguro y eficiente de la empaquetadora.",
      anio: 2020,
      duracion: "Curso corto",
      imagen: "assets/cursos/48.jpg",
      personas: "Técnicos de mantenimiento de sucursales.",
      descripcion:
        "Este curso enseña a realizar la puesta a punto de los principales componentes de la máquina ULMA, como el empujador, las plegadoras y el carro de alimentación. Se abordan los ajustes necesarios para asegurar un funcionamiento seguro, preciso y continuo del equipo, evitando fallas, detenciones y pérdidas en el proceso de empaquetado.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Seguridad Eléctrica",
      bajada:
        "Fundamentos y prácticas para para prevenir riesgos y trabajar con electricidad de forma segura.",
      anio: 2015,
      duracion: "Curso largo",
      imagen: "assets/cursos/49.jpg",
      personas: "Personal de mantenimiento y colaboradores que realizan tareas con riesgo eléctrico.",
      descripcion:
        "Este curso aborda los riesgos asociados al trabajo con instalaciones eléctricas, como descargas, incendios y explosiones. Enseña el uso correcto de EPP, elementos de maniobra y salvataje, y repasa las 5 reglas de oro de la seguridad eléctrica, promoviendo prácticas seguras, responsables y preventivas en el entorno laboral.",
    },
    {
      categoria: "mantenimiento",
      titulo: "Vehículos Industriales",
      bajada:
        "Checklist y procedimientos para operar de forma segura los principales vehículos del depósito.",
      anio: 2025,
      duracion: "Curso corto",
      imagen: "assets/cursos/50.jpg",
      personas: "Personal de Mantenimiento y todos quienes utilizan vehículos industriales.",
      descripcion:
        "Este curso enseña a realizar los checklists diarios de los tres vehículos industriales principales: autoelevador, apilador y zorra eléctrica. Se aprende a detectar fallas a tiempo, garantizar un uso seguro, prevenir accidentes y prolongar la vida útil de los equipos, promoviendo buenas prácticas operativas y el cumplimiento de normas de seguridad.",
    },
    {
      categoria: "no-alimentos",
      titulo: "Coto Hogar – Conceptos básicos",
      bajada: "Funcionamiento del sector, surtido y criterios para una correcta exhibición.",
      anio: 2013,
      duracion: "Curso largo",
      imagen: "assets/cursos/51.jpg",
      personas: "Repositores de Salón, Jefes de Salón Mixto, Jefes de Coto Hogar y Gerentes de sucursal.",
      descripcion:
        "Este curso brinda una visión integral del sector Coto Hogar. Presenta sus departamentos y líneas de productos, los procesos de recepción y almacenamiento de mercadería, la lógica de surtido por sucursal y los criterios definidos para la exhibición en salón, con foco en el orden, la estacionalidad y la experiencia del cliente.",
    },
    {
      categoria: "no-alimentos",
      titulo: "NOA - Prioridad de reposición",
      bajada: "Herramientas y criterios para asegurar stock y góndolas completas en No Alimentos.",
      anio: 2024,
      duracion: "Curso medio",
      imagen: "assets/cursos/52.jpg",
      personas: "Colaboradores del sector NOA, Electro y responsables de Salón.",
      descripcion:
        "Este curso explica cómo utilizar el Reporte de Prioridad de Reposición para identificar productos agotados o con bajo stock y definir qué reponer primero en góndola. Introduce el concepto de MEG (Mínimo de Exhibición en Góndola), los modos de consulta del reporte y las acciones necesarias para asegurar disponibilidad y una correcta exhibición diaria.",
    },
    {
      categoria: "no-alimentos",
      titulo: "NOA - Relevamiento de clases",
      bajada: "Control de exhibición y disponibilidad en No Alimentos.",
      anio: 2025,
      duracion: "Curso largo",
      imagen: "assets/cursos/53.jpg",
      personas: "Colaboradores, postulantes a jefes y jefes de NOA (Electro, Hogar y Textil).",
      descripcion:
        "En este curso aprenderás a verificar que los productos de Electro, Hogar y Textil estén correctamente exhibidos y disponibles para la venta. Te capacitaremos en el uso de GESCOM, Sucursales 3 y la PDA para realizar el relevamiento semanal de clases, detectar errores de stock o exhibición y cerrar el control garantizando el surtido ideal.",
    },
    {
      categoria: "no-alimentos",
      titulo: "Textil/Bazar – Carpeta compartida",
      bajada: "Gestión centralizada de la información del sector.",
      anio: 2020,
      duracion: "Curso corto",
      imagen: "assets/cursos/54.jpg",
      personas: "Personal de Textil y Bazar.",
      descripcion:
        "Este curso explica cómo crear, acceder y utilizar correctamente la Carpeta Compartida del sector Textil/Bazar. Se aborda su rol como herramienta central de gestión, donde se organiza información clave sobre ofertas, stock, precios y decomisos, y se destaca la importancia de mantenerla siempre actualizada para una correcta toma de decisiones.",
    },
    {
      categoria: "no-alimentos",
      titulo: "Textil/Bazar – Archivos de auditoría",
      bajada: "Análisis de información clave para el control y la toma de decisiones del sector.",
      anio: 2020,
      duracion: "Curso corto",
      imagen: "assets/cursos/55.jpg",
      personas: "Personal de Textil y Bazar.",
      descripcion:
        "Este curso enseña a utilizar los archivos disponibles en la carpeta compartida del sector y a analizar los reportes enviados por auditoría. A partir de esta información, se aprende a evaluar el estado de los productos y a definir acciones como liquidaciones, ajustes por faltantes de stock o decomisos de mercadería no apta para la venta.",
    },
    {
      categoria: "no-alimentos",
      titulo: "Textil/Bazar – Pedido de repuestos",
      bajada: "Cómo solicitar repuestos utilizando el sistema GDM.",
      anio: 2020,
      duracion: "Curso corto",
      imagen: "assets/cursos/56.jpg",
      personas: "Personal del Textil/Bazar.",
      descripcion:
        "Este curso enseña cómo realizar pedidos de repuestos del sector Textil/Bazar a través del módulo Gestión de Pedidos del sistema GDM Sucursales. Se aborda el uso correcto de la herramienta, el seguimiento de pedidos y su importancia para asegurar una gestión comercial eficiente y el abastecimiento oportuno.",
    },
    {
      categoria: "no-alimentos",
      titulo: "Ventas – Conceptos básicos",
      bajada: "Herramientas y técnicas para una atención efectiva y orientada al cierre.",
      anio: 2015,
      duracion: "Curso medio",
      imagen: "assets/cursos/57.jpg",
      personas: "Colaboradores y jefes de bazar, electrodomésticos y atención al cliente..",
      descripcion:
        "Este curso presenta las etapas del proceso de venta, desde la bienvenida hasta la despedida, incluyendo indagación, asesoramiento, manejo de objeciones, cierre y venta adicional. Brinda técnicas de comunicación para adaptarse a distintos perfiles de clientes y nociones de producto para asesorar con seguridad.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 3",
      bajada: "Control de fichadas, ausencias y seguimiento operativo del personal.",
      anio: 2018,
      duracion: "Curso largo",
      imagen: "assets/cursos/58.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos en sucursales.",
      descripcion:
        "Este curso aborda la gestión integral del control de personal en sucursal. Incluye el tratamiento de errores de fichadas, control de jornada y horas extras, emisión y uso de ficha rosa, carga y seguimiento de ausencias en SAP, control de libretas sanitarias, gestión de personal tercerizado y elaboración de informes periódicos de RRHH.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Administración de Recursos Humanos - 1",
      bajada: "Procedimientos y criterios para gestionar ingresos de personal en sucursal.",
      anio: 2023,
      duracion: "Curso largo",
      imagen: "assets/cursos/59.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos en sucursales.",
      descripcion:
        "Este curso aborda el proceso de ingreso de personal en la sucursal, desde la gestión del requerimiento hasta el seguimiento del período de prueba. Incluye recepción del nuevo empleado, verificación de documentación, inducción, entrega de uniformes y EPP, y cierre administrativo, unificando criterios para una correcta incorporación.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Administración de Recursos Humanos – 2",
      bajada: "Planificación horaria, vacaciones y gestión operativa en SAP.",
      anio: 2024,
      duracion: "Curso largo",
      imagen: "assets/cursos/60.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos en sucursales.",
      descripcion:
        "Este curso aborda la planificación horaria y de vacaciones del personal, desde la carga web y sus etapas de aprobación hasta su imputación en SAP. Incluye modalidades de contrato, control de francos, cambios de horario, notificación al personal y liquidación de vacaciones, asegurando una gestión ordenada y conforme a normativa.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 4",
      bajada: "Criterios y procedimientos para el régimen disciplinario en sucursal.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/61.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos en las sucursales.",
      descripcion:
        "Este curso describe los principios del régimen disciplinario, los distintos tipos de faltas y sanciones, y cómo deben redactarse, cargarse y archivar. También se abordan los criterios de aplicación y las instancias de reunión vinculadas a la gestión de sanciones.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 5",
      bajada: "Procedimientos ante accidentes laborales y uso adecuado del botiquín.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/62.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos y responsables de área en las sucursales.",
      descripcion:
        "Este curso presenta los pasos a seguir ante un accidente de trabajo, incluyendo la clasificación de incidentes, qué se considera una enfermedad profesional y el rol del botiquín en la atención inicial. Una guía fundamental para actuar con rapidez y criterio ante situaciones imprevistas.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 6",
      bajada: "Cómo actuar correctamente frente a una inspección.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/63.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos y responsables operativos.",
      descripcion:
        "Este curso detalla qué organismos pueden presentarse en la sucursal y cuál es el procedimiento adecuado a seguir durante una inspección. Brinda herramientas para garantizar una respuesta clara, ordenada y alineada con la normativa vigente.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 7",
      bajada: "Control de pre-liquidación y entrega de recibos.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/64.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos en las sucursales.",
      descripcion:
        "Este curso detalla los aspectos fundamentales del proceso de pre-liquidación: desde la pérdida de premio y el control de frío, hasta la apertura y cierre de jornada, el control de preliquidación y la entrega de recibos al personal.",
    },
    {
      categoria: "recursos-humanos",
      titulo: "Manual de Recursos Humanos – 8",
      bajada: "Procedimientos para gestionar correctamente el egreso del personal.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/65.jpg",
      personas: "Auxiliares de Administración de Recursos Humanos y responsables de área en las sucursales.",
      descripcion:
        "Este curso aborda las tareas relacionadas con la baja de un colaborador: tipos de egreso, carga en sistema, devolución de indumentaria y generación del listado de bajas. Una guía práctica para asegurar que el cierre del vínculo laboral se realice de forma ordenada y conforme a los procedimientos establecidos.",
    },
    {
      categoria: "salon",
      titulo: "Salón - Prioridad de reposición",
      bajada: "Gestión de reposición en góndola según stock y mínimos de exhibición.",
      anio: 2022,
      duracion: "Curso medio",
      imagen: "assets/cursos/66.jpg",
      personas: "Jefes y colaboradores del Salón de Ventas.",
      descripcion:
        "Este curso explica el uso del reporte de Prioridad de Reposición para identificar productos ingresados con quiebre de stock o por debajo del MEG. Aborda la reposición inmediata según prioridades, el control permanente tras la recepción de mercadería y la impresión de obleas de precio en GESCOM para asegurar góndolas completas y actualizadas.",
    },
    {
      categoria: "salon",
      titulo: "Salón - N días",
      bajada: "Control y gestión de productos sin rotación para mejorar ventas y exhibición.",
      anio: 2022,
      duracion: "Curso corto",
      imagen: "assets/cursos/67.jpg",
      personas: "Jefes y colaboradores del Salón de Ventas.",
      descripcion:
        "Este curso explica el concepto de N días y el uso del reporte para detectar productos que no registran ventas en un período determinado. Aborda la identificación de falsos stocks y problemas de exhibición, y el análisis de acciones comerciales y correctivas necesarias para asegurar la rotación y eficiencia del salón de ventas.",
    },
    {
      categoria: "salon",
      titulo: "Salón - Flujo del hueco",
      bajada: "Gestión diaria de faltantes en góndola para asegurar stock, orden y correcta exhibición.",
      anio: 2022,
      duracion: "Curso medio",
      imagen: "assets/cursos/68.jpg",
      personas: "Jefes y colaboradores del Salón de Ventas.",
      descripcion:
        "Este curso desarrolla el proceso diario de relevamiento y gestión de faltantes en góndola mediante PDA y reportes de GESCOM. Explica la identificación de huecos del jefe, del sistema y coincidentes, el uso de obleas, la detección de falsos stocks, los ajustes correspondientes y el análisis de causas para asegurar una correcta reposición y exhibición.",
    },
    {
      categoria: "salon",
      titulo: "Salón - Traspasos de sucursal a 126",
      bajada: "Gestión de traspasos de mercadería al Centro de Devoluciones.",
      anio: 2022,
      duracion: "Curso medio",
      imagen: "assets/cursos/69.jpg",
      personas: "Colaboradores de Salón y personal de Operaciones.",
      descripcion:
        "Este curso explica el procedimiento para realizar traspasos de mercadería desde la sucursal al Centro de Devoluciones 126. Aborda la identificación de productos con convenio, la preparación y carga del traspaso en el sistema, el uso de obleas, el armado correcto de pallets, los requisitos de envío y la emisión de documentación para asegurar un proceso ordenado y sin desvíos.",
    },
    {
      categoria: "salon",
      titulo: "Salón - Relevamiento de clases",
      bajada: "Control semanal de surtido y correcta exhibición en góndola.",
      anio: 2022,
      duracion: "Curso medio",
      imagen: "assets/cursos/70.jpg",
      personas: "Jefes y colaboradores del Salón de Ventas.",
      descripcion:
        "Este curso explica el relevamiento semanal de clases para verificar que los productos definidos por el sistema estén correctamente exhibidos en góndola. Aborda el uso de PDA y GESCOM, el escaneo de obleas y huecos, la corrección de diferencias y el análisis del cumplimiento por departamento, con el objetivo de superar el 90% y detectar falsos stocks.",
    },
    {
      categoria: "seguridad",
      titulo: "Seguridad - Puestos en Sucursal",
      bajada: "Funciones, responsabilidades y controles del personal de Seguridad en la sucursal.",
      anio: 2021,
      duracion: "Curso largo",
      imagen: "assets/cursos/71.jpg",
      personas: "Gerentes, Jefes de Operaciones, Jefes de Recepción, Fiscalizadores y Recepcionistas.",
      descripcion:
        "Este curso presenta los distintos puestos del sector Seguridad en la sucursal y sus responsabilidades operativas. Aborda funciones de control en recepción, salón, cajas, electro, bodega, playa y CCTV, incluyendo manejo de productos críticos, control de frío, alarmado, rondines y coordinación con otras áreas para prevenir incidentes y desvíos.",
    },
    {
      categoria: "seguridad",
      titulo: "Controles para modalidades de hurto",
      bajada: "Prevención, detección y control de hurtos en sucursal.",
      anio: 2024,
      duracion: "Curso largo",
      imagen: "assets/cursos/72.jpg",
      personas: "Personal de Seguridad en sucursales.",
      descripcion:
        "Este curso desarrolla las principales modalidades de hurto detectadas en cajas, salón y otras cadenas, como changos con doble fondo, bolsas preparadas, mecheros, cambio de etiquetas y hurtos combinados. Además, aborda los controles clave de seguridad, incluyendo rondines, conteo de críticos, jaula de productos sensibles, control de frío y seguimiento de sospechosos.",
    },
    {
      categoria: "seguridad",
      titulo: "Recepciones del Centro de Distribución",
      bajada: "Control y trazabilidad en la recepción de mercadería desde el CD.",
      anio: 2013,
      duracion: "Curso largo",
      imagen: "assets/cursos/73.jpg",
      personas: "Personal de Seguridad, Jefes y Gerentes de Sucursal.",
      descripcion:
        "Este curso explica el procedimiento de recepción de móviles provenientes del Centro de Distribución, abordando el control de documentación, precintos y obleas, la descarga de pallets y cubetas, el registro de ingresos y egresos, y el uso de PDA y GPS para asegurar una recepción ordenada, segura y con trazabilidad completa.",
    },
    {
      categoria: "seguridad-higiene",
      titulo: "Uso seguro del montacargas",
      bajada: "Las 5 normas básicas para operar montacargas sin riesgos.",
      anio: 2018,
      duracion: "Curso corto",
      imagen: "assets/cursos/74.jpg",
      personas: "Todo el personal de la compañía.",
      descripcion:
        "Este curso presenta las cinco normas básicas para el uso seguro del montacargas. Aborda la verificación previa del equipo, las condiciones de operación, las medidas de seguridad durante su uso y cómo actuar ante fallas o situaciones de riesgo, con el objetivo de prevenir accidentes y promover un entorno de trabajo seguro.",
    },
    {
      categoria: "seguridad-higiene",
      titulo: "Inducción en Seguridad e Higiene - Conceptos básicos",
      bajada: "Una introducción fundamental para cuidar lo más importante: las personas.",
      anio: 2018,
      duracion: "Curso largo",
      imagen: "assets/cursos/75.jpg",
      personas: "Todo el personal de la compañía.",
      descripcion:
        "Este curso introduce los conceptos básicos de Seguridad e Higiene laboral en COTO. Aborda actos y condiciones inseguras, el uso correcto de los elementos de protección personal, señalizaciones, tipos de matafuegos y el rol de la ART, con el objetivo de concientizar sobre la prevención de riesgos y el cumplimiento de normas.",
    },
    {
      categoria: "servicio-medico",
      titulo: "Prevención cardiovascular",
      bajada: "Cómo reducir los riesgos de enfermedades cardiovasculares desde el cuidado diario",
      anio: 2023,
      duracion: "Curso medio",
      imagen: "assets/cursos/76.jpg",
      personas: "Todo el personal.",
      descripcion:
        "Este curso introduce a las enfermedades cardiovasculares como parte de las enfermedades no transmisibles (ENT) y explica cómo prevenirlas. Aborda los principales factores de riesgo, diferenciando entre modificables y no modificables, y promueve hábitos saludables para reducir el impacto de la hipertensión, el colesterol, la diabetes, el sedentarismo y el tabaquismo.",
    },
    {
      categoria: "zona-e",
      titulo: "Anfitriones de Zona E",
      bajada:
        "Herramientas y conocimientos clave para brindar una experiencia de juego segura, ordenada y de calidad.",
      anio: 2014,
      duracion: "Curso largo",
      imagen: "assets/cursos/77.jpg",
      personas: "Anfitriones de Zona E, Cajeros y Jefes.",
      descripcion:
        "Este curso está orientado a anfitriones de Zona Entretenimientos y desarrolla las funciones clave del rol. Aborda las tareas diarias, la apertura y cierre del sector, el cruce de seguridad y el conocimiento del funcionamiento y ubicación de los juegos, con foco en la atención al cliente y el trato cordial.",
    },
    {
      categoria: "zona-e",
      titulo: "Camareros de Zona Gourmet",
      bajada: "Cómo brindar una excelente atención al cliente en el sector de Zona Gourmet.",
      anio: 2024,
      duracion: "Curso largo",
      imagen: "assets/cursos/78.jpg",
      personas: "Camareros de Zona Gourmet.",
      descripcion:
        "Este curso introduce a los camareros en la experiencia Zona Gourmet y los objetivos del rol. Aborda los preparativos de inicio y cierre de jornada y desarrolla los 16 pasos de la atención al cliente, desde la bienvenida y toma del pedido hasta el cobro, la despedida y la limpieza final de la mesa.",
    },
    {
      categoria: "frescos-1",
      titulo: "Armados de frutas y verduras",
      bajada: "Criterios esenciales para el cuidado, control de calidad y exhibición de frutas y verduras.",
      anio: 2017,
      duracion: "Curso largo",
      imagen: "assets/cursos/79.jpg",
      personas: "Personal del sector Verdulería.",
      descripcion:
        "Este curso aborda los conceptos fundamentales del sector de frutas y verduras, como la clasificación de productos, la estacionalidad y los controles de calidad. Se trabajan criterios de almacenamiento, control de temperaturas y buenas prácticas de exhibición e higiene para prevenir mermas y asegurar productos frescos y seguros para el consumo.",
    },
    {
      categoria: "seguridad",
      titulo: "Seguridad - Recepción de proveedores",
      bajada: "Procedimiento estandarizado para una recepción de mercadería precisa y controlada.",
      anio: 2016,
      duracion: "Curso medio",
      imagen: "assets/cursos/80.jpg",
      personas: "Gerentes, Jefes de Operaciones, Jefes de Recepción, Fiscalizadores y Recepcionistas.",
      descripcion:
        "Este curso explica el procedimiento completo para la recepción de mercadería de proveedores directos. Aborda las etapas de carga de orden de compra, descarga y control de mercadería, registro de embalajes, confirmación del pedido, gestión de devoluciones y salida del proveedor, asegurando una recepción ordenada, precisa y sin desvíos.",
    },
    {
      categoria: "sistemas",
      titulo: "Seguridad de la Información - Conceptos básicos",
      bajada: "Lineamientos esenciales para proteger la información y los sistemas de la compañía.",
      anio: 2024,
      duracion: "Curso largo",
      imagen: "assets/cursos/81.jpg",
      personas: "Todo el personal de la compañía.",
      descripcion:
        "Este curso presenta los fundamentos de la Seguridad de la Información en COTO y el uso responsable de la información como activo estratégico. Aborda el Convenio de Confidencialidad, la clasificación de la información, la gestión de accesos y las responsabilidades de Sistemas y de los empleados para prevenir usos indebidos.",
    },
    {
      categoria: "zona-e",
      titulo: "Cumpleaños de Zona E!",
      bajada: "¡Todo lo que necesitás para ser un gran anfitrión en los Cumples de Zona E!",
      anio: 2024,
      duracion: "Curso medio",
      imagen: "assets/cursos/82.jpg",
      personas: "Anfitriones de Zona E.",
      descripcion:
        "En este curso conocerás las propuestas de Zona Cumples y cómo comunicarlas de forma clara a los clientes. Se desarrollan las 5 etapas del cumple —venta, contratación, preparación, día del evento y post cumple— y las tareas clave en cada una, reforzando la importancia de una atención al cliente de calidad en todo el proceso.",
    },
  ],
  $ = (txt) => document.querySelector(txt),
  uid = () => "id-" + Math.random().toString(36).slice(2, 9),
  // Un enlace lo escribe una persona: solo se deja pasar si es una dirección web.
  // Sin esto, «javascript:…» en el campo Link Moodle corría código al tocarlo.
  urlSegura = (url) => {
    const t = String(url || "").trim();
    if (/^https?:\/\//i.test(t)) return t;
    return /^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(t) ? "https://" + t : "";
  },
  esc = (nombre) =>
    String(nombre == null ? "" : nombre).replace(
      /[&<>"]/g,
      (arg) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
        })[arg],
    );
// Semilla de "Seguimiento técnico": estado inicial cargado una sola vez desde
// el Excel de Categorías y Cursos que armó el equipo. Campos cortos (c/t/p/
// po/mo/ev/tx/d/e) a propósito, para no repetir 108 veces nombres largos de
// propiedad — seedTecnico() los expande a la forma completa de cada fila.
// ===== Métodos de matriculación =====
// Las reglas del administrador de matriculaciones: quién queda inscripto
// automáticamente a qué curso. No se editan acá —el sistema de origen es el
// administrador de reglas— así que viajan con la app, no con el documento
// sincronizado, y llevan la fecha del export a la vista para que nadie las
// lea como si fueran de hoy.
// id/f/n/e/t = ID, fecha de creación, nombre, estado, tipo.
// cs = cursos que otorga: n (nombre) + m (id de Moodle, el mismo con el que
//      cruzan contra el Seguimiento técnico).
// cd = condiciones: c (campo), o (operador: = ≠ ~ !~), v (valor),
//      u (cómo se une con la anterior: "Y" / "O").
const MATRI_EXPORT = "2026-09-16";
const MATRI_SEED = [
  {"id":"67","f":"2026-09-09","n":"Cursos para colaboradores de Frescos: Quesos y Fiambres","e":"Activa","t":"Manual","cs":[{"n":"Curso de Corte de Quesos","m":"1613"},{"n":"Curso de Armado de Picadas","m":"1621"}],"cd":[{"c":"Legajo","o":"=","v":"209449","u":""},{"c":"Legajo","o":"=","v":"209507","u":"O"}],"u":"2026-09-14"},
  {"id":"66","f":"2026-09-09","n":"Especialistas de NOA","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Hogar","m":"410"},{"n":"Curso Básico de Ventas","m":"623"},{"n":"Curso de Análisis de Archivos de Auditoría Textil/Bazar","m":"1597"},{"n":"Curso de Carpeta Compartida Textil/Bazar","m":"1601"},{"n":"Curso de GDM Pedido de Repuestos Textil/Bazar","m":"1605"},{"n":"Curso de Prioridad de Reposición de NOA","m":"2130"},{"n":"Relevamiento de clases de NOA","m":"2184"},{"n":"Uso de Sucursales 3 - NOA","m":"2208"}],"cd":[{"c":"Función","o":"=","v":"AUDITOR","u":""},{"c":"Unidad Organizativa","o":"=","v":"ELECTRO","u":"Y"},{"c":"Función","o":"=","v":"AUDITOR","u":"O"},{"c":"Unidad Organizativa","o":"=","v":"BAZAR","u":"Y"},{"c":"Función","o":"=","v":"AUDITOR","u":"O"},{"c":"Unidad Organizativa","o":"=","v":"TEXTIL","u":"Y"},{"c":"Función","o":"=","v":"AUDITOR","u":"O"},{"c":"Unidad Organizativa","o":"=","v":"COTO HOGAR","u":"Y"}],"u":"2026-09-16"},
  {"id":"65","f":"2026-09-02","n":"Cursos para Especialistas de Alimentos","e":"Activa","t":"Automática","cs":[{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Empresa","o":"=","v":"COTO C.I.C.S.A.","u":""},{"c":"Función","o":"=","v":"AUDITOR","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"BAZAR","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"CALL CENTER","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"EFLUENTES","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"ELECTRO","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"COTO HOGAR","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"TEXTIL","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"CALIDAD SUCURSALES","u":"O"},{"c":"Función","o":"=","v":"JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"64","f":"2026-08-27","n":"Cursos para colaboradores de EP-Centralizado 75-Frac, Q/F(543) Pastas suc 63","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Uso Seguro del Montacargas","m":"1285"},{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Introductorio de toma de inventario","m":"2173"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Gerencia","o":"=","v":"PASTAS SUC 63","u":""},{"c":"Gerencia","o":"=","v":"EP-CENTRALIZ 75","u":"O"},{"c":"Gerencia","o":"=","v":"FRAC. Q/F (543)","u":"O"}],"u":"2026-09-16"},
  {"id":"63","f":"2026-08-24","n":"Cursos para Cotonetes","e":"Activa","t":"Automática","cs":[{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"EDUCACION VIRTUAL","u":""}],"u":"2026-09-16"},
  {"id":"62","f":"2026-08-21","n":"Armador y Cobrador de Digital","e":"Activa","t":"Manual","cs":[{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Medios de pago","m":"2178"},{"n":"Cobradores de Coto Digital","m":"2198"}],"cd":[{"c":"Legajo","o":"=","v":"194220","u":""},{"c":"Legajo","o":"=","v":"191751","u":"O"},{"c":"Legajo","o":"=","v":"194105","u":"O"},{"c":"Legajo","o":"=","v":"201718","u":"O"},{"c":"Legajo","o":"=","v":"193228","u":"O"},{"c":"Legajo","o":"=","v":"193894","u":"O"},{"c":"Legajo","o":"=","v":"205843","u":"O"}],"u":"2026-09-08"},
  {"id":"61","f":"2026-07-29","n":"Anfitecnico Zona E","e":"Activa","t":"Manual","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Electricidad","m":"517"},{"n":"Curso de Anfitriones","m":"548"},{"n":"Curso de Seguridad Eléctrica","m":"606"},{"n":"Curso de Circuito de Service","m":"1089"}],"cd":[{"c":"Legajo","o":"=","v":"208904","u":""}],"u":"2026-08-07"},
  {"id":"60","f":"2026-07-16","n":"Curso de cajas para colaboradores","e":"Activa","t":"Manual","cs":[{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Medios de pago","m":"2178"}],"cd":[{"c":"Legajo","o":"=","v":"208617","u":""},{"c":"Legajo","o":"=","v":"208579","u":"O"},{"c":"Legajo","o":"=","v":"208290","u":"O"},{"c":"Legajo","o":"=","v":"208464","u":"O"},{"c":"Legajo","o":"=","v":"204893","u":"O"},{"c":"Legajo","o":"=","v":"208653","u":"O"},{"c":"Legajo","o":"=","v":"175820","u":"O"},{"c":"Legajo","o":"=","v":"204052","u":"O"},{"c":"Legajo","o":"=","v":"208473","u":"O"},{"c":"Legajo","o":"=","v":"208671","u":"O"},{"c":"Legajo","o":"=","v":"208718","u":"O"},{"c":"Legajo","o":"=","v":"208848","u":"O"},{"c":"Legajo","o":"=","v":"208653","u":"O"},{"c":"Legajo","o":"=","v":"208479","u":"O"},{"c":"Legajo","o":"=","v":"208721","u":"O"},{"c":"Legajo","o":"=","v":"207923","u":"O"},{"c":"Legajo","o":"=","v":"208469","u":"O"},{"c":"Legajo","o":"=","v":"191126","u":"O"},{"c":"Legajo","o":"=","v":"201931","u":"O"},{"c":"Legajo","o":"=","v":"206998","u":"O"},{"c":"Legajo","o":"=","v":"202293","u":"O"},{"c":"Legajo","o":"=","v":"202294","u":"O"},{"c":"Legajo","o":"=","v":"204837","u":"O"}],"u":"2026-09-08"},
  {"id":"59","f":"2026-07-14","n":"Colaborador en capacitación - Verdulería","e":"Activa","t":"Automática","cs":[{"n":"Curso de Frutas y Verduras","m":"930"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Armados de frutas y verduras","m":"2187"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"COLABORADORES EN CAPACITA","u":""},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"58","f":"2026-07-08","n":"Coto Digital - Central","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Coto Digital Picking","m":"1780"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Auxiliares administrativos de Coto Digital - Parte 1","m":"2179"},{"n":"Auxiliares administrativos de Coto Digital - Parte 2","m":"2180"},{"n":"Cobradores de Coto Digital","m":"2198"}],"cd":[{"c":"Gerencia","o":"=","v":"DIREC.SISTEMAS","u":""},{"c":"Unidad Organizativa","o":"=","v":"COTO DIGITAL","u":"Y"}],"u":"2026-09-16"},
  {"id":"57","f":"2026-06-24","n":"Candidatos a Gerentes 2026","e":"Activa","t":"Manual","cs":[{"n":"Curso de Recepciones del Centro de Distribución","m":"496"},{"n":"Curso de Recepción de Proveedores","m":"654"},{"n":"Curso de Panel de Control","m":"1207"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Puestos de Operaciones en Sucursal","m":"1959"},{"n":"Curso de Traspasos de Sucursal a 126 de Salón","m":"2020"},{"n":"Curso de Modalidades de Hurto y Controles","m":"2096"},{"n":"Cortes de media res - Cuarto delantero","m":"2105"},{"n":"Cortes de media res - Cuarto trasero","m":"2167"},{"n":"Curso de Exhibición de Productos de Pescadería","m":"2168"},{"n":"Medios de pago","m":"2178"},{"n":"Cortes de media res - Pecho","m":"2181"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Armados de frutas y verduras","m":"2187"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Legajo","o":"=","v":"143950","u":""},{"c":"Legajo","o":"=","v":"35133","u":"O"}],"u":"2026-09-02"},
  {"id":"56","f":"2026-05-27","n":"Cursos para Equipo de Inventario","e":"Inactiva","t":"Automática","cs":[{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Introducción al Sector Carniceria","m":"629"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Uso Seguro del Montacargas","m":"1285"},{"n":"Curso de Balanzas","m":"1480"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Corte de Quesos","m":"1613"},{"n":"Curso de Elaboración de Facturas","m":"1615"},{"n":"Curso de Armado de Picadas","m":"1621"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Curso de Exhibición de Productos de Pescadería","m":"2168"},{"n":"Introductorio de toma de inventario","m":"2173"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"EQUIPO DE VENTAS 6","u":""},{"c":"Unidad Organizativa","o":"=","v":"GERENCIA GENERAL - EQUIPO","u":"O"}],"u":""},
  {"id":"55","f":"2026-05-20","n":"Cursos para Legales","e":"Activa","t":"Automática","cs":[{"n":"Prevención de LA/FT/FP","m":"2177"}],"cd":[{"c":"Gerencia","o":"=","v":"LEGALES","u":""}],"u":"2026-09-16"},
  {"id":"54","f":"2026-05-08","n":"50 - Cursos para colaboradores de Frigoríficos","e":"Activa","t":"Automática","cs":[{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Centros","o":"=","v":"FRIGORIFICOS","u":""}],"u":"2026-09-16"},
  {"id":"53","f":"2026-05-08","n":"49 - Cursos para colaboradores del Centro de Distribución","e":"Activa","t":"Automática","cs":[{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Centros","o":"=","v":"CENTRO DE DISTRIBUCION","u":""}],"u":"2026-09-16"},
  {"id":"52","f":"2026-04-28","n":"46 - Cocineros de Zona Gourmet","e":"Activa","t":"Automática","cs":[{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Curso de Camareros de Zona Gourmet","m":"2081"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ZONA","u":""},{"c":"Función","o":"=","v":"COCINERO","u":"Y"},{"c":"Sector Genérico","o":"=","v":"ZONA","u":"O"},{"c":"Función","o":"=","v":"COCINERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"51","f":"2026-03-01","n":"Matriculación a evaluaciones presenciales","e":"Activa","t":"Manual","cs":[],"cd":[],"u":""},
  {"id":"50","f":"2026-03-25","n":"Cursos para Jefes de RRHH","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Manual de Administración de Recursos Humanos Capítulo 1","m":"2068"},{"n":"Manual de Administración de Recursos Humanos Capítulo 2","m":"2142"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"ADM. DE PERSONAL SUC.","u":""},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"RRHH SUCURSALES - EQUIPO","u":"O"},{"c":"Función","o":"=","v":"JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"49","f":"2026-03-20","n":"48 - Cursos para Repositores de Zona","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ZONA","u":""},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"46","f":"2026-03-19","n":"45 - Cursos para Control de Calidad","e":"Activa","t":"Automática","cs":[{"n":"Inspecciones - Control de Calidad","m":"331"},{"n":"Manual POES","m":"925"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"CONTROL DE CALIDAD","u":""}],"u":"2026-09-16"},
  {"id":"45","f":"2026-03-19","n":"44 - Cursos para Cajeros de Zona Gourmet","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Curso de Camareros de Zona Gourmet","m":"2081"},{"n":"Medios de pago","m":"2178"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ZONA","u":""},{"c":"Función","o":"=","v":"CAJERO","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"PATIO DE JUEGOS","u":"O"},{"c":"Función","o":"=","v":"CAJERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"44","f":"2026-03-19","n":"43 - Cursos para Camareros de Zona Gourmet","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Curso de Camareros de Zona Gourmet","m":"2081"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ZONA","u":""},{"c":"Función","o":"=","v":"MOZO","u":"Y"}],"u":"2026-09-16"},
  {"id":"43","f":"2026-03-19","n":"42 - Cursos para Anfitriones de Zona","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Anfitriones","m":"548"},{"n":"Cumples de Zona","m":"2185"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ZONA","u":""},{"c":"Función","o":"=","v":"ANFITRION","u":"Y"}],"u":"2026-09-16"},
  {"id":"42","f":"2026-03-19","n":"41 - Cursos para Jefes de Zona Gourmet","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Curso de Camareros de Zona Gourmet","m":"2081"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Centros","o":"=","v":"SUCURSALES","u":""},{"c":"Unidad Organizativa","o":"=","v":"ZONA CAFE COMIDAS JUEGOS","u":"Y"},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"ZONA CAFE COMIDAS JUEGOS","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"AREA ZONA CAFE COMIDAS JU","u":"O"}],"u":"2026-09-16"},
  {"id":"41","f":"2026-03-19","n":"40 - Cursos para Jefes de Zona E!","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Anfitriones","m":"548"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Medios de pago","m":"2178"},{"n":"Cumples de Zona","m":"2185"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Centros","o":"=","v":"SUCURSALES","u":""},{"c":"Unidad Organizativa","o":"=","v":"AREA ZONA E - ENTRETENIMI","u":"Y"},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"AREA ZONA E - ENTRETENIMI","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"40","f":"2026-03-19","n":"39 - Cursos para Recepcionistas de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Recepciones del Centro de Distribución","m":"496"},{"n":"Curso de Recepción de Proveedores","m":"654"},{"n":"Curso de Puestos de Operaciones en Sucursal","m":"1959"},{"n":"Curso de Modalidades de Hurto y Controles","m":"2096"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":""},{"c":"Función","o":"=","v":"RECEPCIONISTA","u":"Y"}],"u":"2026-09-16"},
  {"id":"39","f":"2026-03-19","n":"38 - Cursos para Maestranza de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":""},{"c":"Función","o":"=","v":"MAESTRANZA","u":"Y"},{"c":"Sector Genérico","o":"=","v":"ZONA","u":"O"},{"c":"Función","o":"=","v":"MAESTRANZA","u":"Y"}],"u":"2026-09-16"},
  {"id":"38","f":"2026-03-19","n":"37 - Cursos para Prevención de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Recepciones del Centro de Distribución","m":"496"},{"n":"Curso de Recepción de Proveedores","m":"654"},{"n":"Curso de Puestos de Operaciones en Sucursal","m":"1959"},{"n":"Curso de Modalidades de Hurto y Controles","m":"2096"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":""},{"c":"Función","o":"=","v":"MAESTRANZA CCTV","u":"Y"},{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":"O"},{"c":"Función","o":"=","v":"MAESTRANZA PREVENCION","u":"Y"},{"c":"Sector Genérico","o":"=","v":"ZONA","u":"O"},{"c":"Función","o":"=","v":"MAESTRANZA PREVENCION","u":"Y"}],"u":"2026-09-16"},
  {"id":"37","f":"2026-03-13","n":"36 - Cursos para Jefes de Seguridad y Recepción de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Recepciones del Centro de Distribución","m":"496"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Recepción de Proveedores","m":"654"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Curso de Puestos de Operaciones en Sucursal","m":"1959"},{"n":"Curso de Modalidades de Hurto y Controles","m":"2096"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"SEGURIDAD","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"36","f":"2026-03-13","n":"35 - Cursos para Auxiliares de RRHH de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Manual de Administración de Recursos Humanos Capítulo 1","m":"2068"},{"n":"Manual de Administración de Recursos Humanos Capítulo 2","m":"2142"}],"cd":[{"c":"Sector Genérico","o":"=","v":"RRHH","u":""},{"c":"Función","o":"=","v":"AUXILIAR","u":"Y"}],"u":"2026-09-16"},
  {"id":"35","f":"2026-03-13","n":"34 - Cursos para Auxiliares de Administración de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Manual de Administración de Recursos Humanos Capítulo 1","m":"2068"},{"n":"Manual de Administración de Recursos Humanos Capítulo 2","m":"2142"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Introducción al STS","m":"2205"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ADMINISTRACION","u":""},{"c":"Función","o":"=","v":"ADMINISTRATIVO","u":"Y"}],"u":"2026-09-16"},
  {"id":"34","f":"2026-03-13","n":"33 - Cursos para Jefes de Administración de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Estudio de Casos \"Clavos\"","m":"777"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Manual de Administración de Recursos Humanos Capítulo 1","m":"2068"},{"n":"Manual de Administración de Recursos Humanos Capítulo 2","m":"2142"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Introducción al STS","m":"2205"}],"cd":[{"c":"Sector Genérico","o":"=","v":"ADMINISTRACION","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"ADMINISTRACION","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"33","f":"2026-03-13","n":"32 - Cursos para Jefes de NOA de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Hogar","m":"410"},{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso Básico de Ventas","m":"623"},{"n":"Curso de Estudio de Casos \"Clavos\"","m":"777"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Análisis de Archivos de Auditoría Textil/Bazar","m":"1597"},{"n":"Curso de Carpeta Compartida Textil/Bazar","m":"1601"},{"n":"Curso de GDM Pedido de Repuestos Textil/Bazar","m":"1605"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Curso de Prioridad de Reposición de NOA","m":"2130"},{"n":"Relevamiento de clases de NOA","m":"2184"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Uso de Sucursales 3 - NOA","m":"2208"}],"cd":[{"c":"Sector Genérico","o":"=","v":"NO ALIMENTOS","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"NO ALIMENTOS","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"32","f":"2026-03-13","n":"31 - Cursos para Colaboradores de Textil","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Análisis de Archivos de Auditoría Textil/Bazar","m":"1597"},{"n":"Curso de Carpeta Compartida Textil/Bazar","m":"1601"},{"n":"Curso de GDM Pedido de Repuestos Textil/Bazar","m":"1605"},{"n":"Curso de Prioridad de Reposición de NOA","m":"2130"},{"n":"Relevamiento de clases de NOA","m":"2184"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"TEXTIL","u":""},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"TEXTIL","u":"O"},{"c":"Función","o":"=","v":"ESTIBADOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"TEXTIL","u":"O"},{"c":"Función","o":"=","v":"VENDEDOR ELECTRO","u":"Y"}],"u":"2026-09-16"},
  {"id":"31","f":"2026-03-12","n":"30 - Curso para Colaboradores de Coto Hogar","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Hogar","m":"410"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Prioridad de Reposición de NOA","m":"2130"},{"n":"Relevamiento de clases de NOA","m":"2184"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"COTO HOGAR","u":""},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"COTO HOGAR","u":"O"},{"c":"Función","o":"=","v":"ESTIBADOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"COTO HOGAR","u":"O"},{"c":"Función","o":"=","v":"VENDEDOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"FERRETERIA","u":"O"},{"c":"Unidad Organizativa","o":"=","v":"COTO HOGAR-TEXTIL-ELECTRO","u":"O"}],"u":"2026-09-16"},
  {"id":"30","f":"2026-03-12","n":"29 - Curso para Colaboradores de Electro","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Ventas","m":"623"},{"n":"Curso de Estudio de Casos \"Clavos\"","m":"777"},{"n":"Curso de Prioridad de Reposición de NOA","m":"2130"},{"n":"Relevamiento de clases de NOA","m":"2184"},{"n":"Toma de inventario - Electro","m":"2186"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"ELECTRODOMESTICOS","u":""},{"c":"Función","o":"=","v":"VENDEDOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"ELECTRODOMESTICOS","u":"O"},{"c":"Función","o":"=","v":"VENDEDOR ELECTRO","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"ELECTRODOMESTICOS","u":"O"},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"ELECTRODOMESTICOS","u":"O"},{"c":"Función","o":"=","v":"ESTIBADOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"29","f":"2026-03-12","n":"22 - Curso para Jefes de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Coto Digital Picking","m":"1780"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Medios de pago","m":"2178"},{"n":"Auxiliares administrativos de Coto Digital - Parte 1","m":"2179"},{"n":"Auxiliares administrativos de Coto Digital - Parte 2","m":"2180"},{"n":"Cobradores de Coto Digital","m":"2198"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"28","f":"2026-03-12","n":"23 - Curso para Auxiliares de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Coto Digital Picking","m":"1780"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Medios de pago","m":"2178"},{"n":"Auxiliares administrativos de Coto Digital - Parte 1","m":"2179"},{"n":"Auxiliares administrativos de Coto Digital - Parte 2","m":"2180"},{"n":"Cobradores de Coto Digital","m":"2198"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"AUXILIAR","u":"Y"}],"u":"2026-09-16"},
  {"id":"27","f":"2026-03-12","n":"26 - Cursos para Cajeros de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Medios de pago","m":"2178"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"CAJERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"26","f":"2026-03-12","n":"25 - Curso para Choferes de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Choferes de Flota Propia","m":"2169"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"CHOFER COTO DIGITAL","u":"Y"}],"u":"2026-09-16"},
  {"id":"25","f":"2026-03-12","n":"24 - Cursos para Cobradores de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Medios de pago","m":"2178"},{"n":"Cobradores de Coto Digital","m":"2198"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"COBRADOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"24","f":"2026-03-12","n":"28 - Curso para Jauleros de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Coto Digital Picking","m":"1780"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"JAULERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"23","f":"2026-03-12","n":"27 - Cursos para Armadores y Cadetes de Coto Digital","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Coto Digital Picking","m":"1780"},{"n":"Curso de Armadores de Coto Digital","m":"2050"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":""},{"c":"Función","o":"=","v":"ARMADOR","u":"Y"},{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":"O"},{"c":"Función","o":"=","v":"CADETE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"DIGITAL","u":"O"},{"c":"Función","o":"=","v":"CAJERO.","u":"Y"}],"u":"2026-09-16"},
  {"id":"22","f":"2026-03-12","n":"21 - Cursos para técnicos de Mantenimiento de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Instructivo de Uso de la Máquina ULMA","m":"466"},{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso Básico de Electricidad","m":"517"},{"n":"Curso de Seguridad Eléctrica","m":"606"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Puesta a Punto de ULMA Superchick 3.0","m":"1632"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Control de Vehículos Industriales","m":"2183"}],"cd":[{"c":"Sector Genérico","o":"=","v":"MANTENIMIENTO","u":""},{"c":"Función","o":"=","v":"TÉCNICO","u":"Y"}],"u":"2026-09-16"},
  {"id":"21","f":"2026-03-12","n":"20 - Cursos para Jefes de Mantenimiento de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Instructivo de Uso de la Máquina ULMA","m":"466"},{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso Básico de Electricidad","m":"517"},{"n":"Curso de Seguridad Eléctrica","m":"606"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Puesta a Punto de ULMA Superchick 3.0","m":"1632"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Control de Vehículos Industriales","m":"2183"}],"cd":[{"c":"Centros","o":"=","v":"SUCURSALES","u":""},{"c":"Sector Genérico","o":"=","v":"MANTENIMIENTO","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"AREA MANTENIMIENTO","u":"Y"},{"c":"Unidad Organizativa","o":"=","v":"MANTENIMIENTO SUCURSALES","u":"O"}],"u":"2026-09-16"},
  {"id":"20","f":"2026-03-12","n":"19 - Cursos para Colaboradores de Salón","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Flujo del Hueco de Salón","m":"1974"},{"n":"Curso de Prioridad de Reposición de Salón","m":"1990"},{"n":"Curso de \"N\" Días de Salón","m":"1994"},{"n":"Curso de Relevamiento de Clases de Salón","m":"1999"},{"n":"Curso de Traspasos de Sucursal a 126 de Salón","m":"2020"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SALON","u":""},{"c":"Función","o":"=","v":"ESTIBADOR","u":"Y"},{"c":"Sector Genérico","o":"=","v":"SALON","u":"O"},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"19","f":"2026-03-12","n":"18 - Cursos para Jefes de Salón y Depósito","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Estudio de Casos \"Clavos\"","m":"777"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Curso de Flujo del Hueco de Salón","m":"1974"},{"n":"Curso de Prioridad de Reposición de Salón","m":"1990"},{"n":"Curso de \"N\" Días de Salón","m":"1994"},{"n":"Curso de Relevamiento de Clases de Salón","m":"1999"},{"n":"Curso de Traspasos de Sucursal a 126 de Salón","m":"2020"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"SALON","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"SALON","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"17","f":"2026-03-12","n":"17 - Cursos para colaboradores de Elaborados","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Elaboración de Facturas","m":"1615"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS ELABORADOS","u":""},{"c":"Función","o":"!~","v":"JEFE","u":"Y"},{"c":"Función","o":"!~","v":"POSTULANTE A JEFE","u":"Y"},{"c":"Función","o":"!~","v":"COCINERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"16","f":"2026-03-12","n":"16 - Cursos para Cocineros de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS ELABORADOS","u":""},{"c":"Función","o":"=","v":"COCINERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"15","f":"2026-03-12","n":"15 - Cursos para Jefes de Elaborados","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Elaboración de Facturas","m":"1615"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS ELABORADOS","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"FRESCOS ELABORADOS","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"14","f":"2026-03-12","n":"13 - Cursos para colaboradores de Frescos 2","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Corte de Quesos","m":"1613"},{"n":"Curso de Armado de Picadas","m":"1621"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Unidad Organizativa","o":"=","v":"QUESOS Y FIAMBRES","u":""}],"u":"2026-09-16"},
  {"id":"13","f":"2026-03-11","n":"12 - Cursos para Pescadería","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Curso de Exhibición de Productos de Pescadería","m":"2168"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS 2 + ELABORADOS","u":""},{"c":"Unidad Organizativa","o":"=","v":"PESCADERIA","u":"Y"}],"u":"2026-09-16"},
  {"id":"12","f":"2026-03-11","n":"11 - Cursos para Jefes de Frescos 2","e":"Activa","t":"Automática","cs":[{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Corte de Quesos","m":"1613"},{"n":"Curso de Armado de Picadas","m":"1621"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Curso de Exhibición de Productos de Pescadería","m":"2168"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS 2 + ELABORADOS","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"FRESCOS 2 + ELABORADOS","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"11","f":"2026-03-11","n":"10 - Cursos para Verduleros de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Frutas y Verduras","m":"930"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Productos VICTORY","m":"2131"},{"n":"Armados de frutas y verduras","m":"2187"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS 1 - FRUTAS Y VERDURAS","u":""}],"u":"2026-09-16"},
  {"id":"10","f":"2026-03-11","n":"9 - Cursos para Carniceros de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Instructivo de Uso de la Máquina ULMA","m":"466"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Introducción al Sector Carniceria","m":"629"},{"n":"Curso de Desposte de Media Res","m":"736"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Cortes de media res - Cuarto delantero","m":"2105"},{"n":"Productos VICTORY","m":"2131"},{"n":"Cortes de media res - Cuarto trasero","m":"2167"},{"n":"Cortes de media res - Pecho","m":"2181"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Función","o":"=","v":"CORTADOR","u":""},{"c":"Centros","o":"=","v":"SUCURSALES","u":"O"},{"c":"Función","o":"=","v":"DESPOSTADOR","u":"Y"},{"c":"Función","o":"=","v":"EMPAQUETADOR","u":"O"},{"c":"Función","o":"=","v":"SIERRISTA","u":"O"},{"c":"Unidad Organizativa","o":"=","v":"FRESCOS","u":"O"},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"},{"c":"Sector Genérico","o":"=","v":"FRESCOS 1 - CARNICERIA","u":"O"},{"c":"Función","o":"=","v":"REPOSITOR","u":"Y"}],"u":"2026-09-16"},
  {"id":"9","f":"2026-03-11","n":"8 - Cursos para Jefes de Frescos 1","e":"Activa","t":"Automática","cs":[{"n":"Instructivo de Uso de la Máquina ULMA","m":"466"},{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Introducción al Sector Carniceria","m":"629"},{"n":"Curso de Desposte de Media Res","m":"736"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Frutas y Verduras","m":"930"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Cortes de media res - Cuarto delantero","m":"2105"},{"n":"Productos VICTORY","m":"2131"},{"n":"Cortes de media res - Cuarto trasero","m":"2167"},{"n":"Cortes de media res - Pecho","m":"2181"},{"n":"Armados de frutas y verduras","m":"2187"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"FRESCOS 1 - CARNICERIA","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"FRESCOS 1 - CARNICERIA","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"8","f":"2026-03-11","n":"7 - Cursos para Cadetes de Cajas","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Cadetes","m":"881"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"CAJAS","u":""},{"c":"Función","o":"=","v":"CADETE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"CAJAS","u":"O"},{"c":"Función","o":"=","v":"RUTERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"7","f":"2026-03-11","n":"6 - Cursos para Cajeros de Cajas","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Resolución de Conflictos en Línea de Cajas","m":"1173"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Medios de pago","m":"2178"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"CAJAS","u":""},{"c":"Función","o":"=","v":"CAJERO","u":"Y"}],"u":"2026-09-16"},
  {"id":"6","f":"2026-03-11","n":"5 - Cursos para Auxiliares de Cajas","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso Básico de Envíos","m":"645"},{"n":"Curso Operativo de Cajas \" Apertura del Sector\"","m":"761"},{"n":"Curso de Cadetes","m":"881"},{"n":"Curso de Resolución de Conflictos en Línea de Cajas","m":"1173"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Aplicativo TCI","m":"2171"},{"n":"Contrato de la Tarjeta TCI","m":"2172"},{"n":"Prevención de LA/FT/FP","m":"2177"},{"n":"Medios de pago","m":"2178"},{"n":"Introducción al STS","m":"2205"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"CAJAS","u":""},{"c":"Función","o":"=","v":"AUXILIAR","u":"Y"}],"u":"2026-09-16"},
  {"id":"4","f":"2026-03-11","n":"4 - Cursos para Jefes de Cajas","e":"Activa","t":"Automática","cs":[{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Administración de Personal \"Operatorias de Cajas\"","m":"631"},{"n":"Curso Básico de Envíos","m":"645"},{"n":"Curso Operativo de Cajas \" Apertura del Sector\"","m":"761"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Cadetes","m":"881"},{"n":"Curso de Resolución de Conflictos en Línea de Cajas","m":"1173"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Aplicativo TCI","m":"2171"},{"n":"Contrato de la Tarjeta TCI","m":"2172"},{"n":"Prevención de LA/FT/FP","m":"2177"},{"n":"Medios de pago","m":"2178"},{"n":"Introducción al STS","m":"2205"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Sector Genérico","o":"=","v":"CAJAS","u":""},{"c":"Función","o":"=","v":"JEFE","u":"Y"},{"c":"Sector Genérico","o":"=","v":"CAJAS","u":"O"},{"c":"Función","o":"=","v":"POSTULANTE A JEFE","u":"Y"}],"u":"2026-09-16"},
  {"id":"3","f":"2026-03-11","n":"3 - Cursos para Gerentes de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Curso Básico de Coto Hogar","m":"410"},{"n":"Curso de Detección de Incendios","m":"473"},{"n":"Curso de Conociendo al Cliente","m":"488"},{"n":"Curso de Recepciones del Centro de Distribución","m":"496"},{"n":"Curso de Seguridad Eléctrica","m":"606"},{"n":"Curso de Stock Conceptos Básicos","m":"621"},{"n":"Curso de Introducción al Sector Carniceria","m":"629"},{"n":"Curso de Recepción de Proveedores","m":"654"},{"n":"Curso de Estudio de Casos \"Clavos\"","m":"777"},{"n":"Curso de Análisis de Mermas","m":"877"},{"n":"Curso de Frutas y Verduras","m":"930"},{"n":"Curso de Circuito de Service","m":"1089"},{"n":"Curso de Panel de Control","m":"1207"},{"n":"Curso de Reconocimiento de Pesos","m":"1388"},{"n":"Curso de Reconocimiento de Dólares","m":"1392"},{"n":"Curso de Reconocimiento de Euros","m":"1396"},{"n":"Curso de la Aplicación \"Sucursales 3\"","m":"1433"},{"n":"Curso de Toma de Inventario \"¿Qué es un inventario?\"","m":"1609"},{"n":"Curso Básico de Coto Digital","m":"1628"},{"n":"Curso de Toma de Inventario \"Tipos de Inventario\"","m":"1773"},{"n":"Curso de Flujo del Hueco de Salón","m":"1974"},{"n":"Curso de Prioridad de Reposición de Salón","m":"1990"},{"n":"Curso de \"N\" Días de Salón","m":"1994"},{"n":"Curso de Relevamiento de Clases de Salón","m":"1999"},{"n":"Curso de Traspasos de Sucursal a 126 de Salón","m":"2020"},{"n":"Limpieza con ECONOR","m":"2071"},{"n":"Curso de Modalidades de Hurto y Controles","m":"2096"},{"n":"Cortes de media res - Cuarto delantero","m":"2105"},{"n":"Productos VICTORY","m":"2131"},{"n":"Cortes de media res - Cuarto trasero","m":"2167"},{"n":"Curso de Exhibición de Productos de Pescadería","m":"2168"},{"n":"Medios de pago","m":"2178"},{"n":"Cortes de media res - Pecho","m":"2181"},{"n":"Toma de inventario - Electro","m":"2186"},{"n":"Armados de frutas y verduras","m":"2187"},{"n":"Seguridad alimentaria","m":"2207"}],"cd":[{"c":"Centros","o":"=","v":"SUCURSALES","u":""},{"c":"Función","o":"=","v":"GERENTE","u":"Y"},{"c":"Centros","o":"=","v":"SUCURSALES","u":"O"},{"c":"Función","o":"=","v":"GERENTE POSTULANTE","u":"Y"}],"u":"2026-09-16"},
  {"id":"2","f":"2026-03-11","n":"2 - Cursos básicos para todos los usuarios de Central","e":"Activa","t":"Automática","cs":[{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Centros","o":"=","v":"ADMINISTRACION CENTRAL","u":""}],"u":"2026-09-16"},
  {"id":"1","f":"2026-03-11","n":"1 - Cursos básicos para todos los usuarios de Sucursal","e":"Activa","t":"Automática","cs":[{"n":"Uso Seguro del Montacargas","m":"1285"},{"n":"Prevención Cardiovascular - Servicio Médico","m":"2064"},{"n":"Seguridad de la Información","m":"2109"},{"n":"Introductorio de toma de inventario","m":"2173"},{"n":"Inducción en Prevención de Riesgos Laborales","m":"2206"}],"cd":[{"c":"Centros","o":"=","v":"SUCURSALES","u":""},{"c":"Función","o":"!~","v":"DELEGADO","u":"Y"},{"c":"Unidad Organizativa","o":"!~","v":"SERVICIO MEDICO","u":"Y"},{"c":"Centros","o":"=","v":"FABRICAS","u":"O"}],"u":"2026-09-16"},
];

const TECNICO_SEED = [
  {c:"Cajas",t:"Curso Básico de Envíos",p:"2016-05-16",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Cajas",t:"Curso de Cadetes",p:"2017-01-06",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Cajas",t:"Curso de Resolución de Conflictos en Línea de Cajas",p:"2018-05-29",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Cajas",t:"Curso de Reconocimiento de Pesos",p:"2019-03-19",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Cajas",t:"Curso de Reconocimiento de Dólares",p:"2019-03-20",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Cajas",t:"Curso de Reconocimiento de Euros",p:"2019-03-21",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Cajas",t:"Medios de Pago",p:"01/012026",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"OK"},
  {c:"Cajas",t:"Introducción al STS",p:"2026-01-01",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"OK"},
  {c:"Cajas",t:"Curso Básico de Cajas",p:"2014-07-14",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Cajas",t:"Curso de Mantenimiento de Terminales",p:"2012-12-06",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Cajas",t:"Curso Básico de Tarjetas y Documentos",p:"2010-10-19",po:true,mo:true,ev:false,tx:false,d:"X",e:"Reemplazado por Medios de Pago"},
  {c:"Cajas",t:"Curso de Cobro de Transacciones",p:"2015-04-29",po:true,mo:true,ev:false,tx:false,d:"X",e:"Reemplazado por Medios de Pago"},
  {c:"Frescos 1",t:"Instructivo de uso de máquina empaquetadora ULMA",p:"",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Frescos 1",t:"Curso de Introducción al Sector Carniceria",p:"2016-01-08",po:true,mo:true,ev:false,tx:false,d:"HTML",e:"(Se abre en otra ventana el curso)"},
  {c:"Frescos 1",t:"Curso de Desposte de Media Res",p:"2016-09-02",po:true,mo:true,ev:false,tx:false,d:"HTML",e:"(Se abre en otra ventana el curso)"},
  {c:"Frescos 1",t:"Cortes de media res - Cuarto Delantero",p:"2024-03-21",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Falta portada audiovisual"},
  {c:"Frescos 1",t:"Cortes de media res - Cuarto Trasero",p:"2024-11-12",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Falta portada audiovisual"},
  {c:"Frescos 1",t:"Cortes de media res - Pecho",p:"2024-11-12",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Falta portada audiovisual"},
  {c:"Frescos 1",t:"Curso de Frutas y Verduras",p:"2017-03-15",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Frescos 1",t:"Armados de frutas y verduras",p:"2026-01-01",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Chequear si cambiar color + icono x verde de Frutas y Verduras // Falta portada audiovisual"},
  {c:"Frescos 2",t:"Curso de Corte de Quesos",p:"2020-03-02",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Frescos 2",t:"Curso de Armado de Picadas",p:"2020-03-03",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Frescos 2",t:"Curso de Exhibición de Productos de Pescadería",p:"2025-04-03",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:"Faltan las primeras y últimas diapos del último diseño + Portadas audiovisuales"},
  {c:"Elaborados",t:"Curso de Elaboración de Facturas",p:"2020-03-02",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Seguridad e Higiene",t:"Curso de Uso Seguro del Montacargas",p:"2018-09-11",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Seguridad e Higiene",t:"Capacitaciones de Seguridad e Higiene - 2026",p:"",po:true,mo:true,ev:false,tx:false,d:"Videos",e:"OK"},
  {c:"Seguridad e Higiene",t:"Inducción en Prevención de Riesgos Laborales",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"OK"},
  {c:"Seguridad e Higiene",t:"Inducción en Seguridad e Higiene",p:"2018-07-06",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Salón",t:"Curso de Flujo del Hueco de Salón",p:"2022-02-21",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Salón",t:"Curso de Prioridad de Reposición de Salón",p:"2022-04-18",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Salón",t:"Curso de \"N\" Días de Salón",p:"2022-04-20",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Salón",t:"Curso de Relevamiento de Clases de Salón",p:"2022-06-01",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Salón",t:"Curso de Traspasos de Sucursal a 126 de Salón",p:"2022-11-07",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Mantenimiento",t:"Curso de Detección de Incendios",p:"2013-09-25",po:true,mo:true,ev:false,tx:false,d:"HTML",e:"(Se abre en otra ventana el curso)"},
  {c:"Mantenimiento",t:"Curso Básico de Electricidad",p:"2014-03-26",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Mantenimiento",t:"Curso de Seguridad Eléctrica",p:"2015-04-30",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Mantenimiento",t:"Curso de Circuito de Service",p:"2018-03-12",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Mantenimiento",t:"Curso de Puesta a Punto de ULMA Superchick 3.0",p:"2020-07-27",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Mantenimiento",t:"Control de Vehículos Industriales",p:"2025-04-10",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:"Faltan las primeras y últimas diapos del último diseño + Portadas audiovisuales"},
  {c:"Control de Calidad",t:"Inspecciones - Control de Calidad",p:"2012-09-26",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Control de Calidad",t:"Curso de Seguridad Alimentaria",p:"2015-06-08",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Control de Calidad",t:"Curso Manual POES",p:"2017-02-06",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Control de Calidad",t:"Curso de Productos ECONOR",p:"2023-12-05",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"OK"},
  {c:"Control de Calidad",t:"Curso de Productos VICTORY",p:"2024-08-27",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:"Faltan las primeras y últimas diapos del último diseño + Portadas audiovisuales"},
  {c:"Servicio Médico",t:"Curso de Prevención Cardiovascular",p:"2023-10-24",po:true,mo:true,ev:false,tx:false,d:"Claude",e:"(Chequear inicio de curso)"},
  {c:"Coto Digital",t:"Curso Básico de Coto Digital",p:"2020-05-26",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Coto Digital",t:"Curso de Coto Digital Picking",p:"2020-12-29",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Coto Digital",t:"Curso Auxiliares administrativos de Coto Digital - Parte 1",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:"Faltan las primeras y últimas diapos del último diseño"},
  {c:"Coto Digital",t:"Curso Auxiliares administrativos de Coto Digital - Parte 2",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:"Faltan las primeras y últimas diapos del último diseño // No tiene el formato corto"},
  {c:"Coto Digital",t:"Curso de Armadores de Coto Digital",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Coto Digital",t:"Cobradores de Coto Digital",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"OK"},
  {c:"Seguridad de la Información",t:"Curso de Seguridad de la Información",p:"2024-03-27",po:true,mo:true,ev:false,tx:false,d:"Rediseñando",e:"Actualmente en proceso de rediseño"},
  {c:"Flota Propia",t:"Curso de Choferes de Flota Propia",p:"2025-01-21",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:"Faltan las primeras y últimas diapos del último diseño + Portadas audiovisuales"},
  {c:"No Alimentos",t:"Curso Básico de Ventas",p:"2015-10-16",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"No Alimentos",t:"Curso Básico de Coto Hogar",p:"2013-03-07",po:true,mo:true,ev:false,tx:false,d:"HTML",e:"Dado de baja"},
  {c:"No Alimentos",t:"Curso de Prioridad de Reposición de NOA",p:"2024-07-19",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"No Alimentos",t:"Relevamiento de clases de NOA",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Corregir algunas pequeñas cositas"},
  {c:"No Alimentos",t:"Curso de Análisis de Archivos de Auditoría Textil/Bazar",p:"2020-01-13",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"No Alimentos",t:"Curso de Carpeta Compartida Textil/Bazar",p:"2020-01-13",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"No Alimentos",t:"Curso de GDM Pedido de Repuestos Textil/Bazar",p:"2020-01-13",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Administración",t:"Curso de Stock Conceptos Básicos",p:"2015-09-21",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso de Administración de Personal \"Operatorias de Cajas\"",p:"2016-01-25",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso Operativo de Cajas \" Apertura del Sector\"",p:"2016-09-23",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso de Análisis de Mermas",p:"2016-12-30",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso de Balanzas",p:"2019-05-30",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso de Toma de Inventario \"¿Qué es un inventario?\"",p:"2020-02-07",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Curso de Toma de Inventario \"Tipos de Inventario\"",p:"2020-12-03",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Administración",t:"Introductorio de toma de inventario",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:""},
  {c:"Administración",t:"Toma de inventario - Electro",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Está el revés la diapo de Objetivos/Introducción"},
  {c:"Recursos Humanos",t:"Manual de Administración de Recursos Humanos \"Capítulo 1\"",p:"2023-12-01",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Recursos Humanos",t:"Manual de Administración de Recursos Humanos \"Capítulo 2\"",p:"2024-09-11",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Recursos Humanos",t:"Guías - Procesos de Administración RRHH",p:"",po:true,mo:false,ev:false,tx:false,d:"Archivo PDF",e:""},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 2",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 3",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 4",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 5",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 6",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 7",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Recursos Humanos",t:"Manual de Recursos Humanos - Capítulo 8",p:"2018-02-26",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Gestión Comercial",t:"Curso Básico Comercial",p:"2014-12-19",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Gestión Comercial",t:"Curso de Estudio de Casos \"Clavos\"",p:"2016-10-27",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Gestión Comercial",t:"Curso de Panel de Control",p:"2018-07-06",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Gestión Comercial",t:"Curso de la Aplicación \"Sucursales 3\"",p:"2019-05-22",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"TCI",t:"Curso del Contrato de la Tarjeta TCI",p:"2025-02-12",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:""},
  {c:"TCI",t:"Curso de Aplicativo TCI",p:"",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:""},
  {c:"TCI",t:"Prevención de LA/FT/FP",p:"2025-02-12",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Falta confeti + Portada audiovisual"},
  {c:"Atención al cliente",t:"Curso de Conociendo al Cliente",p:"2013-10-02",po:true,mo:true,ev:false,tx:false,d:"HTML",e:"OK"},
  {c:"Seguridad",t:"Curso de Puestos de Operaciones en Sucursal",p:"2021-10-21",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Seguridad",t:"Curso de Modalidades de Hurto y Controles",p:"2024-03-01",po:true,mo:true,ev:false,tx:false,d:"Storyline V1",e:""},
  {c:"Seguridad",t:"Curso de Recepciones del Centro de Distribución",p:"2013-10-21",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Seguridad",t:"Curso de Recepción de Proveedores",p:"2016-08-10",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Zona E!",t:"Curso de Anfitriones",p:"2014-07-11",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Zona E!",t:"Patio de Comidas - Cocineros",p:"2014-04-07",po:true,mo:true,ev:false,tx:false,d:"HTML",e:""},
  {c:"Zona E!",t:"Curso de Camareros de Zona Gourmet",p:"2024-01-03",po:true,mo:true,ev:false,tx:false,d:"Storyline V2",e:""},
  {c:"Zona E!",t:"Cumples de Zona",p:"2024-07-11",po:true,mo:true,ev:false,tx:false,d:"Storyline",e:"Portadas de unidades en video"},
  {c:"Zona E!",t:"Curso de Cumpleaños",p:"2014-10-17",po:true,mo:true,ev:false,tx:false,d:"X",e:"Dado de baja"},
  {c:"Pañol",t:"-",p:"",po:false,mo:false,ev:true,tx:true,d:"X",e:"Todavía no hay curso"},
  {c:"Centro de Distribución",t:"Frescos - Clark",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Frescos - Picking",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Frescos - Cargador",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Frescos - Recepción",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"No Alimentos - Picking",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"No Alimentos - Clark",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"No Alimentos - Recepción",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Secos - Picking",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Secos - Cargador",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Secos - Clark",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
  {c:"Centro de Distribución",t:"Secos - Recepción",p:"2013-03-28",po:false,mo:false,ev:true,tx:true,d:"X",e:"Curso inutilizado"},
];
const TECNICO_DISENO_OPTS = [
  "HTML",
  "Storyline",
  "Storyline V1",
  "Storyline V2",
  "Claude",
  "Videos",
  "Archivo PDF",
  "Rediseñando",
  "X",
];
function seedTecnico() {
  return TECNICO_SEED.map((s) => ({
    id: uid(),
    categoria: s.c,
    curso: s.t,
    publicacion: s.p,
    // El Excel traía una sola fecha: es el alta del curso en Moodle. Las otras
    // dos del circuito de publicación (subida del SCORM y mail al personal)
    // arrancan vacías y se cargan a mano. Ver TEC_FECHAS.
    scorm: "",
    mail: "",
    portada: s.po,
    mosaico: s.mo,
    evaluacion: s.ev,
    textos: s.tx,
    diseno: s.d,
    estado: s.e,
    cardId: null,
    updatedAt: Date.now(),
  }));
}
// EDU_DB queda como semilla de una sola vez (igual que TECNICO_SEED con
// state.tecnico): la primera vez que la fila remota no trae nada, se
// convierte en filas reales con id — después de eso EDU_DB no se vuelve a
// leer, todo pasa por state.eduArchivo.
function seedEduArchivo() {
  return EDU_DB.map((r) => Object.assign({ id: uid(), updatedAt: Date.now() }, r));
}
function mentionize(texto) {
  let txt = esc(texto || "");
  const lista = TEAM.map((miembro) => miembro.nombre).filter(Boolean);
  if (!lista.length) return txt;
  const regex = new RegExp(
    "@(" + lista.map((arg) => arg.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")).join("|") + ")\\b",
    "gi",
  );
  return txt.replace(regex, '<span class="mention">@$1</span>');
}
const pad = (txt) => String(txt).padStart(2, "0"),
  isoOf = (fecha) => fecha.getFullYear() + "-" + pad(fecha.getMonth() + 1) + "-" + pad(fecha.getDate()),
  todayISO = () => isoOf(new Date());
function parseISO(iso) {
  if (!iso) return null;
  const lista = String(iso).split("-").map(Number);
  return new Date(lista[0], lista[1] - 1, lista[2]);
}
function fmtShort(val) {
  const fecha = parseISO(val);
  return fecha ? fecha.getDate() + "/" + (fecha.getMonth() + 1) : "";
}
function addDays(fecha2, n) {
  const fecha = new Date(fecha2);
  return (fecha.setDate(fecha.getDate() + n), fecha);
}
function daysBetween(iso, val) {
  return Math.round((parseISO(val) - parseISO(iso)) / 86400000);
}
const MESES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ],
  DOW = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  member = (responsable) => TEAM.find((miembro) => miembro.id === responsable),
  sectorName = (arg) => (SECTORES[arg] ? SECTORES[arg].nombre : null);
// El documento guardado trae SIEMPRE la lista completa de sectores (ver
// docSnapshot), así que al recibirla hay que REEMPLAZAR, no Object.assign:
// mezclando, un sector borrado desde Ajustes volvía solo en la carga
// siguiente, porque las claves de la semilla que ya no estaban en el remoto
// sobrevivían intactas en el objeto local.
function aplicarSectores(obj) {
  if (!obj || typeof obj !== "object" || !Object.keys(obj).length) return;
  Object.keys(SECTORES).forEach((k) => delete SECTORES[k]);
  Object.assign(SECTORES, obj);
}
function isCurso(tarjeta) {
  return tarjeta.tipo === "curso";
}
// Aplicativos web y Bases del sistema quedaron fuera del Mapa a propósito:
// el Mapa es el catálogo de e-learning que ve el resto de la empresa
// (cursos, Edu Points, contenido audiovisual suelto), no el lugar para
// infraestructura interna. Siguen existiendo como tipo de tarjeta y
// pueden trackearse en el Planner con su propia Ficha técnica — solo que
// ya no tienen un "publicar al Mapa" ni cuentan como inventario.
const INV_KIND = {
  curso: "cursos",
  "edu-point": "edu-points",
  video: "contenido",
  presencial: "contenido",
  poes: "contenido",
  guia: "contenido",
};
function inventoryKind(tarjeta) {
  return INV_KIND[tarjeta.tipo] || null;
}
// activo !== false: un elemento publicado sigue contando como activo salvo
// que alguien lo haya dado de baja a mano (curso:baja). Los que nunca se
// tocaron no tienen el campo, así que el default (undefined !== false) es
// "activo" — dar de baja es un gesto explícito, no algo que se infiera.
function inInventory(tarjeta) {
  return !!tarjeta.publicado && !!inventoryKind(tarjeta) && tarjeta.activo !== false;
}
function isInventory(tarjeta) {
  return inInventory(tarjeta) && !tarjeta.enActualizacion;
}
// Las etapas en las que alguien está trabajando la tarjeta: ni esperando
// turno, ni publicada, ni en pausa.
const ESTADOS_EN_CURSO = ["en-desarrollo", "en-revision"];
function estadoDe(id) {
  return (
    ESTADOS.find((e) => e.id === id) || { id, nombre: id || "", corto: id || "", dot: "#999", soft: "#EEF0F3", ink: "#4A5160" }
  );
}
// Quiénes llevan la tarjeta, en orden de prioridad: el 1 es el responsable
// (el único al que le cuenta) y detrás van 2, 3, 4… Se guarda como siempre:
// el 1 en "responsable" y el resto, en orden, en "asignados".
function equipoDe(tarjeta) {
  return [tarjeta.responsable, ...(tarjeta.asignados || [])].filter((x, i, a) => x && a.indexOf(x) === i);
}
function segundo(tarjeta) {
  return equipoDe(tarjeta)[1] || "";
}
// LA REGLA de todo el Planner (los dos): "en acción" está solo el primero de
// la fila, y solo mientras la tarjeta se está trabajando. En Próximo a
// desarrollar todavía no arrancó; en En test se espera la aprobación del
// sector; en Stand by está en pausa; Publicado ya salió. En esas etapas nadie
// está en acción: todos esperan. Lo pendiente de cada persona (su campana, Mi
// semana, Carga del equipo, la etiqueta ⚡) es SOLO lo que tiene en acción.
const ESTADOS_EN_ACCION = ["en-desarrollo"];
function enAccion(tarjeta) {
  return ESTADOS_EN_ACCION.includes(tarjeta.estado) ? equipoDe(tarjeta)[0] || "" : "";
}
// Por qué en esta etapa nadie está en acción (se dice en la ficha).
const SIN_ACCION_PORQUE = {
  pendiente: "todavía no arrancó",
  "en-revision": "se está esperando la aprobación del sector",
  "stand-by": "está en pausa",
  finalizado: "ya está publicada",
};
// Tarjetas viejas: alguien en la lista de asignados pero sin responsable
// guardado. Se veían "Sin responsable" aunque la ficha mostrara a alguien
// primero. El primero de la lista pasa a ser el responsable, como dice la
// ficha. Devuelve cuántas tarjetas se acomodaron.
// ===== Herramientas =====
// Con qué se hace el trabajo. Antes estaba metido en las etapas («En
// desarrollo con Claude»), y un video o un curso armado en otra herramienta
// no tenía dónde ir. Ahora es un dato de la tarjeta: puede ser más de una.
const HERRAMIENTAS = [
  "HTML del equipo",
  "Claude",
  "Storyline",
  "After Effects / Premiere",
  "Illustrator / Photoshop",
  "Moodle",
  "PDF",
  "Otra",
];
function herramientasDe(tarjeta) {
  return Array.isArray(tarjeta.herramientas) ? tarjeta.herramientas.filter(Boolean) : [];
}
// En la ficha: una fila de chips que se prenden y apagan (puede ser más de una).
function herramientasFldHTML(tarjeta) {
  const tiene = herramientasDe(tarjeta);
  return (
    '<div class="fld herr-fld"><label>Herramientas</label><div class="herr-chips">' +
    [...HERRAMIENTAS, ...tiene.filter((h) => !HERRAMIENTAS.includes(h))]
      .map(
        (h) =>
          '<button type="button" class="herr-chip' +
          (tiene.includes(h) ? " on" : "") +
          '" data-action="herr:toggle" data-h="' +
          esc(h) +
          '" aria-pressed="' +
          tiene.includes(h) +
          '">' +
          esc(h) +
          "</button>",
      )
      .join("") +
    "</div></div>"
  );
}
function herramientasTagsHTML(tarjeta) {
  return herramientasDe(tarjeta)
    .map((h) => '<span class="herr-tag" title="Herramienta">' + esc(h) + "</span>")
    .join("");
}
// Las tarjetas que quedaron en las dos etapas que se fueron pasan a «En
// producción». Las de «Con Claude» se llevan la herramienta Claude; las de
// «Diseño listo – falta exportar», un paso «Exportar» sin tildar (si no lo
// tenían), que era justo lo que esa etapa decía. Corre en cada carga y en cada
// mezcla con lo remoto, por si una pestaña vieja todavía las deja ahí.
// Devuelve cuántas movió.
function migrarEtapasViejas() {
  let n = 0;
  state.cards.forEach((t) => {
    if (t.estado !== "con-claude" && t.estado !== "diseno-listo") return;
    if (t.estado === "con-claude" && !herramientasDe(t).includes("Claude")) t.herramientas = [...herramientasDe(t), "Claude"];
    if (t.estado === "diseno-listo" && !(t.checklist || []).some((i) => /export/i.test(i.text || ""))) {
      t.checklist = t.checklist || [];
      t.checklist.push({ id: uid(), text: "Exportar", done: false });
    }
    ((t.estado = "en-desarrollo"), delete t.orden, n++);
  });
  return n;
}
function normalizarEquipos() {
  let n = 0;
  state.cards.forEach((t) => {
    const lista = equipoDe(t);
    if ((t.responsable || null) !== (lista[0] || null) || (t.asignados || []).includes(t.responsable)) {
      ((t.responsable = lista[0] || null), (t.asignados = lista.slice(1)), n++);
    }
  });
  return n;
}
// En qué lugar está alguien (1, 2, 3…); 0 si no participa.
function posicionEn(tarjeta, id) {
  return equipoDe(tarjeta).indexOf(id) + 1;
}
// La etiqueta de las tarjetas cerradas (Planner y Planner B): "estas son las
// que tengo en acción", sin tener que abrirlas ni filtrar.
// El tipo de la tarjeta como cartelito de color, igual de visible que el
// «⚡ En acción»: de un vistazo se distingue un curso de un video o una guía.
const TIPO_TONO = {
  curso: "#1E7F4F",
  "actualizacion-curso": "#0E8A9A",
  video: "#D71E50",
  presencial: "#E07B00",
  "edu-point": "#8232C8",
  guia: "#B07A00",
  "app-web": "#3F51B5",
  libre: "#5B6B82",
};
function tipoStickerHTML(tarjeta) {
  const t = allTipos()[tarjeta.tipo] || { nombre: tarjeta.tipo || "Sin tipo", icon: "•" };
  return (
    '<span class="tipo-sticker" style="--tipo:' +
    (TIPO_TONO[tarjeta.tipo] || t.color || "#5B6B82") +
    '" title="Tipo: ' +
    esc(t.nombre) +
    '"><span aria-hidden="true">' +
    t.icon +
    "</span>" +
    esc(t.nombre) +
    "</span>"
  );
}
// Hace cuánto está una tarjeta en «En test – esperando aprobación». El sello
// (revisionDesde) se pone al moverla; para las que entraron antes, se busca
// el movimiento en su actividad. null si no hay forma de saberlo.
const RE_PASO_A_TEST = /^pasó a (En test|En revisión|Esperando aprobación)/i;
function desdeEnTest(tarjeta) {
  if (tarjeta.revisionDesde) return tarjeta.revisionDesde;
  const act = (tarjeta.actividad || []).filter((a) => RE_PASO_A_TEST.test(a.texto || ""));
  return act.length ? isoOf(new Date(act[act.length - 1].ts)) : null;
}
function diasEnTest(tarjeta) {
  const d = desdeEnTest(tarjeta);
  return d ? Math.max(0, daysBetween(d, todayISO())) : null;
}
// El cartel de la espera: gris la primera semana, ámbar desde los 7 días,
// rojo desde los 14 — ahí ya conviene ir a buscar la aprobación.
function enTestTagHTML(tarjeta) {
  if (tarjeta.estado !== "en-revision") return "";
  const n = diasEnTest(tarjeta),
    desde = desdeEnTest(tarjeta);
  if (n === null) return '<span class="tag-test sin" title="No se sabe desde cuándo está en test">⏳ en test</span>';
  return (
    '<span class="tag-test' +
    (n >= 14 ? " mal" : n >= 7 ? " ojo" : "") +
    '" title="En test desde el ' +
    fmtShort(desde) +
    '">⏳ ' +
    (n === 0 ? "desde hoy" : "hace " + n + (n === 1 ? " día" : " días")) +
    "</span>"
  );
}
function enAccionTagHTML(tarjeta) {
  return state.userId && enAccion(tarjeta) === state.userId
    ? '<span class="tag-accion" title="Sos quien la tiene en acción">⚡ En acción</span>'
    : "";
}
function ponerEquipo(tarjeta, lista) {
  const nueva = lista.filter((x, i, a) => x && a.indexOf(x) === i);
  if ((nueva[0] || "") !== (tarjeta.responsable || "")) registrarUno(tarjeta, nueva[0] || "");
  ((tarjeta.responsable = nueva[0] || null), (tarjeta.asignados = nueva.slice(1)));
}
// Cada vez que el 1 cambia, queda anotado quién lo tomó, desde cuándo y en qué
// etapa estaba la tarjeta: es lo que la ficha muestra como "quién fue 1".
function registrarUno(tarjeta, id) {
  const lista = (tarjeta.historial1 = tarjeta.historial1 || []);
  if (!lista.length && tarjeta.responsable)
    lista.push({ id: tarjeta.responsable, desde: tarjeta.inicio || "", estado: tarjeta.estado });
  if (id) lista.push({ id, desde: isoOf(new Date()), estado: tarjeta.estado });
  if (lista.length > 20) lista.splice(0, lista.length - 20);
  logAct(tarjeta, id ? "dejó en acción a " + ((member(id) || {}).nombre || id) : "la dejó sin nadie en acción");
}
function isOverdue(tarjeta) {
  const val = tarjeta.fin || tarjeta.inicio;
  // Stand by es una pausa decidida: no se avisa como vencida.
  if (!val || isInventory(tarjeta) || tarjeta.estado === "finalizado" || tarjeta.estado === "stand-by") return false;
  return val < todayISO();
}
function progress(tarjeta) {
  const lista = tarjeta.checklist || [],
    cantidad = lista.filter((arg) => arg.done).length;
  return {
    done: cantidad,
    total: lista.length,
    pct: lista.length ? Math.round((cantidad / lista.length) * 100) : 0,
  };
}
// Elige texto blanco o navy según qué tan clara sea la tela de fondo, para
// que la inicial se lea igual de bien sin importar qué color le haya
// tocado a cada persona.
function contrasteSobre(hex) {
  const val = hex.replace("#", ""),
    [r, g, b] = [0, 2, 4]
      .map((i) => parseInt(val.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)),
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // El que más se lea de los dos: 0.026 es la luminancia del azul oscuro.
  return (lum + 0.05) / 0.076 > 1.05 / (lum + 0.05) ? "#1e2d46" : "#fff";
}
function avatarHTML(id2, flag) {
  const miembro = member(id2);
  // Si el ID no matchea a nadie del equipo actual (por ejemplo alguien que ya
  // no está), no lo escondemos: se veía como si nadie estuviera asignado.
  if (!miembro)
    return (
      '<span class="avatar ' +
      (flag ? "sm" : "") +
      '" style="background:var(--line);color:var(--ink-soft)" title="Responsable no encontrado en el equipo actual (' +
      esc(id2) +
      ')">?</span>'
    );
  if (miembro.emoji)
    return (
      '<span class="avatar avatar-emoji ' +
      (flag ? "sm" : "") +
      '" style="--av:' +
      miembro.color +
      '" title="' +
      esc(miembro.nombre) +
      '">' +
      esc(miembro.emoji) +
      "</span>"
    );
  const txt = miembro.nombre.slice(0, 1).toUpperCase();
  return (
    '<span class="avatar ' +
    (flag ? "sm" : "") +
    '" style="background:' +
    miembro.color +
    ";color:" +
    contrasteSobre(miembro.color) +
    '" title="' +
    esc(miembro.nombre) +
    '">' +
    txt +
    "</span>"
  );
}
function stackHTML(tarjeta) {
  const lista = equipoDe(tarjeta).slice(0, 4);
  if (!lista.length)
    return '<span class="stack-empty" title="Nadie la lleva todavía">Sin asignar</span>';
  const quien = state.filters.persona || (state.mis && state.userId) || "",
    espera = quien && tarjeta.estado !== "finalizado" && participa(tarjeta, quien) && enAccion(tarjeta) !== quien;
  return (
    '<div class="stack">' +
    lista.map((arg) => avatarHTML(arg, true)).join("") +
    (espera ? '<span class="pb-es2" title="Esperando para hacer: no le suma a sus pendientes">esperando</span>' : "") +
    "</div>"
  );
}
function sectoresBadges(lista) {
  if (!lista || !lista.length) return '<span class="badge badge-tbd" data-action="noop">Sin sector</span>';
  return lista
    .map((arg) =>
      SECTORES[arg]
        ? '<span class="badge badge-cat" data-cat="' + arg + '">' + esc(SECTORES[arg].nombre) + "</span>"
        : '<span class="badge badge-tbd">' + esc(arg) + "</span>",
    )
    .join("");
}
function primaryCat(tarjeta) {
  return tarjeta.sectores && tarjeta.sectores[0] && SECTORES[tarjeta.sectores[0]]
    ? tarjeta.sectores[0]
    : "tbd";
}
// ── Sesión ─────────────────────────────────────────────────────────────────
// El ingreso dejó de ser un cartelito con el nombre para pasar a ser una
// cuenta de verdad contra Supabase. Lo importante no es esta pantalla: es que
// las políticas de la base solo le contestan a quien manda una sesión válida.
// Antes, con la política abierta, cualquiera con el link podía leer y borrar
// todo el inventario de capacitación.
const SESION_KEY = "cf.sesion.v1";
// Cuánto vale un ingreso, contado desde que la persona tipeó su contraseña.
// El permiso se renueva solo mientras trabaja —para que recargar la página no
// sea un trámite—, pero no más allá de este tope: a la mañana siguiente la
// contraseña se vuelve a pedir aunque la pestaña haya quedado abierta toda la
// noche. Sin el tope, un permiso que se renueva solo no vence nunca.
const TOPE_SESION_MS = 12 * 60 * 60 * 1000;
let sesion = null;
function leerSesionGuardada() {
  try {
    const raw = localStorage.getItem(SESION_KEY);
    const val = raw ? JSON.parse(raw) : null;
    // Los permisos guardados antes de que existiera el tope no traen "nacida".
    // Se les empieza a contar desde ahora en vez de darlos por vencidos: nadie
    // se queda afuera de golpe por una actualización.
    if (val && !val.nacida) val.nacida = Date.now();
    return val;
  } catch (e) {
    return null;
  }
}
function guardarSesion(valor) {
  sesion = valor;
  try {
    if (valor) localStorage.setItem(SESION_KEY, JSON.stringify(valor));
    else localStorage.removeItem(SESION_KEY);
  } catch (e) {}
}
function sesionDesde(datos, nacida) {
  return {
    access: datos.access_token,
    refresh: datos.refresh_token,
    // Cuándo se tipeó la contraseña. Sobrevive a las renovaciones —por eso se
    // pasa de la sesión vieja a la nueva—: si se reiniciara en cada renovación,
    // el tope de 12 h nunca se alcanzaría.
    nacida: nacida || Date.now(),
    // Un minuto de margen: si el token vence justo mientras viaja un pedido,
    // la respuesta es un 401 confuso en vez de una renovación limpia.
    expira: Date.now() + ((datos.expires_in || 3600) * 1000 - 60000),
    email: String((datos.user || {}).email || "").trim().toLowerCase(),
  };
}
async function ingresar(email, clave) {
  const resp = await fetch(BACKEND.supabaseUrl + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: BACKEND.supabaseKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: clave }),
    }),
    datos = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const err = new Error(datos.error_description || datos.msg || datos.error || "Supabase " + resp.status);
    ((err.status = resp.status), (err.codigo = datos.error_code || datos.error || ""));
    throw err;
  }
  guardarSesion(sesionDesde(datos));
  return sesion;
}
async function renovarSesion() {
  if (!sesion || !sesion.refresh) return false;
  try {
    const resp = await fetch(BACKEND.supabaseUrl + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: BACKEND.supabaseKey, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: sesion.refresh }),
    });
    if (!resp.ok) return false;
    return (guardarSesion(sesionDesde(await resp.json(), sesion.nacida)), true);
  } catch (e) {
    return false;
  }
}
async function sesionValida() {
  // Sin backend (modo demo o pruebas locales) no hay a quién pedirle sesión.
  if (!useSupabase()) return true;
  if (!sesion) sesion = leerSesionGuardada();
  if (!sesion) return false;
  // El tope se mira antes que el vencimiento del token: pasadas las 12 h no
  // alcanza con renovar, hay que volver a entrar con la contraseña.
  if (Date.now() - sesion.nacida > TOPE_SESION_MS) {
    guardarSesion(null);
    return false;
  }
  if (Date.now() < sesion.expira) return true;
  return await renovarSesion();
}
let avisoVencidaMostrado = false;
function sesionVencida() {
  if (avisoVencidaMostrado) return;
  avisoVencidaMostrado = true;
  guardarSesion(null);
  const g = document.getElementById("gate");
  if (g) g.classList.remove("hidden");
  gateAviso(
    "Tu sesión venció. Volvé a entrar — lo que tenías sin guardar quedó en la copia local de esta computadora.",
  );
}
// Borrar el permiso de esta computadora no lo anulaba: si alguien lo hubiera
// copiado antes, seguía sirviendo. Al salir se le pide a Supabase que lo dé de
// baja. Si no hay red se sale igual: nadie tiene que quedar adentro por eso.
function anularPermiso() {
  const s = sesion || leerSesionGuardada();
  if (!useSupabase() || !s || !s.access) return;
  try {
    fetch(BACKEND.supabaseUrl + "/auth/v1/logout?scope=local", {
      method: "POST",
      keepalive: true,
      headers: { apikey: BACKEND.supabaseKey, Authorization: "Bearer " + s.access },
    }).catch(() => {});
  } catch (e) {}
}
function cerrarSesion() {
  (anularPermiso(), guardarSesion(null), location.reload());
}

const BACKEND = {
    // Proyecto nuevo (septiembre 2026): el anterior quedó restringido por
    // agotar la cuota de salida del plan gratuito. La causa real está
    // corregida — ver FOTOS_FILA y el chequeo de versión del polling.
    // Acá va SOLO la clave publishable: está pensada para viajar en el
    // navegador y termina embebida en el index.html que se despliega. La
    // clave secreta (sb_secret_…) nunca va en este archivo — saltea las
    // políticas RLS y daría acceso total a cualquiera que abra la página.
    supabaseUrl: "https://lhxngngmrsanlyqbsvcw.supabase.co",
    supabaseKey: "sb_publishable_SRJIUtzxxqVP-nig6tg8sA_wHQiSlNn",
    tabla: "planner",
    fila: "coto",
    // Cada cambio obliga a las demás pantallas a bajar el tablero entero: es
    // el costo de guardar todo en un solo documento. Preguntando cada 12 s en
    // vez de cada 5, una ráfaga de ediciones (alguien completando una ficha)
    // se junta en una sola bajada en lugar de tres. Lo que se paga es que un
    // cambio ajeno tarda hasta 12 s en aparecer en pantalla, que para un
    // tablero de planificación no se nota.
    pollMs: 12000,
  },


  useSupabase = () => !!(BACKEND.supabaseUrl && BACKEND.supabaseKey),
  KEY = "coto.superplanner.v1",
  Store = (function () {
    const memoria = {};

    let modo = "storage";
    function storageAPI() {
      return typeof window !== "undefined" ? window.storage : null;
    }
    async function leerDeStorage(arg) {
      const val = storageAPI();
      if (!val) throw 0;
      if (typeof val.get === "function")
        return await val.get(arg, {
          shared: true,
        });
      if (typeof val.getItem === "function")
        return await val.getItem(arg, {
          shared: true,
        });
      throw 0;
    }
    async function escribirEnStorage(arg, json) {
      const val = storageAPI();
      if (!val) throw 0;
      if (typeof val.set === "function")
        return await val.set(arg, json, {
          shared: true,
        });
      if (typeof val.setItem === "function")
        return await val.setItem(arg, json, {
          shared: true,
        });
      throw 0;
    }
    function cabeceras(obj) {
      // Supabase espera la clave en apikey y además en Authorization. Con las
      // claves viejas (JWT, empiezan con eyJ) alcanzaba con apikey; con las
      // nuevas (sb_publishable_...) hay que mandar las dos o PostgREST no
      // resuelve el rol y contesta 401.
      // La clave publishable sigue yendo en apikey (identifica al proyecto),
      // pero el Authorization pasa a llevar el token de quien entró: es lo que
      // mira la política de la base para decidir si contesta.
      return Object.assign(
        {
          apikey: BACKEND.supabaseKey,
          Authorization: "Bearer " + ((sesion && sesion.access) || BACKEND.supabaseKey),
        },
        obj || {},
      );
    }
    // Un 401 en el medio de la jornada casi siempre es el token que venció.
    // Se renueva y se reintenta una vez; si tampoco así, la sesión murió y hay
    // que volver a entrar — con un cartel que lo diga, no rompiéndose en
    // silencio. En el guardado urgente no se reintenta: la pestaña se está
    // cerrando y no hay tiempo para un ida y vuelta más.
    async function pedirConSesion(hacer, urgente) {
      const resp = await hacer();
      if (resp.status !== 401 || urgente || !sesion) return resp;
      if (!(await renovarSesion())) return (sesionVencida(), resp);
      return await hacer();
    }
    async function leerDeSupabase(fila) {
      const txt =
          BACKEND.supabaseUrl +
          "/rest/v1/" +
          BACKEND.tabla +
          "?id=eq." +
          encodeURIComponent(fila) +
          "&select=data",
        resp = await pedirConSesion(() => fetch(txt, { headers: cabeceras(), cache: "no-store" }));
      if (!resp.ok) throw new Error("Supabase " + resp.status);
      const datos = await resp.json();
      return datos && datos[0] ? datos[0].data : null;
    }
    async function escribirEnSupabase(fila, obj, urgente) {
      const txt = BACKEND.supabaseUrl + "/rest/v1/" + BACKEND.tabla,
        armar = () =>
          fetch(txt, {
          method: "POST",
          // keepalive: el pedido sobrevive aunque la pestaña se cierre o
          // navegue a otro lado justo después de mandarlo. Sin esto, cerrar
          // la pestaña a los pocos milisegundos de editar cancela el POST a
          // mitad de camino y la edición se pierde sin ningún aviso.
          keepalive: !!urgente,
          headers: cabeceras({
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal",
          }),
          body: JSON.stringify({
            id: fila,
            data: obj,
          }),
        }),
        resp = await pedirConSesion(armar, urgente);
      if (!resp.ok) throw new Error("Supabase " + resp.status);
    }
    // "fila" es opcional en las tres funciones: por defecto apunta a la fila
    // principal (BACKEND.fila). Seguimiento técnico usa una fila propia
    // (TEC_FILA) para no engordar el documento del tablero — ese sí tiene que
    // entrar siempre bajo el tope de 64 KB del POST urgente al cerrar la
    // pestaña.
    return {
      mode: () => modo,
      async load(fila) {
        fila = fila || BACKEND.fila;
        const key = fila === BACKEND.fila ? KEY : KEY + "." + fila;
        if (useSupabase()) {
          let val2;
          try {
            val2 = await leerDeSupabase(fila);
          } catch (e) {
            throw ((modo = "error"), e);
          }
          return ((modo = "supabase"), val2);
        }
        try {
          const val = await leerDeStorage(key);
          return ((modo = "storage"), val ? JSON.parse(val) : null);
        } catch (err) {
          return ((modo = "memoria"), memoria[key] ? JSON.parse(memoria[key]) : null);
        }
      },
      async save(obj, urgente, fila) {
        fila = fila || BACKEND.fila;
        const key = fila === BACKEND.fila ? KEY : KEY + "." + fila;
        // Sello de versión: lo lee el polling con Store.rev() para saber, en
        // unos pocos bytes, si hay algo nuevo que bajar. Se devuelve al final
        // para que quien guardó pueda anotarlo como "ya lo tengo".
        const rev = String(Date.now()) + "." + uid();
        obj = Object.assign({}, obj, { rev });
        const json = JSON.stringify(obj);
        if (useSupabase()) {
          // Guardado urgente (la pestaña se está por cerrar): un solo intento
          // con keepalive, sin esperar reintentos que ya no van a llegar a
          // tiempo. El resto de los casos sí reintenta, porque la mayoría de
          // las fallas son un pico de red que se resuelve solo.
          if (urgente) {
            try {
              await escribirEnSupabase(fila, obj, true);
              modo = "supabase";
            } catch (err) {
              ((modo = "error"), (memoria[key] = json));
              throw err;
            }
            return rev;
          }
          let ultimoError = null;
          for (let intento = 0; intento < 3; intento++) {
            try {
              return ((await escribirEnSupabase(fila, obj)), (modo = "supabase"), rev);
            } catch (err) {
              ultimoError = err;
              if (intento < 2) await new Promise((r) => setTimeout(r, 400 * (intento + 1)));
            }
          }
          ((modo = "error"), (memoria[key] = json));
          throw ultimoError;
        }
        try {
          (await escribirEnStorage(key, json), (modo = "storage"));
        } catch (err2) {
          ((modo = "memoria"), (memoria[key] = json));
        }
      },
      async remote(fila) {
        fila = fila || BACKEND.fila;
        return useSupabase() ? await leerDeSupabase(fila) : null;
      },
      // Devuelve SOLO el sello de versión de una fila (unas pocas decenas de
      // bytes) en vez del documento entero. Es lo que hace el polling: si el
      // sello no cambió, no hay nada nuevo y no hace falta bajar nada más.
      // Si el backend no entiende la consulta se devuelve null y quien llama
      // vuelve al comportamiento viejo (bajar todo), que es correcto aunque
      // caro.
      async rev(fila) {
        if (!useSupabase()) return null;
        try {
          const url =
              BACKEND.supabaseUrl +
              "/rest/v1/" +
              BACKEND.tabla +
              "?id=eq." +
              encodeURIComponent(fila || BACKEND.fila) +
              "&select=data->>rev",
            resp = await pedirConSesion(() => fetch(url, { headers: cabeceras(), cache: "no-store" }));
          if (!resp.ok) return null;
          const datos = await resp.json();
          return datos && datos[0] ? datos[0].rev || null : null;
        } catch (e) {
          return null;
        }
      },
    };
  })(),
  TEC_FILA = BACKEND.fila + "-tecnico",
  // Los Archivos Edu Point también viven en su propia fila, mismo motivo que
  // Técnico: no engordar el documento del tablero con 187 filas que casi
  // nunca cambian.
  EDU_FILA = BACKEND.fila + "-eduarchivo",
  // Y las fotos de portada del catálogo, que son lo más pesado de todo: 83
  // imágenes en base64 sumaban 1,35 MB DENTRO del documento del tablero, y ese
  // documento se baja entero cada vez que alguien toca algo. Las fotos no
  // cambian nunca, así que viven aparte y se bajan una sola vez por sesión.
  FOTOS_FILA = BACKEND.fila + "-fotos";
const TOMBSTONE_TTL = 30 * 24 * 60 * 60 * 1000;
function cardFingerprint(card) {
  const { updatedAt, ...rest } = card;
  return JSON.stringify(rest);
}
let savedFingerprints = new Map();
function stampEditedCards() {
  const now = Date.now();
  for (const card of state.cards) {
    const fp = cardFingerprint(card);
    if (savedFingerprints.get(card.id) !== fp) {
      ((card.updatedAt = now), savedFingerprints.set(card.id, fp));
    }
  }
}
function rememberFingerprints(cards) {
  ((savedFingerprints = new Map(cards.map((c) => [c.id, cardFingerprint(c)]))), (baseCards = versionBase(cards)));
}
// La última versión de cada tarjeta (o fila) que se sabe que está en la base.
// Comparar contra ella es lo que permite saber QUÉ campo cambió cada persona, y
// no solo quién guardó último.
function versionBase(lista) {
  return new Map(lista.map((c) => [c.id, { fp: cardFingerprint(c), ts: c.updatedAt || 0 }]));
}
let baseCards = new Map(),
  baseTec = new Map(),
  baseEdu = new Map();
function dropCards(ids) {
  const gone = new Set(ids),
    now = Date.now();
  ((state.cards = state.cards.filter((c) => !gone.has(c.id))),
    gone.forEach((id) => {
      ((state.deleted[id] = now), savedFingerprints.delete(id));
    }));
}
// Mismo esquema de fingerprint/tombstone que las tarjetas del Planner, pero
// para las filas de Seguimiento técnico — son arrays con la misma forma
// (id + updatedAt), así que mergeCards() sirve tal cual para las dos cosas.
let savedFingerprintsTec = new Map();
function stampEditedTecnico() {
  const now = Date.now();
  for (const fila of state.tecnico) {
    const fp = cardFingerprint(fila);
    if (savedFingerprintsTec.get(fila.id) !== fp) {
      ((fila.updatedAt = now), savedFingerprintsTec.set(fila.id, fp));
    }
  }
}
function rememberFingerprintsTec(filas) {
  ((savedFingerprintsTec = new Map(filas.map((f) => [f.id, cardFingerprint(f)]))), (baseTec = versionBase(filas)));
}
function dropTecnico(id) {
  const now = Date.now();
  ((state.tecnico = state.tecnico.filter((f) => f.id !== id)),
    (state.deletedTecnico[id] = now),
    savedFingerprintsTec.delete(id));
}
// Mismo esquema otra vez, esta vez para Archivos Edu Point: dejaron de ser
// la lista fija EDU_DB para pasar a ser filas editables y sincronizadas.
let savedFingerprintsEdu = new Map();
function stampEditedEduArchivo() {
  const now = Date.now();
  for (const recurso of state.eduArchivo) {
    const fp = cardFingerprint(recurso);
    if (savedFingerprintsEdu.get(recurso.id) !== fp) {
      ((recurso.updatedAt = now), savedFingerprintsEdu.set(recurso.id, fp));
    }
  }
}
function rememberFingerprintsEdu(lista) {
  ((savedFingerprintsEdu = new Map(lista.map((r) => [r.id, cardFingerprint(r)]))), (baseEdu = versionBase(lista)));
}
function dropEduArchivo(id) {
  const now = Date.now();
  ((state.eduArchivo = state.eduArchivo.filter((r) => r.id !== id)),
    (state.deletedEduArchivo[id] = now),
    savedFingerprintsEdu.delete(id));
}
function pruneTombstones(deleted) {
  const cutoff = Date.now() - TOMBSTONE_TTL,
    out = {};
  for (const id in deleted) if (deleted[id] > cutoff) out[id] = deleted[id];
  return out;
}
// Campos que solo tienen sentido juntos: si las dos personas tocaron el grupo,
// se toma entero de una. Mezclarlos dejaría, por ejemplo, una tarjeta "En test"
// con la fecha de publicada de la otra.
const CAMPOS_JUNTOS = [
  ["estado", "publicadaEl", "revisionDesde", "publicado", "publicadoEl", "enActualizacion", "quedaEnTablero"],
  ["responsable", "asignados"],
  ["activo", "bajaEl"],
];
const esObjeto = (v) => !!v && typeof v === "object" && !Array.isArray(v);
// Un valor que cambió de los dos lados. Las listas (mensajes, checklist,
// enlaces, sectores) conservan lo que agregó cada uno; los objetos se mezclan
// por dentro; en lo demás gana la edición más nueva.
function mezclarValor(base, local, remoto, ganaLocal) {
  const j = JSON.stringify;
  if (j(local) === j(remoto) || j(remoto) === j(base)) return local;
  if (j(local) === j(base)) return remoto;
  if (Array.isArray(local) && Array.isArray(remoto)) return mezclarLista(Array.isArray(base) ? base : [], local, remoto, ganaLocal);
  if (esObjeto(local) && esObjeto(remoto)) return mezclarCampos(esObjeto(base) ? base : {}, local, remoto, ganaLocal);
  return ganaLocal ? local : remoto;
}
function mezclarLista(base, local, remoto, ganaLocal) {
  const clave = (x) => (esObjeto(x) && x.id ? "id:" + x.id : JSON.stringify(x)),
    mapa = (l) => new Map(l.map((x) => [clave(x), x])),
    b = mapa(base),
    l = mapa(local),
    r = mapa(remoto),
    out = [];
  new Set([...(ganaLocal ? l : r).keys(), ...(ganaLocal ? r : l).keys()]).forEach((k) => {
    if (l.has(k) && r.has(k)) return out.push(mezclarValor(b.get(k), l.get(k), r.get(k), ganaLocal));
    const queda = l.has(k) ? l.get(k) : r.get(k);
    // Está de un solo lado: o lo agregó esa persona, o la otra lo borró. Se va
    // solo si ya existía y quien lo conserva no lo tocó.
    if (!b.has(k) || JSON.stringify(b.get(k)) !== JSON.stringify(queda)) out.push(queda);
  });
  return out.length && out.every((x) => esObjeto(x) && x.ts) ? out.sort((x, y) => x.ts - y.ts) : out;
}
function mezclarCampos(base, local, remoto, ganaLocal) {
  const out = {},
    j = JSON.stringify,
    poner = (k, v) => v !== undefined && (out[k] = v);
  new Set([...Object.keys(local), ...Object.keys(remoto)]).forEach((k) => {
    const grupo = CAMPOS_JUNTOS.find((g) => g.includes(k));
    if (!grupo) return poner(k, mezclarValor(base[k], local[k], remoto[k], ganaLocal));
    const cambio = (x) => grupo.some((c) => j(x[c]) !== j(base[c])),
      deLocal = cambio(local) && (ganaLocal || !cambio(remoto));
    poner(k, (deLocal ? local : remoto)[k]);
  });
  return out;
}
// Las dos versiones de una misma tarjeta. Sin una edición propia pendiente
// alcanza con la más nueva; con ediciones de los dos lados se combinan, así el
// título que cambió una persona no se lleva puesta la nota que escribió otra.
function combinarEdiciones(local, remoto, base) {
  const tl = local.updatedAt || 0,
    tr = remoto.updatedAt || 0,
    fl = cardFingerprint(local);
  if (!base || fl === base.fp || fl === cardFingerprint(remoto)) return tl >= tr ? local : remoto;
  // Lo de la base no es más nuevo que lo que ya conocíamos: vale lo propio.
  if (tr > base.ts) {
    const { updatedAt: _l, ...l } = local,
      { updatedAt: _r, ...r } = remoto,
      junta = mezclarCampos(JSON.parse(base.fp), l, r, tl >= tr);
    // Sobre el mismo objeto: la ficha abierta sigue apuntando a él.
    Object.keys(l).forEach((k) => k in junta || delete local[k]);
    Object.assign(local, junta);
  }
  if (tl <= tr) local.updatedAt = tr + 1;
  return local;
}
function mergeCards(localCards, remoteCards, localDeleted, remoteDeleted, base) {
  const byId = new Map(remoteCards.map((c) => [c.id, c]));
  for (const local of localCards) {
    const remote = byId.get(local.id);
    byId.set(local.id, remote ? combinarEdiciones(local, remote, base && base.get(local.id)) : local);
  }
  const deleted = Object.assign({}, remoteDeleted);
  for (const id in localDeleted) deleted[id] = Math.max(deleted[id] || 0, localDeleted[id]);
  for (const id in deleted) {
    const card = byId.get(id);
    if (card && (card.updatedAt || 0) <= deleted[id]) byId.delete(id);
  }
  return {
    cards: [...byId.values()],
    deleted: pruneTombstones(deleted),
  };
}
// La foto de portada de una tarjeta: primero el mapa aparte, y si no está
// (tarjeta recién ingestada, todavía sin mover) lo que quedó en la ficha.
function cardImagen(tarjeta) {
  return state.fotos[tarjeta.id] || ((tarjeta.catalogo || {}).imagen || "");
}
// Toda foto en base64 que aparezca dentro de una tarjeta se muda al mapa de
// fotos. Corre antes de cada guardado, así el documento del tablero nunca
// vuelve a engordar aunque se ingeste un catálogo nuevo.
function sacarFotosDeLasTarjetas() {
  let movidas = 0;
  state.cards.forEach((tarjeta) => {
    const img = (tarjeta.catalogo || {}).imagen || "";
    if (img.slice(0, 5) !== "data:") return;
    if (!state.fotos[tarjeta.id]) ((state.fotos[tarjeta.id] = img), movidas++);
  });
  return movidas;
}
// El documento que se sincroniza va SIN las fotos: se reemplazan por vacío en
// una copia, sin tocar el estado en memoria (la pantalla las sigue mostrando).
function cardsSinFotos() {
  return state.cards.map((tarjeta) => {
    const img = (tarjeta.catalogo || {}).imagen || "";
    if (img.slice(0, 5) !== "data:") return tarjeta;
    return Object.assign({}, tarjeta, {
      catalogo: Object.assign({}, tarjeta.catalogo, { imagen: "" }),
    });
  });
}
// Las portadas de tarjetas que ya no existen (borradas, o reemplazadas de una
// por un backup importado) son puro peso muerto: nadie las puede ver y viajan
// en cada guardado. Al mudar los datos a un proyecto nuevo esto era la
// diferencia entre 1,4 y 2,7 MB, porque quedaban también las de la semilla.
function podarFotos() {
  const vivas = new Set(state.cards.map((tarjeta) => tarjeta.id));
  let podadas = 0;
  Object.keys(state.fotos).forEach((id) => {
    if (!vivas.has(id)) ((delete state.fotos[id]), podadas++);
  });
  return podadas;
}
function docSnapshotFotos() {
  return { fotos: state.fotos };
}
function docSnapshot() {
  return {
    cards: cardsSinFotos(),
    templates: state.customTpl,
    sectores: SECTORES,
    team: TEAM,
    perfiles: state.perfiles,
    appPassHash: state.appPassHash,
    agenda: state.agenda,
    cotofrase: state.cotofrase,
    deleted: state.deleted,
    ultimoExport: state.ultimoExport,
    catalogoVisto: state.catalogoVisto,
  };
}
// Seguimiento técnico vive en su propia fila del backend (ver TEC_FILA):
// mezclarlo acá adentro haría que hasta el guardado urgente de una tarjeta
// del Planner (con tope de 64 KB) tuviera que arrastrar las 108 filas del
// Excel semilla.
function docSnapshotTecnico() {
  return {
    tecnico: state.tecnico,
    deletedTecnico: state.deletedTecnico,
    moodle: state.moodle || null,
  };
}
function docSnapshotEduArchivo() {
  return {
    eduArchivo: state.eduArchivo,
    deletedEduArchivo: state.deletedEduArchivo,
  };
}
const BACKUP_KEY = "coto.superplanner.backups",
  BACKUP_MAX = 8,
  BACKUP_MIN_GAP = 15 * 60 * 1000;
function readBackups() {
  try {
    const raw = localStorage.getItem(BACKUP_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}
function writeBackups(list) {
  for (let intento = list.length; intento > 0; intento--) {
    try {
      return (localStorage.setItem(BACKUP_KEY, JSON.stringify(list.slice(0, intento))), true);
    } catch (e) {}
  }
  try {
    localStorage.removeItem(BACKUP_KEY);
  } catch (e) {}
  return false;
}
// forzar salta el intervalo mínimo: se usa cuando el backend rechazó la
// escritura, que es justo cuando la copia local es la única que queda.
function saveBackup(doc, forzar) {
  const list = readBackups(),
    now = Date.now();
  // Sin conexión la copia local NO es una copia de resguardo: es el único
  // lugar donde queda el trabajo. Ahí se graba siempre (el espaciado de 15
  // minutos haría perder lo último que se hizo) y se pisa la entrada anterior
  // del mismo modo local, para no desalojar el historial previo al corte.
  if (modoLocal) {
    const entrada = nuevaEntradaBackup(doc, now);
    ((entrada.local = true),
      list.length && list[0].local ? (list[0] = entrada) : list.unshift(entrada),
      writeBackups(list.slice(0, BACKUP_MAX)));
    return;
  }
  if (!forzar && list.length && now - list[0].ts < BACKUP_MIN_GAP) return;
  (list.unshift(nuevaEntradaBackup(doc, now)), writeBackups(list.slice(0, BACKUP_MAX)));
}
function nuevaEntradaBackup(doc, now) {
  return {
    ts: now,
    autor: state.user || "",
    tarjetas: doc.cards.length,
    doc: JSON.stringify(doc),
    // Técnico y Archivos Edu Point viven en filas aparte del backend, así que
    // no venían en la copia local: si el backend se caía, se recuperaba el
    // tablero pero no la grilla ni los archivos. Van acá (son ~70 KB juntos).
    // Las fotos de portada no: son 1,3 MB estáticos y no entran en el
    // localStorage sin desalojar las copias anteriores.
    tecnico: JSON.stringify(docSnapshotTecnico()),
    edu: JSON.stringify(docSnapshotEduArchivo()),
  };
}
async function mergeRemoteIntoState() {
  stampEditedCards();
  // Antes de bajar el tablero entero se pregunta el sello, que son 36 bytes:
  // si nadie escribió desde la última vez que lo leímos, no hay nada que
  // mezclar. Importa porque guardar pasa muchas veces seguidas —cada campo que
  // alguien completa dispara uno— y cada guardado bajaba el documento completo
  // aunque el resto del equipo no hubiera tocado nada.
  const sello = await Store.rev();
  if (sello && sello === revConocida) return [];
  const remote = await Store.remote();
  if (!remote || !Array.isArray(remote.cards)) return [];
  if (remote.rev) revConocida = remote.rev;
  const before = new Map(state.cards.map((c) => [c.id, cardFingerprint(c)])),
    base = versionBase(remote.cards),
    merged = mergeCards(state.cards, remote.cards, state.deleted, remote.deleted || {}, baseCards);
  ((state.cards = merged.cards), (state.deleted = merged.deleted));
  // Lo que llegó de otra persona no es una edición propia: sin anotarlo, el
  // guardado siguiente lo sellaba con la hora de acá y le ganaba a lo que esa
  // persona hubiera cambiado después.
  (rememberFingerprints(state.cards), (baseCards = base));
  if (Array.isArray(remote.catalogoVisto))
    state.catalogoVisto = [...new Set([...(state.catalogoVisto || []), ...remote.catalogoVisto])];
  if (remote.templates) state.customTpl = Object.assign({}, remote.templates, state.customTpl);
  if (!localManda) {
    aplicarSectores(remote.sectores);
    Array.isArray(remote.team) &&
      remote.team.length &&
      ((TEAM.length = 0), remote.team.forEach((m) => TEAM.push(m)), ensureTeam());
  }
  aplicarPerfilesDe(remote);
  if (typeof remote.ultimoExport === "number")
    state.ultimoExport = Math.max(state.ultimoExport || 0, remote.ultimoExport);
  if (remote.agenda && typeof remote.agenda === "object")
    state.agenda = Object.assign({}, remote.agenda, state.agenda);
  ensureFraseDay();
  // Mismo día Y misma lista: si alguien todavía no recargó y sigue con las
  // frases viejas, su ronda no vuelve a cerrarle la de hoy a los demás.
  if (remote.cotofrase && remote.cotofrase.day === isoOf(new Date()) && remote.cotofrase.v === FRASES_V) {
    const miaAntes = state.cotofrase.porUsuario[state.user];
    state.cotofrase.porUsuario = Object.assign({}, remote.cotofrase.porUsuario, state.cotofrase.porUsuario);
    // Si el documento no me tiene, es que alguien guardó en el mismo instante
    // que yo y su escritura tapó la mía. Sin esto la frase se perdía en
    // silencio: seguía en mi pantalla, no volvía nunca a la base, y las demás
    // nunca se enteraban —con lo cual les podía tocar la misma—. Marcarlo
    // pendiente hace que se vuelva a escribir en el guardado que sigue.
    if (miaAntes && remote.cotofrase.porUsuario[state.user] !== miaAntes) touch();
    desempatarFrase();
  }
  return state.cards.filter((c) => before.get(c.id) !== cardFingerprint(c));
}
let saveTimer = null;
// Hay una edición que todavía no confirmó el backend. Es lo que revisan el
// aviso al cerrar la pestaña y el guardado urgente al ocultarla.
let guardadoPendiente = false;
// pagehide y visibilitychange('hidden') disparan juntos en el mismo cierre;
// sin este candado los dos piden el guardado urgente a la vez y se manda el
// mismo documento dos veces.
let guardadoUrgenteEnCurso = false;
function persist() {
  ((guardadoPendiente = true), (state.saveError = false), updateSavestate());
  // Cada campo que alguien completa dispara un persist(). Con 250 ms, llenar
  // una ficha de seis campos eran seis guardados, y cada uno le costaba una
  // bajada del tablero a cada pantalla abierta. Esperando algo más, esa misma
  // ficha se guarda de una sola vez. El guardado urgente al cerrar la pestaña
  // no pasa por acá, así que no se pierde nada por esperar.
  (clearTimeout(saveTimer), (saveTimer = setTimeout(() => guardarAhora(false), 900)));
}
let fotosPendientes = false;
// Sectores y equipo no se mezclan elemento por elemento como las tarjetas, que
// llevan su propio updatedAt: en cada guardado se releía lo remoto y lo remoto
// ganaba siempre. Con eso, un cambio local se deshacía solo — marcar a alguien
// como administrador, agregar un sector, o importar un backup entero: entraban
// las tarjetas nuevas pero los sectores volvían a ser los viejos. Mientras este
// flag está prendido manda el cambio local, y se apaga cuando quedó escrito.
let localManda = false;
// Modo "trabajar sin conexión": el backend está caído por un rato largo (una
// cuota agotada, por ejemplo) y la persona necesita seguir igual. Se trabaja
// sobre la copia local y NO se escribe al backend, hasta que ella misma decida
// subir todo. Es explícito a propósito: nadie entra acá sin querer.
let modoLocal = false;
// Sello de versión del documento del tablero tal como lo dejamos nosotros (al
// guardar o al bajarlo). Si el del backend coincide, no hay nada nuevo y el
// polling no baja nada.
let revConocida = null;
// Las portadas son otro documento entero. Si al abrir no se pudieron leer, la
// app arranca con las del catálogo, y guardarlas pisaba las que el equipo había
// cambiado. Hasta no haberlas leído bien, esa fila no se toca.
let fotosLeidas = false;
async function releerFotos() {
  try {
    const doc = await Store.load(FOTOS_FILA);
    if (doc && doc.fotos && typeof doc.fotos === "object") state.fotos = Object.assign({}, state.fotos, doc.fotos);
    fotosLeidas = true;
  } catch (e) {}
  return fotosLeidas;
}
async function guardarAhora(urgente) {
  if (urgente) {
    if (guardadoUrgenteEnCurso) return;
    guardadoUrgenteEnCurso = true;
  }
  clearTimeout(saveTimer);
  stampEditedCards();
  // El guardado urgente no espera al merge: es un solo POST con keepalive
  // disparado porque la pestaña se está yendo, y ya no hay tiempo para un ida
  // y vuelta extra.
  if (useSupabase() && !urgente) {
    try {
      await mergeRemoteIntoState();
    } catch (e) {
      // Si no se pudo leer lo que hay en la base, no se escribe: el tablero es
      // un solo documento, y guardar a ciegas borraba lo que otra persona
      // hubiera cargado mientras tanto. Queda la copia local y el aviso con
      // «Reintentar».
      console.error("No se pudo leer el tablero antes de guardar:", e);
      ((state.saveError = true), saveBackup(docSnapshot(), true), avisarSinGuardar(), updateSavestate());
      return;
    }
  }
  if (!fotosLeidas) await releerFotos();
  // Las fotos van a su propia fila y se escriben ANTES que el tablero: si esto
  // fallara, las imágenes siguen dentro de las tarjetas y no se pierde nada.
  // Podar es tarea de mantenimiento y puede esperar: en el guardado urgente
  // (la pestaña se está cerrando) no se hace, para no agregar un segundo POST
  // grande justo cuando el navegador ya casi no da tiempo.
  if (fotosLeidas && (sacarFotosDeLasTarjetas() + (urgente ? 0 : podarFotos()) > 0 || fotosPendientes)) {
    try {
      (await Store.save(docSnapshotFotos(), urgente, FOTOS_FILA), (fotosPendientes = false));
    } catch (e) {
      console.error("No se pudieron guardar las fotos de portada:", e);
    }
  }
  const doc = docSnapshot(),
    escrito = versionBase(doc.cards);
  // La copia local va primero: si el backend falla, el trabajo igual quedó
  // en algún lado y se puede restaurar.
  saveBackup(doc, urgente);
  if (modoLocal) {
    // Sin conexión: la copia local YA quedó guardada arriba, que es todo lo
    // que se puede hacer. No se marca error, porque no lo hay: es el modo que
    // la persona eligió.
    ((guardadoPendiente = false), (state.saveError = false), (state.lastSyncTs = Date.now()));
    (updateSavestate(), showBanner());
    if (urgente) guardadoUrgenteEnCurso = false;
    return;
  }
  try {
    // Lo que acabamos de escribir ya lo tenemos: se anota su sello para que el
    // próximo polling no vuelva a bajar el documento entero por nuestro propio
    // guardado.
    const revEscrita = await Store.save(doc, urgente);
    ((baseCards = escrito), revEscrita && (revConocida = revEscrita), (localManda = false));
    ((state.saveError = false), (state.connOk = true), (guardadoPendiente = false), (state.lastSyncTs = Date.now()));
  } catch (err) {
    (console.error("No se pudo guardar:", err), (state.saveError = true), saveBackup(doc, true));
  }
  if (urgente) guardadoUrgenteEnCurso = false;
  else (showBanner(), avisarSinGuardar());
  updateSavestate();
}
// Entre que se dispara persist() y que el POST llega a destino pasan el
// debounce de 250ms más una o dos idas y vueltas de red: si alguien cierra la
// pestaña, cambia de app o el celular la manda a segundo plano en ese lapso,
// el guardado normal se corta a mitad de camino y la edición se pierde sin
// ningún aviso. Estos tres enganches cubren esa ventana.
//
// Ojo con el límite: keepalive rechaza de entrada cualquier pedido de más de
// 64 KB, sin ni siquiera salir a la red. El tablero de esta app arranca en
// ~114 KB solo con el catálogo semilla de cursos, así que en la práctica el
// POST urgente casi nunca entra. Por eso el aviso de beforeunload importa más
// que el POST en sí: es lo que le da a la persona la chance de no irse y
// dejar que el guardado normal (que no tiene ese tope) termine solo. Y la
// copia local, que se graba antes de intentar la red sin importar el tamaño,
// es la que de verdad no se pierde nunca.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && guardadoPendiente) guardarAhora(true);
});
window.addEventListener("pagehide", () => {
  if (guardadoPendiente) guardarAhora(true);
});
window.addEventListener("beforeunload", (ev) => {
  if (guardadoPendiente) {
    (ev.preventDefault(), (ev.returnValue = ""));
  }
});

// Cuando el backend no acepta los cambios hay que decirlo fuerte: el equipo
// puede pasarse la tarde trabajando sobre algo que no se está guardando.
function avisarSinGuardar() {
  let aviso = $("#saveWarn");
  if (!state.saveError) {
    (aviso && aviso.remove(), document.documentElement.style.removeProperty("--savewarn-h"));
    return;
  }
  if (!aviso) {
    ((aviso = document.createElement("div")),
      (aviso.id = "saveWarn"),
      (aviso.setAttribute("role", "alert")),
      (aviso.style.cssText =
        "position:fixed;top:0;left:0;right:0;z-index:120;background:var(--bad);color:#fff;" +
        "padding:10px 16px;font-size:13px;font-weight:600;text-align:center;box-shadow:var(--shadow-lg)"),
      document.body.appendChild(aviso));
  }
  aviso.innerHTML =
    "⚠ No se están guardando los cambios — el backend no responde. " +
    "Tenés una copia local en Ajustes → Copias de resguardo. " +
    '<button data-action="reintentar:guardar" style="margin-left:8px;padding:3px 10px;border-radius:999px;' +
    'border:1px solid #fff;background:transparent;color:#fff;font:inherit;cursor:pointer">Reintentar</button>';
  // La altura se mide después de escribir el texto (el aviso envuelve en dos
  // líneas en pantallas chicas) y viaja por CSS: .app se corre hacia abajo y
  // la topbar sticky se pega justo debajo del aviso en vez de quedar tapada.
  document.documentElement.style.setProperty("--savewarn-h", aviso.offsetHeight + "px");
}

// El panel no tiene botón "Guardar" — todo autoguarda — así que este pill es
// lo único que le dice a la persona si lo que tipeó ya quedó a salvo.
function savestateEstado() {
  if (state.saveError) return { clase: "error", texto: "Sin guardar" };
  if (guardadoPendiente) return { clase: "saving", texto: "Guardando…" };
  return { clase: "saved", texto: "Guardado" };
}
function savestateHTML() {
  const { clase, texto } = savestateEstado();
  return '<span class="savestate ' + clase + '" id="panelSaveState">' + texto + "</span>";
}
// Actualiza el pill sin re-renderizar el panel entero: un re-render en medio
// de tipear le tira el foco del campo a la persona.
function updateSavestate() {
  const el = $("#panelSaveState");
  if (!el) return;
  const { clase, texto } = savestateEstado();
  ((el.className = "savestate " + clase), (el.textContent = texto));
}
const state = {
  ready: false,
  user: null,
  userId: null,
  mis: false,
  view: "inicio",
  calMode: "mes",
  calCursor: new Date(),
  tlGroup: "",
  tlRange: "todo",
  sort: "manual",
  mapaSec: "todos",
  filters: {
    persona: "",
    tipo: "",
    sector: "",
    estado: "",
    texto: "",
    cursoEstado: "",
  },
  quick: "",
  cards: [],
  customTpl: {},
  selectedId: null,
  draftTipo: "curso",
  recent: [],
  dragCal: null,
  dragTl: null,
  dragChk: null,
  savedViews: [],
  connOk: true,
  saveError: false,
  lastSyncTs: null,
  // Cuándo se bajó el último respaldo. Sincronizado a propósito: si lo bajó
  // Vivi, a Dami no le tiene que volver a saltar el aviso.
  ultimoExport: 0,
  // Mail de quien entró cuando no coincide con nadie del equipo. Vacío = todo
  // en orden.
  mailSinEquipo: "",
  // Resto de la clave grupal que había antes del login con cuenta propia.
  // Ya nadie la verifica ni la puede cambiar; se sigue leyendo y guardando
  // solo para no romperle el documento a una pestaña con la versión vieja.
  appPassHash: "1waoja",
  agenda: {},
  cotofrase: { day: "", v: 0, porUsuario: {} },
  deleted: {},
  tecnico: [],
  // Resumen del último Excel de Moodle (ver moodleAplicar): fecha, cuántos
  // e-learning y los presenciales, que solo cuentan en Reportes.
  // El emoji y el nombre que cada uno eligió (ver perfilModal), por id del
  // equipo. Viajan aparte de TEAM y se mezclan por persona: si dos eligen el
  // suyo a la vez, ninguno pisa al otro.
  perfiles: {},
  // Los mensajes del chat del equipo (ver chatTraer), del más viejo al más nuevo.
  chat: [],
  moodle: null,
  deletedTecnico: {},
  eduArchivo: [],
  // Fotos de portada, por id de tarjeta. Viven en su propia fila del backend.
  fotos: {},
  deletedEduArchivo: {},
  tecFiltro: "",
  // Filtros y orden de Seguimiento técnico. Son de pantalla, no de datos: no
  // viajan al backend ni se guardan, cada uno ordena la grilla como le sirve.
  tecPendiente: "",
  tecCategoria: "",
  tecOrden: "",
  tecOrdenDir: 1,
  // Filtro por valor de cada columna, al estilo del autofiltro de Excel:
  // { diseno: ["HTML"], publicacion: ["2016", ""] }. Una columna sin entrada
  // acá no filtra nada. Convive con el buscador y con los KPI de arriba: todo
  // suma (Y), nunca reemplaza.
  tecColFiltros: {},
  tecSubView: "grilla",
  // Filas marcadas para trabajar en lote. Es selección de pantalla: no viaja
  // al backend ni se guarda, se limpia sola al salir de la vista.
  tecSel: [],
  tecAbierta: null,
  // Filtros de Métodos de matriculación. Igual que los de la grilla: son de
  // pantalla, no viajan a ningún lado.
  matFiltro: "",
  matEstado: "",
  matTipo: "",
  matCampo: "",
  matCurso: "",
  // "reglas" (cada regla con sus cursos) o "cursos" (cada curso con las reglas
  // que lo otorgan). Es la misma información dada vuelta, y cada una contesta
  // una pregunta distinta: "¿a quién alcanza esta regla?" y "¿por qué me
  // llegó este curso?".
  matVista: "reglas",
  // "Mostrame solo los cursos que se matriculan solos y no están en el
  // Seguimiento técnico": es el cruce que justifica tener las dos cosas en la
  // misma pantalla.
  matSinFila: false,
  // Qué reglas están desplegadas. La mediana es de 6 cursos por regla y la más
  // grande tiene 36: si se abrieran todas, la lista sería ilegible.
  matAbiertas: {},
  // Año que mira el gráfico por mes de Reportes. Antes estaba clavado en el
  // año en curso: el 2 de enero la vista quedaba vacía y no había forma de
  // mirar el año que se acababa de cerrar, que es justo cuando se mira.
  repAnio: 0,
  // Columnas escondidas de la grilla. null = todavía no se leyó del
  // navegador; lo resuelve tecColsOcultas() la primera vez que se dibuja.
  tecColsOcultas: null,
  // Qué segmento de la lista de Inicio se está mirando. De pantalla, como los
  // filtros de Técnico: no viaja al backend ni se guarda.
  // Qué grupos del Mapa están abiertos. null = todavía no se leyó del
  // navegador; lo resuelve mapaAbiertos() la primera vez que se dibuja.
  mapaAbiertos: null,
};
// Si cambió el día desde la última visita, la ronda de frases arranca de
// cero: nadie "ya tiró hoy" con una frase de ayer.
//
// Y también arranca de cero si cambió la lista de frases (FRASES_V). Estrenar
// frases nuevas y que medio equipo no las pueda ver hasta mañana —porque ya
// había tirado con las viejas— no tiene ninguna gracia.
function ensureFraseDay() {
  const hoy = isoOf(new Date());
  if (state.cotofrase.day !== hoy || state.cotofrase.v !== FRASES_V)
    state.cotofrase = { day: hoy, v: FRASES_V, porUsuario: {} };
}
const allTipos = () => Object.assign({}, TIPOS, mapCustom());
// "__checklistOverrides" vive DENTRO de customTpl (con ese prefijo para no
// poder chocar con el id de un tipo real) en vez de sumar un campo de
// estado nuevo — así el checklist editable de los tipos de base viaja
// gratis por los mismos 8 lugares que ya guardan/cargan/exportan/importan
// "templates" sin tener que tocar cada uno de nuevo.
function mapCustom() {
  const obj = {};
  for (const val in state.customTpl) {
    if (val.startsWith("__")) continue;
    obj[val] = {
      nombre: state.customTpl[val].nombre,
      icon: "🧩",
      custom: true,
    };
  }
  return obj;
}
function tplFor(txt) {
  if (state.customTpl[txt]) return state.customTpl[txt];
  const base = TEMPLATES[txt] || {
    fases: [],
    checklist: [],
  };
  const overrides = state.customTpl.__checklistOverrides;
  if (overrides && overrides[txt]) return Object.assign({}, base, { checklist: overrides[txt] });
  return base;
}
function checklistTplActual(tipo) {
  const overrides = state.customTpl.__checklistOverrides;
  return (overrides && overrides[tipo]) || (TEMPLATES[tipo] || {}).checklist || [];
}
function setChecklistOverride(tipo, items) {
  ((state.customTpl.__checklistOverrides = state.customTpl.__checklistOverrides || {}),
    (state.customTpl.__checklistOverrides[tipo] = items),
    touch());
}
const current = () => state.cards.find((tarjeta) => tarjeta.id === state.selectedId);
// Qué mira el buscador de una tarjeta: el nombre, el sector al que pertenece
// y la bajada del catálogo. Buscar por sector es la mitad de las búsquedas
// reales ("mostrame lo de Cajas") y era justo lo que no encontraba.
function cardCoincideTexto(tarjeta, texto) {
  const q = (texto || "").trim().toLowerCase();
  if (!q) return true;
  if ((tarjeta.titulo || "").toLowerCase().includes(q)) return true;
  if ((tarjeta.sectores || []).some((sec) => (sectorName(sec) || sec || "").toLowerCase().includes(q))) return true;
  const cat = tarjeta.catalogo || {};
  return ((cat.categoria || "") + " " + (cat.bajada || "")).toLowerCase().includes(q);
}
function newCard(txt, txt2, obj) {
  const tarjeta = tplFor(txt);
  const nueva = Object.assign(
    {
      id: uid(),
      titulo: txt2 || "Sin título",
      tipo: txt,
      estado: "pendiente",
      sectores: [],
      responsable: null,
      asignados: [],
      inicio: null,
      fin: null,
      prioridad: "normal",
      checklist: (tarjeta.checklist || []).map((arg) => ({
        id: uid(),
        text: arg,
        done: false,
      })),
      // Las plantillas todavía traen una lista de fases, pero las tarjetas
      // nuevas ya no la instancian: la sección "Fases" del panel se sacó y
      // no tenía sentido seguir cargando datos que nadie puede ver ni editar.
      fases: [],
      publicado: false,
      // Sellos para Reportería: se graban solos y nunca se vuelven a tocar
      // (salvo curso:publicar, que rellena publicadoEl si todavía está
      // vacío). Sin esto, "cuántos cursos se publicaron este año" no tenía
      // ninguna fecha real de la que tirar para las tarjetas del Planner.
      creadoEl: todayISO(),
      publicadoEl: null,
      activo: true,
      bajaEl: null,
      enActualizacion: false,
      linkMoodle: "",
      catalogo: {
        categoria: "",
        bajada: "",
        anio: "",
        duracion: "",
        imagen: "",
        personas: "",
        descripcion: "",
      },
      notas: "",
      recurrencia: "none",
      ficha: {
        url: "",
        owner: "",
        estadoOp: "operativo",
      },
      comentarios: [],
      actividad: [],
      links: [],
    },
    obj || {},
  );
  // Si nace ya publicada (viene del catálogo o de una fila de Técnico) no se le
  // inventa fecha: el día en que entró a la app no es el día en que se publicó.
  if (nueva.estado === "finalizado" && !nueva.publicado && !nueva.publicadaEl) nueva.publicadaEl = todayISO();
  return nueva;
}
function withChecklist(lista) {
  return lista.map((arg) =>
    typeof arg === "string"
      ? {
          id: uid(),
          text: arg,
          done: false,
        }
      : {
          id: uid(),
          text: arg.t,
          done: !!arg.d,
        },
  );
}
function seedCards() {
  const lista = [],
    fn = (txt, txt2, tarjeta) => {
      const tarjeta2 = newCard(txt, txt2);
      Object.assign(tarjeta2, tarjeta);
      if (tarjeta && tarjeta.checklist) tarjeta2.checklist = withChecklist(tarjeta.checklist);
      if (tarjeta && tarjeta.fasesD)
        tarjeta2.fases = tarjeta.fasesD.map((arg) => ({
          id: uid(),
          nombre: arg.n,
          inicio: arg.i || null,
          fin: arg.f || null,
          tareas: (arg.t || []).map((item) => ({
            id: uid(),
            text: item.text,
            done: !!item.done,
            fecha: item.fecha || null,
          })),
        }));
      return (lista.push(tarjeta2), tarjeta2);
    },
    fn2 = (n) => isoOf(addDays(new Date(), n));
  return (
    typeof window !== "undefined" &&
      window.__CF_SEED__ &&
      (fn("curso", "Curso de ejemplo", {
        sectores: ["control-de-calidad"],
        estado: "en-desarrollo",
        responsable: "dami",
        asignados: ["dami", "flor"],
        inicio: fn2(-3),
        fin: fn2(18),
        checklist: ["Brief aprobado", "Guion validado", "Maqueta visual", "Montaje", "Alta en Moodle"],
        fasesD: [
          {
            n: "Guion",
            i: fn2(-3),
            f: fn2(4),
          },
          {
            n: "Diseño",
            i: fn2(5),
            f: fn2(11),
          },
          {
            n: "Producción",
            i: fn2(12),
            f: fn2(18),
          },
        ],
      }),
      fn("video", "Video de ejemplo", {
        sectores: ["coto-digital"],
        estado: "en-revision",
        responsable: "eve",
        asignados: ["eve"],
        inicio: fn2(-6),
        fin: fn2(5),
        checklist: [
          {
            t: "Guion",
            d: true,
          },
          {
            t: "Rodaje",
            d: true,
          },
          {
            t: "Edición",
            d: false,
          },
          {
            t: "Entrega",
            d: false,
          },
        ],
      }),
      fn("presencial", "Capacitación de ejemplo", {
        sectores: ["mantenimiento"],
        estado: "pendiente",
        responsable: "flor",
        asignados: ["flor"],
        inicio: fn2(3),
        fin: fn2(3),
        checklist: ["Temario", "Material de soporte", "Convocatoria", "Dictado"],
      }),
      fn("libre", "Tarea de ejemplo", {
        sectores: [],
        estado: "pendiente",
        responsable: "gasti",
        asignados: ["gasti"],
        inicio: fn2(1),
        fin: fn2(4),
      }),
      fn("edu-point", "Edu Point de ejemplo", {
        sectores: ["salon"],
        publicado: true,
        estado: "en-revision",
        responsable: "vane",
        asignados: ["vane"],
        catalogo: {
          bajada: "Pieza Edu Point de ejemplo con QR.",
          anio: 2026,
          duracion: "",
          imagen: "",
          personas: "",
          descripcion: "",
          categoria: "salon",
        },
      }),
      fn("app-web", "Aplicativo de ejemplo", {
        publicado: true,
        estado: "en-revision",
        sectores: ["sistemas"],
        responsable: "dami",
        asignados: ["dami"],
        ficha: {
          url: "",
          owner: "Equipo",
          estadoOp: "operativo",
        },
        catalogo: {
          bajada: "Aplicativo web de ejemplo.",
        },
      }),
      fn("curso", "Curso activo de ejemplo", {
        publicado: true,
        estado: "en-revision",
        sectores: ["control-de-calidad"],
        responsable: "dami",
        asignados: ["dami"],
        catalogo: {
          bajada: "Curso publicado de muestra en el inventario.",
          anio: 2026,
          duracion: "30 min",
          imagen: "",
          personas: 120,
          descripcion: "Ejemplo de ficha de curso activo.",
          categoria: "control-de-calidad",
        },
      })),
    lista
  );
}
function ingestCatalogo(lista, { replace: replace = false } = {}) {
  let n = 0;
  return (
    lista.forEach((tarjeta) => {
      const sector = toSector(tarjeta.categoria),
        hallado = state.cards.find(
          (tarjeta2) =>
            isCurso(tarjeta2) &&
            tarjeta2.titulo.trim().toLowerCase() ===
              String(tarjeta.titulo || "")
                .trim()
                .toLowerCase(),
        );
      if (hallado && !replace) return;
      const tarjeta3 = newCard("curso", tarjeta.titulo || "Curso sin título", {
        publicado: true,
        estado: "en-revision",
        sectores: sector ? [sector] : [],
        linkMoodle: tarjeta.linkMoodle || "",
        catalogo: {
          categoria: tarjeta.categoria || "",
          bajada: tarjeta.bajada || "",
          anio: tarjeta.anio || "",
          duracion: tarjeta.duracion || "",
          imagen: tarjeta.imagen || "",
          personas: tarjeta.personas || "",
          descripcion: tarjeta.descripcion || "",
        },
      });
      tarjeta3.checklist = [];
      if (hallado && replace)
        Object.assign(hallado, tarjeta3, {
          id: hallado.id,
        });
      else state.cards.push(tarjeta3);
      n++;
    }),
    n
  );
}
// Los cursos que ya estaban cargados (de una ingesta anterior, antes de que
// CURSOS tuviera fotos) nunca los reciben: ingestCatalogo() con
// replace:false los salta por completo porque el título ya existe. Esta
// pasada es la contraparte no-destructiva: solo completa catalogo.imagen
// cuando está vacío, sin tocar estado, sectores, checklist ni nada más que
// el equipo ya haya cargado a mano.
function backfillCatalogoImages() {
  let n = 0;
  const imagenPorTitulo = new Map();
  CURSOS.forEach((c) => {
    if (c.imagen) imagenPorTitulo.set(String(c.titulo || "").trim().toLowerCase(), c.imagen);
  });
  state.cards.forEach((tarjeta) => {
    if (!isCurso(tarjeta) || !tarjeta.catalogo || cardImagen(tarjeta)) return;
    const imagen = imagenPorTitulo.get(String(tarjeta.titulo || "").trim().toLowerCase());
    if (imagen) ((tarjeta.catalogo.imagen = imagen), n++);
  });
  return n;
}
// activo === false explícito: un curso dado de baja desde el Mapa dejaba de
// ser inventario y, por esa sola razón, volvía a aparecer en el Planner
// (en la columna que tuviera su estado, típicamente "En revisión") — como
// si hubiera que seguir trabajándolo. Dado de baja es un archivo, no una
// vuelta al tablero: solo se consulta desde el Mapa, en su propia sección.
// El catálogo original se carga una sola vez por curso. Antes se comparaba por
// título en cada arranque, y todo lo que no aparecía se volvía a sumar: un curso
// borrado revivía y uno renombrado quedaba duplicado. Ahora el tablero recuerda
// qué cursos ya recibió, y solo entra el que se agregue nuevo al catálogo.
const claveCatalogo = (curso) =>
  String(curso.titulo || "")
    .trim()
    .toLowerCase();
function sumarCatalogo() {
  const claves = CURSOS.map(claveCatalogo),
    titulos = new Set(state.cards.filter(isCurso).map(claveCatalogo));
  let vistos = state.catalogoVisto;
  // Tablero de antes de esta marca: si ya tiene buena parte del catálogo, lo
  // que le falta es porque alguien lo borró o le cambió el nombre.
  if (!Array.isArray(vistos)) vistos = claves.filter((k) => titulos.has(k)).length * 2 >= claves.length ? claves : [];
  const ya = new Set(vistos),
    n = ingestCatalogo(CURSOS.filter((c) => !ya.has(claveCatalogo(c))), {}),
    antes = (state.catalogoVisto || []).length;
  state.catalogoVisto = [...new Set([...vistos, ...claves])];
  return n + (state.catalogoVisto.length !== antes ? 1 : 0);
}
function boardCards() {
  return state.cards.filter((tarjeta) => !isInventory(tarjeta) && tarjeta.activo !== false);
}
// En qué tarjetas participa alguien, sea como 1 o como 2: es lo que se ve al
// tocar su círculo o "Mis tareas". Lo que CUENTA (el número del círculo, las
// alertas, Mi semana, Carga del equipo) es solo donde es el 1: eso es mine().
function participa(tarjeta, id) {
  return !!id && equipoDe(tarjeta).includes(id);
}
function mine(tarjeta) {
  return (
    // Solo cuenta como tuya si la tenés EN ACCIÓN (ver enAccion): estar
    // esperando se ve en la tarjeta, pero no suma a tus pendientes.
    !!state.userId && enAccion(tarjeta) === state.userId
  );
}
function quickPass(tarjeta, arg) {
  if (arg === "venc") return isOverdue(tarjeta);
  // Las vencidas que tenés EN ACCIÓN: lo que cuenta el «N vencidas» de Inicio.
  if (arg === "mivenc") return isOverdue(tarjeta) && mine(tarjeta);
  if (arg === "alta") return tarjeta.prioridad === "alta";
  if (arg === "sinresp") return !tarjeta.responsable;
  if (arg === "sem") {
    const val = tarjeta.inicio || tarjeta.fin,
      val2 = tarjeta.fin || tarjeta.inicio;
    if (!val) return false;
    const iso = isoOf(weekStart(new Date())),
      iso2 = isoOf(addDays(weekStart(new Date()), 6));
    return val <= iso2 && val2 >= iso;
  }
  return true;
}
function passBoard(tarjeta) {
  const tarjeta2 = state.filters;
  if (state.mis && state.userId && !participa(tarjeta, state.userId)) return false;
  if (state.quick && !quickPass(tarjeta, state.quick)) return false;
  if (tarjeta2.persona && !participa(tarjeta, tarjeta2.persona)) return false;
  if (tarjeta2.tipo && tarjeta.tipo !== tarjeta2.tipo) return false;
  if (tarjeta2.herramienta && !herramientasDe(tarjeta).includes(tarjeta2.herramienta)) return false;
  if (tarjeta2.sector && !(tarjeta.sectores || []).includes(tarjeta2.sector)) return false;
  if (tarjeta2.estado && tarjeta.estado !== tarjeta2.estado) return false;
  if (tarjeta2.texto && !cardCoincideTexto(tarjeta, tarjeta2.texto)) return false;
  return true;
}
function filteredBoard() {
  return boardCards().filter(passBoard);
}
// Lo que se ve en el Planner. Igual que filteredBoard() más los cursos que se
// publicaron DESDE que existe esta función: el área pidió que publicar no haga
// desaparecer la tarjeta, sino que la deje en "Finalizados", pero contando de
// ahí en adelante — los 90 cursos publicados antes se quedan afuera, porque
// son historia y no trabajo terminado esta semana.
//
// Por eso el corte es una marca (quedaEnTablero) y no una fecha: las tarjetas
// viejas no la tienen y nunca la van a tener, así que no hay fecha de corte
// que discutir ni tarjeta vieja que se cuele por tener la publicación reciente.
//
// Es a propósito que Calendario, Timeline y los números de Inicio sigan usando
// filteredBoard(): ahí un curso ya publicado no es trabajo pendiente.
function kanbanCards() {
  return state.cards
    .filter((tarjeta) => tarjeta.activo !== false && (!isInventory(tarjeta) || tarjeta.quedaEnTablero))
    .filter(passBoard);
}
// Mover una tarjeta de columna pasó a tener tres puertas de entrada —el
// arrastre con mouse, el arrastre con el dedo y el selector de la edición
// rápida— y las tres tienen que dejar exactamente el mismo rastro. Cuando
// cada una anotaba por su cuenta ya se habían desincronizado una vez, así
// que el registro vive acá y las tres lo llaman.
// Devuelve si hubo cambio, para que quien llama sepa si vale la pena redibujar.
function moverTarjetaAEstado(tarjeta, estadoId) {
  if (!tarjeta || !estadoId || tarjeta.estado === estadoId) return false;
  const nombre = (ESTADOS.find((e) => e.id === estadoId) || {}).nombre || estadoId;
  (logAct(tarjeta, "pasó a " + nombre),
    estadoId === "en-revision" && (tarjeta.revisionDesde = isoOf(new Date())),
    sellarPublicado(tarjeta, estadoId),
    delete tarjeta.orden,
    (tarjeta.estado = estadoId),
    touch());
  return true;
}
// Publicado crece para siempre: en los dos Planners se ven solo las de los
// últimos 30 días. Las demás no se borran, se esconden; viven todas en
// «Todo lo publicado» (pub:historico).
const PUB_DIAS_A_LA_VISTA = 30;
// El día en que la tarjeta pasó a Publicado. Se sella al moverla; para las
// que pasaron antes de existir el sello se busca en su actividad y después en
// la fecha de publicación cargada. El último cambio (updatedAt) NO sirve: se
// renueva con cualquier retoque y hacía ver como recién publicadas a cosas
// de hace meses. Sin ninguna de las dos pistas, queda "sin fecha": fuera de
// la vista y al final del histórico.
function sellarPublicado(tarjeta, estadoId) {
  if (estadoId === "finalizado") tarjeta.publicadaEl = isoOf(new Date());
  else delete tarjeta.publicadaEl;
}
const RE_PASO_A_PUBLICADO = /^pasó a (Publicado|En línea|Finalizad)/;
function fechaPublicado(tarjeta) {
  if (tarjeta.publicadaEl) return tarjeta.publicadaEl;
  const act = (tarjeta.actividad || []).filter((a) => RE_PASO_A_PUBLICADO.test(a.texto || ""));
  if (act.length) return isoOf(new Date(act[act.length - 1].ts));
  return fechaPublicacionCard(tarjeta) || null;
}
// Deja asentada en cada publicada la fecha que se dedujo, para que no dependa
// de la actividad (que guarda solo los últimos 60 movimientos) ni de cambios
// futuros en Técnico. Devuelve cuántos sellos puso.
function asentarFechasPublicado() {
  let n = 0;
  state.cards.forEach((t) => {
    if (t.estado === "en-revision" && !t.revisionDesde) {
      const d = desdeEnTest(t);
      if (d) ((t.revisionDesde = d), n++);
    }
    if (t.estado !== "finalizado" || t.publicadaEl) return;
    const f = fechaPublicado(t);
    if (f) ((t.publicadaEl = f), n++);
  });
  return n;
}
function publicadoReciente(tarjeta) {
  const f = fechaPublicado(tarjeta);
  return !!f && daysBetween(f, todayISO()) <= PUB_DIAS_A_LA_VISTA;
}
// «Todo lo publicado»: el histórico completo, de lo más nuevo a lo más viejo,
// agrupado por mes y con buscador. Es el lugar de las que el Planner esconde.
function pubHistoricoListaHTML(busca) {
  const q = String(busca || "").trim().toLowerCase(),
    todas = boardCards()
      .filter((c) => c.estado === "finalizado")
      .map((c) => ({ c, f: fechaPublicado(c) || "" }))
      .sort((a, b) => b.f.localeCompare(a.f)),
    lista = q
      ? todas.filter(({ c }) =>
          [c.titulo, (allTipos()[c.tipo] || {}).nombre, ...(c.sectores || []).map((x) => sectorName(x) || x)]
            .join(" ")
            .toLowerCase()
            .includes(q),
        )
      : todas;
  if (!lista.length) return '<div class="pub-hist-nada">' + (q ? "Nada publicado coincide con «" + esc(busca) + "»." : "Todavía no hay nada publicado.") + "</div>";
  let mes = "",
    html = "";
  for (const { c, f } of lista) {
    const d = parseISO(f),
      m = d ? MESES[d.getMonth()] + " " + d.getFullYear() : "Sin fecha";
    if (m !== mes) ((html += (mes ? "</div>" : "") + '<h4 class="pub-hist-mes">' + esc(m) + '</h4><div class="pub-hist-grupo">'), (mes = m));
    const sectores = (c.sectores || []).map((x) => sectorName(x) || x);
    html +=
      '<button class="pub-hist-item' +
      (publicadoReciente(c) ? " reciente" : "") +
      '" data-action="pub:abrir" data-id="' +
      c.id +
      '"><span class="pub-hist-dia">' +
      (d ? d.getDate() + "/" + (d.getMonth() + 1) : "—") +
      "</span><b>" +
      esc(c.titulo) +
      "</b><small>" +
      esc([(allTipos()[c.tipo] || {}).nombre, sectores.join(", ")].filter(Boolean).join(" · ")) +
      "</small>" +
      (publicadoReciente(c) ? '<span class="pub-hist-vis" title="Se ve en los Planners">a la vista</span>' : "") +
      "</button>";
  }
  return html + "</div>";
}
function abrirPubHistorico() {
  const total = boardCards().filter((c) => c.estado === "finalizado").length;
  openModal(
    '<h2>📚 Todo lo publicado</h2><div class="sub-t">' +
      total +
      (total === 1 ? " tarjeta publicada" : " tarjetas publicadas") +
      " desde siempre. En los Planners quedan a la vista solo las de los últimos " +
      PUB_DIAS_A_LA_VISTA +
      ' días; las demás no se borran, están acá.</div><input id="pubHistBuscar" class="pub-hist-buscar" type="search" placeholder="Buscar por curso, tipo o sector…" autocomplete="off"><div class="pub-hist-lista" id="pubHistLista">' +
      pubHistoricoListaHTML("") +
      '</div><div class="modal-foot"><button class="btn" data-action="modal:close">Cerrar</button></div>',
    "pub-hist",
  );
  setTimeout(() => $("#pubHistBuscar") && $("#pubHistBuscar").focus(), 30);
}
function pubHistoricoBotonHTML(total, recientes, cls) {
  const viejas = total - recientes;
  return (
    '<button class="' +
    cls +
    ' pub-hist-btn" data-action="pub:historico" title="Todo lo publicado, sin límite de fecha">📚 Todo lo publicado (' +
    total +
    ")" +
    (viejas ? "<small>" + viejas + " de hace más de 30 días" + "</small>" : "") +
    "</button>"
  );
}
// Sello que se agrega arriba de todo justo antes de imprimir: el topbar y la
// barra de filtros se ocultan en @media print, así que sin esto un
// Calendario o Timeline impreso queda sin decir cuándo se sacó ni qué
// filtros estaban puestos.
function printMetaHTML() {
  const fecha = new Date().toLocaleString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  // El sello mostraba siempre los filtros del Planner, aunque imprimieras
  // desde el Mapa — con otra sección y otro sector activo en pantalla. Cada
  // vista arma su propia lectura de "qué estoy viendo" en vez de asumir
  // que siempre es el Planner.
  let resumen;
  if (state.view === "mapa") {
    const partes = [
      "Sección: " + (MAPA_SECCION_LABELS[state.mapaSec] || state.mapaSec),
    ];
    if (state.filters.sector)
      partes.push(
        "Sector: " +
          (state.filters.sector === "__sin_sector__" ? "Sin sector" : sectorName(state.filters.sector) || state.filters.sector),
      );
    resumen = " · " + partes.join(" · ");
  } else {
    const tarjeta = state.filters,
      partes = [];
    if (tarjeta.persona) {
      const miembro = member(tarjeta.persona);
      if (miembro) partes.push("Persona: " + miembro.nombre);
    }
    if (tarjeta.sector) partes.push("Sector: " + (sectorName(tarjeta.sector) || tarjeta.sector));
    if (tarjeta.tipo) partes.push("Tipo: " + ((allTipos()[tarjeta.tipo] || {}).nombre || tarjeta.tipo));
    if (tarjeta.estado) {
      const estado = ESTADOS.find((arg) => arg.id === tarjeta.estado);
      partes.push("Estado: " + (estado ? estado.nombre : tarjeta.estado));
    }
    if (tarjeta.texto) partes.push('Buscando: "' + tarjeta.texto + '"');
    if (state.quick) partes.push("Filtro rápido: " + state.quick);
    resumen = partes.length ? " · Filtros: " + partes.join(" · ") : " · Sin filtros activos";
  }
  return "<b>Cotonetes Forever</b> · Impreso " + esc(fecha) + esc(resumen);
}
function renderFilters() {
  // Elegir un filtro reconstruye toda la barra (así se actualiza el contador
  // del botón), lo que cerraría el popover después de cada click si no se
  // preserva a mano: nadie quiere reabrirlo para poner un segundo filtro.
  const popAbierto = $("#filtrosPop") && !$("#filtrosPop").classList.contains("hidden"),
    cont = $("#filters");
  if (!cont) return;
  if (state.view === "inicio" || state.view === "tecnico" || state.view === "reportes") {
    cont.innerHTML = "";
    return;
  }
  const tarjeta = state.filters,
    flag = state.view === "mapa",
    fn = (id2, nombre, sector) =>
      '<option value="' + id2 + '" ' + (sector === id2 ? "selected" : "") + ">" + esc(nombre) + "</option>",
    html =
      '<div class="filt">👤<select data-filter="persona"><option value="">Todos</option>' +
      TEAM.map((miembro) => fn(miembro.id, miembro.nombre, tarjeta.persona)).join("") +
      "</select></div>",
    html2 =
      '<div class="filt">🎨<select data-filter="sector"><option value="">Sector</option>' +
      Object.keys(SECTORES)
        .map((arg) => fn(arg, SECTORES[arg].nombre, tarjeta.sector))
        .join("") +
      "</select></div>",
    html3 =
      '<div class="filt">🏷️<select data-filter="tipo"><option value="">Tipo</option>' +
      Object.keys(allTipos())
        .map((arg) => fn(arg, allTipos()[arg].nombre, tarjeta.tipo))
        .join("") +
      "</select></div>",
    htmlHerr =
      '<div class="filt">🛠<select data-filter="herramienta"><option value="">Herramienta</option>' +
      HERRAMIENTAS.map((h) => fn(h, h, tarjeta.herramienta)).join("") +
      "</select></div>",
    html4 =
      '<div class="filt">◷<select data-filter="estado"><option value="">Estado</option>' +
      ESTADOS.map((estado) => fn(estado.id, estado.nombre, tarjeta.estado)).join("") +
      "</select></div>",
    html5 =
      '<div class="filt">◷<select data-filter="cursoEstado"><option value="">Estado</option>' +
      fn("activo", "Activo", tarjeta.cursoEstado) +
      fn("actualizando", "En actualización", tarjeta.cursoEstado) +
      "</select></div>",
    html6 =
      '<div class="filt">🔎<input data-filter="texto" value="' +
      esc(tarjeta.texto) +
      '" placeholder="' + (flag ? "Buscar en el Mapa…" : "Buscar en el Planner…") + '" /></div>',
    // "Mis tareas" vivía solo en el menú del usuario, con un "ON" chiquito que
    // había que ir a buscar: se prendía sin querer y después el tablero
    // aparecía medio vacío sin ninguna pista de por qué. Como chip visible en
    // la barra, se ve prendido y se apaga con el mismo clic.
    misHTML = flag
      ? ""
      : '<button class="qchip qchip-mis' +
        (state.mis ? " on" : "") +
        '" data-action="mis:toggle" title="' +
        (state.mis ? "Estás viendo solo tus tareas — clic para ver todas" : "Ver solo las tareas asignadas a vos") +
        '">★ Mis tareas' +
        (state.mis ? " · ON" : "") +
        "</button>",
    // Los selects que antes iban sueltos en la barra se agrupan en un solo
    // popover: cuatro (o tres, en el Mapa) selects siempre a la vista era
    // ruido para algo que se usa de vez en cuando. El buscador y los chips de
    // acceso rápido sí quedan afuera, porque esos se usan todo el tiempo.
    activos = [
      tarjeta.persona,
      tarjeta.sector,
      !flag && tarjeta.tipo,
      !flag && tarjeta.herramienta,
      tarjeta.estado,
      flag && tarjeta.cursoEstado,
      !flag && state.quick,
      !flag && state.mis,
    ].filter(Boolean).length,
    popoverFlds = (flag ? [html2, html5] : [html, html3, htmlHerr, html2, html4])
      .map((h) => h.replace('<div class="filt">', '<div class="filt filt-pop-item">'))
      .join(""),
    lista = [
      ...(state.userId ? [{ k: "mivenc", l: "⚑ Mis vencidas" }] : []),
      {
        k: "venc",
        l: "⚑ Vencidas",
      },
      {
        k: "sem",
        l: "📅 Esta semana",
      },
      {
        k: "sinresp",
        l: "👤 Sin responsable",
      },
      {
        k: "alta",
        l: "★ Alta",
      },
    ],
    // Los chips rápidos y las vistas guardadas vivían sueltos en la barra;
    // ahora quedan adentro del mismo popover de "☰ Filtros" para no saturar
    // la barra con botones — todo lo que filtra, en un solo lugar.
    quickHTML = flag
      ? ""
      : '<div class="filt-pop-sep"></div><div class="filt-pop-label">Accesos rápidos</div><div class="qchips qchips-pop">' +
        lista
          .map(
            (arg) =>
              '<button class="qchip' +
              (state.quick === arg.k ? " on" : "") +
              '" data-action="quick:set" data-q="' +
              arg.k +
              '">' +
              arg.l +
              "</button>",
          )
          .join("") +
        "</div>",
    savedHTML = flag
      ? ""
      : '<div class="filt-pop-sep"></div><div class="filt-pop-label">Vistas guardadas</div><div class="vchips">' +
        (state.savedViews || [])
          .map(
            (arg) =>
              '<button class="vchip" data-action="view:apply" data-id="' +
              arg.id +
              '" title="Aplicar vista guardada">⭐ ' +
              esc(arg.name) +
              '<span class="vx" data-action="view:rename" data-id="' +
              arg.id +
              '" title="Renombrar vista">✏</span><span class="vx" data-action="view:del" data-id="' +
              arg.id +
              '" title="Borrar vista">✕</span></button>',
          )
          .join("") +
        '<button class="btn btn-ghost btn-sm" data-action="view:save" title="Guardar los filtros actuales como vista">💾 Guardar vista</button></div>',
    htmlFiltrosBtn =
      '<div class="filt-pop-wrap"><button class="btn btn-ghost btn-sm" data-action="filtros:toggle" id="filtrosBtn">☰ Filtros' +
      (activos ? '<span class="filt-badge">' + activos + "</span>" : "") +
      '</button><div class="filt-pop hidden" id="filtrosPop">' +
      popoverFlds +
      '<button class="btn btn-ghost btn-sm" data-action="filt:clear" style="align-self:flex-start;margin-top:2px">Limpiar filtros</button>' +
      quickHTML +
      savedHTML +
      "</div></div>";
  cont.innerHTML = html6 + misHTML + htmlFiltrosBtn;
  if (popAbierto) {
    const p = $("#filtrosPop");
    if (p) p.classList.remove("hidden");
  }
}
// ===== El sistema visual de COTO Aprendizaje =====
// Lo mismo que el sitio y los cursos: banda azul con olas, la trama de
// círculos, la dona y los íconos de cada categoría del kit. Vive todo acá:
// cada vista dice qué va en su banda y ninguna dibuja la suya.
//
// Los íconos son los oficiales (kit base, "corto-02-icono-…"), recortados a su
// dibujo y en currentColor. Frescos y Elaborados agrupan varias categorías del
// kit y llevan el de la que más cursos tiene.
const ICONO_SECTOR = {
  "cajas": ["376 97 199 199", "<path d='M572.13,148.13c-.59-.76-1.51-1.21-2.47-1.21h-158.47l-6.24-28.28c-1.21-5.51-6-9.35-11.64-9.36h-11.77s0,0,0,0c-1.73,0-3.14,1.4-3.14,3.13,0,1.73,1.4,3.14,3.13,3.14h11.77c2.67,0,4.94,1.83,5.52,4.44l6.77,30.7s0,0,0,0l15.89,72.03c-6.81,1.7-11.87,7.87-11.87,15.19,0,8.64,7.03,15.66,15.66,15.66h17.54c-2.98,3.33-4.8,7.73-4.8,12.54,0,10.37,8.44,18.81,18.81,18.81s18.81-8.44,18.81-18.81c0-4.81-1.82-9.21-4.8-12.54h34.85c-2.98,3.33-4.8,7.73-4.8,12.54,0,10.37,8.44,18.81,18.81,18.81s18.81-8.44,18.81-18.81c0-4.81-1.82-9.21-4.8-12.54h10.9c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-119.32c-5.18,0-9.39-4.21-9.39-9.39s4.21-9.39,9.39-9.39h125.48c1.44,0,2.69-.98,3.04-2.37l18.9-75.33c.24-.94.02-1.93-.57-2.69ZM469.36,266.12c0,6.92-5.63,12.54-12.54,12.54s-12.54-5.63-12.54-12.54,5.63-12.54,12.54-12.54,12.54,5.63,12.54,12.54ZM532.22,266.12c0,6.92-5.63,12.54-12.54,12.54s-12.54-5.63-12.54-12.54,5.63-12.54,12.54-12.54,12.54,5.63,12.54,12.54ZM491.32,222.26v-31.42h29.46l-3.87,31.42h-25.59ZM459.57,222.26l-3.92-31.42h29.39v31.42h-25.47ZM427.8,222.26l-6.93-31.42h28.46l3.92,31.42h-25.45ZM454.87,184.56l-3.91-31.36h34.09v31.36h-30.17ZM491.32,184.56v-31.36h34.09l-3.86,31.36h-30.23ZM444.64,153.2l3.91,31.36h-29.06l-6.92-31.36h32.07ZM548.31,222.26h-25.09l3.87-31.42h29.1l-7.88,31.42ZM557.76,184.56h-29.9l3.86-31.36h33.91l-7.87,31.36Z'/><path d='M519.68,272.43c3.48,0,6.31-2.83,6.31-6.31s-2.83-6.31-6.31-6.31-6.31,2.83-6.31,6.31,2.83,6.31,6.31,6.31ZM519.68,266.08s.04.02.04.04c0,.04-.08.04-.08,0,0-.02.02-.04.04-.04Z'/><path d='M456.79,272.43c3.48,0,6.31-2.83,6.31-6.31s-2.83-6.31-6.31-6.31-6.31,2.83-6.31,6.31,2.83,6.31,6.31,6.31ZM456.79,266.08s.04.02.04.04c0,.04-.08.04-.08,0,0-.02.02-.04.04-.04Z'/>"],
  "frescos-1": ["384 100 193 193", "<path d='M412.49,208.79c4.71-2.2,6.76-7.82,4.56-12.53h0c-2.2-4.71-7.82-6.76-12.53-4.56-2.28,1.06-4.02,2.95-4.88,5.32-.86,2.37-.75,4.93.31,7.21,1.06,2.28,2.95,4.02,5.32,4.88,1.05.38,2.14.57,3.23.57,1.36,0,2.71-.3,3.98-.89ZM405.65,201.58c-.36-.76-.39-1.62-.11-2.41s.87-1.43,1.63-1.78c.43-.2.88-.3,1.33-.3,1.19,0,2.33.68,2.87,1.82.74,1.58.05,3.46-1.53,4.2-.76.36-1.62.39-2.41.11-.79-.29-1.43-.87-1.78-1.63Z'/><path d='M561.31,127.25c-2.2-4.72-7.83-6.77-12.55-4.57-4.72,2.2-6.77,7.83-4.57,12.55,1.07,2.29,2.96,4.02,5.33,4.88,1.05.38,2.15.57,3.24.57,1.36,0,2.72-.3,3.99-.89,4.72-2.2,6.77-7.83,4.57-12.55t0,0ZM554.09,134.12c-.77.36-1.63.4-2.43.11-.8-.29-1.43-.87-1.79-1.64-.74-1.59-.05-3.48,1.53-4.22.43-.2.89-.3,1.34-.3,1.2,0,2.34.68,2.88,1.83.74,1.59.05,3.48-1.53,4.22Z'/><path d='M572.4,121.38c-2.38-4.98-6.82-8.81-12.5-10.8-6.45-2.25-13.78-1.77-20.11,1.31l-41.89,20.43-12.31,6s0,0,0,0l-87.38,42.57c-4.71,2.25-8.47,6.63-10.33,12.04-2,5.82-1.62,12.02,1.07,17.41l18.69,38.38c.07.18.15.34.24.5l6.77,13.9c.53,1.09,1.64,1.76,2.82,1.76.19,0,.39-.02.59-.06,7.94-1.51,15.42-3.35,22.93-5.69,7.12,8.46,16.23,14.94,27.13,19.28,10.75,4.28,24.93,6.68,36.3,6.68,6.34,0,11.8-.75,15.3-2.34,5.35-2.43,10-6.38,13.08-11.12,3.6-5.54,4.98-11.96,3.99-18.56-1.76-11.76-8.74-19.68-21.32-24.21-2.23-.8-4.36-1.95-6.42-3.32,6.15-4.27,11.07-8.08,14.55-10.93,1.13-.92,1.47-2.5.84-3.8l-13.86-28.41c3.46-1.99,5.94-5.23,7.03-9.27,1.12-4.13.69-8.64-1.21-12.71-.02-.05-.05-.11-.08-.16l-1.51-2.81,20.6-10.07c1.66-.72,1.96-.46,3.04.48,7.52,6.55,18.11,6.34,24.68,2.76,5.33-2.9,9.14-7.57,10.73-13.15,1.5-5.26.98-10.98-1.46-16.11ZM393.8,194.98c1.32-3.82,3.9-6.89,7.12-8.43l84.59-41.21,17.99,36.9s0,.01,0,.02c0,0,.01.02.01.03l7.23,14.83c-5.86,4.74-11.94,9.19-18.22,13.33-3.51-3.52-6.95-6.71-10.59-8.91-4.16-2.52-11.61-4.96-20.04-4.26-6.73.56-16.45,3.37-24.5,13.57-7.41,9.38-7.95,19.85-6.13,28.51-6.18,1.86-12.4,3.4-18.94,4.71l-17.76-36.49c-1.95-3.91-2.22-8.38-.77-12.6ZM415.16,249.9c6.13-1.27,12-2.75,17.82-4.5,1.21,3.39,2.67,6.28,3.99,8.41-5.83,1.74-11.67,3.19-17.76,4.42l-4.06-8.33ZM530.57,254.03c1.75,11.7-6.16,19.72-13.46,23.04-3.61,1.64-11.36,2.18-20.23,1.41-9.49-.82-19.13-2.96-26.45-5.88-11.25-4.48-20.38-11.42-27.14-20.64-3.79-5.17-12.11-23.11-.96-37.23,6.66-8.43,14.61-10.75,20.1-11.21,6.94-.58,13.1,1.46,16.27,3.38,3.94,2.39,7.96,6.48,12.2,10.82,6.37,6.5,13.59,13.88,22.42,17.06,10.5,3.78,15.82,9.72,17.25,19.24ZM503.83,221.53c-2.33-2.04-4.59-4.27-6.81-6.53,5.68-3.79,11.21-7.83,16.56-12.1l4.11,8.43c-3.53,2.81-8.2,6.34-13.85,10.2ZM507.81,176.77l-16.66-34.17,6.78-3.31,12.81,23.88c2.14,4.67,1.54,10.77-2.93,13.6ZM560.13,145.13c-4.67,2.54-12.2,2.68-17.56-1.99-2.17-1.89-5.02-3.54-9.74-1.47-.04.02-.08.03-.12.05l-20.84,10.19-8.3-15.39,38.96-19c4.84-2.36,10.41-2.73,15.3-1.03,4.09,1.43,7.25,4.12,8.91,7.58,3.28,6.88,2.07,16.32-6.61,21.05Z'/><path d='M489.55,226.3c-1.4-1.46-2.83-3.11-4.21-4.7-3.26-3.76-6.34-7.32-9.49-9.05-1.27-.7-5.87-2.95-11.89-2.79-6.19.17-11.66,2.9-15.81,7.89-8.84,10.63-4.24,21.3-2.28,25.85.17.4.33.76.45,1.07,4.15,10.35,17.73,18.4,25.11,21.53,8.07,3.42,17.58,5.76,26.78,6.59,1.76.16,3.44.24,5.03.24,7.2,0,12.65-1.62,16.25-4.84,3.17-2.84,4.83-6.77,4.94-11.7.23-10.88-11.73-15.91-16.23-17.8-5.7-2.4-15.66-9.17-18.65-12.29ZM518.15,256.26c-.07,3.16-1,5.5-2.85,7.15-3,2.68-8.72,3.73-16.53,3.03-8.57-.77-17.41-2.94-24.9-6.12-6.03-2.56-18.34-9.63-21.73-18.09-.14-.36-.32-.77-.51-1.22-1.88-4.37-5.04-11.69,1.34-19.36,8.19-9.85,19.39-3.87,19.86-3.61,2.16,1.19,5.01,4.47,7.76,7.65,1.43,1.65,2.91,3.36,4.42,4.94,3.84,4.01,14.7,11.19,20.75,13.74,8.66,3.64,12.48,7.3,12.39,11.88Z'/><path d='M464.93,222.12c-5.2,0-9.44,4.23-9.44,9.44s4.23,9.44,9.44,9.44,9.44-4.23,9.44-9.44-4.23-9.44-9.44-9.44ZM464.93,234.72c-1.74,0-3.16-1.42-3.16-3.16s1.42-3.16,3.16-3.16,3.16,1.42,3.16,3.16-1.42,3.16-3.16,3.16Z'/>"],
  "frescos-2": ["369 87 213 213", "<path d='M569.13,193.62c4.4-4.19,11.37-12.72,11.37-24.72,0-1.73-1.4-3.14-3.14-3.14-16.93,0-29.22,3.95-41.62,23.95-7.58-9.47-17.14-17.55-27.79-23.49-8.53-20.96-27.97-31.92-42.88-31.92-12.38,0-19.39.04-19.46.04-.83,0-1.62.34-2.2.92l-12.55,12.56c-.59.59-.92,1.39-.92,2.22v5.73c-12.93,2.73-24.71,7.67-35.21,14.81-8.91,6.05-16.58,13.53-22.18,21.61-.4.58-.58,1.25-.55,1.91-.04.71.15,1.43.6,2.04,8.05,10.94,18.29,19.78,30.44,26.27,13.95,7.45,30.08,11.54,48,12.19l27.33,18.52c.53.36,1.14.54,1.76.54.5,0,1.01-.12,1.47-.37,1.03-.54,1.67-1.61,1.67-2.77v-19.18c9-2.27,17.61-5.67,25.58-10.14,10.94-6.14,20.27-14.08,26.21-22.22.06.13.12.25.19.38,12.83,21.13,25.55,22.77,42.13,22.79h0c1.71,0,3.11-1.38,3.14-3.09.19-12.7-7.31-21.56-11.39-25.43ZM574.01,172.1c-1.37,10.07-8.84,16.82-11.22,18.74h-20.32c9.62-14.57,18.63-18.25,31.54-18.74ZM436.22,151.34l10.72-10.73c2.55-.01,8.82-.03,18.13-.03s24.4,5.77,33.64,21.12c-13.18-5.6-27.87-8.43-43.82-8.43-6.45,0-12.67.46-18.67,1.37v-3.29ZM378.92,194.09c5.37-7.19,18.84-21.98,43.03-29.67,3.04,5.44,7.95,16.25,8,29.5.05,13.47-4.81,23.39-7.72,29.32-.06.12-.12.24-.18.36-21.04-6.5-34.63-18.53-43.13-29.51ZM477,244.61l-14.87-10.08c5.03-.27,10-.87,14.87-1.8v11.88ZM456.1,228.41c-1.17,0-2.33-.02-3.47-.05-.36-.08-.74-.09-1.1-.03-8.57-.29-16.32-1.37-23.32-3.05,3.17-6.49,8.06-16.99,8.01-31.39-.05-13.65-4.73-24.91-8.08-31.22,7.89-1.95,16.78-3.13,26.75-3.13,41.97,0,65.36,20.8,76.11,34.29-9.8,14.52-36.67,34.58-74.9,34.58ZM541.22,197.08c.12.01.24.02.37.02h.76s.09,0,.13,0h21.16c2.32,1.97,9.33,8.69,10.46,18.72-13.35-.26-22.74-2.57-32.87-18.75Z'/><path d='M481.57,191.18l-30.36-15.63c-1.11-.57-2.46-.43-3.42.36-.97.79-1.37,2.08-1.03,3.28,2.59,9.1,2.56,18.55-.08,29.74-.28,1.19.16,2.44,1.12,3.19.56.44,1.25.67,1.93.67.49,0,.98-.12,1.44-.35l30.4-15.68c1.04-.54,1.7-1.61,1.7-2.79s-.66-2.25-1.7-2.79ZM454.06,203.89c1.09-6.97,1.16-13.5.19-19.72l19.03,9.8-19.23,9.92Z'/><circle cx='414.26' cy='187.7' r='3.13'/>"],
  "elaborados": ["382 121 168 168", "<path d='M544.87,205.42c3.52-4.94,4.07-13.1,1.76-26.46-2.89-16.75-13.33-29.56-21.59-37.36-9.22-8.71-24.37-15.64-37.69-17.25-11.19-1.35-19.71,1.26-24.15,7.12-5.29-.84-22.78-3.11-32.75,1.52-7.28,3.38-10.64,5.26-12.65,8.15-1.21,1.74-1.71,3.55-1.9,5.78-2.26.98-7.33,3.29-12.7,6.54-9.94,6.01-15.81,12.13-17.45,18.18-1.6,5.91-.93,10.87,2,14.72,4.81,6.33,15.36,9.43,33.13,9.71,1.02,1.6,2.25,2.98,3.75,4.1,6.36,4.77,16.15,7.27,20.82,8.24-.06,1.15.02,1.75.12,2.21.43,1.86,1.87,4.82,9.23,11.29,3.42,3,6.68,5.48,7.44,6.06.76.72,2.77,2.27,6.18,2.74,1.43,2.99,4.35,9.14,6.02,12.94,1.45,3.32,4.14,6.05,7.77,8.05,0,.09,0,.19,0,.28.1,1.2,2.56,29.38,19.2,34.53,1.19.37,2.39.55,3.6.55,6.56,0,13.42-5.41,20.45-16.13,4.6-7.01,7.95-14.29,9.17-17.08,6.91-3.02,11.22-9.75,12.63-19.9,2.11-15.28-1.79-24.97-3.08-27.66.23-.27.46-.56.67-.86ZM392.74,182.56c-1.71-2.25-2.02-5.29-.94-9.28,2.12-7.82,15.87-15.67,24.08-19.49.04,1.63.09,3.45.09,5.56,0,.9,0,1.81,0,2.71-.02,10.24-.03,20.12,2.14,27.66-13.6-.49-22.13-2.89-25.37-7.16ZM428.39,195.15c-6.2-4.65-6.17-19.1-6.15-33.08,0-.91,0-1.81,0-2.72,0-2.41-.06-4.44-.11-6.23-.13-4.82-.15-7.01.81-8.4,1.15-1.66,4.32-3.33,10.14-6.04,7.45-3.46,21.12-2.13,27.31-1.28-.06.23-.12.47-.17.71-.65,3.08-2,8.96-3.57,15.76-2.39,10.37-5.36,23.27-7.65,34.11-1.36,6.42-2.22,10.94-2.77,14.18-4.33-.94-12.7-3.14-17.85-7.01ZM466.16,223.06c-7.18-5.35-13.88-11.75-14.46-13.79-.37-4.3,7.35-37.83,11.08-53.99,1.64-7.12,2.94-12.74,3.6-15.88,2.08-9.91,14.84-9.47,20.23-8.82,12.1,1.46,25.82,7.72,34.14,15.58,7.56,7.14,17.12,18.81,19.72,33.87,1.94,11.27,1.72,18.38-.69,21.75-1.66,2.33-4.52,2.95-8.68,3.62-9.58,1.55-45.16,13.88-54.56,17.76-2.17.9-3.92,1.28-5.32,1.39-.51-.13-1.05-.14-1.58,0-1.86-.16-2.77-.87-2.98-1.05-.16-.22-.24-.26-.48-.44ZM503.27,280.51c-9.26-2.87-13.28-18-14.48-26.26,2.88.75,6.06,1.17,9.5,1.24,7.57.15,13.79.18,19.03.18,1.54,0,2.99,0,4.37,0,1.2,0,2.34,0,3.42,0,.62,0,1.23-.02,1.83-.06-5.64,11.54-15.85,27.32-23.66,24.9ZM541.06,233.09c-2.02,14.62-10.07,16.32-15.95,16.32-1.08,0-2.22,0-3.43,0-6.03.01-13.53.02-23.26-.18-10.93-.22-16.59-4.33-18.24-8.1-1.37-3.12-3.5-7.65-5.04-10.9,1.17-.29,2.43-.7,3.78-1.26,10.1-4.18,44.61-15.98,53.16-17.37,2.15-.35,4.57-.74,6.86-1.66,1.23,3.01,3.78,11.06,2.11,23.15Z'/><path d='M499.49,147.13c11.76,6.07,19.82,12.55,26.21,27.71,1.78,4.23,3.36,11.34,3.32,14.91-.02,1.73,1.36,3.15,3.1,3.18.01,0,.03,0,.04,0,1.71,0,3.11-1.38,3.14-3.1.06-4.87-1.92-12.94-3.81-17.43-7.1-16.84-16.4-24.29-29.11-30.85-1.54-.79-3.43-.19-4.23,1.35-.79,1.54-.19,3.43,1.35,4.23Z'/>"],
  "salon": ["380 108 193 193", "<path d='M477.16,229.67h55.31c3.79,0,6.87-3.08,6.87-6.87v-61.53c0-3.79-3.08-6.87-6.87-6.87h-55.31c-3.79,0-6.87,3.08-6.87,6.87v61.53c0,3.79,3.08,6.87,6.87,6.87ZM520.56,160.67h11.92c.32,0,.6.27.6.6v61.53c0,.32-.27.6-.6.6h-11.92v-62.72ZM495.47,160.67h18.82v62.72h-18.82v-62.72ZM476.57,161.27c0-.32.27-.6.6-.6h12.03v62.72h-12.03c-.32,0-.6-.27-.6-.6v-61.53Z'/><path d='M561.32,242.16h-113.61l8.16-47.79c.68-3.97.66-7.99-.05-11.95l-7.26-40.62c.85-.05,1.66-.44,2.21-1.1.6-.7.85-1.63.7-2.54l-3.14-18.81c-.25-1.51-1.56-2.62-3.09-2.62h-.01c-.35,0-34.78.12-48.47,0-.28,0-.57-.01-.88-.02-.32-.01-.67-.02-1.03-.03-.11,0-.21,0-.32,0-.04,0-.07,0-.11,0-2.56,0-5.96.33-8.55,2.84-2.21,2.14-3.33,5.42-3.32,9.74,0,6.15,1.46,9.98,4.46,11.71,1.02.59,2.16.88,3.37.88.47,0,.95-.05,1.43-.14v.02c.95-.17,1.95-.52,2.99-1.05.01,0,.02-.01.03-.02.21-.11.43-.22.64-.35,2.08-1.21,6.2-2.2,8.2-.84,3.81,2.59,9.09,3.02,13.44,1.1,3.32-1.47,6-2.49,7.79-1.28,1.58,1.07,3.15,1.68,4.55,2.04l7.54,42.18c.58,3.25.59,6.54.04,9.79l-8.35,48.89c-4.8.47-8.57,4.53-8.57,9.45v18.66c0,5.24,4.26,9.5,9.5,9.5h4.09c2.57,7.35,9.57,12.63,17.79,12.63s15.21-5.28,17.79-12.63h54.6c1.45,7.11,7.75,12.48,15.29,12.48s13.84-5.37,15.29-12.48h6.86c5.24,0,9.5-4.26,9.5-9.5v-18.66c0-5.24-4.26-9.5-9.5-9.5ZM433.83,135.55h-.08c-.85.02-3.11.07-5.33-1.44-4.81-3.25-10.24-.84-13.83.74-1.92.85-5.04,1.03-7.38-.55-4.67-3.17-11.44-1.38-14.86.6,0,0,0,0,0,0-1.25.72-2.02.74-2.19.64-.37-.21-1.31-1.75-1.32-6.27,0-1.76.25-4.1,1.42-5.24.41-.4.96-.65,1.57-.81v.1c.72-.28,1.62-.35,2.54-.36.05,0,.09,0,.14,0,.16,0,.32,0,.49,0,.11,0,.23,0,.34,0,.01,0,.02,0,.04,0,.11,0,.22,0,.33,0,.36.01.7.02,1.02.02,11.49.1,37.49.04,45.88,0l2.09,12.53h-10.79s-.04,0-.06,0ZM443.22,194.38c.68-3.97.66-7.99-.05-11.95l-7.26-40.61h6.28s7.45,41.71,7.45,41.71c.58,3.24.59,6.54.04,9.79l-8.34,48.84h-6.29l8.16-47.79ZM451.5,286.18c-6.93,0-12.57-5.64-12.57-12.57s5.64-12.57,12.57-12.57,12.57,5.64,12.57,12.57-5.64,12.57-12.57,12.57ZM539.18,286.03c-5.14,0-9.33-4.18-9.33-9.33s4.18-9.33,9.33-9.33,9.33,4.18,9.33,9.33-4.18,9.33-9.33,9.33ZM564.55,270.32c0,1.78-1.45,3.23-3.23,3.23h-6.86c-1.46-7.09-7.76-12.44-15.28-12.44s-13.81,5.35-15.28,12.44h-53.55c-.03-10.37-8.47-18.79-18.84-18.79s-18.81,8.42-18.84,18.79h-3.04c-1.78,0-3.23-1.45-3.23-3.23v-18.66c0-1.78,1.45-3.23,3.23-3.23h131.7c1.78,0,3.23,1.45,3.23,3.23v18.66Z'/>"],
  "mantenimiento": ["386 114 180 180", "<path d='M476.64,166.83c-20.8,0-37.72,16.92-37.72,37.72s16.92,37.72,37.72,37.72,37.72-16.92,37.72-37.72-16.92-37.72-37.72-37.72ZM476.64,236c-17.34,0-31.45-14.11-31.45-31.45s14.11-31.45,31.45-31.45,31.45,14.11,31.45,31.45-14.11,31.45-31.45,31.45Z'/><path d='M556.62,186.04h-10.82c-.64,0-1.22-.4-1.44-.99l-4.44-11.62c-.22-.56-.08-1.21.34-1.64l8.03-8.15c3-3.05,3.02-7.84.05-10.92l-17.58-18.21c-2.94-3.04-7.7-3.21-10.85-.39l-9.33,8.38c-.44.4-1.06.51-1.61.29l-11.56-4.63c-.59-.24-.97-.8-.97-1.44v-11.95c0-4.31-3.51-7.82-7.82-7.82h-23.94c-4.31,0-7.82,3.51-7.82,7.82v11.95c0,.64-.38,1.2-.97,1.44l-11.56,4.63c-.55.22-1.17.11-1.61-.29l-9.33-8.38c-3.15-2.83-7.91-2.66-10.85.39l-17.58,18.21c-2.97,3.08-2.94,7.87.05,10.92l8.03,8.15c.42.43.56,1.07.34,1.64l-4.44,11.62c-.23.59-.81.99-1.44.99h-10.82c-4.31,0-7.82,3.51-7.82,7.82v21.54c0,4.31,3.51,7.82,7.82,7.82h10.82c.64,0,1.22.4,1.44.99l4.44,11.62c.22.56.08,1.21-.34,1.64l-8.03,8.15c-3,3.05-3.02,7.84-.05,10.92l17.58,18.21c2.94,3.04,7.7,3.21,10.85.39l9.33-8.38c.44-.4,1.06-.51,1.61-.29l11.56,4.63c.59.24.97.8.97,1.44v11.95c0,4.31,3.51,7.82,7.82,7.82h23.94c4.31,0,7.82-3.51,7.82-7.82v-11.95c0-.64.38-1.2.97-1.44l11.56-4.63c.55-.22,1.17-.11,1.61.29l9.33,8.38c3.15,2.83,7.91,2.66,10.85-.39l17.58-18.21c2.97-3.08,2.94-7.87-.05-10.92l-8.03-8.15c-.42-.43-.56-1.07-.34-1.64l4.44-11.62c.23-.59.81-.99,1.44-.99h10.82c4.31,0,7.82-3.51,7.82-7.82v-21.54c0-4.31-3.51-7.82-7.82-7.82ZM558.16,215.41c0,.85-.69,1.55-1.55,1.55h-10.82c-3.22,0-6.15,2.02-7.3,5.03l-4.44,11.62c-1.09,2.85-.41,6.1,1.73,8.28l8.03,8.15c.59.6.6,1.55.01,2.16l-17.58,18.21c-.58.6-1.52.64-2.15.08l-9.33-8.38c-2.23-2-5.35-2.56-8.13-1.44l-11.56,4.63c-2.99,1.19-4.91,4.04-4.91,7.26v11.95c0,.85-.69,1.55-1.55,1.55h-23.94c-.85,0-1.55-.69-1.55-1.55v-11.95c0-3.22-1.93-6.06-4.91-7.26l-11.56-4.63c-2.78-1.11-5.9-.56-8.13,1.44l-9.33,8.38c-.62.56-1.56.52-2.15-.08l-17.58-18.21c-.59-.61-.58-1.56.01-2.16l8.03-8.15c2.14-2.18,2.82-5.43,1.73-8.28l-4.44-11.62c-1.15-3.01-4.08-5.03-7.3-5.03h-10.82c-.85,0-1.55-.69-1.55-1.55v-21.54c0-.85.69-1.55,1.55-1.55h10.82c3.22,0,6.15-2.02,7.3-5.03l4.44-11.62c1.09-2.85.41-6.1-1.73-8.28l-8.03-8.15c-.59-.6-.6-1.55-.01-2.16l17.58-18.21c.58-.6,1.52-.64,2.15-.08l9.33,8.38c2.23,2,5.35,2.56,8.13,1.44l11.56-4.63c2.99-1.19,4.91-4.04,4.91-7.26v-11.95c0-.85.69-1.55,1.55-1.55h23.94c.85,0,1.55.69,1.55,1.55v11.95c0,3.22,1.93,6.06,4.91,7.26l11.56,4.63c2.78,1.11,5.9.56,8.13-1.44l9.33-8.38c.62-.56,1.56-.53,2.15.08l17.58,18.21c.59.61.58,1.56-.01,2.16l-8.03,8.15c-2.14,2.18-2.82,5.43-1.73,8.28l4.44,11.62c1.15,3.01,4.08,5.03,7.3,5.03h10.82c.85,0,1.55.69,1.55,1.55v21.54Z'/>"],
  "coto-digital": ["382 108 193 193", "<path d='M560.31,129.24h-163.48c-6.79,0-12.31,5.52-12.31,12.31v126c0,6.79,5.52,12.31,12.31,12.31h163.48c6.79,0,12.31-5.52,12.31-12.31v-126c0-6.79-5.52-12.31-12.31-12.31ZM396.83,135.51h163.48c3.33,0,6.04,2.71,6.04,6.04v12.83h-175.56v-12.83c0-3.33,2.71-6.04,6.04-6.04ZM560.31,273.58h-163.48c-3.33,0-6.04-2.71-6.04-6.04v-106.9h175.56v106.9c0,3.33-2.71,6.04-6.04,6.04Z'/><path d='M400.08,148.09h25.16c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-25.16c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14Z'/><path d='M437.84,148.08h25.12c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-25.12c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14Z'/><circle cx='556.98' cy='144.95' r='3.14'/><circle cx='544.44' cy='144.95' r='3.14'/><circle cx='531.89' cy='144.95' r='3.14'/><path d='M538.26,185.72h-70.72s-2.37-12.92-2.37-12.92c0-.04-.01-.07-.02-.11-.75-3.4-3.71-5.78-7.19-5.78h-7.64s0,0,0,0c-1.73,0-3.14,1.4-3.14,3.13,0,1.73,1.4,3.14,3.13,3.14h7.63c.5,0,.93.35,1.06.82l6.07,33.06c-.04.21-.07.43-.07.65,0,.62.18,1.2.5,1.69l2.58,14.03c-4.62.55-8.33,4.6-8.33,9.34,0,5.1,4.31,9.41,9.41,9.41h3.68c-.35.99-.55,2.05-.55,3.16,0,5.2,4.23,9.44,9.44,9.44s9.44-4.23,9.44-9.44c0-1.11-.19-2.17-.55-3.16h13.45c-.35.99-.54,2.05-.54,3.15,0,5.2,4.23,9.42,9.42,9.42s9.42-4.23,9.42-9.42c0-1.11-.19-2.17-.54-3.15h3.78c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-56.46c-1.58,0-3.14-1.55-3.14-3.14s1.55-3.13,3.14-3.13h62.68c1.53,0,2.83-1.1,3.09-2.61l6.42-37.65c.16-.91-.1-1.84-.69-2.55s-1.47-1.11-2.4-1.11ZM484.9,245.35c0,1.74-1.42,3.16-3.16,3.16s-3.16-1.42-3.16-3.16,1.42-3.16,3.16-3.16,3.16,1.42,3.16,3.16ZM516.11,245.34c0,1.74-1.41,3.15-3.15,3.15s-3.15-1.41-3.15-3.15,1.41-3.15,3.15-3.15,3.15,1.41,3.15,3.15ZM532.4,204.59h-11.1l1.33-12.59h11.92s-2.15,12.59-2.15,12.59ZM503.66,223.37v-12.52h10.67l-1.32,12.52h-9.35ZM474.45,223.37l-2.3-12.52h8.49l1.35,12.52h-7.55ZM488.3,223.33l-1.35-12.47h10.43v12.52h-9.08s0-.03,0-.04ZM486.28,204.59l-1.36-12.58h12.47s0,12.58,0,12.58h-11.11ZM503.66,204.59v-12.58h12.67s-1.33,12.58-1.33,12.58h-11.33ZM478.6,192.01l1.36,12.58h-8.96l-2.31-12.58h9.91ZM519.31,223.37l1.32-12.52h10.7l-2.13,12.52h-9.89Z'/><path d='M425.23,198.28h25.09c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-25.09c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14Z'/><path d='M447.25,207.69c0-1.73-1.4-3.14-3.14-3.14h-31.41c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h31.41c1.73,0,3.14-1.4,3.14-3.14Z'/><path d='M453.48,217.1h-21.96c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h21.96c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/>"],
  "flota-propia": ["350 71 249 249", "<path d='M594.63,194.35s-.02-.03-.02-.05l-16.15-32.32c-3.81-7.93-11.98-13.06-20.82-13.06h-42.22v-12.54c0-8.12-6.46-12.5-12.55-12.5h-106.64c-9.13,0-12.54,7.66-12.54,12.49v12.54h-9.37c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h9.37v6.29h-28.23c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h28.23v6.27h-9.37c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h9.37v56.46c0,7.5,6.45,12.54,12.48,12.54h12.94c1.5,10.62,10.65,18.82,21.68,18.82s20.17-8.2,21.68-18.82h75.95c1.5,10.62,10.65,18.82,21.68,18.82s20.17-8.2,21.68-18.82h12.37c7.81,0,12.85-5.5,12.85-14v-30.51c0-3.59-.82-7.19-2.37-10.43ZM389.97,236.74v-56.46h21.92c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-21.92v-6.27h15.67c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-15.67v-6.29h28.15c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-28.15v-12.54c0-.06.07-6.22,6.27-6.22h106.64c2.52,0,6.27,1.66,6.27,6.23v106.63h-56.69c-1.55-10.57-10.67-18.71-21.66-18.71s-20.12,8.14-21.66,18.71h-12.95c-2.54,0-6.21-2.23-6.21-6.27ZM430.79,261.83c-8.62,0-15.63-7.01-15.63-15.63s7.01-15.63,15.63-15.63,15.63,7.01,15.63,15.63-7.01,15.63-15.63,15.63ZM550.1,261.83c-8.62,0-15.63-7.01-15.63-15.63s7.01-15.63,15.63-15.63,15.63,7.01,15.63,15.63-7.01,15.63-15.63,15.63ZM584.15,243.01h-12.39c-1.55-10.57-10.67-18.71-21.66-18.71s-20.12,8.14-21.66,18.71h-13.01v-87.82h42.22c6.45,0,12.4,3.74,15.17,9.52,0,.02.02.03.02.05l16.15,32.32c1.14,2.39,1.74,5.05,1.74,7.7v6.88h-3.06c-5.21,0-9.44,4.24-9.44,9.44s4.24,9.44,9.44,9.44h3.06v4.74c0,2.89-.85,7.73-6.58,7.73ZM590.62,217.93v6.34h-2.96c-1.75,0-3.17-1.42-3.17-3.17s1.42-3.17,3.17-3.17h2.96Z'/><path d='M580.91,197.62c.57-.93.62-2.09.13-3.06l-12.35-24.38c-2.64-5.3-8.32-8.72-14.47-8.72h-29.35c-1.73,0-3.13,1.4-3.14,3.13l-.04,31.38c0,.83.33,1.63.92,2.22s1.39.92,2.22.92h53.41c1.09,0,2.1-.57,2.67-1.49ZM527.98,192.84l.03-25.11h26.22c3.79,0,7.26,2.06,8.86,5.27l10.05,19.84h-45.16Z'/><path d='M537.39,205.38h-12.55c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h12.55c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/><path d='M430.73,236.81c-5.15,0-9.34,4.19-9.34,9.34s4.19,9.34,9.34,9.34,9.34-4.19,9.34-9.34-4.19-9.34-9.34-9.34ZM430.73,249.22c-1.69,0-3.07-1.38-3.07-3.07s1.38-3.07,3.07-3.07,3.07,1.38,3.07,3.07-1.38,3.07-3.07,3.07Z'/><path d='M550.03,236.81c-5.15,0-9.34,4.19-9.34,9.34s4.19,9.34,9.34,9.34,9.34-4.19,9.34-9.34-4.19-9.34-9.34-9.34ZM550.03,249.22c-1.69,0-3.07-1.38-3.07-3.07s1.38-3.07,3.07-3.07,3.07,1.38,3.07,3.07-1.38,3.07-3.07,3.07Z'/>"],
  "no-alimentos": ["363 96 199 199", "<path d='M431.92,198.68c-20.76,0-37.64,16.89-37.64,37.65s16.89,37.65,37.64,37.65,37.65-16.89,37.65-37.65-16.89-37.65-37.65-37.65ZM431.92,267.7c-17.3,0-31.37-14.07-31.37-31.37s14.07-31.37,31.37-31.37,31.37,14.07,31.37,31.37-14.07,31.37-31.37,31.37Z'/><path d='M431.92,211.26c-13.81,0-25.04,11.23-25.04,25.04s11.23,25.04,25.04,25.04,25.04-11.23,25.04-25.04-11.23-25.04-25.04-25.04ZM431.92,255.07c-10.35,0-18.77-8.42-18.77-18.77s8.42-18.77,18.77-18.77,18.77,8.42,18.77,18.77-8.42,18.77-18.77,18.77Z'/><path d='M535.52,98.34h-81.85c-5.06,0-9.18,4.12-9.18,9.18v47.18h-53.34c-5.16,0-9.37,4.2-9.37,9.36v119.34c0,5.16,4.2,9.37,9.37,9.37h81.61c.44,0,.87-.03,1.29-.09h61.46c5.14,0,9.33-4.19,9.33-9.33V107.67c0-5.14-4.18-9.33-9.33-9.33ZM453.68,104.62h28.43c-.73,5.44-3.86,6.21-6.62,6.21h-24.72v-3.3c0-1.6,1.3-2.9,2.9-2.9ZM450.77,117.1h24.72c7.51,0,12.12-4.51,12.93-12.48h47.11c1.69,0,3.06,1.37,3.06,3.06v84.7h-56.44v-28.31c0-5.16-4.2-9.36-9.36-9.36h-22v-37.6ZM388.07,173.56h68.95v6.27h-68.95v-6.27ZM463.3,173.56h12.57v6.27h-12.57v-6.27ZM391.16,160.97h81.61c1.7,0,3.09,1.39,3.09,3.09v3.22h-87.79v-3.22c0-1.7,1.39-3.09,3.09-3.09ZM388.07,283.41v-97.31h87.79v97.31c0,1.71-1.39,3.09-3.09,3.09h-81.61c-1.7,0-3.09-1.39-3.09-3.09ZM535.52,286.41h-53.88c.32-.94.5-1.95.5-3v-84.76h56.44v84.71c0,1.69-1.37,3.06-3.06,3.06Z'/>"],
  "administracion": ["378 105 177 177", "<path d='M551.06,175.51c-2.08-2.36-5.08-3.72-8.24-3.72h-1.23v-40.68c0-1.73-1.4-3.14-3.14-3.14h-22.01v-15.71c0-1.73-1.4-3.14-3.14-3.14h-119.08c-1.73,0-3.14,1.4-3.14,3.14v84.63h-.35c-2.75,0-5.39,1.17-7.23,3.2-1.83,2.02-2.72,4.73-2.46,7.44l6.23,62.17c.49,4.98,4.66,8.74,9.69,8.74h135.86c4.88,0,9.03-3.63,9.65-8.44l11.18-85.94c.4-3.09-.55-6.21-2.61-8.55ZM535.32,171.79h-53.05c-4.08,0-7.8,2.23-9.69,5.83,0,.01-.01.03-.02.04l-9.78,19.23h-27.82v-31.32c.06,0,.13,0,.19,0h21.52c5.28,0,9.58-4.3,9.58-9.58v-21.75h69.05v37.54ZM440.64,159.31l19.35-20.87v17.56c0,1.82-1.48,3.31-3.31,3.31h-16.04ZM397.37,115.4h112.8v12.57h-47.66c-.87,0-1.71.36-2.3,1l-30.68,33.09c-.54.58-.84,1.34-.84,2.13v32.69h-31.32v-81.49ZM547.45,183.25l-11.18,85.94c-.22,1.7-1.7,2.98-3.43,2.98h-135.86c-1.79,0-3.27-1.32-3.45-3.08l-6.23-62.17c-.09-.96.21-1.88.86-2.6.67-.74,1.58-1.14,2.58-1.14h73.96c1.18,0,2.26-.66,2.8-1.71l10.64-20.93c.81-1.52,2.39-2.46,4.13-2.46h60.56c1.35,0,2.64.58,3.52,1.59.88,1,1.27,2.28,1.1,3.6Z'/><path d='M516.28,228.28h-37.24c-3.59,0-6.51,2.92-6.51,6.51v18.28c0,3.59,2.92,6.51,6.51,6.51h37.24c3.59,0,6.51-2.92,6.51-6.51v-18.28c0-3.59-2.92-6.51-6.51-6.51ZM516.52,253.08c0,.13-.11.24-.24.24h-37.24c-.13,0-.24-.11-.24-.24v-18.28c0-.13.11-.24.24-.24h37.24c.13,0,.24.11.24.24v18.28Z'/><path d='M481.92,153.02h37.64c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-37.64c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14Z'/><path d='M438.1,134.19c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-25.11c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h25.11Z'/>"],
  "recursos-humanos": ["379 108 180 180", "<path d='M385.16,192.11h46.92s.01,0,.02,0c0,0,0,0,.01,0h.09c1.57,0,2.87-1.16,3.1-2.67,2.71-6.53,7.31-12.01,13.04-15.94.08-.05.15-.1.22-.16,6.09-4.1,13.42-6.46,21.1-6.46s15,2.31,21.09,6.33c.05.04.09.09.14.13.19.15.39.27.59.38,5.82,4.05,10.45,9.69,13.07,16.39,0,0,0,.02.01.03.03.06.05.13.08.19.02.03.03.07.05.1.03.05.06.1.08.15.03.04.05.09.08.13.02.03.05.07.07.1.04.05.07.1.11.15.02.02.04.04.06.07.05.05.1.11.15.16.02.02.04.04.06.05.05.05.11.1.16.15.03.02.06.04.08.06.05.04.1.08.15.11.04.03.09.06.13.08.04.02.08.05.12.07.06.03.11.06.17.09.03.02.06.03.1.05.06.03.12.05.18.07.03.01.07.03.1.04.05.02.11.03.17.05.04.01.09.02.13.03.05,0,.09.02.14.02.06,0,.12.02.18.03.04,0,.07,0,.11,0,.07,0,.14,0,.21.01.01,0,.02,0,.03,0h47.06c.89,0,1.75-.38,2.34-1.05.6-.67.88-1.56.77-2.45-1.05-9.02-4.93-17.09-11.24-23.32-4.1-4.05-9.06-7.08-14.44-8.9,4.2-3.45,6.88-8.68,6.88-14.52,0-10.36-8.43-18.79-18.79-18.79s-18.79,8.43-18.79,18.79c0,5.86,2.7,11.1,6.92,14.55-2.37.81-4.67,1.85-6.86,3.12-4.72-7.32-11.74-12.85-19.66-15.64,4.23-3.45,6.93-8.69,6.93-14.56,0-10.36-8.43-18.79-18.79-18.79s-18.79,8.43-18.79,18.79c0,5.8,2.64,10.98,6.78,14.43-2.14.69-4.21,1.56-6.19,2.61-5.79,3.08-10.5,7.47-13.8,12.81-2-1.14-4.09-2.1-6.24-2.85,4.16-3.46,6.81-8.66,6.81-14.48,0-10.38-8.45-18.83-18.83-18.83s-18.83,8.45-18.83,18.83c0,5.84,2.67,11.06,6.86,14.52-4.35,1.47-8.45,3.71-12.03,6.66-7.75,6.36-12.56,15.46-13.54,25.62-.08.88.21,1.76.8,2.41.59.65,1.44,1.03,2.32,1.03ZM550.85,185.84h-41.28c-2.7-5.96-6.81-11.21-12.07-15.41,6.83-6.97,16.22-10.51,25.7-9.56,13.7,1.37,24.64,11.43,27.65,24.97ZM520.08,129.37c6.9,0,12.51,5.61,12.51,12.51s-5.61,12.51-12.51,12.51-12.51-5.61-12.51-12.51,5.61-12.51,12.51-12.51ZM469.84,116.83c6.9,0,12.51,5.61,12.51,12.51s-5.61,12.51-12.51,12.51-12.51-5.61-12.51-12.51,5.61-12.51,12.51-12.51ZM472.64,148.29c9.42.87,18.24,6.49,23.55,14.84-1.38,1.13-2.69,2.36-3.92,3.69-6.87-4.06-14.63-6.21-22.61-6.21s-15.74,2.22-22.38,6.14c-1.33-1.45-2.76-2.78-4.26-4,5.92-9.71,17.7-15.57,29.61-14.47ZM407.02,141.88c0-6.92,5.63-12.55,12.55-12.55s12.55,5.63,12.55,12.55-5.09,11.99-11.55,12.51c-.63-.01-1.26,0-1.89,0-6.51-.45-11.67-5.89-11.67-12.52ZM399.55,167.9c5.38-4.42,12.14-6.95,19.03-7.22.33.02.66.03.99.03.39,0,.77-.02,1.15-.04.73.02,1.45.07,2.18.14,4.77.48,9.43,2.19,13.57,4.91.28.35.64.65,1.08.86.12.06.24.1.36.14,1.47,1.09,2.87,2.3,4.16,3.64-5.12,4.12-9.29,9.39-12.05,15.48h-41.23c1.45-7.09,5.19-13.37,10.76-17.94Z'/><path d='M557.69,211.41l-.23-9.93c-.04-1.7-1.43-3.06-3.14-3.06h-43.78c-.86,0-1.69.36-2.28.99s-.9,1.48-.85,2.34c.65,10.73-3.03,20.95-10.35,28.76-7.04,7.51-16.74,11.85-26.6,11.9-.06,0-.12,0-.18,0-10.47,0-20.99-4.53-28.17-12.13-4.98-5.28-10.74-14.51-9.86-28.53.05-.86-.25-1.71-.84-2.34-.59-.63-1.42-.99-2.28-.99l-43.9-.08h0c-1.72,0-3.12,1.39-3.14,3.12l-.06,9.78c0,4.25,3.56,7.83,7.78,7.83h13.05c.58-.01,1.1.34,1.31.88l4.37,12.1s.01.04.02.06c.2.52.07,1.1-.31,1.5l-7.8,7.92c-2.95,2.99-2.97,7.71-.05,10.73l17.08,17.7c2.89,2.99,7.57,3.16,10.67.38l9.07-8.14c.4-.36.97-.46,1.47-.26l11.24,4.5c.54.22.89.73.89,1.31v10.67c0,4.24,3.45,7.69,7.69,7.69h24.83c4.24,0,7.69-3.45,7.69-7.69v-10.67c0-.58.35-1.1.89-1.31l11.24-4.5c.5-.2,1.07-.1,1.47.26l9.07,8.14c3.09,2.78,7.78,2.61,10.67-.38l17.08-17.7c2.92-3.02,2.89-7.74-.05-10.73l-7.8-7.92c-.39-.39-.51-.98-.31-1.5,0-.02.02-.04.02-.06l4.3-12.01c.21-.53.74-.89,1.3-.89l10.52.04c4.41,0,8.28-3.59,8.28-7.69,0-.02,0-.05,0-.07ZM549.42,212.9l-10.52-.04c-3.16,0-6.05,1.99-7.18,4.94,0,.02-.02.04-.02.06l-4.31,12.02c-1.05,2.8-.38,5.97,1.72,8.1l7.8,7.92c.54.55.55,1.42,0,1.97l-17.08,17.7c-.53.55-1.39.58-1.96.07l-9.07-8.14c-2.19-1.97-5.26-2.51-7.99-1.42l-11.24,4.5c-2.93,1.17-4.83,3.98-4.83,7.14v10.67c0,.78-.63,1.41-1.41,1.41h-24.83c-.78,0-1.41-.63-1.41-1.41v-10.67c0-3.16-1.9-5.96-4.83-7.14l-11.24-4.5c-.94-.37-1.91-.56-2.87-.56-1.86,0-3.68.68-5.12,1.97l-9.07,8.14c-.57.51-1.43.48-1.96-.07l-17.08-17.7c-.54-.56-.53-1.42,0-1.97l7.8-7.92c2.1-2.13,2.77-5.31,1.71-8.11l-4.37-12.11s-.01-.04-.02-.06c-1.13-2.95-4.02-4.94-7.18-4.94h-13.05c-.76.01-1.5-.76-1.5-1.53l.04-6.64,37.55.07c.02,14.42,6.23,24.15,11.66,29.9,8.34,8.84,20.56,14.09,32.73,14.09.07,0,.14,0,.2,0,11.58-.06,22.93-5.12,31.15-13.88,7.75-8.27,11.99-18.86,12.12-30.1h37.5l.16,6.82c-.02.57-1.07,1.39-2,1.39Z'/><path d='M469.84,179.59c-13.84,0-25.11,11.26-25.11,25.11s11.26,25.11,25.11,25.11,25.11-11.26,25.11-25.11-11.26-25.11-25.11-25.11ZM469.84,223.53c-10.38,0-18.83-8.45-18.83-18.83s8.45-18.83,18.83-18.83,18.83,8.45,18.83,18.83-8.45,18.83-18.83,18.83Z'/>"],
  "gestion-comercial": ["379 99 186 186", "<path d='M563.29,154.65s0-.04,0-.06c0-.02,0-.05,0-.07,0-.07,0-.13-.01-.2,0-.04,0-.09-.02-.13,0-.06-.02-.11-.03-.17-.01-.06-.02-.11-.04-.16-.01-.04-.02-.09-.03-.13-.02-.06-.04-.13-.06-.19,0-.02-.01-.05-.02-.07l-15.68-40.75c-.47-1.21-1.63-2.01-2.93-2.01h-144.25c-1.3,0-2.46.8-2.93,2.01l-15.69,40.75s-.01.05-.02.07c-.02.06-.04.13-.06.19-.01.04-.02.08-.03.13-.01.06-.03.11-.04.17-.01.06-.02.11-.03.16,0,.04-.01.09-.02.13,0,.07,0,.13,0,.2,0,.03,0,.05,0,.08,0,.02,0,.04,0,.06,0,.02,0,.05,0,.07.05,10.45,6.54,19.41,15.69,23.12v86.03c0,5.63,4.04,9.87,9.39,9.87h131.73c5.35,0,9.39-4.24,9.39-9.87v-86.02c9.16-3.71,15.64-12.67,15.7-23.12,0-.02,0-.05,0-.07ZM555.59,151.45h-36.65l-5.3-34.48h28.69l13.26,34.48ZM469.2,116.97v34.48h-37.18l5.37-34.48h31.81ZM507.29,116.97l5.3,34.48h-37.12v-34.48h31.82ZM468.93,157.72c-1.5,8.89-9.24,15.68-18.55,15.68s-17.05-6.79-18.55-15.68h37.09ZM512.84,157.72c-1.5,8.89-9.24,15.68-18.55,15.68s-17.05-6.79-18.55-15.68h37.09ZM402.38,116.97h28.66l-5.37,34.48h-36.57l13.27-34.48ZM387.94,157.72h37.09c-1.5,8.89-9.24,15.68-18.55,15.68s-17.05-6.79-18.55-15.68ZM541.32,263.87c0,1.79-.96,3.6-3.11,3.6h-131.73c-2.15,0-3.11-1.81-3.11-3.6v-84.4c1.02.13,2.07.2,3.12.2,9.44,0,17.67-5.24,21.95-12.96,4.28,7.72,12.51,12.96,21.95,12.96s17.67-5.24,21.96-12.97c4.28,7.72,12.52,12.97,21.96,12.97s17.67-5.24,21.96-12.97c4.28,7.72,12.52,12.97,21.96,12.97,1.05,0,2.09-.07,3.11-.2v84.39ZM538.21,173.4c-9.3,0-17.05-6.79-18.55-15.68h37.09c-1.5,8.89-9.24,15.68-18.55,15.68Z'/><path d='M481.75,208.21c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14-.53-5.37-2.5-8.7c-1.63-2.75-4.65-5.95-10.04-6.87v-3.59c0-1.73-1.4-3.14-3.14-3.14s-3.14,1.4-3.14,3.14v3.6c-3.36.58-6.25,2.11-8.47,4.52-2.63,2.86-4.08,6.78-4.08,11.04,0,7.4,5.4,13.59,12.55,15.01v18.63c-3.94-1.37-6.28-5.23-6.28-8.86,0-1.73-1.4-3.14-3.14-3.14s-3.14,1.4-3.14,3.14c0,6.68,4.72,13.82,12.55,15.34v3.48c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14v-3.49c7.62-1.56,12.54-8.65,12.54-15.33s-4.63-13.95-12.54-15.45v-18.45c6.18,1.84,6.27,9.03,6.27,9.12ZM462.93,208.21c0-3.66,1.71-7.83,6.28-9.13v17.66c-3.65-1.24-6.28-4.59-6.28-8.53ZM481.75,232.99c0,3.54-2.46,7.39-6.27,8.81v-17.78c4.3,1.44,6.27,5.75,6.27,8.98Z'/>"],
  "atencion-al-cliente": ["378 96 199 199", "<path d='M495.43,238.13c6.69-4.49,11.11-12.12,11.11-20.77,0-13.78-11.21-24.99-24.99-24.99s-24.99,11.21-24.99,24.99c0,8.64,4.4,16.26,11.08,20.75-21.52,6.18-35.66,26.18-36.21,45.07-.02.85.29,1.67.89,2.28s1.4.95,2.25.95h93.71c.85,0,1.66-.34,2.25-.95s.91-1.43.89-2.28c-.34-11.75-5.62-23.55-14.49-32.39-6.08-6.06-13.44-10.36-21.48-12.67ZM462.82,217.35c0-10.32,8.4-18.72,18.72-18.72s18.72,8.4,18.72,18.72-8.4,18.72-18.72,18.72-18.72-8.4-18.72-18.72ZM437.93,280.14c2.28-18.77,19.46-37.69,43.57-37.69s41.11,18.92,43.38,37.69h-86.95Z'/><path d='M575.45,166.34c-.36-1.15-1.35-1.99-2.55-2.16l-20.37-2.9-8.63-17.34c-.53-1.07-1.62-1.74-2.81-1.74s-2.28.67-2.81,1.74l-8.63,17.34-20.37,2.9c-1.2.17-2.19,1.01-2.55,2.16-.36,1.15-.03,2.41.85,3.23l14.56,13.61-2.96,18.05c-.18,1.12.26,2.26,1.15,2.97.56.45,1.25.68,1.95.68.41,0,.82-.08,1.21-.24l17.61-7.35,17.63,7.35c1.05.44,2.26.27,3.15-.44.89-.71,1.33-1.85,1.15-2.97l-2.98-18.05,14.56-13.61c.88-.82,1.21-2.08.85-3.23ZM554.53,179.75c-.77.72-1.12,1.77-.95,2.8l2.33,14.12-13.62-5.67c-.77-.32-1.64-.32-2.41,0l-13.6,5.67,2.32-14.12c.17-1.03-.19-2.08-.95-2.8l-11-10.29,15.52-2.21c1.02-.15,1.91-.78,2.37-1.71l6.56-13.18,6.56,13.18c.46.92,1.34,1.56,2.37,1.71l15.52,2.21-11,10.29Z'/><path d='M459.51,145.58l-2.96,18.05c-.18,1.12.26,2.26,1.15,2.97.89.71,2.1.87,3.15.43l17.61-7.35,17.63,7.35c.39.16.8.24,1.21.24.7,0,1.38-.23,1.95-.68.89-.71,1.33-1.85,1.15-2.97l-2.98-18.05,14.56-13.61c.88-.82,1.21-2.08.85-3.23-.36-1.15-1.35-1.99-2.55-2.16l-20.37-2.9-8.63-17.34c-.53-1.07-1.62-1.74-2.81-1.74s-2.28.67-2.81,1.74l-8.63,17.34-20.37,2.9c-1.2.17-2.19,1.01-2.55,2.16-.36,1.15-.03,2.41.85,3.23l14.56,13.62ZM469.53,129.65c1.02-.15,1.91-.78,2.37-1.71l6.56-13.18,6.56,13.18c.46.92,1.34,1.56,2.37,1.71l15.52,2.21-11,10.29c-.77.72-1.12,1.77-.95,2.8l2.33,14.12-13.62-5.67c-.77-.32-1.64-.32-2.41,0l-13.6,5.67,2.32-14.12c.17-1.03-.19-2.08-.95-2.8l-11-10.29,15.52-2.21Z'/><path d='M436.42,204.21c.89-.71,1.33-1.85,1.15-2.97l-2.98-18.05,14.56-13.61c.88-.82,1.21-2.08.85-3.23-.36-1.15-1.35-1.99-2.55-2.16l-20.37-2.9-8.63-17.34c-.53-1.07-1.62-1.74-2.81-1.74s-2.28.67-2.81,1.74l-8.63,17.34-20.37,2.9c-1.2.17-2.19,1.01-2.55,2.16-.36,1.15-.03,2.41.85,3.23l14.56,13.61-2.96,18.05c-.18,1.12.26,2.26,1.15,2.97.56.45,1.25.68,1.95.68.41,0,.82-.08,1.21-.24l17.61-7.35,17.63,7.35c1.05.44,2.26.27,3.15-.44ZM416.84,191c-.77-.32-1.64-.32-2.41,0l-13.6,5.67,2.32-14.12c.17-1.03-.19-2.08-.95-2.8l-11-10.29,15.52-2.21c1.02-.15,1.91-.78,2.37-1.71l6.56-13.18,6.56,13.18c.46.92,1.34,1.56,2.37,1.71l15.52,2.21-11,10.29c-.77.72-1.12,1.77-.95,2.8l2.33,14.12-13.62-5.67Z'/>"],
  "tci": ["380 100 197 197", "<path d='M573.03,158.02c-2.08-2.58-5.02-4.15-8.27-4.43l-15.48-1.35v-11.37c0-6.8-5.5-12.33-12.25-12.33h-141.59c-6.74,0-12.44,5.63-12.44,12.29l.14,92.42c0,6.74,5.48,12.22,12.23,12.22h6.78c-.04,6.29,4.78,11.68,11.16,12.23l141.15,12.35c.36.03.72.05,1.08.05,2.86,0,5.61-1,7.84-2.87,2.51-2.1,4.04-5.05,4.33-8.29l8.05-91.99c.28-3.24-.68-6.41-2.72-8.93ZM389.18,153.21h153.56c.13,0,.26-.01.39-.03v12.32c-.13-.02-.26-.03-.39-.03h-153.54l-.02-12.27ZM395.44,134.69h141.59c3.31,0,6.1,2.83,6.1,6.18v6.21c-.13-.02-.26-.03-.39-.03h-153.57v-6.23c0-3.27,2.93-6.14,6.27-6.14ZM389.3,233.24l-.09-61.61h153.53c.13,0,.26-.01.39-.03v61.64c0,3.35-2.72,6.07-6.07,6.07h-141.69c-3.35,0-6.07-2.72-6.07-6.07ZM569.62,166.42l-8.05,91.99c-.14,1.6-.9,3.06-2.15,4.11-1.25,1.05-2.82,1.55-4.43,1.4l-141.15-12.35c-3.18-.28-5.57-2.97-5.54-6.1h128.75c6.74,0,12.23-5.48,12.23-12.22v-74.83l14.94,1.3c1.57.14,2.99.91,4.01,2.17,1.03,1.28,1.52,2.89,1.38,4.53Z'/><path d='M460,196.27h-55.26c-1.7,0-3.08,1.38-3.08,3.08s1.38,3.08,3.08,3.08h55.26c1.7,0,3.08-1.38,3.08-3.08s-1.38-3.08-3.08-3.08Z'/><path d='M460,208.58h-55.26c-1.7,0-3.08,1.38-3.08,3.08s1.38,3.08,3.08,3.08h55.26c1.7,0,3.08-1.38,3.08-3.08s-1.38-3.08-3.08-3.08Z'/><path d='M524.44,196.27h-42.65c-3.52,0-6.37,2.86-6.37,6.37v18.03c0,3.51,2.86,6.37,6.37,6.37h42.65c3.51,0,6.37-2.86,6.37-6.37v-18.03c0-3.52-2.86-6.37-6.37-6.37ZM524.66,220.67c0,.12-.1.22-.22.22h-42.65c-.12,0-.22-.1-.22-.22v-18.03c0-.12.1-.22.22-.22h42.65c.12,0,.22.1.22.22v18.03Z'/>"],
  "seguridad": ["351 68 230 230", "<path d='M504.53,120.99v-12.62c0-3.41-2.78-6.19-6.19-6.19h-3.31l.03-28.2c0-1.73-1.4-3.14-3.13-3.14h0c-1.73,0-3.13,1.4-3.14,3.13l-.03,28.21h-3.17c-3.41,0-6.19,2.78-6.19,6.19v12.61h-25.08v-6.26c0-6.91-5.62-12.54-12.54-12.54s-12.54,5.62-12.54,12.54v6.27c-6.97.09-12.62,5.78-12.62,12.77v81.95c0,6.4,2.84,10.06,4.92,12.74.38.49.74.96,1.03,1.38.44.63.92,1.27,1.42,1.94,2.4,3.18,5.12,6.79,5.12,12.18l.04,40.12c0,7.55,6.51,12.63,12.59,12.63l25.07-.04,25.1.04c2.81,0,5.87-1.16,8.18-3.11,2.83-2.38,4.38-5.74,4.38-9.47l.04-40.17c0-5.38,2.72-8.99,5.12-12.18.51-.67.99-1.31,1.42-1.94.29-.42.65-.89,1.03-1.38,2.08-2.68,4.92-6.35,4.92-12.74v-82c0-6.94-5.58-12.59-12.49-12.72ZM485.67,108.45h12.59v12.53h-12.59v-12.53ZM435.52,114.72c0-3.45,2.81-6.26,6.26-6.26s6.26,2.81,6.26,6.26v6.26h-12.53v-6.26ZM510.75,215.71c0,4.25-1.83,6.61-3.6,8.9-.43.56-.85,1.09-1.23,1.65-.37.53-.81,1.12-1.28,1.74-2.69,3.57-6.38,8.47-6.38,15.95l-.04,40.17c0,4.46-4.1,6.31-6.29,6.31l-21.59-.03c-.06,0-.13,0-.19,0h-3.32s-3.32,0-3.32,0h0c-.06,0-.13,0-.19,0l-21.56.03c-2.65,0-6.31-2.21-6.31-6.36l-.04-40.12c0-7.48-3.69-12.38-6.38-15.95-.47-.62-.91-1.21-1.28-1.74-.39-.56-.8-1.09-1.23-1.65-1.77-2.29-3.6-4.65-3.6-8.9v-81.95c0-3.59,2.92-6.51,6.51-6.51h74.89c3.56,0,6.45,2.89,6.45,6.45v82Z'/><path d='M488.74,221.39h-43.5c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h43.5c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/><path d='M488.74,233.93h-43.5c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h43.5c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/><path d='M488.74,246.48h-43.5c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h43.5c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/><path d='M460.55,196.29c0-6.91-5.62-12.54-12.54-12.54s-12.54,5.62-12.54,12.54,5.62,12.54,12.54,12.54,12.54-5.62,12.54-12.54ZM441.75,196.29c0-3.45,2.81-6.26,6.26-6.26s6.26,2.81,6.26,6.26-2.81,6.26-6.26,6.26-6.26-2.81-6.26-6.26Z'/><path d='M485.75,183.76c-6.91,0-12.54,5.62-12.54,12.54s5.62,12.54,12.54,12.54,12.54-5.62,12.54-12.54-5.62-12.54-12.54-12.54ZM485.75,202.56c-3.45,0-6.26-2.81-6.26-6.26s2.81-6.26,6.26-6.26,6.26,2.81,6.26,6.26-2.81,6.26-6.26,6.26Z'/><path d='M441.66,171.2h50.33c3.4,0,6.17-2.77,6.17-6.17v-18.99c0-3.4-2.77-6.17-6.17-6.17h-50.33c-3.4,0-6.17,2.77-6.17,6.17v18.99c0,3.4,2.77,6.17,6.17,6.17ZM441.77,146.14h50.13v18.79h-50.13v-18.79Z'/>"],
  "sistemas": ["380 96 193 193", "<path d='M530.49,123.6c-8.69,0-15.76,7.07-15.76,15.76s7.07,15.76,15.76,15.76,15.76-7.07,15.76-15.76-7.07-15.76-15.76-15.76ZM530.49,148.86c-5.23,0-9.49-4.26-9.49-9.49s4.26-9.49,9.49-9.49,9.49,4.26,9.49,9.49-4.26,9.49-9.49,9.49Z'/><path d='M565.98,129.37h-4.07l-1.47-3.84,3.08-3.13c2-2.03,2.02-5.23.04-7.28l-7.8-8.08c-1.96-2.03-5.14-2.14-7.24-.26l-3.65,3.28-3.86-1.54v-4.59c0-2.88-2.34-5.21-5.21-5.21h-10.63c-2.88,0-5.21,2.34-5.21,5.21v4.59l-3.86,1.54-3.65-3.28c-2.1-1.89-5.28-1.77-7.24.26l-7.8,8.08c-1.98,2.05-1.96,5.25.04,7.28l3.08,3.13-1.47,3.84h-4.07c-2.88,0-5.21,2.34-5.21,5.21v9.56c0,2.88,2.34,5.21,5.21,5.21h4.07l1.47,3.84-3.09,3.13c-2,2.03-2.02,5.23-.04,7.28l7.8,8.08c1.96,2.03,5.14,2.14,7.24.26l3.65-3.28,3.86,1.54v4.59c0,2.88,2.34,5.21,5.21,5.21h10.63c2.88,0,5.21-2.34,5.21-5.21v-4.59l3.86-1.54,3.65,3.28c2.1,1.89,5.28,1.77,7.24-.26l7.8-8.08c1.98-2.05,1.96-5.25-.04-7.28l-3.08-3.13,1.47-3.84h4.07c2.88,0,5.21-2.34,5.21-5.21v-9.56c0-2.88-2.34-5.21-5.21-5.21ZM564.93,143.09h-3.74c-2.15,0-4.1,1.35-4.87,3.35l-1.97,5.16c-.73,1.9-.27,4.07,1.16,5.52l2.84,2.88-6.38,6.61-3.38-3.04c-1.49-1.34-3.57-1.7-5.42-.96l-5.13,2.05c-1.99.8-3.28,2.7-3.28,4.84v4.24h-8.51v-4.24c0-2.14-1.29-4.05-3.28-4.84l-5.13-2.05c-1.86-.74-3.93-.37-5.42.96l-3.38,3.04-6.38-6.61,2.84-2.88c1.43-1.45,1.88-3.62,1.15-5.52l-1.97-5.16c-.77-2-2.72-3.35-4.87-3.35h-3.74v-7.45h3.74c2.15,0,4.1-1.35,4.87-3.35l1.97-5.16c.73-1.9.27-4.07-1.15-5.52l-2.84-2.88,6.38-6.61,3.38,3.04c1.49,1.34,3.57,1.7,5.42.96l5.13-2.05c1.99-.8,3.28-2.7,3.28-4.84v-4.24h8.51v4.24c0,2.14,1.29,4.04,3.28,4.84l5.13,2.05c1.86.74,3.93.37,5.42-.96l3.38-3.04,6.38,6.61-2.84,2.88c-1.43,1.45-1.88,3.62-1.15,5.52l1.97,5.16c.77,2,2.72,3.35,4.87,3.35h3.74v7.45Z'/><path d='M436.39,180.07c12.08,0,21.9-9.82,21.9-21.9s-9.82-21.9-21.9-21.9-21.9,9.82-21.9,21.9,9.82,21.9,21.9,21.9ZM436.39,142.55c8.62,0,15.63,7.01,15.63,15.63s-7.01,15.63-15.63,15.63-15.63-7.01-15.63-15.63,7.01-15.63,15.63-15.63Z'/><path d='M416.94,196.2l6.43,2.57v6.85c0,3.26,2.65,5.92,5.92,5.92h14.21c3.26,0,5.92-2.65,5.92-5.92v-6.85l6.43-2.57,5.37,4.83c2.38,2.14,5.99,2.01,8.21-.29l10.44-10.81c2.25-2.33,2.23-5.96-.04-8.26l-4.6-4.68,2.47-6.45h6.18c3.26,0,5.92-2.65,5.92-5.92v-12.79c0-3.26-2.65-5.92-5.92-5.92h-6.18l-2.47-6.45,4.6-4.68c2.27-2.3,2.29-5.93.04-8.26l-10.44-10.81c-2.22-2.3-5.83-2.43-8.21-.29l-5.37,4.83-6.43-2.57v-6.85c0-3.26-2.65-5.92-5.92-5.92h-14.21c-3.26,0-5.92,2.65-5.92,5.92v6.85l-6.43,2.57-5.37-4.83c-2.38-2.14-5.99-2.01-8.21.29l-10.44,10.81c-2.25,2.33-2.23,5.96.04,8.26l4.6,4.68-2.47,6.45h-6.18c-3.26,0-5.92,2.65-5.92,5.92v12.79c0,3.26,2.65,5.92,5.92,5.92h6.18l2.47,6.45-4.6,4.68c-2.27,2.3-2.29,5.93-.04,8.26l10.44,10.81c2.22,2.3,5.83,2.43,8.21.29l5.37-4.83ZM397.67,185.81l4.52-4.59c1.62-1.65,2.14-4.11,1.31-6.26l-2.64-6.9c-.87-2.27-3.09-3.8-5.53-3.8h-6.07v-12.08h6.07c2.44,0,4.66-1.53,5.53-3.8l2.64-6.9c.83-2.16.31-4.62-1.31-6.26l-4.52-4.59,9.96-10.31,5.28,4.74c1.69,1.52,4.04,1.93,6.15,1.09l6.86-2.75c2.26-.9,3.72-3.06,3.72-5.49v-6.74h13.5v6.74c0,2.43,1.46,4.59,3.72,5.49l6.86,2.75c2.11.84,4.46.42,6.15-1.09l5.28-4.74,9.96,10.31-4.52,4.59c-1.62,1.65-2.14,4.11-1.31,6.26l2.64,6.9c.87,2.27,3.09,3.8,5.53,3.8h6.07v12.08h-6.07c-2.44,0-4.66,1.53-5.53,3.8l-2.64,6.9c-.83,2.16-.31,4.62,1.31,6.26l4.52,4.59-9.96,10.31-5.28-4.74c-1.69-1.52-4.05-1.93-6.15-1.09l-6.86,2.75c-2.26.9-3.72,3.06-3.72,5.49v6.74h-13.5v-6.74c0-2.43-1.46-4.59-3.72-5.49l-6.86-2.75c-2.11-.84-4.46-.43-6.15,1.09l-5.28,4.74-9.96-10.31Z'/><path d='M555.51,180.08c-1.73,0-3.14,1.4-3.14,3.14v47.11h-137.93v-15.68c0-1.73-1.4-3.14-3.14-3.14s-3.14,1.4-3.14,3.14v37.55c0,5.23,4.26,9.49,9.5,9.49h43.41l-2.36,18.84h-9.69c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h56.24s0,0,0,0c0,0,0,0,0,0h12.58c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-9.8l-2.26-18.84h43.35c5.24,0,9.5-4.26,9.5-9.49v-68.98c0-1.73-1.4-3.14-3.14-3.14ZM501.74,280.53h-36.7l2.36-18.84h32.09l2.26,18.84ZM549.15,255.42h-46.93s0,0,0,0h-84.54c-1.78,0-3.22-1.44-3.22-3.22v-15.6h137.93v15.6c0,1.78-1.45,3.22-3.22,3.22Z'/><path d='M489.71,242.87h-12.55c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h12.55c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/>"],
  "control-de-calidad": ["379 110 191 191", "<path d='M549.75,271.95l-20.34-34.27c2.59-3.23,3.94-7.32,3.74-11.49-.2-4.21,2.1-8.18,5.84-10.12,4.26-2.2,7.42-6.13,8.66-10.76s.47-9.61-2.12-13.65c-2.27-3.55-2.27-8.13,0-11.68,2.59-4.04,3.36-9.02,2.12-13.65-1.24-4.63-4.4-8.56-8.66-10.76-3.74-1.94-6.04-5.91-5.84-10.12.22-4.79-1.59-9.49-4.99-12.88-3.39-3.39-8.09-5.21-12.88-4.99-4.2.2-8.18-2.1-10.12-5.84-2.2-4.26-6.13-7.42-10.76-8.66-4.64-1.24-9.61-.47-13.65,2.12-3.55,2.27-8.13,2.27-11.68,0-4.04-2.59-9.01-3.36-13.65-2.12-4.64,1.24-8.56,4.4-10.76,8.66-1.94,3.74-5.91,6.03-10.12,5.84-4.79-.22-9.49,1.6-12.88,4.99-3.39,3.39-5.21,8.09-4.99,12.88.2,4.21-2.1,8.18-5.84,10.11-4.26,2.2-7.42,6.13-8.66,10.76s-.47,9.61,2.12,13.65c2.27,3.55,2.27,8.13,0,11.68-2.59,4.04-3.36,9.02-2.12,13.65,1.24,4.64,4.4,8.56,8.66,10.76,3.74,1.94,6.04,5.91,5.84,10.12-.19,4.17,1.16,8.26,3.74,11.49l-20.34,34.27c-.65,1.09-.57,2.46.18,3.47.76,1.02,2.05,1.48,3.28,1.17l28.77-7.19,8.24,27.02c.37,1.22,1.44,2.09,2.7,2.21.1,0,.2.01.3.01,1.16,0,2.23-.64,2.77-1.68l20.76-39.44c.68-.32,1.35-.68,1.99-1.09,3.55-2.27,8.13-2.27,11.68,0,.64.41,1.31.77,1.99,1.09l20.76,39.45c.55,1.04,1.62,1.68,2.77,1.68.1,0,.2,0,.3-.01,1.27-.12,2.33-.99,2.7-2.21l8.24-27.04,28.77,7.19c1.23.31,2.52-.15,3.28-1.17.76-1.02.83-2.39.18-3.47ZM444.33,287.3l-6.89-22.58c-.49-1.6-2.14-2.53-3.76-2.13l-24.37,6.09,15.95-26.87c2.8,1.6,6.02,2.4,9.29,2.25,4.21-.19,8.18,2.1,10.12,5.84,2.2,4.26,6.13,7.42,10.76,8.66,1.23.33,2.48.51,3.74.56l-14.83,28.17ZM474.92,248.47c-3.21,0-6.42.9-9.23,2.69-.51.33-1.04.61-1.59.84-.26.06-.52.16-.75.29-2.01.69-4.18.78-6.3.21-2.98-.8-5.4-2.75-6.81-5.48-3.06-5.91-9.33-9.53-15.98-9.23-3.08.14-5.98-.98-8.16-3.16-2.18-2.18-3.3-5.08-3.16-8.16.31-6.65-3.31-12.92-9.23-15.98-2.74-1.42-4.69-3.83-5.48-6.81-.8-2.98-.32-6.05,1.34-8.64,3.59-5.6,3.59-12.85,0-18.45-1.66-2.6-2.14-5.66-1.34-8.64s2.75-5.4,5.48-6.81c5.91-3.06,9.54-9.33,9.23-15.98-.14-3.08.98-5.98,3.16-8.16,2.18-2.18,5.07-3.31,8.16-3.16,6.65.31,12.92-3.31,15.98-9.23,1.42-2.74,3.84-4.69,6.81-5.48,2.98-.8,6.05-.32,8.64,1.34,5.6,3.59,12.85,3.59,18.45,0,2.59-1.66,5.66-2.14,8.64-1.34,2.98.8,5.4,2.75,6.81,5.48,3.06,5.91,9.33,9.54,15.98,9.23,3.08-.15,5.98.98,8.16,3.16,2.18,2.18,3.3,5.08,3.16,8.15-.31,6.65,3.31,12.92,9.23,15.98,2.74,1.42,4.69,3.83,5.48,6.81s.32,6.05-1.34,8.64c-3.59,5.6-3.59,12.85,0,18.45,1.66,2.6,2.14,5.66,1.34,8.64s-2.75,5.4-5.48,6.81c-5.91,3.06-9.54,9.33-9.23,15.98.14,3.08-.98,5.98-3.16,8.15s-5.08,3.3-8.16,3.16c-6.66-.31-12.92,3.31-15.98,9.23-1.42,2.74-3.83,4.69-6.81,5.48-2.12.57-4.29.49-6.3-.21-.24-.13-.49-.23-.76-.29-.54-.24-1.08-.52-1.59-.84-2.8-1.8-6.01-2.69-9.23-2.69ZM516.15,262.6c-1.62-.41-3.27.53-3.76,2.13l-6.89,22.59-14.83-28.19c1.25-.05,2.51-.24,3.74-.56,4.64-1.24,8.56-4.4,10.76-8.66,1.94-3.74,5.91-6.03,10.12-5.84,3.27.15,6.49-.65,9.29-2.25l15.95,26.87-24.37-6.09Z'/><path d='M525.01,185.83c0-27.62-22.47-50.09-50.09-50.09s-50.09,22.47-50.09,50.09,22.47,50.09,50.09,50.09,50.09-22.47,50.09-50.09ZM474.92,229.65c-24.16,0-43.82-19.66-43.82-43.82s19.66-43.82,43.82-43.82,43.82,19.66,43.82,43.82-19.66,43.82-43.82,43.82Z'/><path d='M483.9,166.02l-15.25,15.25-4.1-4.11c-5.32-5.32-12.42-4.23-16.68-.39-2.38,2.14-3.79,5.27-3.88,8.59-.09,3.29,1.16,6.4,3.5,8.74l11.95,11.95c2.88,2.88,5.99,4.35,9.23,4.34.03,0,.06,0,.09,0,3.11-.03,6.17-1.46,8.85-4.15l23.73-23.73c2.11-2.11,3.26-4.97,3.24-8.05-.02-3.29-1.38-6.5-3.74-8.81-4.73-4.72-12.01-4.57-16.94.36ZM496.91,178.09l-23.73,23.73c-1.52,1.52-3.02,2.3-4.47,2.31h-.04c-1.52,0-3.13-.84-4.8-2.51l-11.95-11.95c-1.43-1.43-1.7-3.04-1.67-4.14.04-1.58.72-3.11,1.81-4.09.83-.75,2.35-1.6,4.09-1.6,1.27,0,2.66.46,3.96,1.77l6.31,6.33c.59.59,1.39.92,2.22.92h0c.83,0,1.63-.33,2.22-.92l17.47-17.47c2.77-2.77,6.16-2.27,8.08-.35,0,0,.02.02.03.03,1.17,1.14,1.85,2.74,1.86,4.37,0,1.4-.49,2.67-1.4,3.58Z'/>"],
  "servicio-medico": ["380 101 193 193", "<path d='M495.88,217.1h-6.21v-6.47c0-3.35-2.73-6.08-6.08-6.08h-12.97c-3.35,0-6.08,2.73-6.08,6.08v6.47h-6.22c-3.47,0-6.3,2.83-6.3,6.3v12.48c0,3.47,2.83,6.3,6.3,6.3h6.25v6.49c0,3.36,2.73,6.09,6.09,6.09h12.9c3.36,0,6.09-2.73,6.09-6.09v-6.49h6.21c3.47,0,6.3-2.83,6.3-6.3v-12.48c0-3.47-2.83-6.3-6.3-6.3ZM495.91,235.88s-.01.03-.03.03h-9.34c-1.73,0-3.14,1.4-3.14,3.14v9.44h-12.55v-9.44c0-1.73-1.4-3.14-3.14-3.14h-9.39s-.03-.01-.03-.03v-12.48s.01-.03.03-.03h9.35c1.73,0,3.14-1.4,3.14-3.14v-9.41h12.58v9.41c0,1.73,1.4,3.14,3.14,3.14h9.34s.03.01.03.03v12.48Z'/><path d='M549.27,141.8h-47.05v-9.38c0-5.81-4.88-9.41-9.4-9.41h-31.37c-5.88,0-9.4,4.78-9.4,9.41v9.38h-46.69c-13.96,0-22.31,11.18-22.31,21.98v21.95c0,1.73,1.4,3.14,3.14,3.14h3.11v62.73c0,5.27,2.12,10.66,5.81,14.79,4.15,4.64,9.89,7.19,16.15,7.19h131.73c13.77,0,21.99-11.18,21.99-21.99v-62.73h3.11c.83,0,1.63-.33,2.22-.92.59-.59.92-1.39.92-2.22v-21.95c0-10.62-8.83-21.98-21.97-21.98ZM458.32,132.41c0-1.08.65-3.14,3.12-3.14h31.37c1.3,0,3.13.97,3.13,3.14v9.38h-37.62v-9.38ZM389.33,163.78c0-6.52,4.98-15.71,16.04-15.71h143.9c10.24,0,15.7,9.12,15.7,15.71v18.82h-25.1v-3.3c0-3.39-2.76-6.15-6.15-6.15h-6.53c-3.39,0-6.15,2.76-6.15,6.15v3.3h-87.83v-2.93c0-3.54-2.88-6.43-6.43-6.43h-5.97c-3.54,0-6.43,2.88-6.43,6.43v2.93h-25.06v-18.82ZM533.59,198.22h-6.28v-18.8h6.28v18.8ZM420.66,179.66c0-.08.07-.15.15-.15h5.97c.08,0,.15.07.15.15v18.49c0,.08-.07.15-.15.15h-5.97c-.08,0-.15-.07-.15-.15v-18.49ZM558.71,251.6c0,7.72-5.88,15.71-15.72,15.71h-131.73c-10.24,0-15.69-9.13-15.69-15.71v-62.73h18.82v9.29c0,3.54,2.88,6.42,6.43,6.42h5.97c3.54,0,6.43-2.88,6.43-6.42v-9.28h87.83v9.48c0,3.39,2.76,6.15,6.15,6.15h6.53c3.39,0,6.15-2.76,6.15-6.15v-9.48h18.85v62.73Z'/>"],
  "panol-base-12": ["377 108 189 189", "<path d='M415.33,242.24c-8.68,0-15.74,7.06-15.74,15.74s7.06,15.74,15.74,15.74,15.74-7.06,15.74-15.74-7.06-15.74-15.74-15.74ZM415.33,267.45c-5.22,0-9.47-4.25-9.47-9.47s4.25-9.47,9.47-9.47,9.47,4.25,9.47,9.47-4.25,9.47-9.47,9.47Z'/><path d='M515.76,216.09c-5.89-5.89-8.83-8.01-16.99-10.72-1.52-.5-2.92-1.21-4.21-2.05l24.85-24.83c2.86.75,5.82,1.14,8.81,1.14,19.05,0,34.55-15.5,34.55-34.55,0-4.89-1-9.63-2.98-14.06,0-.01-.01-.03-.02-.04-.15-.38-.38-.74-.69-1.05-1.22-1.23-3.21-1.23-4.44,0l-18.27,18.26h-11.26v-11.23l17.91-17.9c.17-.17.31-.35.43-.54.21-.24.39-.51.52-.81.71-1.58,0-3.44-1.59-4.14-4.44-1.98-9.34-3.03-14.17-3.03-19.05,0-34.55,15.5-34.55,34.55,0,2.98.38,5.92,1.13,8.78l-19.94,19.94c-.24.24-.43.51-.58.8l-6.6-6.6c-1.23-1.22-3.21-1.22-4.44,0l-7.14,7.14-25.11-25.11v-11.21s0-.05,0-.08c0-.07,0-.13,0-.2,0-.05-.01-.09-.02-.14,0-.05-.01-.11-.02-.16,0-.05-.02-.11-.03-.16-.01-.04-.02-.09-.03-.13-.02-.06-.04-.11-.05-.17-.01-.04-.03-.08-.04-.11-.02-.06-.05-.11-.07-.16-.02-.04-.04-.08-.06-.12-.03-.05-.05-.1-.08-.14-.02-.04-.05-.08-.08-.13-.03-.04-.05-.08-.08-.12-.03-.05-.07-.09-.1-.13-.03-.03-.05-.07-.08-.1-.04-.05-.08-.09-.12-.13-.03-.03-.06-.06-.09-.08-.04-.04-.09-.08-.13-.12-.03-.03-.07-.06-.1-.08-.04-.03-.09-.07-.13-.1-.04-.03-.09-.06-.13-.09-.04-.02-.08-.05-.12-.07-.06-.03-.11-.06-.17-.09-.02-.01-.05-.03-.07-.04l-34.48-15.72c-1.19-.54-2.59-.29-3.52.64l-6.17,6.17c-.91.91-1.17,2.3-.65,3.48l15.22,34.55s0,.01,0,.02v.03s.02.02.03.03c.05.12.12.23.18.35.01.02.03.05.04.07.07.11.15.22.23.32.02.03.05.05.07.08.07.08.14.15.22.22.03.02.05.05.08.07.1.08.2.16.31.23.02.02.05.03.07.04.1.06.2.11.3.16.02.01.04.02.07.03.12.05.25.1.38.14.02,0,.04,0,.06.01.11.03.22.05.33.07.04,0,.07.01.11.02.12.02.24.02.36.03.01,0,.02,0,.04,0,0,0,.01,0,.02,0h11.54s25.14,25.07,25.14,25.07l-7.21,7.21c-.59.59-.92,1.39-.92,2.22s.33,1.63.92,2.22c0,0,3.44,3.44,6.49,6.49l-14.4,14.4c-2.83-.74-5.75-1.11-8.7-1.11-19,0-34.46,15.46-34.46,34.46s15.46,34.46,34.46,34.46,34.46-15.46,34.46-34.46c0-2.99-.39-5.94-1.14-8.8l18.59-18.57c2.95,4.42,3.4,6.68,3.8,8.68.43,2.18.88,4.43,3.91,7.45l44.19,44.35c2.39,2.4,5.58,3.73,8.97,3.73h.01c3.39,0,6.57-1.32,8.97-3.71l17.89-17.89c2.39-2.4,3.71-5.58,3.71-8.97s-1.32-6.57-3.71-8.97l-39.21-39.21ZM500.54,156.99s.01-.02.02-.02c.05-.05.09-.1.13-.14.03-.03.06-.06.08-.09.03-.04.06-.08.09-.12.03-.04.06-.09.09-.13.02-.03.04-.06.05-.09.04-.06.07-.12.1-.18.01-.02.02-.04.03-.06.03-.07.07-.14.1-.21,0-.02.02-.05.02-.07.03-.07.05-.14.07-.21.01-.04.02-.09.03-.13.01-.05.03-.1.04-.16.01-.07.02-.13.03-.2,0-.03.01-.06.01-.1,0-.07,0-.14.01-.21,0-.03,0-.06,0-.09,0-.06,0-.12,0-.19,0-.04,0-.08,0-.12,0-.05-.01-.1-.02-.15,0-.06-.02-.11-.03-.17,0-.04-.02-.07-.03-.11-.02-.07-.03-.13-.05-.2,0,0,0-.02,0-.03-.91-2.81-1.37-5.74-1.37-8.72,0-15.59,12.68-28.27,28.27-28.27,2.42,0,4.86.32,7.23.95l-15.7,15.69c-.59.59-.92,1.39-.92,2.22v15.67c0,1.73,1.4,3.14,3.14,3.14h15.7c.83,0,1.63-.33,2.22-.92l15.69-15.68c.62,2.34.93,4.75.93,7.21,0,15.59-12.68,28.27-28.27,28.27-2.99,0-5.93-.46-8.75-1.38-.01,0-.02,0-.03,0-.06-.02-.12-.03-.18-.05-.04-.01-.08-.02-.13-.03-.05,0-.09-.02-.14-.02-.06,0-.12-.02-.17-.03-.03,0-.06,0-.08,0-.07,0-.15-.01-.22-.01-.01,0-.03,0-.04,0-.09,0-.18,0-.26.01,0,0-.02,0-.03,0-.09,0-.18.02-.27.04-.03,0-.05.01-.08.02-.07.02-.14.03-.21.05-.05.01-.09.03-.14.05-.05.02-.09.03-.14.05-.05.02-.11.05-.16.07-.04.02-.08.03-.11.05-.05.02-.09.05-.14.08-.04.02-.08.05-.13.07-.04.02-.07.05-.11.08-.05.04-.1.07-.15.11-.03.02-.05.04-.08.07-.05.05-.11.09-.16.14,0,0-.01.01-.02.02l-26.47,26.44c-5.19-5.85-7.66-13.52-8.24-15.55-.69-2.39-1.75-3.49-3.08-4.82.29-.15.56-.34.8-.58l21.25-21.25ZM417.52,161.68c-.59-.59-1.38-.92-2.21-.92h-10.81s-13.55-30.77-13.55-30.77l3.11-3.11,30.66,13.98v10.49c0,.83.33,1.63.92,2.22l26.02,26.02-8.08,8.08-26.06-25.99ZM415.33,286.18c-15.54,0-28.19-12.65-28.19-28.19s12.65-28.19,28.19-28.19c2.91,0,5.78.44,8.53,1.31.34.11.68.15,1.02.14.03,0,.07,0,.1,0,.8,0,1.61-.31,2.22-.92l15.84-15.84c2.29,1.55,5.79,3.25,8.2,3.89,2.84.75,7.87,3.44,11.97,7.38l-20.25,20.22s-.07.08-.11.12c-.01.01-.02.03-.04.04-.03.03-.06.07-.09.1-.68.8-.94,1.92-.59,3,.91,2.81,1.38,5.75,1.38,8.73,0,15.54-12.65,28.19-28.19,28.19ZM550.53,268.8l-6.65,6.65-38.46-38.46c-1.23-1.22-3.21-1.22-4.44,0-1.22,1.22-1.22,3.21,0,4.44l38.46,38.46-6.8,6.8c-1.21,1.21-2.82,1.88-4.53,1.88h0c-1.71,0-3.32-.67-4.53-1.88l-44.19-44.36c-1.68-1.68-1.83-2.44-2.2-4.25-.49-2.47-1.17-5.85-5.44-11.97-5.47-7.84-14.5-12.61-18.9-13.78-2.43-.64-6.33-2.86-7.06-3.6-1.91-1.92-5.07-5.07-7.19-7.19l19.73-19.73s0,0,0,0,0,0,0,0l7.14-7.14,8.18,8.18.3.29c1.23,1.23,1.35,1.37,1.61,2.24,2.92,10.1,10.03,22.22,21.24,25.94,7.19,2.39,9.3,3.97,14.53,9.2l39.21,39.21c2.5,2.5,2.5,6.56,0,9.06Z'/>"],
  "seguridad-higiene": ["374 103 193 193", "<path d='M552.09,193.16h-6.07c.03-9.28-1.66-18.37-5.03-27.07-3.62-9.34-9.01-17.77-16-25.08-7.01-7.32-15.22-13.08-24.42-17.12-1.56-.68-3.13-1.3-4.71-1.87v-7.09c0-5.24-4.26-9.5-9.5-9.5h-31.44c-5.37,0-9.42,4.08-9.42,9.5v7.08c-1.67.6-3.33,1.26-4.97,1.98-9.16,4.06-17.33,9.83-24.3,17.14-6.96,7.3-12.31,15.73-15.91,25.04-3.35,8.67-5.03,17.73-5,26.99h-6.07c-3.52,0-6.39,2.87-6.39,6.39v12.33c0,3.52,2.87,6.39,6.39,6.39h162.85c3.52,0,6.39-2.87,6.39-6.39v-12.33c0-3.52-2.87-6.39-6.39-6.39ZM420.76,145.46c7.01-7.36,15.5-13.02,24.73-16.7v29.96c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14v-43.79c0-1.56.83-3.23,3.14-3.23h12.47v53.27c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14v-53.27h12.7c1.75,0,3.23,1.48,3.23,3.23v43.79c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14v-29.95c9.18,3.66,17.62,9.28,24.6,16.58,12.57,13.13,19.35,30.01,19.29,47.81h-138.17c-.06-17.75,6.69-34.59,19.18-47.7ZM552.2,211.89c0,.06-.06.12-.12.12h-162.85c-.06,0-.12-.06-.12-.12v-12.33c0-.06.06-.12.12-.12h162.85c.06,0,.12.06.12.12v12.33Z'/><path d='M552.27,243.38h-6.35v-3.09c-.03-5.2-4.27-9.43-9.47-9.43l-131.49-.09h0c-5.2,0-9.45,4.23-9.46,9.44,0,1.1,0,2.15,0,3.17h-6.56c-3.33,0-6.05,2.71-6.05,6.05v19.26c0,3.33,2.71,6.05,6.05,6.05h7.38c3.69,7.7,14.78,18.89,36.73,18.89,17.32,0,30.22-6.79,37.69-19.73,2.02,3.5,4.84,7.3,8.91,10.61,7.25,5.9,16.9,8.89,28.68,8.89,10,0,18.5-2.11,25.27-6.27,6.28-3.86,9.62-8.58,11.4-12.4h7.29c3.42,0,6.2-2.78,6.2-6.2v-18.95c0-3.42-2.78-6.2-6.2-6.2ZM552.2,249.65v6.27h-6.23l-.02-6.27h6.26ZM395.47,249.65c0,2.17-.01,4.22-.02,6.27h-6.3v-6.27h6.32ZM389.15,262.2h6.28c0,1.97-.01,4.03-.02,6.27h-6.26v-6.27ZM508.31,287.13c-22.9,0-30.79-12.33-34.73-21.6-.49-1.16-1.63-1.91-2.89-1.91-.01,0-.02,0-.03,0-1.27.01-2.41.79-2.88,1.97-5.77,14.44-17.46,21.76-34.75,21.76-9.29,0-17.07-2.16-23.14-6.43-4.43-3.11-7.1-6.86-8.22-9.52.01-4.37.02-8.02.03-11.49.08-.27.12-.56.12-.86s-.04-.57-.12-.84c0-.66,0-1.32,0-1.98.02-4.85.03-9.68.05-16.01,0-1.75,1.43-3.18,3.19-3.18h0l131.49.09c1.75,0,3.18,1.43,3.19,3.18l.11,30.72c-1.74,4.37-8.56,16.1-31.44,16.1ZM546.01,268.46l-.02-6.26h6.21v6.26h-6.19Z'/><path d='M442.44,243.38h-28.18c-3.49,0-6.33,2.84-6.33,6.33v9.36c0,1.73,1.4,3.14,3.14,3.14s3.14-1.4,3.14-3.14v-9.36s.03-.06.06-.06h28.18c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14Z'/>"],
  "zona-e": ["379 89 197 197", "<path d='M574.45,138.46c-.59-1.94-1.98-3.54-3.81-4.39l-36.39-16.84c-1.84-.85-3.96-.87-5.82-.06-1.86.82-3.29,2.39-3.91,4.33l-13.23,41.29c.29-3.48-.15-6.96-1.42-10.11-3.43-8.51-9.92-12.82-19.28-12.82l-85.3-.09c-5.92.03-11,2.06-14.7,5.87-3.38,3.49-5.23,8.13-5.21,13.05.04,9.13,6.85,18.83,19.39,18.83l32.56-.09-44.02,42.97s-.02.02-.03.03c-5.02,5.02-8.12,9.24-9.76,13.27-1.75,4.31-1.85,8.5-.3,12.83,3.09,8.63,11.17,12.5,17.81,12.5h79.49s0,0,0,0h20.03c.29,0,.57.02.86.02s.57-.01.86-.02h.62c.24,0,.47-.03.69-.08,12.82-1.1,22.92-11.88,22.92-24.99,0-6.02-2.14-11.56-5.69-15.89l3.23,1.59c.44.22.91.32,1.38.32,1.06,0,2.09-.54,2.67-1.5l45.63-74.26c1.06-1.73,1.33-3.83.75-5.77ZM389.11,244.42c-1.73-4.84-.94-10.01,8.58-19.54l49.54-48.35c.91-.89,1.2-2.25.71-3.43-.48-1.18-1.63-1.95-2.9-1.95h0l-40.29.11c-8.57,0-13.08-6.33-13.11-12.59-.02-3.28,1.21-6.35,3.44-8.66,2.49-2.57,6.03-3.94,10.2-3.96l85.28.09c6.74,0,11.02,2.83,13.47,8.9,2.74,6.78-.03,16.05-6.29,21.1-.02.01-.03.03-.05.04l-54.85,46.01c-1.01.85-1.38,2.24-.93,3.48.45,1.24,1.63,2.06,2.95,2.06h0l29.7-.09h2.53c-.53,2.03-.81,4.15-.81,6.33,0,7.47,3.29,14.19,8.49,18.79h-83.78c-3.31,0-9.55-1.76-11.91-8.34ZM502.25,252.76h-1.71c-9.98-.45-17.96-8.71-17.96-18.79s8.44-18.81,18.81-18.81,18.81,8.44,18.81,18.81-7.98,18.34-17.96,18.79ZM501.39,208.88c-9.24,0-17.33,5.03-21.68,12.49h-5.13s-21.06.06-21.06.06l48.19-40.43c2.42-1.95,4.42-4.35,5.97-6.99l-9.6,29.95c-.48,1.48.21,3.09,1.6,3.77l2.4,1.18c-.23,0-.46-.02-.7-.02ZM568.36,140.94l-44.13,71.83-19.34-9.49,25.59-79.85c.1-.31.33-.45.46-.51.15-.07.4-.12.67,0l36.4,16.84c.28.13.39.35.44.51.05.16.07.41-.09.67Z'/>"],
  "zona-gourmet": ["372 96 205 205", "<path d='M563.12,199.31c0-23.49-9.15-45.57-25.76-62.18-8.09-8.09-17.48-14.4-27.7-18.75v-16.22c0-1.08-.56-2.08-1.47-2.66-.92-.57-2.06-.64-3.03-.16-5.38,2.61-9.53,7.56-12.64,13.74-5.65-1.13-11.45-1.71-17.34-1.71-1.24,0-2.47.03-3.7.08l-1.13-9.77c-.2-1.72-1.76-2.96-3.48-2.75-1.72.2-2.95,1.76-2.75,3.48l1.1,9.52c-1.21.14-2.41.29-3.61.48l-.46-10.5c-.07-1.68-1.46-3-3.13-3-.05,0-.09,0-.14,0-1.73.08-3.07,1.54-3,3.27l.5,11.41c-1.44.33-2.87.7-4.29,1.1l.55-12.51c.08-1.73-1.27-3.2-3-3.27-1.72-.08-3.19,1.27-3.27,3l-.65,14.86c-1.33.49-2.64,1.01-3.94,1.56l1.63-15.96c.18-1.72-1.08-3.26-2.8-3.44-1.73-.17-3.26,1.08-3.44,2.8l-2.01,19.75c-7.7,4.07-14.83,9.31-21.16,15.65-16.61,16.61-25.76,38.69-25.76,62.18s9.15,45.57,25.76,62.18c8.17,8.17,17.66,14.52,27.99,18.87l-.26,6.65s0,.08,0,.12c0,3.32,1.32,6.44,3.71,8.8,2.35,2.32,5.42,3.58,8.66,3.58.06,0,.11,0,.17,0,6.84-.09,11.76-4.84,12.54-12.1.02-.15.02-.31.02-.47,0-.07,0-.14,0-.21,3.09.33,6.22.5,9.38.5,5.24,0,10.41-.47,15.47-1.36l-.07,1.01c0,.07,0,.13,0,.2,0,3.08,1.26,6.22,3.46,8.61,2.38,2.59,5.53,4.02,8.88,4.02h0c6.91,0,12.32-5.2,12.86-12.35,0-.13.01-.26,0-.39-.16-3.17-.33-6.29-.52-9.37,8.06-4.13,15.51-9.54,22.09-16.13,16.61-16.61,25.76-38.69,25.76-62.18ZM510.72,205.94c0-.13-.02-.26-.04-.39h2.27c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-3.29v-44.58c13.33,10.32,21.92,26.46,21.92,44.58,0,16.67-7.28,31.67-18.82,41.99-.8-11.31-1.56-23-2.04-35.33ZM492.79,252.83c-5.53,1.82-11.43,2.81-17.57,2.81-3.64,0-7.2-.35-10.65-1.01-.42-11.81-.81-23.46-1.19-34.9-.49-14.86-1-30.07-1.57-45.53h.86c1.73,0,3.14-1.4,3.14-3.14s-1.4-3.14-3.14-3.14h-1.1c-.18-4.64-.36-9.31-.55-14,6.03-2.28,9.85-7.08,12.07-10.96.71-.03,1.41-.04,2.12-.04,3.32,0,6.58.29,9.74.84-.23,2.98-.33,5.92-.33,8.73,0,13.28,2.29,26.03,6.45,35.91,1.85,4.4,4.01,8.08,6.34,10.88h-3.28c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14h1.73c-.02.1-.03.21-.04.31l-3.04,46.97ZM443.86,174.19h1.36l-2.82,70.87c-14.24-10.24-23.54-26.95-23.54-45.79s9.66-36.21,24.38-46.38c.88.44,1.8.82,2.77,1.15l-.55,13.88h-1.61c-1.73,0-3.14,1.4-3.14,3.14s1.4,3.14,3.14,3.14ZM465.7,142.77c-2.65,3.37-6.54,6.2-12.14,6.2-6.49,0-10.64-3.13-12.96-6.25,7.29,0,18.43.03,25.1.04ZM452.25,155.21c.43.02.87.04,1.31.04.42,0,.83-.01,1.24-.04.17,4.25.34,8.49.5,12.7h-3.56l.51-12.7ZM503.39,108.26v88.28c-5.71-5.83-12.49-21.15-12.49-44.05,0-4.52.37-16.27,3.79-27.77,1.62-5.44,4.34-12.09,8.7-16.46ZM475.18,117.65c5.05,0,9.99.47,14.79,1.35-2.1,5.74-3.52,12.13-4.36,18.51-3.38-.57-6.85-.87-10.39-.87-.27,0-.55,0-.82,0l-2.19-18.94c.99-.04,1.98-.06,2.97-.06ZM465.95,118.17l2.12,18.33c-1.45,0-3.3,0-5.4-.01l-.78-17.76c1.34-.22,2.69-.41,4.06-.56ZM455.67,120.01l.72,16.47c-2.05,0-4.17,0-6.25-.01l.66-15.11c1.6-.5,3.22-.95,4.86-1.35ZM444.42,123.66l-.56,12.8c-1.8,0-3.47,0-4.92,0l1.11-10.86c1.44-.69,2.9-1.33,4.38-1.93ZM393.51,199.31c0-29.76,16.01-55.86,39.86-70.13l-.99,9.74c-.02.16-.02.31,0,.46-.02.36.02.73.12,1.09.87,2.97,2.69,6.03,5.33,8.59-15.31,11.43-25.25,29.68-25.25,50.21,0,22.39,11.81,42.06,29.52,53.14l-.84,21.17c-28.14-12.9-47.74-41.34-47.74-74.27ZM453.17,293.26s-.05,0-.08,0c-1.58,0-3.09-.63-4.26-1.78-1.17-1.16-1.82-2.67-1.84-4.28l4.5-113.01h4.05c.58,15.53,1.09,30.81,1.58,45.74.72,21.7,1.46,44.14,2.41,67.05-.5,4-2.75,6.23-6.36,6.27ZM475.18,280.98c-3.26,0-6.48-.19-9.64-.57-.26-6.5-.51-12.96-.74-19.37,3.39.57,6.87.87,10.42.87,5.94,0,11.69-.84,17.13-2.39l-1.29,19.89c-5.14,1.02-10.45,1.56-15.89,1.56ZM502.92,293.46h0c-2.12,0-3.58-1.25-4.26-1.99-1.11-1.21-1.78-2.8-1.81-4.28l5.23-80.92c.02-.24,0-.48-.04-.72h2.45c-.03.21-.05.42-.04.64.62,15.78,1.68,30.47,2.71,44.67.84,11.57,1.7,23.53,2.34,36.23-.36,3.81-2.99,6.36-6.59,6.36ZM514.84,270.68c-.45-6.93-.94-13.66-1.42-20.27-.03-.48-.07-.96-.1-1.45,14.91-11.46,24.54-29.47,24.54-49.69,0-21.82-11.22-41.07-28.2-52.29v-21.69c27.84,13.02,47.18,41.3,47.18,74.02,0,30.65-16.97,57.4-42.01,71.37Z'/>"],
  "zona-cumples": ["380 91 197 197", "<path d='M575.09,163.39c-.59-1.94-1.97-3.54-3.81-4.39l-36.4-16.84c-1.84-.85-3.96-.87-5.82-.06-1.86.82-3.29,2.39-3.91,4.33l-13.23,41.29c.29-3.48-.15-6.96-1.42-10.11-2.4-5.95-6.29-9.84-11.62-11.65l-31.66-68.42c-.51-1.11-1.62-1.82-2.85-1.82h0c-1.22,0-2.33.71-2.85,1.82l-30.95,67.18-24.65-.03c-5.92.03-11,2.06-14.7,5.87-3.38,3.49-5.23,8.13-5.21,13.05.04,9.13,6.85,18.83,19.39,18.83l32.56-.09-44.02,42.97s-.02.02-.03.03c-5.02,5.02-8.12,9.24-9.76,13.27-1.75,4.31-1.85,8.5-.3,12.83,3.09,8.63,11.17,12.5,17.81,12.5h79.13c.12.01.24.02.36.02h22.36c.28,0,.55-.04.81-.11,12.76-1.16,22.8-11.92,22.8-24.98,0-6.02-2.14-11.56-5.69-15.89l3.23,1.59c.44.22.91.32,1.38.32,1.06,0,2.09-.54,2.67-1.5l45.62-74.26c1.06-1.73,1.33-3.83.75-5.76ZM523.86,171.02l15.91,37.58h-27.96l12.04-37.58ZM454.51,127.74l6.46,15.08-6.01,14.02-6.52-15.11c-.06-.14-.13-.27-.21-.39l6.27-13.61ZM464.39,150.79l5.99,13.98h-11.98s5.99-13.98,5.99-13.98ZM481.23,142.77l-7.3,14.37-6.13-14.31,6.47-15.1,6.96,15.04ZM484.59,150.02l6.84,14.78c-.07,0-.14,0-.21,0l-14.13-.02,7.5-14.76ZM464.38,106.34l6.35,13.73-6.34,14.79-6.34-14.79,6.33-13.73ZM444.74,148.97l6.81,15.79-14.08-.02,7.27-15.77ZM389.75,269.35c-1.73-4.84-.94-10.01,8.58-19.53l49.54-48.35c.91-.89,1.2-2.25.71-3.43-.48-1.18-1.63-1.95-2.9-1.95h0l-40.29.11c-8.57,0-13.08-6.33-13.11-12.59-.02-3.28,1.21-6.35,3.44-8.66,2.49-2.57,6.03-3.94,10.2-3.96l85.28.09c6.74,0,11.02,2.83,13.47,8.89,2.74,6.78-.03,16.05-6.29,21.1-.02.01-.03.03-.05.04l-54.85,46.01c-1.01.85-1.38,2.24-.93,3.48.45,1.24,1.63,2.06,2.95,2.06h0l29.7-.09h2.53c-.53,2.03-.81,4.15-.81,6.33,0,7.47,3.29,14.19,8.49,18.79h-83.78c-3.31,0-9.55-1.76-11.91-8.34ZM496.72,276.94c-7.79-2.3-13.5-9.52-13.5-18.04,0-2.22.39-4.35,1.1-6.32h7.85s.05,0,.08,0c3.63,0,6.78,1.23,9.12,3.55,2.35,2.34,3.81,5.79,3.81,9.01,0,5.73-3.3,10.11-8.45,11.8ZM507.4,276.92c2.61-3.25,4.03-7.35,4.03-11.78,0-4.9-2.12-9.93-5.66-13.46-3.53-3.52-8.21-5.38-13.52-5.38-.04,0-.07,0-.11,0h-4.08c3.45-3.82,8.43-6.23,13.96-6.23,10.37,0,18.81,8.44,18.81,18.81,0,8.51-5.68,15.71-13.44,18.03ZM502.03,233.81c-9.24,0-17.33,5.03-21.68,12.48h-5.14s-21.06.06-21.06.06l48.19-40.43c2.42-1.95,4.42-4.35,5.97-6.99l-9.6,29.95c-.48,1.48.21,3.09,1.6,3.77l2.4,1.18c-.23,0-.46-.02-.7-.02ZM524.87,237.71l-19.34-9.49,4.28-13.34h29.09l-14.03,22.83ZM569,165.87l-23.98,39.03-18.22-43.05,4.33-13.5c.1-.31.33-.45.46-.51.15-.07.39-.12.67,0l36.4,16.84c.28.13.39.35.44.51.05.16.07.41-.09.67Z'/>"],
  "aprendizaje": ["378 91 207 207", "<path d='M535.64,148.22l-45.49-20.71c-5.12-2.33-10.98-2.31-16.09.05l-44.71,20.69c-1.76.81-2.86,2.51-2.88,4.43-.02,1.92,1.05,3.64,2.79,4.48l1.82.89v19.54c-3.31,1.27-5.68,4.48-5.68,8.23,0,4.86,3.95,8.81,8.81,8.81s8.81-3.95,8.81-8.81c0-3.75-2.36-6.97-5.68-8.23v-16.49l8.11,3.95.49,25.27c.01.76.3,1.48.81,2.04.52.57,12.96,14.06,36.71,14.32.23,0,.47,0,.7,0,23.37,0,34.91-13.19,35.4-13.76.48-.57.75-1.29.75-2.04v-26.53l15.37-7.2c1.77-.83,2.87-2.55,2.86-4.5-.01-1.94-1.12-3.65-2.91-4.47ZM434.22,188.37c-1.4,0-2.54-1.14-2.54-2.54s1.14-2.54,2.54-2.54,2.54,1.14,2.54,2.54-1.14,2.54-2.54,2.54ZM514.04,189.64c-1.12,1.08-3.46,3.11-7.02,5.11-6.87,3.86-14.76,5.77-23.48,5.68-17.76-.2-28.47-8.84-31.34-11.49l-.4-20.79,21.34,10.4c2.68,1.3,5.56,1.96,8.44,1.96s5.57-.61,8.18-1.83l24.28-11.37v22.33ZM487.1,173c-3.52,1.65-7.72,1.62-11.21-.09l-29.3-14.28,35.56-3.25c1.73-.16,3-1.68,2.84-3.41-.16-1.72-1.68-2.99-3.41-2.84l-45.88,4.19-1.16-.57,42.15-19.51c3.44-1.59,7.4-1.61,10.85-.03l42.86,19.51-43.3,20.28Z'/><path d='M565.38,97.87h-166.74c-9.74,0-17.67,7.93-17.67,17.67v118.38c0,9.74,7.93,17.67,17.67,17.67h64.84c-.21,3.25-1.14,7.66-4.13,11.93-2.84,4.04-6.4,6.35-9.09,7.62h-9.97c-5.8,0-10.52,4.72-10.52,10.52s4.72,10.52,10.52,10.52h85.96c5.8,0,10.52-4.72,10.52-10.52s-4.72-10.52-10.52-10.52h-12.52c-2.68-1.27-6.25-3.58-9.09-7.62-2.99-4.26-3.92-8.67-4.13-11.93h64.86c9.74,0,17.67-7.93,17.67-17.67v-118.38c0-9.74-7.93-17.67-17.67-17.67ZM398.64,104.15h166.74c6.28,0,11.39,5.11,11.39,11.39v104.11h-8.65v-99.2c0-4.55-3.7-8.25-8.25-8.25h-156.03c-4.55,0-8.25,3.7-8.25,8.25v99.2h-8.35v-104.11c0-6.28,5.11-11.39,11.39-11.39ZM561.85,219.65h-159.98v-99.2c0-1.07.9-1.97,1.97-1.97h156.03c1.07,0,1.97.9,1.97,1.97v99.2ZM530.51,281.66c0,2.34-1.91,4.25-4.25,4.25h-85.96c-2.34,0-4.25-1.91-4.25-4.25s1.91-4.25,4.25-4.25h10.64s0,0,.01,0c0,0,.01,0,.02,0h62.06s.01,0,.02,0c0,0,0,0,.01,0h13.2c2.34,0,4.25,1.91,4.25,4.25ZM499.52,267.12c1.07,1.53,2.23,2.86,3.41,4.02h-41.85c1.18-1.16,2.34-2.49,3.41-4.02,3.93-5.59,5.06-11.37,5.28-15.53h24.48c.21,4.16,1.35,9.93,5.28,15.53ZM565.38,245.32h-166.74c-6.28,0-11.39-5.11-11.39-11.39v-8h189.52v8c0,6.28-5.11,11.39-11.39,11.39Z'/>"],
};

const ICONO_SECTOR_GEN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><circle cx="16.5" cy="16.5" r="3.5"/></svg>';
function iconoSectorHTML(sec) {
  const i = ICONO_SECTOR[sec];
  return i ? `<svg viewBox="${i[0]}" fill="currentColor" aria-hidden="true">${i[1]}</svg>` : ICONO_SECTOR_GEN;
}
// Las olas. Cada capa es un dibujo que se repite dos veces y se corre de
// costado: es una transformación sola, sin recalcular nada en cada cuadro.
function olaPath(y, a, fase) {
  let d = "M0 120 L0 " + y;
  for (let x = 0; x <= 2880; x += 24) {
    const t = (x / 1440) * Math.PI * 2;
    d += "L" + x + " " + (y + a * Math.sin(t * 2 + fase) + a * 0.45 * Math.sin(t * 3 + fase * 1.7)).toFixed(1);
  }
  return d + "L2880 120Z";
}
const OLAS = [
  { d: olaPath(46, 15, 0.4), s: 34, c: "o1" },
  { d: olaPath(66, 13, 2.1), s: 26, c: "o2" },
  { d: olaPath(84, 10, 4.2), s: 21, c: "o3" },
  { d: olaPath(100, 7, 1.2), s: 17, c: "o4" },
];
// La vista se vuelve a dibujar con cada cambio del equipo. Con el atraso
// calculado desde el reloj, las olas siguen donde iban en vez de arrancar de
// cero y pegar un salto.
function olasHTML() {
  const t = performance.now() / 1000;
  return (
    '<div class="olas">' +
    OLAS.map(
      (o) =>
        `<svg class="${o.c}" viewBox="0 0 2880 120" preserveAspectRatio="none" style="animation-duration:${o.s}s;animation-delay:-${(t % o.s).toFixed(2)}s"><path d="${o.d}"/></svg>`,
    ).join("") +
    "</div>"
  );
}
const TRAMA_HTML =
  '<svg class="banda-trama"><defs><pattern id="trama" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4.2" fill="none" stroke="#96a5be" stroke-width="1.2"/><circle cx="35" cy="35" r="1.8" fill="#4b8aaf"/></pattern></defs><rect width="100%" height="100%" fill="url(#trama)"/></svg>';
function bandaHTML(o) {
  return `<header class="banda ${o.clase || ""}"><div class="banda-fondo" aria-hidden="true">${TRAMA_HTML}${olasHTML()}</div><div class="banda-in"><div class="banda-tx view-head">${
    o.cuerpo || `<h2>${o.titulo}</h2><p>${o.sub}</p>`
  }</div>${o.lado ? `<div class="banda-lado">${o.lado}</div>` : ""}</div></header>`;
}
// Un número en la banda. Con acción es un botón; sin acción, un dato.
function bandaDatoHTML(n, texto, attrs) {
  return attrs
    ? `<button class="bdato" ${attrs}><b>${n}</b><span>${texto}</span></button>`
    : `<span class="bdato"><b>${n}</b><span>${texto}</span></span>`;
}
// El anillo de avance, el mismo en la banda, en las categorías de Técnico y en
// las piezas de Reportes.
function anilloHTML(pct, clase, centro) {
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  return `<span class="anillo ${clase || ""}${p === 100 ? " lleno" : ""}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="a-riel" cx="22" cy="22" r="18" pathLength="100"/>${
    p ? `<circle class="a-val" cx="22" cy="22" r="18" pathLength="100" style="stroke-dasharray:${p} 100"/>` : ""
  }</svg><b>${centro === undefined ? p + "%" : centro}</b></span>`;
}

// ===== Vistas en pausa =====
// Calendario y Timeline salieron de la navegación por ahora, pero el código
// sigue: para que vuelvan alcanza con sacarlas de esta lista y devolverles su
// pestaña en src/index.html.
const VISTAS_EN_PAUSA = ["calendario", "timeline"];
// Planner en columnas y Planner en lista son la misma pantalla mirada de dos
// formas: una sola pestaña y un conmutador, que recuerda lo último elegido.
const PLANNER_VISTA_KEY = "cf.plannerVista";
function esPlanner(v) {
  return v === "kanban" || v === "plannerb";
}
function plannerPreferido() {
  try {
    return localStorage.getItem(PLANNER_VISTA_KEY) === "plannerb" ? "plannerb" : "kanban";
  } catch (e) {
    return "kanban";
  }
}
function plannerElegir(v) {
  try {
    localStorage.setItem(PLANNER_VISTA_KEY, v);
  } catch (e) {}
  ((state.view = v), pushNav(), render());
}
function plannerConmutadorHTML() {
  const op = (v, icono, txt) =>
    `<button role="tab" aria-selected="${state.view === v}" class="${state.view === v ? "on" : ""}" data-action="planner:vista" data-v="${v}">${icono}${txt}</button>`;
  return `<div class="conmuta" role="tablist" aria-label="Cómo ver el Planner">${op("kanban", ICONOS.kanban, "Columnas")}${op("plannerb", ICONOS.lista, "Lista")}</div>`;
}

const VIEW_TITLES = {
  kanban: ["Planner", "Lo que está en marcha, por etapa. Arrastrá una tarjeta para moverla."],
  plannerb: ["Planner", "Lo que avanza sube: abajo lo que viene, arriba lo que ya está publicado."],
  calendario: ["Calendario del planner", "Qué pasa y cuándo"],
  timeline: ["Timeline", "El panorama macro del área"],
  mapa: ["Mapa del área", "Todo lo que publicamos, por sector. Tocá una burbuja para entrar."],
  tecnico: ["Seguimiento técnico", "Qué tiene cada curso, qué le falta y cuándo salió."],
  reportes: ["Reportes", ""],
};
// La barra de filtros vivía FUERA de la vista, arriba del título: el
// buscador y "Filtros" aparecían antes de que dijera de qué vista se trata, y
// el resto de los controles de la misma tabla (contador, orden, exportar)
// quedaban del otro lado del título. Ahora el contenedor lo emite el propio
// encabezado, así todo queda junto y debajo del nombre de la vista.
function viewHeader() {
  // Inicio arma su propia banda, con el saludo.
  if (state.view === "inicio") return "";
  const val = VIEW_TITLES[state.view];
  if (!val) return '<div class="filters" id="filters"></div>';
  return (
    bandaHTML({
      titulo: val[0],
      sub: val[1],
      clase: "b-" + state.view,
      cuerpo: state.view === "reportes" ? repBandaHTML() : "",
      lado: esPlanner(state.view)
        ? plannerConmutadorHTML()
        : state.view === "mapa"
          ? mapaBandaLadoHTML()
          : state.view === "tecnico"
            ? tecBandaLadoHTML()
            : state.view === "reportes"
              ? repBandaLadoHTML()
              : "",
    }) + '<div class="filters" id="filters"></div>'
  );
}
function render() {
  // Sin backend no hay tablero que dibujar: la pantalla de corte manda.
  if (useSupabase() && state.connOk === false) {
    mostrarPantallaSinConexion(errorConexion);
    return;
  }
  // renderView() primero: el contenedor de los filtros lo dibuja el
  // encabezado de la vista, así que antes de eso todavía no existe.
  //
  // Y el foco se devuelve acá al final, no adentro de renderView(): la barra
  // —donde vive el buscador— la arma renderFilters(), o sea después. Si se
  // devolviera antes, se lo estaría devolviendo a un <input> que renderFilters
  // reemplaza un renglón más abajo.
  const foco = focoDeLaVista();
  (parInvalidar(),
    tecFiltPopCerrar(),
    renderView(),
    renderFilters(),
    updateBell(),
    aplicarPermisos(),
    medirTopbar(),
    repFranjaArrancar(),
    devolverFoco(foco));
  // Las novedades (movimientos) salen de las tarjetas: si el tablero cambió,
  // el globito y la lista se ponen al día.
  if ($("#chatBtn")) chatPintar();
}
// Si el re-render es de la MISMA vista (por ej. editar una tarjeta del
// Planner sin cambiar de pestaña), el documento entero se vuelve a armar
// desde cero y el scroll se pierde. Cambiar de pestaña sí debe arrancar
// arriba de todo; quedarse en la misma vista no debería moverte del lugar.
let ultimaVistaRenderizada = null;
// Quién tenía el foco y dónde estaba el cursor, para devolvérselo después de
// reemplazar el HTML de la vista.
//
// El buscador del tablero re-renderiza la vista entera en cada tecla. El
// <input> en el que estabas escribiendo deja de existir y nace uno nuevo, así
// que el foco se pierde: había que volver a hacer clic para escribir la
// segunda letra. Escribir "seguridad" eran nueve clics.
// ¿Hay alguien con el cursor puesto en un campo de texto? Lo que llegue del
// backend ya está guardado en state: redibujar puede esperar al próximo
// pulso, y así nadie pierde la palabra que estaba escribiendo.
function escribiendo() {
  const el = document.activeElement;
  if (!el || !el.tagName) return false;
  if (el.tagName === "TEXTAREA") return true;
  if (el.tagName !== "INPUT") return false;
  return ["text", "search", "date", "email", "password", "number", "url", "tel"].includes(el.type);
}
function focoDeLaVista() {
  const el = document.activeElement;
  if (!el || !el.dataset) return null;
  const sel = el.dataset.filter
    ? '[data-filter="' + el.dataset.filter + '"]'
    : el.dataset.quickadd
      ? '[data-quickadd="' + el.dataset.quickadd + '"]'
      : // Un campo de una fila de Técnico: fila + columna lo identifican.
        el.dataset.tecId && el.dataset.tecField
        ? '[data-tec-id="' + el.dataset.tecId + '"][data-tec-field="' + el.dataset.tecField + '"]'
        : // Y cualquier campo con id propio, que es como se llaman los
          // buscadores de Técnico y de Matriculación.
          el.id
          ? "#" + el.id
          : "";
  if (!sel || !$("#view").contains(el)) return null;
  let ini = null,
    fin = null;
  // selectionStart tira en los inputs que no la soportan (date, number…).
  try {
    ((ini = el.selectionStart), (fin = el.selectionEnd));
  } catch (e) {}
  return { sel, ini, fin };
}
function devolverFoco(guardado) {
  if (!guardado) return;
  const el = $("#view").querySelector(guardado.sel);
  if (!el) return;
  el.focus();
  if (guardado.ini === null) return;
  try {
    el.setSelectionRange(guardado.ini, guardado.fin);
  } catch (e) {}
}
function renderView() {
  const foco = focoDeLaVista();
  // Una dirección guardada o el botón de atrás pueden traer una vista en pausa.
  if (VISTAS_EN_PAUSA.includes(state.view)) state.view = plannerPreferido();
  document
    .querySelectorAll(".tab")
    .forEach((el) =>
      el.classList.toggle("active", el.dataset.view === (esPlanner(state.view) ? "kanban" : state.view)),
    );
  let txt = "";
  if (state.view === "inicio") txt = renderInicio();
  else {
    if (state.view === "kanban") txt = renderKanban();
    else if (state.view === "plannerb") txt = renderPlannerB();
    else {
      if (state.view === "calendario") txt = renderCalendario();
      else {
        if (state.view === "timeline") txt = renderTimeline();
        else {
          if (state.view === "mapa") txt = renderMapa();
          else {
            if (state.view === "tecnico") txt = renderTecnico();
            else {
              if (state.view === "reportes") txt = renderReportes();
            }
          }
        }
      }
    }
  }
  const mismaVista = ultimaVistaRenderizada === state.view,
    scrollY = window.scrollY;
  ($("#view").innerHTML =
    '<div class="view-in' + (mismaVista ? "" : " entra") + '">' + viewHeader() + txt + "</div>"),
    (ultimaVistaRenderizada = state.view);
  devolverFoco(foco);
  window.scrollTo(0, mismaVista ? scrollY : 0);
  // Vive fuera de .view-in a propósito: esa capa tiene una animación de
  // entrada por transform, y mientras esté activa cualquier descendiente
  // position:fixed queda anclado a ELLA en vez de al viewport — por eso
  // el widget flotante se arma como hermano, no como hijo.
  const elSide = $("#hubSide");
  if (elSide) {
    if (state.view === "inicio") {
      const abiertaF = $("#cotofracePop") && !$("#cotofracePop").classList.contains("hidden");
      ((elSide.innerHTML = cotofraseLauncherHTML()), elSide.removeAttribute("hidden"));
      if (abiertaF) {
        const popF = $("#cotofracePop");
        if (popF) popF.classList.remove("hidden");
      }
      // Alineado arriba con las tarjetas del hub, no centrado en la
      // ventana: así queda a la altura de lo primero que se ve, no
      // "flotando" a mitad de una pantalla que puede ser muy alta.
      ubicarCotofrase();
    } else {
      if (state.view === "kanban" || state.view === "plannerb") {
        const abierta = $("#pendPop") && !$("#pendPop").classList.contains("hidden");
        // La posición que le deja la 🎰 de Inicio (al costado de las tarjetas)
        // no aplica acá: se limpia antes de dibujar el botón.
        (elSide.classList.remove("al-costado"), (elSide.style.left = ""), (elSide.style.top = ""));
        ((elSide.innerHTML = pendientesWidgetHTML()), elSide.removeAttribute("hidden"));
        if (abierta) pendAlternar(true);
      } else
        ((elSide.hidden = true),
          (elSide.innerHTML = ""),
          elSide.classList.remove("al-costado"),
          (elSide.style.left = ""),
          (elSide.style.top = ""));
    }
  }
}
// En qué estado está la tarjeta, para que lo diga el color: vencida,
// por vencer en los próximos tres días, terminada, o nada de eso.
function estadoTarjeta(tarjeta) {
  if (tarjeta.estado === "finalizado") return "fin";
  if (isOverdue(tarjeta)) return "venc";
  const val = tarjeta.fin || tarjeta.inicio;
  if (val && !isInventory(tarjeta)) {
    const faltan = daysBetween(todayISO(), val);
    if (faltan >= 0 && faltan <= 3) return "pronto";
  }
  return "";
}
// La tarjeta del kanban: el tipo, el título, el sector, la fecha, el avance y
// quién la tiene, uno abajo del otro.
//
// Hubo una versión compacta —título arriba y todo lo demás en un solo renglón
// de pie— que ganaba la mitad del alto. El área la probó con el tablero de
// verdad y prefirió esta: con cuarenta tarjetas, el renglón único obligaba a
// leer de a una para encontrar el dato que se buscaba, mientras que apilado
// cada cosa cae siempre en la misma altura y la vista la barre de un saque.
// Si alguna vez se vuelve a intentar, que sea sabiendo eso.
function cardKanban(tarjeta) {
  const avance = progress(tarjeta),
    tipo = allTipos()[tarjeta.tipo] || {
      nombre: tarjeta.tipo,
      icon: "•",
    },
    vencida = isOverdue(tarjeta);
  return (
    '<article class="kcard est-' +
    (estadoTarjeta(tarjeta) || "neutro") +
    '" draggable="true" data-id="' +
    tarjeta.id +
    '" data-cat="' +
    primaryCat(tarjeta) +
    '" data-action="card:open">\n    <div class="kcard-quick">' +
    (state.userId && !equipoDe(tarjeta).includes(state.userId)
      ? '<button class="kq-btn" data-action="kcard:assignme" data-id="' + tarjeta.id + '" title="Asignarme">🙋</button>'
      : "") +
    '<button class="kq-btn" data-action="qedit:open" data-id="' +
    tarjeta.id +
    '" title="Edición rápida">✎</button><button class="kq-btn" data-action="kcard:dup" data-id="' +
    tarjeta.id +
    '" title="Duplicar">⧉</button><button class="kq-btn kq-del" data-action="kcard:del" data-id="' +
    tarjeta.id +
    '" title="Eliminar">🗑</button></div>\n    ' +
    (tarjeta.activo === false
      ? '<span class="tag-flag" style="background:var(--bad-soft);color:var(--bad)">✕ de baja</span>'
      : inInventory(tarjeta)
        ? '<span class="tag-flag">◎ activo</span>'
        : "") +
    enAccionTagHTML(tarjeta) +
    '\n    <div class="kcard-top">\n      ' +
    tipoStickerHTML(tarjeta) +
    herramientasTagsHTML(tarjeta) +
    "\n      " +
    (tarjeta.prioridad === "alta" ? '<span class="badge prio">★ Alta</span>' : "") +
    '\n    </div>\n    <div class="kcard-title">' +
    esc(tarjeta.titulo) +
    '</div>\n    <div class="badges">' +
    sectoresBadges(tarjeta.sectores) +
    '</div>\n    <div class="kcard-meta">\n      <span class="date ' +
    (vencida ? "overdue" : "") +
    '">📅 ' +
    dateLabel(tarjeta) +
    (vencida ? " · vencida" : "") +
    "</span>" +
    enTestTagHTML(tarjeta) +
    "\n    </div>\n    " +
    (avance.total
      ? '<div class="prog-row"><div class="progress"><div class="progress-bar" style="width:' +
        avance.pct +
        '%"></div></div><span class="prog-num">' +
        avance.done +
        "/" +
        avance.total +
        "</span></div>"
      : "") +
    '\n    <div class="kcard-foot">' +
    stackHTML(tarjeta) +
    "</div>\n  </article>"
  );
}
function dateLabel(tarjeta) {
  if (tarjeta.inicio && tarjeta.fin && tarjeta.fin !== tarjeta.inicio)
    return fmtShort(tarjeta.inicio) + " – " + fmtShort(tarjeta.fin);
  const val = tarjeta.fin || tarjeta.inicio;
  return val ? fmtShort(val) : "sin fecha";
}
function sortCards(lista) {
  const val = state.sort,
    fn = (tarjeta) => (tarjeta.prioridad === "alta" ? 0 : 1),
    fn2 = (tarjeta) => tarjeta.fin || tarjeta.inicio || "9999-12-31";
  return lista.slice().sort((tarjeta, tarjeta2) => {
    if (val === "prioridad") {
      if (fn(tarjeta) !== fn(tarjeta2)) return fn(tarjeta) - fn(tarjeta2);
      return fn2(tarjeta).localeCompare(fn2(tarjeta2));
    }
    if (val === "fecha") return fn2(tarjeta).localeCompare(fn2(tarjeta2));
    if (val === "titulo") return tarjeta.titulo.localeCompare(tarjeta2.titulo);
    if (val === "manual") return compararOrden(tarjeta, tarjeta2);
    return 0;
  });
}
// ===== El orden de cada columna =====
// De entrada, alfabético. Después cada tarjeta se puede arrastrar al lugar
// que se quiera dentro de su columna (o de otra): al soltarla, la columna
// entera queda numerada en ese orden (campo "orden") y así lo ve todo el
// equipo, en los dos Planners. Las que todavía no tienen número (una nueva,
// o una que llegó de otra etapa sin arrastrarla) van al final, por nombre.
function compararOrden(a, b) {
  const oa = typeof a.orden === "number" ? a.orden : Infinity,
    ob = typeof b.orden === "number" ? b.orden : Infinity;
  if (oa !== ob) return oa < ob ? -1 : 1;
  return String(a.titulo || "").localeCompare(String(b.titulo || ""), "es", { sensitivity: "base", numeric: true });
}
// Deja la tarjeta "id" en la etapa "estadoId", justo antes (o después) de
// "refId"; sin refId, al final. Renumera la etapa completa —no solo lo que
// se ve con los filtros puestos— para que el orden no dependa de quién mira.
function ordenarTarjeta(id, estadoId, refId, despues) {
  const tarjeta = state.cards.find((c) => c.id === id);
  if (!tarjeta || !estadoId) return false;
  moverTarjetaAEstado(tarjeta, estadoId);
  const col = boardCards().filter((c) => c.estado === estadoId && c.id !== id).sort(compararOrden);
  let i = refId ? col.findIndex((c) => c.id === refId) : -1;
  i = i < 0 ? col.length : i + (despues ? 1 : 0);
  col.splice(i, 0, tarjeta);
  col.forEach((c, n) => {
    if (c.orden !== n + 1) ((c.orden = n + 1), (c.updatedAt = Date.now()));
  });
  state.sort = "manual";
  touch();
  return true;
}
// Sobre qué tarjeta (o fila del Planner B) cae lo que se arrastra, y si cae
// arriba o abajo de ella: mitad de arriba, antes; mitad de abajo, después.
function destinoOrden(x, y, abajo) {
  const el = abajo || document.elementFromPoint(x, y);
  if (!el) return null;
  const zona = el.closest(".kcol-body, .pb-etapa");
  if (!zona) return null;
  const estado = zona.dataset.estado || (zona.id || "").replace(/^pb-/, "");
  const ref = el.closest(".kcard, .pb-fila");
  if (!ref || ref.classList.contains("drag")) {
    // En el hueco de la columna: después de la última que se ve.
    const todas = [...zona.querySelectorAll(".kcard:not(.drag), .pb-fila:not(.drag)")];
    const ult = todas.filter((c) => c.getBoundingClientRect().top < y).pop();
    return ult ? { estado, ref: ult.dataset.id, despues: true, el: ult } : { estado, ref: todas[0] ? todas[0].dataset.id : null, despues: false, el: todas[0] || null };
  }
  const caja = ref.getBoundingClientRect();
  return { estado, ref: ref.dataset.id, despues: y >= caja.top + caja.height / 2, el: ref };
}
function marcarDestinoOrden(dest) {
  document.querySelectorAll(".ord-antes, .ord-despues").forEach((f) => f.classList.remove("ord-antes", "ord-despues"));
  if (dest && dest.el) dest.el.classList.add(dest.despues ? "ord-despues" : "ord-antes");
}
// ===== Perfiles: el emoji y el nombre de cada uno =====
// La primera vez que alguien del equipo entra, elige un emoji (que no se
// repite) y cómo quiere que lo llamen. Eso pasa a ser su foto en toda la app:
// en los círculos de los Planner, en las tarjetas, en el menú.
const PERFIL_EMOJIS = [
  "🦊", "🦉", "🌸", "🌵", "🎬", "🎮", "🐱", "🐙",
  "🚀", "☕", "🥑", "🐧", "⚡", "🌻", "🦄", "🧉",
  "🐼", "🦋", "🍕", "🎧", "🌈", "🐝", "🍩", "🦖",
];
function mezclarPerfiles(a, b) {
  const res = Object.assign({}, a || {});
  Object.keys(b || {}).forEach((id) => {
    const p = b[id];
    if (p && (!res[id] || (p.ts || 0) > (res[id].ts || 0))) res[id] = p;
  });
  return res;
}
// TEAM se reemplaza entero cada vez que llega del backend; los perfiles se
// vuelven a aplicar encima, así nunca se pierde lo que alguien eligió.
function aplicarPerfiles() {
  TEAM.forEach((m) => {
    const p = state.perfiles[m.id];
    if (!p) return;
    if (p.emoji) m.emoji = p.emoji;
    if (p.nombre) m.nombre = p.nombre;
  });
}
function aplicarPerfilesDe(doc) {
  if (doc && doc.perfiles && typeof doc.perfiles === "object") state.perfiles = mezclarPerfiles(state.perfiles, doc.perfiles);
  aplicarPerfiles();
}
function perfilDe(m) {
  return { emoji: (m && m.emoji) || "" };
}
// Solo a quien entró con un mail que figura en el equipo: alguien sin cargar
// no tiene un lugar en TEAM donde guardar su emoji.
function perfilFalta() {
  const yo = !state.mailSinEquipo && state.userId && member(state.userId);
  return !!yo && !yo.emoji;
}
function pedirPerfilSiFalta() {
  if (perfilFalta()) perfilModal(true);
}
let perfilElegido = "";
function perfilModal(obligatorio) {
  const yo = state.userId && member(state.userId);
  if (!yo) return flash("Tu mail no figura en el equipo: pedile a quien administra que lo cargue.", true);
  perfilElegido = yo.emoji || "";
  const tomados = {};
  TEAM.forEach((m) => m.id !== yo.id && m.emoji && (tomados[m.emoji] = m.nombre));
  openModal(
    '<div class="perfil' +
      (obligatorio ? " perfil-obligatorio" : "") +
      '"><div class="perfil-top"><span class="perfil-prev" id="perfilPrev">' +
      esc(perfilElegido || "?") +
      '</span><div><span class="perfil-eyebrow">' +
      (obligatorio ? "Antes de entrar" : "Tu perfil") +
      '</span><h2>¿Cómo te ve el equipo?</h2></div></div>' +
      '<p class="perfil-p">Tu emoji y tu nombre son tu foto en toda la app. En los Planner, tocándolos se ve solo lo que llevás como 1.</p>' +
      '<div class="fld"><label for="perfilNombre">Cómo querés que te llamen</label><input id="perfilNombre" maxlength="14" autocomplete="off" value="' +
      esc(yo.nombre) +
      '"></div><div class="fld"><label>Tu emoji</label><div class="perfil-grid">' +
      PERFIL_EMOJIS.map((e) => {
        const de = tomados[e];
        return (
          '<button type="button" class="perfil-em' +
          (e === perfilElegido ? " on" : "") +
          '" data-action="perfil:emoji" data-emoji="' +
          e +
          '"' +
          (de ? ' disabled title="Ya es de ' + esc(de) + '"' : ' title="Elegir ' + e + '"') +
          ' aria-label="' +
          (de ? e + " ya es de " + esc(de) : "Elegir " + e) +
          '">' +
          e +
          "</button>"
        );
      }).join("") +
      '</div><span class="fld-hint">Los grisados ya son de alguien. Lo podés cambiar cuando quieras desde tu menú.</span></div>' +
      '<div class="modal-foot">' +
      (obligatorio ? "" : '<button class="btn" data-action="modal:close">Cancelar</button>') +
      '<button class="btn btn-primary" data-action="perfil:guardar">' +
      (obligatorio ? "Listo, entrar" : "Guardar") +
      "</button></div></div>",
    "modal-perfil",
  );
}
function perfilElegir(e) {
  perfilElegido = e;
  document.querySelectorAll(".perfil-em").forEach((b) => b.classList.toggle("on", b.dataset.emoji === e));
  const prev = $("#perfilPrev");
  if (prev) prev.textContent = e;
}
function perfilGuardar() {
  const yo = state.userId && member(state.userId);
  if (!yo) return;
  const nombre = (($("#perfilNombre") || {}).value || "").trim();
  if (!perfilElegido) return flash("Elegí un emoji", true);
  if (!nombre) return flash("Escribí cómo querés que te llamen", true);
  const otro = TEAM.find((m) => m.id !== yo.id && (m.nombre.toLowerCase() === nombre.toLowerCase() || m.emoji === perfilElegido));
  if (otro)
    return flash(
      otro.emoji === perfilElegido ? "Ese emoji ya es de " + otro.nombre : "Ya hay alguien que se llama " + otro.nombre,
      true,
    );
  ((state.perfiles = Object.assign({}, state.perfiles)),
    (state.perfiles[yo.id] = { emoji: perfilElegido, nombre, ts: Date.now() }),
    aplicarPerfiles(),
    enterAs(nombre, yo.id),
    touch(),
    closeModal(),
    render(),
    flash(perfilElegido + " Listo, " + nombre + "."));
}

// ===== Los círculos del equipo, arriba de los dos Planner =====
// Cada uno con su emoji y cuántas tarjetas lleva como 1 (sin contar las que
// ya están en línea). Tocar un círculo filtra el Planner a lo de esa persona;
// tocarlo de nuevo, vuelve a todo.
function equipoCirculosHTML() {
  const vivas = boardCards().filter((c) => c.estado !== "finalizado"),
    activo = state.filters.persona || "";
  return (
    '<div class="eqc" role="group" aria-label="Filtrar por persona"><span class="eqc-t">' +
    (activo && member(activo)
      ? "Todo lo de " + esc(member(activo).nombre) + ": " +
        vivas.filter((c) => enAccion(c) === activo).length + " en acción · " +
        vivas.filter((c) => participa(c, activo) && enAccion(c) !== activo).length + " esperando · tocá de nuevo para ver todo"
      : "El equipo · todo lo que tiene cada uno, en acción y esperando") +
    '</span><div class="eqc-l">' +
    TEAM.map((m) => {
      // El número del círculo es el TOTAL de cada uno (en acción + esperando);
      // lo pendiente —lo que de verdad le suma— es solo lo que está en acción.
      const n = vivas.filter((c) => participa(c, m.id)).length,
        accion = vivas.filter((c) => enAccion(c) === m.id).length;
      return (
        '<button class="eqc-b' +
        (activo === m.id ? " on" : activo ? " off" : "") +
        '" data-action="equipo:filtro" data-id="' +
        m.id +
        '" aria-pressed="' +
        (activo === m.id) +
        '" title="' +
        esc(m.nombre) +
        ": " +
        accion +
        " en acción y " +
        (n - accion) +
        ' esperando"><span class="eqc-av">' +
        avatarHTML(m.id) +
        '<span class="eqc-n' +
        (n ? "" : " cero") +
        '">' +
        n +
        '</span></span><span class="eqc-nom">' +
        esc(m.nombre) +
        "</span></button>"
      );
    }).join("") +
    "</div></div>"
  );
}

function pbEsperaMaxHTML(lista) {
  const dias = lista.map(diasEnTest).filter((n) => n !== null);
  if (!dias.length) return "";
  const max = Math.max(...dias);
  return (
    '<span class="pb-cuenta pb-espera' +
    (max >= 14 ? " mal" : max >= 7 ? " ojo" : "") +
    '" title="La que más tiempo lleva esperando aprobación">⏳ la más vieja: ' +
    (max === 0 ? "de hoy" : max + (max === 1 ? " día" : " días")) +
    "</span>"
  );
}
// ===== Planner B =====
// Las mismas tarjetas del Planner, por etapa, en filas. Lo que avanza sube:
// abajo lo que viene, arriba lo ya publicado. Stand by va aparte,
// entre lo publicado y lo que viene, como en la planilla del área.
const PB_ORDEN = ["finalizado", "en-revision", "en-desarrollo", "stand-by", "pendiente"],
  PB_FLUJO = ["pendiente", "en-desarrollo", "en-revision", "finalizado"];
function pbPasosHTML(tarjeta) {
  const pasos = pasosDe(tarjeta.proximoPaso);
  if (!pasos.length) return '<span class="pb-vacio">—</span>';
  return pasos
    .map((t, i) => (i ? '<span class="pb-flecha" aria-hidden="true">›</span>' : "") + '<span class="pb-paso' + (i ? "" : " pb-paso-1") + '">' + esc(t) + "</span>")
    .join("");
}
function pbAprobHTML(tarjeta) {
  if (!tarjeta.aprobacion) return '<span class="pb-vacio">—</span>';
  return (
    '<span class="pb-aprob ' +
    (tarjeta.aprobado ? "ok" : "espera") +
    '"><i></i><span><b>' +
    esc(tarjeta.aprobacion) +
    "</b><small>" +
    (tarjeta.aprobado ? "aprobó ✓" : "esperando ok") +
    "</small></span></span>"
  );
}
function pbFilaHTML(tarjeta) {
  const equipo = equipoDe(tarjeta),
    accion = enAccion(tarjeta),
    quien = state.filters.persona || "",
    espera = quien && tarjeta.estado !== "finalizado" && participa(tarjeta, quien) && accion !== quien,
    sectores = (tarjeta.sectores || []).map((x) => sectorName(x) || x);
  return (
    '<div class="pb-fila' +
    (tarjeta.estado === "stand-by" ? " pausa" : "") +
    (espera ? " como-2" : "") +
    (isOverdue(tarjeta) ? " venc" : "") +
    '" data-action="card:open" data-id="' +
    tarjeta.id +
    '" draggable="true" role="button" tabindex="0"><span class="pb-c pb-curso"><b>' +
    esc(tarjeta.titulo) +
    (espera ? ' <span class="pb-es2" title="Esperando para hacer: no le suma a sus pendientes">esperando</span>' : "") +
    "</b>" +
    enAccionTagHTML(tarjeta) +
    '<span class="pb-tipo">' +
    tipoStickerHTML(tarjeta) +
    herramientasTagsHTML(tarjeta) +
    enTestTagHTML(tarjeta) +
    (tarjeta.fin ? "<small>fin " + fmtShort(tarjeta.fin) + "</small>" : "") +
    '</span></span><span class="pb-c pb-sector">' +
    (sectores.length ? sectores.map((n) => '<span class="pb-tag">' + esc(n) + "</span>").join("") : '<span class="pb-vacio">Sin sector</span>') +
    '</span><span class="pb-c pb-roles">' +
    // Quién la lleva, en orden. El que está en acción va resaltado; en las
    // etapas de espera nadie lo está y todos se ven iguales.
    (equipo.length
      ? equipo
          .slice(0, 3)
          .map((id, i) =>
            id === accion
              ? '<span class="pb-uno" title="En acción: ' + esc((member(id) || {}).nombre || "") + '">' + avatarHTML(id) + "</span>"
              : '<span class="pb-dos" title="Esperando: ' + esc((member(id) || {}).nombre || "") + '">' + avatarHTML(id, true) + "</span>",
          )
          .join("") +
        (equipo.length > 3
          ? '<span class="pb-mas-gente" title="' + esc(equipo.slice(3).map((id) => (member(id) || {}).nombre || id).join(", ")) + '">+' + (equipo.length - 3) + "</span>"
          : "")
      : '<span class="pb-uno nadie" title="Nadie la lleva todavía">?</span>') +
    '</span><span class="pb-c pb-pasos">' +
    pbPasosHTML(tarjeta) +
    '</span><span class="pb-c pb-aprobc">' +
    pbAprobHTML(tarjeta) +
    "</span></div>"
  );
}
function renderPlannerB() {
  const lista = filteredBoard(),
    porEstado = {};
  ESTADOS.forEach((e) => (porEstado[e.id] = []));
  lista.forEach((c) => (porEstado[c.estado] || (porEstado[c.estado] = [])).push(c));
  const visibles = PB_ORDEN.filter((id) => porEstado[id] && porEstado[id].length),
    ultima = visibles.length - 1,
    flujoMax = Math.max(1, ...PB_FLUJO.map((id) => porEstado[id].length)),
    pausa = porEstado["stand-by"].length;
  const flujo =
    '<div class="pb-flujo"><div class="pb-flujo-h"><b>' +
    lista.length +
    (lista.length === 1 ? " tarjeta" : " tarjetas") +
    (pausa ? " · " + pausa + " en pausa" : "") +
    '</b><span>de lo que viene → a lo publicado</span></div><div class="pb-flujo-b">' +
    PB_FLUJO.map((id) => {
      const e = estadoDe(id),
        n = porEstado[id].length;
      return (
        '<button class="pb-flujo-s" data-action="pb:ir" data-estado="' +
        id +
        '" style="--tono:' +
        e.dot +
        ";flex:" +
        Math.max(n, flujoMax * 0.12) +
        ' 1 0" title="Ir a ' +
        esc(e.nombre) +
        '"><i' +
        (n ? "" : ' class="cero"') +
        "></i><b>" +
        n +
        "</b><span>" +
        esc(e.corto) +
        "</span></button>"
      );
    }).join("") +
    "</div></div>";
  const cuerpo = visibles
    .map((id, pos) => {
      const e = estadoDe(id);
      let filas = sortCards(porEstado[id]);
      if (id === "finalizado")
        filas = filas.filter(publicadoReciente);
      return (
        '<section class="pb-etapa" id="pb-' +
        id +
        '" style="--tono:' +
        e.dot +
        ";--suave:" +
        e.soft +
        ";--tinta:" +
        e.ink +
        '"><div class="pb-rail' +
        (pos === 0 ? " primera" : "") +
        (pos === ultima ? " ultima" : "") +
        (id === "stand-by" ? " pausa" : "") +
        '"><span class="pb-nodo"></span><h3>' +
        esc(e.nombre) +
        '</h3><span class="pb-cuenta">' +
        (id === "finalizado"
          ? filas.length + " en los últimos 30 días"
          : porEstado[id].length + (porEstado[id].length === 1 ? " tarjeta" : " tarjetas")) +
        "</span>" +
        // En test: cuánto lleva esperando la que más espera, con la misma
        // pastilla que la cuenta de arriba.
        (id === "en-revision" ? pbEsperaMaxHTML(porEstado[id]) : "") +
        '</div><div class="pb-filas">' +
        filas.map(pbFilaHTML).join("") +
        (id === "finalizado" && !filas.length ? '<div class="pb-pub-vacio">Nada publicado en los últimos 30 días.</div>' : "") +
        (id === "finalizado" ? pubHistoricoBotonHTML(porEstado[id].length, filas.length, "pb-mas") : "") +
        "</div></section>"
      );
    })
    .join("");
  return (
    '<div class="pb">' +
    equipoCirculosHTML() +
    flujo +
    '<div class="pb-tabla"><div class="pb-cab"><span class="pb-cab-r">↑ Etapa</span><div class="pb-cab-c"><span>Curso</span><span>Sector</span><span>Quién la lleva</span><span>Próximo paso</span><span>Aprobación del sector</span></div></div>' +
    (cuerpo ||
      '<div class="pb-nada">' +
        (state.filters.persona && member(state.filters.persona)
          ? esc(member(state.filters.persona).nombre) + " no es 1 en ninguna tarjeta con estos filtros."
          : "No hay tarjetas con estos filtros.") +
        "</div>") +
    "</div></div>"
  );
}
// ===== Chat del equipo =====
// Un globito abajo a la izquierda, en todas las vistas, que abre el chat de
// todo el equipo. Los mensajes viven en su propia fila (como Técnico o las
// fotos) para no engordar el tablero, y se consulta igual que él: primero el
// sello de versión —unos pocos bytes— y el chat entero solo si cambió. Con el
// chat cerrado se pregunta al ritmo del tablero; abierto, más seguido.
const CHAT_FILA = BACKEND.fila + "-chat",
  CHAT_MAX = 300,
  CHAT_ABIERTO_MS = 4000;
let chatRev = null,
  chatAbierto = false,
  chatUltimaConsulta = 0,
  // Qué solapa está a la vista: "mov" (movimientos de las tarjetas) o "msj".
  // Arranca en movimientos: un mensaje se puede perder, un movimiento del
  // tablero lo ve todo el equipo sin que nadie tenga que acordarse de avisar.
  chatTab = "mov";
try {
  chatTab = localStorage.getItem("coto.novedades.tab") || "mov";
} catch (e) {}
function chatClaveLeido() {
  return "coto.chat.leido." + (state.userId || state.user || "");
}
function chatLeidoHasta() {
  try {
    return +(localStorage.getItem(chatClaveLeido()) || 0);
  } catch (e) {
    return 0;
  }
}
function chatMarcarLeido() {
  const ultimo = state.chat.length ? state.chat[state.chat.length - 1].ts : Date.now();
  try {
    localStorage.setItem(chatClaveLeido(), String(Math.max(ultimo, chatLeidoHasta())));
  } catch (e) {}
}
function chatEsMio(m) {
  return state.userId ? m.autor === state.userId : m.nombre === state.user;
}
function chatNoLeidos() {
  const desde = chatLeidoHasta();
  return state.chat.filter((m) => m.ts > desde && !chatEsMio(m)).length;
}
// Se mezcla por id, nunca se pisa: si dos personas escriben a la vez, quedan
// los dos mensajes.
function mezclarChat(a, b) {
  const porId = new Map();
  (a || []).concat(b || []).forEach((m) => m && m.id && porId.set(m.id, Object.assign({}, porId.get(m.id), m)));
  return [...porId.values()].sort((x, y) => x.ts - y.ts).slice(-CHAT_MAX);
}
async function chatTraer(forzar) {
  if (!useSupabase()) return false;
  chatUltimaConsulta = Date.now();
  const rev = await Store.rev(CHAT_FILA);
  if (!forzar && rev && rev === chatRev) return false;
  const doc = await Store.remote(CHAT_FILA),
    antes = state.chat.length;
  chatRev = (doc && doc.rev) || rev;
  state.chat = mezclarChat(state.chat, (doc && doc.mensajes) || []);
  return state.chat.length !== antes;
}
async function chatEnviar(texto) {
  const limpio = String(texto || "").trim().slice(0, 2000);
  if (!limpio) return;
  const m = { id: uid(), autor: state.userId || "", nombre: state.user || "", texto: limpio, ts: Date.now() };
  ((state.chat = mezclarChat(state.chat, [m])), chatMarcarLeido(), chatPintar(true));
  if (!useSupabase()) return;
  // Se relee antes de guardar y se confirma después: si otro guardó en el
  // medio y el mensaje no quedó, se vuelve a mandar mezclado.
  for (let intento = 0; intento < 3; intento++) {
    try {
      const remoto = await Store.remote(CHAT_FILA);
      state.chat = mezclarChat(state.chat, (remoto && remoto.mensajes) || []);
      chatRev = await Store.save({ mensajes: state.chat }, false, CHAT_FILA);
      const confirmado = await Store.remote(CHAT_FILA);
      if (confirmado && (confirmado.mensajes || []).some((x) => x.id === m.id)) {
        chatRev = confirmado.rev || chatRev;
        delete m.fallo;
        return chatPintar();
      }
    } catch (err) {}
  }
  ((m.fallo = true), chatPintar(), flash("No se pudo mandar el mensaje. Probá de nuevo.", true));
}
function chatHora(ts) {
  const f = new Date(ts);
  return String(f.getHours()).padStart(2, "0") + ":" + String(f.getMinutes()).padStart(2, "0");
}
function chatDia(ts) {
  const hoy = isoOf(new Date()),
    dia = isoOf(new Date(ts));
  if (dia === hoy) return "Hoy";
  if (dia === isoOf(addDays(new Date(), -1))) return "Ayer";
  return new Date(ts).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}
// ── Movimientos: los hitos de las tarjetas, de todo el tablero ──
// Sale de la Actividad que cada tarjeta ya registra (creada, pasó de etapa,
// quién está en acción, publicada, de baja). No se guarda nada nuevo: viaja
// con las tarjetas y se actualiza con el mismo pulso que el tablero.
const MOV_DIAS = 45,
  MOV_MAX = 80;
function movimientos() {
  const desde = Date.now() - MOV_DIAS * 86400000,
    lista = [];
  state.cards.forEach((c) =>
    (c.actividad || []).forEach((a) => a && a.ts > desde && lista.push({ ts: a.ts, autor: a.autor || "", texto: a.texto || "", card: c })),
  );
  return lista.sort((a, b) => b.ts - a.ts).slice(0, MOV_MAX);
}
function movClaveVisto() {
  return "coto.mov.visto." + (state.userId || state.user || "");
}
function movVistoHasta() {
  try {
    const v = localStorage.getItem(movClaveVisto());
    // La primera vez no se cuenta todo lo de antes como novedad.
    if (v === null) return (localStorage.setItem(movClaveVisto(), String(Date.now())), Date.now());
    return +v;
  } catch (e) {
    return Date.now();
  }
}
function movEsMio(m) {
  return !!state.user && m.autor.toLowerCase() === String(state.user).toLowerCase();
}
function movNuevos() {
  const desde = movVistoHasta();
  return movimientos().filter((m) => m.ts > desde && !movEsMio(m)).length;
}
function movMarcarVisto() {
  try {
    localStorage.setItem(movClaveVisto(), String(Date.now()));
  } catch (e) {}
}
function movimientosHTML() {
  const lista = movimientos();
  if (!lista.length)
    return '<div class="chat-vacio"><b>Todavía no hay movimientos.</b><span>Acá aparece cada vez que alguien crea una tarjeta, la pasa de etapa, toma una en acción o publica un curso.</span></div>';
  let dia = "";
  return lista
    .map((m) => {
      const d = chatDia(m.ts),
        quien = TEAM.find((x) => x.nombre.toLowerCase() === m.autor.toLowerCase()),
        tono = estadoDe(m.card.estado).dot;
      let html = "";
      if (d !== dia) ((dia = d), (html += '<div class="chat-dia"><span>' + esc(d) + "</span></div>"));
      return (
        html +
        '<button type="button" class="mov" data-action="chat:card" data-id="' +
        m.card.id +
        '" style="--tono:' +
        tono +
        '"><span class="chat-av">' +
        (quien ? avatarHTML(quien.id, true) : '<span class="avatar sm">' + esc((m.autor || "?").slice(0, 1).toUpperCase()) + "</span>") +
        '</span><span class="mov-tx"><b>' +
        esc(m.card.titulo || "Sin título") +
        '</b><span><span class="mov-quien">' +
        esc((quien && quien.nombre) || m.autor || "Alguien") +
        "</span> " +
        esc(m.texto) +
        '</span></span><span class="chat-h">' +
        chatHora(m.ts) +
        "</span></button>"
      );
    })
    .join("");
}
function chatMensajesHTML() {
  if (!state.chat.length)
    return '<div class="chat-vacio"><b>Todavía no hay mensajes.</b><span>Lo que escribas acá lo ve todo el equipo, en cualquier vista.</span></div>';
  let dia = "",
    previo = null;
  return state.chat
    .map((m) => {
      const d = chatDia(m.ts),
        mio = chatEsMio(m),
        seguido = previo && previo.autor === m.autor && previo.nombre === m.nombre && m.ts - previo.ts < 5 * 60000 && d === dia,
        quien = (m.autor && member(m.autor)) || null,
        nombre = (quien && quien.nombre) || m.nombre || "Alguien";
      let html = "";
      if (d !== dia) ((dia = d), (html += '<div class="chat-dia"><span>' + esc(d) + "</span></div>"));
      previo = m;
      return (
        html +
        '<div class="chat-m' +
        (mio ? " mio" : "") +
        (seguido ? " seguido" : "") +
        (m.fallo ? " fallo" : "") +
        '">' +
        (mio ? "" : '<span class="chat-av">' + (seguido ? "" : quien ? avatarHTML(quien.id, true) : '<span class="avatar sm">' + esc(nombre.slice(0, 1).toUpperCase()) + "</span>") + "</span>") +
        '<div class="chat-b">' +
        (mio || seguido ? "" : '<span class="chat-quien">' + esc(nombre) + "</span>") +
        '<span class="chat-t">' +
        esc(m.texto).replace(/\n/g, "<br>") +
        '</span><span class="chat-h">' +
        (m.fallo ? "no se mandó · " : "") +
        chatHora(m.ts) +
        "</span></div></div>"
      );
    })
    .join("");
}
function chatArmar() {
  if ($("#chatBtn")) return;
  const btn = document.createElement("button");
  ((btn.id = "chatBtn"),
    (btn.className = "chat-fab"),
    (btn.type = "button"),
    btn.setAttribute("data-action", "chat:toggle"),
    btn.setAttribute("aria-label", "Novedades del equipo: movimientos y mensajes"),
    (btn.title = "Novedades del equipo"),
    (btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12.2c0 4-3.6 7.1-8 7.1-1.1 0-2.2-.2-3.1-.6L4 20l1.3-3.6C4.5 15.2 4 13.8 4 12.2 4 8.3 7.6 5 12 5s8 3.3 8 7.2Z"/></svg><span class="chat-badge" id="chatBadge" hidden></span>'));
  const panel = document.createElement("section");
  ((panel.id = "chatPanel"),
    (panel.className = "chat-panel"),
    (panel.hidden = true),
    panel.setAttribute("aria-label", "Novedades del equipo"),
    (panel.innerHTML =
      '<header class="chat-head"><div><h2>Novedades del equipo</h2><span>Lo ve todo el equipo</span></div><button type="button" class="chat-x" data-action="chat:toggle" aria-label="Cerrar las novedades">✕</button></header>' +
      '<div class="chat-tabs" role="tablist"><button type="button" role="tab" data-action="chat:tab" data-tab="mov" id="chatTabMov">Movimientos<span class="chat-tab-n" hidden></span></button>' +
      '<button type="button" role="tab" data-action="chat:tab" data-tab="msj" id="chatTabMsj">Mensajes<span class="chat-tab-n" hidden></span></button></div>' +
      '<div class="chat-lista" id="chatLista" aria-live="polite"></div>' +
      '<form class="chat-form" id="chatForm"><textarea id="chatTexto" rows="1" maxlength="2000" placeholder="Escribile al equipo…" aria-label="Mensaje"></textarea><button type="submit" class="chat-enviar" aria-label="Enviar">➤</button></form>'));
  (document.body.appendChild(panel), document.body.appendChild(btn));
  const texto = panel.querySelector("#chatTexto");
  panel.querySelector("#chatForm").addEventListener("submit", (ev) => {
    (ev.preventDefault(), chatEnviar(texto.value), (texto.value = ""), (texto.style.height = ""), texto.focus());
  });
  texto.addEventListener("keydown", (ev) => {
    // Enter manda; Shift+Enter hace un renglón nuevo, como en cualquier chat.
    if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing)
      (ev.preventDefault(), panel.querySelector("#chatForm").requestSubmit());
    if (ev.key === "Escape") (ev.stopPropagation(), chatAlternar(false));
  });
  texto.addEventListener("input", () => {
    ((texto.style.height = "auto"), (texto.style.height = Math.min(texto.scrollHeight, 120) + "px"));
  });
}
function chatPintar(alFinal) {
  const lista = $("#chatLista"),
    badge = $("#chatBadge");
  if (!lista) return;
  const enMov = chatTab === "mov",
    cerca = lista.scrollHeight - lista.scrollTop - lista.clientHeight < 80,
    arriba = lista.scrollTop;
  if (chatAbierto) enMov ? movMarcarVisto() : chatMarcarLeido();
  lista.classList.toggle("es-mov", enMov);
  lista.innerHTML = enMov ? movimientosHTML() : chatMensajesHTML();
  // Los mensajes se leen de arriba abajo (lo último, abajo); los movimientos
  // al revés, lo último arriba.
  if (!enMov && (alFinal || cerca)) lista.scrollTop = lista.scrollHeight;
  else if (enMov && !alFinal) lista.scrollTop = arriba;
  $("#chatForm").hidden = enMov;
  const nMsj = chatAbierto && !enMov ? 0 : chatNoLeidos(),
    nMov = chatAbierto && enMov ? 0 : movNuevos(),
    n = chatAbierto ? 0 : nMsj + nMov;
  ((badge.hidden = !n), (badge.textContent = n > 9 ? "9+" : String(n)));
  [["#chatTabMov", "mov", nMov], ["#chatTabMsj", "msj", nMsj]].forEach(([sel, id, cuenta]) => {
    const t = $(sel);
    if (!t) return;
    (t.setAttribute("aria-selected", String(chatTab === id)), t.classList.toggle("on", chatTab === id));
    const chip = t.querySelector(".chat-tab-n");
    ((chip.hidden = !cuenta || chatTab === id), (chip.textContent = cuenta > 9 ? "9+" : String(cuenta)));
  });
}
function chatElegirTab(tab) {
  chatTab = tab === "msj" ? "msj" : "mov";
  try {
    localStorage.setItem("coto.novedades.tab", chatTab);
  } catch (e) {}
  chatPintar(true);
  if (chatTab === "msj") $("#chatTexto").focus();
}
function chatAlternar(abrir) {
  chatAbierto = abrir === undefined ? !chatAbierto : abrir;
  const panel = $("#chatPanel");
  if (!panel) return;
  ((panel.hidden = !chatAbierto), $("#chatBtn").classList.toggle("on", chatAbierto));
  if (chatAbierto) {
    (chatPintar(true), chatTab === "msj" && $("#chatTexto").focus());
    chatTraer().then((cambio) => cambio && chatPintar(true), () => {});
  } else chatPintar();
}
function chatArrancar() {
  (chatArmar(), chatPintar());
  chatTraer(true).then(() => chatPintar(), () => {});
  setInterval(() => {
    if (document.hidden) return;
    if (!chatAbierto && Date.now() - chatUltimaConsulta < BACKEND.pollMs) return;
    chatTraer().then((cambio) => cambio && chatPintar(), () => {});
  }, CHAT_ABIERTO_MS);
}
function renderKanban() {
  const lista2 = kanbanCards(),
    html =
      '<div class="kbar">\n    <span class="pill">' +
      lista2.length +
      " tarjeta" +
      (lista2.length !== 1 ? "s" : "") +
      (state.mis && state.userId ? " · mías" : "") +
      '</span>\n    <span class="grow"></span>\n    <button class="btn btn-ghost btn-sm" data-action="data:csv" title="Exportar a CSV lo que estás viendo (respeta los filtros activos)">⬇ CSV</button>\n    <button class="btn btn-ghost btn-sm" data-action="app:print" title="Imprimir o guardar como PDF">🖨 PDF</button>\n    <div class="filt">↕<select data-control="sort">\n      <option value="manual" ' +
      (state.sort === "manual" ? "selected" : "") +
      '>Mi orden</option>\n      <option value="prioridad" ' +
      (state.sort === "prioridad" ? "selected" : "") +
      '>Prioridad</option>\n      <option value="fecha" ' +
      (state.sort === "fecha" ? "selected" : "") +
      '>Fecha</option>\n      <option value="titulo" ' +
      (state.sort === "titulo" ? "selected" : "") +
      ">Título</option>\n    </select></div></div>",
    kcolMax = Math.max(1, ...ESTADOS.map((estado) => lista2.filter((arg) => arg.estado === estado.id).length)),
    txt = ESTADOS.map((estado) => {
      const todas = sortCards(lista2.filter((arg) => arg.estado === estado.id)),
        // Solo Publicado se recorta: es la única que crece para siempre.
        // Las otras son trabajo en curso y tienen un techo natural.
        esPub = estado.id === "finalizado",
        lista = esPub ? todas.filter(publicadoReciente) : todas,
        cantidad2 = todas.filter(isOverdue).length;
      return (
        '<section class="kcol">\n      <div class="kcol-head"><span class="kcol-dot" style="background:' +
        estado.dot +
        '"></span><h3>' +
        estado.nombre +
        "</h3>\n        " +
        (cantidad2 ? '<span class="kcol-over" title="vencidas">⚑ ' + cantidad2 + "</span>" : "") +
        '\n        <span class="kcol-count">' +
        lista.length +
        '</span></div>\n      <div class="kcol-load"><div class="kcol-load-bar" style="width:' +
        Math.round((lista.length / kcolMax) * 100) +
        "%;background:" +
        estado.dot +
        '"></div></div>\n      <div class="kcol-body" data-estado="' +
        estado.id +
        '">' +
        (lista.map(cardKanban).join("") ||
          '<div style="font-size:12px;color:var(--ink-soft);padding:10px;text-align:center">— vacío —</div>') +
        (esPub ? pubHistoricoBotonHTML(todas.length, lista.length, "kcol-mas") : "") +
        '</div>\n      <div class="quick-add"><input data-quickadd="' +
        estado.id +
        '" placeholder="+ Agregar… (Enter)"></div>\n    </section>'
      );
    }).join("");
  return (
    equipoCirculosHTML() +
    html +
    '<div class="kanban">' +
    txt +
    "</div>"
  );
}
function cardsOnDay(lista, iso) {
  return lista.filter((arg) => {
    const val = arg.inicio || arg.fin,
      val2 = arg.fin || arg.inicio;
    if (!val) return false;
    return iso >= val && iso <= val2;
  });
}
function renderCalendario() {
  const tarjetas = filteredBoard(),
    fecha = state.calCursor,
    txt =
      state.calMode === "mes"
        ? MESES[fecha.getMonth()] + " " + fecha.getFullYear()
        : "Semana del " + fmtShort(isoOf(weekStart(fecha))),
    html =
      '<div class="cal-head">\n    <button class="btn btn-sm" data-action="cal:hoy">Hoy</button>\n    <button class="btn btn-icon btn-ghost" data-action="cal:prev">‹</button>\n    <button class="btn btn-icon btn-ghost" data-action="cal:next">›</button>\n    <div class="cal-title">' +
      txt +
      "</div>" +
      calSaltoHTML(fecha) +
      '\n    <div style="margin-left:auto" class="tabs">\n      <button class="tab ' +
      (state.calMode === "mes" ? "active" : "") +
      '" data-action="cal:mes">Mes</button>\n      <button class="tab ' +
      (state.calMode === "semana" ? "active" : "") +
      '" data-action="cal:semana">Semana</button>\n    </div></div>',
    txt2 = DOW.map((dia) => '<div class="cal-dow">' + dia + "</div>").join(""),
    html2 =
      state.calMode === "mes"
        ? monthGrid(tarjetas, fecha, txt2)
        : '<div class="cal-grid cal-week">' + txt2 + weekCells(tarjetas, fecha) + "</div>";
  return (
    '<div class="cal-layout"><div class="cal-main">' + html + html2 + "</div></div>"
  );
}
function cardsInRange(lista, iso, iso2) {
  return lista.filter((arg) => {
    const val = arg.inicio || arg.fin,
      val2 = arg.fin || arg.inicio;
    if (!val) return false;
    return val <= iso2 && val2 >= iso;
  });
}
function assignLanes(lista2) {
  const lista = lista2
    .filter((arg) => arg.inicio || arg.fin)
    .map((arg) => ({
      c: arg,
      a: arg.inicio || arg.fin,
      b: arg.fin || arg.inicio,
    }));
  lista.sort(
    (arg, arg2) =>
      arg.a.localeCompare(arg2.a) ||
      arg2.b.localeCompare(arg.b) ||
      String(arg.c.titulo).localeCompare(String(arg2.c.titulo)),
  );
  const lista3 = [];
  return (
    lista.forEach((arg) => {
      let n = 0;
      while (n < lista3.length && lista3[n] >= arg.a) n++;
      ((lista3[n] = arg.b), (arg.lane = n));
    }),
    lista
  );
}
function monthGrid(tarjetas, fecha, txt) {
  const fecha2 = new Date(fecha.getFullYear(), fecha.getMonth(), 1),
    n = (fecha2.getDay() + 6) % 7,
    n2 = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDate(),
    val = Math.ceil((n + n2) / 7),
    fecha3 = weekStart(fecha2),
    val2 = assignLanes(cardsInRange(tarjetas, isoOf(fecha3), isoOf(addDays(fecha3, val * 7 - 1))));
  let txt2 = "";
  for (let i = 0; i < val; i++) txt2 += weekRow(addDays(fecha3, i * 7), val2, fecha);
  return '<div class="cal-month"><div class="cal-dows">' + txt + "</div>" + txt2 + "</div>";
}
function weekRow(fecha3, lista3, fecha2) {
  const n = 4,
    iso = isoOf(fecha3),
    iso2 = isoOf(addDays(fecha3, 6));
  let txt = "";
  for (let i = 0; i < 7; i++) {
    const fecha = addDays(fecha3, i),
      iso3 = isoOf(fecha),
      flag = fecha.getMonth() !== fecha2.getMonth(),
      flag2 = iso3 === todayISO();
    txt +=
      '<div class="cwd ' +
      (flag ? "out" : "") +
      " " +
      (flag2 ? "today" : "") +
      '" data-action="cal:goto" data-iso="' +
      iso3 +
      '"><span class="cwd-n">' +
      fecha.getDate() +
      "</span></div>";
  }
  const lista = lista3.filter((arg) => arg.a <= iso2 && arg.b >= iso),
    val = Math.min(
      n,
      lista.reduce((arg2, arg) => Math.max(arg2, arg.lane + 1), 0),
    );
  let txt2 = "";
  lista
    .filter((arg) => arg.lane < n)
    .forEach((arg) => {
      const n2 = arg.a < iso ? 0 : daysBetween(iso, arg.a),
        n3 = arg.b > iso2 ? 6 : daysBetween(iso, arg.b),
        flag3 = arg.a < iso,
        flag4 = arg.b > iso2,
        vencida = isOverdue(arg.c);
      txt2 +=
        '<button class="cal-bar' +
        (flag3 ? " cl" : "") +
        (flag4 ? " cr" : "") +
        (vencida ? " overdue" : "") +
        '" draggable="true" data-drag="cal" data-cat="' +
        primaryCat(arg.c) +
        '" data-id="' +
        arg.c.id +
        '" data-action="card:open" title="' +
        esc(arg.c.titulo) +
        ' — arrastrá para reprogramar" style="grid-column:' +
        (n2 + 1) +
        "/" +
        (n3 + 2) +
        ";grid-row:" +
        (arg.lane + 1) +
        '"><span>' +
        esc(arg.c.titulo) +
        "</span></button>";
    });
  const lista2 = lista.filter((arg) => arg.lane >= n);
  let txt3 = "";
  if (lista2.length)
    for (let i2 = 0; i2 < 7; i2++) {
      const iso4 = isoOf(addDays(fecha3, i2)),
        cantidad = lista2.filter((arg) => arg.a <= iso4 && arg.b >= iso4).length;
      if (cantidad)
        txt3 +=
          '<button class="cal-bar-more" data-action="cal:goto" data-iso="' +
          iso4 +
          '" style="grid-column:' +
          (i2 + 1) +
          ";grid-row:" +
          (n + 1) +
          '">+' +
          cantidad +
          "</button>";
    }
  const txt4 = Math.max(1, val) + (lista2.length ? 1 : 0);
  return (
    '<div class="cal-wk" style="--lanes:' +
    txt4 +
    '">\n    <div class="cal-wk-days">' +
    txt +
    '</div>\n    <div class="cal-wk-bars" style="grid-template-rows:repeat(' +
    txt4 +
    ',var(--bar-h))">' +
    txt2 +
    txt3 +
    "</div>\n  </div>"
  );
}
// Reemplaza al calendario chico que estaba al costado repitiendo el mes que
// ya se veía al lado. Ir al mes de al lado son las flechas; ir a uno lejano,
// esto — y ocupa una fracción de los 214 px que se llevaba el otro.
function calSaltoHTML(fecha) {
  const anio = fecha.getFullYear(),
    anios = [];
  for (let a = anio - 3; a <= anio + 2; a++) anios.push(a);
  return (
    '<div class="cal-mes-sel"><select data-action="cal:mes-sel" aria-label="Mes">' +
    MESES.map(
      (m, i) =>
        '<option value="' + i + '"' + (i === fecha.getMonth() ? " selected" : "") + ">" + esc(m) + "</option>",
    ).join("") +
    '</select><select data-action="cal:anio-sel" aria-label="Año">' +
    anios
      .map((a) => '<option value="' + a + '"' + (a === anio ? " selected" : "") + ">" + a + "</option>")
      .join("") +
    "</select></div>"
  );
}
function weekStart(fecha2) {
  const fecha = new Date(fecha2),
    n = (fecha.getDay() + 6) % 7;
  return addDays(fecha, -n);
}
function dayChip(tarjeta) {
  const vencida = isOverdue(tarjeta);
  return (
    '<div class="cal-chip ' +
    (vencida ? "overdue" : "") +
    '" data-cat="' +
    primaryCat(tarjeta) +
    '" data-id="' +
    tarjeta.id +
    '" data-action="card:open" title="' +
    esc(tarjeta.titulo) +
    '">' +
    esc(tarjeta.titulo) +
    "</div>"
  );
}
function cellHTML(arg, iso, flag) {
  const flag2 = iso === todayISO(),
    lista = cardsOnDay(arg, iso),
    n = state.calMode === "mes" ? 3 : 20,
    txt =
      lista.slice(0, n).map(dayChip).join("") +
      (lista.length > n ? '<span class="cal-more">+' + (lista.length - n) + " más</span>" : ""),
    fecha = parseISO(iso);
  return (
    '<div class="cal-cell ' +
    (flag ? "out" : "") +
    " " +
    (flag2 ? "today" : "") +
    '"><div class="cal-day">' +
    fecha.getDate() +
    "</div>" +
    txt +
    "</div>"
  );
}
function weekCells(tarjetas, fecha) {
  const fecha2 = weekStart(fecha);
  let txt = "";
  for (let i = 0; i < 7; i++) {
    const fecha3 = addDays(fecha2, i);
    txt += cellHTML(tarjetas, isoOf(fecha3), false);
  }
  return txt;
}
function groupCards(lista) {
  const fn = (arg, arg2) => (arg.inicio || arg.fin).localeCompare(arg2.inicio || arg2.fin);
  if (!state.tlGroup)
    return [
      {
        label: null,
        cards: lista.slice().sort(fn),
      },
    ];
  const mapa = new Map();
  lista.forEach((arg) => {
    let val,
      val2,
      txt = "";
    if (state.tlGroup === "persona") {
      val = arg.responsable || "zz";
      const def = member(arg.responsable);
      ((val2 = def ? def.nombre : "Sin responsable"), (txt = "👤"));
    } else
      state.tlGroup === "sector"
        ? ((val = primaryCat(arg)), (val2 = sectorName(val) || "Sin sector"), (txt = "🎨"))
        : ((val = arg.tipo),
          (val2 = (allTipos()[arg.tipo] || {}).nombre || arg.tipo),
          (txt = (allTipos()[arg.tipo] || {}).icon || ""));
    if (!mapa.has(val))
      mapa.set(val, {
        label: val2,
        icon: txt,
        cards: [],
      });
    mapa.get(val).cards.push(arg);
  });
  const lista2 = [...mapa.values()];
  return (
    lista2.forEach((doc2) => doc2.cards.sort(fn)),
    lista2.sort((arg, arg2) => arg.label.localeCompare(arg2.label))
  );
}
function tlWindow() {
  const fecha = new Date(),
    n = fecha.getFullYear(),
    n2 = fecha.getMonth();
  if (state.tlRange === "sem") {
    const fecha2 = weekStart(fecha);
    return [isoOf(fecha2), isoOf(addDays(fecha2, 6))];
  }
  if (state.tlRange === "mes") return [isoOf(new Date(n, n2, 1)), isoOf(new Date(n, n2 + 1, 0))];
  if (state.tlRange === "tri") {
    const n3 = Math.floor(n2 / 3) * 3;
    return [isoOf(new Date(n, n3, 1)), isoOf(new Date(n, n3 + 3, 0))];
  }
  if (state.tlRange === "anio") return [isoOf(new Date(n, 0, 1)), isoOf(new Date(n, 11, 31))];
  return null;
}
function renderTimeline() {
  let lista = filteredBoard().filter((arg) => arg.inicio || arg.fin);
  const val3 = tlWindow();
  if (val3)
    lista = lista.filter((arg) => {
      const val = arg.inicio || arg.fin,
        val2 = arg.fin || arg.inicio;
      return val <= val3[1] && val2 >= val3[0];
    });
  const html =
    '<div class="tl-toolbar">\n    <div class="filt">🕒<select data-control="tlRange">\n      <option value="todo" ' +
    (state.tlRange === "todo" ? "selected" : "") +
    '>Todo</option>\n      <option value="sem" ' +
    (state.tlRange === "sem" ? "selected" : "") +
    '>Esta semana</option>\n      <option value="mes" ' +
    (state.tlRange === "mes" ? "selected" : "") +
    '>Este mes</option>\n      <option value="tri" ' +
    (state.tlRange === "tri" ? "selected" : "") +
    '>Este trimestre</option>\n      <option value="anio" ' +
    (state.tlRange === "anio" ? "selected" : "") +
    // El selector "Compacto / Detalle" se sacó: existía para mostrar las fases
    // de cada proyecto, y las fases ya no están. Queda una sola vista, la que
    // dice de qué tipo es cada cosa y quién la tiene.
    '>Este año</option></select></div>\n    <div class="filt">▣<select data-control="tlGroup">\n      <option value="" ' +
    (state.tlGroup === "" ? "selected" : "") +
    '>Sin agrupar</option>\n      <option value="persona" ' +
    (state.tlGroup === "persona" ? "selected" : "") +
    '>Por persona</option>\n      <option value="sector" ' +
    (state.tlGroup === "sector" ? "selected" : "") +
    '>Por sector</option>\n      <option value="tipo" ' +
    (state.tlGroup === "tipo" ? "selected" : "") +
    '>Por tipo</option></select></div>\n    <span class="pill">' +
    lista.length +
    " proyecto" +
    (lista.length !== 1 ? "s" : "") +
    "</span></div>";
  if (!lista.length)
    return (
      '<div class="tl-full">' +
      html +
      emptyState(
        "🗓",
        "Sin proyectos en este período",
        "Cambiá el filtro de tiempo o asigná fechas a las tarjetas.",
      ) +
      "</div>"
    );
  let val4 = null,
    val5 = null;
  const fn = (inicio) => {
    if (!inicio) return;
    if (!val4 || inicio < val4) val4 = inicio;
    if (!val5 || inicio > val5) val5 = inicio;
  };
  lista.forEach((arg) => {
    (fn(arg.inicio),
      fn(arg.fin),
      (arg.fases || []).forEach((arg2) => {
        (fn(arg2.inicio), fn(arg2.fin), (arg2.tareas || []).forEach((arg3) => fn(arg3.fecha)));
      }));
  });
  if (val3) ((val4 = val3[0]), (val5 = val3[1]));
  else fn(todayISO());
  const iso = isoOf(addDays(parseISO(val4), -3)),
    iso2 = isoOf(addDays(parseISO(val5), 4)),
    txt = daysBetween(iso, iso2) + 1,
    txt2 = "max(100%, " + txt * 26 + "px)",
    n2 = 100 / txt,
    fn2 = (inicio) => daysBetween(iso, inicio) * n2,
    fn3 = (inicio, fin) => {
      return (
        (inicio = inicio || fin),
        (fin = fin || inicio),
        {
          left: fn2(inicio),
          w: Math.max(n2, (daysBetween(inicio, fin) + 1) * n2),
        }
      );
    };
  let txt3 = "",
    fecha = parseISO(iso);
  while (isoOf(fecha) <= iso2) {
    const iso3 = isoOf(new Date(fecha.getFullYear(), fecha.getMonth(), 1));
    ((txt3 +=
      '<div class="tl-month" style="left:' +
      fn2(iso3 < iso ? iso : iso3) +
      '%">' +
      MESES[fecha.getMonth()].slice(0, 3) +
      " " +
      fecha.getFullYear() +
      "</div>"),
      (fecha = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 1)));
  }
  let txt4 = "";
  for (let i = 0; i < txt; i++) {
    const n3 = addDays(parseISO(iso), i).getDay();
    if (n3 === 0 || n3 === 6)
      txt4 += '<div class="tl-weekend" style="left:' + i * n2 + "%;width:" + n2 + '%"></div>';
    // Además del sombreado del fin de semana, una línea al arrancar cada lunes:
    // sin eso no se veía dónde termina una semana y empieza la otra, y las
    // barras parecían flotar sobre un fondo continuo.
    if (n3 === 1) txt4 += '<div class="tl-weekline" style="left:' + i * n2 + '%"></div>';
  }
  const val6 = fn2(todayISO()),
    fn4 = () => 40;
  let txt5 = "",
    txt6 = "";
  return (
    groupCards(lista).forEach((doc2) => {
      (doc2.label !== null &&
        ((txt5 +=
          '<div class="tl-group-l" style="height:33px">' +
          doc2.icon +
          " " +
          esc(doc2.label) +
          '<span style="margin-left:auto">' +
          doc2.cards.length +
          "</span></div>"),
        (txt6 += '<div class="tl-group-r" style="height:33px"></div>')),
        doc2.cards.forEach((tarjeta) => {
          // Antes acá iba el avatar del RESPONSABLE, un campo que quedó sin uso
          // cuando el equipo pasó a trabajar con "asignados": la mayoría de las
          // filas mostraba un punto gris y unas pocas una inicial, sin que se
          // entendiera la diferencia. Ahora el punto es del color del sector
          // (que es lo que la barra ya usa) y debajo va el tipo y quién la tiene.
          const gente = equipoDe(tarjeta)
            .filter((v, i, arr) => v && arr.indexOf(v) === i)
            .map((id) => (member(id) || {}).nombre)
            .filter(Boolean);
          txt5 +=
            '<div class="tl-rl" style="height:' +
            fn4() +
            'px" data-id="' +
            tarjeta.id +
            '" data-action="card:open">\n        <span class="tl-dot" data-cat="' +
            primaryCat(tarjeta) +
            '" title="' +
            esc(primaryCat(tarjeta) ? sectorName(primaryCat(tarjeta)) || "Sin sector" : "Sin sector") +
            '"></span>\n        <div style="overflow:hidden"><div class="tl-rl-title">' +
            esc(tarjeta.titulo) +
            '</div>\n        <div class="tl-rl-sub">' +
            ((allTipos()[tarjeta.tipo] || {}).icon || "•") +
            " " +
            esc((allTipos()[tarjeta.tipo] || {}).nombre || tarjeta.tipo) +
            (gente.length ? " · " + esc(gente.join(", ")) : ' · <i>sin asignar</i>') +
            "</div></div></div>";
          const val = fn3(tarjeta.inicio, tarjeta.fin),
            // Diez barras de diez colores de sector no dejaban ver cuáles dos
            // estaban atrasadas, que es lo único que se le pide a un panorama.
            // Ahora la forma dice el estado y el sector queda en el punto de
            // color de la izquierda, que ya estaba.
            est = estadoTarjeta(tarjeta);
          txt6 +=
            '<div class="tl-track" style="height:' +
            fn4() +
            'px">\n        <div class="tl-bar est-' +
            (est || "neutro") +
            '" draggable="true" data-drag="tl" data-cat="' +
            primaryCat(tarjeta) +
            '" data-id="' +
            tarjeta.id +
            '" data-action="card:open" title="' +
            esc(tarjeta.titulo) +
            ' — arrastrá para reprogramar" style="left:' +
            val.left +
            "%;width:" +
            val.w +
            '%;top:9px"><span>' +
            esc(tarjeta.titulo) +
            "</span></div>\n      </div>";
        }));
    }),
    '<div class="tl-full">' +
      html +
      '<div class="tl-wrap"><div class="tl-grid">\n    <div class="tl-left"><div class="tl-corner">Proyecto</div><div class="tl-rows-left">' +
      txt5 +
      '</div></div>\n    <div class="tl-right"><div style="width:' +
      txt2 +
      '">\n      <div class="tl-months" style="width:100%">' +
      txt3 +
      '</div>\n      <div class="tl-canvas" data-tlstart="' +
      iso +
      '" data-tldays="' +
      txt +
      '" style="position:relative;width:100%">' +
      txt4 +
      txt6 +
      '<div class="tl-today" style="left:' +
      val6 +
      '%"></div></div>\n    </div></div>\n  </div></div></div>'
  );
}
function mapaFilter(lista) {
  const val = state.filters;
  return lista.filter((tarjeta) => {
    if (val.sector === "__sin_sector__") {
      if ((tarjeta.sectores || []).length) return false;
    } else if (val.sector && !(tarjeta.sectores || []).includes(val.sector)) return false;
    if (val.cursoEstado === "activo" && tarjeta.enActualizacion) return false;
    if (val.cursoEstado === "actualizando" && !tarjeta.enActualizacion) return false;
    if (val.texto && !cardCoincideTexto(tarjeta, val.texto)) return false;
    return true;
  });
}
function invCard(arg) {
  return arg.tipo === "curso" ? cursoCard(arg) : arg.tipo === "edu-point" ? eduCard(arg) : recursoCard(arg);
}
// Los Edu Points del Planner: la sección miraba solo los colocados y quedaba
// vacía aunque hubiera varios en curso, que es lo que se quería mirar.
function eduPointsEnPlanner() {
  return boardCards().filter((tarjeta) => tarjeta.tipo === "edu-point");
}
// ===== Mapa =====
// Las cinco secciones y qué hay en cada una. El número de cada pestaña, las
// burbujas y la grilla salen de esta misma función: así nunca dicen distinto.
const MAPA_SECCION_LABELS = {
  todos: "Todo lo publicado",
  cursos: "Cursos e-learning",
  "edu-points": "Edu Points",
  contenido: "Contenido audiovisual",
  bajas: "Dados de baja",
};
function mapaLista(sec) {
  if (sec === "cursos") return state.cards.filter((t) => t.tipo === "curso" && inInventory(t));
  if (sec === "edu-points") return state.cards.filter((t) => t.tipo === "edu-point" && inInventory(t)).concat(eduPointsEnPlanner());
  if (sec === "contenido") return state.cards.filter((t) => INV_KIND[t.tipo] === "contenido" && inInventory(t));
  if (sec === "bajas") return state.cards.filter((t) => t.publicado && t.activo === false && inventoryKind(t));
  return state.cards.filter(inInventory);
}
// Cuántos hay por sector. Uno con dos sectores cuenta en los dos, que es lo
// mismo que se ve al entrar a cada uno.
function mapaPorSector(lista) {
  const conteo = {};
  lista.forEach((t) => {
    const secs = (t.sectores || []).length ? t.sectores : ["__sin_sector__"];
    secs.forEach((s) => (conteo[s] = (conteo[s] || 0) + 1));
  });
  return Object.keys(conteo)
    .map((sec) => ({ sec, n: conteo[sec], nombre: sec === "__sin_sector__" ? "Sin sector" : sectorName(sec) || sec }))
    .sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, "es"));
}
// Acomoda las burbujas: de la más grande a la más chica, cada una en el primer
// lugar libre de una espiral que arranca en el centro. Es siempre el mismo
// dibujo para los mismos números, así que cada sector queda donde uno se
// acuerda que estaba.
function mapaEmpacar(datos, ancho) {
  const angosto = ancho < 760,
    alto = angosto ? ancho * 1.35 : 470,
    minimo = angosto ? 37 : 45,
    maximo = angosto ? 72 : 112,
    suma = datos.reduce((a, d) => a + d.n, 0) || 1,
    k = Math.sqrt((ancho * alto * (angosto ? 0.5 : 0.44)) / Math.PI / suma),
    estira = angosto ? 0.8 : 2.5,
    puestas = [];
  datos.forEach((d) => {
    const r = Math.max(minimo, Math.min(maximo, k * Math.sqrt(d.n)));
    for (let i = 0; i < 6000; i++) {
      const a = i * 0.32,
        dist = 1.1 * a,
        x = Math.cos(a) * dist * estira,
        y = Math.sin(a) * dist;
      if (Math.abs(x) + r > ancho / 2) continue;
      if (puestas.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + r + 7)) {
        puestas.push({ d, r, x, y });
        return;
      }
    }
  });
  const izq = Math.min(...puestas.map((p) => p.x - p.r)),
    der = Math.max(...puestas.map((p) => p.x + p.r)),
    arr = Math.min(...puestas.map((p) => p.y - p.r)),
    aba = Math.max(...puestas.map((p) => p.y + p.r)),
    corre = (ancho - (der - izq)) / 2 - izq;
  return { alto: Math.ceil(aba - arr) + 24, puestas: puestas.map((p) => ({ d: p.d, r: p.r, x: p.x + corre, y: p.y - arr + 12 })) };
}
function mapaAnchoBurbujas() {
  const v = $("#view"),
    w = v ? v.clientWidth : window.innerWidth;
  return Math.max(300, Math.min(1320, w - (w < 760 ? 28 : 44)));
}
function mapaBurbujasHTML(lista) {
  const datos = mapaPorSector(lista);
  if (!datos.length) return "";
  const ancho = mapaAnchoBurbujas(),
    { alto, puestas } = mapaEmpacar(datos, ancho);
  return `<div class="burbujas" style="width:${ancho}px;height:${alto}px">${puestas
    .map(
      (p, i) =>
        `<button class="burb${p.r < 56 ? " chica" : p.r > 84 ? " grande" : ""}" data-cat="${esc(p.d.sec)}" data-action="mapa:bubble" data-sector="${esc(p.d.sec)}" style="left:${(p.x - p.r).toFixed(1)}px;top:${(p.y - p.r).toFixed(1)}px;width:${(p.r * 2).toFixed(1)}px;--i:${i}" title="${esc(p.d.nombre)}: ${p.d.n}"><span class="burb-in"><span class="burb-ic">${iconoSectorHTML(p.d.sec)}</span><span class="burb-n">${esc(p.d.nombre)}</span><b>${p.d.n}</b></span></button>`,
    )
    .join("")}</div>`;
}
let mapaAnchoDibujado = 0;
window.addEventListener("resize", () => {
  if (state.view !== "mapa" || !document.querySelector(".burbujas")) return;
  const w = mapaAnchoBurbujas();
  if (Math.abs(w - mapaAnchoDibujado) > 12) ((mapaAnchoDibujado = w), render());
});
function mapaCardHTML(t) {
  if (inInventory(t) || t.activo === false) return invCard(t);
  return desarrolloCard(t);
}
function mapaRecientesTope() {
  const n = Math.floor((($("#view") || {}).clientWidth - 26) / 273);
  return n >= 3 ? n : 4;
}
function mapaRecientesHTML(lista) {
  const ult = lista
    .map((c) => ({ c, f: fechaPublicacionCard(c) || String((c.catalogo || {}).anio || "").trim() }))
    .filter((x) => /^\d{4}/.test(x.f))
    // Un curso de 2014 al que se le selló la fecha hace poco no es una novedad:
    // si su ficha dice un año anterior, manda el de la ficha.
    .map((x) => {
      const anio = String((x.c.catalogo || {}).anio || "").trim();
      return /^\d{4}$/.test(anio) && anio < x.f.slice(0, 4) ? { c: x.c, f: anio } : x;
    })
    .sort((a, b) => b.f.localeCompare(a.f) || a.c.titulo.localeCompare(b.c.titulo, "es"))
    // Una fila justa, sin huecos: tantas como entran en el ancho.
    .slice(0, mapaRecientesTope());
  if (!ult.length) return "";
  return `<h3 class="pil">Lo último que publicamos</h3><div class="cursos-grid">${ult.map((x) => invCard(x.c)).join("")}</div>`;
}
function mapaSectorPaginaHTML(lista) {
  const sec = state.filters.sector,
    nombre = sec === "__sin_sector__" ? "Sin sector" : sectorName(sec) || sec,
    otros = mapaPorSector(mapaLista(state.mapaSec)).filter((d) => d.sec !== sec);
  return `<section class="msec" data-cat="${esc(sec)}"><header class="msec-h"><button class="msec-volver" data-action="mapa:sector-clear">← Todos los sectores</button><span class="msec-ic">${iconoSectorHTML(sec)}</span><div class="msec-tx"><h3>${esc(nombre)}</h3><p>${lista.length} ${lista.length === 1 ? "contenido" : "contenidos"} · ${esc(MAPA_SECCION_LABELS[state.mapaSec] || "")}</p></div>${
    sec === "__sin_sector__" ? "" : `<button class="msec-tareas" data-action="mapa:relacionadas" data-sector="${esc(sec)}">Ver sus tareas en el Planner →</button>`
  }</header></section>${
    lista.length ? "" : emptyState("◎", "Nada en esta sección", "Probá con otra pestaña o volvé a todos los sectores.")
  }<div class="cursos-grid">${lista.map(mapaCardHTML).join("")}</div>${
    otros.length
      ? `<h3 class="pil">Otros sectores</h3><div class="msec-otros">${otros
          .map(
            (d) =>
              `<button class="msec-otro" data-cat="${esc(d.sec)}" data-action="mapa:bubble" data-sector="${esc(d.sec)}"><span>${iconoSectorHTML(d.sec)}</span>${esc(d.nombre)}<b>${d.n}</b></button>`,
          )
          .join("")}</div>`
      : ""
  }`;
}
function mapaBandaLadoHTML() {
  const cursos = mapaLista("cursos").length,
    sectores = mapaPorSector(mapaLista("todos")).filter((d) => d.sec !== "__sin_sector__").length;
  return bandaDatoHTML(cursos, cursos === 1 ? "curso activo" : "cursos activos") + bandaDatoHTML(sectores, sectores === 1 ? "sector" : "sectores");
}
function renderMapa() {
  const sec = MAPA_SECCION_LABELS[state.mapaSec] ? state.mapaSec : "todos",
    pestanas = Object.keys(MAPA_SECCION_LABELS)
      .map(
        (id) =>
          `<button class="mapa-sec${sec === id ? " active" : ""}" role="tab" aria-selected="${sec === id}" data-action="mapa:sec" data-sec="${id}">${MAPA_SECCION_LABELS[id]} <b>${mapaFilter(mapaLista(id)).length}</b></button>`,
      )
      .join(""),
    lista = mapaFilter(mapaLista(sec)),
    buscando = state.filters.texto || state.filters.cursoEstado;
  let cuerpo;
  if (state.filters.sector) cuerpo = mapaSectorPaginaHTML(lista);
  else if (sec === "edu-points") cuerpo = sectionEduPoints();
  else if (sec === "bajas") cuerpo = sectionBajas();
  else if (!lista.length)
    cuerpo = emptyState("◎", buscando ? "Sin resultados" : "Todavía no hay nada acá", buscando ? "Probá con otra búsqueda o limpiá los filtros." : "Lo que se publica desde el Planner aparece solo en el Mapa.");
  else if (buscando)
    cuerpo = `<h3 class="pil">${lista.length} ${lista.length === 1 ? "resultado" : "resultados"}</h3><div class="cursos-grid">${lista.map(invCard).join("")}</div>`;
  else ((mapaAnchoDibujado = mapaAnchoBurbujas()), (cuerpo = mapaBurbujasHTML(lista) + mapaRecientesHTML(lista)));
  return `<div class="mapa-secciones" role="tablist">${pestanas}</div>${cuerpo}`;
}
// ===== Seguimiento técnico =====
// Grilla editable que reemplaza al Excel de Categorías y Cursos: cada fila
// vive en state.tecnico (mismo esquema de sync que las tarjetas del
// Planner, ver mergeCards/stampEditedTecnico). Los checkboxes/selects
// escriben directo sobre el estado y no vuelven a dibujar la fila entera —
// así nadie pierde el foco a mitad de una edición.
// Las fechas se guardan en ISO (AAAA-MM-DD) porque así ordenan solas y no
// dependen de la zona horaria, pero se muestran y se escriben en DD/MM/AAAA,
// que es como las lee el equipo. La conversión pasa acá y en applyTecField.
// Las tres fechas de la grilla. Se guardan en ISO y se muestran en DD/MM/AAAA
// (ver tecFechaVer/tecFechaISO); tenerlas listadas en un solo lugar evita que
// agregar una cuarta obligue a acordarse de cuatro sitios distintos.
//
// Hubo dos más, "Actualización" y "Alta en Moodle", que resultaron ser lo
// mismo que "SCORM actualizado" y "Publicación". Se sacaron de la grilla; lo
// que alguien haya llegado a cargar en esos campos sigue en el dato, sin
// mostrarse, por si hiciera falta recuperarlo.
const TEC_FECHAS = ["publicacion", "scorm"];
// Columnas que se pueden mostrar u ocultar, con el grupo bajo el que se
// eligen. "Curso" y la papelera no están acá a propósito: sin el nombre no se
// sabe qué fila se está editando, y sin la ✕ no habría cómo borrarla.
// El orden de esta lista es el orden de la tabla.
const TEC_COLS = [
  { k: "publicacion", label: "Publicación", grupo: "Fechas", tit: "Cuándo se creó el curso en Moodle" },
  { k: "scorm", label: "SCORM actualizado", grupo: "Fechas", tit: "Última vez que se subió el paquete SCORM" },
  // Los grupos son los que arman el encabezado de dos pisos de la grilla.
  // "Producción" abarcaba siete columnas de naturaleza muy distinta —cuatro
  // tildes, un desplegable, un comentario libre y un vínculo—, así que el
  // piso de arriba decía tan poco como no estar.
  { k: "portada", label: "Portada", grupo: "Piezas" },
  { k: "mosaico", label: "Mosaico", grupo: "Piezas" },
  { k: "evaluacion", label: "Evaluación", grupo: "Piezas" },
  { k: "textos", label: "Textos", grupo: "Piezas" },
  { k: "diseno", label: "Diseño", grupo: "Formato" },
  { k: "baja", label: "Estado", grupo: "Seguimiento", tit: "Si el curso sigue vigente o está dado de baja" },
  { k: "estado", label: "Comentario", grupo: "Seguimiento", tit: "Notas de trabajo sobre el curso" },
  { k: "mapa", label: "Mapa", grupo: "Seguimiento", tit: "Tarjeta del Mapa vinculada" },
];
const TEC_CHKS = ["portada", "mosaico", "evaluacion", "textos"];
function tecColLabel(k) {
  const col = TEC_COLS.find((c) => c.k === k);
  return col ? col.label : k;
}
// Qué columnas se ven es preferencia de cada persona, no un dato del área: va
// al navegador y no al documento sincronizado. Con quince columnas nadie
// trabaja mirando las quince, y si viajara al backend la que esconde una
// columna se la escondería a las otras cinco.
const TEC_COLS_KEY = "cf.tecCols.v1";
function tecColsOcultas() {
  if (!state.tecColsOcultas) {
    let guardadas = [];
    try {
      guardadas = JSON.parse(localStorage.getItem(TEC_COLS_KEY) || "[]");
    } catch (e) {}
    state.tecColsOcultas = (Array.isArray(guardadas) ? guardadas : []).filter((k) =>
      TEC_COLS.some((c) => c.k === k),
    );
  }
  return state.tecColsOcultas;
}
function tecColVisible(k) {
  return !tecColsOcultas().includes(k);
}
function tecColsGuardar() {
  try {
    localStorage.setItem(TEC_COLS_KEY, JSON.stringify(tecColsOcultas()));
  } catch (e) {}
}
function tecColToggle(k) {
  const ocultas = tecColsOcultas().slice(),
    i = ocultas.indexOf(k);
  (i === -1 ? ocultas.push(k) : ocultas.splice(i, 1), (state.tecColsOcultas = ocultas));
  // Ordenar por una columna que ya no se ve dejaría la tabla en un orden que
  // no se puede leer. Cae al nombre del curso en vez de quedar sin orden:
  // así la tabla no se reagrupa de golpe y la flecha queda a la vista, en
  // "Curso", para poder deshacerlo.
  if (state.tecOrden === k && ocultas.includes(k)) ((state.tecOrden = "curso"), (state.tecOrdenDir = 1));
  tecColsGuardar();
}
function tecColsTodas() {
  ((state.tecColsOcultas = []), tecColsGuardar());
}
function tecFechaVer(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || "").trim());
  return m ? m[3] + "/" + m[2] + "/" + m[1] : iso || "";
}
// Una fecha que no es una fecha (el Excel traía alguna mal tipeada, tipo
// "01/012026") se marca en la grilla en vez de disimularse: es un dato que
// solo el equipo puede corregir, y ahora tiene dónde hacerlo.
function tecFechaMala(iso) {
  const v = (iso || "").trim();
  return !!v && !/^\d{4}-\d{2}-\d{2}$/.test(v);
}
function tecFechaISO(txt) {
  txt = (txt || "").trim();
  if (!txt) return "";
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(txt);
  if (m) return m[3] + "-" + String(m[2]).padStart(2, "0") + "-" + String(m[1]).padStart(2, "0");
  // Se acepta ISO tal cual para no romper lo que ya estaba cargado ni pelearle
  // a quien prefiera tipearlo así; cualquier otra cosa queda como la escribió.
  return txt;
}
// ===== Filtro por columna =====
// Las flechitas del encabezado ordenaban y nada más. Ordenar contesta "cuál
// es el más viejo"; filtrar contesta "mostrame solo los de Storyline", que es
// la pregunta que aparece diez veces por día. Ahora cada columna tiene las
// dos cosas: el nombre ordena y el embudito abre la lista de valores reales
// de esa columna, con cuántas filas tiene cada uno.
// Columnas que se pueden filtrar por valor. "Curso" queda afuera a propósito:
// son 95 nombres distintos, o sea una lista tan larga como la tabla — para eso
// está el buscador de arriba.
const TEC_FILT_COLS = ["categoria", "publicacion", "scorm", "portada", "mosaico", "evaluacion", "textos", "diseno", "baja", "estado", "mapa"];
function tecColFiltrable(k) {
  return TEC_FILT_COLS.includes(k);
}
// El valor con el que una fila entra (o no) en el filtro de una columna.
// Las fechas se agrupan por año: 95 fechas sueltas no son una lista para
// elegir, "2016" sí. "!" es la fecha mal escrita, que ya se marca en la grilla.
function tecValorCol(fila, k) {
  if (k === "baja") return tecFilaActiva(fila) ? "no" : "si";
  if (TEC_CHKS.includes(k)) return fila[k] ? "si" : "no";
  if (k === "mapa") return fila.cardId ? "si" : "no";
  if (TEC_FECHAS.includes(k)) {
    const v = (fila[k] || "").trim();
    if (!v) return "";
    return tecFechaMala(v) ? "!" : v.slice(0, 4);
  }
  return (fila[k] || "").toString().trim();
}
function tecValorColLabel(k, v) {
  if (k === "baja") return v === "si" ? "Dado de baja" : "Vigente";
  if (TEC_CHKS.includes(k)) return v === "si" ? "Sí" : "No";
  if (k === "mapa") return v === "si" ? "Vinculado" : "Sin vincular";
  if (v === "!") return "Fecha mal escrita";
  if (!v) return TEC_FECHAS.includes(k) ? "Sin fecha" : "Vacío";
  return v;
}
// Los valores que existen de verdad en esa columna, con cuántas filas tiene
// cada uno. Se cuenta sobre las filas que pasan TODOS los demás filtros: así
// el número que se ve al abrir el embudo es el que se va a ver al elegirlo.
function tecOpcionesCol(k) {
  const base = tecRows(k),
    cuenta = new Map();
  base.forEach((fila) => {
    const v = tecValorCol(fila, k);
    cuenta.set(v, (cuenta.get(v) || 0) + 1);
  });
  const opts = [...cuenta.entries()].map(([v, n]) => ({ v: v, n: n, label: tecValorColLabel(k, v) }));
  // Lo vacío siempre último, el resto alfabético (o por año, que es lo mismo
  // porque el año es texto de cuatro dígitos).
  opts.sort((a, b) => (!a.v && b.v ? 1 : a.v && !b.v ? -1 : a.label.localeCompare(b.label, "es")));
  return opts;
}
function tecColFiltro(k) {
  const sel = state.tecColFiltros[k];
  return Array.isArray(sel) && sel.length ? sel : null;
}
function tecColFiltroN() {
  return TEC_FILT_COLS.filter((k) => tecColFiltro(k)).length;
}
// Marca o desmarca un valor. Si queda sin valores marcados, la columna deja
// de filtrar entera: un filtro con cero valores mostraría la tabla vacía sin
// que se entienda por qué.
function tecColFiltroToggle(k, v) {
  const sel = (state.tecColFiltros[k] || []).slice(),
    i = sel.indexOf(v);
  (i === -1 ? sel.push(v) : sel.splice(i, 1),
    sel.length ? (state.tecColFiltros[k] = sel) : delete state.tecColFiltros[k]);
}
function tecColFiltroLimpiar(k) {
  delete state.tecColFiltros[k];
}
// Los KPI de arriba no son adorno: cada uno es este filtro. "Sin portada" y
// "sin mosaico" salen de las mismas columnas de la tabla, así que el número
// siempre se puede comprobar mirando las filas que quedan.
function tecPendientePasa(fila, cual) {
  if (cual === "sin-portada") return !fila.portada && tecFilaActiva(fila);
  if (cual === "html") return (fila.diseno || "").toLowerCase().includes("html") && tecFilaActiva(fila);
  if (cual === "vinculados") return !!fila.cardId;
  return true;
}
// "salvo" es la columna cuyo propio filtro se ignora: lo usa el embudo para
// contar cuántas filas daría cada valor SIN contarse a sí mismo. Sin eso, al
// abrir un filtro ya aplicado se vería un solo valor con todas las filas.
function tecRows(salvo) {
  const filtro = (state.tecFiltro || "").trim().toLowerCase();
  let lista = state.tecnico.filter((fila) => {
    if (filtro && !(fila.curso || "").toLowerCase().includes(filtro) && !(fila.categoria || "").toLowerCase().includes(filtro))
      return false;
    if (state.tecCategoria && (fila.categoria || "") !== state.tecCategoria) return false;
    if (state.tecPendiente && !tecPendientePasa(fila, state.tecPendiente)) return false;
    for (const k of TEC_FILT_COLS) {
      if (k === salvo) continue;
      const sel = tecColFiltro(k);
      if (sel && !sel.includes(tecValorCol(fila, k))) return false;
    }
    return true;
  });
  if (state.tecOrden) {
    const campo = state.tecOrden,
      dir = state.tecOrdenDir;
    // slice() antes de ordenar: state.tecnico es el dato real y ordenarlo en
    // el lugar cambiaría el orden con el que se guarda y se sincroniza.
    // Una fecha mal escrita ordena como si estuviera vacía (al final) en vez de
    // colarse arriba de todo: un typo no puede descolocar la tabla entera.
    // Dos claves que no son un campo de la fila sino una cuenta: cuántas
    // piezas lleva hechas, y si está unida al Mapa. Se ordenan igual que el
    // resto porque son igual de preguntables.
    const clave = (fila) => {
      if (campo === "piezas") return String(tecPiezas(fila).hechas).padStart(2, "0");
      if (campo === "mapa") return fila.cardId ? "1" : "";
      return TEC_FECHAS.includes(campo) && tecFechaMala(fila[campo])
        ? ""
        : (fila[campo] || "").toString().toLowerCase();
    };
    lista = lista.slice().sort((a, b) => {
      const va = clave(a),
        vb = clave(b);
      // Lo vacío siempre al final, ordene como ordene: si no, "sin fecha"
      // se apropia de la primera pantalla y tapa lo que se está buscando.
      if (!va && vb) return 1;
      if (va && !vb) return -1;
      if (va === vb) return 0;
      return va < vb ? -dir : dir;
    });
  }
  return lista;
}
// Con un orden activo la tabla se aplana y la categoría pasa a ser una columna:
// agrupar y ordenar a la vez daría un orden que solo vale dentro de cada
// bloque, que es justo lo que no sirve para preguntar "cuál es el más viejo".
function tecPlano() {
  return !!state.tecOrden;
}
function tecGroups() {
  const filas = tecRows();
  if (tecPlano()) return filas.length ? [{ categoria: null, filas }] : [];
  const orden = [],
    grupos = {};
  filas.forEach((fila) => {
    const key = fila.categoria || "Sin categoría";
    if (!grupos[key]) {
      grupos[key] = [];
      orden.push(key);
    }
    grupos[key].push(fila);
  });
  // Una categoría puede tener archivos de Edu Point y todavía ningún curso
  // cargado (pasa con las que vinieron del Excel de Edu Point). Si no se
  // agregaran acá, esos archivos no tendrían por dónde aparecer.
  if (!state.tecPendiente) {
    const archivos = eduPorCategoria();
    Object.keys(archivos).forEach((k) => {
      const nombre = eduCatDe(archivos[k][0]);
      if (state.tecCategoria && catClave(state.tecCategoria) !== k) return;
      if (orden.some((o) => eduMismaCat(o, k))) return;
      ((grupos[nombre] = []), orden.push(nombre));
    });
  }
  return orden.map((key) => ({ categoria: key, filas: grupos[key] }));
}
function tecDisenoSelect(fila) {
  const opts = TECNICO_DISENO_OPTS.includes(fila.diseno) || !fila.diseno ? TECNICO_DISENO_OPTS : [fila.diseno, ...TECNICO_DISENO_OPTS];
  return (
    '<select data-tec-id="' +
    fila.id +
    '" data-tec-field="diseno">' +
    (fila.diseno ? "" : '<option value="">—</option>') +
    opts
      .map(
        (o) => '<option value="' + esc(o) + '"' + (fila.diseno === o ? " selected" : "") + ">" + esc(o) + "</option>",
      )
      .join("") +
    "</select>"
  );
}
function tecLinkHTML(fila) {
  const card = fila.cardId ? state.cards.find((c) => c.id === fila.cardId) : null;
  if (card) {
    const titulo = card.titulo.length > 26 ? card.titulo.slice(0, 26) + "…" : card.titulo;
    return (
      '<div class="tec-link-wrap"><button class="tec-link on" data-action="card:open" data-id="' +
      card.id +
      '" title="Abrir en el Mapa/Planner">📍 ' +
      esc(titulo) +
      '</button><span class="chk-del" data-action="tec:unlink" data-id="' +
      fila.id +
      '" title="Quitar vínculo">✕</span></div>'
    );
  }
  return (
    '<button class="tec-link" data-action="tec:link" data-id="' +
    fila.id +
    '" title="Vincular con una tarjeta del Mapa">🔗 Vincular</button>'
  );
}
// El estado del curso, elegido y no adivinado. Arranca mostrando lo que la app
// venía deduciendo del comentario, así la grilla no cambia de aspecto el primer
// día; en cuanto alguien elige, queda explícito para siempre.
//
// El caso que obligó a partir la columna: dos cursos de Cajas están dados de
// baja Y llevan la nota "Reemplazado por Medios de Pago". Con un solo campo
// había que elegir entre el estado y la nota, y "reemplazado" no puede ser una
// palabra de baja — habla del contenido, no de si el curso sigue en Moodle.
function tecBajaSelect(fila) {
  const deBaja = tecFilaBaja(fila);
  return (
    '<select class="tec-baja-sel' +
    (deBaja ? " off" : "") +
    '" data-tec-id="' +
    fila.id +
    '" data-tec-field="baja"><option value="no"' +
    (deBaja ? "" : " selected") +
    '>Vigente</option><option value="si"' +
    (deBaja ? " selected" : "") +
    ">Dado de baja</option></select>"
  );
}
// ===== La lista, dibujada como el resto de la app =====
// Esto era una planilla incrustada: quince columnas, scroll horizontal propio
// y un encabezado sticky que no se parecía a ninguna otra pantalla. Una tabla
// contesta bien "qué dice tal celda" y mal todo lo demás, que es justo lo que
// se le pregunta a Técnico todo el día: cómo viene este curso, cuál me falta
// cerrar, dónde quedó parado.
//
// Ahora cada curso es una tarjeta —el mismo gesto que los sectores del Mapa:
// cerrada se lee de un vistazo, abierta se edita entera y ocupa el ancho— y
// cada categoría es una sección de la página. Lo que se editaba en una celda
// se sigue editando en el mismo campo, con los mismos data-tec-id y
// data-tec-field: cambió dónde se dibuja, no cómo se guarda.

// Una fecha de la ficha abierta. La celda de la tabla ponía el aviso de fecha
// ilegible arriba y apretado; acá hay lugar para decir qué decía y por qué no
// se entiende.
// Las cuatro piezas de producción, dichas por su nombre y tildables sin abrir
// nada. Respeta el selector de columnas: si alguien escondió "Mosaico" porque a
// su área no le corresponde, tampoco se le pide acá.
function tecPiezasFilaHTML(fila) {
  const piden = TEC_CHKS.filter(tecColVisible);
  if (!piden.length) return "";
  return piden
    .map(
      (k) =>
        '<label class="tpz' +
        (fila[k] ? " on" : "") +
        '" title="' +
        esc(tecColLabel(k) + (fila[k] ? ": hecha" : ": falta")) +
        '"><input type="checkbox" data-tec-id="' +
        fila.id +
        '" data-tec-field="' +
        k +
        '"' +
        (fila[k] ? " checked" : "") +
        "><span>" +
        esc(tecColLabel(k)) +
        "</span></label>",
    )
    .join("");
}
// Tildar una pieza cambia dos cosas fuera de la casilla: si el renglón pasa a
// estar completo (canto verde) y el avance de su categoría. Se tocan a mano en
// vez de redibujar la lista entera: con ciento catorce renglones, volver a
// armarla por cada tilde es tirar el trabajo del navegador a la basura y
// además sacarle el foco a la casilla que se acaba de tocar.
function tecFilaSync(id) {
  const fila = state.tecnico.find((f) => f.id === id),
    el = document.querySelector('.tct[data-tec-row="' + id + '"]');
  if (!fila || !el) return;
  const p = tecPiezas(fila);
  el.classList.toggle("llena", tecFilaActiva(fila) && !!p.total && p.hechas === p.total);
  TEC_CHKS.forEach((k) => {
    const lbl = el.querySelector('.tpz input[data-tec-field="' + k + '"]');
    if (lbl && lbl.parentElement) lbl.parentElement.classList.toggle("on", !!fila[k]);
  });
  // El encabezado de la categoría dice "9 completos · 3 con algo pendiente":
  // si no se refresca, queda mintiendo hasta el próximo dibujado.
  const seccion = el.closest(".tcat"),
    avance = seccion && seccion.querySelector(".tec-cat-av");
  if (avance) {
    const ids = [...seccion.querySelectorAll(".tct[data-tec-row]")].map((n) => n.dataset.tecRow),
      filas = state.tecnico.filter((f) => ids.includes(f.id)),
      nuevo = tecCatAvanceHTML(filas);
    if (nuevo) avance.outerHTML = nuevo;
  }
}
function tecGridCols() {
  const piezas = TEC_CHKS.filter(tecColVisible).length,
    fechas = TEC_FECHAS.filter(tecColVisible).length;
  return (
    "34px minmax(0,1fr) " +
    (piezas ? piezas * 78 + "px " : "0px ") +
    (tecColVisible("diseno") ? "112px " : "0px ") +
    (tecColVisible("mapa") ? "118px " : "0px ") +
    (fechas ? fechas * 130 + 50 + "px " : "0px ") +
    "34px"
  );
}
// La cabecera: el nombre de cada columna, y tocarlo ordena por ella. Va una
// sola vez arriba de la lista y se queda pegada al scrollear, así no hay que
// volver arriba para acordarse de qué es cada cosa ni para cambiar el orden.
//
// El orden cicla ascendente → descendente → sin orden, que devuelve el
// agrupado por categoría: siempre hay forma de volver a como estaba.
const TEC_CABECERA = [
  { k: "curso", label: "Curso" },
  { k: "piezas", label: "Piezas" },
  { k: "diseno", label: "Diseño" },
  { k: "mapa", label: "Mapa" },
];
const TEC_CAB_CORTO = { publicacion: "Publicación", scorm: "SCORM" };
function tecCabBotonHTML(campo, label, clase) {
  const activo = state.tecOrden === campo;
  return (
    '<button class="thead-b' +
    (activo ? " on" : "") +
    (clase ? " " + clase : "") +
    '" data-action="tec:sortcol" data-campo="' +
    campo +
    '" title="Ordenar por ' +
    esc(label) +
    '">' +
    esc(label) +
    "<i>" +
    (activo ? (state.tecOrdenDir === 1 ? "▲" : "▼") : "↕") +
    "</i></button>"
  );
}
function medirTopbar() {
  const bar = document.querySelector(".topbar");
  if (bar)
    document.documentElement.style.setProperty(
      "--topbar-h",
      Math.round(bar.getBoundingClientRect().height) + "px",
    );
}
window.addEventListener("resize", medirTopbar);
function tecCabeceraHTML() {
  const piezas = TEC_CHKS.filter(tecColVisible).length,
    fechas = TEC_FECHAS.filter(tecColVisible);
  return (
    '<div class="thead"><span></span>' +
    TEC_CABECERA.filter((c) => c.k === "curso" || (c.k === "piezas" ? piezas : tecColVisible(c.k)))
      .map((c) => tecCabBotonHTML(c.k, c.label))
      .join("") +
    // Las dos fechas comparten columna porque comparten la línea de tiempo del
    // renglón: cada rótulo cae justo encima de su punto.
    (fechas.length
      ? '<span class="thead-fechas">' +
        fechas.map((k, i) => (i ? '<i class="thead-arco"></i>' : "") + tecCabBotonHTML(k, TEC_CAB_CORTO[k] || tecColLabel(k), "fecha")).join("") +
        "</span>"
      : "") +
    "<span></span></div>"
  );
}
function tecTarjFechaHTML(fila, campo) {
  const val = fila[campo] || "",
    mala = tecFechaMala(val);
  return (
    '<div class="tct-f"><label>' +
    esc(tecColLabel(campo)) +
    "</label>" +
    '<input type="date" class="tec-date' +
    (val && !mala ? "" : " vacia") +
    '" data-tec-id="' +
    fila.id +
    '" data-tec-field="' +
    campo +
    '" value="' +
    (mala ? "" : esc(val)) +
    '">' +
    (mala ? '<span class="tct-mala">⚠ Decía "' + esc(val) + '" y no se entiende como fecha</span>' : "") +
    "</div>"
  );
}
function tecTarjCampoHTML(label, control, ancho) {
  return '<div class="tct-f' + (ancho ? " ancho" : "") + '"><label>' + esc(label) + "</label>" + control + "</div>";
}
// La ficha abierta: todo lo que la tabla tenía repartido en once columnas,
// junto y con su nombre al lado. Respeta el selector de columnas —si alguien
// escondió "Mosaico" porque a su área no le corresponde, tampoco aparece acá.
function tecTarjCuerpoHTML(fila) {
  const chks = TEC_CHKS.filter(tecColVisible),
    vis = tecColVisible;
  return (
    '<div class="tct-cuerpo">' +
    '<div class="tct-campos">' +
    tecTarjCampoHTML(
      "Nombre del curso",
      '<input type="text" data-tec-id="' + fila.id + '" data-tec-field="curso" value="' + esc(fila.curso) + '">',
      true,
    ) +
    tecTarjCampoHTML(
      "Categoría",
      '<input type="text" list="tecCategoriasList" data-tec-id="' +
        fila.id +
        '" data-tec-field="categoria" value="' +
        esc(fila.categoria) +
        '" placeholder="Sin categoría">',
    ) +
    (vis("diseno") ? tecTarjCampoHTML("Diseño", tecDisenoSelect(fila)) : "") +
    (vis("baja") ? tecTarjCampoHTML("Estado", tecBajaSelect(fila)) : "") +
    "</div>" +
    (chks.length ? '<div class="tct-bloque"><h4>Piezas de producción</h4>' + tecFaltaPiezasHTML(fila) + "</div>" : "") +
    (TEC_FECHAS.some(vis)
      ? '<div class="tct-bloque"><h4>Fechas</h4><div class="tct-campos">' +
        TEC_FECHAS.filter(vis)
          .map((k) => tecTarjFechaHTML(fila, k))
          .join("") +
        "</div></div>"
      : "") +
    (vis("estado") || vis("mapa")
      ? '<div class="tct-bloque"><h4>Seguimiento</h4><div class="tct-campos">' +
        (vis("estado")
          ? tecTarjCampoHTML(
              "Comentario",
              '<input type="text" data-tec-id="' +
                fila.id +
                '" data-tec-field="estado" value="' +
                esc(fila.estado) +
                '" placeholder="Notas de trabajo sobre el curso…">',
              true,
            )
          : "") +
        (vis("mapa") ? tecTarjCampoHTML("Tarjeta del Mapa", tecLinkHTML(fila)) : "") +
        "</div></div>"
      : "") +
    '<div class="tct-pie"><button class="btn btn-ghost btn-sm" data-action="tec:del" data-id="' +
    fila.id +
    '">🗑 Borrar esta fila</button></div></div>'
  );
}
// Un curso es un renglón de la lista, no una ficha encerrada en una caja: el
// nombre a la izquierda con sus chapitas al lado, la línea de fechas a la
// derecha, y nada de marco —la fila es parte de la página, separada de la de
// abajo por una línea fina y nada más—. Cerrado ya contesta las tres preguntas
// de siempre: cómo se llama, cuántas piezas lleva y dónde quedó parado.
function tecTarjHTML(fila) {
  const abierta = state.tecAbierta === fila.id,
    p = tecPiezas(fila),
    activa = tecFilaActiva(fila),
    card = fila.cardId ? state.cards.find((c) => c.id === fila.cardId) : null;
  return (
    '<article class="tct' +
    (abierta ? " abierta" : "") +
    (activa && p.total && p.hechas === p.total ? " llena" : "") +
    (activa ? "" : " baja") +
    (tecSelMarcada(fila.id) ? " marcada" : "") +
    '" data-tec-row="' +
    fila.id +
    '"><label class="tct-mk" title="Marcar para trabajar en lote">' +
    tecSelCheckbox(fila.id) +
    "</label>" +
    '<span class="tct-b"><input class="tct-n" type="text" data-tec-id="' +
    fila.id +
    '" data-tec-field="curso" value="' +
    esc(fila.curso) +
    '" placeholder="(sin nombre)">' +
    (activa ? "" : '<span class="tct-off">De baja</span>') +
    "</span>" +
    // Cada dato en su columna y no pegado al nombre: lo que hacía legible la
    // tabla era poder barrer una columna de arriba abajo, y eso se pierde si
    // las chapitas empiezan donde termina cada título. Las celdas vacías se
    // dibujan igual, con un guión, para que la columna no se corra.
    '<span class="tct-c tct-pz">' +
    tecPiezasFilaHTML(fila) +
    '</span><span class="tct-c tct-dis">' +
    tecDisenoSelect(fila) +
    '</span><span class="tct-c tct-map">' +
    (card ? '<i title="' + esc(card.titulo) + '">📍 En el Mapa</i>' : "") +
    "</span>" +
    '<div class="tct-lin">' +
    tecLineaHTML(fila, true) +
    "</div>" +
    // La flecha es su propio botón y no un adorno adentro del otro: en un
    // renglón que ocupa el ancho de la página, el borde derecho es donde la
    // mano va a buscar "abrir esto".
    '<button class="tct-ar" data-action="tec:abrir" data-id="' +
    fila.id +
    '" title="' +
    (abierta ? "Cerrar la ficha" : "Abrir la ficha para editar") +
    '">' +
    (abierta ? "▲" : "▼") +
    "</button>" +
    (abierta ? tecTarjCuerpoHTML(fila) : "") +
    "</article>"
  );
}
// Las categorías arrancan cerradas: con ciento y pico de cursos abiertos la
// pantalla medía ocho mil píxeles y no se llegaba nunca a la última. Cerrada,
// cada una ya dice cómo viene y qué le falta. Con una búsqueda o un filtro se
// abren solas, porque lo que se busca tiene que verse.
const TEC_ABIERTAS_KEY = "cf.tecAbiertas.v1";
function tecAbiertas() {
  if (!state.tecAbiertas) {
    let g = [];
    try {
      g = JSON.parse(localStorage.getItem(TEC_ABIERTAS_KEY) || "[]");
    } catch (e) {}
    state.tecAbiertas = Array.isArray(g) ? g : [];
  }
  return state.tecAbiertas;
}
function tecAbiertasGuardar(lista) {
  state.tecAbiertas = lista;
  try {
    localStorage.setItem(TEC_ABIERTAS_KEY, JSON.stringify(lista));
  } catch (e) {}
}
function tecCatAbierta(grupo) {
  if (state.tecFiltro || state.tecCategoria || state.tecPendiente || tecColFiltroN()) return true;
  if (state.tecAbierta && grupo.filas.some((f) => f.id === state.tecAbierta)) return true;
  return tecAbiertas().includes("*") || tecAbiertas().includes(grupo.categoria);
}
function tecCatAlternar(cat) {
  const todas = tecGroups().map((g) => g.categoria),
    antes = tecAbiertas().includes("*") ? todas : tecAbiertas(),
    estaba = antes.includes(cat);
  // Cerrar la categoría cierra también la ficha que tuviera abierta.
  if (estaba || state.tecAbierta) state.tecAbierta = null;
  tecAbiertasGuardar(estaba ? antes.filter((c) => c !== cat) : antes.concat(cat));
  renderTecList();
}
function tecAvance(filas) {
  const vivas = filas.filter(tecFilaActiva),
    piden = TEC_CHKS.filter(tecColVisible),
    hechas = vivas.reduce((a, f) => a + tecPiezas(f).hechas, 0),
    total = vivas.length * piden.length;
  return {
    vivas: vivas.length,
    completos: vivas.filter((f) => {
      const p = tecPiezas(f);
      return p.total && p.hechas === p.total;
    }).length,
    hechas,
    total,
    pct: total ? Math.floor((hechas / total) * 100) : 0,
    faltan: piden.map((k) => ({ k, n: vivas.filter((f) => !f[k]).length })).filter((x) => x.n),
  };
}
// Cómo viene la categoría: el anillo dice cuánto, y al lado qué piezas son las
// que faltan. "Le faltan 10 evaluaciones" se puede agendar; "10 con algo
// pendiente", no.
function tecCatAvanceHTML(filas) {
  const a = tecAvance(filas);
  if (!a.vivas)
    return `<span class="tec-cat-av"><span class="tec-cat-txt"><i>${filas.length ? "Todos dados de baja" : "Solo archivos de Edu Point"}</i></span></span>`;
  return `<span class="tec-cat-av">${anilloHTML(a.pct)}<span class="tec-cat-txt"><b>${a.completos} ${a.completos === 1 ? "completo" : "completos"} de ${a.vivas}</b>${
    a.faltan.length ? `<i>Falta: ${a.faltan.map((x) => esc(tecColLabel(x.k).toLowerCase()) + " en " + x.n).join(" · ")}</i>` : "<i>No falta nada</i>"
  }</span></span>`;
}
function tecCatSeccionHTML(grupo) {
  const filas = grupo.filas;
  if (grupo.categoria === null) return tecCabeceraHTML() + '<div class="tgrid">' + filas.map(tecTarjHTML).join("") + "</div>";
  const abierta = tecCatAbierta(grupo),
    sec = sectorDeCategoria(grupo.categoria);
  return `<section class="tcat${abierta ? " abierta" : ""}" data-cat="${esc(sec || "")}"><header class="tcat-h"><button class="tec-cat-b" data-action="tec:cat-abrir" data-grupo="${esc(grupo.categoria)}" aria-expanded="${abierta}"><span class="tcat-ic">${iconoSectorHTML(sec)}</span><span class="tcat-tx"><span class="tcat-nom">${esc(grupo.categoria)}</span><span class="tec-cat-n">${filas.length} curso${filas.length === 1 ? "" : "s"}</span></span>${tecCatAvanceHTML(filas)}<span class="tcat-ar" aria-hidden="true"></span></button></header>${
    abierta
      ? `<div class="tcat-c">${filas.length ? tecCabeceraHTML() + '<div class="tgrid">' + filas.map(tecTarjHTML).join("") + "</div>" : ""}<div class="tcat-pie"><button class="btn btn-sm tcat-add" data-action="tec:add" data-cat="${esc(grupo.categoria)}">+ Agregar curso en ${esc(grupo.categoria)}</button></div>${tecEduBloqueHTML(grupo.categoria)}</div>`
      : ""
  }</section>`;
}
function tecBandaLadoHTML() {
  const a = tecAvance(state.tecnico);
  return `<div class="banda-anillo">${anilloHTML(a.pct, "gde")}<span><b>${a.hechas} de ${a.total}</b> piezas hechas<i>${a.completos} de ${a.vivas} cursos vigentes completos</i></span></div>`;
}
// Ordenar y filtrar sin encabezado de tabla. Los embudos son exactamente los
// de antes —abren el mismo popover— solo que cuelgan de una barra propia en
// vez de un <th>: así se ven los doce de una, sin scrollear la planilla de
// costado para descubrir que existían.
const TEC_ORDEN_OPTS = [
  { k: "", dir: 1, label: "Por categoría (agrupado)" },
  { k: "curso", dir: 1, label: "Nombre: de la A a la Z" },
  { k: "curso", dir: -1, label: "Nombre: de la Z a la A" },
  { k: "categoria", dir: 1, label: "Categoría: de la A a la Z" },
  { k: "categoria", dir: -1, label: "Categoría: de la Z a la A" },
  { k: "publicacion", dir: -1, label: "Publicación: de la más nueva a la más vieja" },
  { k: "publicacion", dir: 1, label: "Publicación: de la más vieja a la más nueva" },
  { k: "scorm", dir: -1, label: "SCORM: del más nuevo al más viejo" },
  { k: "scorm", dir: 1, label: "SCORM: del más viejo al más nuevo" },
  { k: "piezas", dir: -1, label: "Piezas: de más hechas a menos" },
  { k: "piezas", dir: 1, label: "Piezas: de menos hechas a más" },
  { k: "mapa", dir: 1, label: "Mapa: vinculados primero" },
  { k: "diseno", dir: 1, label: "Diseño: de la A a la Z" },
  { k: "baja", dir: 1, label: "Estado: vigentes primero" },
  { k: "baja", dir: -1, label: "Estado: dados de baja primero" },
  { k: "estado", dir: 1, label: "Comentario: de la A a la Z" },
];
// Las fechas sin cargar quedan al final ordene como ordene (lo hace tecRows),
// así "la más nueva primero" arranca por una fecha de verdad y no por treinta
// renglones vacíos.
function tecOrdenValor(o) {
  return o.k ? o.k + "|" + o.dir : "";
}
function tecFiltBtnHTML(k) {
  const sel = tecColFiltro(k),
    label = k === "categoria" ? "Categoría" : tecColLabel(k);
  return (
    '<button class="tbar-f' +
    (sel ? " on" : "") +
    '" data-action="tec:filtcol" data-campo="' +
    k +
    '" title="' +
    esc(sel ? "Filtrando " + label + ": " + sel.map((v) => tecValorColLabel(k, v)).join(", ") : "Filtrar por " + label) +
    '">' +
    esc(label) +
    (sel ? '<span class="tbar-f-n">' + sel.length + "</span>" : "<i>▾</i>") +
    "</button>"
  );
}
// Refresca un solo embudo sin tocar el nodo: reemplazar el botón cerraría el
// popover que cuelga de él.
function tecFiltBtnSync(campo) {
  const btn = document.querySelector('.tbar-f[data-campo="' + campo + '"]');
  if (!btn) return;
  const sel = tecColFiltro(campo),
    label = campo === "categoria" ? "Categoría" : tecColLabel(campo);
  ((btn.className = "tbar-f" + (sel ? " on" : "")),
    (btn.title = sel
      ? "Filtrando " + label + ": " + sel.map((v) => tecValorColLabel(campo, v)).join(", ")
      : "Filtrar por " + label),
    (btn.innerHTML = esc(label) + (sel ? '<span class="tbar-f-n">' + sel.length + "</span>" : "<i>▾</i>")));
}
function tecBarraHTML(sub) {
  const orden = state.tecOrden || "",
    nFiltros = tecColFiltroN(),
    abierto = !!state.tecFiltAbiertos || nFiltros > 0,
    todas = tecAbiertas().includes("*");
  return (
    '<div class="tbar"><div class="tbar-1"><span class="filt tbar-buscar"><span aria-hidden="true">🔎</span><input id="tecSearch" placeholder="Buscar curso o categoría…" value="' +
    esc(state.tecFiltro || "") +
    '"></span>' +
    '<button class="btn tbar-filtros' +
    (abierto ? " on" : "") +
    '" data-action="tec:filtros" aria-expanded="' +
    abierto +
    '">Filtros' +
    (nFiltros ? '<span class="filt-badge">' + nFiltros + "</span>" : "") +
    "</button>" +
    (sub === "grilla"
      ? '<label class="tbar-orden"><span>Ordenar</span><select class="tbar-sel" data-action="tec:orden-sel">' +
        TEC_ORDEN_OPTS.filter((o) => !o.k || o.k === "curso" || o.k === "categoria" || tecColVisible(o.k))
          .map(
            (o) =>
              '<option value="' +
              tecOrdenValor(o) +
              '"' +
              (orden === o.k && (!o.k || state.tecOrdenDir === o.dir) ? " selected" : "") +
              ">" +
              esc(o.label) +
              "</option>",
          )
          .join("") +
        "</select></label>"
      : "") +
    '<span class="tbar-fin"><span class="tec-top-n" id="tecTopN">' +
    tecRows().length +
    " de " +
    state.tecnico.length +
    '</span><button class="btn btn-ghost btn-sm" id="tecLimpiar" data-action="tec:limpiar"' +
    (tecFiltrando() ? "" : " hidden") +
    ">✕ Limpiar</button>" +
    (sub === "grilla" && !orden
      ? '<button class="btn btn-ghost btn-sm" data-action="tec:cats-todas">' + (todas ? "Cerrar todas" : "Abrir todas") + "</button>"
      : "") +
    tecColsPopHTML() +
    '<button class="btn btn-ghost btn-sm" data-action="moodle:abrir" title="' +
    esc(state.moodle ? "Último Excel: " + new Date(state.moodle.fecha).toLocaleDateString("es-AR") : "Todavía no se cargó ningún Excel de Moodle") +
    '">⤓ Actualizar desde Moodle</button>' +
    (sub === "grilla" ? '<button class="btn btn-primary btn-sm" data-action="tec:add">+ Agregar curso</button>' : "") +
    "</span></div>" +
    '<div class="tbar-embudos"' +
    (abierto ? "" : " hidden") +
    ">" +
    TEC_FILT_COLS.filter((k) => k === "categoria" || tecColVisible(k)).map(tecFiltBtnHTML).join("") +
    "</div></div>"
  );
}
// El encabezado de una columna hace dos cosas distintas y por eso son dos
// botones: el nombre ordena, el embudito filtra. Sin separarlos, un solo clic
// tendría que adivinar cuál de las dos querías.
// Cuántas piezas de producción tiene cargadas una fila, sobre cuántas se le
// piden. Es el número que hace que "cómo viene este curso" se pueda contestar
// sin leer cuatro tildes de cuatro columnas distintas.
function tecPiezas(fila) {
  const piden = TEC_CHKS.filter((k) => tecColVisible(k));
  return { hechas: piden.filter((k) => fila[k]).length, total: piden.length };
}
// El popover del embudo va suelto y en position:fixed: se abre contra el botón
// que lo llamó, esté en la barra de arriba o donde sea, y así nunca se recorta
// contra el borde de ningún contenedor.
function tecFiltPopHTML(campo) {
  const opts = tecOpcionesCol(campo),
    sel = state.tecColFiltros[campo] || [],
    label = campo === "categoria" ? "Categoría" : campo === "curso" ? "Curso" : tecColLabel(campo);
  return (
    '<div class="filt-pop-label">Filtrar por ' +
    esc(label) +
    "</div>" +
    (opts.length > 9
      ? '<div class="filt"><input id="tecFiltBuscar" placeholder="Buscar valor..." autocomplete="off"></div>'
      : "") +
    '<div class="tec-filt-lista" id="tecFiltLista">' +
    (opts.length
      ? opts
          .map(
            (o) =>
              '<label class="tec-col-opt" data-txt="' +
              esc(o.label.toLowerCase()) +
              '"><input type="checkbox" data-tec-fv="' +
              esc(o.v) +
              '" data-campo="' +
              campo +
              '"' +
              (sel.includes(o.v) ? " checked" : "") +
              "> " +
              (o.v ? "" : '<i class="tec-filt-vacio">') +
              esc(o.label) +
              (o.v ? "" : "</i>") +
              '<span class="tec-filt-n">' +
              o.n +
              "</span></label>",
          )
          .join("")
      : '<div class="filt-pop-nota">No queda ningún valor con los otros filtros puestos.</div>') +
    "</div>" +
    '<button class="btn btn-ghost btn-sm" data-action="tec:filtcol-limpiar" data-campo="' +
    campo +
    '" style="align-self:flex-start"' +
    (sel.length ? "" : " hidden") +
    ">✕ Quitar este filtro</button>"
  );
}
// Abre (o cierra) el embudo de una columna, pegado al botón que lo llamó.
let tecFiltAncla = null;
function tecFiltPopAbrir(btn, campo) {
  const abierto = $("#tecFiltPop");
  if (abierto) {
    const mismo = abierto.dataset.campo === campo;
    tecFiltPopCerrar();
    if (mismo) return;
  }
  const pop = document.createElement("div");
  ((pop.id = "tecFiltPop"), (pop.className = "filt-pop tec-filt-pop"), (pop.dataset.campo = campo));
  pop.innerHTML = tecFiltPopHTML(campo);
  ((tecFiltAncla = btn), document.body.appendChild(pop), tecFiltPopUbicar());
  const buscar = $("#tecFiltBuscar");
  if (buscar) buscar.focus();
}
// Está ubicado a mano contra el botón, así que hay que reubicarlo cuando la
// tabla o la página se mueven. Y se mueven solas: el encabezado es sticky
// dentro de un contenedor con scroll, y darle el foco al botón ya alcanza
// para que el navegador scrollee un poco.
function tecFiltPopUbicar() {
  const pop = $("#tecFiltPop");
  if (!pop) return;
  if (!tecFiltAncla || !tecFiltAncla.isConnected) return tecFiltPopCerrar();
  const r = tecFiltAncla.getBoundingClientRect();
  // Si el botón se fue de la pantalla, el popover apuntaría a la nada.
  if (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) return tecFiltPopCerrar();
  const ancho = pop.offsetWidth,
    alto = pop.offsetHeight,
    // Si abajo no entra, se abre para arriba en vez de salirse de la pantalla.
    abajo = r.bottom + 6 + alto <= window.innerHeight;
  ((pop.style.top = Math.round(abajo ? r.bottom + 6 : Math.max(8, r.top - 6 - alto)) + "px"),
    (pop.style.left = Math.round(Math.max(8, Math.min(r.left, window.innerWidth - ancho - 8))) + "px"));
}
function tecFiltPopCerrar() {
  const pop = $("#tecFiltPop");
  ((tecFiltAncla = null), pop && pop.remove());
}
(window.addEventListener("scroll", tecFiltPopUbicar, true), window.addEventListener("resize", tecFiltPopUbicar));
// Refresca los números de al lado de cada valor y el "quitar este filtro",
// sin volver a armar la lista: si se redibujara entera, marcar tres valores
// seguidos sería imposible porque las opciones se reordenarían en el medio.
function tecFiltPopSync(campo) {
  const pop = $("#tecFiltPop");
  if (!pop || pop.dataset.campo !== campo) return;
  const cuenta = new Map(tecOpcionesCol(campo).map((o) => [o.v, o.n]));
  pop.querySelectorAll("[data-tec-fv]").forEach((chk) => {
    const n = cuenta.get(chk.dataset.tecFv) || 0,
      fila = chk.closest(".tec-col-opt"),
      span = fila && fila.querySelector(".tec-filt-n");
    if (span) span.textContent = n;
    if (fila) fila.classList.toggle("cero", !n && !chk.checked);
  });
  const limpiar = pop.querySelector('[data-action="tec:filtcol-limpiar"]');
  if (limpiar) limpiar.hidden = !tecColFiltro(campo);
}
// Buscar dentro de la lista del embudo: con "Publicación" hay doce años y con
// "Categoría" veintipico de categorías, y tipear tres letras es más rápido que
// scrollear la lista.
function tecFiltPopBuscar(txt) {
  const pop = $("#tecFiltPop");
  if (!pop) return;
  const q = (txt || "").trim().toLowerCase();
  pop.querySelectorAll(".tec-col-opt").forEach((fila) => {
    fila.hidden = !!q && !(fila.dataset.txt || "").includes(q);
  });
}
// Categorías ya usadas en alguna fila — alimenta tanto el datalist de
// autocompletado del campo (modo ordenado) como el filtro de categoría de
// arriba, así las dos cosas siempre muestran las mismas opciones reales.
function tecCategoriasUsadas() {
  const set = new Set();
  state.tecnico.forEach((f) => f.categoria && set.add(f.categoria));
  return [...set].sort((a, b) => a.localeCompare(b));
}
// Primero las categorías de Moodle (la lista oficial, ver MOODLE_SECTOR) y
// después cualquier otra que ya se use y no sea un nombre viejo de una de
// ellas. Escribir una variante nueva tiene que ser lo raro, no lo cómodo.
function tecCategoriasDatalistHTML() {
  const oficiales = Object.keys(MOODLE_SECTOR),
    vistas = new Set(oficiales.map(normCat)),
    otras = tecCategoriasUsadas().filter((c) => !vistas.has(normCat(c)) && !categoriaMoodle(c));
  return (
    '<datalist id="tecCategoriasList">' +
    oficiales.concat(otras).map((c) => '<option value="' + esc(c) + '">').join("") +
    "</datalist>"
  );
}
// ===== Moodle: la lista oficial de categorías =====
// Técnico tenía «categorías» y el Mapa «sectores»: dos listas que casi
// coincidían (Frescos 1 / Frescos I, Zona E! / Zona E, Seguridad e Higiene /
// Higiene y Seguridad…) y que había que mantener a mano. Ahora la categoría
// de un curso es la de Moodle, tal cual la exporta el Excel del área, y esta
// tabla dice en qué sector del Mapa cae cada una. Una categoría que no tiene
// sector propio (los centros de distribución) queda en vacío: se ve en
// Técnico, pero no inventa un sector en el Mapa.
const MOODLE_SECTOR = {
    Administración: "administracion",
    // En Moodle lo de TCI vive en Administración y Finanzas; en el Mapa sigue
    // siendo su propio sector.
    "Administración y Finanzas": "tci",
    "Area Frescos - Centro de Distribución": "",
    "Area No Alimentos - Centro de Distribución": "",
    "Area Secos - Centro de Distribución": "",
    "Atención al Cliente": "atencion-al-cliente",
    Cajas: "cajas",
    "Control de Calidad": "control-de-calidad",
    "Coto Digital": "coto-digital",
    Elaborados: "elaborados",
    "Flota Propia": "flota-propia",
    "Frescos I": "frescos-1",
    "Frescos II": "frescos-2",
    "Gestión Comercial": "gestion-comercial",
    "Higiene y Seguridad": "seguridad-higiene",
    Mantenimiento: "mantenimiento",
    "No Alimentos": "no-alimentos",
    "Recursos Humanos - Administración de Personal": "recursos-humanos",
    Salón: "salon",
    Seguridad: "seguridad",
    "Seguridad de la Información": "sistemas",
    "Servicio Médico": "servicio-medico",
    "Zona E": "zona-e",
  },
  // Cómo se llamaban en Técnico antes de seguir a Moodle. Sirve para que una
  // fila vieja siga cayendo en su sector, y para corregir al vuelo a quien
  // escriba el nombre de antes.
  CATEGORIA_VIEJA = {
    "frescos 1": "Frescos I",
    "frescos 2": "Frescos II",
    "recursos humanos": "Recursos Humanos - Administración de Personal",
    "zona e!": "Zona E",
    "seguridad e higiene": "Higiene y Seguridad",
    tci: "Administración y Finanzas",
  },
  // Los presenciales no son filas de Técnico (no tienen SCORM, ni portada, ni
  // diseño): se cuentan aparte, solo en Reportes. Testing es Moodle probándose
  // a sí mismo y no se cuenta en ningún lado.
  MOODLE_PRESENCIAL = "Presenciales",
  MOODLE_IGNORADAS = ["Testing"];
function normCat(txt) {
  return String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
// El nombre de Moodle para lo que se haya escrito, si lo hay: igual salvo
// mayúsculas/acentos/espacios, o uno de los nombres viejos de Técnico.
function categoriaMoodle(txt) {
  const k = normCat(txt);
  if (!k) return "";
  const exacta = Object.keys(MOODLE_SECTOR).find((c) => normCat(c) === k);
  return exacta || CATEGORIA_VIEJA[k] || (k === normCat(MOODLE_PRESENCIAL) ? MOODLE_PRESENCIAL : "");
}
// El sector del Mapa que le toca a una categoría de Técnico. Antes esto era
// toSector(), que solo acertaba si la categoría se escribía igual que la clave
// interna del sector: «Frescos 1» no encontraba a «frescos-1».
function sectorDeCategoria(txt) {
  const moodle = categoriaMoodle(txt);
  if (moodle) return MOODLE_SECTOR[moodle] || null;
  const k = normCat(txt),
    porNombre =
      Object.keys(SECTORES).find((s) => normCat(SECTORES[s].nombre) === k) ||
      // Pañol no es categoría de Moodle; en el Mapa es «Pañol y Base 12».
      (k === "panol" && SECTORES["panol-base-12"] ? "panol-base-12" : null);
  if (porNombre) return porNombre;
  const s = toSector(txt);
  return s && SECTORES[s] ? s : null;
}

// --- Leer el Excel ---------------------------------------------------------
// La página no puede cargar librerías de afuera (lo prohíbe su política de
// seguridad), así que el .xlsx se abre a mano: es un zip con XML adentro. Se
// lee el índice del zip, se descomprime lo que haga falta con lo que ya trae
// el navegador, y de la primera hoja sale una tabla de filas y columnas.
async function zipEntradas(buf) {
  const dv = new DataView(buf),
    u8 = new Uint8Array(buf);
  let fin = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--)
    if (dv.getUint32(i, true) === 0x06054b50) {
      fin = i;
      break;
    }
  if (fin < 0) throw new Error("No parece un archivo de Excel (.xlsx).");
  const total = dv.getUint16(fin + 10, true),
    entradas = {};
  let p = dv.getUint32(fin + 16, true);
  for (let n = 0; n < total; n++) {
    const metodo = dv.getUint16(p + 10, true),
      tam = dv.getUint32(p + 20, true),
      largoNombre = dv.getUint16(p + 28, true),
      largoExtra = dv.getUint16(p + 30, true),
      largoComent = dv.getUint16(p + 32, true),
      local = dv.getUint32(p + 42, true),
      nombre = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + largoNombre));
    entradas[nombre] = { metodo, tam, local };
    p += 46 + largoNombre + largoExtra + largoComent;
  }
  return {
    nombres: Object.keys(entradas),
    async texto(nombre) {
      const e = entradas[nombre];
      if (!e) return null;
      const ini = e.local + 30 + dv.getUint16(e.local + 26, true) + dv.getUint16(e.local + 28, true),
        datos = u8.slice(ini, ini + e.tam);
      if (e.metodo === 0) return new TextDecoder().decode(datos);
      if (e.metodo !== 8) throw new Error("El Excel viene comprimido de una forma que no sé abrir.");
      const flujo = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return await new Response(flujo).text();
    },
  };
}
function xmlDe(texto) {
  return new DOMParser().parseFromString(texto, "application/xml");
}
async function leerXlsx(buf) {
  const zip = await zipEntradas(buf),
    compartidos = [],
    ss = await zip.texto("xl/sharedStrings.xml");
  if (ss)
    xmlDe(ss)
      .querySelectorAll("si")
      .forEach((si) => compartidos.push([...si.querySelectorAll("t")].map((t) => t.textContent).join("")));
  const hoja =
    zip.nombres.find((n) => n === "xl/worksheets/sheet1.xml") ||
    zip.nombres.filter((n) => /^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort()[0];
  if (!hoja) throw new Error("El Excel no tiene ninguna hoja.");
  const filas = [];
  xmlDe(await zip.texto(hoja))
    .querySelectorAll("sheetData > row")
    .forEach((row) => {
      const fila = [];
      row.querySelectorAll("c").forEach((c) => {
        const ref = c.getAttribute("r") || "",
          letras = (ref.match(/^[A-Z]+/) || [""])[0];
        let col = 0;
        for (const l of letras) col = col * 26 + (l.charCodeAt(0) - 64);
        const t = c.getAttribute("t"),
          v = c.querySelector("v"),
          val =
            t === "s"
              ? compartidos[+((v && v.textContent) || 0)] || ""
              : t === "inlineStr"
                ? [...c.querySelectorAll("t")].map((x) => x.textContent).join("")
                : t === "str" || t === "b"
                  ? (v && v.textContent) || ""
                  : v && v.textContent !== ""
                    ? Number(v.textContent)
                    : "";
        fila[(col || fila.length + 1) - 1] = val;
      });
      filas.push(fila);
    });
  return filas;
}
// Por si alguien lo guarda como CSV desde Excel (que en castellano separa con
// punto y coma).
function leerCsv(texto) {
  const primera = texto.split(/\r?\n/)[0] || "",
    sep = (primera.match(/;/g) || []).length > (primera.match(/,/g) || []).length ? ";" : ",",
    filas = [];
  let fila = [],
    campo = "",
    comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i];
    if (comillas) {
      if (ch === '"' && texto[i + 1] === '"') ((campo += '"'), i++);
      else if (ch === '"') comillas = false;
      else campo += ch;
    } else if (ch === '"') comillas = true;
    else if (ch === sep) (fila.push(campo), (campo = ""));
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && texto[i + 1] === "\n") i++;
      (fila.push(campo), filas.push(fila), (fila = []), (campo = ""));
    } else campo += ch;
  }
  if (campo || fila.length) (fila.push(campo), filas.push(fila));
  return filas.filter((f) => f.some((x) => String(x).trim()));
}
// Excel guarda las fechas como días desde el 30/12/1899; el CSV, como texto
// (2025-07-24 12:50 o 24/07/2025). Todo sale como AAAA-MM-DD.
function fechaMoodle(v) {
  if (typeof v === "number" && isFinite(v) && v > 1)
    return new Date(Math.round((v - 25569) * 86400000)).toISOString().slice(0, 10);
  const s = String(v || "").trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + "-" + m[2] + "-" + m[3];
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
  return "";
}
// De la tabla cruda a cursos. Las columnas se buscan por su encabezado, no
// por su posición, para que reordenarlas en el Excel no cambie nada.
function cursosDeMoodle(tabla) {
  const cab = (tabla[0] || []).map((c) => normCat(c).replace(/[^a-z]/g, "")),
    col = (...nombres) => cab.findIndex((c) => nombres.includes(c)),
    ix = {
      id: col("id"),
      creado: col("fecreacion", "fechacreacion", "fechadecreacion"),
      categoria: col("categoria"),
      nombre: col("nombre", "nombrecompleto"),
      visible: col("visible"),
      scorm: col("femodifscorm", "fechamodifscorm", "scorm"),
    };
  if (ix.nombre < 0 || ix.categoria < 0)
    throw new Error("No encontré las columnas «Nombre» y «Categoría» en la primera fila.");
  const celda = (fila, i) => (i < 0 ? "" : fila[i] === undefined ? "" : fila[i]);
  return tabla
    .slice(1)
    .map((f) => ({
      id: String(celda(f, ix.id)).trim(),
      nombre: String(celda(f, ix.nombre)).trim(),
      categoria: String(celda(f, ix.categoria)).trim(),
      creado: fechaMoodle(celda(f, ix.creado)),
      scorm: fechaMoodle(celda(f, ix.scorm)),
      visible: ix.visible < 0 ? true : !/^(0|no|false)$/i.test(String(celda(f, ix.visible)).trim()),
    }))
    .filter((c) => c.nombre);
}

// --- Cruzar con Técnico ----------------------------------------------------
// Cada curso de Moodle busca su fila: primero por el número de Moodle (si ya
// se importó alguna vez), después por el nombre igual, después por un nombre
// parecido. Lo muy parecido se toma solo; lo dudoso lo decide una persona.
function moodleCruce(cursos) {
  const libres = new Set(state.tecnico.map((f) => f.id)),
    porId = new Map(state.tecnico.filter((f) => f.moodleId).map((f) => [String(f.moodleId), f])),
    res = { pares: [], dudosos: [], nuevos: [], presenciales: [], ignorados: 0, soloTec: [] },
    tomar = (fila) => libres.delete(fila.id);
  const elearning = [];
  cursos.forEach((c) => {
    if (MOODLE_IGNORADAS.some((x) => normCat(x) === normCat(c.categoria))) return void res.ignorados++;
    if (normCat(c.categoria) === normCat(MOODLE_PRESENCIAL)) return void res.presenciales.push(c);
    elearning.push(c);
  });
  const sinPar = [];
  elearning.forEach((c) => {
    const fila = (c.id && porId.get(c.id)) || null;
    if (fila && libres.has(fila.id)) (tomar(fila), res.pares.push({ curso: c, fila }));
    else sinPar.push(c);
  });
  const quedan = [];
  sinPar.forEach((c) => {
    const n = tecNormTitulo(c.nombre),
      fila = state.tecnico.find((f) => libres.has(f.id) && tecNormTitulo(f.curso) === n);
    if (fila) (tomar(fila), res.pares.push({ curso: c, fila }));
    else quedan.push(c);
  });
  // Los parecidos se reparten de mejor a peor, para que dos cursos de Moodle
  // no se peleen la misma fila.
  const candidatos = [];
  quedan.forEach((c) =>
    state.tecnico.forEach((f) => {
      if (!libres.has(f.id) || !tecNormTitulo(f.curso)) return;
      const score = tecParecido(c.nombre, f.curso);
      if (score >= PAR_UMBRAL) candidatos.push({ curso: c, fila: f, score });
    }),
  );
  const usados = new Set();
  candidatos
    .sort((a, b) => b.score - a.score)
    .forEach((x) => {
      if (usados.has(x.curso) || !libres.has(x.fila.id)) return;
      (usados.add(x.curso), tomar(x.fila));
      (x.score >= PAR_SEGURO ? res.pares : res.dudosos).push(x);
    });
  quedan.filter((c) => !usados.has(c)).forEach((c) => res.nuevos.push(c));
  res.soloTec = state.tecnico.filter((f) => libres.has(f.id) && tecNormTitulo(f.curso));
  return res;
}
// Qué le cambiaría a una fila. Solo se completa lo que Moodle sabe mejor:
// la categoría, si sigue visible, y la última subida del SCORM (si es más
// nueva que la anotada). La fecha de publicación se llena solo si estaba
// vacía: esa la carga el equipo y no se pisa.
function moodleCambios(fila, c) {
  const cambios = {},
    cat = c.categoria;
  if (cat && cat !== fila.categoria) cambios.categoria = [fila.categoria || "", cat];
  if (c.scorm && (!fila.scorm || tecFechaMala(fila.scorm) || c.scorm > fila.scorm))
    cambios.scorm = [fila.scorm || "", c.scorm];
  if (c.creado && !fila.publicacion) cambios.publicacion = ["", c.creado];
  if (tecFilaActiva(fila) !== c.visible) cambios.baja = [!tecFilaActiva(fila), !c.visible];
  if (c.id && String(fila.moodleId || "") !== c.id) cambios.moodleId = [fila.moodleId || "", c.id];
  return cambios;
}
let moodlePendiente = null;
function moodleImportarModal() {
  ((moodlePendiente = null),
    openModal(
      '<h2>Actualizar desde Moodle</h2><div class="sub-t">Elegí el Excel de cursos que exporta Moodle. Antes de tocar nada te muestro qué cambiaría.</div>' +
        '<div class="fld"><label>Excel de cursos (.xlsx o .csv)</label><input type="file" id="moodleFile" accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"></div>' +
        '<div id="moodlePrevia"></div>' +
        '<div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="moodle:aplicar" id="moodleAplicar" disabled>Aplicar cambios</button></div>',
      "modal-ancho",
    ));
  const el = $("#moodleFile");
  if (el)
    el.addEventListener("change", async () => {
      const archivo = el.files && el.files[0];
      if (!archivo) return;
      try {
        const buf = await archivo.arrayBuffer(),
          tabla = /\.csv$/i.test(archivo.name) ? leerCsv(new TextDecoder().decode(buf)) : await leerXlsx(buf),
          cursos = cursosDeMoodle(tabla);
        if (!cursos.length) throw new Error("El archivo no trae ningún curso.");
        moodlePendiente = { archivo: archivo.name, cursos, cruce: moodleCruce(cursos) };
        ($("#moodlePrevia").innerHTML = moodlePreviaHTML(moodlePendiente)), ($("#moodleAplicar").disabled = false);
      } catch (err) {
        ((moodlePendiente = null),
          ($("#moodlePrevia").innerHTML = '<div class="note warn">' + esc(err.message || String(err)) + "</div>"),
          ($("#moodleAplicar").disabled = true));
      }
    });
}
const MOODLE_CAMPO = { categoria: "Categoría", scorm: "SCORM", publicacion: "Publicación", baja: "Estado", moodleId: "N.º Moodle" };
function moodleCambioTxt(k, par) {
  if (k === "baja") return par[1] ? "pasa a dado de baja (oculto en Moodle)" : "vuelve a vigente (visible en Moodle)";
  if (k === "moodleId") return "";
  const fmt = (v) => (k === "categoria" ? v || "sin categoría" : v ? v.split("-").reverse().join("/") : "vacía");
  return MOODLE_CAMPO[k] + ": " + esc(fmt(par[0])) + " → <b>" + esc(fmt(par[1])) + "</b>";
}
function moodlePreviaHTML(p) {
  const x = p.cruce,
    conCambios = x.pares
      .map((par) => ({ par, cambios: moodleCambios(par.fila, par.curso) }))
      .filter((o) => Object.keys(o.cambios).some((k) => k !== "moodleId")),
    soloId = x.pares.length - conCambios.length,
    porCampo = ["categoria", "scorm", "publicacion", "baja"]
      .map((k) => [k, conCambios.filter((o) => o.cambios[k]).length])
      .filter((par) => par[1])
      .map((par) => ({ categoria: "categoría", scorm: "SCORM", publicacion: "publicación", baja: "estado" })[par[0]] + ": " + par[1])
      .join(" · "),
    presVis = x.presenciales.filter((c) => c.visible).length,
    lista = (items) => '<ul class="mdl-lista">' + items.join("") + "</ul>",
    bloque = (titulo, cuerpo, abierto) =>
      '<details class="mdl-bloque"' + (abierto ? " open" : "") + "><summary>" + titulo + "</summary>" + cuerpo + "</details>";
  return (
    '<div class="mdl-resumen"><b>' +
    p.cursos.length +
    "</b> cursos en el Excel: " +
    x.pares.length +
    " ya están en Técnico, " +
    x.dudosos.length +
    " para confirmar, " +
    x.nuevos.length +
    " nuevos, " +
    x.presenciales.length +
    " presenciales" +
    (x.ignorados ? " y " + x.ignorados + " de prueba (no se cuentan)" : "") +
    ".</div>" +
    (conCambios.length
      ? bloque(
          "Se actualizan " + conCambios.length + " curso" + (conCambios.length === 1 ? "" : "s") + ' <span class="mdl-pct">(' + porCampo + ")</span>",
          lista(
            conCambios.map(
              (o) =>
                "<li><b>" +
                esc(o.par.fila.curso) +
                "</b>" +
                Object.keys(o.cambios)
                  .map((k) => moodleCambioTxt(k, o.cambios[k]))
                  .filter(Boolean)
                  .map((t) => '<span class="mdl-cambio">' + t + "</span>")
                  .join("") +
                "</li>",
            ),
          ),
          conCambios.length <= 12,
        )
      : '<div class="mdl-ok">Los ' + x.pares.length + " cursos que ya estaban coinciden con Moodle: no hay nada que cambiarles.</div>") +
    (soloId && conCambios.length
      ? '<div class="mdl-nota">Los otros ' + soloId + " ya coinciden con Moodle.</div>"
      : "") +
    (x.dudosos.length
      ? bloque(
          "¿Son el mismo curso? (" + x.dudosos.length + ")",
          '<p class="mdl-nota">Se parecen pero no son iguales. Tildá los que sí son el mismo: esos se actualizan como los de arriba. Los que no tildes no se tocan (para no duplicarlos); si después resulta que eran otro curso, se agregan a mano.</p>' +
            lista(
              x.dudosos.map(
                (d, i) =>
                  '<li><label class="mdl-chk"><input type="checkbox" data-moodle-dudoso="' +
                  i +
                  '"> <span>Moodle: <b>' +
                  esc(d.curso.nombre) +
                  "</b><br>Técnico: <b>" +
                  esc(d.fila.curso) +
                  '</b> <span class="mdl-pct">' +
                  Math.round(d.score * 100) +
                  "% parecido</span></span></label></li>",
              ),
            ),
          true,
        )
      : "") +
    (x.nuevos.length
      ? bloque(
          "Cursos de Moodle que no están en Técnico (" + x.nuevos.length + ")",
          '<p class="mdl-nota">Los tildados se agregan como filas nuevas, con su categoría y sus fechas.</p>' +
            lista(
              x.nuevos.map(
                (c, i) =>
                  '<li><label class="mdl-chk"><input type="checkbox" data-moodle-nuevo="' +
                  i +
                  '" checked> <span><b>' +
                  esc(c.nombre) +
                  "</b> · " +
                  esc(c.categoria) +
                  (c.visible ? "" : " · oculto en Moodle") +
                  "</span></label></li>",
              ),
            ),
          true,
        )
      : "") +
    (x.presenciales.length
      ? '<div class="mdl-nota">🏫 <b>' +
        x.presenciales.length +
        " presenciales</b> (" +
        presVis +
        " visibles): no se agregan a Técnico, se cuentan aparte en Reportes.</div>"
      : "") +
    (x.soloTec.length
      ? bloque(
          "Están en Técnico pero no en Moodle (" + x.soloTec.length + ")",
          '<p class="mdl-nota">No se tocan. Si alguno se dio de baja, marcalo a mano.</p>' +
            lista(x.soloTec.map((f) => "<li>" + esc(f.curso) + (f.categoria ? " · " + esc(f.categoria) : "") + "</li>")),
          false,
        )
      : "")
  );
}
function moodleAplicarCambios(fila, cambios) {
  Object.keys(cambios).forEach((k) => (fila[k] = cambios[k][1]));
}
function moodleAplicar() {
  const p = moodlePendiente;
  if (!p) return;
  const x = p.cruce,
    tildado = (attr, i) => {
      const el = document.querySelector("[" + attr + '="' + i + '"]');
      return !!(el && el.checked);
    };
  let actualizadas = 0,
    agregadas = 0;
  const pares = x.pares.concat(x.dudosos.filter((d, i) => tildado("data-moodle-dudoso", i))),
    nuevos = x.nuevos.filter((c, i) => tildado("data-moodle-nuevo", i));
  pares.forEach((par) => {
    const cambios = moodleCambios(par.fila, par.curso);
    if (!Object.keys(cambios).length) return;
    (moodleAplicarCambios(par.fila, cambios), Object.keys(cambios).some((k) => k !== "moodleId") && actualizadas++);
  });
  nuevos.forEach((c) => {
    (state.tecnico.push({
      id: uid(),
      categoria: c.categoria,
      curso: c.nombre,
      publicacion: c.creado,
      scorm: c.scorm,
      mail: "",
      portada: false,
      mosaico: false,
      evaluacion: false,
      textos: false,
      diseno: "",
      estado: "",
      baja: !c.visible,
      moodleId: c.id,
      cardId: null,
      updatedAt: Date.now(),
    }),
      agregadas++);
  });
  state.moodle = {
    fecha: Date.now(),
    archivo: p.archivo,
    elearning: x.pares.length + x.dudosos.length + x.nuevos.length,
    elearningVisibles: p.cursos.filter(
      (c) => normCat(c.categoria) !== normCat(MOODLE_PRESENCIAL) && !MOODLE_IGNORADAS.some((i) => normCat(i) === normCat(c.categoria)) && c.visible,
    ).length,
    presenciales: x.presenciales.map((c) => ({ id: c.id, nombre: c.nombre, visible: c.visible, creado: c.creado })),
  };
  ((moodlePendiente = null), parInvalidar(), touchTecnico(), closeModal(), render());
  flash(
    "Moodle al día: " +
      actualizadas +
      " curso" +
      (actualizadas === 1 ? "" : "s") +
      " actualizado" +
      (actualizadas === 1 ? "" : "s") +
      (agregadas ? ", " + agregadas + " nuevo" + (agregadas === 1 ? "" : "s") : "") +
      ".",
  );
}
// El resumen de la última importación viaja con Técnico. Si dos pantallas
// importan, gana la más reciente: es una foto del Excel, no algo que se edita.
function moodleMasNuevo(a, b) {
  if (!a || !a.fecha) return b || null;
  if (!b || !b.fecha) return a;
  return b.fecha > a.fecha ? b : a;
}
// Reemplaza los dos prompt() nativos que se usaban para crear una fila: acá
// mismo se puede corregir la categoría (o dejarla vacía) antes de crear.
function tecNuevaFilaModalHTML(catPrefill) {
  return (
    '<h2>+ Agregar curso a Técnico</h2><div class="sub-t">Crea una fila nueva en Seguimiento técnico.</div>' +
    '<div class="fld"><label>Categoría</label><input id="tecNuevaCat" list="tecCategoriasList" value="' +
    esc(catPrefill || "") +
    '" placeholder="Podés dejarlo vacío"></div>' +
    tecCategoriasDatalistHTML() +
    '<div class="fld"><label>Nombre del curso</label><input id="tecNuevoNombre" placeholder="Ej: Cajas - Apertura del sector"></div>' +
    '<label class="tec-nueva-chk"><input type="checkbox" id="tecNuevaTarjeta" checked> Crear también su tarjeta en el Planner, unida a esta fila' +
    '<span>Es lo normal: un curso nuevo es trabajo por hacer. Destildalo solo si el curso ya está publicado en Moodle y solo querés registrarlo.</span></label>' +
    '<div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="tec:add-confirmar">Crear</button></div>'
  );
}
// Llevar a una fila recién creada o ya existente, sin repetir el bloque de
// scroll y resaltado en cada lugar que lo necesita.
function tecIrAFila(id) {
  ((state.tecFiltro = ""), (state.tecSubView = "grilla"), (state.tecAbierta = id), (state.view = "tecnico"), render());
  setTimeout(() => {
    const fila = document.querySelector('[data-tec-row="' + id + '"]');
    if (fila) {
      (fila.scrollIntoView({ block: "center", behavior: "smooth" }), fila.classList.add("tec-flash"));
      setTimeout(() => fila.classList.remove("tec-flash"), 1600);
    }
  }, 60);
}
// ===== Qué falta =====
// La grilla contesta "qué dice tal celda". Lo que no contestaba es "por dónde
// arranco el lunes": para eso hay que leer doce columnas de noventa filas y
// hacer la cuenta en la cabeza. Esta vista hace la cuenta.
//
// Mira exactamente los mismos datos que la grilla —mismo buscador, mismos
// filtros, mismas columnas visibles— y los ordena por cuánto le falta a cada
// curso, de menos a más: arriba quedan los que se cierran con un tilde.
//
// Los cursos dados de baja no aparecen: a un curso que ya no está vigente no
// le falta nada.
const TEC_FALTA_TOPE = 20;
const TEC_FALTA_BANDAS = [
  { max: 2, titulo: "Para cerrar ya", sub: "Les falta poco: un rato y quedan listos." },
  { max: 4, titulo: "A mitad de camino", sub: "Ya tienen lo más pesado hecho." },
  { max: Infinity, titulo: "Recién arrancados", sub: "Todavía les falta casi todo." },
];
// Todo lo que se le pide a un curso y todavía no tiene. Las piezas salen de
// las columnas VISIBLES: si alguien escondió "Mosaico" de la grilla, es
// porque a su área no le corresponde, y entonces tampoco le falta.
function tecPendientes(fila) {
  const items = [];
  TEC_CHKS.filter(tecColVisible).forEach((k) => {
    if (!fila[k]) items.push({ k: k, que: "pieza", label: tecColLabel(k) });
  });
  TEC_FECHAS.forEach((k) => {
    const v = (fila[k] || "").trim();
    if (!v) items.push({ k: k, que: "fecha", label: tecColLabel(k) });
    else if (tecFechaMala(v)) items.push({ k: k, que: "fecha", label: tecColLabel(k), mala: true });
  });
  // El vínculo con el Mapa cuenta como faltante y no como un extra: es lo que
  // hace que el mismo curso no viva dos veces, una acá y otra en el Planner.
  if (!fila.cardId) items.push({ k: "mapa", que: "vinculo", label: "Vínculo con el Mapa" });
  return items;
}
// Las tres fechas no son tres columnas sueltas: son tres momentos de un mismo
// recorrido, y en ese orden. Dibujadas como pasos se ve de una dónde se cortó
// —un curso publicado en Moodle al que nunca le salió el mail es un problema
// distinto de uno que ni se publicó— y eso en tres celdas de tabla no se ve.
function tecLineaHTML(fila, editable) {
  return (
    '<div class="tlin' +
    (editable ? " edit" : "") +
    '">' +
    TEC_FECHAS.map((k, i) => {
      const v = (fila[k] || "").trim(),
        mala = v && tecFechaMala(v),
        estado = mala ? "mala" : v ? "ok" : "falta";
      return (
        (i ? '<i class="tlin-arco' + (v && !mala ? " on" : "") + '"></i>' : "") +
        '<span class="tlin-paso ' +
        estado +
        '" title="' +
        esc(tecColLabel(k) + ": " + (mala ? 'no se entiende "' + v + '"' : v ? tecFechaVer(v) : "sin cargar")) +
        '"><i class="tlin-punto"></i>' +
        (editable ? "" : '<span class="tlin-lbl">' + esc(tecColLabel(k)) + "</span>") +
        (editable
          ? '<input type="date" class="tlin-fec tec-date' +
            (v && !mala ? "" : " vacia") +
            '" data-tec-id="' +
            fila.id +
            '" data-tec-field="' +
            k +
            '" value="' +
            (mala ? "" : esc(v)) +
            '" title="' +
            esc(tecColLabel(k)) +
            '">'
          : '<span class="tlin-fec">' + (mala ? "?" : v ? esc(tecFechaVer(v)) : "—") + "</span>") +
        "</span>"
      );
    }).join("") +
    "</div>"
  );
}
// Las piezas sí se tildan acá mismo: son la mayor parte del trabajo pendiente
// y mandarla a la grilla por cada tilde sería pedirle a alguien que abra y
// cierre noventa veces. Las fechas, en cambio, hay que escribirlas, y para eso
// está la grilla a un clic: un solo lugar donde se edita cada cosa.
function tecFaltaPiezasHTML(fila) {
  const piden = TEC_CHKS.filter(tecColVisible);
  if (!piden.length) return "";
  return (
    '<div class="falta-piezas">' +
    piden
      .map(
        (k) =>
          '<label class="falta-pz' +
          (fila[k] ? " on" : "") +
          '"><input type="checkbox" data-tec-id="' +
          fila.id +
          '" data-tec-field="' +
          k +
          '"' +
          (fila[k] ? " checked" : "") +
          ">" +
          esc(tecColLabel(k)) +
          "</label>",
      )
      .join("") +
    "</div>"
  );
}
function tecFaltaItemHTML(x) {
  const fila = x.fila,
    n = x.pendientes.length,
    sinVinculo = !fila.cardId;
  return (
    '<div class="falta-item' +
    (n ? "" : " listo") +
    '"><div class="falta-h"><span class="falta-n' +
    (n ? "" : " ok") +
    '">' +
    (n ? "faltan " + n : "✓ completo") +
    '</span><span class="falta-tit"><b class="falta-curso">' +
    esc(fila.curso || "(sin nombre)") +
    "</b>" +
    (fila.categoria ? '<span class="falta-cat">' + esc(fila.categoria) + "</span>" : "") +
    '</span><span class="falta-acc"><button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' +
    fila.id +
    '" title="Abrir esta fila en la grilla">Ver en la grilla →</button>' +
    (sinVinculo
      ? '<button class="btn btn-ghost btn-sm" data-action="tec:link" data-id="' + fila.id + '">🔗 Vincular</button>'
      : "") +
    "</span></div>" +
    // El número solo no alcanza: se veían dos tildes vacíos y decía «faltan 4».
    // Con los nombres al lado, la cuenta se explica sola.
    (n
      ? '<div class="falta-que">' +
        esc(x.pendientes.map((p) => p.label + (p.mala ? " (fecha mal escrita)" : "")).join(" · ")) +
        "</div>"
      : "") +
    // Los tildes y la línea de fechas van uno al lado del otro mientras
    // entren: son las dos mitades de la misma respuesta —qué piezas faltan y
    // en qué punto del recorrido quedó— y apiladas hacían una tarjeta el
    // doble de alta para decir lo mismo.
    '<div class="falta-cuerpo">' +
    tecFaltaPiezasHTML(fila) +
    tecLineaHTML(fila) +
    "</div></div>"
  );
}
function tecFaltaHTML() {
  const vivas = tecRows().filter(tecFilaActiva),
    bajas = tecRows().length - vivas.length,
    conteo = vivas
      .map((fila) => ({ fila: fila, pendientes: tecPendientes(fila) }))
      .sort(
        (a, b) =>
          a.pendientes.length - b.pendientes.length ||
          (a.fila.categoria || "").localeCompare(b.fila.categoria || "", "es") ||
          (a.fila.curso || "").localeCompare(b.fila.curso || "", "es"),
      ),
    completos = conteo.filter((x) => !x.pendientes.length),
    pendientes = conteo.filter((x) => x.pendientes.length),
    pct = conteo.length ? Math.round((completos.length / conteo.length) * 100) : 0;
  if (!conteo.length)
    return '<div class="empty"><div class="big">🔍</div><div style="font-weight:700;color:var(--ink)">Sin resultados</div><div style="margin-top:4px">Probá con otra búsqueda o quitá los filtros de arriba.</div></div>';
  let banda = -1;
  const todos = !!state.tecFaltaTodos,
    visibles = todos ? pendientes : pendientes.slice(0, TEC_FALTA_TOPE);
  return (
    '<div class="falta-cab"><div class="falta-cab-t"><b>' +
    completos.length +
    " de " +
    conteo.length +
    "</b> curso" +
    (conteo.length === 1 ? "" : "s") +
    " vigente" +
    (conteo.length === 1 ? "" : "s") +
    (completos.length === 1 ? " está completo" : " están completos") +
    (bajas ? ' <span class="falta-bajas">· ' + bajas + " dado" + (bajas === 1 ? "" : "s") + " de baja, no se cuentan</span>" : "") +
    '</div><div class="falta-bar"><i style="width:' +
    pct +
    '%"></i></div></div>' +
    '<div class="falta-list">' +
    visibles
      .map((x) => {
        // Las bandas se abren al vuelo, cuando la cuenta de faltantes cruza el
        // límite de la anterior: así no hay que recorrer la lista dos veces ni
        // dibujar encabezados de grupos que quedaron vacíos por el filtro.
        const i = TEC_FALTA_BANDAS.findIndex((b) => x.pendientes.length <= b.max);
        let cab = "";
        if (i !== banda) {
          banda = i;
          cab =
            '<div class="falta-banda"><h3>' +
            esc(TEC_FALTA_BANDAS[i].titulo) +
            '</h3><span>' +
            esc(TEC_FALTA_BANDAS[i].sub) +
            "</span></div>";
        }
        return cab + tecFaltaItemHTML(x);
      })
      .join("") +
    (pendientes.length > visibles.length || (todos && pendientes.length > TEC_FALTA_TOPE)
      ? '<button class="btn falta-mas" data-action="tec:falta-todos">' +
        (todos ? "Ver solo los primeros " + TEC_FALTA_TOPE : "Ver los " + (pendientes.length - visibles.length) + " que siguen") +
        "</button>"
      : "") +
    (completos.length
      ? '<details class="falta-completos"><summary>' +
        completos.length +
        " curso" +
        (completos.length === 1 ? "" : "s") +
        " sin nada pendiente</summary>" +
        completos.map(tecFaltaItemHTML).join("") +
        "</details>"
      : "") +
    "</div>"
  );
}
// ===== Trabajar de a muchos =====
// Con ciento catorce cursos, tildar "Portada" de a una casilla es la parte más
// cara del día: si el área terminó las portadas de los doce cursos de Cajas,
// hoy son doce clics en doce filas distintas, cuidando de no errarle a la de
// al lado.
//
// Marcando filas se puede hacer lo mismo de una sola vez. Nada de esto inventa
// datos: son exactamente los mismos campos que la grilla, aplicados a varias
// filas en lugar de a una.
function tecSelSet() {
  return new Set(state.tecSel || []);
}
function tecSelMarcada(id) {
  return (state.tecSel || []).includes(id);
}
function tecSelFilas() {
  const sel = tecSelSet();
  return state.tecnico.filter((f) => sel.has(f.id));
}
function tecSelToggle(id, marcar) {
  const sel = tecSelSet();
  (marcar ? sel.add(id) : sel.delete(id), (state.tecSel = Array.from(sel)));
}
function tecSelCheckbox(id) {
  return (
    '<input type="checkbox" class="tec-sel" data-tec-sel="' +
    id +
    '"' +
    (tecSelMarcada(id) ? " checked" : "") +
    ' title="Marcar para trabajar en lote">'
  );
}
// La barra solo existe cuando hay algo marcado: mientras no se usa, no ocupa
// lugar ni distrae.
function tecSelBarHTML() {
  const n = (state.tecSel || []).length;
  if (!n) return "";
  const piezas = TEC_CHKS.map(
    (k) =>
      '<span class="tsel-par"><b>' +
      esc(tecColLabel(k)) +
      '</b><button class="tsel-b ok" data-action="tec:selpieza" data-campo="' +
      k +
      '" data-val="1" title="Marcar ' +
      esc(tecColLabel(k)) +
      ' en los ' +
      n +
      '">✓</button><button class="tsel-b no" data-action="tec:selpieza" data-campo="' +
      k +
      '" data-val="0" title="Desmarcar ' +
      esc(tecColLabel(k)) +
      ' en los ' +
      n +
      '">✕</button></span>',
  ).join("");
  return (
    '<div class="tsel"><span class="tsel-n">' +
    n +
    " curso" +
    (n === 1 ? "" : "s") +
    " marcado" +
    (n === 1 ? "" : "s") +
    "</span>" +
    '<div class="tsel-acc">' +
    piezas +
    '<span class="tsel-par"><b>Diseño</b><select class="tsel-sel" id="tecSelDiseno"><option value="">Poner…</option>' +
    TECNICO_DISENO_OPTS.map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("") +
    '</select></span><span class="tsel-par"><b>Estado</b><button class="tsel-b" data-action="tec:selbaja" data-val="no">Vigente</button><button class="tsel-b" data-action="tec:selbaja" data-val="si">De baja</button></span>' +
    "</div>" +
    '<button class="btn btn-ghost btn-sm" data-action="tec:selclear">✕ Quitar la marca</button></div>'
  );
}
// La barra se refresca sola sin volver a dibujar la tabla: redibujarla con
// cien filas devuelve el scroll al principio, y marcar filas es justamente
// algo que se hace bajando por la lista.
function tecSelSync() {
  const el = document.getElementById("tecSelBar");
  if (el) el.innerHTML = tecSelBarHTML();
}
function tecListHTML() {
  const grupos = tecGroups();
  if (!grupos.length)
    return (
      tecCategoriasDatalistHTML() +
      '<div class="empty"><div class="big">🔍</div><div style="font-weight:700;color:var(--ink)">Sin resultados</div><div style="margin-top:4px">Probá con otra búsqueda o quitá los filtros de arriba.</div></div>'
    );
  return (
    tecCategoriasDatalistHTML() +
    '<div id="tecSelBar">' +
    tecSelBarHTML() +
    '</div><div class="tec-lista" style="--tec-cols:' +
    tecGridCols() +
    '">' +
    grupos.map(tecCatSeccionHTML).join("") +
    "</div>"
  );
}
// "Qué falta" y la lista comparten contenedor y barra de filtros: son dos
// lecturas del mismo dato, no dos pantallas distintas.
function renderTecList() {
  const el = $("#tecList");
  if (!el) return;
  ((el.innerHTML = state.tecSubView === "falta" ? tecFaltaHTML() : tecListHTML()), tecTopSync());
}
// Abrir o cerrar una regla redibuja solo la lista: redibujar la vista entera
// devolvería el scroll al tope y la regla que se acaba de abrir quedaría
// fuera de la pantalla.
function renderMatList() {
  const el = $("#matList");
  if (!el) return;
  ((matIndiceTec = null),
    (el.innerHTML =
      state.matVista === "cursos"
        ? matCursosHTML()
        : matReglas().length
          ? '<div class="mat-lista">' + matReglas().map(matReglaHTML).join("") + "</div>"
          : '<div class="mat-nada">Ninguna regla coincide con lo que buscás.</div>'));
}
// Igual que en la grilla: el contador y el "limpiar" se actualizan a mano
// mientras se tipea, porque redibujar la barra entera sacaría el cursor del
// buscador a mitad de palabra.
function matTopSync() {
  const elN = $("#matTopN"),
    elL = $("#matLimpiar");
  if (elN) elN.textContent = matReglas().length + " de " + MATRI_SEED.length + " reglas";
  if (elL) elL.hidden = !matFiltrando();
}
function matIrA(id) {
  const el = document.querySelector('.mat-card [data-id="' + id + '"]');
  if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
}
// Eran cuatro cajas del alto de una tarjeta para cuatro números, ocupando la
// primera pantalla entera antes de que empezara la grilla —que es a lo que se
// viene a esta vista—. Ahora es una sola barra: los mismos cuatro números,
// los mismos cuatro filtros, en un quinto del alto.
function tecKpi(n, label, color, cual) {
  return (
    '<button class="tec-stat tono-' +
    color +
    (state.tecPendiente === cual ? " on" : "") +
    '" data-action="tec:kpi" data-cual="' +
    cual +
    '" title="' +
    (cual ? "Ver solo estos" : "Ver todos") +
    '"><b>' +
    n +
    "</b><span>" +
    esc(label) +
    "</span></button>"
  );
}
function tecKpisHTML() {
  const lista = state.tecnico,
    activas = lista.filter(tecFilaActiva),
    html = activas.filter((f) => (f.diseno || "").toLowerCase().includes("html")).length;
  return (
    '<div class="tec-stats">' +
    // Los pendientes se cuentan solo sobre cursos vigentes: un curso dado de
    // baja sin portada no es trabajo que le quede a nadie.
    tecKpi(activas.filter((f) => !f.portada).length, "Sin portada", "warn", "sin-portada") +
    // La pregunta real del área no es cuántos mosaicos faltan sino cuánto
    // catálogo quedó en HTML, que es lo que hay que rediseñar.
    tecKpi(html, "En HTML, a rediseñar", "neutro", "html") +
    tecKpi(lista.filter((f) => f.cardId).length, "Vinculados al Mapa", "neutro", "vinculados") +
    "</div>"
  );
}
// Un curso "activo" es el que sigue vigente: ni la tarjeta vinculada dada de
// baja en el Mapa, ni un comentario del tipo "Dado de baja" en la columna de
// estado (que es como venía marcado en el Excel).
// "baja" es la respuesta explícita: la eligió una persona en la grilla y manda
// sobre cualquier otra cosa. Cuando no está —las filas que nadie tocó desde
// que existe la columna— se sigue leyendo el comentario como hasta ahora, así
// que nada cambia de lugar hasta que alguien decide.
function tecFilaActiva(fila) {
  if (fila.baja === true) return false;
  if (fila.baja === false) return true;
  if (tecEstadoSugiereBaja(fila.estado)) return false;
  const card = fila.cardId ? state.cards.find((c) => c.id === fila.cardId) : null;
  return !(card && card.activo === false);
}
// Selector de columnas. Mismo patrón que el popover de "☰ Filtros" del
// Planner: se abre sobre el botón, se cierra al tocar afuera, y lo que se
// marca queda guardado en este navegador.
function tecColsPopHTML() {
  const ocultas = tecColsOcultas().length,
    grupos = [...new Set(TEC_COLS.map((c) => c.grupo))];
  return (
    '<div class="filt-pop-wrap"><button class="btn btn-ghost btn-sm" data-action="tec:cols-toggle" id="tecColsBtn" title="Elegir qué columnas se ven">▦ Columnas' +
    (ocultas ? '<span class="filt-badge">' + ocultas + "</span>" : "") +
    '</button><div class="filt-pop hidden" id="tecColsPop">' +
    '<div class="filt-pop-nota">Se guarda en esta computadora. Cada persona ve las columnas que eligió.</div>' +
    grupos
      .map(
        (g) =>
          '<div class="filt-pop-label">' +
          esc(g) +
          "</div>" +
          TEC_COLS.filter((c) => c.grupo === g)
            .map(
              (c) =>
                '<label class="tec-col-opt"' +
                (c.tit ? ' title="' + esc(c.tit) + '"' : "") +
                '><input type="checkbox" data-tec-col="' +
                c.k +
                '"' +
                (tecColVisible(c.k) ? " checked" : "") +
                "> " +
                esc(c.label) +
                "</label>",
            )
            .join(""),
      )
      .join('<div class="filt-pop-sep"></div>') +
    '<button class="btn btn-ghost btn-sm" data-action="tec:cols-todas" style="align-self:flex-start;margin-top:4px"' +
    (ocultas ? "" : " hidden") +
    ">Mostrar todas</button></div></div>"
  );
}
// El badge del botón se toca a mano al marcar/desmarcar: redibujar la barra
// entera cerraría el popover en la primera columna y habría que volver a
// abrirlo para esconder la segunda.
function tecColsBadgeSync() {
  const btn = $("#tecColsBtn");
  if (!btn) return;
  const ocultas = tecColsOcultas().length,
    badge = btn.querySelector(".filt-badge");
  if (ocultas && badge) badge.textContent = ocultas;
  else {
    if (ocultas) btn.insertAdjacentHTML("beforeend", '<span class="filt-badge">' + ocultas + "</span>");
    else if (badge) badge.remove();
  }
  const todas = $('#tecColsPop [data-action="tec:cols-todas"]');
  if (todas) todas.hidden = !ocultas;
}
function tecFiltrando() {
  return !!(state.tecFiltro || state.tecCategoria || state.tecPendiente || state.tecOrden || tecColFiltroN());
}
// El contador y el "limpiar" se dibujan siempre y se actualizan aparte: si
// aparecieran y desaparecieran con cada tecla habría que redibujar la barra
// entera y el cursor se saldría del buscador a mitad de palabra.
function tecTopSync() {
  const elN = $("#tecTopN"),
    elL = $("#tecLimpiar");
  if (elN) elN.textContent = tecRows().length + " de " + state.tecnico.length;
  if (elL) elL.hidden = !tecFiltrando();
}
// ===== Vista: Métodos de matriculación =====
// La misma información que el administrador de reglas, pero legible: allá son
// 63 filas de un Excel con las condiciones apelotonadas en una celda. Acá cada
// regla es una tarjeta, las condiciones se leen como una frase y los cursos
// que otorga se cruzan con el Seguimiento técnico por el ID de Moodle.
//
// Se puede mirar de dos maneras porque son dos preguntas distintas:
// "por reglas" contesta a quién alcanza una regla, y "por cursos" contesta
// por qué a alguien le apareció un curso.
function matClaveCurso(nombre) {
  // Los dos sistemas nombran distinto el mismo curso ("Curso de Cadetes" acá,
  // "Cadetes" en el Técnico), así que el prefijo se saca antes de comparar.
  return norm(nombre)
    .replace(/^curso (basico )?(de |del |para )?/, "")
    .replace(/[^a-z0-9]/g, "");
}
let matIndiceTec = null;
function matTecFila(nombre) {
  // El índice se arma una vez por dibujado: buscar 80 cursos contra 95 filas
  // recorriendo la lista entera cada vez son 7600 comparaciones por render.
  if (!matIndiceTec) {
    matIndiceTec = new Map();
    state.tecnico.forEach((f) => {
      const k = matClaveCurso(f.curso || "");
      if (k && !matIndiceTec.has(k)) matIndiceTec.set(k, f);
    });
  }
  return matIndiceTec.get(matClaveCurso(nombre)) || null;
}
function matCamposUsados() {
  const set = new Set();
  MATRI_SEED.forEach((r) => r.cd.forEach((c) => set.add(c.c)));
  return [...set].sort((a, b) => a.localeCompare(b, "es"));
}
// Todos los cursos que alguna regla otorga, con cuántas reglas los otorgan.
function matCursosTodos() {
  const mapa = new Map();
  MATRI_SEED.forEach((r) =>
    r.cs.forEach((c) => {
      const k = c.m || c.n;
      if (!mapa.has(k)) mapa.set(k, { n: c.n, m: c.m, reglas: [] });
      mapa.get(k).reglas.push(r);
    }),
  );
  return [...mapa.values()].sort((a, b) => a.n.localeCompare(b.n, "es"));
}
function matReglaTexto(r) {
  return norm(
    r.n + " " + r.id + " " + r.cs.map((c) => c.n + " " + c.m).join(" ") + " " + r.cd.map((c) => c.c + " " + c.v).join(" "),
  );
}
function matReglas() {
  const q = norm(state.matFiltro).trim();
  return MATRI_SEED.filter((r) => {
    if (state.matEstado && r.e !== state.matEstado) return false;
    if (state.matTipo && r.t !== state.matTipo) return false;
    if (state.matCampo && !r.cd.some((c) => c.c === state.matCampo)) return false;
    if (state.matCurso && !r.cs.some((c) => (c.m || c.n) === state.matCurso)) return false;
    if (q && !matReglaTexto(r).includes(q)) return false;
    return true;
  });
}
function matFiltrando() {
  return !!(state.matFiltro || state.matEstado || state.matTipo || state.matCampo || state.matCurso || state.matSinFila);
}
// Una condición dicha como se lee: "Función es AUDITOR", "Unidad Organizativa
// no contiene BAZAR". El conector con la anterior va arriba y en chiquito,
// porque es lo que cambia el sentido de toda la lista.
const MATRI_OPS = { "=": "es", "≠": "no es", "~": "contiene", "!~": "no contiene" };
// Una "Y" o una "O" sueltas entre dos renglones se leen como un punto, no como
// la palabra que decide si la regla suma condiciones o abre otra puerta.
const MATRI_UNE = { Y: "Y además", O: "O también" };
function matCondHTML(cd) {
  if (!cd.length) return '<div class="mat-vacio">Sin condiciones: alcanza a todo el padrón.</div>';
  return (
    '<ul class="mat-conds">' +
    cd
      .map(
        (c) =>
          (c.u ? '<li class="mat-une"><span>' + esc(MATRI_UNE[c.u] || c.u) + "</span></li>" : "") +
          '<li class="mat-cond' +
          (c.o === "≠" || c.o === "!~" ? " neg" : "") +
          '"><b>' +
          esc(c.c) +
          "</b> " +
          esc(MATRI_OPS[c.o] || c.o) +
          " <i>" +
          esc(c.v) +
          "</i></li>",
      )
      .join("") +
    "</ul>"
  );
}
// Un curso que otorga la regla. Si está en el Seguimiento técnico, el chip
// lleva a su fila; si no está, se dice —un curso que se matricula solo y no
// figura en el Técnico es justamente lo que conviene ver.
function matCursoChipHTML(c) {
  const fila = matTecFila(c.n);
  return (
    (fila
      ? '<button class="mat-curso ok" data-action="mat:ver-tec" data-curso="' + esc(fila.curso) + '" title="Ver en la grilla de Seguimiento técnico">'
      : '<span class="mat-curso" title="Este curso no figura en el Seguimiento técnico">') +
    esc(c.n) +
    (c.m ? '<span class="mat-mid">' + esc(c.m) + "</span>" : "") +
    (fila ? "</button>" : "</span>")
  );
}
function matReglaHTML(r) {
  const abierta = !!state.matAbiertas[r.id];
  return (
    '<div class="mat-card' +
    (r.e === "Activa" ? "" : " baja") +
    (abierta ? " open" : "") +
    '"><button class="mat-h" data-action="mat:toggle" data-id="' +
    r.id +
    '"><span class="mat-ar">▸</span><span class="mat-h-t"><b>' +
    esc(r.n) +
    '</b><span class="mat-meta">#' +
    esc(r.id) +
    " · " +
    r.cs.length +
    " curso" +
    (r.cs.length === 1 ? "" : "s") +
    " · " +
    r.cd.length +
    " condici" +
    (r.cd.length === 1 ? "ón" : "ones") +
    '</span></span><span class="mat-chips"><span class="mat-chip ' +
    (r.e === "Activa" ? "on" : "off") +
    '">' +
    esc(r.e) +
    '</span><span class="mat-chip ' +
    (r.t === "Automática" ? "auto" : "man") +
    '">' +
    esc(r.t) +
    "</span></span></button>" +
    (abierta
      ? '<div class="mat-body"><div class="mat-col"><div class="mat-sub">Otorga estos cursos</div><div class="mat-cursos">' +
        r.cs.map(matCursoChipHTML).join("") +
        (r.cs.length ? "" : '<div class="mat-vacio">Esta regla no tiene ningún curso asignado.</div>') +
        '</div></div><div class="mat-col"><div class="mat-sub">Se aplica a quien cumpla</div>' +
        matCondHTML(r.cd) +
        '</div><div class="mat-pie">Creada el ' +
        esc(tecFechaVer(r.f)) +
        (r.u ? " · Última aplicación: " + esc(tecFechaVer(r.u)) : "") +
        "</div></div>"
      : "")
  );
}
// La misma información dada vuelta: cada curso con las reglas que lo otorgan.
// Es la vista que contesta "¿por qué a esta persona le apareció este curso?".
function matCursosHTML() {
  const reglasOK = new Set(matReglas().map((r) => r.id)),
    lista = matCursosTodos()
      .map((c) => Object.assign({}, c, { reglas: c.reglas.filter((r) => reglasOK.has(r.id)) }))
      .filter((c) => c.reglas.length && (!state.matSinFila || !matTecFila(c.n)));
  if (!lista.length) return '<div class="mat-nada">Ningún curso queda con los filtros puestos.</div>';
  return (
    '<div class="mat-lista">' +
    lista
      .map((c) => {
        const fila = matTecFila(c.n);
        return (
          '<div class="mat-ccard"><div class="mat-ch">' +
          (fila
            ? '<button class="mat-ct" data-action="mat:ver-tec" data-curso="' + esc(fila.curso) + '" title="Ver en la grilla de Seguimiento técnico">' + esc(c.n) + "</button>"
            : '<span class="mat-ct">' + esc(c.n) + "</span>") +
          (c.m ? '<span class="mat-mid">' + esc(c.m) + "</span>" : "") +
          (fila ? "" : '<span class="mat-chip off" title="No hay una fila con este nombre en el Seguimiento técnico">Sin fila en Técnico</span>') +
          '<span class="mat-meta">' +
          c.reglas.length +
          " regla" +
          (c.reglas.length === 1 ? "" : "s") +
          "</span></div><div class=\"mat-creglas\">" +
          c.reglas
            .map(
              (r) =>
                '<button class="mat-rchip' +
                (r.e === "Activa" ? "" : " baja") +
                '" data-action="mat:ver-regla" data-id="' +
                r.id +
                '" title="Ver esta regla">' +
                esc(r.n) +
                "</button>",
            )
            .join("") +
          "</div></div>"
        );
      })
      .join("") +
    "</div>"
  );
}
function matKpi(n, label, activo, filtro, valor) {
  return (
    '<button class="tec-stat' +
    (activo ? " on" : "") +
    '" data-action="mat:kpi" data-f="' +
    filtro +
    '" data-v="' +
    esc(valor) +
    '"><b>' +
    n +
    "</b><span>" +
    esc(label) +
    "</span></button>"
  );
}
function renderMatri() {
  matIndiceTec = null;
  const reglas = matReglas(),
    activas = MATRI_SEED.filter((r) => r.e === "Activa").length,
    autos = MATRI_SEED.filter((r) => r.t === "Automática").length,
    manuales = MATRI_SEED.length - autos,
    cursos = matCursosTodos(),
    sinFila = cursos.filter((c) => !matTecFila(c.n)).length;
  return (
    '<div class="mat-intro">Las reglas del <b>administrador de matriculaciones</b>: quién queda inscripto a qué curso. Se ven acá para consultarlas; se editan en el administrador. Export del ' +
    esc(tecFechaVer(MATRI_EXPORT)) +
    ".</div>" +
    '<div class="tec-top"><div class="filt">🔎<input id="matSearch" placeholder="Buscar regla, curso, sector, legajo..." value="' +
    esc(state.matFiltro || "") +
    '"></div>' +
    '<div class="filt">🏷<select id="matCampo"><option value="">Condición: cualquier campo</option>' +
    matCamposUsados()
      .map((c) => '<option value="' + esc(c) + '"' + (state.matCampo === c ? " selected" : "") + ">" + esc(c) + "</option>")
      .join("") +
    "</select></div>" +
    '<div class="filt">📘<select id="matCurso"><option value="">Curso: todos (' +
    cursos.length +
    ")</option>" +
    cursos
      .map(
        (c) =>
          '<option value="' +
          esc(c.m || c.n) +
          '"' +
          (state.matCurso === (c.m || c.n) ? " selected" : "") +
          ">" +
          esc(c.n) +
          " (" +
          c.reglas.length +
          ")</option>",
      )
      .join("") +
    "</select></div>" +
    '<div class="mat-vistas"><button class="mapa-sec' +
    (state.matVista === "cursos" ? "" : " active") +
    '" data-action="mat:vista" data-v="reglas">Por regla</button><button class="mapa-sec' +
    (state.matVista === "cursos" ? " active" : "") +
    '" data-action="mat:vista" data-v="cursos">Por curso</button></div>' +
    '<span class="tec-top-n" id="matTopN">' +
    reglas.length +
    " de " +
    MATRI_SEED.length +
    " reglas</span>" +
    '<button class="btn btn-ghost btn-sm" id="matLimpiar" data-action="mat:limpiar"' +
    (matFiltrando() ? "" : " hidden") +
    ">✕ Limpiar filtros</button>" +
    "</div>" +
    '<div class="tec-stats">' +
    matKpi(MATRI_SEED.length, "reglas cargadas", false, "", "") +
    matKpi(activas, "activas", state.matEstado === "Activa", "estado", "Activa") +
    matKpi(autos, "automáticas", state.matTipo === "Automática", "tipo", "Automática") +
    matKpi(manuales, "manuales", state.matTipo === "Manual", "tipo", "Manual") +
    matKpi(cursos.length, "cursos alcanzados", false, "", "") +
    matKpi(sinFila, "sin fila en Técnico", state.matSinFila, "sinfila", "") +
    "</div>" +
    '<div id="matList">' +
    (state.matVista === "cursos"
      ? matCursosHTML()
      : reglas.length
        ? '<div class="mat-lista">' + reglas.map(matReglaHTML).join("") + "</div>"
        : '<div class="mat-nada">Ninguna regla coincide con lo que buscás.</div>') +
    "</div>"
  );
}

// La pestaña "Validación" (cursos del Mapa sin fila en Técnico y al revés) se
// sacó de la navegación a pedido del área: el cruce ya está hecho y revisado,
// y la pestaña quedaba pidiendo atención sobre algo cerrado. El código
// —tecValidacionHTML() y todo lo suyo— queda entero para volver a colgarlo
// acá el día que haga falta otra ronda de cruce.
// Las cuatro solapas de Técnico son cuatro preguntas distintas sobre el mismo
// catálogo: qué dice cada celda (Grilla), por dónde arranco (Qué falta), cómo
// se inscribe la gente (Matriculación) y qué quedó mal cargado (Revisión).
// Las dos primeras comparten buscador, filtros y KPI porque miran lo mismo
// con otro par de ojos; cambiar de una a otra no debería obligar a volver a
// filtrar.
const TEC_SUBS = ["grilla", "falta", "matri", "revision"];
function tecSubHTML(sub, id, label, n, alerta) {
  return `<button class="mapa-sec${sub === id ? " active" : ""}${alerta && n ? " pend" : ""}" role="tab" aria-selected="${sub === id}" data-action="tec:subview" data-v="${id}">${label}${n === null ? "" : ` <b>${n}</b>`}</button>`;
}
function renderTecnico() {
  const sub = TEC_SUBS.includes(state.tecSubView) ? state.tecSubView : "grilla",
    pendientes = valTotal(),
    conDatos = sub === "grilla" || sub === "falta",
    falta = state.tecnico.filter(tecFilaActiva).filter((f) => tecPendientes(f).length).length;
  return (
    '<div class="mapa-secciones" role="tablist">' +
    tecSubHTML(sub, "grilla", "Cursos", state.tecnico.length) +
    tecSubHTML(sub, "falta", "Qué falta", falta) +
    tecSubHTML(sub, "matri", "Métodos de matriculación", MATRI_SEED.length) +
    tecSubHTML(sub, "revision", "Revisión", pendientes, true) +
    "</div>" +
    (sub === "matri"
      ? renderMatri()
      : sub === "revision"
        ? tecValidacionHTML()
        : tecBarraHTML(sub) +
        tecKpisHTML() +
        '<div id="tecList">' +
        (sub === "falta" ? tecFaltaHTML() : tecListHTML()) +
        "</div>")
  );
}
function tecPickerHTML(filaId) {
  const cursos = state.cards.filter(isCurso),
    filaTecPick = state.tecnico.find((f) => f.id === filaId),
    prefill = (filaTecPick && filaTecPick.curso) || "";
  return (
    '<h2>🔗 Vincular con el Mapa</h2><div class="sub-t">Elegí el curso publicado o en desarrollo que corresponde a esta fila.</div>' +
    '<div class="filt" style="margin-top:10px"><input id="tecPickSearch" placeholder="Buscar curso..." value="' +
    esc(prefill) +
    '" autofocus></div>' +
    '<div id="tecPickList" class="tec-pick-results" data-fila="' +
    filaId +
    '">' +
    tecPickListHTML(cursos, prefill) +
    '</div><div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button></div>'
  );
}
function tecPickScore(titulo, palabras) {
  const t = titulo.toLowerCase();
  return palabras.reduce((n, p) => n + (t.includes(p) ? 1 : 0), 0);
}
function tecPickListHTML(cursos, filtro) {
  filtro = (filtro || "").trim().toLowerCase();
  const palabras = filtro.split(/\s+/).filter((p) => p.length >= 3);
  let lista = cursos;
  if (palabras.length) {
    const puntuados = cursos
      .map((c) => ({ c, score: tecPickScore(c.titulo, palabras) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
    if (puntuados.length) lista = puntuados.map((x) => x.c);
    else if (filtro) lista = cursos.filter((c) => c.titulo.toLowerCase().includes(filtro));
  }
  lista = lista.slice(0, 40);
  if (!lista.length) return '<div style="padding:14px;color:var(--ink-soft);font-size:13px">Sin resultados. Probá con otra búsqueda.</div>';
  return lista
    .map(
      (c) =>
        '<div class="tec-pick-row" data-action="tec:linkpick" data-id="' +
        c.id +
        '"><span style="flex:1">' +
        esc(c.titulo) +
        "</span>" +
        (inInventory(c) ? '<span class="badge" style="margin-left:8px">Mapa</span>' : "") +
        "</div>",
    )
    .join("");
}
// La contraparte de tecPickerHTML(): acá se busca del lado de Técnico, para
// un curso del Mapa que no tiene fila. La sugerencia automática de
// Validación acierta la mayoría de las veces, pero cuando no es la fila
// correcta hace falta poder buscar cualquier otra — sin esto, la única
// salida era "crear una fila nueva" aunque la fila correcta ya existiera.
function tecFilaPickerHTML(cardId) {
  const card = state.cards.find((c) => c.id === cardId),
    filasLibres = state.tecnico.filter((f) => !f.cardId),
    prefill = (card && card.titulo) || "";
  return (
    '<h2>🔗 Vincular con Seguimiento técnico</h2><div class="sub-t">Elegí la fila que corresponde a "' +
    esc(prefill) +
    '".</div>' +
    '<div class="filt" style="margin-top:10px"><input id="tecFilaPickSearch" placeholder="Buscar fila de Técnico..." value="' +
    esc(prefill) +
    '" autofocus></div>' +
    '<div id="tecFilaPickList" class="tec-pick-results" data-card="' +
    cardId +
    '">' +
    tecFilaPickListHTML(filasLibres, prefill) +
    '</div><div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button></div>'
  );
}
function tecFilaPickListHTML(filas, filtro) {
  filtro = (filtro || "").trim().toLowerCase();
  const palabras = filtro.split(/\s+/).filter((p) => p.length >= 3);
  let lista = filas;
  if (palabras.length) {
    const puntuadas = filas
      .map((f) => ({ f, score: tecPickScore(f.curso || "", palabras) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
    if (puntuadas.length) lista = puntuadas.map((x) => x.f);
    else if (filtro) lista = filas.filter((f) => (f.curso || "").toLowerCase().includes(filtro));
  }
  lista = lista.slice(0, 40);
  if (!lista.length)
    return '<div style="padding:14px;color:var(--ink-soft);font-size:13px">Sin filas libres que coincidan. Probá con otra búsqueda, o cerrá y creá una fila nueva.</div>';
  return lista
    .map(
      (f) =>
        '<div class="tec-pick-row" data-action="tec:linkfilapick" data-fila="' +
        f.id +
        '"><span style="flex:1">' +
        esc(f.curso || "(sin nombre)") +
        "</span>" +
        (f.categoria ? '<span class="badge" style="margin-left:8px">' + esc(f.categoria) + "</span>" : "") +
        "</div>",
    )
    .join("");
}
// ===== Validación Mapa ↔ Técnico =====
// Un vínculo hecho a mano (cardId) no se puede desalinear solo, pero el
// título libre de cada lado sí (alguien lo retipea distinto), y las fechas
// tipeadas a mano también. Esta vista junta en un solo lugar los casos
// donde el Mapa y Seguimiento técnico no cuentan la misma historia, cada
// uno con el atajo concreto para resolverlo — nada se corrige solo.
// La columna "Estado / Comentario" es texto libre, así que si una fila está
// dada de baja hay que deducirlo de cómo lo escribió quien la cargó. Cada
// palabra de esta lista salió de leer lo que el equipo escribió de verdad:
// "inutilizado" son las once filas del Centro de Distribución, que la app
// venía contando como cursos activos porque ninguna de las otras palabras
// aparecía en el texto.
const TEC_BAJA_KEYWORDS = [
  "baja",
  "discontinuado",
  "descontinuado",
  "no vigente",
  "eliminado",
  "anulado",
  "inutilizado",
];
function tecEstadoSugiereBaja(estado) {
  const t = (estado || "").trim().toLowerCase();
  return !!t && TEC_BAJA_KEYWORDS.some((k) => t.includes(k));
}
// La contraparte de tecFilaParaCard(): dada una fila, la tarjeta que le
// corresponde (por vínculo o, si no hay, por título igual).
function tecCardDeFila(fila) {
  return fila.cardId
    ? state.cards.find((c) => c.id === fila.cardId)
    : state.cards.find((c) => (c.titulo || "").trim().toLowerCase() === (fila.curso || "").trim().toLowerCase());
}
// Dos o más cursos activos con el mismo título (normalizado: espacios y
// mayúsculas no cuentan) son, para el equipo, el mismo curso publicado dos
// veces — el caso típico es una reingesta del catálogo o una publicación
// duplicada a mano. Se agrupan para poder dar de baja los sobrantes sin
// perder el historial de ninguno.
function valDuplicadosMapa() {
  const grupos = {};
  repCursosActivos().forEach((c) => {
    const key = (c.titulo || "").trim().toLowerCase().replace(/\s+/g, " ");
    (grupos[key] = grupos[key] || []).push(c);
  });
  return Object.values(grupos).filter((g) => g.length > 1);
}
// Un duplicado no es un curso que se dio de baja — nunca estuvo destinado a
// existir dos veces, así que la limpieza correcta es borrarlo de verdad
// (con el mismo camino con deshacer que usa el resto de la app), no marcarlo
// inactivo. De cada grupo se elige uno para mantener: el que ya tenga fila
// vinculada en Técnico (para no perder el trabajo de producción cargado
// ahí), o si ninguno o varios la tienen, el más nuevo.
function elegirParaMantener(grupo) {
  const conTec = grupo.filter((c) => tecFilaParaCard(c));
  if (conTec.length === 1) return conTec[0];
  // creadoEl es solo fecha (AAAA-MM-DD): dos duplicados cargados el mismo
  // día empatarían ahí. updatedAt tiene milisegundos, así que desempata de
  // verdad incluso entre cursos creados en la misma sesión.
  return grupo.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
}
// Si alguno de los duplicados que se borran tenía la fila de Técnico
// vinculada y el que se mantiene no, el vínculo se transfiere en vez de
// perderse — así ninguna carga de portada/mosaico/evaluación queda huérfana.
function valLimpiarDuplicados() {
  const grupos = valDuplicadosMapa();
  if (!grupos.length) return 0;
  const aEliminar = [];
  let tecTocado = false;
  grupos.forEach((grupo) => {
    const keeper = elegirParaMantener(grupo);
    let filaKeeperId = (state.tecnico.find((f) => f.cardId === keeper.id) || {}).id || null;
    grupo.forEach((c) => {
      if (c.id === keeper.id) return;
      aEliminar.push(c.id);
      const fila = state.tecnico.find((f) => f.cardId === c.id);
      if (fila) {
        if (!filaKeeperId) ((fila.cardId = keeper.id), (filaKeeperId = fila.id));
        else fila.cardId = null;
        tecTocado = true;
      }
    });
  });
  if (tecTocado) touchTecnico();
  if (aEliminar.length) dropCardsWithUndo(aEliminar);
  return aEliminar.length;
}
// Cursos activos del Mapa sin ninguna fila de Técnico (ni por id ni por
// título). Si hay una fila SIN vincular con un título parecido se sugiere
// un vínculo de un clic; si no, se ofrece crear la fila directamente.
// ===== Un curso, un registro =====
// El mismo curso está cargado dos veces —una tarjeta en el Planner y una fila
// en Técnico— y nadie las vinculó nunca. Por eso "cuántos cursos tenemos" da
// un número distinto según dónde se mire.
//
// Cuando los dos títulos son idénticos la app ya los trata como el mismo
// curso, pero por el texto: alcanza con que alguien corrija una tilde de un
// lado para que se separen de nuevo. Vincularlos de verdad (por id) lo deja
// firme.
//
// El caso difícil es el otro: "Manual de Recursos Humanos – 3" y "Manual de
// Recursos Humanos - Capítulo 3" son el mismo curso y ningún programa puede
// afirmarlo solo. Eso se propone, no se decide: la app pone los dos títulos
// uno al lado del otro y la respuesta la da el área.
//
// Un "no, son distintos" se guarda en la fila (campo noEs) y viaja con el
// resto de Técnico, así el descarte vale para todo el equipo y el par no
// vuelve a aparecer la semana que viene.
const PAR_UMBRAL = 0.55;
function tecNormTitulo(t) {
  return (t || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
// Palabras de menos de tres letras afuera: "de", "la", "y" están en casi todos
// los títulos y solo sirven para que dos cursos sin nada que ver se parezcan.
//
// Los NÚMEROS son la excepción, y esto costó caro: la primera versión los
// tiraba junto con las palabras cortas, así que «Manual de RRHH – 3», «– 4» y
// «– 5» quedaban con exactamente las mismas palabras y daban el mismo
// parecido contra cualquier capítulo. Los ocho capítulos del Manual de
// Recursos Humanos nunca se ofrecieron como par, y el botón de crear filas en
// lote terminó abriendo una fila nueva para cada uno, al lado de la que ya
// existía con otro nombre. En una serie numerada el número ES el curso.
const parTokenCache = new Map();
function tecTokens(t) {
  const k = t || "";
  if (parTokenCache.has(k)) return parTokenCache.get(k);
  const v = Array.from(
    new Set(tecNormTitulo(k).split(" ").filter((w) => w.length >= 3 || /^[0-9]+$/.test(w))),
  );
  // Los mismos títulos se tokenizan una y otra vez al comparar cien filas
  // contra cien tarjetas. El mapa no crece: hay tantas entradas como títulos.
  return (parTokenCache.set(k, v), v);
}
function tecNumeros(t) {
  return tecTokens(t).filter((w) => /^[0-9]+$/.test(w));
}
// Coeficiente de Dice: cuántas palabras comparten sobre el total de las dos
// listas. Da 1 cuando son iguales y baja parejo a medida que se separan, que
// es lo que hace falta para poder poner un umbral y no una regla por caso.
//
// Con una salvedad dura antes de la cuenta: si los dos títulos traen números y
// no comparten ninguno, son cursos distintos y punto —el capítulo 3 no es el
// 4, y "Seguridad e Higiene 2025" no es la edición 2026—. Que uno tenga número
// y el otro no, en cambio, no dice nada: puede ser el mismo curso al que
// alguien le puso el año de un solo lado.
// Las palabras que están en medio catálogo no distinguen nada. Acá adentro
// hay decenas de cursos que terminan en "Conceptos básicos": por esas dos
// palabras, "Envíos – Conceptos básicos" y "Ventas – Conceptos básicos" se
// parecen un 67% sin tener nada que ver. Se calcula sobre los títulos que hay
// de verdad en vez de clavar una lista, porque el vocabulario del área cambia
// y una lista fija envejece sin que nadie se entere.
let parComunesCache = null;
function parComunes() {
  if (parComunesCache) return parComunesCache;
  const cuenta = new Map(),
    titulos = state.tecnico
      .map((f) => f.curso || "")
      .concat(state.cards.filter(isCurso).map((c) => c.titulo || ""))
      .filter(Boolean);
  titulos.forEach((t) => tecTokens(t).forEach((w) => cuenta.set(w, (cuenta.get(w) || 0) + 1)));
  // Un 5% del catálogo, con un piso de 5 para que en una base chica no se
  // marque como genérica una palabra que aparece tres veces.
  //
  // Estuvo en 8% y quedaba justo por encima de "conceptos" y "básicos", que
  // con 12 apariciones sobre 191 títulos son el ejemplo de manual de palabra
  // que no distingue nada. Calibrar esto a ojo es exactamente el error que
  // hay que evitar, así que el número se eligió mirando la cuenta real de
  // cada palabra del catálogo, no de memoria.
  const tope = Math.max(5, Math.round(titulos.length * 0.05));
  parComunesCache = new Set(
    Array.from(cuenta.entries())
      .filter((e) => e[1] >= tope)
      .map((e) => e[0]),
  );
  return parComunesCache;
}
// Coeficiente de Dice: cuántas palabras comparten sobre el total de las dos
// listas. Da 1 cuando son iguales y baja parejo a medida que se separan, que
// es lo que hace falta para poder poner un umbral y no una regla por caso.
//
// Con dos salvedades duras antes de la cuenta:
//
//  - Si los dos títulos traen números y no comparten ninguno, son cursos
//    distintos y punto: el capítulo 3 no es el 4, y "Seguridad e Higiene 2025"
//    no es la edición 2026. Que uno tenga número y el otro no, en cambio, no
//    dice nada: puede ser el mismo curso con el año puesto de un solo lado.
//  - Si lo único que comparten son palabras genéricas del catálogo, tampoco
//    dicen nada: tienen que coincidir en al menos una palabra propia.
function tecParecido(a, b) {
  const ta = tecTokens(a),
    tb = tecTokens(b);
  if (!ta.length || !tb.length) return 0;
  const na = tecNumeros(a),
    nb = tecNumeros(b);
  if (na.length && nb.length && !na.some((n) => nb.includes(n))) return 0;
  const compartidas = ta.filter((w) => tb.includes(w));
  if (!compartidas.length) return 0;
  const puntaje = (2 * compartidas.length) / (ta.length + tb.length),
    genericas = parComunes();
  // Hay cursos cuyo nombre es TODO palabras frecuentes ("Coto Digital –
  // Conceptos básicos"). Descartarlos de plano los dejaría sin poder
  // emparejarse nunca con su propia tarjeta, así que en ese caso se les exige
  // un parecido casi total en vez de una palabra propia que no tienen.
  if (!compartidas.some((w) => !genericas.has(w))) return puntaje >= 0.85 ? puntaje : 0;
  return puntaje;
}
// Filas y tarjetas que todavía no están comprometidas con nadie. Se calcula
// una vez y lo usan las dos búsquedas de pares.
function parLibres() {
  const filas = state.tecnico.filter((f) => !f.cardId && filaTieneNombre(f)),
    tomadas = new Set(state.tecnico.filter((f) => f.cardId).map((f) => f.cardId)),
    cards = state.cards.filter((c) => isCurso(c) && c.activo !== false && !tomadas.has(c.id));
  return { filas: filas, cards: cards };
}
function parDescartado(fila, cardId) {
  return Array.isArray(fila.noEs) && fila.noEs.includes(cardId);
}
// Mismo título salvo mayúsculas, acentos y puntuación. Acá no hay nada que
// decidir: son el mismo curso y lo único que falta es dejarlo escrito.
// Comparar cada fila contra cada tarjeta es cien por cien comparaciones, y
// entre el número de la solapa, el encabezado y las cuatro secciones que la
// usan eso pasaba seis veces por dibujado. Se calcula una sola vez y se tira
// al empezar el siguiente render, que es cuando el dato pudo haber cambiado.
let parCache = null;
function parInvalidar() {
  ((parCache = null), (parComunesCache = null));
}
function parPares() {
  if (parCache) return parCache;
  const exactos = parCalcularExactos(),
    parecidos = parCalcularParecidos(exactos),
    todos = exactos.concat(parecidos);
  parCache = {
    exactos: exactos,
    parecidos: parecidos,
    filas: new Set(todos.map((x) => x.fila.id)),
    cards: new Set(todos.map((x) => x.card.id)),
  };
  return parCache;
}
function valParesExactos() {
  return parPares().exactos;
}
function valParesParecidos() {
  return parPares().parecidos;
}
// Los pares donde no hay nada que decidir. La garantía fuerte es la
// contención —que ninguno de los dos títulos aporte una palabra propia que el
// otro no tenga—; el puntaje solo saca los casos donde además falta la mitad
// del nombre. "Curso de Uso Seguro del Montacargas" y "Uso seguro del
// montacargas" entran: las tres palabras propias son las mismas y lo único que
// sobra es "curso". "Curso del Contrato de la Tarjeta TCI" y "Uso del
// aplicativo – Tarjeta TCI" no: uno dice contrato y el otro aplicativo.
// Vincular es reversible —la ✕ de la columna Mapa en la grilla desvincula— así
// que acá sí tiene sentido un botón para varios; crear filas no lo era, y por
// eso ese botón es mucho más desconfiado.
const PAR_SEGURO = 0.8;
function parSeguros() {
  return valParesParecidos().filter(
    (x) => x.score >= PAR_SEGURO && tecUnoContieneAlOtro(x.fila.curso, x.card.titulo),
  );
}
function parFilasOfrecidas() {
  return parPares().filas;
}
function parCardsOfrecidas() {
  return parPares().cards;
}
function parCalcularExactos() {
  const libres = parLibres(),
    porTitulo = {};
  libres.cards.forEach((c) => {
    const k = tecNormTitulo(c.titulo);
    if (k) porTitulo[k] = porTitulo[k] || c;
  });
  const usadas = new Set();
  return libres.filas
    .map((f) => {
      const card = porTitulo[tecNormTitulo(f.curso)];
      return card && !usadas.has(card.id) && !parDescartado(f, card.id) ? (usadas.add(card.id), { fila: f, card: card }) : null;
    })
    .filter(Boolean);
}
// Se parecen mucho pero no son iguales. Cada fila se queda con su mejor
// candidata y una tarjeta no se ofrece dos veces: proponer el mismo curso
// para dos filas distintas es pedirle al área que resuelva un enredo que
// armó la app.
function parCalcularParecidos(exactos) {
  const libres = parLibres(),
    yaExactos = new Set(exactos.map((x) => x.fila.id)),
    // Las tarjetas que ya tienen su par exacto tampoco vuelven a ofrecerse acá.
    tomadas = new Set(exactos.map((x) => x.card.id)),
    pares = [];
  libres.filas
    .filter((f) => !yaExactos.has(f.id))
    .forEach((f) => {
      let mejor = null;
      libres.cards.forEach((c) => {
        if (parDescartado(f, c.id)) return;
        const score = tecParecido(f.curso, c.titulo);
        // Antes esto pedía score < 1, para no pisar los pares exactos. Pero el
        // puntaje llega a 1 también cuando los títulos tienen las mismas
        // palabras en otro orden —"Relevamiento de clases de NOA" y "NOA -
        // Relevamiento de clases"—, que no son exactos y son justamente los
        // que más falta hace ofrecer. Los exactos ya quedaron afuera arriba.
        if (score >= PAR_UMBRAL && (!mejor || score > mejor.score)) mejor = { card: c, score: score };
      });
      if (mejor) pares.push({ fila: f, card: mejor.card, score: mejor.score });
    });
  // Los más parecidos primero: se resuelven de arriba hacia abajo y la
  // confianza baja a medida que se avanza, que es el orden en el que uno se
  // cansa de decidir.
  return pares
    .sort((a, b) => b.score - a.score)
    .filter((x) => (tomadas.has(x.card.id) ? false : (tomadas.add(x.card.id), true)));
}
// Las filas y tarjetas que ya están ofrecidas como par no vuelven a contarse
// como "sueltas" (ver parFilasOfrecidas/parCardsOfrecidas arriba): si no, el
// mismo problema figura dos veces y el total de cosas para revisar deja de
// querer decir algo.
function valParHTML(x, exacto) {
  return (
    '<div class="par"><div class="par-lados"><div class="par-lado"><span class="par-de">Planner</span><b>' +
    esc(x.card.titulo) +
    '</b></div><div class="par-signo">' +
    (exacto ? "=" : "≈") +
    '</div><div class="par-lado"><span class="par-de">Técnico</span><b>' +
    esc(x.fila.curso) +
    "</b></div></div>" +
    (exacto ? "" : '<div class="par-score">se parecen un ' + Math.round(x.score * 100) + "%</div>") +
    '<div class="par-acc"><button class="btn btn-sm btn-primary" data-action="tec:linksuggest" data-fila="' +
    x.fila.id +
    '" data-card="' +
    x.card.id +
    '">✓ Es el mismo curso</button><button class="btn btn-ghost btn-sm" data-action="val:nopar" data-fila="' +
    x.fila.id +
    '" data-card="' +
    x.card.id +
    '">Son distintos</button><button class="btn btn-ghost btn-sm" data-action="card:open" data-id="' +
    x.card.id +
    '">Ver la tarjeta</button><button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' +
    x.fila.id +
    '">Ver la fila</button></div></div>'
  );
}
// Cursos del Mapa que no tienen fila en Técnico NI ninguna parecida: para
// estos no hay nada que vincular, hay que crear la fila. La sugerencia de
// "¿será esta?" se mudó a la sección de pares, que la hace mejor y en un solo
// lugar — tenerla también acá mostraba el mismo problema dos veces con dos
// criterios distintos.
function valCursosSinTec() {
  const ofrecidas = parCardsOfrecidas();
  return repCursosActivos().filter((c) => !tecFilaParaCard(c) && !ofrecidas.has(c.id)).map((c) => ({ card: c }));
}
// Abrir una fila de más es lo que ya salió mal una vez, así que antes de
// hacerlo en lote se mira de nuevo, y con la vara mucho más baja que la de
// proponer un par: si hay CUALQUIER fila suelta que se parezca aunque sea un
// poco al curso, no se le crea nada y se avisa. Perder un minuto abriendo esa
// fila a mano es infinitamente más barato que dejar el catálogo con el mismo
// curso dos veces.
const CREAR_SOSPECHA = 0.35;
function valCursosSinTecSeguros() {
  const libres = state.tecnico.filter((f) => !f.cardId && filaTieneNombre(f) && tecFilaActiva(f));
  return valCursosSinTec().filter((x) => !libres.some((f) => tecParecido(f.curso, x.card.titulo) >= CREAR_SOSPECHA));
}
// Filas de Técnico sin vincular y sin ningún curso del Planner con el mismo
// título — la otra mitad del mismo hueco que valCursosSinTec().
// Solo las filas VIGENTES: a un curso dado de baja no le falta una tarjeta en
// el Mapa, y pedírsela era engordar la lista con trabajo que nadie va a hacer
// nunca. Esa es además la salida para una fila que no corresponde que exista
// en el Mapa: marcarla de baja en la grilla y deja de figurar acá.
function valFilasSinCurso() {
  const ofrecidas = parFilasOfrecidas();
  return state.tecnico.filter((f) => {
    if (f.cardId || ofrecidas.has(f.id) || !tecFilaActiva(f)) return false;
    const titulo = (f.curso || "").trim().toLowerCase();
    return !titulo || !state.cards.some((c) => (c.titulo || "").trim().toLowerCase() === titulo);
  });
}
// ===== Tarjetas que el Mapa no necesitaba =====
// La otra mitad del mismo error. Con el comparador roto, "Filas de Técnico sin
// curso en el Mapa" listaba filas que SÍ tenían su curso, solo que con otro
// nombre; el botón de crear cursos en lote les armó a cada una una tarjeta
// nueva y las dejó unidas a esa. Resultado: el Mapa tiene una tarjeta de más
// por cada una, y la tarjeta original quedó huérfana —figura en "Cursos
// activos sin fila en Técnico" aunque su fila exista—.
//
// Se reconoce a la tarjeta sobrante porque nació de la fila y nadie la tocó:
// mismo nombre que la fila, sin descripción, sin checklist, sin responsable,
// sin fechas de trabajo y sin una sola línea de actividad. Las que se creen de
// ahora en más traen el sello nacidaDeFila y no hace falta adivinar.
function cardNacidaDeFila(c) {
  if (c.nacidaDeFila) return true;
  return (
    isCurso(c) &&
    !!c.publicado &&
    !(c.desc || "").trim() &&
    !(c.notas || "").trim() &&
    !(c.linkMoodle || "").trim() &&
    !(c.checklist || []).length &&
    !(c.asignados || []).length &&
    !c.responsable &&
    !(c.comentarios || []).length &&
    !(c.actividad || []).length &&
    !c.inicio &&
    !c.fin
  );
}
function valTarjetasDeMas() {
  const huerfanas = repCursosActivos().filter((c) => !tecFilaParaCard(c));
  if (!huerfanas.length) return [];
  const usadas = new Set(),
    out = [];
  state.tecnico.forEach((f) => {
    if (!f.cardId || !tecFilaActiva(f)) return;
    const creada = state.cards.find((c) => c.id === f.cardId);
    // Tiene que ser una tarjeta que nació de ESTA fila: mismo nombre y sin
    // trabajo encima. Si alguien ya le cargó algo, deja de ser descartable.
    if (!creada || !cardNacidaDeFila(creada) || tecNormTitulo(creada.titulo) !== tecNormTitulo(f.curso)) return;
    let mejor = null;
    huerfanas.forEach((c) => {
      if (usadas.has(c.id) || c.id === creada.id) return;
      const score = tecParecido(f.curso, c.titulo);
      if (score >= PAR_UMBRAL && (!mejor || score > mejor.score)) mejor = { card: c, score: score };
    });
    if (mejor) (usadas.add(mejor.card.id), out.push({ fila: f, creada: creada, real: mejor.card, score: mejor.score }));
  });
  return out.sort((a, b) => b.score - a.score);
}
// Reparar es mover el vínculo de la fila a la tarjeta que ya existía y borrar
// la que sobra. Se borra con el mismo camino con deshacer que el resto de la
// app: seis segundos para arrepentirse.
function valRepararTarjeta(x) {
  ((x.fila.cardId = x.real.id), touchTecnico(), dropCardsWithUndo([x.creada.id]));
}
function valDeMasHTML(x) {
  return (
    '<div class="par"><div class="par-lados"><div class="par-lado"><span class="par-de">Se mantiene · la de siempre</span><b>' +
    esc(x.real.titulo) +
    '</b><span class="par-tiene">la tarjeta que ya tenías en el Mapa</span></div><div class="par-signo">≠</div><div class="par-lado"><span class="par-de">Se borra · la creada de más</span><b>' +
    esc(x.creada.titulo) +
    '</b><span class="par-tiene">vacía, la creó el botón desde la fila de Técnico</span></div></div>' +
    '<div class="par-score">la fila «' +
    esc(x.fila.curso) +
    '» pasa a apuntar a la primera · se parecen un ' +
    Math.round(x.score * 100) +
    "%</div>" +
    '<div class="par-acc"><button class="btn btn-sm btn-primary" data-action="val:repararmapa" data-fila="' +
    x.fila.id +
    '">↩ Deshacer: quedarme con la de siempre</button><button class="btn btn-ghost btn-sm" data-action="card:open" data-id="' +
    x.real.id +
    '">Ver la de siempre</button><button class="btn btn-ghost btn-sm" data-action="card:open" data-id="' +
    x.creada.id +
    '">Ver la creada</button></div></div>'
  );
}
// ===== Filas repetidas en Técnico =====
// El mismo curso con dos renglones en la grilla, con nombres distintos. La
// causa concreta fue el botón de crear filas en lote: como el comparador de
// nombres tiraba los números (ver tecTokens), los ocho capítulos del Manual de
// Recursos Humanos no se ofrecieron como par y se les abrió una fila nueva al
// lado de la que ya tenían.
//
// Para proponer una fusión se pide que UNA de las dos esté vacía —sin piezas,
// sin SCORM, sin mail, sin diseño y sin comentario—: una fila vacía no tiene
// nada que perder, así que juntarla con la que sí tiene datos no puede borrar
// trabajo de nadie. Dos filas cargadas que se parecen no se tocan: eso hay que
// mirarlo a mano, y la app no tiene cómo saber cuál gana.
// Parecerse no alcanza para fusionar. "Coto Digital – Conceptos básicos" y
// "Coto Hogar – Conceptos básicos" comparten tres de cuatro palabras y son dos
// cursos distintos; lo mismo "Curso del Contrato de la Tarjeta TCI" y "Uso del
// aplicativo – Tarjeta TCI". Un puntaje alto los deja pasar a los dos.
//
// Lo que sí los separa: cuando dos títulos son el mismo curso escrito distinto,
// uno está CONTENIDO en el otro —«Manual de RRHH – 3» no agrega ninguna palabra
// frente a «Manual de RRHH Capítulo 3», solo le falta una—. Cuando son cursos
// distintos, cada uno aporta una palabra que el otro no tiene: "digital"
// contra "hogar", "contrato" contra "aplicativo".
//
// Acá se miran TODAS las palabras, también las frecuentes del catálogo. Una
// primera versión descartaba las genéricas, y así "Coto Digital – Conceptos
// básicos" y "Coto Hogar – Conceptos básicos" pasaban la prueba: "digital" es
// frecuente, así que al ignorarla los dos títulos quedaban idénticos. Para
// medir PARECIDO una palabra frecuente vale poco; para decidir si dos cosas
// son DISTINTAS, una palabra que está en uno y no en el otro es una diferencia
// aunque sea la más común del catálogo.
function tecUnoContieneAlOtro(a, b) {
  const ta = tecTokens(a),
    tb = tecTokens(b);
  if (!ta.length || !tb.length) return false;
  return !ta.some((w) => !tb.includes(w)) || !tb.some((w) => !ta.includes(w));
}
const REPE_UMBRAL = 0.6;
function tecFilaVacia(fila) {
  return (
    !TEC_CHKS.some((k) => fila[k]) &&
    !(fila.scorm || "").trim() &&
    !(fila.diseno || "").trim() &&
    !(fila.estado || "").trim()
  );
}
// Qué tiene cargado una fila, en una línea, para poder decidir sin abrir nada.
function tecFilaResumen(fila) {
  const partes = TEC_CHKS.filter((k) => fila[k]).map(tecColLabel);
  (fila.diseno && partes.push(fila.diseno),
    fila.publicacion && !tecFechaMala(fila.publicacion) && partes.push("publicado " + tecFechaVer(fila.publicacion)),
    fila.scorm && partes.push("SCORM"),
    fila.cardId && partes.push("unida al Mapa"));
  return partes.length ? partes.join(" · ") : "sin nada cargado";
}
function valFilasRepetidas() {
  const vivas = state.tecnico.filter((f) => tecFilaActiva(f) && filaTieneNombre(f)),
    usadas = new Set(),
    pares = [];
  vivas.forEach((a, i) => {
    if (usadas.has(a.id)) return;
    vivas.slice(i + 1).forEach((b) => {
      if (usadas.has(a.id) || usadas.has(b.id)) return;
      if (!tecFilaVacia(a) && !tecFilaVacia(b)) return;
      const score = tecParecido(a.curso, b.curso);
      if (score < REPE_UMBRAL || !tecUnoContieneAlOtro(a.curso, b.curso)) return;
      // La que se mantiene es la que tiene datos; con las dos vacías, la más
      // vieja, que es la que ya venía del Excel del área.
      const queda = tecFilaVacia(a) && !tecFilaVacia(b) ? b : tecFilaVacia(b) && !tecFilaVacia(a) ? a : (a.updatedAt || 0) <= (b.updatedAt || 0) ? a : b;
      (usadas.add(a.id), usadas.add(b.id), pares.push({ queda: queda, va: queda === a ? b : a, score: score }));
    });
  });
  return pares;
}
// Fusionar no pisa nada: la fila que se mantiene solo recibe los campos que
// tenía vacíos, y el vínculo con el Mapa viaja si lo traía la otra. Recién
// entonces se borra la sobrante, con lápida, para que no vuelva en la
// siguiente sincronización.
function tecFusionarFilas(queda, va) {
  (TEC_CHKS.forEach((k) => (queda[k] = queda[k] || !!va[k])),
    TEC_FECHAS.forEach((k) => {
      if (!(queda[k] || "").trim() && (va[k] || "").trim()) queda[k] = va[k];
    }),
    ["categoria", "diseno", "estado"].forEach((k) => {
      if (!(queda[k] || "").trim() && (va[k] || "").trim()) queda[k] = va[k];
    }),
    !queda.cardId && va.cardId && (queda.cardId = va.cardId),
    (queda.updatedAt = Date.now()),
    dropTecnico(va.id),
    touchTecnico());
}
function valRepetidaHTML(x) {
  return (
    '<div class="par"><div class="par-lados"><div class="par-lado"><span class="par-de">Se mantiene</span><b>' +
    esc(x.queda.curso) +
    '</b><span class="par-tiene">' +
    esc(tecFilaResumen(x.queda)) +
    '</span></div><div class="par-signo">+</div><div class="par-lado"><span class="par-de">Se absorbe</span><b>' +
    esc(x.va.curso) +
    '</b><span class="par-tiene">' +
    esc(tecFilaResumen(x.va)) +
    "</span></div></div>" +
    '<div class="par-score">se parecen un ' +
    Math.round(x.score * 100) +
    "%</div>" +
    '<div class="par-acc"><button class="btn btn-sm btn-primary" data-action="tec:fusionar" data-queda="' +
    x.queda.id +
    '" data-va="' +
    x.va.id +
    '">⇢ Fusionar en una sola fila</button><button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' +
    x.queda.id +
    '">Ver la que se mantiene</button><button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' +
    x.va.id +
    '">Ver la otra</button></div></div>'
  );
}
// El mismo blindaje que valCursosSinTecSeguros(), para el otro lado. Crear una
// tarjeta en el Mapa para una fila que ya tiene su curso con otro nombre es
// justo lo que llenó el Mapa de duplicados, así que antes de hacerlo en lote
// se mira si hay CUALQUIER curso sin fila que se le parezca aunque sea poco.
function valFilasSinCursoSeguras() {
  const huerfanas = repCursosActivos().filter((c) => !tecFilaParaCard(c));
  return valFilasSinCurso()
    .filter(filaTieneNombre)
    .filter((f) => !huerfanas.some((c) => tecParecido(f.curso, c.titulo) >= CREAR_SOSPECHA));
}
// La contraparte de tecNuevaFilaPara(): dada una fila de Técnico, la tarjeta
// de curso que le corresponde en el Mapa. Nace publicada y finalizada porque
// una fila de Técnico existe justamente para un curso que ya está en Moodle;
// sin checklist, porque no es trabajo pendiente sino un curso que ya salió.
// Hay filas en la grilla sin nombre, o con un guión de relleno. De esas no
// se puede crear un curso: saldría una tarjeta llamada "-" en el Mapa, que es
// peor que el hueco que venía a tapar. Se listan igual —hay que verlas— pero
// con el camino a la grilla en vez del botón de crear.
function filaTieneNombre(fila) {
  return !!tecNormTitulo(fila.curso);
}
function cardNuevaParaFila(fila) {
  const sector = sectorDeCategoria(fila.categoria),
    tarjeta = newCard("curso", (fila.curso || "").trim() || "Curso sin título", {
      publicado: true,
      estado: "finalizado",
      sectores: sector ? [sector] : [],
    });
  ((tarjeta.checklist = []),
    // Queda anotado de qué fila nació. Sin este sello hay que adivinarlo por
    // la forma de la tarjeta, que es lo que hubo que hacer con las que ya
    // estaban creadas (ver cardNacidaDeFila).
    (tarjeta.nacidaDeFila = fila.id),
    fila.publicacion && !tecFechaMala(fila.publicacion) && (tarjeta.publicadoEl = fila.publicacion));
  return tarjeta;
}
// Fecha inválida (tecFechaMala) en cualquier fila, o fecha vacía en una fila
// que sí representa un curso activo — una fila de un curso que ni siquiera
// se publicó todavía no necesita fecha.
// Primera de las cinco columnas de fecha con un valor que no se entiende como
// fecha, o "" si están todas bien. Antes solo se miraba "publicación", que era
// la única que había; ahora un typo en cualquiera de las cinco aparece acá en
// vez de quedarse escondido en la grilla.
function tecFechaMalaCampo(fila) {
  return TEC_FECHAS.find((k) => tecFechaMala(fila[k])) || "";
}
function valFechaMotivo(fila) {
  const campo = tecFechaMalaCampo(fila);
  return campo ? tecColLabel(campo) + ' no se entiende: "' + fila[campo] + '"' : "sin fecha de publicación";
}
function valFechas() {
  return state.tecnico.filter((f) => {
    if (tecFechaMalaCampo(f)) return true;
    if (f.publicacion) return false;
    // Hay cursos viejos cuya fecha de alta en Moodle nadie tiene. Pedirla para
    // siempre es dejar la pantalla con un pendiente que no se puede resolver,
    // así que el área puede decir "no la sé" y el aviso se calla. Es un dato
    // distinto de "todavía no la cargué", y por eso se guarda aparte.
    if (f.publicacionDesconocida) return false;
    const card = tecCardDeFila(f);
    return !!card && inInventory(card);
  });
}
// La fecha se pone en Revisión y no mandando a la grilla: la grilla mide más
// de 1600 px, así que "andá a corregirlo allá" terminaba en buscar una celda
// que muchas veces ni entra en pantalla.
function valFechasHTML(lista) {
  return (
    '<div class="carga-list">' +
    lista
      .map((f) => {
        const mal = tecFechaMalaCampo(f);
        return (
          '<div class="lnk" style="flex-wrap:wrap;gap:4px 10px"><span style="flex:1;min-width:180px;font-size:13px">' +
          esc(f.curso || "(sin nombre)") +
          '</span><span class="val-nota bad">' +
          esc(valFechaMotivo(f)) +
          "</span>" +
          (mal
            ? '<button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' + f.id + '">Corregir en la grilla</button>'
            : '<input type="date" class="val-fecha" data-val-pub="' +
              f.id +
              '" title="Cuándo se publicó en Moodle"><button class="btn btn-ghost btn-sm" data-action="val:sinfechapub" data-id="' +
              f.id +
              '" title="El aviso deja de aparecer para este curso">No la sé</button>') +
          "</div>"
        );
      })
      .join("") +
    "</div>"
  );
}
// Filas vinculadas a mano donde el nombre ya no coincide con el título
// actual de la tarjeta — puede pasar cuando cualquiera de los dos lados se
// edita después de vincular.
function valTitulosDifieren() {
  return state.tecnico
    .filter((f) => f.cardId)
    .map((f) => ({ fila: f, card: state.cards.find((c) => c.id === f.cardId) }))
    .filter((x) => x.card && (x.fila.curso || "").trim().toLowerCase() !== (x.card.titulo || "").trim().toLowerCase());
}
// El Mapa lo sigue contando como activo, pero el comentario de la fila dice
// "baja"/"discontinuado". No es que alguien haya decidido dos cosas distintas:
// es que nadie decidió, y la app lo venía deduciendo de cómo estaba redactada
// una nota.
//
// Por eso solo cuenta como contradicción mientras la fila NO tenga una
// elección explícita. Antes esta cuenta miraba únicamente el texto del
// comentario, así que marcar el curso como vigente no la sacaba nunca de la
// lista: el aviso quedaba pegado para siempre y no había forma de resolverlo.
// El comentario se conserva —es información del área— pero deja de decidir.
function valEstadoContradictorio() {
  return state.tecnico
    .filter((f) => f.baja === undefined)
    .map((f) => ({ fila: f, card: tecCardDeFila(f) }))
    .filter((x) => x.card && tecEstadoSugiereBaja(x.fila.estado) && inInventory(x.card));
}
// Una tarjeta sin fecha de fin no aparece en Calendario ni en Timeline, y deja
// a Reportes sin poder decir qué está por salir. Solo mira el trabajo abierto:
// a un curso publicado hace tres años pedirle fecha de fin no tiene sentido.
//
// Esto vivía en Revisión y se mudó a Reportes, abajo de "Lo que está por
// salir". No era un dato mal cargado —que es lo que Revisión junta— sino la
// causa directa de que esa lista salga corta, así que el arreglo quedó al
// lado del síntoma y Revisión dejó de mezclar dos cosas distintas.
function valSinFecha() {
  return boardCards()
    .filter((c) => !c.fin && c.estado !== "finalizado")
    .sort((a, b) => (a.titulo || "").localeCompare(b.titulo || "", "es"));
}
// La fecha se pone acá mismo, sin abrir la tarjeta: si hay veinte, abrir y
// cerrar veinte paneles es lo que hace que nadie lo termine.
function valSinFechaHTML(lista) {
  if (!lista.length) return "";
  return (
    '<div class="carga-list">' +
    lista
      .map(
        (c) =>
          '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
          c.id +
          '" style="cursor:pointer;flex:1">' +
          esc(c.titulo) +
          '</span><span class="val-est">' +
          esc(((ESTADOS.find((e) => e.id === c.estado) || {}).nombre || c.estado || "")) +
          '</span><input type="date" class="val-fecha" data-val-fin="' +
          c.id +
          '" title="Poner fecha de fin"></div>',
      )
      .join("") +
    "</div>"
  );
}
// Tarjetas del Planner que no son cursos y comparten nombre. A diferencia de
// los cursos duplicados, acá repetir un nombre puede ser totalmente legítimo
// —"Reunión de equipo" pasa todas las semanas—, así que la app no propone
// borrar nada: muestra el grupo, marca cuáles están vacías (sin descripción,
// sin checklist, sin responsable y sin fechas, que es la pinta de una tarjeta
// creada dos veces sin querer) y deja que el área decida.
function valTareaVacia(tarjeta) {
  return (
    !(tarjeta.desc || "").trim() &&
    !(tarjeta.checklist || []).length &&
    !tarjeta.responsable &&
    !(tarjeta.asignados || []).length &&
    !tarjeta.inicio &&
    !tarjeta.fin
  );
}
function valTareasRepetidas() {
  const grupos = {};
  state.cards
    .filter((c) => !isCurso(c) && c.activo !== false)
    .forEach((c) => {
      const k = tecNormTitulo(c.titulo);
      if (k) (grupos[k] = grupos[k] || []).push(c);
    });
  return Object.values(grupos).filter((g) => g.length > 1);
}
// Cuántas cosas hay para revisar. Lo usa el encabezado del panel y también el
// número de la pestaña, así que vive en un solo lugar: si los dos contaran por
// su cuenta, tarde o temprano dirían cosas distintas.
// Hubo una segunda versión de esta cuenta (tecValidacionTotal) que no sumaba
// las tarjetas sin fecha: nadie la llamaba y era justamente la clase de
// número paralelo que hace que dos pantallas digan cosas distintas.
function valTotal() {
  return (
    valParesExactos().length +
    valParesParecidos().length +
    valDuplicadosMapa().reduce((n, g) => n + (g.length - 1), 0) +
    valTareasRepetidas().reduce((n, g) => n + (g.length - 1), 0) +
    valFilasRepetidas().length +
    valTarjetasDeMas().length +
    valCursosSinTec().length +
    valFilasSinCurso().length +
    valFechas().length +
    valTitulosDifieren().length +
    valEstadoContradictorio().length
  );
}
// Una sección sin nada pendiente no necesita una caja: con una línea en verde
// alcanza para saber que eso ya está revisado. Antes las nueve secciones
// ocupaban lo mismo estuvieran vacías o no, y encontrar las tres que tenían
// trabajo costaba scrollear la pantalla entera.
function valSeccion(titulo, n, ayuda, items, vacio) {
  return { titulo, n, ayuda, items, vacio };
}
function valSeccionHTML(x) {
  if (!x.n) return '<div class="val-linea-ok">✓ <b>' + esc(x.titulo) + "</b> — " + esc(x.vacio) + "</div>";
  return (
    '<div class="rep-sec"><div class="rep-sec-h"><h3>' +
    esc(x.titulo) +
    '</h3><span class="rep-sec-sub">' +
    x.n +
    " en total</span></div>" +
    x.ayuda +
    valTandaHTML(x.items) +
    "</div>"
  );
}
// Las nueve revisiones son de tres naturalezas distintas: cosas cargadas dos
// veces, cosas a medio cargar y cosas que se contradicen entre sí. Agrupadas
// así la pantalla se recorre de arriba abajo sin tener que acordarse de qué
// significa cada título.
function valGrupo(titulo, sub, n, secciones) {
  return { titulo, sub, n, secciones };
}
function valGrupoHTML(g) {
  return (
    '<div class="val-grupo"><div class="val-grupo-h"><h2>' +
    esc(g.titulo) +
    "</h2>" +
    (g.n ? '<span class="val-grupo-n">' + g.n + "</span>" : '<span class="val-grupo-n ok">✓</span>') +
    '<span class="val-grupo-sub">' +
    esc(g.sub) +
    "</span></div>" +
    g.secciones.map(valSeccionHTML).join("") +
    "</div>"
  );
}
// Sesenta pares seguidos eran catorce pantallas de alto. Se ven los primeros
// y el resto queda a un clic; a medida que se resuelven, van subiendo.
const VAL_TOPE = 8;
function valTandaHTML(items) {
  const resto = items.slice(VAL_TOPE);
  return (
    '<div class="val-tanda">' +
    items.slice(0, VAL_TOPE).join("") +
    "</div>" +
    (resto.length
      ? '<details class="val-resto"><summary>Ver ' +
        (resto.length === 1 ? "el que sigue" : "los " + resto.length + " que siguen") +
        '</summary><div class="val-tanda">' +
        resto.join("") +
        "</div></details>"
      : "")
  );
}
function valListaHTML(items) {
  return '<div class="carga-list">' + items.join("") + "</div>";
}
function valGrupos() {
  const exactos = valParesExactos(),
    parecidos = valParesParecidos(),
    duplicados = valDuplicadosMapa(),
    repetidas = valTareasRepetidas(),
    filasRepe = valFilasRepetidas(),
    deMas = valTarjetasDeMas(),
    seguros = parSeguros(),
    sinTec = valCursosSinTec(),
    filasSueltas = valFilasSinCurso(),
    fechas = valFechas(),
    titulos = valTitulosDifieren(),
    contradiccion = valEstadoContradictorio(),
    nDup = duplicados.reduce((n, g) => n + (g.length - 1), 0),
    nRep = repetidas.reduce((n, g) => n + (g.length - 1), 0);
  return [
    valGrupo(
      "El mismo curso, cargado dos veces",
      "Lo que hace que el total de cursos dé distinto según dónde se mire.",
      exactos.length + parecidos.length + filasRepe.length + deMas.length + nDup + nRep,
      [
        valSeccion(
          "Tarjetas que el Mapa no necesitaba",
          deMas.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> el botón de «crear los cursos en el Mapa» armó una tarjeta nueva para una fila de Técnico que <b>ya tenía su curso</b>, solo que con otro nombre. Quedaron dos tarjetas del mismo curso, y la de siempre perdió su fila: por eso figura en «Cursos activos sin fila en Técnico».' +
            '<br><b>Qué hacer:</b> <b>Deshacer</b> devuelve la fila a la tarjeta original y borra la que se creó de más. La creada está vacía —sin descripción, sin checklist, sin responsable y sin una sola línea de actividad—, así que no se pierde nada. Igual tenés 6 segundos para deshacer el borrado.' +
            "</div>" +
            (deMas.length > 1
              ? '<button class="btn btn-sm btn-primary" data-action="val:repararmapatodo" style="margin-bottom:8px">↩ Deshacer las ' +
                deMas.length +
                " de una vez</button>"
              : ""),
          deMas.map(valDeMasHTML),
          "No hay tarjetas creadas de más en el Mapa.",
        ),
        valSeccion(
          "El mismo curso con dos filas en Técnico",
          filasRepe.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> el mismo curso tiene dos renglones en la grilla, con nombres distintos. Una de las dos está vacía — la abrió de más el botón de «crear filas en lote», porque el comparador de nombres no reconocía los números y no vio que ya existía.' +
            '<br><b>Qué hacer:</b> <b>Fusionar</b> deja una sola fila: la que tiene datos se queda con todo lo suyo, recibe lo que la otra tuviera y no ella, se lleva el vínculo con el Mapa, y la sobrante se borra. <b>No se pisa ningún dato.</b>' +
            "<br>Solo se proponen pares donde una de las dos está vacía. Dos filas con datos que se parecen no se tocan: eso hay que mirarlo a mano.</div>",
          filasRepe.map(valRepetidaHTML),
          "Ningún curso tiene dos filas en la grilla.",
        ),
        valSeccion(
          "Mismo nombre en el Planner y en Técnico, sin vincular",
          exactos.length,
          (exactos.length > 1
            ? '<button class="btn btn-sm btn-primary" data-action="val:vincularexactos" style="margin-bottom:8px">🔗 Vincular los ' +
              exactos.length +
              " de una vez</button>"
            : ""),
          exactos.map((x) => valParHTML(x, true)),
          "No queda ningún par con el mismo nombre sin vincular.",
        ),
        valSeccion(
          "Se parecen mucho: ¿son el mismo curso?",
          parecidos.length,
          '<div class="val-ayuda">Los nombres no son idénticos, así que esto no lo puede decidir la app. Mirá los dos y elegí. Lo que marques como distinto no vuelve a aparecer.' +
            "<br>Unir es reversible: si te equivocás, en la grilla la columna <b>Mapa</b> tiene una ✕ para desvincular.</div>" +
            (seguros.length > 1
              ? '<button class="btn btn-sm btn-primary" data-action="val:vincularseguros" style="margin-bottom:8px">🔗 Unir los ' +
                seguros.length +
                " que no dejan dudas</button><div class=\"val-nota\" style=\"display:block;margin-bottom:10px\">Son los que van arriba: un nombre está contenido en el otro, sin ninguna palabra propia de por medio.</div>"
              : ""),
          parecidos.map((x) => valParHTML(x, false)),
          "Ningún par quedó en duda.",
        ),
        valSeccion(
          "Cursos duplicados en el Mapa",
          nDup,
          (nDup > 1
            ? '<button class="btn btn-sm" data-action="val:limpiarduplicados" style="margin-bottom:6px">🧹 Limpiar los ' +
              nDup +
              " duplicados (deja uno de cada grupo)</button>"
            : ""),
            duplicados
              .map((g) => {
                const keeper = elegirParaMantener(g);
                return (
                  '<div class="val-grupo-t">"' +
                  esc(g[0].titulo) +
                  '" · ' +
                  g.length +
                  " veces</div>" +
                  valListaHTML(
                    g.map(
                      (c) =>
                        '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
                        c.id +
                        '" style="cursor:pointer;flex:1">' +
                        esc(c.titulo) +
                        (c.id === keeper.id ? ' <span class="badge" style="margin-left:6px">se mantiene</span>' : "") +
                        '</span><span class="val-nota">creado ' +
                        tecFechaVer(c.creadoEl || "") +
                        '</span><button class="btn btn-ghost btn-sm" data-action="kcard:del" data-id="' +
                        c.id +
                        '" style="color:var(--bad)">🗑 Eliminar</button></div>',
                    ),
                  )
                );
              }),
          "No hay cursos activos con el mismo título repetido.",
        ),
        valSeccion(
          "Tarjetas del Planner con el mismo nombre",
          nRep,
          '<div class="val-ayuda">Repetir un nombre puede estar bien —una reunión que pasa todas las semanas, por ejemplo—, así que acá no se borra nada solo. Las que figuran <b>vacías</b> son las que tienen pinta de haberse creado dos veces sin querer.</div>',
            repetidas
              .map(
                (g) =>
                  '<div class="val-grupo-t">"' +
                  esc(g[0].titulo) +
                  '" · ' +
                  g.length +
                  " veces</div>" +
                  valListaHTML(
                    g.map(
                      (c) =>
                        '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
                        c.id +
                        '" style="cursor:pointer;flex:1">' +
                        esc(c.titulo) +
                        (valTareaVacia(c) ? ' <span class="badge badge-warn">vacía</span>' : "") +
                        '</span><span class="val-nota">' +
                        esc(((ESTADOS.find((e) => e.id === c.estado) || {}).nombre || c.estado || "")) +
                        '</span><button class="btn btn-ghost btn-sm" data-action="kcard:del" data-id="' +
                        c.id +
                        '" style="color:var(--bad)">🗑 Eliminar</button></div>',
                    ),
                  ),
              ),
          "Ninguna tarjeta del Planner repite nombre.",
        ),
      ],
    ),
    valGrupo(
      "Falta terminar de cargar",
      "Datos que el área ya decidió que van siempre, y todavía no están.",
      sinTec.length + filasSueltas.length + fechas.length,
      [
        valSeccion(
          "Cursos activos sin fila en Técnico",
          sinTec.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> este curso ya está publicado en el Mapa, pero no tiene renglón en la grilla de Técnico. Sin ese renglón no hay dónde anotar si tiene portada, mosaico, evaluación y textos, ni cuándo se actualizó el SCORM — por eso tampoco aparece en «Qué falta».' +
            '<br><b>Qué hacer:</b> <b>+ Crear fila</b> le abre el renglón, ya unido a la tarjeta y con el nombre y la categoría puestos; después se completa desde la grilla. <b>🔎 Buscar fila</b> es por si el renglón ya existe pero con otro nombre.</div>' +
            (sinTec.length > 1
              ? '<button class="btn btn-sm btn-primary" data-action="val:crearfilas" style="margin-bottom:8px">+ Crear las ' +
                sinTec.length +
                " filas de una vez</button>"
              : ""),
            (
              sinTec.map(
                (x) =>
                  '<div class="lnk" style="flex-wrap:wrap;gap:4px 10px"><span class="lnk-a" data-action="card:open" data-id="' +
                  x.card.id +
                  '" style="cursor:pointer;flex:1;min-width:160px">' +
                  esc(x.card.titulo) +
                  '</span><button class="btn btn-ghost btn-sm" data-action="tec:linkfila" data-id="' +
                  x.card.id +
                  '">🔎 Buscar fila</button><button class="btn btn-ghost btn-sm" data-action="tec:crearfila" data-id="' +
                  x.card.id +
                  '">+ Crear fila</button></div>',
              )
            ),
          "Todos los cursos activos tienen su fila en Técnico.",
        ),
        valSeccion(
          "Filas de Técnico sin curso en el Mapa",
          filasSueltas.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> este renglón de la grilla de Técnico es de un curso que no existe como tarjeta en el Mapa. Como Reportes cuenta el Mapa, este curso no entra en ningún total ni aparece en el catálogo del área.' +
            '<br><b>Qué hacer:</b> <b>+ Crear el curso</b> arma la tarjeta con ese nombre, la marca como publicada, le pone la fecha de publicación que ya tiene el renglón y los deja unidos. <b>🔗 Vincular</b> es por si la tarjeta ya existe con otro nombre.' +
            '<br><b>Si el curso ya no está vigente</b>, no hace falta crearle nada: marcalo <b>Dado de baja</b> en la columna Estado de la grilla y deja de figurar acá.</div>' +
            (valFilasSinCursoSeguras().length > 1
              ? '<button class="btn btn-sm btn-primary" data-action="val:crearcursos" style="margin-bottom:8px">+ Crear los ' +
                valFilasSinCursoSeguras().length +
                " cursos de una vez</button>"
              : ""),
            (
              filasSueltas.map(
                (f) =>
                  '<div class="lnk" style="flex-wrap:wrap;gap:4px 10px"><span style="flex:1;min-width:160px;font-size:13px">' +
                  esc((f.curso || "").trim() || "(sin nombre)") +
                  '</span>' +
                  (filaTieneNombre(f)
                    ? ""
                    : '<span class="val-nota bad">esta fila no tiene nombre: ponéselo o borrala</span>') +
                  '<button class="btn btn-ghost btn-sm" data-action="tec:goto" data-id="' +
                  f.id +
                  '">Ver la fila</button>' +
                  (filaTieneNombre(f)
                    ? '<button class="btn btn-ghost btn-sm" data-action="tec:link" data-id="' +
                      f.id +
                      '">🔗 Vincular</button><button class="btn btn-ghost btn-sm" data-action="tec:crearcurso" data-id="' +
                      f.id +
                      '">+ Crear el curso</button>'
                    : "") +
                  "</div>",
              )
            ),
          "Todas las filas vigentes de Técnico están vinculadas o coinciden con un curso del Mapa.",
        ),
        valSeccion(
          "Fechas dudosas o faltantes",
          fechas.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> es la fecha en que el curso se creó en Moodle. Sin ella el curso cuenta en todos los totales, pero no puede aparecer en ningún año ni mes de Reportes.' +
            '<br><b>Qué hacer:</b> ponela acá mismo. Si es un curso viejo y nadie tiene el dato, <b>No la sé</b> deja de pedirla — es distinto de "todavía no la cargué" y queda anotado así.</div>',
            fechas.map((x) => valFechasHTML([x])),
          "Ninguna fecha pendiente de corregir.",
        ),
      ],
    ),
    valGrupo(
      "Datos que se contradicen",
      "Los dos lados están cargados, pero no dicen lo mismo.",
      titulos.length + contradiccion.length,
      [
        valSeccion(
          "Títulos que no coinciden",
          titulos.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> los dos lados son el mismo curso pero se llaman distinto, así que buscarlo por nombre da resultados diferentes según dónde mires.' +
            '<br><b>Qué hacer:</b> elegí uno de los dos, o escribí el nombre que corresponda: el que quede se usa en los dos lados.</div>',
            (
              titulos.map(
                (x) =>
                  '<div class="lnk" style="flex-wrap:wrap;gap:6px 10px"><div style="flex:1;min-width:220px;font-size:12.5px"><b>Mapa:</b> ' +
                  esc(x.card.titulo) +
                  "<br><b>Técnico:</b> " +
                  esc(x.fila.curso) +
                  '</div><input class="val-nombre" data-val-nombre="' +
                  x.fila.id +
                  '" value="' +
                  esc(x.fila.curso) +
                  '" placeholder="Nombre definitivo"><button class="btn btn-sm btn-primary" data-action="tec:usarnombre" data-fila="' +
                  x.fila.id +
                  '" data-card="' +
                  x.card.id +
                  '">Usar este en los dos</button><button class="btn btn-ghost btn-sm" data-action="tec:usarnombremapa" data-fila="' +
                  x.fila.id +
                  '" data-card="' +
                  x.card.id +
                  '">Copiar el del Mapa</button></div>',
              )
            ),
          "Los nombres coinciden en todas las filas vinculadas.",
        ),
        valSeccion(
          "Activo en el Mapa pero marcado de baja en Técnico",
          contradiccion.length,
          '<div class="val-ayuda"><b>Qué pasa:</b> el Mapa lo cuenta como curso activo, pero el comentario de su fila en Técnico dice que está de baja. Nadie eligió todavía cuál de los dos tiene razón — la app venía deduciéndolo del texto del comentario.' +
            '<br><b>Qué hacer:</b> elegí. Lo que marques queda explícito y no se vuelve a deducir de ningún texto. Desde ahora la vigencia la manda Técnico: lo que decidas acá se aplica también a la tarjeta del Mapa.</div>',
            (
              contradiccion.map(
                (x) =>
                  '<div class="lnk" style="flex-wrap:wrap;gap:4px 10px"><span class="lnk-a" data-action="card:open" data-id="' +
                  x.card.id +
                  '" style="cursor:pointer;flex:1;min-width:160px">' +
                  esc(x.card.titulo) +
                  '</span><span class="val-nota">el comentario dice: "' +
                  esc(x.fila.estado) +
                  '"</span><button class="btn btn-ghost btn-sm" data-action="val:vigente" data-id="' +
                  x.fila.id +
                  '">✓ Está vigente</button><button class="btn btn-ghost btn-sm" data-action="val:darbaja" data-id="' +
                  x.fila.id +
                  '" style="color:var(--bad)">Dar de baja</button></div>',
              )
            ),
          "Sin contradicciones de estado.",
        ),
      ],
    ),
  ];
}
// Ciento once cosas juntas no se resuelven: se cierran. De a una se ve qué
// pasa, se decide con un clic y aparece la siguiente. La lista completa queda
// para quien quiera mirar todo junto.
let valVista = { tipo: "", i: 0 };
function valModo() {
  return state.valModo === "lista" ? "lista" : "una";
}
function tecValidacionHTML() {
  const total = valTotal(),
    grupos = valGrupos(),
    lista = valModo() === "lista";
  if (!total && !lista)
    return emptyState("✓", "Todo en orden", "No hay datos sueltos entre el Planner, el Mapa y Seguimiento técnico.");
  return (
    `<div class="rv-cab"><p><b>${total}</b> ${total === 1 ? "cosa" : "cosas"} para revisar</p><div class="conmuta chico" role="group" aria-label="Cómo verlas">` +
    [["una", "De a una"], ["lista", "Todas"]]
      .map(([k, n]) => `<button data-action="val:modo" data-v="${k}" class="${valModo() === k ? "on" : ""}" aria-pressed="${valModo() === k}">${n}</button>`)
      .join("") +
    "</div></div>" +
    (lista ? grupos.map(valGrupoHTML).join("") : valDeAUnaHTML(grupos.flatMap((g) => g.secciones).filter((x) => x.n)))
  );
}
function valDeAUnaHTML(tipos) {
  // Al resolver la última de un tipo se sigue sola con el que viene.
  let sec = tipos.find((t) => t.titulo === valVista.tipo);
  if (!sec) ((sec = tipos[0]), (valVista = { tipo: sec.titulo, i: 0 }));
  const n = sec.items.length;
  valVista.i = ((valVista.i % n) + n) % n;
  const [, ayuda, lote] = /^(?:<div class="val-ayuda">([\s\S]*?)<\/div>)?([\s\S]*)$/.exec(sec.ayuda);
  return `<div class="rv-tipos">${tipos
    .map(
      (t) =>
        `<button class="rv-tipo${t === sec ? " on" : ""}" data-action="val:tipo" data-v="${esc(t.titulo)}" aria-pressed="${t === sec}">${esc(t.titulo)} <b>${t.n}</b></button>`,
    )
    .join("")}</div><section class="rv-carta"><header><h3>${esc(sec.titulo)}</h3><span aria-live="polite">${valVista.i + 1} de ${n}</span></header><div class="rv-item">${
    sec.items[valVista.i]
  }</div>${ayuda ? `<details class="rv-ayuda"><summary>¿Qué es esto y qué hago?</summary><div>${ayuda}</div></details>` : ""}<footer>${
    n > 1
      ? '<button class="btn" data-action="val:ir" data-v="-1">← Anterior</button><button class="btn" data-action="val:ir" data-v="1">Saltar por ahora →</button>'
      : ""
  }<span class="rv-lote">${lote}</span></footer></section>`;
}
// ===== Reportería =====
// Todo lo que se cuenta acá sale de UN solo universo: los cursos activos del
// Mapa (mismo inInventory() que usa el resto de la app). Seguimiento técnico
// se usa solo como fuente de FECHA más precisa cuando una fila está
// vinculada a la tarjeta — nunca como una población aparte — así el total de
// "cursos activos" siempre cierra con lo que se ve en el Mapa, y nadie tiene
// que explicarle a la directora por qué dos números que deberían coincidir
// no coinciden.
//
// La fecha de publicación de una tarjeta puede venir de tres lados, en este
// orden: la fila de Seguimiento técnico vinculada a mano (tec:link), una
// fila de Seguimiento técnico con el MISMO título (sin vínculo explícito —
// es el mismo catálogo real, del mismo Excel, así que la mayoría de los 83+
// cursos ya activos tienen ahí su fila gemela aunque nadie los haya
// vinculado todavía), o el sello `publicadoEl` que la propia tarjeta graba
// sola la primera vez que se publica desde acá (agregado esta sesión). Una
// tarjeta activa sin ninguna de las tres sigue contando en todos lados que
// no dependen de una fecha (el total, el desglose por sector, la barra de
// "Sin fecha" del gráfico histórico) — lo único que no hace es aparecer en
// un mes o año puntual, porque inventar uno sería peor que no mostrarlo.
function tecFilaParaCard(tarjeta) {
  const vinculada = state.tecnico.find((f) => f.cardId === tarjeta.id);
  if (vinculada) return vinculada;
  const titulo = (tarjeta.titulo || "").trim().toLowerCase();
  if (!titulo) return null;
  return state.tecnico.find((f) => (f.curso || "").trim().toLowerCase() === titulo) || null;
}
function tecNuevaFilaPara(tarjeta) {
  return {
    id: uid(),
    categoria: (tarjeta.sectores || [])[0] ? sectorName(tarjeta.sectores[0]) || "" : "",
    curso: tarjeta.titulo,
    publicacion: selloPublicacion(tarjeta) || "",
    scorm: "",
    mail: "",
    portada: false,
    mosaico: false,
    evaluacion: false,
    textos: false,
    diseno: "",
    estado: "",
    cardId: tarjeta.id,
    updatedAt: Date.now(),
  };
}
// Se llama al publicar un curso: lo conecta con Técnico en el momento en
// vez de dejarlo para que Validación lo señale después. Si ya hay una fila
// con el mismo título (típico de los cursos del catálogo original) la
// vincula en vez de crear una segunda — evita fabricar el mismo tipo de
// duplicado que Validación existe para limpiar.
function tecAutoVincular(tarjeta) {
  if (tarjeta.tipo !== "curso") return;
  const existente = tecFilaParaCard(tarjeta);
  if (existente) {
    if (!existente.cardId) ((existente.cardId = tarjeta.id), touchTecnico());
    return;
  }
  (state.tecnico.push(tecNuevaFilaPara(tarjeta)), touchTecnico());
}
function fechaPublicacionCard(tarjeta) {
  const fila = tecFilaParaCard(tarjeta);
  if (fila && fila.publicacion && !tecFechaMala(fila.publicacion)) return fila.publicacion;
  return selloPublicacion(tarjeta);
}
// El sello propio de la tarjeta, si es real. Las que entraron ya publicadas lo
// recibían con el día de la carga, y Reportes contaba el catálogo entero como
// publicado ese día. Se reconocen porque nadie las publicó desde acá.
function selloPublicacion(tarjeta) {
  const f = tarjeta.publicadoEl || null;
  if (!f || f !== tarjeta.creadoEl || tarjeta.quedaEnTablero) return f;
  return (tarjeta.actividad || []).some((a) => /^publicó al inventario/.test(a.texto || "")) ? f : null;
}
function repCursosActivos() {
  return state.cards.filter((c) => c.tipo === "curso" && inInventory(c));
}
function repPublicaciones() {
  return repCursosActivos()
    .map((c) => ({ card: c, fecha: fechaPublicacionCard(c) }))
    .filter((p) => p.fecha);
}
// El cuarto argumento acepta un data-action (+ dataset opcional) para que el
// KPI quede realmente clickeable, no solo algo que SE VE así: .kpi ya traía
// el hover con levante desde que se usa en Inicio, así que dejar el número
// quieto abajo era prometer una interacción que no estaba.
// "color" pasó a ser un tono con significado (neutro/ok/warn/bad), no un
// color suelto. Y todos salen con la clase "mini": desde que el resumen es
// un bloque grande con tres números al costado, no hay ningún repKpi que no
// viva en esa columna angosta.
function repKpi(n, label, color, sub, accion, dataset) {
  const attrs = accion
    ? ' data-action="' +
      accion +
      '"' +
      Object.keys(dataset || {})
        .map((k) => ' data-' + k + '="' + esc(String(dataset[k])) + '"')
        .join("")
    : "";
  return (
    '<div class="kpi mini tono-' +
    color +
    '"' +
    attrs +
    '><div class="kpi-num">' +
    n +
    '</div><div class="kpi-lbl">' +
    esc(label) +
    "</div>" +
    (sub ? '<div class="kpi-sub">' + sub + "</div>" : "") +
    "</div>"
  );
}
// La variación contra el año anterior, dicha con lo que se puede defender.
function repVariacion(anio, esteAnio, anioPasado) {
  if (!anioPasado && !esteAnio) return "Sin datos de " + (anio - 1) + " para comparar";
  // Un porcentaje sobre una base de uno o dos cursos da cifras enormes que no
  // miden el trabajo del área sino los datos que faltan cargar: con un solo
  // curso en 2025, la vista mostraba "▲ 7800%". Decir qué pasa es más útil
  // que un número exacto que nadie puede defender en una reunión.
  if (anioPasado < 3)
    return anioPasado === 0
      ? "En " + (anio - 1) + " no hay ninguno con fecha registrada"
      : "En " + (anio - 1) + " solo " + anioPasado + " tiene fecha registrada: no alcanza para comparar";
  const v = Math.round(((esteAnio - anioPasado) / anioPasado) * 100);
  return (v >= 0 ? "▲ " : "▼ ") + Math.abs(v) + "% vs. " + (anio - 1);
}
// ===== La banda de Reportes =====
// El número del año y tres datos al lado: es lo que se lee de lejos en una
// reunión. Todo lo demás de la pantalla lo explica.
function repBandaHTML() {
  const anio = repAnioActual(),
    puntos = repPublicaciones(),
    delAnio = puntos.filter((p) => +p.fecha.slice(0, 4) === anio).length,
    anterior = puntos.filter((p) => +p.fecha.slice(0, 4) === anio - 1).length;
  return `<h2>Reportes</h2><button class="rep-hero-num" data-action="rep:anio" data-anio="${anio}" title="Ver los cursos publicados en ${anio}"><b>${delAnio}</b><span>${
    delAnio === 1 ? "curso publicado" : "cursos publicados"
  } en ${anio}<i>${esc(repVariacion(anio, delAnio, anterior))}</i></span></button>${repFranjaHTML()}`;
}
function repBandaLadoHTML() {
  const activos = repCursosActivos().length,
    enRevision = boardCards().filter((c) => c.estado === "en-revision").length,
    pendientesArte = state.tecnico.filter(tecFilaActiva).filter((f) => !f.portada || !f.mosaico).length;
  return `<div class="rep-datos">${
    repKpi(activos, "Cursos activos", "neutro", "", "rep:activos") +
    repKpi(enRevision, "Esperando aprobación", "neutro", "", "rep:etapa", { estado: "en-revision" }) +
    repKpi(pendientesArte, "Con portada o mosaico pendiente", "neutro", "", "hub:go", { go: "tecnico" })
  }</div><div class="rep-top"><button data-action="reportes:csv" title="Descargar estos números en CSV">⬇ CSV</button><button data-action="app:print" title="Imprimir o guardar como PDF">🖨 PDF</button></div>`;
}
// Un solo gráfico de publicaciones que se mira de dos formas. Antes eran dos,
// uno abajo del otro, contando lo mismo con distinta escala.
function repHeroHTML() {
  const hist = state.repGraf === "anios",
    anio = repAnioActual(),
    op = (v, txt, on) => `<button class="${on ? "on" : ""}" aria-pressed="${on}" data-action="rep:graf" data-g="${v}">${txt}</button>`;
  return `<section class="rep-sec rep-hero"><div class="rep-sec-h"><h3>${
    hist ? "Publicaciones de todos los años" : "Publicaciones por mes · " + anio
  }</h3><div class="conmuta chico">${op("meses", "Por mes", !hist)}${op("anios", "Histórico", hist)}</div></div>${
    hist ? repChartAnualHTML() : repChartHTML()
  }</section>`;
}
// Una dona con sus partes: la lista de al lado dice qué es cada tramo y lleva
// a los cursos. Los colores son una sola familia de azules; el ámbar queda para
// lo que pide trabajo.
const REP_AZULES = ["#00466e", "#006ea0", "#4b8aaf", "#7cc2e6", "#96a5be", "#33466a", "#a9c9de", "#5b7391"];
function repDonaHTML(partes, centro, sub) {
  const total = partes.reduce((a, p) => a + p.n, 0) || 1;
  let va = 0;
  return `<div class="rep-dona"><svg viewBox="0 0 120 120" aria-hidden="true">${partes
    .map((p) => {
      const largo = (p.n / total) * 100,
        hueco = partes.length > 1 ? Math.min(0.9, largo * 0.4) : 0,
        html = `<circle cx="60" cy="60" r="46" pathLength="100" style="stroke:${p.color};stroke-dasharray:${(largo - hueco).toFixed(2)} 100;stroke-dashoffset:${(-va).toFixed(2)}"/>`;
      va += largo;
      return html;
    })
    .join("")}</svg><span><b>${centro}</b>${sub}</span></div>`;
}
function repPiezasHTML() {
  const vivas = repTecVigentes(),
    total = vivas.length;
  if (!total) return '<div class="rep-empty">No hay cursos vigentes en Seguimiento técnico.</div>';
  const piden = TEC_CHKS.filter(tecColVisible);
  if (!piden.length) return '<div class="rep-empty">Están todas las piezas escondidas en el selector de columnas.</div>';
  const completos = vivas.filter((f) => piden.every((k) => f[k])).length;
  return `<div class="rep-piezas">${piden
    .map((k) => {
      const hechas = vivas.filter((f) => f[k]).length,
        faltan = total - hechas,
        nom = tecColLabel(k);
      return `<button class="rep-pieza" data-action="rep:tec" data-campo="${k}" data-val="no" title="Ver los ${faltan} que no tienen ${esc(nom.toLowerCase())}">${anilloHTML(
        faltan ? Math.min(99, (hechas / total) * 100) : 100,
        "gde",
      )}<span class="rep-pieza-h"><b>${esc(nom)}</b><i>${hechas} de ${total}</i></span><span class="rep-pieza-pie">${faltan ? "faltan " + faltan : "completa"}</span></button>`;
    })
    .join("")}</div><div class="rep-piezas-pie">${
    completos
      ? `<b>${completos}</b> curso${completos === 1 ? "" : "s"} con las ${piden.length} piezas terminadas`
      : `Todavía <b>ningún</b> curso tiene las ${piden.length} piezas terminadas`
  }</div>`;
}
function repDisenoHTML() {
  const vivas = repTecVigentes(),
    cuenta = new Map();
  vivas.forEach((f) => {
    const k = (f.diseno || "").trim();
    cuenta.set(k, (cuenta.get(k) || 0) + 1);
  });
  const filas = [...cuenta.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"));
  if (!filas.length) return '<div class="rep-empty">Ninguna fila vigente tiene diseño cargado.</div>';
  let azul = 0;
  const partes = filas.map(([k, n]) => ({ k, n, color: /html/i.test(k) ? "#e2a03f" : REP_AZULES[azul++ % REP_AZULES.length] })),
    html = partes.filter((p) => /html/i.test(p.k)).reduce((a, p) => a + p.n, 0);
  return `<div class="rep-dona-c">${repDonaHTML(partes, html, "a rediseñar")}<div class="rep-rank">${partes
    .map(
      (p) =>
        `<button class="rep-rank-f punto" data-action="rep:tec" data-campo="diseno" data-val="${esc(p.k)}" title="Ver los ${p.n} de ${esc(p.k || "sin diseño cargado")}"><i style="background:${p.color}"></i><span class="rep-rank-l">${esc(p.k || "Sin cargar")}</span><b>${p.n}</b></button>`,
    )
    .join("")}</div></div>`;
}
function repSectoresHTML() {
  const datos = mapaPorSector(repCursosActivos());
  if (!datos.length) return '<div class="rep-empty">Sin cursos activos todavía.</div>';
  const max = datos[0].n;
  return `<div class="rep-sectores">${datos
    .map(
      (d) =>
        `<button class="rep-sector" data-cat="${esc(d.sec)}" data-action="rep:sector" data-sector="${esc(d.sec)}" title="Ver en el Mapa los cursos de ${esc(d.nombre)}"><span class="rep-sector-ic">${iconoSectorHTML(d.sec)}</span><span class="rep-sector-n">${esc(d.nombre)}</span><span class="rep-sector-b"><i style="width:${((d.n / max) * 100).toFixed(1)}%"></i></span><b>${d.n}</b></button>`,
    )
    .join("")}</div>`;
}
// Barras genéricas: se reusa para el gráfico del año actual (por mes) y para
// el histórico completo (por año + "Sin fecha"), en vez de duplicar el
// mismo armado de HTML dos veces.
// "compacto" achica el gráfico: el del año vive adentro del bloque grande y
// no necesita los 160 px del histórico.
//
// La línea punteada del promedio: con un mes que se lleva 78 de 79, todas las
// demás barras quedan pegadas al piso y el gráfico no dice nada más que "hubo
// un pico". La referencia te deja leer cada mes contra lo normal del año, que
// es la pregunta real.
function repBarsHTML(bars, vacioMsg, compacto) {
  const max = Math.max(1, ...bars.map((b) => b.n)),
    total = bars.reduce((a, b) => a + b.n, 0),
    prom = total / (bars.length || 1),
    // Solo cuando hay de dónde promediar y la línea no se confunde con el
    // piso ni con el techo del gráfico.
    // Con el promedio pegado al piso o al techo la línea no dice nada: es el
    // eje o es la barra más alta. Solo aparece cuando cae en el medio.
    verProm = total > 0 && bars.length > 2 && prom / max > 0.14 && prom / max < 0.9;
  return (
    '<div class="rep-chart' +
    (compacto ? " compacto" : "") +
    '">' +
    // La referencia va en su propia capa, del alto exacto de las barras: el
    // gráfico también reserva lugar arriba para el número y abajo para el mes,
    // así que medirla contra el alto total la dejaría fuera de lugar.
    (verProm
      ? '<div class="rep-prom-capa"><span class="rep-prom" style="bottom:' +
        Math.round((prom / max) * 1000) / 10 +
        '%" data-prom="prom. ' +
        Math.round(prom * 10) / 10 +
        '"></span></div>'
      : "") +
    bars
      .map((b) => {
        // Solo se puede clickear una barra con algo adentro: una en 0 no
        // tiene a dónde entrar, mostrarla clickeable sería una promesa
        // vacía.
        const clickeable = b.accion && b.n > 0,
          attrs = clickeable
            ? ' data-action="' +
              b.accion +
              '"' +
              Object.keys(b.dataset || {})
                .map((k) => ' data-' + k + '="' + esc(String(b.dataset[k])) + '"')
                .join("") +
              ' style="cursor:pointer"'
            : "";
        return (
          '<div class="rep-bar-col" title="' +
          esc(b.titulo) +
          ": " +
          b.n +
          " curso" +
          (b.n === 1 ? "" : "s") +
          '"' +
          attrs +
          '><div class="rep-bar-n">' +
          (b.n || "") +
          '</div><div class="rep-bar-track">' +
          (b.n
            ? '<div class="rep-bar' +
              (b.otro ? " rep-bar-otro" : "") +
              '" style="height:' +
              Math.round((b.n / max) * 100) +
              '%"></div>'
            : "") +
          '</div><div class="rep-bar-lbl">' +
          esc(b.lbl) +
          "</div></div>"
        );
      })
      .join("") +
    "</div>" +
    (total ? "" : '<div class="rep-empty">' + vacioMsg + "</div>")
  );
}
// Qué año mira el gráfico por mes. Sin elección, el año en curso.
function repAnioActual() {
  return state.repAnio || new Date().getFullYear();
}
// Años con al menos una publicación registrada, del más nuevo al más viejo,
// más el año en curso aunque todavía no tenga ninguna — que alguien pueda
// pararse en el año actual no depende de que ya haya publicado algo.
function repAniosDisponibles() {
  const set = new Set(repPublicaciones().map((p) => +p.fecha.slice(0, 4)));
  set.add(new Date().getFullYear());
  return [...set].sort((a, b) => b - a);
}
// Doce meses del año elegido: enero primero, como cualquier reporte anual
// que se vaya a mostrar tal cual en una presentación de fin de año.
function repPublicacionesPorMes(anio) {
  anio = anio || repAnioActual();
  const porMes = Array(12).fill(0);
  repPublicaciones().forEach((p) => {
    if (+p.fecha.slice(0, 4) === anio) porMes[+p.fecha.slice(5, 7) - 1]++;
  });
  return porMes;
}
function repAnioChipsHTML() {
  const anios = repAniosDisponibles(),
    actual = repAnioActual();
  if (anios.length < 2) return "";
  return (
    '<div class="rep-anios">' +
    anios
      .map(
        (a) =>
          '<button class="qchip' +
          (a === actual ? " on" : "") +
          '" data-action="rep:anio-sel" data-anio="' +
          a +
          '">' +
          a +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
function repChartHTML() {
  const anio = repAnioActual(),
    bars = repPublicacionesPorMes(anio).map((n, i) => ({
      n,
      lbl: MESES[i].slice(0, 3),
      titulo: MESES[i] + " de " + anio,
      accion: "rep:mes",
      dataset: { mes: i, anio },
    }));
  return (
    repAnioChipsHTML() +
    repBarsHTML(bars, "No hay publicaciones con fecha registrada en " + anio + ".", true) +
    repAvisoSinFechaHTML()
  );
}
// Los que no entran en ningún mes, dichos al pie: si no, el número del año
// parece bajo y nadie sabe por qué.
function repAvisoSinFechaHTML() {
  const n = repCursosActivos().filter((c) => !fechaPublicacionCard(c)).length;
  if (!n) return "";
  return `<p class="rep-sf"><span><b>${n}</b> ${
    n === 1 ? "curso no tiene" : "cursos no tienen"
  } fecha de publicación cargada, así que no ${n === 1 ? "cuenta" : "cuentan"} en ningún mes. Se carga en Técnico.</span><button class="btn btn-sm" data-action="rep:anio" data-anio="sf">Ver cuáles</button></p>`;
}
// El histórico completo: TODOS los cursos activos cuentan acá, tengan o no
// fecha conocida — los que no la tienen van a su propia barra "S/F" en vez
// de quedar afuera del gráfico, que es justo lo que se pidió: que nadie
// desaparezca de Reportería solo porque le falta un dato.
function repPublicacionesPorAnio() {
  const conteo = {};
  let sinFecha = 0;
  repCursosActivos().forEach((c) => {
    const fecha = fechaPublicacionCard(c);
    if (fecha) conteo[fecha.slice(0, 4)] = (conteo[fecha.slice(0, 4)] || 0) + 1;
    else sinFecha++;
  });
  const anios = Object.keys(conteo)
    .map(Number)
    .sort((a, b) => a - b);
  const bars = anios.map((a) => ({
    n: conteo[a],
    lbl: String(a),
    titulo: String(a),
    accion: "rep:anio",
    dataset: { anio: a },
  }));
  if (sinFecha)
    bars.push({
      n: sinFecha,
      lbl: "S/F",
      titulo: "Sin fecha registrada",
      otro: true,
      accion: "rep:anio",
      dataset: { anio: "sf" },
    });
  return bars;
}
function repChartAnualHTML() {
  return repBarsHTML(repPublicacionesPorAnio(), "Sin cursos activos todavía.");
}
// Modal de detalle: cada KPI, barra o fila de Reportería abre acá la lista
// real de cursos detrás del número, para que la sección sirva para explorar
// y no solo para mostrar totales.
function repListaModalHTML(titulo, lista) {
  return (
    "<h2>" +
    esc(titulo) +
    " · " +
    lista.length +
    "</h2>" +
    (lista.length
      ? '<div class="rep-modal-list">' +
        lista
          .map(
            (c) =>
              '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
              c.id +
              '" style="cursor:pointer">' +
              esc(c.titulo) +
              '</span><span style="font-size:12px;color:var(--ink-soft);white-space:nowrap">' +
              esc((c.sectores || []).map((s) => sectorName(s) || s).join(", ")) +
              "</span></div>",
          )
          .join("") +
        "</div>"
      : '<div class="rep-empty">Sin cursos en este grupo.</div>') +
    '<div class="modal-foot"><button class="btn" data-action="modal:close">Cerrar</button></div>'
  );
}
function repAbrirActivos() {
  openModal(repListaModalHTML("Cursos activos", repCursosActivos()));
}
function repAbrirMes(mes) {
  const anio = repAnioActual(),
    lista = repPublicaciones()
      .filter((p) => +p.fecha.slice(0, 4) === anio && +p.fecha.slice(5, 7) - 1 === mes)
      .map((p) => p.card);
  openModal(repListaModalHTML("Publicados en " + MESES[mes] + " " + anio, lista));
}
function repAbrirAnio(anioTxt) {
  let lista, titulo;
  if (anioTxt === "sf") {
    ((lista = repCursosActivos().filter((c) => !fechaPublicacionCard(c))), (titulo = "Sin fecha registrada"));
  } else {
    const anio = +anioTxt;
    ((lista = repPublicaciones()
      .filter((p) => +p.fecha.slice(0, 4) === anio)
      .map((p) => p.card)),
      (titulo = "Publicados en " + anio));
  }
  openModal(repListaModalHTML(titulo, lista));
}
// Las filas de sector no abren un modal: van directo al Mapa filtrado por
// ese sector, igual que ya hace mapa:bubble — a diferencia de las barras de
// los gráficos, acá el destino natural ya existe como vista propia.
function repAbrirSector(sector) {
  ((state.filters.sector = sector || "__sin_sector__"), (state.mapaSec = "cursos"), (state.view = "mapa"), closePanel(), pushNav(), render());
}
// "Carga del equipo" mide lo que cada uno tiene ENCIMA ahora, no todo lo que
// alguna vez le tocó — un finalizado ya no es carga de nadie. boardCards()
// sigue trayéndolo (la columna "Finalizados" del Planner lo necesita), así
// que el filtro va acá, en el único lugar que mide carga activa.
function cargaActivaCards() {
  return boardCards().filter((tarjeta) => tarjeta.estado !== "finalizado");
}
function repRevisionHTML() {
  // Todas las que están en revisión, tengan o no sello de cuándo entraron.
  // Antes se contaban solo las que lo tenían: el número daba menos que la
  // columna del Planner y no había nada en pantalla que explicara por qué.
  const todas = boardCards().filter((c) => c.estado === "en-revision"),
    conSello = todas.filter((c) => c.revisionDesde),
    sinSello = todas.length - conSello.length,
    dias = conSello.map((c) => Math.max(0, daysBetween(c.revisionDesde, todayISO()))),
    prom = dias.length ? Math.round(dias.reduce((a, b) => a + b, 0) / dias.length) : 0,
    peores = conSello
      .map((c, i) => ({ c, d: dias[i] }))
      .sort((a, b) => b.d - a.d)
      .slice(0, 5);
  // "Esperando aprobación" ya está arriba, en la columna de números: acá iba el
  // mismo número por segunda vez en la misma pantalla. Queda el promedio, que
  // es lo único que esta sección agrega.
  return (
    '<div class="rep-espera">' +
    // Un "0" en 34 px cuando lo que pasa es que no hay ninguna fecha cargada
    // es un número inventado con cuerpo de titular: sin datos, va el texto.
    (dias.length
      ? '<div class="rep-espera-p"><b>' +
        prom +
        "</b><span>día" +
        (prom === 1 ? "" : "s") +
        " esperando, en promedio<i>Sobre " +
        dias.length +
        " con fecha de entrada" +
        (sinSello ? " · " + sinSello + " sin fecha" : "") +
        "</i></span></div>"
      : "") +
    (peores.length
      ? '<div class="rep-espera-lista">' +
        peores
          .map((p) => {
            // La barra dice cuánto espera ésta respecto de la que más espera,
            // y el tono sube de neutro a rojo pasando el mes: un "45 días"
            // suelto no dice si es mucho hasta que lo comparás con el resto.
            const grave = p.d >= 30 ? "mal" : p.d >= 14 ? "medio" : "";
            return (
              '<div class="rep-espera-f" data-action="card:open" data-id="' +
              p.c.id +
              '"><span class="rep-espera-t">' +
              esc(p.c.titulo) +
              '</span><span class="rep-espera-b"><i style="width:' +
              Math.round((p.d / Math.max(1, peores[0].d)) * 100) +
              '%"></i></span><span class="rep-espera-d ' +
              grave +
              '">' +
              p.d +
              " d</span>" +
              (p.c.responsable ? avatarHTML(p.c.responsable, true) : '<span class="rep-espera-nadie">?</span>') +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      : '<div class="rep-empty">' +
        (todas.length
          ? "Ninguna tiene registrada la fecha en que entró a test, así que no se puede decir cuánto hace que espera. Las próximas que pasen la llevan sola."
          : "Nada esperando aprobación en este momento.") +
        "</div>" +
        (todas.length
          ? '<div class="rep-espera-lista">' +
            todas
              .slice(0, 6)
              .map(
                (c) =>
                  '<div class="rep-espera-f sin" data-action="card:open" data-id="' +
                  c.id +
                  '"><span class="rep-espera-t">' +
                  esc(c.titulo) +
                  "</span>" +
                  (c.responsable ? avatarHTML(c.responsable, true) : "") +
                  "</div>",
              )
              .join("") +
            "</div>"
          : "")) +
    "</div>"
  );
}
function repFuenteHTML() {
  const sinFecha = repCursosActivos().length - repPublicaciones().length,
    sueltas = state.tecnico.filter((f) => !f.cardId && tecFilaActiva(f)).length;
  return (
    '<div class="rep-nota">Todos los cursos activos cuentan en Reportería, tengan o no fecha de publicación registrada. La fecha sale de Seguimiento técnico (vinculado a mano, o por título si el curso tiene el mismo nombre en las dos partes) o, si no, del sello que graba el Planner desde el 2 de septiembre de 2026.' +
    (sinFecha
      ? " " + sinFecha + " curso" + (sinFecha === 1 ? "" : "s") + " activo" + (sinFecha === 1 ? "" : "s") + " no tiene" + (sinFecha === 1 ? "" : "n") + " fecha registrada todavía: cuenta" + (sinFecha === 1 ? "" : "n") + " en el total y en la barra \"S/F\" del histórico, pero no en el gráfico por mes de este año."
      : "") +
    "</div>" +
    // La pregunta que el área hace cada vez que compara dos pantallas es por
    // qué no dan el mismo número. La respuesta es siempre la misma —hay filas
    // de Técnico que todavía no son el mismo registro que una tarjeta— así que
    // conviene que esté escrita acá, al lado del número, y con el camino para
    // arreglarlo en vez de solo el dato.
    (sueltas
      ? '<div class="rep-nota rep-nota-ojo">Acá se cuentan los cursos del <b>Mapa</b>. Seguimiento técnico tiene ' +
        sueltas +
        " fila" +
        (sueltas === 1 ? "" : "s") +
        " vigente" +
        (sueltas === 1 ? "" : "s") +
        " que todavía no " +
        (sueltas === 1 ? "está unida" : "están unidas") +
        ' a ninguna tarjeta, y por eso los totales de una pantalla y otra no coinciden.<div style="margin-top:8px"><button class="btn btn-sm" data-action="tec:subview" data-v="revision">Unir lo que falta →</button></div></div>'
      : "")
  );
}
function repSeccion(titulo, sub, contenido) {
  return (
    '<div class="rep-sec"><div class="rep-sec-h"><h3>' +
    titulo +
    "</h3>" +
    (sub ? '<span class="rep-sec-sub">' + sub + "</span>" : "") +
    "</div>" +
    contenido +
    "</div>"
  );
}
// ===== La franja que cuenta cómo viene el año =====
// Reportes solo miraba para atrás: gráficos de lo ya publicado. Faltaba lo que
// el equipo pregunta en voz alta —"¿cuánto sacamos este mes?", "¿qué está por
// salir?"— dicho en una frase, no en un gráfico que hay que leer.
//
// Las frases rotan solas. No es decoración: son cuatro respuestas distintas y
// una sola no alcanza, pero cuatro cajas al mismo tiempo vuelven a ser un
// tablero que hay que interpretar.
const REP_FRASE_MS = 6000;
let repFraseIdx = 0,
  repFraseTimer = null;
function repMesNombre(fecha) {
  return fecha.toLocaleDateString("es-AR", { month: "long" });
}
// Las tarjetas que están por salir: en desarrollo o en revisión, con fecha de
// fin, ordenadas por cuál cae primero. Es lo único de Reportes que mira para
// adelante, y sale del Planner —no hay otra fuente que sepa qué se está
// trabajando ahora.
function repLoQueViene() {
  return boardCards()
    .filter((c) => ESTADOS_EN_CURSO.includes(c.estado) && c.fin)
    .sort((a, b) => (a.fin < b.fin ? -1 : a.fin > b.fin ? 1 : 0));
}
// Cuántas tarjetas cambiaron de columna en los últimos siete días. Sale de
// Actividad, que ya lo venía registrando sin que nadie lo mirara.
function repMovidasSemana() {
  const desde = Date.now() - 7 * 86400000;
  return boardCards().filter((c) => (c.actividad || []).some((a) => (a.ts || 0) >= desde && /pasó a /.test(a.texto || "")));
}
function repFrases() {
  const hoy = new Date(),
    anio = hoy.getFullYear(),
    mesISO = isoOf(hoy).slice(0, 7),
    puntos = repPublicaciones(),
    delMes = puntos.filter((p) => p.fecha.slice(0, 7) === mesISO).length,
    delAnio = puntos.filter((p) => p.fecha.slice(0, 4) === String(anio)).length,
    anterior = puntos.filter((p) => p.fecha.slice(0, 4) === String(anio - 1)).length,
    vienen = repLoQueViene(),
    movidas = repMovidasSemana().length,
    activos = repCursosActivos().length,
    lista = [];
  lista.push(
    delMes
      ? { n: delMes, txt: "curso" + (delMes === 1 ? "" : "s") + " publicado" + (delMes === 1 ? "" : "s") + " en " + repMesNombre(hoy), tono: "ok" }
      : { n: 0, txt: "cursos publicados en " + repMesNombre(hoy) + (new Date().getDate() <= 7 ? " — el mes recién arranca" : " con fecha cargada"), tono: "neutro" },
  );
  lista.push({
    n: delAnio,
    txt: "publicados en " + anio + (anterior ? " · en " + (anio - 1) + " fueron " + anterior : ""),
    tono: "neutro",
  });
  if (vienen.length)
    lista.push({
      n: vienen.length,
      txt: "a punto de salir" + (vienen[0].fin ? " · el primero, el " + tecFechaVer(vienen[0].fin) : ""),
      tono: "warn",
    });
  if (movidas) lista.push({ n: movidas, txt: "tarjetas se movieron esta semana", tono: "neutro" });
  lista.push({ n: activos, txt: "cursos activos en el Mapa hoy", tono: "neutro" });
  return lista;
}
function repFranjaHTML() {
  const frases = repFrases();
  if (repFraseIdx >= frases.length) repFraseIdx = 0;
  const f = frases[repFraseIdx];
  return (
    '<div class="rep-franja tono-' +
    f.tono +
    '" id="repFranja"><button class="rep-franja-nav" data-action="rep:frase" data-paso="-1" title="Anterior">‹</button>' +
    '<div class="rep-franja-txt"><b>' +
    f.n +
    "</b> " +
    esc(f.txt) +
    "</div>" +
    '<div class="rep-franja-pts">' +
    frases.map((_, i) => '<span class="rep-pt' + (i === repFraseIdx ? " on" : "") + '"></span>').join("") +
    "</div>" +
    '<button class="rep-franja-nav" data-action="rep:frase" data-paso="1" title="Siguiente">›</button></div>'
  );
}
// Solo se redibuja la franja, no la vista: si rotara con render() se perdería
// el scroll y cualquier cosa que se esté mirando abajo cada seis segundos.
function repFranjaSync() {
  const el = document.querySelector("#repFranja");
  if (el) el.outerHTML = repFranjaHTML();
}
function repFranjaArrancar() {
  clearInterval(repFraseTimer);
  if (state.view !== "reportes") return;
  repFraseTimer = setInterval(() => {
    if (state.view !== "reportes" || !document.querySelector("#repFranja")) return clearInterval(repFraseTimer);
    ((repFraseIdx = (repFraseIdx + 1) % Math.max(1, repFrases().length)), repFranjaSync());
  }, REP_FRASE_MS);
}
function repLoQueVieneHTML() {
  const lista = repLoQueViene().slice(0, 8),
    hoy = todayISO();
  if (!lista.length)
    return (
      '<div class="rep-empty">Nada en producción ni en test tiene fecha de fin, así que no se puede decir qué está por salir. Poné las fechas acá abajo y se arma sola.</div>' +
      repSinFechaHTML()
    );
  return (
    '<div class="carga-list">' +
    lista
      .map((c) => {
        const dias = daysBetween(hoy, c.fin),
          cuando = dias < 0 ? "vencida" : dias === 0 ? "hoy" : dias === 1 ? "mañana" : "en " + dias + " días";
        return (
          '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
          c.id +
          '" style="cursor:pointer;flex:1">' +
          esc(c.titulo) +
          '</span><span class="rep-etapa" style="--tono:' +
          estadoDe(c.estado).dot +
          '">' +
          esc(estadoDe(c.estado).corto) +
          '</span><span class="rep-cuando' +
          (dias < 0 ? " tarde" : dias <= 7 ? " pronto" : "") +
          '">' +
          esc(cuando) +
          "</span></div>"
        );
      })
      .join("") +
    "</div>" +
    repSinFechaHTML()
  );
}
// Las tarjetas abiertas sin fecha de fin son, literalmente, las que faltan en
// la lista de arriba: van plegadas debajo de ella, con el campo para poner la
// fecha ahí mismo. Plegadas porque la lista buena es la que manda; abiertas
// de un clic porque son diez segundos de trabajo cada una.
// Se acuerda de si estaba desplegada: poner una fecha redibuja la pantalla, y
// sin esto habría que volver a abrirla después de cada una de las veinte.
//
// Se mira el DOM que todavía está en pantalla en vez de guardar el estado en
// una variable: acá el HTML se arma antes de reemplazar el anterior, así que
// la respuesta ya está ahí. Con una variable habría que mantenerla al día
// desde el evento "toggle", que llega tarde —es asíncrono— y deja el primer
// redibujado leyendo un valor viejo.
function repSinFechaAbierto() {
  const det = document.querySelector("details.rep-sinfecha");
  return !!det && det.open;
}
function repSinFechaHTML() {
  const lista = valSinFecha();
  if (!lista.length) return "";
  return (
    '<details class="rep-sinfecha"' +
    (repSinFechaAbierto() || (!document.querySelector("details.rep-sinfecha") && !repLoQueViene().length) ? " open" : "") +
    "><summary>" +
    lista.length +
    " tarjeta" +
    (lista.length === 1 ? "" : "s") +
    " abierta" +
    (lista.length === 1 ? "" : "s") +
    " sin fecha de fin: no se sabe cuándo sale" +
    (lista.length === 1 ? "" : "n") +
    "</summary>" +
    valSinFechaHTML(lista) +
    "</details>"
  );
}

// ===== El catálogo en detalle =====
// Lo de arriba mira las tarjetas del Mapa y contesta "cuánto publicamos".
// Esto mira las filas de Seguimiento técnico y contesta la otra mitad: de qué
// está hecho el catálogo y qué le falta. Va debajo a propósito — lo que el
// área mira primero sigue siendo lo de siempre.
//
// Todo lo de acá cuenta SOLO cursos vigentes: a uno dado de baja no le falta
// nada y no hay que rediseñarlo.
function repTecVigentes() {
  return state.tecnico.filter(tecFilaActiva);
}
// Cada número de esta sección lleva a la lista de Técnico ya filtrada. Si no,
// serían gráficos lindos que terminan en "y ahora cómo veo cuáles son".
function repIrATecnico(campo, valor) {
  ((state.tecColFiltros = {}),
    (state.tecColFiltros[campo] = [valor]),
    (state.tecFiltro = ""),
    (state.tecCategoria = ""),
    (state.tecPendiente = ""),
    (state.tecAbierta = null),
    (state.tecSubView = "grilla"),
    (state.view = "tecnico"),
    closePanel(),
    pushNav(),
    render());
}
// Cuándo se publicó lo que hoy está vigente, en tres tramos. Contesta "qué
// tan viejo es el catálogo" sin tener que leer dieciséis barras de un año
// cada una — para eso ya está el gráfico histórico de arriba.
const REP_TRAMOS = [
  { hasta: 2020, label: "2020 o antes", tono: "ojo" },
  { hasta: 2023, label: "2021 a 2023", tono: "" },
  { hasta: 9999, label: "2024 en adelante", tono: "bien" },
];
function repAntiguedadHTML() {
  const vivas = repTecVigentes(),
    anio = (f) => {
      const v = (f.publicacion || "").trim();
      return v && !tecFechaMala(v) ? +v.slice(0, 4) : null;
    },
    conFecha = vivas.filter((f) => anio(f)),
    sinFecha = vivas.length - conFecha.length;
  if (!conFecha.length) return '<div class="rep-empty">Ninguna fila vigente tiene fecha de publicación cargada.</div>';
  let piso = 0;
  const tramos = REP_TRAMOS.map((t) => {
    const n = conFecha.filter((f) => anio(f) > piso && anio(f) <= t.hasta).length;
    piso = t.hasta;
    return { label: t.label, tono: t.tono, n: n };
  });
  const max = Math.max(1, ...tramos.map((t) => t.n));
  return (
    '<div class="rep-rank">' +
    tramos
      .map(
        (t) =>
          '<div class="rep-rank-f estatica"><span class="rep-rank-l">' +
          esc(t.label) +
          '</span><span class="rep-rank-r"><i class="' +
          t.tono +
          '" style="width:' +
          Math.round((t.n / max) * 100) +
          '%"></i></span><b>' +
          t.n +
          "</b></div>",
      )
      .join("") +
    "</div>" +
    (sinFecha
      ? '<div class="rep-rank-nota">' + sinFecha + " curso" + (sinFecha === 1 ? "" : "s") + " vigente" + (sinFecha === 1 ? "" : "s") + " sin fecha de publicación cargada</div>"
      : "")
  );
}
// Cuánto del catálogo dejó de estar vigente. Sirve para dos cosas: saber con
// cuánto se cuenta de verdad, y notar si algo se dio de baja por error.
function repBajasHTML() {
  const todas = state.tecnico,
    vivas = todas.filter(tecFilaActiva).length,
    bajas = todas.length - vivas;
  if (!todas.length) return '<div class="rep-empty">Seguimiento técnico está vacío.</div>';
  return (
    '<div class="rep-split"><button data-action="rep:tec" data-campo="baja" data-val="no" class="viva" style="flex:' +
    Math.max(vivas, 1) +
    '" title="Ver los vigentes"><b>' +
    vivas +
    "</b> vigente" +
    (vivas === 1 ? "" : "s") +
    "</button>" +
    (bajas
      ? '<button data-action="rep:tec" data-campo="baja" data-val="si" class="muerta" style="flex:' +
        bajas +
        '" title="Ver los dados de baja"><b>' +
        bajas +
        "</b> de baja</button>"
      : "") +
    "</div>"
  );
}
// Lo que Moodle tiene publicado, según el último Excel cargado. Los
// presenciales van solo acá: no son filas de Técnico (no tienen SCORM ni
// piezas), pero son cursos que el área da y que el número total tiene que ver.
function repMoodleHTML() {
  const m = state.moodle;
  if (!m || !m.fecha)
    return '<div class="rep-empty">Todavía no se cargó el Excel de Moodle. Se carga desde Técnico → <b>⤓ Actualizar desde Moodle</b>.</div>';
  const pres = m.presenciales || [],
    presVis = pres.filter((c) => c.visible).length,
    fila = (n, txt, sub) =>
      '<div class="rep-mdl-fila"><b>' + n + "</b><span>" + txt + (sub ? "<i>" + sub + "</i>" : "") + "</span></div>";
  return (
    '<div class="rep-mdl">' +
    fila(m.elearning || 0, "e-learning", (m.elearningVisibles || 0) + " visibles en Moodle") +
    fila(pres.length, "presenciales", presVis + " visibles en Moodle") +
    fila((m.elearning || 0) + pres.length, "en total", "") +
    "</div>" +
    '<div class="rep-nota">Según el Excel «' +
    esc(m.archivo || "") +
    "», cargado el " +
    new Date(m.fecha).toLocaleDateString("es-AR") +
    ". Los presenciales no están en Técnico: solo se cuentan acá.</div>"
  );
}
// ===== Cómo viene el tablero =====
// La misma lectura que el Planner B, en Reportes: cuántas tarjetas hay en cada
// etapa (de lo que viene a lo publicado) y cuánto tiene cada persona, en
// acción y esperando, con la regla de todo el Planner (ver enAccion). Tocar
// una etapa o una persona lleva al Planner B ya filtrado.
function repTableroHTML() {
  const abiertas = boardCards().filter((c) => c.estado !== "finalizado"),
    todas = boardCards(),
    porEstado = {};
  ESTADOS.forEach((e) => (porEstado[e.id] = todas.filter((c) => c.estado === e.id).length));
  const flujoMax = Math.max(1, ...PB_FLUJO.map((id) => porEstado[id])),
    enAccionTotal = abiertas.filter((c) => enAccion(c)).length,
    gente = TEAM.map((m) => {
      const accion = abiertas.filter((c) => enAccion(c) === m.id),
        espera = abiertas.filter((c) => participa(c, m.id) && enAccion(c) !== m.id);
      return { m, accion: accion.length, espera: espera.length, venc: accion.filter(isOverdue).length };
    }),
    genteMax = Math.max(1, ...gente.map((g) => g.accion + g.espera));
  return (
    '<section class="rep-tablero"><div class="rep-tab-h"><span class="rep-eyebrow">Cómo viene el tablero</span><h2>' +
    abiertas.length +
    (abiertas.length === 1 ? " tarjeta abierta" : " tarjetas abiertas") +
    " · " +
    enAccionTotal +
    " en acción" +
    (porEstado["stand-by"] ? " · " + porEstado["stand-by"] + " en pausa" : "") +
    '</h2></div><div class="pb-flujo rep-flujo"><div class="pb-flujo-h"><b>Por etapa</b><span>de lo que viene → a lo publicado</span></div><div class="pb-flujo-b">' +
    PB_FLUJO.map((id) => {
      const e = estadoDe(id),
        n = porEstado[id];
      return (
        '<button class="pb-flujo-s" data-action="rep:etapa" data-estado="' +
        id +
        '" style="--tono:' +
        e.dot +
        ";flex:" +
        Math.max(n, flujoMax * 0.12) +
        ' 1 0" title="Ver ' +
        esc(e.nombre) +
        ' en el Planner"><i' +
        (n ? "" : ' class="cero"') +
        "></i><b>" +
        n +
        "</b><span>" +
        esc(e.corto) +
        "</span></button>"
      );
    }).join("") +
    '</div></div><div class="rep-gente"><div class="rep-gente-h"><b>Cada uno</b><span><i class="rep-lg accion"></i>en acción <i class="rep-lg espera"></i>esperando</span></div>' +
    gente
      .map(
        (g) =>
          '<button class="rep-persona" data-action="rep:persona" data-id="' +
          g.m.id +
          '" title="Ver lo de ' +
          esc(g.m.nombre) +
          ' en el Planner">' +
          avatarHTML(g.m.id) +
          '<span class="rep-persona-n">' +
          esc(g.m.nombre) +
          '</span><span class="rep-persona-b"><i class="accion" style="width:' +
          ((g.accion / genteMax) * 100).toFixed(1) +
          '%"></i><i class="espera" style="width:' +
          ((g.espera / genteMax) * 100).toFixed(1) +
          '%"></i></span><span class="rep-persona-c"><b>' +
          g.accion +
          "</b> en acción · " +
          g.espera +
          " esperando" +
          (g.venc ? ' · <em>' + g.venc + (g.venc === 1 ? " vencida" : " vencidas") + "</em>" : "") +
          "</span></button>",
      )
      .join("") +
    "</div></section>"
  );
}
function renderReportes() {
  // Tres preguntas, en el orden en que se hacen: cuánto publicamos, cómo viene
  // lo que está en marcha y de qué está hecho el catálogo. Cada dato aparece
  // una sola vez.
  return (
    '<div class="rep-grilla g-ancha">' +
    repHeroHTML() +
    repSeccion("Lo que está por salir", "En producción o en test, con fecha", repLoQueVieneHTML()) +
    "</div>" +
    '<h3 class="pil">Lo que está en marcha</h3>' +
    '<div class="rep-grilla g-ancha">' +
    repTableroHTML() +
    repSeccion("Las que más esperan aprobación", "Cuánto hace que están en test", repRevisionHTML()) +
    "</div>" +
    // A partir de acá se cambia de fuente: lo de arriba son tarjetas del Mapa
    // y del Planner, lo de abajo son filas de Seguimiento técnico.
    '<div class="rep-corte"><h3 class="pil">El catálogo</h3><p>Los cursos vigentes, según Seguimiento técnico. Cada número abre la lista ya filtrada.</p></div>' +
    '<div class="rep-grilla">' +
    repSeccion("Piezas de producción", "Cuánto lleva cada una", repPiezasHTML()) +
    repSeccion("Con qué está hecho", "Lo que está en HTML hay que rediseñarlo", repDisenoHTML()) +
    "</div>" +
    repSeccion("Cursos por sector", "Los activos del Mapa", repSectoresHTML()) +
    '<div class="rep-grilla g-tres">' +
    repSeccion("Antigüedad", "Cuándo salió lo que sigue vigente", repAntiguedadHTML()) +
    repSeccion("Vigentes y dados de baja", "Las " + state.tecnico.length + " filas de Técnico", repBajasHTML()) +
    repSeccion("Lo que hay en Moodle", "Según el último Excel", repMoodleHTML()) +
    "</div>" +
    '<details class="rep-fuente"><summary>De dónde salen estos números</summary>' +
    repFuenteHTML() +
    "</details>"
  );
}
function exportReportesCSV() {
  // El año que se esté mirando en pantalla, no el del calendario: lo que se
  // baja tiene que ser lo que se ve, como en el CSV del Planner.
  const anio = repAnioActual(),
    porMes = repPublicacionesPorMes(anio),
    filas = [["Reportería · Cotonetes Forever"], ["Exportado", new Date().toLocaleString("es-AR")], []];
  (filas.push(["Publicaciones por mes", anio]),
    filas.push(["Mes", "Cursos publicados"]),
    porMes.forEach((n, i) => filas.push([MESES[i], n])),
    filas.push([]),
    filas.push(["Cursos por año de publicación (histórico completo)"]),
    filas.push(["Año", "Cursos"]),
    repPublicacionesPorAnio().forEach((b) => filas.push([b.lbl === "S/F" ? "Sin fecha registrada" : b.lbl, b.n])),
    filas.push([]),
    filas.push(["Cursos activos por sector"]),
    filas.push(["Sector", "Cursos"]));
  const conteo = {};
  (repCursosActivos().forEach((c) => {
    (c.sectores || []).forEach((s) => (conteo[s] = (conteo[s] || 0) + 1));
    if (!(c.sectores || []).length) conteo[""] = (conteo[""] || 0) + 1;
  }),
    Object.keys(conteo)
      .sort((a, b) => conteo[b] - conteo[a])
      .forEach((s) => filas.push([s ? sectorName(s) || s : "Sin sector", conteo[s]])),
    filas.push([]),
    filas.push(["Carga del equipo"]),
    filas.push(["Persona", "Tareas activas", "Alta prioridad", "Vencidas"]));
  const obj = {};
  (TEAM.forEach((m) => (obj[m.id] = { n: 0, alta: 0, venc: 0 })),
    cargaActivaCards().forEach((tarjeta) => {
      [enAccion(tarjeta)]
        .filter(Boolean)
        .forEach((id) => {
          if (!obj[id]) return;
          obj[id].n++;
          if (tarjeta.prioridad === "alta") obj[id].alta++;
          if (isOverdue(tarjeta)) obj[id].venc++;
        });
    }),
    TEAM.forEach((m) => filas.push([m.nombre, obj[m.id].n, obj[m.id].alta, obj[m.id].venc])),
    download(
      "reportes-coto.csv",
      "﻿" + filas.map((fila) => fila.map((arg) => '"' + String(arg).replace(/"/g, '""') + '"').join(",")).join("\n"),
      "text/csv",
    ),
    flash("📄 CSV de Reportes exportado"));
}
function desarrolloCard(tarjeta) {
  const val = primaryCat(tarjeta),
    avance = progress(tarjeta),
    estado = ESTADOS.find((e) => e.id === tarjeta.estado) || { nombre: tarjeta.estado, dot: "#999" };
  return (
    '<article class="curso" data-cat="' +
    val +
    '" data-id="' +
    tarjeta.id +
    '" data-action="card:open">\n    ' + tapaHTML(tarjeta, esc(estado.nombre), "upd") + '<div class="curso-body">\n      <h4>' +
    esc(tarjeta.titulo) +
    '</h4>\n      <div class="badges">' +
    sectoresBadges(tarjeta.sectores) +
    "</div>\n      " +
    (avance.total
      ? '<div class="prog-row"><div class="progress"><div class="progress-bar" style="width:' +
        avance.pct +
        '%"></div></div><span class="prog-num">' +
        avance.done +
        "/" +
        avance.total +
        "</span></div>"
      : '<div class="curso-bajada">Todavía sin checklist cargado.</div>') +
    '\n      <div class="curso-foot">' +
    stackHTML(tarjeta) +
    "</div>\n    </div>\n  </article>"
  );
}
function eduFileRow(recurso) {
  const val = EST_META[recurso.est] || EST_META.pendiente;
  return (
    '<div class="edu-file ' +
    (recurso.est === "eliminado" ? "elim" : "") +
    '" data-edu-row="' +
    recurso.id +
    '"><select class="edu-ic" data-edu-id="' +
    recurso.id +
    '" data-edu-field="tipo" title="Tipo de archivo"><option value="">📎</option>' +
    Object.keys(EDU_TIPO_IC)
      .map((k) => '<option value="' + k + '"' + (recurso.tipo === k ? " selected" : "") + ">" + EDU_TIPO_IC[k] + " " + k + "</option>")
      .join("") +
    '</select>\n    <input type="text" class="edu-f-sub" list="eduSubList" data-edu-id="' +
    recurso.id +
    '" data-edu-field="sub" value="' +
    esc(recurso.sub || "") +
    '" placeholder="Subcategoría">\n    <input type="text" class="edu-f-nom" data-edu-id="' +
    recurso.id +
    '" data-edu-field="nom" value="' +
    esc(recurso.nom) +
    '" placeholder="Nombre del archivo">\n    <select class="edu-est" data-edu-id="' +
    recurso.id +
    '" data-edu-field="est" style="--c:' +
    val.c +
    '">' +
    Object.keys(EST_META)
      .map((k) => '<option value="' + k + '"' + (recurso.est === k ? " selected" : "") + ">" + EST_META[k].l + "</option>")
      .join("") +
    '</select>\n    <input type="text" class="edu-f-nota" data-edu-id="' +
    recurso.id +
    '" data-edu-field="nota" value="' +
    esc(recurso.nota || "") +
    '" placeholder="Nota…">\n    <span class="chk-del" data-action="edu:del" data-id="' +
    recurso.id +
    '" title="Borrar archivo">✕</span></div>'
  );
}
// ===== Archivos de Edu Point, dentro de Seguimiento técnico =====
// Antes vivían en su propia sección del Mapa, con su navegación aparte (grilla
// de sectores → sector → archivos). Ahora cuelgan de la categoría a la que
// pertenecen, dentro de la misma grilla de Técnico: la jerarquía es
// CATEGORÍA > cursos e-learning > archivos de Edu Point, que es como el equipo
// piensa el trabajo — primero el sector, después qué hay de cada cosa.
//
// El puente entre los dos mundos es el NOMBRE de la categoría: Técnico guarda
// texto libre ("Cajas") y los archivos guardan el slug del sector ("cajas"),
// así que se cruzan por el nombre visible, normalizado.
function eduCatDe(recurso) {
  return (SECTORES[recurso.sec] && SECTORES[recurso.sec].nombre) || recurso.secNom || recurso.sec || "Sin categoría";
}
function catClave(nombre) {
  return (nombre || "").trim().toLowerCase();
}
// El sector (slug) que le corresponde a una categoría escrita a mano. Si no hay
// ninguno con ese nombre se devuelve null y el archivo se guarda con el nombre
// crudo, que es lo que ya venía pasando con las categorías del Excel.
function eduSecDeCat(nombre) {
  const k = catClave(nombre);
  return Object.keys(SECTORES).find((sec) => catClave(SECTORES[sec].nombre) === k) || null;
}
// Los archivos que pasan el buscador de arriba, agrupados por categoría. El
// mismo cuadro de búsqueda filtra cursos y archivos: son la misma pregunta.
// PRL y «Seguridad e Higiene» son el mismo sector con el nombre nuevo y el
// viejo: sin esto sus archivos aparecían en una categoría aparte, sin cursos.
function eduMismaCat(a, b) {
  if (catClave(a) === catClave(b)) return true;
  const s = eduSecDeCat(a) || sectorDeCategoria(a);
  return s === "seguridad-higiene" && s === (eduSecDeCat(b) || sectorDeCategoria(b));
}
function eduDeCategoria(cat) {
  const todos = eduPorCategoria();
  return Object.keys(todos)
    .filter((k) => eduMismaCat(cat, k))
    .reduce((a, k) => a.concat(todos[k]), []);
}
function eduPorCategoria() {
  const filtro = (state.tecFiltro || "").trim().toLowerCase(),
    obj = {};
  state.eduArchivo.forEach((r) => {
    const cat = eduCatDe(r);
    if (
      filtro &&
      !(r.nom || "").toLowerCase().includes(filtro) &&
      !(r.sub || "").toLowerCase().includes(filtro) &&
      !(r.nota || "").toLowerCase().includes(filtro) &&
      !cat.toLowerCase().includes(filtro)
    )
      return;
    (obj[catClave(cat)] = obj[catClave(cat)] || []).push(r);
  });
  return obj;
}
function eduSubsUsadas(cat) {
  const k = catClave(cat),
    set = new Set();
  state.eduArchivo.forEach((r) => catClave(eduCatDe(r)) === k && r.sub && set.add(r.sub));
  return [...set].sort((a, b) => a.localeCompare(b));
}
function eduSubDatalistHTML(cat) {
  return (
    '<datalist id="eduSubList">' +
    eduSubsUsadas(cat)
      .map((sub) => '<option value="' + esc(sub) + '">')
      .join("") +
    "</datalist>"
  );
}
function eduNuevoModalHTML(cat) {
  return (
    '<h2>+ Agregar archivo</h2><div class="sub-t">Nuevo archivo de Edu Point para <b>' +
    esc(cat) +
    '</b>.</div>\n    <div class="fld"><label>Subcategoría</label><input id="eduNuevoSub" list="eduSubList" placeholder="Podés dejarlo vacío"></div>' +
    eduSubDatalistHTML(cat) +
    '\n    <div class="fld"><label>Nombre del archivo</label><input id="eduNuevoNombre" placeholder="Ej: Reconocimiento de Pesos"></div>\n    <input type="hidden" id="eduNuevaCat" value="' +
    esc(cat) +
    '">\n    <div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="edu:add-confirmar">Crear</button></div>'
  );
}
// Resumen que va en el encabezado plegable: es el mismo dato que daban las
// tarjetas de sector del Mapa ("cuántos hay y qué falta"), pero al lado de los
// cursos de esa misma categoría.
function eduResumenTxt(lista) {
  const listos = lista.filter((r) => r.est === "listo").length;
  return (
    "<b>" + lista.length + "</b> archivo" + (lista.length === 1 ? "" : "s") +
    " · " + listos + " listo" + (listos === 1 ? "" : "s") +
    " · " + (lista.length - listos) + " por hacer"
  );
}
function eduFilesHTML(lista) {
  const porSub = {};
  lista.forEach((r) => {
    (porSub[r.sub || ""] = porSub[r.sub || ""] || []).push(r);
  });
  return Object.keys(porSub)
    .sort((a, b) => (a ? 1 : -1) - (b ? 1 : -1) || a.localeCompare(b))
    .map(
      (sub) =>
        (sub ? '<div class="edu-sub">' + esc(sub) + "</div>" : "") +
        '<div class="edu-files">' +
        porSub[sub].map(eduFileRow).join("") +
        "</div>",
    )
    .join("");
}
// El bloque que se cuelga de cada categoría en la lista de Técnico.
function tecEduBloqueHTML(cat) {
  const lista = eduDeCategoria(cat);
  return (
    '<details class="tec-edu" data-edu-cat="' +
    esc(cat) +
    '"' +
    // Con una búsqueda activa se abre solo: si no, habría que ir abriendo
    // categoría por categoría para ver dónde cayó el resultado.
    (state.tecFiltro && lista.length ? " open" : "") +
    '><summary><span class="tec-edu-t">📂 Archivos Edu Point</span><span class="tec-edu-n" data-edu-resumen="' +
    esc(cat) +
    '">' +
    (lista.length ? eduResumenTxt(lista) : "Sin archivos todavía") +
    '</span></summary>\n      <div class="tec-edu-body">' +
    eduSubDatalistHTML(cat) +
    (lista.length ? eduFilesHTML(lista) : '<div class="edu-none">Todavía no cargamos archivos de esta categoría.</div>') +
    '\n      <button class="btn btn-ghost btn-sm" data-action="edu:add" data-cat="' +
    esc(cat) +
    '" style="align-self:flex-start">+ Agregar archivo</button></div></details>'
  );
}
// Cursos, Edu Points y contenido audiovisual ya en su propia sección: acá va
// lo que alguna vez estuvo publicado y se dio de baja — sigue siendo
// consultable, solo que aparte de lo activo para no inflar ningún conteo.
function sectionBajas() {
  const lista = mapaFilter(state.cards.filter((c) => c.publicado && c.activo === false && inventoryKind(c)));
  if (!lista.length)
    return emptyState(
      "🚫",
      "Nada dado de baja",
      "Los cursos, Edu Points o contenidos que se den de baja van a aparecer acá, sin perderse.",
    );
  return '<div class="cursos-grid">' + lista.map(invCard).join("") + "</div>";
}
function recursoCard(tarjeta) {
  const val = primaryCat(tarjeta),
    obj2 = tarjeta.catalogo || {},
    obj = tarjeta.ficha || {},
    def = member(tarjeta.responsable),
    txt =
      {
        operativo: "● Operativo",
        mantenimiento: "◐ Mantenimiento",
        baja: "○ Baja",
      }[obj.estadoOp] || "● Operativo";
  return (
    '<article class="curso" data-cat="' +
    val +
    '" data-id="' +
    tarjeta.id +
    '" data-action="card:open">\n    ' + tapaHTML(tarjeta, tarjeta.activo === false ? "Dado de baja" : obj.estadoOp === "mantenimiento" ? "En mantenimiento" : "", tarjeta.activo === false ? "baja" : "upd") + '<div class="curso-body">\n      <h4>' +
    esc(tarjeta.titulo) +
    '</h4>\n      <div class="badges">' +
    sectoresBadges(tarjeta.sectores) +
    '</div>\n      <div class="curso-bajada">' +
    esc(obj2.bajada || "") +
    '</div>\n      <div class="curso-foot"><span>👤 ' +
    (def ? esc(def.nombre) : obj.owner ? esc(obj.owner) : "—") +
    "</span>" +
    (urlSegura(obj.url)
      ? '<a class="moodle" href="' +
        esc(urlSegura(obj.url)) +
        '" target="_blank" rel="noopener" onclick="event.stopPropagation()">Abrir ↗</a>'
      : "") +
    "</div>\n    </div>\n  </article>"
  );
}
// La tapa de una tarjeta del Mapa: la foto si hay, y si no el degradé de su
// sector con el ícono oficial. La chapita solo aparece cuando dice algo —
// "Activo" repetido en ochenta tarjetas no le avisa nada a nadie.
function tapaHTML(tarjeta, chapa, clase) {
  const img = cardImagen(tarjeta);
  return `<div class="curso-img">${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()">` : ""}${
    chapa ? `<span class="curso-estado ${clase || ""}">${chapa}</span>` : ""
  }</div>${
    // La portada ya trae el ícono de su categoría dibujado: el sello va solo
    // cuando no hay portada, si no se veía dos veces.
    img ? "" : `<span class="curso-ic">${iconoSectorHTML(primaryCat(tarjeta))}</span>`
  }`;
}
function cursoCard(tarjeta) {
  const obj = tarjeta.catalogo || {},
    baja = tarjeta.activo === false;
  return `<article class="curso" data-cat="${primaryCat(tarjeta)}" data-id="${tarjeta.id}" data-action="card:open">${tapaHTML(
    tarjeta,
    baja ? "Dado de baja" : tarjeta.enActualizacion ? "En actualización" : "",
    baja ? "baja" : "upd",
  )}<div class="curso-body"><h4>${esc(tarjeta.titulo)}</h4><div class="badges">${sectoresBadges(tarjeta.sectores)}</div><div class="curso-tx"><div class="curso-bajada">${esc(
    obj.bajada || obj.descripcion || "",
  )}</div>${obj.personas ? `<div class="curso-quien">Para ${esc(String(obj.personas).replace(/^para\s+/i, ""))}</div>` : ""}</div><div class="curso-foot">${
    obj.anio ? `<span>${esc(obj.anio)}</span>` : ""
  }${obj.duracion ? `<span>${esc(obj.duracion)}</span>` : ""}${
    urlSegura(tarjeta.linkMoodle) ? `<a class="moodle" href="${esc(urlSegura(tarjeta.linkMoodle))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Abrir en Moodle ↗</a>` : ""
  }</div></div></article>`;
}
function sectionEduPoints() {
  const colocados = mapaFilter(
      state.cards.filter((tarjeta) => tarjeta.tipo === "edu-point" && inInventory(tarjeta)),
    ),
    enPlanner = mapaFilter(eduPointsEnPlanner());
  if (!colocados.length && !enPlanner.length)
    return emptyState(
      "📍",
      "Todavía no hay Edu Points",
      "Creá un Edu Point en el Planner y va a aparecer acá mientras se arma; cuando lo marques como colocado pasa al inventario.",
    );
  // Los que están en el tablero van en su propio bloque y no mezclados con los
  // colocados: son dos cosas distintas y confundirlas es lo que hacía que el
  // número de arriba no significara nada.
  const bloque = (titulo, sub, filas, tarjeta) =>
    filas.length
      ? '<div class="mapa-bloque"><div class="mapa-bloque-t">' +
        titulo +
        ' <span class="mapa-bloque-n">' +
        filas.length +
        '</span></div><div class="mapa-bloque-d">' +
        sub +
        '</div><div class="cursos-grid">' +
        filas.map(tarjeta).join("") +
        "</div></div>"
      : "";
  return (
    bloque("📍 Colocados", "Con el QR puesto en sala, visibles en el inventario.", colocados, eduCard) +
    // El texto decía "todavía en producción", pero acá caen también las tareas
    // ya finalizadas en el Planner que nunca se marcaron como colocadas — y
    // leer "en producción" arriba de una tarjeta que dice "Finalizado"
    // confundía. Ahora dice lo que realmente separa a los dos bloques.
    bloque(
      "🚧 Sin colocar todavía",
      "Tareas del Planner de tipo Edu Point que aún no marcaste como colocadas — incluso si la tarea ya está finalizada. Abrilas y tocá “Marcar como colocado” para que pasen arriba.",
      enPlanner,
      desarrolloCard,
    )
  );
}
function eduCard(tarjeta) {
  const val = primaryCat(tarjeta),
    obj = tarjeta.catalogo || {},
    def = member(tarjeta.responsable);
  return (
    '<article class="curso" data-cat="' +
    val +
    '" data-id="' +
    tarjeta.id +
    '" data-action="card:open">\n    ' + tapaHTML(tarjeta, tarjeta.activo === false ? "Dado de baja" : tarjeta.enActualizacion ? "En actualización" : "", tarjeta.activo === false ? "baja" : "upd") + '<div class="curso-body">\n      <h4>' +
    esc(tarjeta.titulo) +
    '</h4>\n      <div class="badges">' +
    sectoresBadges(tarjeta.sectores) +
    '</div>\n      <div class="curso-bajada">' +
    esc(obj.bajada || "Pieza Edu Point con QR colocada en sala.") +
    '</div>\n      <div class="curso-foot"><span>👤 ' +
    (def ? esc(def.nombre) : "—") +
    "</span>" +
    (urlSegura(tarjeta.linkMoodle)
      ? '<a class="moodle" href="' +
        esc(urlSegura(tarjeta.linkMoodle)) +
        '" target="_blank" rel="noopener" onclick="event.stopPropagation()">Enlace ↗</a>'
      : "") +
    "</div>\n    </div>\n  </article>"
  );
}
// ===== Familia de íconos =====
// Todos los íconos de la app salen de acá, con las mismas reglas de dibujo.
// Antes cada uno se había hecho por separado y se notaba: convivían cuatro
// grosores de trazo distintos (2.5, 2.3, 2.2 y uno sin declarar) y, peor, el
// MISMO svg se usaba a 16px en las pestañas y a 52px en las hub-cards, así que
// el trazo aparente iba de 1,7px a 5px. De ahí que arriba se vieran finitos y
// en Inicio, gordos y empastados.
//
// Reglas de la familia:
//  · Lienzo 24×24, área viva de 3 a 21 — nada toca el borde.
//  · Un solo trazo, con puntas y uniones redondeadas; el grosor NO se fija
//    acá sino en el CSS de cada contexto (.tab svg, .hub-ic svg, .ticon svg),
//    para que el trazo aparente sea parejo en todos los tamaños.
//  · Radio 2.6 en todos los rectángulos, en línea con las esquinas blandas
//    del resto de la interfaz.
//  · Entre 2 y 4 trazos por ícono, para que todos pesen visualmente parecido.
//  · Siluetas deliberadamente distintas entre sí (marco, líneas, rombo,
//    círculo, campana): a 16px se reconoce la forma general mucho antes que
//    el detalle interno.
// width/height van como ATRIBUTOS, no como CSS: cualquier regla de hoja de
// estilos les gana, así que los lugares que ya dimensionan su ícono siguen
// mandando, y los que no (el buscador Ctrl+K, sin ir más lejos) dejan de
// estirar el SVG hasta llenar el contenedor.
const svgIcono = (interior) =>
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
  interior +
  "</svg>";
const ICONOS = {
  // — Navegación —
  inicio: svgIcono('<path d="M3 10.9 12 3.4l9 7.5"/><path d="M5.7 9.7v10.7h12.6V9.7"/>'),
  // Tablero visto de frente: el marco con dos divisiones dice "columnas" sin
  // depender de que se distinga cada barra suelta.
  kanban: svgIcono('<rect x="3" y="4" width="18" height="16" rx="2.6"/><path d="M9 4v16M15 4v16"/>'),
  calendario: svgIcono(
    '<rect x="3" y="5.2" width="18" height="15.8" rx="2.6"/><path d="M3 10.2h18"/><path d="M8.2 3v4.4M15.8 3v4.4"/>',
  ),
  lista: svgIcono(
    '<rect x="3" y="3.5" width="18" height="17" rx="2.6"/><path d="M3 9.2h18M3 14.8h18"/><path d="M7 6.3h4M7 12h7M7 17.6h5"/>',
  ),
  // Gantt: barras horizontales escalonadas, repartidas en todo el alto de la
  // caja. Contrasta con el marco del Planner justamente por ser líneas sueltas
  // y no un rectángulo cerrado.
  timeline: svgIcono('<path d="M3.5 6h10M8.5 12h12M3.5 18h7"/>'),
  // Pila de capas en lugar del mapa plegado: el rombo da una silueta que no se
  // repite en ningún otro ícono, y "todo lo que tenemos, apilado" describe
  // bastante bien lo que es el inventario.
  mapa: svgIcono(
    '<path d="M12 2.9 3 7.8l9 4.9 9-4.9-9-4.9Z"/><path d="m3 12.2 9 4.9 9-4.9"/><path d="m3 16.1 9 4.9 9-4.9"/>',
  ),
  // Controles con perilla, no una llave inglesa: la llave es un trazo diagonal
  // fino que a 16px se lee como un palito y no dice nada. Además esta pantalla
  // es exactamente eso — los parámetros técnicos de cada curso — y dos filas
  // con perilla dan una silueta que no se repite en el resto del set.
  tecnico: svgIcono(
    '<path d="M3.6 8h5.7M14.7 8h5.7M3.6 16h8.7M17.7 16h2.7"/><circle cx="12" cy="8" r="2.7"/><circle cx="15" cy="16" r="2.7"/>',
  ),
  // — Accesos de Inicio —
  misemana: svgIcono('<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="3.4"/>'),
  // Barras sobre una base, no personitas: dos cabezas con sus hombros, a este
  // tamaño, se funden en una mancha con forma de cara. Y es lo que la pantalla
  // muestra de verdad —cuánto tiene cargado cada uno—, así que el dibujo y el
  // contenido dicen lo mismo.
  carga: svgIcono('<path d="M3.4 20.6h17.2"/><path d="M6.8 20.6V12.5M12 20.6V4.6M17.2 20.6V9"/>'),
  // — Barra superior —
  buscar: svgIcono('<circle cx="10.8" cy="10.8" r="7"/><path d="m20.4 20.4-4.6-4.6"/>'),
  alertas: svgIcono(
    '<path d="M6.2 9a5.8 5.8 0 0 1 11.6 0c0 4.8 1.8 5.9 1.8 5.9H4.4S6.2 13.8 6.2 9Z"/><path d="M10 18.6a2 2 0 0 0 4 0"/>',
  ),
  luna: svgIcono('<path d="M20.7 13.1A8.9 8.9 0 1 1 10.9 3.3a7 7 0 0 0 9.8 9.8Z"/>'),
  sol: svgIcono(
    '<circle cx="12" cy="12" r="4.4"/><path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M6.4 6.4 8 8M16 16l1.6 1.6M6.4 17.6 8 16M16 8l1.6-1.6"/>',
  ),
  ayuda: svgIcono(
    '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.9 2.4c-1 .5-1.3 1.1-1.3 2.1v.3"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor" stroke="none"/>',
  ),
  // Línea de tendencia ascendente con flecha, no barras estáticas: "carga"
  // ya usa tres barras, y una línea que sube cuenta una historia distinta
  // —evolución en el tiempo— que es justo lo que separa a Reportes del resto.
  reportes: svgIcono(
    '<path d="M3.4 20.6h17.2"/><path d="M4 15.6 9 10.4l4 3.4 6.6-7.4"/><path d="M16 5.7h3.6v3.6"/>',
  ),
};
// ===== Inicio =====
// Un punto de partida y nada más: de acá salen los caminos. Tuvo dos vueltas
// antes de quedar así. Primero era un tablero de informes —saludo enorme,
// seis accesos, cinco bloques de número y cuatro cajas de gráficos— y eso se
// leía, no se usaba. Después lo convertí en una lista de trabajo con filtros
// y acciones, y quedó peor: Inicio se volvió una pantalla más para operar,
// cuando lo que hace falta es una puerta.
//
// Ahora es lo que tiene que ser: el saludo al centro con la fecha y el estado
// del día debajo, tarjetas chicas hacia cada parte, y un pie corto con lo que
// se viene, el pulso del área y los atajos. Lo que hay adentro de cada
// tarjeta vive en su propia vista, que es donde estaba bien.
function inicioTarjetas() {
  const abiertas = boardCards().filter((c) => c.estado !== "finalizado").length,
    publicados = state.cards.filter(inInventory).length,
    vigentes = state.tecnico.filter(tecFilaActiva).length,
    anio = new Date().getFullYear(),
    delAnio = repPublicaciones().filter((p) => +p.fecha.slice(0, 4) === anio).length,
    tuyas = state.userId ? boardCards().filter((c) => c.estado !== "finalizado" && mine(c)).length : 0;
  return [
    { go: "kanban", hub: "planner", ic: ICONOS.kanban, t: "Planner", n: abiertas, d: abiertas === 1 ? "tarjeta abierta" : "tarjetas abiertas" },
    { go: "mapa", hub: "mapa", ic: ICONOS.mapa, t: "Mapa del área", n: publicados, d: publicados === 1 ? "contenido publicado" : "contenidos publicados" },
    { go: "tecnico", hub: "tecnico", ic: ICONOS.tecnico, t: "Técnico", n: vigentes, d: vigentes === 1 ? "curso vigente" : "cursos vigentes" },
    { go: "reportes", hub: "reportes", ic: ICONOS.reportes, t: "Reportes", n: delAnio, d: (delAnio === 1 ? "publicado en " : "publicados en ") + anio },
    { action: "misemana:open", hub: "misemana", ic: ICONOS.misemana, t: "Mi semana", n: state.userId ? tuyas : "", d: state.userId ? "en acción con vos" : "Tu foco de los próximos días" },
    { action: "carga:open", hub: "carga", ic: ICONOS.carga, t: "Carga del equipo", n: TEAM.length, d: "personas, quién tiene qué" },
  ];
}
function inicioCardHTML(arg, i) {
  return `<button class="hub-card" data-hub="${arg.hub}" data-action="${arg.action || "hub:go"}" data-go="${arg.go || ""}" style="--i:${i}"><span class="hub-ic">${arg.ic}</span><span class="hub-tx"><span class="hub-t">${esc(arg.t)}</span><span class="hub-d">${
    arg.n === "" ? "" : "<b>" + arg.n + "</b> "
  }${esc(arg.d)}</span></span><span class="hub-arrow" aria-hidden="true">→</span></button>`;
}
// Saludar según la hora en vez de un "Hola" fijo. Es un detalle chico y es
// justamente por eso que se nota: la app sabe qué momento del día es.
function inicioSaludo() {
  const hora = new Date().getHours();
  if (hora < 6) return "Buenas noches";
  if (hora < 13) return "Buen día";
  if (hora < 20) return "Buenas tardes";
  return "Buenas noches";
}
// Chispas alrededor del nombre. Son adorno y nada más —por eso van con
// aria-hidden, para que un lector de pantalla no las lea— pero son el adorno
// que hace que entrar a la app se sienta un saludo y no un formulario.
// Las posiciones están en porcentaje de la caja del nombre: dos a cada
// costado, dos arriba y una abajo, con tamaños y demoras distintas para que
// titilen desacompasadas y no parezcan una guirnalda.
const INI_CHISPAS = [
  { x: -7, y: 22, s: 13, d: 0 },
  { x: -3, y: 74, s: 8, d: 1.1 },
  { x: 103, y: 18, s: 11, d: 0.5 },
  { x: 99, y: 76, s: 15, d: 1.7 },
  { x: 22, y: -16, s: 9, d: 2.2 },
  { x: 74, y: -12, s: 12, d: 0.8 },
  { x: 52, y: 104, s: 8, d: 1.4 },
];
function inicioChispasHTML() {
  return (
    '<span class="ini-chispas" aria-hidden="true">' +
    INI_CHISPAS.map(
      (arg) =>
        '<i style="left:' +
        arg.x +
        "%;top:" +
        arg.y +
        "%;font-size:" +
        arg.s +
        "px;animation-delay:" +
        arg.d +
        's"></i>',
    ).join("") +
    "</span>"
  );
}
// El mimo: tocar el nombre tira papelitos. No hace nada más y no guarda nada,
// es puro gusto. Si la persona pidió menos movimiento en su sistema, no pasa
// nada —la misma regla que respetan las animaciones de las tarjetas.
const MIMO_COLORES = ["#006ea0", "#2e9e8f", "#e2a03f", "#d8553f", "#7c4cae", "#1478b0"];
function inicioMimo(el) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const caja = el.getBoundingClientRect(),
    capa = document.createElement("div");
  ((capa.className = "mimo-capa"),
    (capa.style.left = caja.left + caja.width / 2 + "px"),
    (capa.style.top = caja.top + caja.height / 2 + "px"));
  for (let i = 0; i < 24; i++) {
    const papel = document.createElement("i"),
      angulo = Math.random() * Math.PI * 2,
      lejos = 55 + Math.random() * 95;
    (papel.style.setProperty("--dx", Math.round(Math.cos(angulo) * lejos) + "px"),
      papel.style.setProperty("--dy", Math.round(Math.sin(angulo) * lejos - 26) + "px"),
      papel.style.setProperty("--giro", Math.round(Math.random() * 720 - 360) + "deg"),
      (papel.style.background = MIMO_COLORES[i % MIMO_COLORES.length]),
      (papel.style.animationDelay = Math.round(Math.random() * 90) + "ms"),
      capa.appendChild(papel));
  }
  (document.body.appendChild(capa), el.classList.add("salta"));
  (setTimeout(() => el.classList.remove("salta"), 620), setTimeout(() => capa.remove(), 1500));
}
// ===== El pie de Inicio =====
// Debajo de las tarjetas quedaba media pantalla en blanco. Va lo mínimo que
// sirve de verdad para arrancar el día: qué se viene, cómo está el área en
// una línea, y los tres atajos que ahorran clics. Nada de gráficos ni de
// bloques grandes: eso ya tiene su lugar en Reportes.
function inicioProximas() {
  const iso = todayISO(),
    fn = (tarjeta) => tarjeta.fin || tarjeta.inicio;
  return boardCards()
    .filter((tarjeta) => tarjeta.estado !== "finalizado" && fn(tarjeta) && fn(tarjeta) >= iso)
    .sort((arg, arg2) => fn(arg).localeCompare(fn(arg2)))
    .slice(0, 4);
}
function inicioCuando(tarjeta) {
  const faltan = daysBetween(todayISO(), tarjeta.fin || tarjeta.inicio);
  if (faltan === 0) return "hoy";
  if (faltan === 1) return "mañana";
  if (faltan < 7) return "en " + faltan + " días";
  if (faltan < 14) return "en 1 semana";
  return "en " + Math.round(faltan / 7) + " semanas";
}
function inicioProxHTML() {
  const lista = inicioProximas();
  if (!lista.length) return "";
  return (
    '<section class="ini-card ini-card-prox"><div class="ini-card-h"><h2>Lo que viene</h2>' +
    '<button class="ini-vertodo" data-action="hub:go" data-go="kanban">Ir al Planner →</button></div>' +
    '<div class="ini-prox-lista">' +
    lista
      .map((tarjeta) => {
        const faltan = daysBetween(todayISO(), tarjeta.fin || tarjeta.inicio);
        return (
          '<div class="ini-prox" data-action="card:open" data-id="' +
          tarjeta.id +
          '"><span class="ini-prox-c' +
          (faltan <= 1 ? " ya" : "") +
          '">' +
          esc(inicioCuando(tarjeta)) +
          '</span><span class="ini-prox-t">' +
          esc(tarjeta.titulo) +
          "</span>" +
          // La inicial de quien la tiene, en su color: se reconoce de un
          // vistazo, ocupa un cuarto de lo que ocupaba el nombre escrito, y
          // es el mismo avatar que usa el resto de la app.
          (tarjeta.responsable ? avatarHTML(tarjeta.responsable, true) : '<span class="ini-prox-nadie">—</span>') +
          "</div>"
        );
      })
      .join("") +
    "</div></section>"
  );
}
// El pulso: cuántas tareas hay en cada estado. Cada uno lleva al Planner ya
// filtrado por ese estado.
//
// Cuentan exactamente lo mismo que las columnas del Planner: la misma lista
// (boardCards) y el mismo campo. La primera idea era "terminadas este mes",
// pero la app no guarda cuándo se terminó algo —solo la fecha de fin
// planificada—, así que ese número habría dicho una cosa y significado otra.
// Un número que no se puede ir a contar a mano es un número que el equipo
// deja de creer, y de eso ya tuvimos.
//
// Empezó como cuatro números sueltos en una línea de texto. Se leían, pero al
// lado de las ocho tarjetas de arriba parecían el pie de página de otra app.
// Ahora es una tarjeta más, con la barra de cada estado proporcional a la más
// alta: además del número se ve la forma del tablero.
function inicioPulsoHTML() {
  const lista = boardCards(),
    // Publicado cuenta lo mismo que se ve en el Planner: los últimos 30 días.
    cuenta = ESTADOS.map(
      (estado) =>
        lista.filter((tarjeta) => tarjeta.estado === estado.id && (estado.id !== "finalizado" || publicadoReciente(tarjeta))).length,
    ),
    max = Math.max(1, ...cuenta);
  return (
    '<section class="ini-card ini-card-pulso"><div class="ini-card-h"><h2>El pulso del área</h2>' +
    // El total va al Planner sin ningún filtro puesto: es el "ver todas".
    '<button class="ini-card-sub" data-action="kpi:go" data-go="kanban" data-filt-estado="" title="Ver el tablero completo">' +
    lista.length +
    " en total</button></div><div class=\"ini-pulso\">" +
    ESTADOS.map(
      (estado, i) =>
        '<button class="ini-pulso-i" data-action="kpi:go" data-go="kanban" data-filt-estado="' +
        estado.id +
        '" style="--tono:' +
        estado.dot +
        '"><span class="ini-pulso-n">' +
        esc(estado.corto || estado.nombre) +
        '</span><span class="ini-pulso-b"><i style="width:' +
        Math.round((cuenta[i] / max) * 100) +
        '%"></i></span><span class="ini-pulso-c">' +
        cuenta[i] +
        "</span></button>",
    ).join("") +
    "</div></section>"
  );
}
function inicioPieHTML() {
  const prox = inicioProxHTML();
  return '<div class="ini-pie' + (prox ? "" : " solo") + '">' + prox + inicioPulsoHTML() + "</div>";
}
function inicioAtajosHTML() {
  return (
    '<p class="ini-atajos"><kbd>Ctrl</kbd><kbd>K</kbd> buscar en todo' +
    '<span class="ini-sep">·</span><kbd>N</kbd> tarea nueva' +
    '<span class="ini-sep">·</span><kbd>1</kbd>…<kbd>5</kbd> saltar de vista</p>'
  );
}
function renderInicio() {
  const lista = boardCards(),
    // Lo vencido de Inicio es lo TUYO en acción, igual que la campana: ver
    // las del resto del equipo acá hacía creer que eran propias.
    vencidas = lista.filter((c) => isOverdue(c) && (!state.userId || mine(c))).length,
    alertas = alertasSinLeer().length,
    crudo = new Date()
      .toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })
      .replace(",", ""),
    hoy = crudo.charAt(0).toUpperCase() + crudo.slice(1);
  const enAcc = state.userId ? lista.filter((c) => c.estado !== "finalizado" && mine(c)).length : 0,
    espera = state.userId
      ? lista.filter((c) => c.estado !== "finalizado" && participa(c, state.userId) && enAccion(c) !== state.userId).length
      : 0;
  return (
    bandaHTML({
      clase: "b-inicio",
      cuerpo:
        '<div class="ini-linea"><span class="ini-fecha">' +
        esc(hoy) +
        "</span>" +
        // El estado del día en una línea, y clickeable: si hay algo vencido, de
        // acá se salta derecho a verlo.
        (vencidas
          ? '<button class="ini-alerta mal" data-action="kpi:go" data-go="kanban" data-quick="' + (state.userId ? "mivenc" : "venc") + '">' +
            vencidas +
            " vencida" +
            (vencidas !== 1 ? "s" : "") +
            "</button>"
          : '<span class="ini-alerta ok">Nada vencido</span>') +
        (alertas
          ? '<button class="ini-alerta" data-action="notif:open">' + alertas + " alerta" + (alertas !== 1 ? "s" : "") + "</button>"
          : "") +
        '</div><div class="ini-saludo">' +
        inicioChispasHTML() +
        '<h1 class="hub-title"><button class="ini-nombre" data-action="ini:mimo" title="Tocá tu nombre">' +
        esc(inicioSaludo() + ", " + (state.user || "equipo")) +
        "</button></h1></div>",
      lado: state.userId
        ? bandaDatoHTML(enAcc, "en acción con vos", 'data-action="misemana:open"') +
          bandaDatoHTML(espera, "esperando a alguien", 'data-action="misemana:open"')
        : "",
    }) +
    '<div class="hub"><div class="hub-main">' +
    '<div class="hub-grid">' +
    inicioTarjetas().map(inicioCardHTML).join("") +
    "</div>" +
    inicioPieHTML() +
    // El aviso del respaldo va al final y chico: entre el saludo y las
    // tarjetas tapaba lo primero que se viene a buscar.
    respaldoAvisoHTML() +
    inicioAtajosHTML() +
    "</div></div>"
  );
}
// El plan gratuito de Supabase no hace copias de seguridad: si la base se
// pierde, lo único que queda es un respaldo bajado a mano. Y un respaldo que
// depende de que alguien se acuerde no existe. Así que lo recuerda la app, y
// solo a quien puede hacerlo.
const RESPALDO_DIAS = 7;
// ===== El respaldo automático de los lunes =====
// Lo corre GitHub (ver .github/workflows/respaldo.yml). La app no tiene cómo
// enterarse por la base, así que le pregunta a GitHub —el repositorio es
// público— cómo salieron las últimas corridas. Antes el aviso de Inicio solo
// contaba los respaldos bajados a mano: si el automático andaba asustaba de
// más, y si no andaba (estuvo fallando dos meses por falta de claves) nadie
// se enteraba. Se pregunta solo desde la página publicada y a lo sumo cada 6
// horas: GitHub contesta 60 preguntas por hora sin cuenta.
const RESPALDO_REPO = "cotoaprendizaje/superplannercoto",
  RESPALDO_AUTO_CACHE_MS = 6 * 3600 * 1000;
// De la lista de corridas que da GitHub, lo que importa: cuándo salió bien la
// última vez y cómo salió la más nueva.
function resumirCorridasRespaldo(corridas) {
  const hechas = (corridas || []).filter((c) => c.status === "completed"),
    ok = hechas.find((c) => c.conclusion === "success"),
    ultima = hechas[0];
  return {
    ultimoOk: ok ? Date.parse(ok.updated_at || ok.created_at) : 0,
    ultimaTs: ultima ? Date.parse(ultima.created_at) : 0,
    ultimaOk: ultima ? ultima.conclusion === "success" : null,
    fallidas: hechas.findIndex((c) => c.conclusion === "success") === -1 ? hechas.length : hechas.findIndex((c) => c.conclusion === "success"),
    consultado: Date.now(),
  };
}
async function consultarRespaldoAuto() {
  if (typeof location === "undefined" || !/github\.io$/.test(location.hostname)) return;
  try {
    const guardado = JSON.parse(localStorage.getItem("cf.respaldoAuto") || "null");
    if (guardado && Date.now() - guardado.consultado < RESPALDO_AUTO_CACHE_MS) {
      state.respaldoAuto = guardado;
      return;
    }
  } catch (e) {}
  try {
    const r = await fetch("https://api.github.com/repos/" + RESPALDO_REPO + "/actions/workflows/respaldo.yml/runs?per_page=10", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) return;
    state.respaldoAuto = resumirCorridasRespaldo((await r.json()).workflow_runs);
    try {
      localStorage.setItem("cf.respaldoAuto", JSON.stringify(state.respaldoAuto));
    } catch (e) {}
    if (state.view === "inicio") render();
  } catch (e) {}
}
// El último respaldo, sea el bajado a mano o el automático: el más nuevo.
function ultimoRespaldo() {
  const auto = (state.respaldoAuto && state.respaldoAuto.ultimoOk) || 0,
    mano = state.ultimoExport || 0;
  if (!auto && !mano) return null;
  return auto > mano ? { ts: auto, como: "automático" } : { ts: mano, como: "bajado a mano" };
}
function diasSinRespaldo() {
  const u = ultimoRespaldo();
  if (!u) return Infinity;
  return Math.floor((Date.now() - u.ts) / 86400000);
}
function sinEquipoAvisoHTML() {
  if (!state.mailSinEquipo) return "";
  return (
    '<div class="note warn hub-aviso"><span>👤 Entraste como <b>' +
    esc(state.mailSinEquipo) +
    "</b>, pero ese mail no figura en ningún integrante del equipo. Podés trabajar igual, " +
    "pero tus tareas y tu color no te van a reconocer hasta que quien administra lo cargue en " +
    "<b>Ajustes → Equipo</b>.</span></div>"
  );
}
function respaldoAvisoHTML() {
  if (!esAdmin()) return "";
  const dias = diasSinRespaldo(),
    auto = state.respaldoAuto,
    // El automático falla: se avisa aunque haya uno a mano reciente, porque
    // el de los lunes es el que no depende de acordarse.
    fallaAuto = !!auto && auto.ultimaOk === false;
  if (dias < RESPALDO_DIAS && !fallaAuto) return "";
  const u = ultimoRespaldo(),
    cuando =
      dias === Infinity
        ? "Todavía no hay ningún respaldo."
        : "El último respaldo es de hace " + dias + " día" + (dias === 1 ? "" : "s") + " (" + u.como + ", " + fmtShort(isoOf(new Date(u.ts))) + ").",
    falla = fallaAuto
      ? " El respaldo automático de los lunes está fallando" +
        (auto.fallidas > 1 ? " (" + auto.fallidas + " corridas seguidas)" : "") +
        ": hay que revisarlo en GitHub → Actions → «Respaldo semanal»."
      : "";
  if (dias < RESPALDO_DIAS)
    return (
      '<div class="note warn hub-aviso"><span>🛟 <b>El respaldo automático de los lunes está fallando' +
      (auto.fallidas > 1 ? " (" + auto.fallidas + " corridas seguidas)" : "") +
      ".</b> Hay uno " +
      u.como +
      " del " +
      fmtShort(isoOf(new Date(u.ts))) +
      ", pero conviene revisarlo en GitHub → Actions → «Respaldo semanal».</span></div>"
    );
  return (
    '<div class="note warn hub-aviso">\n    <span>🛟 <b>' +
    cuando +
    "</b>" +
    falla +
    " El plan gratuito no guarda copias: si algo le pasa a la base, esto es lo único que queda. Bajá una y dejala en el Drive del área.</span>\n" +
    '    <button class="btn btn-sm" data-action="data:export">⬇ Bajar respaldo</button>\n  </div>'
  );
}
const SLOT_SIMBOLOS = ["🍒", "🍋", "⭐", "🍀", "💎", "🔔", "7️⃣", "🍇"],
  // Suben cuando cambia la lista. Sirve para dos cosas: que nadie se quede con
  // la ronda de hoy jugada y las frases viejas, y que el equipo pueda volver a
  // tirar el mismo día en que estrenamos frases nuevas.
  FRASES_V = 6,
  // El chiste es de la oficina, nunca de una persona. Nos reímos del SCORM,
  // del PDF de 80 megas, del archivo "final_v2_ahora_si" y de este mismo
  // Planner —de nadie del equipo—: una frase que caiga mal la lee todo el
  // mundo y no se puede desleer.
  SLOT_FRASES = [
  "Ponete a laburar 😤",
  "Esa reunión podía ser un mail. Esta frase también.",
  "El mate está frío desde las 10. Asumilo 🧉",
  "Que el SCORM te sea leve 🙏",
  "Tu checklist tiene 14 ítems y 11 dicen «revisar»",
  "Ese curso no está atrasado, está madurando",
  "El video quedó bárbaro. Ahora hay que cambiar el logo.",
  "Alguien renombró la carpeta. Que Dios nos ampare.",
  "La locución quedó perfecta. Cambiaron el guion.",
  "«final_v2_corregido_ahora_si_ESTA.pptx»",
  "El PDF pesa 80 megas y nadie sabe por qué",
  "El curso funciona. No sabemos por qué, pero funciona.",
  "Llegó el feedback: 40 comentarios y uno dice «ok»",
  "Hoy es un gran día para no tocar lo que anda",
  "Ese Edu Point te está mirando desde agosto",
  "Tenés 47 pestañas abiertas. Ninguna es esta. Ah, pará.",
  "Alguien va a decir «lo vemos la semana que viene». Alguien siempre dice.",
  "Tenés razón. El sistema no.",
  "Si lo guardaste existe. Si no, fue un sueño.",
  "Nadie lee el instructivo. Vos tampoco. Está bien.",
  "Hay 83 cursos. Tres los conocés bien. Los otros 80 confían en vos.",
  "Tocá algo y decí que fue mejora continua",
  "Moodle te quiere a su manera",
  "«¿Esto ya está subido?» — alguien, siempre, en algún lado",
  "Hoy: cero reuniones. Mentira, pero disfrutalo tres segundos.",
  "El Excel del que escapaste te está buscando",
  "La productividad no se mide en pestañas abiertas",
  "Tomate el laburo con soda 🥤",
  "Andá por el café. Te lo ganaste, o no, da igual. ☕",
  "Estás a un clic de acordarte de algo que te olvidaste",
  "Tildá una tarjeta y sentite alguien 🏆",
  "El Planner te mira. No dice nada, pero mira.",
  // ===== Las que empujan =====
  // Alentar sin cartel de aeropuerto: nada de "perseguí tus sueños". Lo que
  // levanta un martes a las tres de la tarde es que alguien te diga que con
  // avanzar un poco alcanza, no que seas extraordinaria.
  "Ese curso que te da miedo empezar: empezalo mal. Después se arregla.",
  "Hoy alcanza con dejarlo mejor que ayer",
  "Nadie se acuerda del curso perfecto que nunca se publicó",
  "El borrador feo de hoy es el curso bueno de noviembre",
  "No hace falta ver todo el camino. Solo el próximo paso.",
  "Terminar es una habilidad. La estás practicando.",
  "Pedí ayuda: es más rápido que el orgullo",
  "Avanzá tres centímetros. Mañana son seis.",
  "Hoy no hace falta ser brillante. Hace falta estar.",
  "Alguien va a aprender algo gracias a esto. Esa es toda la razón.",
  "El catálogo existe porque alguien, un martes cualquiera, se sentó a hacerlo",
  "Lo hiciste difícil porque nadie te dijo que se podía fácil. Igual lo hiciste.",
  "Si sale bien fue tu laburo. Si sale mal fue el Moodle. Repetí conmigo.",
  "Lo que hoy te sale pesado, en marzo lo vas a hacer de memoria",
  // ===== Las de cine =====
  // Guiños con la peli firmada al final: sin el nombre, media oficina se
  // perdía el chiste. La gracia está en que la película se cruce con el SCORM,
  // el PDF de 80 megas y la carpeta que alguien renombró — nunca con una
  // persona del equipo.
  "Vamos a necesitar un servidor más grande 🦈 — Tiburón",
  "Houston, tenemos un curso sin portada 🚀 — Apolo 13",
  "Que la fuerza te acompañe. Y el SCORM también. ⚔️ — La guerra de las galaxias",
  "Una hora de reunión son siete años de laburo acá 🕳 — Interestelar",
  "Nadie preguntó si el PDF DEBÍA pesar 80 megas 🦖 — Jurassic Park",
  "El guion dice «insertar imagen acá». La imagen no existe. 💊 — Matrix",
  "Te hago una oferta que no vas a poder rechazar: tildá la tarjeta 🎩 — El Padrino",
  "La primera regla del SCORM es que nadie habla del SCORM 🥊 — El club de la pelea",
  "Mismo feedback, mismo jueves, misma coma 🔁 — Hechizo del tiempo",
  "Toto, esto ya no es el Excel 🌪 — El mago de Oz",
  "Al infinito y más allá. O al menos hasta la fecha de publicación 🤠 — Toy Story",
  "Nadie pone al Edu Point en un rincón 💃 — Dirty Dancing",
  "Un SCORM para gobernarlos a todos 💍 — El señor de los anillos",
  "El curso de 2018 te necesita ⏳ — Volver al futuro",
  "¿A quién vas a llamar? A Sistemas 👻 — Los cazafantasmas",
  "Tu misión, si decidís aceptarla: publicar antes del viernes 🧨 — Misión imposible",
  "Volveré. Con el guion corregido. 🤖 — Terminator",
  "Seguí subiendo, seguí subiendo 🐟 — Buscando a Nemo",
  "Cualquiera puede hacer un curso 🐀 — Ratatouille",
  "Los cursos son como las cebollas: tienen capas 🧅 — Shrek",
  "El feedback es como una caja de bombones 🍫 — Forrest Gump",
  "Acá no hablamos de deadlines. Hablamos de familia. 🏎 — Rápido y furioso",
  "Dejaron el curso solo en producción un fin de semana largo 🏠 — Mi pobre angelito",
  "¡Ardilla! — tu concentración, cada vez que entra un mail 🐿 — Up",
  "Siempre nos quedará el borrador 🎹 — Casablanca",
  "Libre soy: cerré las 47 pestañas ❄️ — Frozen",
  "Cinco áreas y un solo lugar en la home. Que la suerte esté de tu lado. 🏹 — Los juegos del hambre",
  "No importa cuántas veces te devuelvan el guion, sino cuántas lo volvés a mandar 🥊 — Rocky",
  "E.T. llamar a soporte 📞 — E.T.",
  "Lo soltaste, y el archivo se hundió igual 🚢 — Titanic",
];
// Las frases que ya salieron hoy, sin contar la propia. Dos personas con la
// misma frase el mismo día le saca la gracia: lo divertido del widget es
// juntarse a la tarde a leer las cinco distintas que tocaron.
function frasesTomadas(menos) {
  const porUsuario = state.cotofrase.porUsuario || {};
  return new Set(
    Object.keys(porUsuario)
      .filter((quien) => quien !== menos)
      .map((quien) => porUsuario[quien]),
  );
}
// Una frase de las que quedan libres. Si el equipo llegara a ser más grande
// que la lista no se rompe nada: se vuelve a permitir repetir, que es mejor
// que quedarse sin tirar.
function fraseLibre(menos) {
  const tomadas = frasesTomadas(menos),
    libres = SLOT_FRASES.filter((f) => !tomadas.has(f)),
    donde = libres.length ? libres : SLOT_FRASES;
  return donde[Math.floor(Math.random() * donde.length)];
}
// Dos personas pueden tirar en el mismo momento: cada una elige mirando lo que
// sabe, y lo que sabe puede tener hasta 12 segundos de atraso (lo que tarda el
// polling). Cuando eso pasa, las dos terminan con la misma frase.
//
// El desempate no se negocia, se calcula: de las dos empatadas cede siempre la
// que va después por nombre. Como las dos pantallas hacen la misma cuenta con
// los mismos datos, llegan a la misma conclusión sin hablarse — cede una sola,
// nunca las dos ni ninguna.
function desempatarFrase() {
  const yo = state.user,
    porUsuario = state.cotofrase.porUsuario || {},
    mia = porUsuario[yo];
  if (!yo || !mia) return false;
  const empatada = Object.keys(porUsuario).some(
    (quien) => quien !== yo && porUsuario[quien] === mia && String(quien).localeCompare(String(yo)) < 0,
  );
  if (!empatada) return false;
  const tomadas = frasesTomadas(yo);
  // Si no queda ninguna libre, mejor repetida que sin frase.
  if (!SLOT_FRASES.some((f) => !tomadas.has(f))) return false;
  ((porUsuario[yo] = fraseLibre(yo)), touch());
  return true;
}
// La máquina vive fija en la barra lateral de Inicio (no en un modal): se
// juega ahí mismo, y el historial de abajo se actualiza al toque.
function slotWidgetHTML() {
  ensureFraseDay();
  const mia = state.cotofrase.porUsuario[state.user];
  if (mia)
    return (
      '<div class="slot-widget locked">\n      <div class="slot-modal-t">🎰 CotoFrase del día</div>\n      <div class="slot-modal-d">Ya tiraste de la palanca hoy — volvé mañana por otra.</div>\n      <div class="slot-result show">' +
      esc(mia) +
      "</div>\n    </div>"
    );
  return (
    '<div class="slot-widget">\n      <div class="slot-modal-t">🎰 CotoFrase del día</div>\n      <div class="slot-modal-d">Tirá de la palanca y a ver qué te toca. Una vez por día.</div>\n      <div class="slot-reels">' +
    [1, 2, 3].map((n) => '<div class="slot-reel" id="slotReel' + n + '">' + SLOT_SIMBOLOS[0] + "</div>").join("") +
    '</div>\n      <div class="slot-result" id="slotResult"></div>\n      <button class="slot-lever" id="slotLever" data-action="slot:pull">🎲 Tirar de la palanca</button>\n    </div>'
  );
}
// Los 3 rodillos frenan en cascada (500 / 800 / 1150ms) para que se sienta
// como una tragamonedas de verdad y no un simple sorteo instantáneo.
function tirarSlot() {
  const reels = [1, 2, 3].map((n) => $("#slotReel" + n)),
    resultado = $("#slotResult"),
    boton = $("#slotLever");
  if (!reels[0] || reels[0].dataset.spinning) return;
  // Se pregunta por las frases de las demás MIENTRAS giran los rodillos: hay
  // 1,15 s de animación y así la elección se hace con lo último que hay, no
  // con lo que quedó de la última pasada del polling.
  const refresco = (useSupabase() ? mergeRemoteIntoState() : Promise.resolve()).catch(() => null);
  (reels.forEach((r) => (r.dataset.spinning = "1")),
    boton && (boton.disabled = true),
    resultado && (resultado.classList.remove("show"), (resultado.textContent = "")));
  const paradas = [500, 800, 1150];
  reels.forEach((reel, i) => {
    const timer = setInterval(() => {
      reel.textContent = SLOT_SIMBOLOS[Math.floor(Math.random() * SLOT_SIMBOLOS.length)];
    }, 60);
    setTimeout(async () => {
      (clearInterval(timer),
        (reel.textContent = SLOT_SIMBOLOS[Math.floor(Math.random() * SLOT_SIMBOLOS.length)]),
        delete reel.dataset.spinning,
        reel.classList.add("stop"),
        setTimeout(() => reel.classList.remove("stop"), 300));
      if (i === reels.length - 1) {
        await refresco;
        ensureFraseDay();
        const frase = fraseLibre(state.user),
          desc = $("#slotLever") && $("#slotLever").closest(".slot-widget").querySelector(".slot-modal-d");
        ((state.cotofrase.porUsuario[state.user] = frase), touch());
        (resultado && ((resultado.textContent = frase), resultado.classList.add("show")),
          desc && (desc.textContent = "Ya tiraste de la palanca hoy — volvé mañana por otra."),
          boton && (boton.remove()));
        (renderFraseWidget(), refrescarLanzadorCotofrase());
      }
    }, paradas[i]);
  });
}
// El "cartelito" fijo con la frase del día: solo aparece una vez que alguien
// del equipo tiró de la palanca, y muestra la propia arriba de todo más un
// mini ranking de quién sacó qué.
const FRASE_PALETA = ["#006EA0", "#00C88C", "#8232C8", "#F0A032", "#D71E50", "#1EAADC", "#6E328C", "#CD1E1E", "#2E9E8F", "#E2A03F"];
function colorForName(nombre) {
  const miembro = TEAM.find((m) => m.nombre.toLowerCase() === (nombre || "").toLowerCase());
  if (miembro) return miembro.color;
  let hash = 0;
  for (let i = 0; i < nombre.length; i++) hash = (hash * 31 + nombre.charCodeAt(i)) >>> 0;
  return FRASE_PALETA[hash % FRASE_PALETA.length];
}
// El historial del día, centrado abajo del todo en Inicio: la propia frase
// arriba y destacada, el resto del equipo debajo a modo de mini ranking.
function fraseWidgetHTML() {
  ensureFraseDay();
  const porUsuario = state.cotofrase.porUsuario,
    nombres = Object.keys(porUsuario);
  if (!nombres.length) return '<div class="frase-widget" id="fraseWidget" hidden></div>';
  const ordenados = nombres.slice().sort((a, b) => {
    if (a === state.user) return -1;
    if (b === state.user) return 1;
    return a.localeCompare(b, "es");
  });
  return (
    '<div class="frase-widget" id="fraseWidget">\n      <div class="frase-card">\n        <div class="frase-card-t">🎰 CotoFrases de hoy</div>\n        <div class="frase-list">' +
    ordenados
      .map((nombre) => {
        const mia = nombre === state.user;
        return (
          '<div class="frase-row' +
          (mia ? " mine" : "") +
          '"><span class="frase-avatar" style="background:' +
          colorForName(nombre) +
          '">' +
          esc(nombre.slice(0, 1).toUpperCase()) +
          '</span><span class="frase-row-n">' +
          (mia ? "Vos" : esc(nombre)) +
          '</span><span class="frase-row-f">' +
          esc(porUsuario[nombre]) +
          "</span></div>"
        );
      })
      .join("") +
    "</div>\n      </div>\n    </div>"
  );
}
function renderFraseWidget() {
  const el = $("#fraseWidget");
  if (el) el.outerHTML = fraseWidgetHTML();
}
// Mismo patrón que «Mis pendientes» del Planner: colapsada a un botón chico
// que despliega la máquina + el historial, en vez de una tarjeta
// siempre abierta compitiendo con el resto de Inicio.
// Cuánto puede medir el panel de la CotoFrase sin irse de la pantalla. Cuelga
// de la 🎰, que vive abajo en Inicio, así que el lugar disponible cambia con
// el scroll: se mide cada vez en vez de clavarse.
function cotofraseAlto() {
  const pop = document.querySelector("#cotofracePop");
  if (!pop || pop.classList.contains("hidden")) return;
  const lanzador = pop.closest(".cotofrase-launcher");
  if (!lanzador) return;
  const r = lanzador.getBoundingClientRect(),
    hayAbajo = window.innerHeight - r.bottom - 16,
    hayArriba = r.top - 16,
    // La 🎰 vive abajo en Inicio: muchas veces no queda lugar para desplegar
    // hacia abajo. Entonces se abre para arriba, como cualquier menú que no
    // entra, en vez de salirse de la pantalla.
    haciaArriba = hayAbajo < 300 && hayArriba > hayAbajo;
  (pop.classList.toggle("arriba", haciaArriba),
    (pop.style.maxHeight = Math.max(200, Math.round(haciaArriba ? hayArriba : hayAbajo)) + "px"));
}
(window.addEventListener("scroll", cotofraseAlto, true), window.addEventListener("resize", cotofraseAlto));
// ¿Ya tiró hoy quien está mirando? Si no, el botón lo invita.
function cotofraseSinTirar() {
  const c = state.cotofrase || {};
  return !!state.user && !(c.porUsuario || {})[state.user];
}
// La 🎰 se para a la derecha de las tarjetas de Inicio, centrada con ellas,
// cuando hay lugar al costado; en pantallas angostas queda en la esquina de
// arriba (ver el CSS de .hub-side:has(.cotofrase-launcher)).
function ubicarCotofrase() {
  const side = $("#hubSide"),
    grid = $(".hub-grid");
  if (!side || !side.querySelector(".cotofrase-launcher")) return;
  const r = grid ? grid.getBoundingClientRect() : null,
    libre = r ? window.innerWidth - r.right : 0,
    alCostado = !!r && libre >= 150 && window.innerWidth > 760;
  side.classList.toggle("al-costado", alCostado);
  if (alCostado) {
    const ancho = side.offsetWidth || 110;
    side.style.left = Math.round(r.right + Math.max(16, (Math.min(libre, 260) - ancho) / 2)) + "px";
    side.style.top = Math.round(r.top + r.height / 2 - (side.offsetHeight || 96) / 2) + "px";
  } else ((side.style.left = ""), (side.style.top = ""));
}
(window.addEventListener("scroll", ubicarCotofrase, { passive: true }), window.addEventListener("resize", ubicarCotofrase));
function cotofraseLauncherHTML() {
  return (
    '<div class="cotofrase-launcher">\n    <button class="cotofrase-fab" data-action="cotofrase:toggle" title="CotoFrase del día" aria-label="CotoFrase del día' +
    (cotofraseSinTirar() ? " (todavía no tiraste hoy)" : "") +
    '"><span class="cf-ico" aria-hidden="true">🎰</span>' +
    (cotofraseSinTirar() ? '<span class="cf-nueva" aria-hidden="true"></span>' : "") +
    '</button><span class="cf-lbl">' +
    (cotofraseSinTirar() ? "¡Tirá la CotoFrase!" : "CotoFrase del día") +
    "</span>\n  </div>"
  );
}
// La máquina se abre en una ventana al centro de la pantalla. Colgada de la
// 🎰 quedaba cortada según dónde estuviera la página; al centro entra siempre.
function abrirCotofrase() {
  openModal('<div class="cotofrase-centro">' + slotWidgetHTML() + fraseWidgetHTML() + '</div><div class="modal-foot"><button class="btn" data-action="modal:close">Cerrar</button></div>', "cotofrase-modal");
}
// Después de tirar, la 🎰 deja de invitar («¡Tirá la CotoFrase!»).
function refrescarLanzadorCotofrase() {
  const l = $("#hubSide .cotofrase-launcher");
  if (l) (($("#hubSide").innerHTML = cotofraseLauncherHTML()), ubicarCotofrase());
}
// ===== Mis pendientes =====
// El botón de arriba a la derecha de los dos Planner (donde antes estaba la
// ruleta de "¿Qué curso me toca?"). Muestra lo que cada persona tiene EN
// ACCIÓN —la misma regla de todo el Planner (ver enAccion)—: nada en Próximo
// a desarrollar, ni en En test esperando aprobación, ni en pausa, ni en
// línea. Primero lo vencido, después lo que vence antes, al final lo que no
// tiene fecha.
function misPendientes() {
  if (!state.userId) return [];
  return boardCards()
    .filter((c) => enAccion(c) === state.userId)
    .sort((a, b) => {
      const va = isOverdue(a) ? 0 : 1,
        vb = isOverdue(b) ? 0 : 1;
      if (va !== vb) return va - vb;
      return (a.fin || "9999") < (b.fin || "9999") ? -1 : (a.fin || "9999") > (b.fin || "9999") ? 1 : 0;
    });
}
function pendientesItemHTML(c) {
  const e = estadoDe(c.estado),
    vencida = isOverdue(c),
    paso = pasosDe(c.proximoPaso)[0] || "";
  return (
    '<button type="button" class="pend-i' +
    (vencida ? " venc" : "") +
    '" data-action="card:open" data-id="' +
    c.id +
    '" style="--tono:' +
    e.dot +
    '"><span class="pend-t">' +
    esc(c.titulo) +
    '</span><span class="pend-m"><span class="pend-etapa">' +
    esc(e.corto) +
    "</span>" +
    (c.fin ? '<span class="pend-fin">' + (vencida ? "venció el " : "vence el ") + fmtShort(c.fin) + "</span>" : '<span class="pend-fin sin">sin fecha</span>') +
    "</span>" +
    (paso ? '<span class="pend-paso">→ ' + esc(paso) + "</span>" : "") +
    "</button>"
  );
}
function pendientesWidgetHTML() {
  const lista = misPendientes(),
    vencidas = lista.filter(isOverdue).length,
    esperando = state.userId
      ? boardCards().filter((c) => c.estado !== "finalizado" && participa(c, state.userId) && enAccion(c) !== state.userId).length
      : 0,
    cuerpo = !state.userId
      ? '<div class="pend-vacio">Entrá con tu cuenta del equipo para ver tus pendientes.</div>'
      : !lista.length
        ? '<div class="pend-vacio"><b>No tenés nada en acción 🎉</b>' +
          (esperando ? "<span>Tenés " + esperando + (esperando === 1 ? " tarjeta esperando" : " tarjetas esperando") + " para hacer.</span>" : "") +
          "</div>"
        : '<div class="pend-lista">' + lista.map(pendientesItemHTML).join("") + "</div>" +
          (esperando
            ? '<div class="pend-pie">Además, ' + esperando + (esperando === 1 ? " tarjeta esperando" : " tarjetas esperando") + " para hacer (no suman acá).</div>"
            : "");
  return (
    '<div class="pend-launcher"><button type="button" class="pend-fab' +
    (vencidas ? " con-venc" : "") +
    '" data-action="pend:toggle" aria-expanded="false" aria-controls="pendPop"><span>📌 Mis pendientes</span><b>' +
    lista.length +
    '</b></button><div class="pend-pop hidden" id="pendPop" role="dialog" aria-label="Mis pendientes"><div class="pend-h"><b>Mis pendientes</b><span>Lo que tenés en acción' +
    (vencidas ? ' · <em>' + vencidas + (vencidas === 1 ? " vencida" : " vencidas") + "</em>" : "") +
    "</span></div>" +
    cuerpo +
    "</div></div>"
  );
}
function pendAlternar(abrir) {
  const pop = $("#pendPop"),
    boton = $(".pend-fab");
  if (!pop) return;
  const abierto = abrir === undefined ? pop.classList.contains("hidden") : abrir;
  (pop.classList.toggle("hidden", !abierto), boton && boton.setAttribute("aria-expanded", String(abierto)));
}
function emptyState(txt, txt2, txt3) {
  return (
    '<div class="empty"><div class="big">' +
    txt +
    '</div><div style="font-weight:700;font-size:16px;color:var(--ink)">' +
    esc(txt2) +
    '</div><div style="margin-top:4px">' +
    esc(txt3) +
    "</div></div>"
  );
}
function openDetail(id2) {
  (closeModal(),
    // Cada tarjeta arranca mostrando solo los últimos mensajes: si no, el
    // "ver los anteriores" de una tarjeta quedaba puesto al abrir la siguiente.
    (msgTodos = false),
    (state.selectedId = id2),
    pushRecent(id2),
    renderPanel(),
    msgHiloAlFinal(),
    $("#panel").classList.add("open"),
    $("#overlay").classList.remove("hidden"));
}
function closePanel() {
  if (state.selectedId) {
    if (guardadoPendiente) flash("💾 Guardando… se termina solo, no hace falta esperar");
    else if (!state.saveError) flash("✓ Todo guardado");
  }
  ($("#panel").classList.remove("open"),
    $("#overlay").classList.add("hidden"),
    (state.selectedId = null),
    render());
}
function sectorPicker(tarjeta) {
  const lista = tarjeta.sectores || [],
    txt = lista.length
      ? lista
          .map((arg) => {
            const def = SECTORES[arg];
            return (
              '<span class="sec-chip" data-cat="' +
              arg +
              '">' +
              (def ? esc(def.nombre) : esc(arg)) +
              '<span class="sec-x" data-action="sector:toggle" data-sector="' +
              arg +
              '" title="Quitar">×</span></span>'
            );
          })
          .join("")
      : '<span style="font-size:12px;color:var(--ink-soft)">Sin sector</span>';
  return (
    '<div class="fld"><label>Sectores</label>\n    <div class="sec-selected">' +
    txt +
    '</div>\n    <div class="sec-search"><input id="sectorSearch" placeholder="Buscar y agregar sector…" autocomplete="off"><div id="sectorResults" class="sec-results"></div></div>\n  </div>'
  );
}
function renderSectorResults(value) {
  const el = $("#sectorResults");
  if (!el) return;
  const raw = (value || "").trim();
  value = raw.toLowerCase();
  const tarjeta = current(),
    conjunto = new Set((tarjeta && tarjeta.sectores) || []),
    lista = Object.keys(SECTORES)
      .filter(
        (arg) =>
          !conjunto.has(arg) &&
          (!value || SECTORES[arg].nombre.toLowerCase().includes(value) || arg.includes(value)),
      )
      .slice(0, 8),
    hayExacto = raw && Object.values(SECTORES).some((arg) => arg.nombre.toLowerCase() === value);
  el.innerHTML =
    (lista.length
      ? lista
          .map(
            (arg) =>
              '<button class="sec-opt" data-cat="' +
              arg +
              '" data-action="sector:add" data-sector="' +
              arg +
              '"><span class="sec-dot"></span>' +
              esc(SECTORES[arg].nombre) +
              "</button>",
          )
          .join("")
      : value
        ? '<div class="sec-none">Sin coincidencias</div>'
        : "") +
    (raw && !hayExacto
      ? '<button class="sec-opt sec-create" data-action="sector:create" data-sector-name="' +
        esc(raw) +
        '">➕ Crear sector "' +
        esc(raw) +
        '"</button>'
      : "");
}
// Los tres botones quedan fuera del Tab (tabindex="-1"): un campo de fecha ya
// tiene tres paradas propias —día, mes, año— y con los presets hacían falta
// diez Tab para pasar de "Tipo" a "Prioridad". Se siguen tocando igual.
function datePresetsHTML(campo) {
  return (
    '<div class="datepresets"><button type="button" class="dp-btn" tabindex="-1" data-action="date:preset" data-field="' +
    campo +
    '" data-preset="hoy">Hoy</button><button type="button" class="dp-btn" tabindex="-1" data-action="date:preset" data-field="' +
    campo +
    '" data-preset="manana">Mañana</button><button type="button" class="dp-btn" tabindex="-1" data-action="date:preset" data-field="' +
    campo +
    '" data-preset="semana">+1 semana</button></div>'
  );
}
// ===== Vínculos (Mapa + Seguimiento técnico) =====
// Antes esto se llamaba "Conexiones" y arrancaba con un bloque de Enlaces
// (etiqueta + URL a Drive/Moodle) que el equipo nunca usó. Queda solo lo que
// dice de verdad con qué se relaciona esta tarjeta dentro de la app.
function vinculosBlockHTML(tarjeta) {
  const lista = (tarjeta.vinculos || [])
      .map((id) => state.cards.find((c) => c.id === id))
      .filter(Boolean),
    disponibles = state.cards.filter(
      (c) => c.id !== tarjeta.id && inInventory(c) && !(tarjeta.vinculos || []).includes(c.id),
    );
  return (
    '<div class="conx-h">Vínculos con el Mapa · ' +
    lista.length +
    "</div>" +
    (lista
      .map(
        (c) =>
          '<div class="lnk"><span class="lnk-a" data-action="card:open" data-id="' +
          c.id +
          '" style="cursor:pointer">' +
          ((allTipos()[c.tipo] || {}).icon || "•") +
          " " +
          esc(c.titulo) +
          '</span><span class="chk-del" data-action="vinc:del" data-id="' +
          c.id +
          '" title="Quitar">✕</span></div>',
      )
      .join("") ||
      '<div style="font-size:12px;color:var(--ink-soft)">Sin vínculos. Sumá un curso o Edu Point del Mapa relacionado.</div>') +
    (disponibles.length
      ? '\n    <select data-action-select="vinc:add" aria-label="Vincular un curso o Edu Point" id="vincAdd" style="margin-top:6px"><option value="">+ Vincular curso / Edu Point…</option>' +
        disponibles
          .slice(0, 60)
          .map((c) => '<option value="' + c.id + '">' + esc(c.titulo) + "</option>")
          .join("") +
        "</select>"
      : "")
  );
}
// Vínculo en sentido inverso: si una fila de Seguimiento técnico apunta a
// esta tarjeta (tec:link), mostrarlo acá también. Solo aparece si existe —
// a diferencia de Enlaces y Vínculos, no tiene forma de cargarse desde acá.
function tecVinculoBlockHTML(tarjeta) {
  const fila = state.tecnico.find((f) => f.cardId === tarjeta.id);
  if (!fila) return "";
  return (
    '<div class="conx-h">🔧 Seguimiento técnico</div><div class="lnk"><span class="lnk-a" data-action="tec:goto" data-id="' +
    fila.id +
    '" style="cursor:pointer">' +
    esc(fila.categoria) +
    " · " +
    esc(fila.curso) +
    "</span></div>"
  );
}
function vinculosHTML(tarjeta) {
  const nVinculos = (tarjeta.vinculos || []).length,
    tieneTec = state.tecnico.some((f) => f.cardId === tarjeta.id),
    // Antes esto solo se veía yendo a Validación — un curso publicado sin
    // fila de Técnico no dejaba ningún rastro acá, en su propio panel.
    sinTec = tarjeta.tipo === "curso" && tarjeta.publicado && !tieneTec,
    total = nVinculos + (tieneTec ? 1 : 0);
  return (
    '<details class="acc sec-acc" data-acc="vinculos" ' +
    (sinTec ? "open" : "") +
    '><summary class="sub">Vínculos · ' +
    total +
    '<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary>\n        <div class="acc-body">\n    <div class="conx-block">' +
    vinculosBlockHTML(tarjeta) +
    "</div>" +
    (tieneTec ? '\n    <div class="conx-block">' + tecVinculoBlockHTML(tarjeta) + "</div>" : "") +
    (sinTec
      ? '\n    <div class="conx-block"><div class="conx-h">⚠ Sin Seguimiento técnico</div><div class="lnk" style="flex-wrap:wrap;gap:4px 10px"><span style="font-size:12px;color:var(--ink-soft);min-width:160px">Este curso está publicado pero no tiene fila en Técnico.</span><button class="btn btn-ghost btn-sm" data-action="tec:crearfila" data-id="' +
        tarjeta.id +
        '">+ Crear fila</button></div></div>'
      : "") +
    "\n  </div></details>"
  );
}
// Aproximación honesta a "quién está mirando esto": esta app sincroniza
// por polling cada pocos segundos (no hay websockets), así que un
// indicador de presencia en vivo sería poco confiable y, peor, escribir
// una marca de "viendo" en cada tarjeta interferiría con el sistema de
// huellas que resuelve conflictos de edición simultánea. En su lugar se
// muestra quién la tocó por última vez y cuándo, usando el log de
// actividad que ya existe — sin agregar campos nuevos al documento
// sincronizado.
function ultimoTocadoHTML(tarjeta) {
  const lista = tarjeta.actividad || [];
  if (!lista.length) return "";
  const ultima = lista[lista.length - 1];
  if (!ultima || ultima.autor === state.user) return "";
  return (
    ' <span class="ultimo-toco" title="Última actividad de ' +
    esc(ultima.autor) +
    '">👀 ' +
    esc(ultima.autor) +
    " · " +
    relTime(ultima.ts) +
    "</span>"
  );
}
// Qué acordeones del panel dejó abiertos la persona, y en qué tarjeta. El
// panel se redibuja entero cada vez que se toca un campo estructural (tipo,
// estado, un asignado…), así que sin esto cualquier dato que se cargaba
// cerraba de golpe todos los desplegables — justo el reclamo de "cuando le
// ponés algún dato se cierra el desplegable y es molesto". Al cambiar de
// tarjeta se descarta y vuelven a mandar los defaults de cada sección.
let accAbiertos = {},
  accTarjeta = null;
// Una barra fina que se queda pegada arriba al scrollear el panel: estado,
// fecha de fin y quién la tiene. Son los tres datos que se van de pantalla
// apenas se baja a Checklist o a Mensajes, y son justo los que hay que tener
// a mano mientras se trabaja abajo.
function panelCtxHTML(tarjeta) {
  const estado = ESTADOS.find((e) => e.id === tarjeta.estado) || { nombre: tarjeta.estado, dot: "#999" },
    quien = member(equipoDe(tarjeta)[0]),
    vencida = isOverdue(tarjeta);
  return (
    '<div class="panel-ctx"><span class="pctx" style="--dot:' +
    esc(estado.dot || "#999") +
    '">' +
    esc(estado.nombre || "—") +
    "</span>" +
    '<span class="pctx fecha' +
    (vencida ? " vencida" : "") +
    '">' +
    (tarjeta.fin ? (vencida ? "⚠ Vencida el " : "📅 ") + tecFechaVer(tarjeta.fin) : "📅 Sin fecha de fin") +
    "</span>" +
    (quien
      ? '<span class="pctx quien" title="' + (enAccion(tarjeta) ? "En acción" : "Esperando") + '">' + avatarHTML(quien.id, true) + esc(quien.nombre) + (enAccion(tarjeta) ? "" : " · esperando") + "</span>"
      : '<span class="pctx quien vacio">Sin responsable</span>') +
    "</div>"
  );
}
// Quién lleva la tarjeta: el 1 (principal, el único al que le cuenta) y el 2
// (acompaña). Se cambian a mano a medida que la tarjeta pasa de etapa: hoy
// Flor arma el contenido y es 1; cuando termina, el 1 pasa a quien diseña.
function rolesHTML(tarjeta) {
  const lista = equipoDe(tarjeta),
    accion = enAccion(tarjeta),
    porque = !accion && lista.length ? SIN_ACCION_PORQUE[tarjeta.estado] : "",
    libres = TEAM.filter((m) => !lista.includes(m.id)),
    hist = (tarjeta.historial1 || []).slice().reverse().slice(0, 5);
  return (
    '<div class="eqo"><div class="eqo-h"><span class="eqo-t">Quién la lleva</span><span class="eqo-ayuda">Arrastrá para cambiar el orden · solo suma a los pendientes de quien está en acción</span></div>' +
    (porque ? '<div class="eqo-nota">⏳ En esta etapa nadie está en acción: ' + esc(porque) + ".</div>" : "") +
    (lista.length
      ? '<ol class="eqo-l">' +
        lista
          .map(
            (id, i) =>
              '<li class="eqo-i' +
              (id === accion ? " uno" : "") +
              '" data-persona="' +
              id +
              '"><span class="eqo-grip" draggable="true" title="Arrastrá para cambiar el lugar" aria-hidden="true">⋮⋮</span>' +
              avatarHTML(id) +
              '<span class="eqo-tx"><b>' +
              esc((member(id) || {}).nombre || id) +
              "</b><small>" +
              (id === accion
                ? "En acción · le suma a sus pendientes"
                : i === 0
                  ? "Esperando · arranca cuando la tarjeta avance"
                  : "Esperando para hacer") +
              '</small></span><span class="eqo-acc">' +
              (i ? '<button class="eqo-btn" data-action="equipo:mover" data-persona="' + id + '" data-dir="-1" aria-label="Subir a ' + esc((member(id) || {}).nombre || id) + '" title="Subir">↑</button>' : "") +
              (i < lista.length - 1 ? '<button class="eqo-btn" data-action="equipo:mover" data-persona="' + id + '" data-dir="1" aria-label="Bajar a ' + esc((member(id) || {}).nombre || id) + '" title="Bajar">↓</button>' : "") +
              '<button class="eqo-btn quitar" data-action="equipo:quitar" data-persona="' +
              id +
              '" aria-label="Sacar a ' +
              esc((member(id) || {}).nombre || id) +
              '" title="Sacar">✕</button></span></li>',
          )
          .join("") +
        "</ol>"
      : '<div class="eqo-vacio">Nadie la lleva todavía.</div>') +
    (libres.length
      ? '<select class="eqo-sumar" data-field="equipo:sumar" aria-label="Sumar a alguien"><option value="">+ Sumar a alguien…</option>' +
        libres.map((m) => '<option value="' + m.id + '">' + esc((m.emoji ? m.emoji + " " : "") + m.nombre) + "</option>").join("") +
        "</select>"
      : "") +
    (hist.length
      ? '<div class="roles-hist"><span class="roles-hist-t">Quién estuvo en acción</span>' +
        hist
          .map(
            (h) =>
              '<span class="roles-hist-i">' +
              avatarHTML(h.id, true) +
              "<b>" +
              esc((member(h.id) || {}).nombre || h.id) +
              "</b>" +
              (h.desde ? " desde el " + fmtShort(h.desde) : "") +
              ' <span class="roles-hist-e">· ' +
              esc(estadoDe(h.estado).corto) +
              "</span></span>",
          )
          .join("") +
        "</div>"
      : "") +
    "</div>"
  );
}
// Próximo paso y aprobación del sector: las dos columnas de la planilla que
// el Planner no tenía. Los pasos se separan con → y se leen como secuencia.
function pasosDe(txt) {
  return String(txt || "")
    .replace(/->/g, "→")
    .split("→")
    .map((x) => x.trim())
    .filter(Boolean);
}
function proximoPasoHTML(tarjeta) {
  return (
    '<div class="fld"><label>Próximo paso</label><input data-field="proximoPaso" value="' +
    esc(tarjeta.proximoPaso || "") +
    '" placeholder="Ej: Validar guion → producir → publicar"><span class="fld-hint">Si son varios, separalos con →</span></div>'
  );
}
function aprobacionHTML(tarjeta) {
  return (
    '<div class="fld"><label>Aprobación del sector</label><input data-field="aprobacion" value="' +
    esc(tarjeta.aprobacion || "") +
    '" placeholder="Quién aprueba (ej: Gustavo)"><label class="chk-inline"><input type="checkbox" data-field="aprobado"' +
    (tarjeta.aprobado ? " checked" : "") +
    "> Ya aprobó</label></div>"
  );
}
// Lo que se completa una vez y después casi no se toca va plegado, pero el
// renglón cerrado dice qué hay adentro: no hace falta abrirlo para saberlo.
function masDatosResumen(tarjeta) {
  const tipo = allTipos()[tarjeta.tipo] || {},
    sec = (tarjeta.sectores || []).map((x) => sectorName(x) || x);
  return [
    tipo.nombre || tarjeta.tipo,
    sec.length ? sec.slice(0, 2).join(", ") + (sec.length > 2 ? " +" + (sec.length - 2) : "") : "Sin sector",
    herramientasDe(tarjeta).join(", "),
    tarjeta.prioridad === "alta" ? "Prioridad alta" : "",
    tarjeta.recurrencia && tarjeta.recurrencia !== "none" ? "Se repite" : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
// Las tarjetas que se pueden recorrer con ‹ › desde el panel: las que están a
// la vista en el Planner con los filtros puestos. Fuera del Planner (Mapa,
// Calendario, Inicio…) no hay una lista obvia y no se ofrece la flecha.
function panelVecinas() {
  return state.view === "kanban" || state.view === "plannerb" ? filteredBoard() : [];
}
function panelNavHTML(tarjeta) {
  const lista = panelVecinas(),
    i = lista.findIndex((c) => c.id === tarjeta.id);
  if (i === -1 || lista.length < 2) return "";
  return (
    '<div class="panel-nav"><button class="btn btn-icon btn-ghost" data-action="panel:prev"' +
    (i === 0 ? " disabled" : "") +
    ' title="Tarjeta anterior (Alt + ←)">‹</button><span class="panel-nav-n">' +
    (i + 1) +
    "/" +
    lista.length +
    '</span><button class="btn btn-icon btn-ghost" data-action="panel:next"' +
    (i === lista.length - 1 ? " disabled" : "") +
    ' title="Tarjeta siguiente (Alt + →)">›</button></div>'
  );
}
// Pasar a la anterior o la siguiente sin cerrar el panel: revisar veinte
// tarjetas era abrir, mirar, cerrar, buscar la de al lado y volver a abrir.
function panelMover(paso) {
  const lista = panelVecinas(),
    i = lista.findIndex((c) => c.id === state.selectedId);
  if (i === -1) return;
  const siguiente = lista[i + paso];
  if (siguiente) openDetail(siguiente.id);
}
function renderPanel() {
  const tarjeta = current();
  if (!tarjeta) {
    $("#panel").innerHTML = "";
    return;
  }
  // Redibujar la ficha de la MISMA tarjeta (tachar un ítem, sumar otro) no
  // puede mandarte arriba de todo: se guarda dónde estabas y se vuelve ahí.
  // Antes cada tilde del checklist te devolvía al principio de la tarjeta.
  const mismaTarjeta = accTarjeta === tarjeta.id,
    cuerpoAntes = $("#panel .panel-body"),
    scrollAntes = mismaTarjeta && cuerpoAntes ? cuerpoAntes.scrollTop : 0;
  if (mismaTarjeta)
    document.querySelectorAll("#panel details[data-acc]").forEach((d) => (accAbiertos[d.dataset.acc] = d.open));
  else ((accAbiertos = {}), (accTarjeta = tarjeta.id));
  const avance = progress(tarjeta),
    vencida = isOverdue(tarjeta),
    // Un tipo retirado solo aparece en la lista si la tarjeta ya lo tiene: así
    // no se ofrece más, pero tampoco se le cambia el tipo a nadie por la
    // espalda al abrir el panel.
    txt = Object.keys(allTipos())
      .filter((arg) => !allTipos()[arg].retirado || tarjeta.tipo === arg)
      .map(
        (arg) =>
          '<option value="' +
          arg +
          '" ' +
          (tarjeta.tipo === arg ? "selected" : "") +
          ">" +
          allTipos()[arg].icon +
          " " +
          esc(allTipos()[arg].nombre) +
          "</option>",
      )
      .join(""),
    txt2 = ESTADOS.map(
      (estado) =>
        '<option value="' +
        estado.id +
        '" ' +
        (tarjeta.estado === estado.id ? "selected" : "") +
        ">" +
        estado.nombre +
        "</option>",
    ).join(""),
    // La manija es lo único arrastrable de la fila: si el draggable fuera del
    // <div> entero, no se podría seleccionar texto dentro del input.
    txt4 = (tarjeta.checklist || [])
      .map(
        (item) =>
          '<div class="chk" data-chk="' +
          item.id +
          '"><span class="chk-grip" draggable="true" title="Arrastrá para reordenar (o Alt+↑/↓ desde el texto)">⠿</span><input type="checkbox" ' +
          (item.done ? "checked" : "") +
          ' aria-label="Hecho: ' +
          esc(item.text) +
          '" data-action="cl:toggle" data-cl="' +
          item.id +
          '"><input class="chk-text ' +
          (item.done ? "done" : "") +
          '" value="' +
          esc(item.text) +
          '" aria-label="Ítem del checklist" data-field="cl:' +
          item.id +
          '"><span class="chk-del" data-action="cl:del" data-cl="' +
          item.id +
          '">✕</span></div>',
      )
      .join("");
  let txt7 = "";
  const val = inventoryKind(tarjeta);
  if (val) {
    const flag = tarjeta.tipo === "curso",
      esEdu = tarjeta.tipo === "edu-point",
      txt8 =
        {
          curso: "Este curso",
          "edu-point": "Este Edu Point",
          "app-web": "Este aplicativo",
          "base-sistema": "Esta base",
          video: "Este video",
          presencial: "Esta capacitación",
          poes: "Este POES",
          guia: "Esta guía",
        }[tarjeta.tipo] || "Este elemento";
    if (tarjeta.activo === false)
      txt7 =
        '<div class="bridge bridge-baja"><div class="bridge-t">🚫 Dado de baja</div>\n        <div class="bridge-d">' +
        txt8 +
        " ya no cuenta como activo en el Mapa ni en Reportería" +
        (tarjeta.bajaEl ? " (desde " + tecFechaVer(tarjeta.bajaEl) + ")" : "") +
        '.</div>\n        <button class="btn btn-sm" data-action="curso:reactivar">Reactivar</button></div>';
    else if (!tarjeta.publicado)
      txt7 =
        '<div class="bridge"><div class="bridge-t">📝 En producción (tablero)</div>\n        <div class="bridge-d">' +
        txt8 +
        ' se está armando. Cuando esté listo, <b>publicalo</b> y aparece en el <b>Mapa</b> para todo el equipo.</div>\n        <button class="btn btn-primary btn-sm" data-action="curso:publicar">' +
        (flag ? "Publicar curso" : esEdu ? "Marcar como colocado" : "Publicar") +
        "</button></div>";
    else
      tarjeta.enActualizacion
        ? (txt7 =
            '<div class="bridge"><div class="bridge-t">🔄 ' +
            (esEdu ? "Colocado · en revisión" : "Activo · en actualización") +
            '</div>\n        <div class="bridge-d">Sigue visible en el Mapa y volvió al tablero para editarlo. Cuando termines, <b>republicalo</b>.</div>\n        <button class="btn btn-primary btn-sm" data-action="curso:republicar">Republicar</button></div>')
        : (txt7 =
            '<div class="bridge"><div class="bridge-t">✅ ' +
            (esEdu ? "Colocado en el Mapa" : "Activo en el Mapa") +
            '</div>\n        <div class="bridge-d">Publicado y visible para el equipo. ¿Necesita cambios? Generá una <b>actualización</b>: vuelve al tablero sin perder la ficha.</div>\n        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-sm" data-action="curso:actualizar">Generar actualización</button><button class="btn btn-ghost btn-sm" data-action="curso:baja" style="color:var(--bad)" title="Ya no está vigente: sacarlo del Mapa y de Reportería sin borrar la ficha">Dar de baja</button></div></div>');
  }
  const html = isCurso(tarjeta)
      ? '<details class="acc sec-acc" data-acc="catalogo"><summary class="sub">Ficha de catálogo<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary><div class="acc-body">\n    <div class="fld"><label>Imagen de portada (URL)</label><input value="' +
        // Las fotos en base64 viven aparte y son ilegibles en un input: se
        // muestra un aviso en vez de volcar 16 KB de texto en la caja.
        esc(cardImagen(tarjeta).slice(0, 5) === "data:" ? "" : cardImagen(tarjeta)) +
        '" data-field="cat:imagen" placeholder="' +
        (cardImagen(tarjeta).slice(0, 5) === "data:" ? "Foto cargada desde el catálogo — pegá una URL para reemplazarla" : "https://...") +
        '"></div>\n    <div class="fld"><label>Link Moodle</label><input value="' +
        esc(tarjeta.linkMoodle) +
        '" data-field="linkMoodle" placeholder="https://..."></div>\n    <div class="fld"><label>Bajada</label><input value="' +
        esc(tarjeta.catalogo.bajada) +
        '" data-field="cat:bajada"></div>\n    <div class="fld-row"><div class="fld"><label>Año</label><input value="' +
        esc(tarjeta.catalogo.anio) +
        '" data-field="cat:anio"></div>\n      <div class="fld"><label>Duración</label><input value="' +
        esc(tarjeta.catalogo.duracion) +
        '" data-field="cat:duracion"></div></div>\n    <div class="fld-row"><div class="fld"><label>Personas</label><input value="' +
        esc(tarjeta.catalogo.personas) +
        '" data-field="cat:personas"></div>\n      <div class="fld"><label>Slug categoría</label><input value="' +
        esc(tarjeta.catalogo.categoria) +
        '" data-field="cat:categoria"></div></div>\n    <div class="fld"><label>Descripción</label><textarea data-field="cat:descripcion">' +
        esc(tarjeta.catalogo.descripcion) +
        "</textarea></div></div></details>"
      : "",
    obj = {
      none: "Sin recurrencia",
      semanal: "Semanal",
      mensual: "Mensual",
      trimestral: "Trimestral",
    },
    html2 =
      '<div class="fld"><label>Recurrencia</label><select data-field="recurrencia">' +
      Object.keys(obj)
        .map(
          (arg) =>
            '<option value="' +
            arg +
            '" ' +
            (tarjeta.recurrencia === arg ? "selected" : "") +
            ">" +
            obj[arg] +
            "</option>",
        )
        .join("") +
      "</select>" +
      (tarjeta.recurrencia && tarjeta.recurrencia !== "none"
        ? '<button class="btn btn-sm" data-action="card:recurrar" style="margin-top:8px;align-self:flex-start">↻ Generar próxima instancia</button>'
        : "") +
      "</div>",
    html3 =
      tarjeta.tipo === "app-web" || tarjeta.tipo === "base-sistema"
        ? '<details class="acc sec-acc" data-acc="ficha"><summary class="sub">Ficha técnica<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary><div class="acc-body">\n    <div class="fld"><label>URL / acceso</label><input value="' +
          esc(tarjeta.ficha.url) +
          '" data-field="fi:url" placeholder="https://..."></div>\n    <div class="fld-row"><div class="fld"><label>Responsable técnico</label><input value="' +
          esc(tarjeta.ficha.owner) +
          '" data-field="fi:owner"></div>\n    <div class="fld"><label>Estado operativo</label><select data-field="fi:estadoOp">' +
          ["operativo", "mantenimiento", "baja"]
            .map(
              (arg) =>
                "<option " + (tarjeta.ficha.estadoOp === arg ? "selected" : "") + ">" + arg + "</option>",
            )
            .join("") +
          "</select></div></div></div></details>"
        : "",
    // Los mensajes del equipo tienen su propia sección, arriba (ver
    // mensajesHTML). Acá abajo queda lo que escribe el sistema —"creada",
    // "movida a En revisión"—, que es para consultar de vez en cuando y no
    // para leer todos los días. Mezclados, el mensaje de una compañera
    // quedaba entre veinte líneas de registro automático.
    eventos = (tarjeta.actividad || []).slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 40),
    htmlActividad =
      '<details class="acc sec-acc" data-acc="actividad"><summary class="sub">Actividad · ' +
      eventos.length +
      '<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary>\n        <div class="acc-body">' +
      (eventos
        .map(
          (entrada) =>
            '<div class="act"><span class="act-d">' +
            relTime(entrada.ts) +
            "</span> <b>" +
            esc(entrada.autor) +
            "</b> " +
            esc(entrada.texto) +
            "</div>",
        )
        .join("") ||
        '<div class="acc-vacio">Todavía no pasó nada acá.</div>') +
      "\n  </div></details>";
  $("#panel").innerHTML =
    '\n    <div class="panel-head" data-cat="' +
    primaryCat(tarjeta) +
    '">\n      <div style="flex:1">\n        <div class="tipo-pill">' +
    ((allTipos()[tarjeta.tipo] || {}).icon || "•") +
    " " +
    ((allTipos()[tarjeta.tipo] || {}).nombre || tarjeta.tipo) +
    (tarjeta.activo === false ? " · ✕ de baja" : inInventory(tarjeta) ? " · ◎ activo" : "") +
    ultimoTocadoHTML(tarjeta) +
    '</div>\n        <input class="chk-text" style="font-size:18px;font-weight:700;font-family:var(--titulo);width:100%;margin-top:4px" placeholder="Ej: Cajas – Apertura del sector" value="' +
    esc(tarjeta.titulo) +
    '" aria-label="Título de la tarjeta" data-field="titulo">\n      </div>\n      <div class="panel-headtop">' +
    panelNavHTML(tarjeta) +
    savestateHTML() +
    (state.view !== "kanban" && state.view !== "plannerb" && !inInventory(tarjeta)
      ? '<button class="btn btn-icon btn-ghost" data-action="panel:goplanner" title="Ver en Planner">↗</button>'
      : "") +
    '<button class="btn btn-icon btn-ghost" data-action="panel:close">✕</button></div>\n    </div>\n    <div class="panel-body">\n      ' +
    panelCtxHTML(tarjeta) +
    // Los mensajes van arriba de todo, apenas abajo de etapa/fecha/quién: es
    // donde el equipo se avisa las cosas y lo primero que se busca al abrir
    // una tarjeta.
    mensajesHTML(tarjeta) +
    // "Datos" junta lo que antes eran Tipo y Estado sueltos arriba MÁS todo el
    // bloque "Más detalles": son los datos de la tarjeta, se cargan de una y se
    // leen de arriba a abajo. Va antes del checklist y arranca abierto, porque
    // es lo primero que se completa al crear algo.
    '\n      <details class="acc sec-acc" data-acc="datos" open><summary class="sub">Datos<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary>\n        <div class="acc-body">\n      ' +
    rolesHTML(tarjeta) +
    '<div class="fld-row"><div class="fld"><label title="Estado del proyecto en el Planner — no confundir con el estado libre de Seguimiento técnico ni con el estado operativo de la Ficha técnica">Estado ⓘ</label><select data-field="estado">' +
    txt2 +
    '</select></div><div class="fld"><label>Fin (nuestro equipo) ' +
    (vencida ? '· <span style="color:var(--bad)">vencida</span>' : "") +
    '</label><input type="date" value="' +
    (tarjeta.fin || "") +
    '" data-field="fin">' +
    datePresetsHTML("fin") +
    "</div></div>" +
    // Sin fecha de fin desaparecía en silencio de «Lo que viene», sin ninguna
    // pista de por qué.
    (tarjeta.fin
      ? ""
      : '<div class="aviso-sinfecha">📅 Sin fecha de fin, no se sabe <b>cuándo sale</b>: esta tarjeta no aparece en «Lo que viene» ni en Reportes.</div>') +
    (tarjeta.revisionDesde
      ? '<div class="fld-hint" style="margin:-4px 0 10px">🕓 En revisión desde ' +
        fmtShort(tarjeta.revisionDesde) +
        (tarjeta.estado === "en-revision"
          ? " · lleva <b>" +
            Math.max(0, daysBetween(tarjeta.revisionDesde, isoOf(new Date()))) +
            "</b> días esperando a otros sectores"
          : " (última vez que pasó por revisión)") +
        "</div>"
      : "") +
    // Quién aprueba importa mientras se espera la aprobación; antes, no.
    (tarjeta.estado === "en-revision"
      ? '<div class="fld-row">' + aprobacionHTML(tarjeta) + proximoPasoHTML(tarjeta) + "</div>"
      : proximoPasoHTML(tarjeta)) +
    '<details class="acc mas-datos" data-acc="mas"><summary><b>Más datos</b><span class="mas-res">' +
    esc(masDatosResumen(tarjeta)) +
    '</span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary><div class="acc-body">' +
    '<div class="fld-row"><div class="fld"><label>Tipo</label><select data-field="tipo">' +
    txt +
    '</select></div><div class="fld"><label>Prioridad</label><select data-field="prioridad"><option value="normal" ' +
    (tarjeta.prioridad === "normal" ? "selected" : "") +
    '>Normal</option><option value="alta" ' +
    (tarjeta.prioridad === "alta" ? "selected" : "") +
    ">Alta</option></select></div></div>" +
    sectorPicker(tarjeta) +
    herramientasFldHTML(tarjeta) +
    '<div class="fld-row"><div class="fld"><label>Inicio</label><input type="date" value="' +
    (tarjeta.inicio || "") +
    '" data-field="inicio">' +
    datePresetsHTML("inicio") +
    "</div>" +
    html2 +
    "</div>" +
    (tarjeta.estado === "en-revision" ? "" : aprobacionHTML(tarjeta)) +
    "</div></details>" +
    '\n        </div></details>\n\n      ' +
    // El aviso de publicar (en producción / publicado / de baja) va después
    // de Datos: es lo último que se hace con una tarjeta, no lo primero.
    txt7 +
    "\n\n      " +
    // El checklist queda inmediatamente después de Datos: es el corazón del
    // trabajo del día a día. Arranca abierto salvo que esté vacío.
    '<details class="acc sec-acc" data-acc="checklist" ' +
    (avance.total ? "open" : "") +
    '><summary class="sub">Checklist · ' +
    avance.done +
    "/" +
    avance.total +
    '<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary>\n        <div class="acc-body">\n          <div class="prog-row"><div class="progress"><div class="progress-bar" style="width:' +
    avance.pct +
    '%"></div></div><span class="prog-num">' +
    avance.pct +
    "%</span></div>\n          " +
    txt4 +
    '\n          <button class="btn btn-ghost btn-sm" data-action="cl:add" style="align-self:flex-start">+ Ítem</button>\n        </div></details>\n\n      ' +
    html +
    "\n      " +
    html3 +
    "\n      " +
    vinculosHTML(tarjeta) +
    "\n      " +
    htmlActividad +
    '\n\n      <div class="panel-pie">\n        <button class="btn btn-sm" data-action="card:link" title="Copiar un enlace directo a esta tarjeta">🔗 Copiar enlace</button>\n        <div class="panel-menu-wrap" style="margin-left:auto;position:relative">\n          <button class="btn btn-ghost btn-sm" data-action="panel:menu" title="Más acciones">⋯ Más</button>\n          <div class="panel-menu">\n            <button class="menu-item" data-action="tpl:save">💾 Guardar como plantilla</button>\n            <button class="menu-item" data-action="card:dup">⧉ Duplicar</button>\n            <div class="menu-sep"></div>\n            <button class="menu-item" style="color:var(--bad)" data-action="card:del">🗑 Eliminar</button>\n          </div>\n        </div>\n      </div>\n    </div>';
  document.querySelectorAll("#panel details[data-acc]").forEach((d) => {
    const guardado = accAbiertos[d.dataset.acc];
    if (guardado !== undefined) d.open = guardado;
  });
  const cuerpo = $("#panel .panel-body");
  if (cuerpo && scrollAntes) cuerpo.scrollTop = scrollAntes;
}
function openCarga() {
  const obj = {};
  (TEAM.forEach(
    (miembro) =>
      (obj[miembro.id] = {
        n: 0,
        alta: 0,
      }),
  ),
    cargaActivaCards().forEach((tarjeta) => {
      // Solo lo que cada uno tiene en acción (ver enAccion).
      const lista = [enAccion(tarjeta)].filter(Boolean);
      lista.forEach((arg) => {
        if (obj[arg]) {
          obj[arg].n++;
          if (tarjeta.prioridad === "alta") obj[arg].alta++;
        }
      });
    }));
  const val2 = Math.max(1, ...TEAM.map((miembro) => obj[miembro.id].n)),
    txt = TEAM.map((miembro) => {
      const val = obj[miembro.id],
        val3 = Math.round((val.n / val2) * 100),
        flag = val.n === val2 && val2 > 1;
      return (
        '<div class="carga-row" data-action="carga:go" data-id="' +
        miembro.id +
        '" style="cursor:pointer" title="Ver las tarjetas de ' +
        esc(miembro.nombre) +
        ' en el Planner">' +
        avatarHTML(miembro.id) +
        '<div class="carga-info">\n      <div class="carga-name">' +
        miembro.nombre +
        " " +
        (flag ? '<span class="badge prio" style="margin-left:4px">sobrecargado</span>' : "") +
        '</div>\n      <div class="carga-rol">' +
        miembro.rol +
        '</div>\n      <div class="carga-bar"><div class="carga-fill" style="width:' +
        val3 +
        "%;background:" +
        miembro.color +
        '"></div></div></div>\n      <div class="carga-num">' +
        val.n +
        " tarea" +
        (val.n !== 1 ? "s" : "") +
        (val.alta ? " · " + val.alta + "★" : "") +
        "</div></div>"
      );
    }).join("");
  ((state.selectedId = null),
    ($("#panel").innerHTML =
      '<div class="panel-head"><div style="flex:1"><div class="tipo-pill">👥 Equipo</div>\n    <div style="font-family:var(--titulo);font-size:18px;font-weight:700;margin-top:4px">Carga del equipo</div></div>\n    <button class="btn btn-icon btn-ghost" data-action="panel:close">✕</button></div>\n    <div class="panel-body"><div class="carga-list">' +
      txt +
      '</div>\n    <div class="note">Cuenta las tarjetas donde cada uno es el 1 (ser 2 no suma). Ayuda a ver el reparto de carga entre el equipo.</div></div>'),
    $("#panel").classList.add("open"),
    $("#overlay").classList.remove("hidden"));
}
function openMiSemana() {
  state.selectedId = null;
  const html = '<button class="btn btn-icon btn-ghost" data-action="panel:close">✕</button>';
  if (!state.userId) {
    (($("#panel").innerHTML =
      '<div class="panel-head"><div style="flex:1"><div class="tipo-pill">📅 Mi semana</div><div style="font-family:var(--titulo);font-size:18px;font-weight:700;margin-top:4px">Identificate primero</div></div>' +
      html +
      '</div><div class="panel-body"><div class="note warn">Entrá con tu nombre del equipo para ver “Mi semana”.</div></div>'),
      $("#panel").classList.add("open"),
      $("#overlay").classList.remove("hidden"));
    return;
  }
  const iso = todayISO(),
    iso2 = isoOf(addDays(weekStart(new Date()), 6)),
    iso3 = isoOf(addDays(new Date(), 30)),
    fn = (arg) => arg.fin || arg.inicio,
    lista2 = boardCards()
      .filter(mine)
      .filter((arg) => arg.fin || arg.inicio),
    lista3 = lista2.filter((arg) => fn(arg) < iso).sort((arg, arg2) => fn(arg).localeCompare(fn(arg2))),
    lista4 = lista2
      .filter((arg) => {
        const val = fn(arg);
        return val >= iso && val <= iso2;
      })
      .sort((arg, arg2) => fn(arg).localeCompare(fn(arg2))),
    lista5 = lista2
      .filter((arg) => {
        const val = fn(arg);
        return val > iso2 && val <= iso3;
      })
      .sort((arg, arg2) => fn(arg).localeCompare(fn(arg2))),
    fn2 = (tarjeta) => {
      const val = fn(tarjeta),
        flag = val < iso,
        val2 = daysBetween(iso, val),
        txt = flag ? "−" + Math.abs(val2) + "d" : val2 === 0 ? "hoy" : val2 + "d";
      return (
        '<div class="venc" data-id="' +
        tarjeta.id +
        '" data-action="card:open"><span class="venc-d ' +
        (flag ? "over" : "") +
        '">' +
        txt +
        '</span><span class="venc-t">' +
        esc(tarjeta.titulo) +
        "</span>" +
        stackHTML(tarjeta) +
        "</div>"
      );
    },
    fn3 = (txt, lista, txt2) =>
      lista.length
        ? '<div class="res-card"><h3>' +
          txt2 +
          " " +
          txt +
          ' <span class="mini">' +
          lista.length +
          "</span></h3>" +
          lista.map(fn2).join("") +
          "</div>"
        : "",
    txt3 = lista3.length + lista4.length + lista5.length,
    txt4 = txt3
      ? fn3("Vencidas", lista3, "⚑") +
        fn3("Esta semana", lista4, "📅") +
        fn3("Próximas (30 días)", lista5, "⏳")
      : '<div class="empty"><div class="big">🎉</div><div style="font-weight:700;color:var(--ink)">Semana despejada</div><div style="margin-top:4px">No tenés tareas con fecha próxima.</div></div>';
  (($("#panel").innerHTML =
    '<div class="panel-head"><div style="flex:1"><div class="tipo-pill">📅 Mi semana</div><div style="font-family:var(--titulo);font-size:18px;font-weight:700;margin-top:4px">Hola ' +
    esc(state.user || "") +
    " — tu foco</div></div>" +
    html +
    '</div><div class="panel-body">' +
    txt4 +
    "</div>"),
    $("#panel").classList.add("open"),
    $("#overlay").classList.remove("hidden"));
}
function loadViews() {
  try {
    return JSON.parse(localStorage.getItem("cf.views") || "[]");
  } catch (err) {
    return [];
  }
}
function saveViews() {
  try {
    localStorage.setItem("cf.views", JSON.stringify(state.savedViews || []));
  } catch (err) {}
}
function closeModal() {
  // El perfil del primer ingreso no se puede saltear: sin emoji no se cierra.
  if ($("#modal .perfil-obligatorio") && perfilFalta()) return;
  ($("#modal").classList.add("hidden"), ($("#modal").innerHTML = ""));
}
function openModal(html, cls) {
  (($("#modal").innerHTML =
    '<div class="modal-bg" data-action="modal:close"></div><div class="modal' +
    (cls ? " " + cls : "") +
    '">' +
    html +
    "</div>"),
    $("#modal").classList.remove("hidden"));
}
// Reemplaza al confirm() nativo del navegador (que corta el flujo con un
// cuadro gris fuera de estilo) por un modal propio. onYes se guarda en una
// variable de módulo porque el modal es HTML plano: no hay closure posible
// una vez que el botón vive en el DOM.
let _confirmCb = null;
function confirmar(mensaje, onYes) {
  ((_confirmCb = onYes),
    openModal(
      '<h2>¿Confirmás?</h2><div class="sub-t">' +
        esc(mensaje) +
        '</div><div class="modal-foot"><button class="btn" data-action="confirm:no">Cancelar</button><button class="btn btn-primary" style="background:var(--bad);border-color:var(--bad)" data-action="confirm:yes">Sí, confirmar</button></div>',
    ));
}
function openNuevo() {
  state.draftTipo = "curso";
  const txt = Object.keys(allTipos())
    .filter((arg) => !allTipos()[arg].retirado)
    .map(
      (arg) =>
        '<div class="tipo-opt ' +
        (arg === "curso" ? "on" : "") +
        '" data-action="nuevo:tipo" data-tipo="' +
        arg +
        '"><span class="ic">' +
        allTipos()[arg].icon +
        '</span><span class="nm">' +
        esc(allTipos()[arg].nombre) +
        "</span></div>",
    )
    .join("");
  (openModal(
    '<h2>Nueva tarjeta</h2><div class="sub-t">Elegí el <b>tipo</b> (trae su plantilla) y ponele título. Todo es editable después.</div>\n    <div class="fld"><label>Tipo</label><div class="tipo-grid" id="tipoGrid">' +
      txt +
      '</div></div>\n    <div class="fld"><label>Título</label><input id="nuevoTitulo" placeholder="Ej: Curso de inducción..." autofocus></div>\n    <div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="nuevo:create">Crear tarjeta</button></div>',
  ),
    setTimeout(() => $("#nuevoTitulo") && $("#nuevoTitulo").focus(), 50));
}
function openIngest() {
  openModal(
    '<h2>Ingestar catálogo</h2><div class="sub-t">Pegá el JSON <code>const CURSOS=[…]</code> (campos: categoria, titulo, bajada, anio, duracion, imagen, personas, descripcion). Entran como cursos <b>activos</b>; el slug de categoría resuelve el sector por el diccionario.</div>\n    <div class="fld"><label>JSON del catálogo</label><textarea id="ingestText" style="min-height:180px;font-family:monospace;font-size:12px" placeholder=\'[{"categoria":"calidad","titulo":"Seguridad Alimentaria","bajada":"...","anio":2024,"duracion":"45 min","personas":1280,"descripcion":"..."}]\'></textarea></div>\n    <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:8px"><input type="checkbox" id="ingestReplace"> Reemplazar si el título ya existe</label>\n    <div class="modal-foot"><button class="btn" data-action="ingest:demo">Cargar ejemplo</button><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="ingest:run">Ingestar</button></div>',
  );
}
function openSaveTpl() {
  const tarjeta = current();
  if (!tarjeta) return;
  openModal(
    '<h2>Guardar como plantilla</h2><div class="sub-t">Crea un <b>tipo nuevo</b> reutilizable con el checklist actual de “' +
      esc(tarjeta.titulo) +
      '”.</div>\n    <div class="fld"><label>Nombre del tipo</label><input id="tplName" placeholder="Ej: Microlearning, Onboarding..." autofocus></div>\n    <div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="tpl:create">Guardar plantilla</button></div>',
  );
}
function touch() {
  (stampEditedCards(), persist());
}
function patch(val, obj) {
  (Object.assign(val, obj), touch());
}
// Seguimiento técnico se guarda y sincroniza aparte, con su propio debounce
// y su propia fila (TEC_FILA) — deliberadamente NO comparte el camino de
// touch()/persist() de las tarjetas del Planner. Ese camino es el que hace
// el guardado urgente al cerrar la pestaña bajo el tope de 64 KB del POST
// keepalive, y encadenarle acá un ida y vuelta extra por cada guardado de
// tarjeta terminaba retrasando justo esa ruta.
let tecSaveTimer = null;
// Antes fallaba en silencio: el cambio se veía en pantalla y al recargar no
// estaba. Ahora avisa y vuelve a probar solo.
function noSeGuardo(donde, reintentar) {
  flash("Todavía no se guardó el cambio " + donde + ". No cierres la página: vuelvo a probar en unos segundos.", true);
  reintentar();
}
function touchTecnico() {
  (stampEditedTecnico(), clearTimeout(tecSaveTimer), (tecSaveTimer = setTimeout(guardarTecnicoAhora, 250)));
}
async function guardarTecnicoAhora() {
  if (useSupabase()) {
    try {
      const remote = await Store.remote(TEC_FILA);
      if (remote && Array.isArray(remote.tecnico)) {
        stampEditedTecnico();
        const base = versionBase(remote.tecnico),
          merged = mergeCards(state.tecnico, remote.tecnico, state.deletedTecnico, remote.deletedTecnico || {}, baseTec);
        ((state.tecnico = merged.cards),
          rememberFingerprintsTec(state.tecnico),
          (baseTec = base),
          (state.deletedTecnico = merged.deleted),
          (state.moodle = moodleMasNuevo(state.moodle, remote.moodle)));
      }
    } catch (e) {
      // Sin haber leído no se escribe, por lo mismo que el tablero.
      return noSeGuardo("en Técnico", () => (tecSaveTimer = setTimeout(guardarTecnicoAhora, 15000)));
    }
  }
  try {
    const escrito = versionBase(state.tecnico);
    (await Store.save(docSnapshotTecnico(), false, TEC_FILA), (baseTec = escrito));
  } catch (err) {
    console.error("No se pudo guardar Seguimiento técnico:", err);
    noSeGuardo("en Técnico", () => (tecSaveTimer = setTimeout(guardarTecnicoAhora, 15000)));
  }
}
// Al entrar a la vista, trae lo que haya cambiado del lado del servidor
// (por si alguien más editó mientras no estabas ahí) — sin tocar el poll de
// las tarjetas.
async function refreshTecnicoFromRemote() {
  if (!useSupabase()) return;
  try {
    const remote = await Store.remote(TEC_FILA);
    if (remote && Array.isArray(remote.tecnico)) {
      stampEditedTecnico();
        const base = versionBase(remote.tecnico),
          merged = mergeCards(state.tecnico, remote.tecnico, state.deletedTecnico, remote.deletedTecnico || {}, baseTec);
      ((state.tecnico = merged.cards),
        rememberFingerprintsTec(state.tecnico),
        (baseTec = base),
        (state.deletedTecnico = merged.deleted),
        (state.moodle = moodleMasNuevo(state.moodle, remote.moodle)));
      if (state.view === "tecnico") renderTecList();
    }
  } catch (e) {}
}
let eduSaveTimer = null;
function touchEduArchivo() {
  (stampEditedEduArchivo(), clearTimeout(eduSaveTimer), (eduSaveTimer = setTimeout(guardarEduArchivoAhora, 250)));
}
async function guardarEduArchivoAhora() {
  if (useSupabase()) {
    try {
      const remote = await Store.remote(EDU_FILA);
      if (remote && Array.isArray(remote.eduArchivo)) {
        stampEditedEduArchivo();
        const base = versionBase(remote.eduArchivo),
          merged = mergeCards(state.eduArchivo, remote.eduArchivo, state.deletedEduArchivo, remote.deletedEduArchivo || {}, baseEdu);
        ((state.eduArchivo = merged.cards),
          rememberFingerprintsEdu(state.eduArchivo),
          (baseEdu = base), (state.deletedEduArchivo = merged.deleted));
      }
    } catch (e) {
      return noSeGuardo("en Archivos Edu Point", () => (eduSaveTimer = setTimeout(guardarEduArchivoAhora, 15000)));
    }
  }
  try {
    const escrito = versionBase(state.eduArchivo);
    (await Store.save(docSnapshotEduArchivo(), false, EDU_FILA), (baseEdu = escrito));
  } catch (err) {
    console.error("No se pudo guardar Archivos Edu Point:", err);
    noSeGuardo("en Archivos Edu Point", () => (eduSaveTimer = setTimeout(guardarEduArchivoAhora, 15000)));
  }
}
async function refreshEduArchivoFromRemote() {
  if (!useSupabase()) return;
  try {
    const remote = await Store.remote(EDU_FILA);
    if (remote && Array.isArray(remote.eduArchivo)) {
      stampEditedEduArchivo();
        const base = versionBase(remote.eduArchivo),
          merged = mergeCards(state.eduArchivo, remote.eduArchivo, state.deletedEduArchivo, remote.deletedEduArchivo || {}, baseEdu);
      ((state.eduArchivo = merged.cards), rememberFingerprintsEdu(state.eduArchivo), (baseEdu = base), (state.deletedEduArchivo = merged.deleted));
      if (state.view === "tecnico") render();
    }
  } catch (e) {}
}
function applyField(tarjeta, val, el) {
  const value = el.type === "checkbox" ? el.checked : el.value;
  if (val.startsWith("cat:")) {
    tarjeta.catalogo[val.slice(4)] = value;
    // Una URL escrita a mano reemplaza a la foto que venía del catálogo: si no
    // se saca del mapa de fotos, la vieja seguiría ganando al mostrarse.
    if (val === "cat:imagen" && value) ((delete state.fotos[tarjeta.id]), (fotosPendientes = true));
    touch();
    return;
  }
  if (val.startsWith("fi:")) {
    ((tarjeta.ficha = tarjeta.ficha || {}), (tarjeta.ficha[val.slice(3)] = value));
    touch();
    return;
  }
  if (val.startsWith("cl:")) {
    const hallado = (tarjeta.checklist || []).find((arg) => arg.id === val.slice(3));
    if (hallado) hallado.text = value;
    touch();
    return;
  }
  // El <select> de estado dispara "input" y "change" para el mismo cambio:
  // applyField() se llama dos veces, así que el chequeo de "cambió de verdad"
  // tiene que vivir acá adentro (antes de pisar el valor viejo), no en el
  // handler de "change" — para cuando ese corre, el de "input" ya dejó
  // tarjeta.estado igual al nuevo valor.
  if (val === "estado" && tarjeta.estado !== value) {
    logAct(tarjeta, "pasó a " + ((ESTADOS.find((estado) => estado.id === value) || {}).nombre || value));
    if (value === "en-revision") tarjeta.revisionDesde = isoOf(new Date());
    sellarPublicado(tarjeta, value);
    delete tarjeta.orden;
  }
  // Cambiar el tipo de una tarjeta ya publicada puede sacarla o meterla en el
  // inventario del Mapa sin que nadie lo haya pedido a propósito (ej: pasarla
  // de "curso" a "app-web") — un aviso acá es más barato que descubrirlo
  // después en el Mapa.
  if (val === "tipo" && tarjeta.publicado && tarjeta.tipo !== value) {
    const antes = !!INV_KIND[tarjeta.tipo],
      despues = !!INV_KIND[value];
    if (antes !== despues)
      flash(
        despues
          ? "Este tipo sí cuenta para el Mapa — puede volver a aparecer en el inventario."
          : "Este tipo ya no cuenta para el Mapa — puede desaparecer del inventario.",
        true,
      );
  }
  // Sumar a alguien al final de la fila de quienes llevan la tarjeta.
  if (val === "equipo:sumar") {
    if (value && !equipoDe(tarjeta).includes(value)) (ponerEquipo(tarjeta, [...equipoDe(tarjeta), value]), touch(), renderPanel());
    return;
  }
  // Elegir un responsable nuevo lo pone primero; el resto corre un lugar.
  if (val === "responsable") {
    if ((tarjeta.responsable || "") !== (value || ""))
      ponerEquipo(tarjeta, value ? [value, ...equipoDe(tarjeta).filter((x) => x !== value)] : equipoDe(tarjeta).slice(1));
    (touch(), renderPanel());
    return;
  }
  tarjeta[val] = value;
  // El título viaja hacia la fila de Técnico vinculada (si hay) para que Mapa
  // y Técnico no se desalineen de nuevo — sin bloquear la edición de ninguno
  // de los dos lados.
  if (val === "titulo") {
    const filaVinc = state.tecnico.find((f) => f.cardId === tarjeta.id);
    if (filaVinc && filaVinc.curso !== value) ((filaVinc.curso = value), touchTecnico());
  }
  touch();
}
// Quién puede entrar a Ajustes. Es un permiso de la app, no del backend: quien
// sepa abrir la consola del navegador lo saltea. Sirve para lo que realmente
// pasa — que alguien toque sin querer algo que le cambia el tablero a todo el
// equipo (borrar un sector, reiniciar, importar un backup encima) — no para
// frenar a alguien decidido. Ver SEGURIDAD.md.
function esAdmin() {
  if (!state.userId) return false;
  const yo = TEAM.find((miembro) => miembro.id === state.userId);
  if (!yo) return false;
  return !!yo.admin;
}
// Las acciones sensibles se cortan acá y no solo escondiendo el botón: así
// tampoco entran por la paleta de comandos ni por un atajo de teclado.
function accionSensible(accion) {
  if (accion === "data:csv") return false; // exportar lo que uno ve no le hace nada a nadie
  return /^(settings:|set:|data:|ingest:)/.test(accion);
}
function aplicarPermisos() {
  const item = document.querySelector('#userMenu [data-action="settings:open"]');
  if (item) item.classList.toggle("hidden", !esAdmin());
}
const STRUCTURAL = ["tipo", "estado", "responsable", "inicio", "fin", "prioridad"];
document.addEventListener("click", (ev) => {
  const el3 = ev.target.closest(".tab[data-view]");
  if (el3) {
    const destino = el3.dataset.view === "kanban" ? (esPlanner(state.view) ? state.view : plannerPreferido()) : el3.dataset.view;
    if (state.view !== destino) {
      ((state.view = destino), pushNav(), render());
      if (state.view === "tecnico") (refreshTecnicoFromRemote(), refreshEduArchivoFromRemote());
    }
    return;
  }
  const el = ev.target.closest("[data-action]");
  if (!el) return;
  const val9 = el.dataset.action,
    val10 = el.dataset.id;
  if (accionSensible(val9) && !esAdmin()) {
    flash("Ajustes es solo para quien administra la app", true);
    return;
  }
  switch (val9) {
    case "gate:enter":
      gateTry();
      break;
    case "reintentar:guardar":
      (flash("Reintentando…"), persist());
      break;
    case "reintentar:conexion":
      location.reload();
      break;
    // Bajarse la copia local desde la pantalla de error: si el backend está
    // caído no hay forma de entrar a Ajustes, y es justo cuando más falta hace
    // tener los datos en la mano.
    case "local:bajar": {
      const copia = readBackups()[0];
      if (!copia) {
        flash("No hay ninguna copia local en este navegador", true);
        break;
      }
      let docCopia = {};
      try {
        docCopia = JSON.parse(copia.doc);
      } catch (e) {}
      (download(
        "cotonetes-copia-local.json",
        JSON.stringify(
          {
            version: 1,
            exportado: new Date().toISOString(),
            copiaDel: new Date(copia.ts).toISOString(),
            cards: docCopia.cards || [],
            templates: docCopia.templates || {},
            sectores: docCopia.sectores || {},
            team: docCopia.team || [],
            deleted: docCopia.deleted || {},
            tecnico: copia.tecnico ? JSON.parse(copia.tecnico).tecnico : [],
            eduArchivo: copia.edu ? JSON.parse(copia.edu).eduArchivo : [],
          },
          null,
          2,
        ),
      ),
        flash("⬇ Copia descargada"));
      break;
    }
    case "local:trabajar": {
      const copia2 = readBackups()[0];
      if (!copia2) {
        flash("No hay ninguna copia local en este navegador", true);
        break;
      }
      confirmar(
        "Vas a trabajar con la copia del " +
          fmtBackupDate(copia2.ts) +
          ", guardando solo en esta computadora. El equipo no ve estos cambios hasta que los subas. ¿Seguir?",
        () => entrarModoLocal(copia2),
      );
      break;
    }
    case "local:subir":
      subirTrabajoLocal();
      break;
    case "gate:open":
      $("#gate").classList.remove("hidden");
      break;
    case "theme:toggle":
      toggleTheme();
      break;
    case "menu:toggle": {
      const el5 = $("#userMenu");
      if (el5) el5.classList.toggle("hidden");
      break;
    }
    case "filtros:toggle": {
      const el5b = $("#filtrosPop");
      if (el5b) el5b.classList.toggle("hidden");
      break;
    }
    case "tec:cols-toggle": {
      const elCols = $("#tecColsPop");
      if (elCols) elCols.classList.toggle("hidden");
      break;
    }
    case "tec:cols-todas": {
      tecColsTodas();
      document.querySelectorAll("#tecColsPop [data-tec-col]").forEach((chk) => (chk.checked = true));
      (tecColsBadgeSync(), renderTecList());
      break;
    }
    case "user:logout":
      // Cerrar sesión de verdad: borra el token y recarga. Antes solo
      // escondía el nombre, y el navegador seguía pudiendo escribir.
      cerrarSesion();
      break;
    case "mis:toggle":
      if (!state.userId) {
        flash("Entrá con tu nombre del equipo para usar “Mis tareas”", true);
        break;
      }
      ((state.mis = !state.mis), render());
      break;
    case "planner:vista":
      plannerElegir(el.dataset.v);
      break;
    case "mapa:sec":
      ((state.mapaSec = el.dataset.sec), pushNav(), render());
      break;
    case "mapa:bubble": {
      const sec2 = el.dataset.sector;
      ((state.filters.sector = state.filters.sector === sec2 ? "" : sec2), pushNav(), render());
      window.scrollTo({ top: 0, behavior: "smooth" });
      break;
    }
    case "mapa:sector-clear":
      ((state.filters.sector = ""), render());
      break;
    case "edu:del": {
      // La fila se saca del DOM a mano en vez de redibujar la grilla entera:
      // redibujar cerraría el bloque de la categoría y perdería el lugar.
      const filaEdu = el.closest("[data-edu-row]"),
        catEdu = eduCatDe(state.eduArchivo.find((r) => r.id === el.dataset.id) || {});
      confirmar("¿Borrar este archivo de Edu Point?", () => {
        (dropEduArchivo(el.dataset.id), touchEduArchivo());
        if (filaEdu) filaEdu.remove();
        refrescarResumenEdu(catEdu);
      });
      break;
    }
    case "edu:add":
      openModal(eduNuevoModalHTML(el.dataset.cat || ""));
      setTimeout(() => $("#eduNuevoNombre") && $("#eduNuevoNombre").focus(), 50);
      break;
    case "edu:add-confirmar": {
      const nom = ($("#eduNuevoNombre").value || "").trim();
      if (!nom) {
        flash("Poné un nombre de archivo", true);
        break;
      }
      // La categoría viene del bloque desde donde se tocó "+ Agregar archivo".
      // Si existe un sector con ese nombre se guarda su slug (así el archivo
      // hereda el color y se cruza con el resto); si no, queda el nombre crudo,
      // que es lo que ya venía pasando con las categorías del Excel.
      const catNueva = ($("#eduNuevaCat") && $("#eduNuevaCat").value) || "",
        sec = eduSecDeCat(catNueva) || catNueva,
        secNom = catNueva;
      (state.eduArchivo.push({
        id: uid(),
        sec,
        secNom,
        sub: ($("#eduNuevoSub").value || "").trim(),
        nom,
        tipo: "",
        nota: "",
        est: "nuevo",
        updatedAt: Date.now(),
      }),
        touchEduArchivo(),
        closeModal(),
        renderTecList());
      break;
    }
    case "ini:mimo":
      inicioMimo(el);
      break;
    case "kpi:go":
      state.view = el.dataset.go;
      if (el.dataset.sec) state.mapaSec = el.dataset.sec;
      // != null y no truthy: data-filt-estado="" es un valor deliberado —"el
      // tablero completo, sin filtrar por estado"—, y con el chequeo truthy
      // caía en el else y dejaba puesto el filtro que hubiera de antes.
      if (el.dataset.filtEstado != null)
        ((state.filters = Object.assign({}, state.filters, { estado: el.dataset.filtEstado })), (state.quick = ""));
      else if (el.dataset.quick) state.quick = el.dataset.quick;
      (pushNav(), render());
      break;
    case "sec:go":
      ((state.view = "kanban"),
        (state.filters = Object.assign({}, state.filters, { sector: el.dataset.sector })),
        pushNav(),
        render());
      break;
    case "panel:goplanner":
      ((state.view = "kanban"), pushNav(), render(), renderPanel());
      break;
    case "hub:go":
      ((state.view = el.dataset.go === "kanban" ? plannerPreferido() : el.dataset.go), pushNav(), render());
      if (state.view === "tecnico") (refreshTecnicoFromRemote(), refreshEduArchivoFromRemote());
      break;
    case "search:open":
      openPalette();
      break;
    case "notif:open":
      openNotif();
      break;
    case "notif:read-one":
      (marcarAlertasLeidas([el.dataset.clave]), updateBell(), openNotif());
      break;
    case "notif:markread":
      (marcarAlertasLeidas(computeAlerts().map(alertaKey)), openNotif(), updateBell());
      break;
    case "notif:solomias":
      ((state.alertasMias = !state.alertasMias), openNotif());
      break;
    case "help:open":
      openHelp();
      break;
    case "set:sec":
      openSettings(el.dataset.sec);
      break;
    case "settings:open":
      openSettings();
      break;
    case "msg:todos": {
      // Al desplegar los anteriores, el hilo se queda donde estaba leyendo en
      // vez de saltar al final: si no, "ver los anteriores" te mandaba justo
      // al lado opuesto de lo que pediste ver.
      ((msgTodos = true), renderPanel());
      const hilo = $("#msgHilo");
      if (hilo) hilo.scrollTop = 0;
      break;
    }
    case "cmt:add":
      addComment();
      break;
    case "card:recurrar": {
      const val16 = current();
      if (val16) {
        const val = recurrar(val16);
        (openDetail(val.id), render(), flash("↻ Próxima instancia generada"));
      }
      break;
    }
    case "data:export":
      exportJSON();
      // El Panel y Copias muestran "hace X días": si el modal está abierto,
      // se vuelve a dibujar para que el número no quede en el de antes.
      if ($(".modal-set")) openSettings();
      break;
    case "data:csv":
      exportCSV();
      break;
    case "reportes:csv":
      exportReportesCSV();
      break;
    case "rep:tec":
      repIrATecnico(el.dataset.campo, el.dataset.val);
      break;
    case "rep:activos":
      repAbrirActivos();
      break;
    case "rep:anio-sel":
      ((state.repAnio = +el.dataset.anio), render());
      break;
    case "rep:mes":
      repAbrirMes(+el.dataset.mes);
      break;
    case "rep:anio":
      repAbrirAnio(el.dataset.anio);
      break;
    case "rep:sector":
      repAbrirSector(el.dataset.sector);
      break;
    case "data:import":
      ((importCifrado = null), doImport());
      break;
    case "moodle:abrir":
      moodleImportarModal();
      break;
    case "moodle:aplicar":
      moodleAplicar();
      break;
    case "data:import-run":
      if (importCifrado && !$("#importText").value.trim()) runImportCifrado();
      else runImport();
      break;
    case "data:reset":
      resetSeed();
      break;
    case "data:portadas":
      portadasAligerar();
      break;
    case "data:frases-reset":
      confirmar("Se borran las CotoFrases de hoy y todo el equipo vuelve a tirar.", () => {
        // Se deja la ronda del día vacía en vez de borrar el objeto: así lo que
        // viaja al resto de las pantallas es "hoy no tiró nadie" y no "no sé
        // nada de hoy", que la mezcla trataría como una ronda vieja.
        ((state.cotofrase = { day: isoOf(new Date()), v: FRASES_V, porUsuario: {} }),
          touch(),
          render(),
          openSettings("datos"),
          flash("🎰 Listo: todo el equipo puede volver a tirar."));
      });
      break;
    case "data:reset-confirmar":
      resetSeedConfirmar();
      break;
    case "set:add-sector":
      addSector();
      break;
    case "set:del-sector":
      delSector(el.dataset.sec);
      break;
    case "set:del-member":
      delMember(el.dataset.mem);
      break;
    case "carga:go":
      ((state.filters.persona = el.dataset.id), (state.view = "kanban"), closePanel(), pushNav(), render());
      break;
    case "tec:del":
      confirmar("¿Borrar esta fila del seguimiento técnico?", () => {
        (dropTecnico(val10), touchTecnico(), renderTecList());
      });
      break;
    case "tec:add":
      // Desde la fila de un grupo ya viene la categoría precargada (pero
      // editable); desde el botón de arriba arranca vacía.
      openModal(tecNuevaFilaModalHTML(el.dataset.cat || ""));
      setTimeout(() => $("#tecNuevoNombre") && $("#tecNuevoNombre").focus(), 50);
      break;
    case "tec:add-confirmar": {
      const nombreTec = ($("#tecNuevoNombre").value || "").trim();
      if (!nombreTec) {
        flash("Poné un nombre de curso", true);
        break;
      }
      const catTec = ($("#tecNuevaCat").value || "").trim(),
        yaExiste = state.tecnico.find((f) => tecNormTitulo(f.curso) === tecNormTitulo(nombreTec));
      // La causa de todo el enredo fue tener el mismo curso dos veces. Ahora se
      // avisa antes de crearlo, no después de que el catálogo ya esté sucio.
      if (yaExiste) {
        (closeModal(), flash('Ya existe una fila: "' + yaExiste.curso + '"', true), tecIrAFila(yaExiste.id));
        break;
      }
      const filaNueva = {
        id: uid(),
        categoria: catTec,
        curso: nombreTec,
        publicacion: "",
        scorm: "",
        mail: "",
        portada: false,
        mosaico: false,
        evaluacion: false,
        textos: false,
        diseno: "",
        estado: "",
        cardId: null,
        updatedAt: Date.now(),
      };
      state.tecnico.push(filaNueva);
      // Un curso se da de alta acá y nace entero: la fila con su producción y
      // la tarjeta en el Mapa, unidas desde el minuto cero. Antes había que
      // acordarse de crear la otra mitad a mano, y no acordarse es exactamente
      // lo que llenó la app de cursos sueltos y de cuentas que no cerraban.
      //
      // La tarjeta nace SIN publicar, al revés que cardNuevaParaFila(): esto es
      // un curso que recién arranca, no uno que ya está en Moodle. Así entra al
      // Planner como trabajo pendiente y no al catálogo de publicados.
      if ($("#tecNuevaTarjeta") && $("#tecNuevaTarjeta").checked) {
        const sTec = toSector(catTec),
          tarjetaNueva = newCard("curso", nombreTec, {
            sectores: sTec && SECTORES[sTec] ? [sTec] : [],
          });
        ((tarjetaNueva.nacidaDeFila = filaNueva.id),
          state.cards.push(tarjetaNueva),
          (filaNueva.cardId = tarjetaNueva.id),
          touch());
      }
      (touchTecnico(), closeModal(), render(), tecIrAFila(filaNueva.id));
      break;
    }
    case "tec:cat-abrir":
      tecCatAlternar(el.dataset.grupo);
      break;
    case "tec:cats-todas":
      ((state.tecAbierta = null), tecAbiertasGuardar(tecAbiertas().includes("*") ? [] : ["*"]), render());
      break;
    case "tec:filtros":
      ((state.tecFiltAbiertos = !state.tecFiltAbiertos), render());
      break;
    case "tec:falta-todos":
      ((state.tecFaltaTodos = !state.tecFaltaTodos), render());
      break;
    case "rep:graf":
      ((state.repGraf = el.dataset.g), render());
      break;
    case "tec:cat-solo":
      // Desde el encabezado de la categoría, ver solo esa. Si ya estaba
      // filtrada por ella, el mismo clic vuelve a mostrarlas todas.
      ((state.tecCategoria = state.tecCategoria === el.dataset.cat ? "" : el.dataset.cat), render());
      break;
    case "tec:kpi":
      // Tocar el KPI activo lo apaga: es el camino de vuelta más corto y evita
      // quedar filtrado sin darse cuenta de por qué faltan filas.
      ((state.tecPendiente = state.tecPendiente === el.dataset.cual ? "" : el.dataset.cual || ""), render());
      break;
    // Abrir una ficha cierra la anterior: con noventa cursos, dos fichas
    // abiertas ya obligan a scrollear para comparar, que es justo lo que la
    // tarjeta cerrada vino a evitar.
    // Ordenar desde la cabecera: ascendente → descendente → sin orden, que
    // devuelve el agrupado por categoría. Siempre hay forma de volver.
    case "tec:sortcol": {
      const campoCab = el.dataset.campo;
      if (state.tecOrden !== campoCab) ((state.tecOrden = campoCab), (state.tecOrdenDir = 1));
      else if (state.tecOrdenDir === 1) state.tecOrdenDir = -1;
      else ((state.tecOrden = ""), (state.tecOrdenDir = 1));
      render();
      break;
    }
    case "tec:abrir":
      ((state.tecAbierta = state.tecAbierta === el.dataset.id ? null : el.dataset.id), renderTecList());
      break;
    // ===== Acciones en lote =====
    // Lo mismo que se hace en una ficha, aplicado a todas las marcadas. No
    // inventa datos: son los mismos campos, escritos de una sola vez.
    case "tec:selpieza": {
      const filasSel = tecSelFilas(),
        campoSel = el.dataset.campo,
        valorSel = el.dataset.val === "1";
      if (!filasSel.length) break;
      (filasSel.forEach((f) => (f[campoSel] = valorSel)),
        touchTecnico(),
        renderTecList(),
        flash("✓ " + tecColLabel(campoSel) + (valorSel ? " marcado" : " desmarcado") + " en " + filasSel.length));
      break;
    }
    case "tec:selbaja": {
      const filasBaja = tecSelFilas(),
        deBaja = el.dataset.val === "si";
      if (!filasBaja.length) break;
      // Pasa por tecEspejarVigencia una por una para que la tarjeta del Mapa
      // acompañe: Técnico es el que manda si un curso sigue vigente.
      (filasBaja.forEach((f) => ((f.baja = deBaja), tecEspejarVigencia(f))),
        touchTecnico(),
        renderTecList(),
        flash("✓ " + filasBaja.length + (deBaja ? " dados de baja" : " marcados como vigentes")));
      break;
    }
    case "tec:selclear":
      ((state.tecSel = []), renderTecList());
      break;
    case "mat:toggle":
      (state.matAbiertas[el.dataset.id] ? delete state.matAbiertas[el.dataset.id] : (state.matAbiertas[el.dataset.id] = true),
        renderMatList());
      break;
    case "mat:vista":
      // "Sin fila en Técnico" es un filtro de cursos: volver a "por regla" lo
      // apaga, para que no quede un filtro encendido que no filtra nada.
      ((state.matVista = el.dataset.v), state.matVista === "reglas" && (state.matSinFila = false), render());
      break;
    case "mat:kpi":
      // Tocar el KPI encendido lo apaga, igual que en la grilla: es la salida
      // más corta de un filtro puesto sin querer.
      if (el.dataset.f === "estado") state.matEstado = state.matEstado === el.dataset.v ? "" : el.dataset.v;
      else if (el.dataset.f === "tipo") state.matTipo = state.matTipo === el.dataset.v ? "" : el.dataset.v;
      // Los cursos sin fila en el Técnico son cursos, no reglas: el KPI lleva
      // a la vista "por curso", que es donde se pueden mirar uno por uno.
      else if (el.dataset.f === "sinfila")
        ((state.matSinFila = !state.matSinFila), state.matSinFila && (state.matVista = "cursos"));
      else break;
      render();
      break;
    case "mat:limpiar":
      ((state.matFiltro = ""),
        (state.matEstado = ""),
        (state.matTipo = ""),
        (state.matCampo = ""),
        (state.matCurso = ""),
        (state.matSinFila = false),
        render());
      break;
    case "mat:ver-regla":
      // Desde "por curso" a la regla concreta: se cambia de vista, se la abre
      // y se la lleva a la pantalla, porque con 63 tarjetas no se encuentra
      // sola.
      ((state.matVista = "reglas"), (state.matAbiertas[el.dataset.id] = true), render(), matIrA(el.dataset.id));
      break;
    case "mat:ver-tec":
      // Del curso de una regla a su fila en la grilla: se busca por el nombre
      // exacto de la fila, así queda una sola y se ve de una.
      ((state.tecSubView = "grilla"), (state.tecFiltro = el.dataset.curso), render());
      break;
    case "rep:frase": {
      // Tocar una flecha corta la rotación automática: si el equipo se puso a
      // mirar una frase, que no se la cambie sola a los tres segundos.
      const frases = repFrases().length;
      ((repFraseIdx = (repFraseIdx + (+el.dataset.paso || 1) + frases) % frases), clearInterval(repFraseTimer), repFranjaSync());
      break;
    }
    case "herr:toggle": {
      const t = current(),
        h = el.dataset.h;
      if (t && h) {
        const lista = herramientasDe(t);
        t.herramientas = lista.includes(h) ? lista.filter((x) => x !== h) : [...lista, h];
        (logAct(t, (lista.includes(h) ? "sacó la herramienta " : "sumó la herramienta ") + h), touch(), renderPanel(), render());
      }
      break;
    }
    case "pub:historico":
      abrirPubHistorico();
      break;
    case "pub:abrir":
      (closeModal(), val10 && openDetail(val10));
      break;
    case "tec:filtcol":
      tecFiltPopAbrir(el, el.dataset.campo);
      break;
    case "tec:filtcol-limpiar":
      (tecColFiltroLimpiar(el.dataset.campo), tecFiltPopCerrar(), render());
      break;
    case "tec:limpiar":
      ((state.tecFiltro = ""),
        (state.tecCategoria = ""),
        (state.tecPendiente = ""),
        (state.tecOrden = ""),
        (state.tecOrdenDir = 1),
        (state.tecColFiltros = {}),
        tecFiltPopCerrar(),
        render());
      break;
    case "tec:link":
      openModal(tecPickerHTML(val10));
      break;
    case "tec:unlink": {
      const filaTec = state.tecnico.find((f) => f.id === val10);
      if (filaTec) ((filaTec.cardId = null), touchTecnico(), renderTecList());
      break;
    }
    case "tec:linkpick": {
      const elPickList = $("#tecPickList"),
        filaId = elPickList && elPickList.dataset.fila,
        filaTec2 = filaId && state.tecnico.find((f) => f.id === filaId);
      if (filaTec2) ((filaTec2.cardId = val10), touchTecnico(), closeModal(), renderTecList());
      break;
    }
    case "tec:goto": {
      const filaTec3 = state.tecnico.find((f) => f.id === val10);
      if (filaTec3) {
        ((state.tecFiltro = filaTec3.curso), (state.tecSubView = "grilla"), (state.view = "tecnico"), closePanel(), pushNav(), render());
        setTimeout(() => {
          const rowEl = document.querySelector('tr[data-tec-row="' + filaTec3.id + '"]');
          if (rowEl) {
            (rowEl.scrollIntoView({ block: "center", behavior: "smooth" }), rowEl.classList.add("tec-flash"));
            setTimeout(() => rowEl.classList.remove("tec-flash"), 1600);
          }
        }, 60);
      }
      break;
    }
    // Sirve para cambiar de solapa dentro de Técnico y también como enlace
    // desde cualquier otra vista: así un aviso puede mandar directo a la
    // solapa donde se arregla lo que avisa, en vez de nombrarla por escrito.
    case "tec:subview": {
      const deOtraVista = state.view !== "tecnico";
      ((state.tecSubView = el.dataset.v), (state.view = "tecnico"));
      if (deOtraVista) (closePanel(), pushNav(), refreshTecnicoFromRemote());
      render();
      break;
    }
    case "val:modo":
      ((state.valModo = el.dataset.v), render());
      break;
    case "val:tipo":
      ((valVista = { tipo: el.dataset.v, i: 0 }), render());
      break;
    case "val:ir":
      ((valVista.i += +el.dataset.v), render());
      break;
    case "tec:linksuggest": {
      const filaSug = state.tecnico.find((f) => f.id === el.dataset.fila);
      if (filaSug) ((filaSug.cardId = el.dataset.card), touchTecnico(), render());
      break;
    }
    case "tec:linkfila":
      openModal(tecFilaPickerHTML(el.dataset.id));
      break;
    case "tec:linkfilapick": {
      const elFilaPickList = $("#tecFilaPickList"),
        cardId = elFilaPickList && elFilaPickList.dataset.card,
        filaElegida = state.tecnico.find((f) => f.id === el.dataset.fila);
      if (cardId && filaElegida) ((filaElegida.cardId = cardId), touchTecnico(), closeModal(), render());
      break;
    }
    // La contraparte de tec:crearfila, que era la que faltaba: una fila de
    // Técnico sin tarjeta en el Mapa no tenía más salida que buscar una
    // tarjeta que no existe.
    // Fusionar es la única acción de esta pantalla que borra una fila, así que
    // se pregunta y se dice exactamente qué se mantiene.
    // Las dos salidas de una contradicción de vigencia. Las dos dejan la
    // respuesta explícita en la fila, que es lo que hace que no se vuelva a
    // deducir del texto del comentario nunca más.
    case "val:vigente": {
      const fv = state.tecnico.find((f) => f.id === el.dataset.id);
      if (fv) ((fv.baja = false), tecEspejarVigencia(fv), touchTecnico(), render(), flash("✓ Marcado como vigente"));
      break;
    }
    case "val:darbaja": {
      const fb = state.tecnico.find((f) => f.id === el.dataset.id);
      if (fb) ((fb.baja = true), tecEspejarVigencia(fb), touchTecnico(), render(), flash("🚫 Dado de baja en los dos lados"));
      break;
    }
    // "No la sé" no es lo mismo que "todavía no la cargué": se guarda aparte
    // para que el aviso se calle sin inventar una fecha que nadie tiene.
    case "val:sinfechapub": {
      const fs = state.tecnico.find((f) => f.id === el.dataset.id);
      if (fs) ((fs.publicacionDesconocida = true), touchTecnico(), render(), flash("Anotado: no se conoce la fecha"));
      break;
    }
    // El nombre definitivo, escrito por quien sabe: viaja a los dos lados.
    case "tec:usarnombre": {
      const fn = state.tecnico.find((f) => f.id === el.dataset.fila),
        cn = state.cards.find((c) => c.id === el.dataset.card),
        campo = document.querySelector('[data-val-nombre="' + el.dataset.fila + '"]'),
        nombre = campo ? campo.value.trim() : "";
      if (!fn || !cn) break;
      if (!nombre) {
        flash("Escribí el nombre que tiene que quedar", true);
        break;
      }
      ((fn.curso = nombre), (cn.titulo = nombre), touchTecnico(), touch(), render(), flash("✓ Mismo nombre en los dos"));
      break;
    }
    case "val:repararmapa": {
      const x = valTarjetasDeMas().find((y) => y.fila.id === el.dataset.fila);
      if (x) (valRepararTarjeta(x), render(), flash("↩ Listo: quedó la tarjeta de siempre"));
      break;
    }
    case "val:repararmapatodo": {
      const todas = valTarjetasDeMas();
      if (!todas.length) break;
      confirmar(
        "¿Deshacer " +
          todas.length +
          " tarjeta" +
          (todas.length === 1 ? "" : "s") +
          " creada" +
          (todas.length === 1 ? "" : "s") +
          " de más? Cada fila de Técnico vuelve a apuntar a la tarjeta que ya existía y se borra la creada, que está vacía. Quedan 6 segundos para deshacer el borrado.",
        () => {
          // Primero se mueven todos los vínculos y recién después se borran las
          // tarjetas, en una sola operación de borrado: así el deshacer las
          // devuelve todas juntas y no de a una.
          (todas.forEach((x) => (x.fila.cardId = x.real.id)),
            touchTecnico(),
            dropCardsWithUndo(todas.map((x) => x.creada.id)),
            render(),
            flash("↩ " + todas.length + " deshechas"));
        },
      );
      break;
    }
    case "tec:fusionar": {
      const queda = state.tecnico.find((f) => f.id === el.dataset.queda),
        va = state.tecnico.find((f) => f.id === el.dataset.va);
      if (!queda || !va) break;
      confirmar(
        'Queda una sola fila, la de "' +
          (queda.curso || "") +
          '". Se lleva todo lo que tenga cargado "' +
          (va.curso || "") +
          '" y que a ella le falte, más el vínculo con el Mapa si lo tuviera. Después la segunda fila se borra. ¿Seguimos?',
        () => {
          (tecFusionarFilas(queda, va), render(), flash("⇢ Fusionadas en una sola fila"));
        },
      );
      break;
    }
    case "tec:crearcurso": {
      const filaCrear = state.tecnico.find((f) => f.id === el.dataset.id);
      if (filaCrear && !filaCrear.cardId) {
        const nueva = cardNuevaParaFila(filaCrear);
        (state.cards.push(nueva), (filaCrear.cardId = nueva.id), touch(), touchTecnico(), render(), flash("✓ Curso creado en el Mapa"));
      }
      break;
    }
    // Hacerlo de a uno con veinticinco filas es lo que hace que nadie lo
    // termine. Se pregunta antes porque crea tarjetas de verdad en el Mapa.
    case "val:vincularseguros": {
      const seg = parSeguros();
      if (!seg.length) break;
      confirmar(
        "¿Unir " +
          seg.length +
          " par" +
          (seg.length === 1 ? "" : "es") +
          " donde un nombre está contenido en el otro y no hay nada que decidir? No se borra ni se pisa nada, y cualquiera se puede desvincular después desde la columna Mapa de la grilla.",
        () => {
          (seg.forEach((x) => (x.fila.cardId = x.card.id)), touchTecnico(), render(), flash("🔗 " + seg.length + " unidos"));
        },
      );
      break;
    }
    case "val:crearcursos": {
      const filasCrear = valFilasSinCursoSeguras(),
        saltadas = valFilasSinCurso().filter(filaTieneNombre).length - filasCrear.length;
      if (!filasCrear.length) {
        flash("Ninguna se puede crear sin riesgo de duplicar: resolvelas de a una", true);
        break;
      }
      confirmar(
        "¿Crear " +
          filasCrear.length +
          " curso" +
          (filasCrear.length === 1 ? "" : "s") +
          " en el Mapa, uno por cada fila de Técnico que no tiene tarjeta? Nacen publicados y unidos a su fila. No se borra ni se pisa nada de lo que ya hay." +
          (saltadas
            ? " Quedan " +
              saltadas +
              " afuera porque ya hay un curso de nombre parecido sin fila y podría ser el mismo: esas conviene mirarlas de a una."
            : ""),
        () => {
          (filasCrear.forEach((f) => {
            const nueva = cardNuevaParaFila(f);
            (state.cards.push(nueva), (f.cardId = nueva.id));
          }),
            touch(),
            touchTecnico(),
            render(),
            flash("✓ " + filasCrear.length + " cursos creados en el Mapa"));
        },
      );
      break;
    }
    case "val:crearfilas": {
      const cardsCrear = valCursosSinTecSeguros(),
        salteadas = valCursosSinTec().length - cardsCrear.length;
      if (!cardsCrear.length) {
        flash("Ninguno se puede crear sin riesgo de duplicar: resolvelos de a uno", true);
        break;
      }
      confirmar(
        "¿Abrir " +
          cardsCrear.length +
          " fila" +
          (cardsCrear.length === 1 ? "" : "s") +
          " en la grilla de Técnico? Salen con el nombre y la categoría puestos y el resto en blanco." +
          (salteadas
            ? " Quedan " +
              salteadas +
              " afuera porque ya hay una fila de nombre parecido y podrían ser el mismo curso: esas conviene mirarlas de a una."
            : ""),
        () => {
          (cardsCrear.forEach((x) => state.tecnico.push(tecNuevaFilaPara(x.card))),
            touchTecnico(),
            render(),
            flash("✓ " + cardsCrear.length + " filas abiertas en Técnico"));
        },
      );
      break;
    }
    case "tec:crearfila": {
      const cardCrear = state.cards.find((c) => c.id === el.dataset.id);
      if (cardCrear) (state.tecnico.push(tecNuevaFilaPara(cardCrear)), touchTecnico(), render());
      break;
    }
    case "tec:usarnombremapa": {
      const filaNm = state.tecnico.find((f) => f.id === el.dataset.fila);
      if (filaNm) {
        const cardNm = state.cards.find((c) => c.id === el.dataset.card);
        cardNm && ((filaNm.curso = cardNm.titulo), touchTecnico(), render());
      }
      break;
    }
    case "tec:usarnombretecnico": {
      const filaNt = state.tecnico.find((f) => f.id === el.dataset.fila),
        cardNt = state.cards.find((c) => c.id === el.dataset.card);
      if (filaNt && cardNt) (patch(cardNt, { titulo: filaNt.curso }), render());
      break;
    }
    case "curso:bajaid": {
      const cardBaja = state.cards.find((c) => c.id === el.dataset.id);
      if (cardBaja)
        (logAct(cardBaja, "dio de baja"),
          patch(cardBaja, { activo: false, bajaEl: todayISO() }),
          render(),
          flash("🚫 Dado de baja: ya no cuenta como activo"));
      break;
    }
    // "No, son distintos" se guarda en la fila y viaja con Técnico: el descarte
    // lo hace una persona una vez y vale para todo el equipo.
    case "val:nopar": {
      const filaPar = state.tecnico.find((f) => f.id === el.dataset.fila);
      if (filaPar) {
        ((filaPar.noEs = (filaPar.noEs || []).concat(el.dataset.card)), touchTecnico(), render(), flash("Anotado: son cursos distintos"));
      }
      break;
    }
    // Los pares de nombre idéntico no tienen nada que decidir, así que se
    // vinculan todos juntos. Igual se pregunta: son varios cambios de una.
    case "val:vincularexactos": {
      const pares = valParesExactos();
      if (!pares.length) break;
      confirmar(
        "¿Vincular " +
          pares.length +
          " par" +
          (pares.length === 1 ? "" : "es") +
          " que tienen exactamente el mismo nombre en el Planner y en Técnico? No se borra ni se pisa nada: solo quedan unidos como un mismo curso.",
        () => {
          (pares.forEach((x) => (x.fila.cardId = x.card.id)),
            touchTecnico(),
            render(),
            flash("🔗 " + pares.length + " vinculados"));
        },
      );
      break;
    }
    case "val:limpiarduplicados": {
      const nAEliminar = valDuplicadosMapa().reduce((n, g) => n + (g.length - 1), 0);
      if (!nAEliminar) break;
      confirmar(
        "¿Limpiar " +
          nAEliminar +
          " curso" +
          (nAEliminar === 1 ? "" : "s") +
          " duplicado" +
          (nAEliminar === 1 ? "" : "s") +
          "? Se mantiene uno de cada grupo (el vinculado a Técnico, o el más nuevo) y el resto se borra — con 6 segundos para deshacer.",
        () => {
          (valLimpiarDuplicados(), render(), flash("🧹 Duplicados limpiados"));
        },
      );
      break;
    }
    case "backup:restore":
      restoreBackup(el.dataset.ts);
      break;
    case "set:add-member":
      addMember();
      break;
    case "tpl:del":
      delTpl(el.dataset.tpl);
      break;
    case "tpl:checklist-reset":
      if (state.customTpl.__checklistOverrides) delete state.customTpl.__checklistOverrides[el.dataset.tipo];
      (touch(), openSettings());
      break;
    case "view":
      break;
    case "card:open":
      val10 && openDetail(val10);
      break;
    case "panel:close":
      closePanel();
      break;
    case "confirm:yes": {
      const fn = _confirmCb;
      ((_confirmCb = null), closeModal(), fn && fn());
      break;
    }
    case "confirm:no":
      ((_confirmCb = null), closeModal());
      break;
    case "undo:del":
      undoBorrado();
      break;
    case "slot:pull":
      tirarSlot();
      break;
    case "pend:toggle":
      pendAlternar();
      break;
    case "cotofrase:toggle":
      abrirCotofrase();
      break;
    case "misemana:open":
      openMiSemana();
      break;
    case "view:save": {
      const txt3 = (prompt("Nombre de la vista (ej: Mías vencidas)") || "").trim();
      if (!txt3) break;
      ((state.savedViews = [
        ...state.savedViews,
        {
          id: uid(),
          name: txt3,
          filters: Object.assign({}, state.filters),
          quick: state.quick,
          mis: state.mis,
        },
      ]),
        saveViews(),
        render(),
        flash("💾 Vista “" + txt3 + "” guardada"));
      break;
    }
    case "view:apply": {
      const hallado = state.savedViews.find((arg) => arg.id === el.dataset.id);
      hallado &&
        ((state.filters = Object.assign(
          {
            persona: "",
            tipo: "",
            sector: "",
            estado: "",
            texto: "",
            cursoEstado: "",
          },
          hallado.filters || {},
        )),
        (state.quick = hallado.quick || ""),
        (state.mis = !!hallado.mis),
        render());
      break;
    }
    case "view:del": {
      ((state.savedViews = state.savedViews.filter((arg) => arg.id !== el.dataset.id)),
        saveViews(),
        render());
      break;
    }
    case "view:rename": {
      const hallado2 = state.savedViews.find((arg) => arg.id === el.dataset.id);
      if (!hallado2) break;
      const txt4 = (prompt("Nuevo nombre para la vista", hallado2.name) || "").trim();
      if (!txt4) break;
      ((hallado2.name = txt4), saveViews(), render(), flash("✏️ Vista renombrada"));
      break;
    }
    case "app:print": {
      const elMeta = $("#printMeta");
      if (elMeta) elMeta.innerHTML = printMetaHTML();
      window.print();
      break;
    }
    case "carga:open":
      openCarga();
      break;
    case "nuevo:open":
      openNuevo();
      break;
    case "ingest:open":
      openIngest();
      break;
    case "modal:close":
      closeModal();
      break;
    case "perfil:abrir":
      ($("#userMenu") && $("#userMenu").classList.add("hidden"), perfilModal(false));
      break;
    case "perfil:emoji":
      perfilElegir(el.dataset.emoji);
      break;
    case "perfil:guardar":
      perfilGuardar();
      break;
    case "equipo:mover": {
      const tarjeta = current();
      if (!tarjeta) break;
      const lista = equipoDe(tarjeta),
        i = lista.indexOf(el.dataset.persona),
        j = i + +el.dataset.dir;
      if (i < 0 || j < 0 || j >= lista.length) break;
      ([lista[i], lista[j]] = [lista[j], lista[i]]);
      (ponerEquipo(tarjeta, lista), touch(), renderPanel(), render());
      break;
    }
    case "equipo:quitar": {
      const tarjeta = current();
      if (!tarjeta) break;
      (ponerEquipo(tarjeta, equipoDe(tarjeta).filter((x) => x !== el.dataset.persona)), touch(), renderPanel(), render());
      break;
    }
    case "chat:toggle":
      chatAlternar();
      break;
    case "chat:tab":
      chatElegirTab(el.dataset.tab);
      break;
    case "chat:card":
      openDetail(el.dataset.id);
      break;
    case "rep:etapa": {
      const id = el.dataset.estado;
      ((state.view = "plannerb"), pushNav(), render());
      setTimeout(() => {
        const sec = document.getElementById("pb-" + id);
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      break;
    }
    case "rep:persona":
      ((state.filters.persona = el.dataset.id), (state.view = "plannerb"), pushNav(), render());
      break;
    case "pb:ir": {
      const sec = document.getElementById("pb-" + el.dataset.estado);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      break;
    }
    case "equipo:filtro": {
      const id = el.dataset.id;
      ((state.filters.persona = state.filters.persona === id ? "" : id), render());
      break;
    }
    case "filt:clear":
      ((state.filters = {
        persona: "",
        tipo: "",
        sector: "",
        estado: "",
        texto: "",
        cursoEstado: "",
      }),
        (state.quick = ""),
        // "Mis tareas" también esconde tarjetas, así que "Limpiar filtros"
        // tiene que apagarlo: si no, el tablero quedaba recortado después de
        // limpiar y no había ninguna pista de por qué.
        (state.mis = false),
        render());
      break;
    case "quick:set":
      ((state.quick = state.quick === el.dataset.q ? "" : el.dataset.q), render());
      break;
    case "card:link":
      copyCardLink(val10 ? state.cards.find((c) => c.id === val10) : current());
      break;
    case "panel:prev":
      panelMover(-1);
      break;
    case "panel:next":
      panelMover(1);
      break;
    case "qedit:open":
      openQEdit(val10);
      break;
    case "qedit:save": {
      const tarjeta9 = state.cards.find((c) => c.id === el.dataset.id);
      if (tarjeta9) {
        const prio = $("#qePrio"),
          fin = $("#qeFin"),
          col = $("#qeEstado");
        // Mismo registro que al arrastrar: si cambia de columna queda anotado
        // en Actividad y, si va a revisión, se sella desde cuándo.
        if (col) moverTarjetaAEstado(tarjeta9, col.value);
        (prio && (tarjeta9.prioridad = prio.value),
          fin && (tarjeta9.fin = fin.value || null),
          touch(),
          closeModal(),
          render(),
          flash("✓ Actualizada"));
      }
      break;
    }
    case "cal:prev":
      calShift(-1);
      break;
    case "cal:next":
      calShift(1);
      break;
    case "cal:hoy":
      ((state.calCursor = new Date()), render());
      break;
    case "cal:goto":
      ((state.calCursor = parseISO(el.dataset.iso)), render());
      break;
    case "cal:mes":
      ((state.calMode = "mes"), render());
      break;
    case "cal:semana":
      ((state.calMode = "semana"), render());
      break;
    case "nuevo:tipo":
      ((state.draftTipo = el.dataset.tipo),
        document
          .querySelectorAll(".tipo-opt")
          .forEach((el2) => el2.classList.toggle("on", el2.dataset.tipo === el.dataset.tipo)));
      break;
    case "nuevo:create":
      doCreate();
      break;
    case "ingest:run":
      doIngest(false);
      break;
    case "ingest:demo":
      $("#ingestText").value = JSON.stringify(CURSOS, null, 2);
      break;
    case "tpl:save":
      openSaveTpl();
      break;
    case "tpl:create":
      doSaveTpl();
      break;
    case "sector:toggle":
      (toggleArr(current(), "sectores", el.dataset.sector), renderPanel());
      break;
    case "sector:add": {
      (toggleArr(current(), "sectores", el.dataset.sector), renderPanel());
      const el8 = $("#sectorSearch");
      if (el8) el8.focus();
      break;
    }
    case "sector:create": {
      createSectorInline(el.dataset.sectorName);
      break;
    }
    case "asig:toggle":
      (toggleArr(current(), "asignados", el.dataset.person), renderPanel());
      break;
    case "cl:toggle": {
      const tarjeta = current(),
        hallado2 = tarjeta.checklist.find((item) => item.id === el.dataset.cl);
      if (hallado2) {
        const val18 = progress(tarjeta).pct;
        ((hallado2.done = !hallado2.done), touch());
        const val19 = progress(tarjeta).pct;
        renderPanel();
        if (val19 === 100 && val18 < 100 && (tarjeta.checklist || []).length) {
          const caja = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
          (confettiBurst(caja ? caja.left + 8 : innerWidth / 2, caja ? caja.top + 8 : innerHeight / 2),
            flash("🎉 ¡Checklist completo!"));
        }
      }
      break;
    }
    case "palette:run": {
      const val20 = el.dataset.prun,
        val21 = el.dataset.arg;
      closeModal();
      if (val20 === "act") paletteAccion(val21, el.dataset.id);
      else if (val20 === "view") (state.view !== val21 && ((state.view = val21), pushNav()), render());
      else if (val20 === "tecsub")
        ((state.view = "tecnico"), (state.tecSubView = val21), pushNav(), refreshTecnicoFromRemote(), render());
      else {
        if (val20 === "card") openDetail(el.dataset.id);
        else {
          if (val20 === "do") {
            if (val21 === "nuevo:open") openNuevo();
            else {
              if (val21 === "mis:toggle")
                !state.userId
                  ? flash("Entrá con tu nombre del equipo para usar “Mis tareas”", true)
                  : ((state.mis = !state.mis), render());
              else {
                if (val21 === "misemana:open") openMiSemana();
                else {
                  if (val21 === "app:print") {
                    const elMetaPal = $("#printMeta");
                    if (elMetaPal) elMetaPal.innerHTML = printMetaHTML();
                    window.print();
                  }
                  else {
                    if (val21 === "carga:open") openCarga();
                    else {
                      if (val21 === "notif:open") openNotif();
                      else {
                        if (val21 === "settings:open") openSettings();
                        else {
                          if (val21 === "help:open") openHelp();
                          else {
                            if (val21 === "theme:toggle") toggleTheme();
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break;
    }
    case "cl:add": {
      const tarjeta2 = current(),
        nuevo = { id: uid(), text: "Nuevo ítem", done: false };
      ((accAbiertos.checklist = true), tarjeta2.checklist.push(nuevo), touch(), renderPanel());
      // El ítem nuevo queda con el cursor adentro y el texto marcado: se
      // escribe encima directamente, sin ir a buscarlo.
      const campo = $('#panel [data-field="cl:' + nuevo.id + '"]');
      if (campo) (campo.focus(), campo.select && campo.select(), campo.scrollIntoView({ block: "nearest" }));
      break;
    }
    case "cl:del": {
      const tarjeta3 = current();
      ((tarjeta3.checklist = tarjeta3.checklist.filter((item) => item.id !== el.dataset.cl)),
        touch(),
        renderPanel());
      break;
    }
    case "curso:publicar": {
      const val22 = current();
      (logAct(val22, "publicó al inventario"),
        patch(val22, {
          publicado: true,
          enActualizacion: false,
          // Publicar ya no hace desaparecer la tarjeta del Planner: la deja
          // en "Finalizados", que es donde el equipo espera verla terminada.
          // La marca es lo que separa "publicado de ahora en adelante" de los
          // que ya estaban publicados, que siguen sin volver al tablero.
          estado: "finalizado",
          quedaEnTablero: true,
          // Se rellena solo la primera vez: una actualización posterior
          // (curso:republicar) no debe correr la fecha de la primera
          // publicación, que es la que le importa a Reportería.
          publicadoEl: selloPublicacion(val22) || todayISO(),
        }),
        // Conecta con Técnico en el momento en vez de dejarlo para que
        // Validación lo señale después — así un curso nuevo nunca queda
        // "suelto" solo porque nadie fue a crearle la fila a mano.
        tecAutoVincular(val22),
        renderPanel(),
        render(),
        flash("◎ Publicado al inventario del Mapa"));
      break;
    }
    case "curso:actualizar": {
      const val23 = current();
      (logAct(val23, "generó actualización"),
        patch(val23, {
          enActualizacion: true,
          estado: "pendiente",
        }),
        (state.view = "kanban"),
        renderPanel(),
        render(),
        flash("♻️ Actualización generada en el tablero"));
      break;
    }
    case "curso:republicar": {
      const val24 = current();
      (logAct(val24, "republicó al mapa"),
        patch(val24, {
          enActualizacion: false,
          estado: "en-revision",
        }),
        renderPanel(),
        render(),
        flash("✓ Republicado al Mapa"));
      break;
    }
    case "curso:baja": {
      const val25 = current();
      (logAct(val25, "dio de baja"),
        patch(val25, { activo: false, bajaEl: todayISO() }),
        renderPanel(),
        render(),
        flash("🚫 Dado de baja: ya no cuenta como activo"));
      break;
    }
    case "curso:reactivar": {
      const val26 = current();
      (logAct(val26, "reactivó"),
        patch(val26, { activo: true, bajaEl: null }),
        renderPanel(),
        render(),
        flash("✓ Reactivado"));
      break;
    }
    case "card:dup":
      doDup();
      break;
    case "card:del":
      doDelete();
      break;
    case "kcard:dup":
      doDup(val10);
      break;
    case "kcard:del":
      doDelete(val10);
      break;
    case "kcard:assignme":
      asignarme(val10);
      break;
    case "vinc:add": {
      const tarjeta5 = current();
      if (tarjeta5 && val10) {
        ((tarjeta5.vinculos = tarjeta5.vinculos || []),
          !tarjeta5.vinculos.includes(val10) && tarjeta5.vinculos.push(val10),
          touch(),
          renderPanel());
      }
      break;
    }
    case "vinc:del": {
      const tarjeta6 = current();
      if (tarjeta6 && val10) {
        ((tarjeta6.vinculos = (tarjeta6.vinculos || []).filter((arg) => arg !== val10)), touch(), renderPanel());
      }
      break;
    }
    case "mapa:relacionadas":
      ((state.view = "kanban"),
        (state.filters = Object.assign({}, state.filters, { sector: el.dataset.sector })),
        pushNav(),
        render());
      break;
    case "date:preset": {
      const tarjeta8 = current(),
        campo = el.dataset.field,
        val22 = el.dataset.preset;
      if (tarjeta8 && campo) {
        const iso3 =
          val22 === "hoy" ? todayISO() : val22 === "manana" ? isoOf(addDays(new Date(), 1)) : isoOf(addDays(new Date(), 7));
        ((tarjeta8[campo] = iso3), touch(), renderPanel());
      }
      break;
    }
    case "panel:menu":
      el.closest(".panel-menu-wrap") && el.closest(".panel-menu-wrap").classList.toggle("open");
      break;
  }
});
function navState() {
  return {
    v: state.view,
    ms: state.mapaSec,
  };
}
function pushNav() {
  try {
    history.pushState(navState(), "");
  } catch (err) {}
}
window.addEventListener("popstate", (arg) => {
  if (!$("#modal").classList.contains("hidden")) {
    closeModal();
    try {
      history.pushState(navState(), "");
    } catch (err) {}
    return;
  }
  if ($("#panel").classList.contains("open")) {
    closePanel();
    try {
      history.pushState(navState(), "");
    } catch (err2) {}
    return;
  }
  const val = arg.state;
  val &&
    ((state.view = val.v),
    (state.mapaSec = val.ms || state.mapaSec),
    render());
});
function toggleArr(arg, txt, sector) {
  if (!arg) return;
  arg[txt] = arg[txt] || [];
  const n = arg[txt].indexOf(sector);
  if (n >= 0) arg[txt].splice(n, 1);
  else arg[txt].push(sector);
  touch();
}
// Seguimiento técnico manda sobre la vigencia del curso: si acá se marca dado
// de baja, la tarjeta del Mapa se da de baja también, y al revés. Antes cada
// lado tenía su propio interruptor y el único que se enteraba del otro era el
// panel de Revisión, avisando de una contradicción que nadie podía resolver
// más que a mano y de a una.
//
// Solo toca la tarjeta si de verdad está en desacuerdo, para no ensuciar la
// Actividad con una línea por cada vez que alguien abre el desplegable.
function tecEspejarVigencia(fila) {
  const card = fila.cardId ? state.cards.find((c) => c.id === fila.cardId) : null;
  if (!card) return false;
  const debeEstarActiva = !tecFilaBaja(fila);
  if (card.activo === debeEstarActiva) return false;
  (logAct(card, debeEstarActiva ? "volvió a estar vigente (desde Técnico)" : "dio de baja (desde Técnico)"),
    patch(card, { activo: debeEstarActiva, bajaEl: debeEstarActiva ? null : todayISO() }));
  return true;
}
// Lo mismo que mira el desplegable de la grilla: la elección explícita manda,
// y si nadie eligió todavía se lee el comentario como hasta ahora.
function tecFilaBaja(fila) {
  return fila.baja === true || (fila.baja === undefined && tecEstadoSugiereBaja(fila.estado));
}
function applyTecField(id, campo, value) {
  const fila = state.tecnico.find((f) => f.id === id);
  if (!fila) return;
  // "baja" viaja como texto desde el <select> y se guarda como sí/no: lo que
  // manda es la elección de la persona, no lo que diga el comentario.
  if (campo === "baja") {
    ((fila.baja = value === "si"), tecEspejarVigencia(fila), touchTecnico(), renderTecList());
    return;
  }
  // Se guarda ISO, pero solo cuando la fecha ya está completa: mientras se
  // tipea "12/05/20…" no matchea y queda el texto crudo, sin pelearle al cursor.
  ((fila[campo] = TEC_FECHAS.includes(campo) ? tecFechaISO(value) : value), touchTecnico());
  // Espejo hacia la tarjeta del Mapa vinculada: Técnico sigue siendo
  // editable de punta a punta, el nombre solo viaja para el lado del curso.
  if (campo === "curso" && fila.cardId) {
    const cardVinc = state.cards.find((c) => c.id === fila.cardId);
    if (cardVinc && cardVinc.titulo !== value) ((cardVinc.titulo = value), touch());
  }
}
// Contadores del encabezado plegable de una categoría ("50 archivos · 18
// listos · 32 por hacer"), actualizados en el lugar.
function refrescarResumenEdu(cat) {
  const el = document.querySelector('[data-edu-resumen="' + (cat || "").replace(/"/g, "&quot;") + '"]');
  if (!el) return;
  const lista = state.eduArchivo.filter((r) => catClave(eduCatDe(r)) === catClave(cat));
  el.innerHTML = lista.length ? eduResumenTxt(lista) : "Sin archivos todavía";
}
function applyEduField(id, campo, value) {
  const recurso = state.eduArchivo.find((r) => r.id === id);
  if (!recurso) return;
  ((recurso[campo] = value), touchEduArchivo());
  // Nada de redibujar: la grilla de Técnico es larga y volver a armarla
  // cerraría el bloque de la categoría en el que se está trabajando (y con
  // nombre/nota, que se tipean letra a letra, se perdería el foco). Lo único
  // que cambia de verdad al mover el estado es el color del select, la fila
  // tachada y los contadores de arriba: eso se toca a mano.
  if (campo === "est") {
    const fila = document.querySelector('[data-edu-row="' + id + '"]');
    if (fila) {
      fila.classList.toggle("elim", value === "eliminado");
      const sel = fila.querySelector('[data-edu-field="est"]');
      if (sel) sel.style.setProperty("--c", (EST_META[value] || EST_META.pendiente).c);
    }
    refrescarResumenEdu(eduCatDe(recurso));
  }
}
// En el panel, una sección CERRADA se abre con un clic en cualquier parte del
// encabezado —tocar "Checklist" tiene que abrir el checklist— pero una
// ABIERTA solo se cierra con la flechita. Antes era simétrico y con la barra
// entera clickeable cualquier roce plegaba la sección en la que se estaba
// trabajando; el arreglo de aquel momento fue bloquear las dos direcciones, y
// eso dejó el encabezado muerto. Así se abre fácil y no se cierra sin querer.
document.addEventListener("click", (ev) => {
  const resumen = ev.target.closest && ev.target.closest("#panel details.acc > summary");
  if (!resumen) return;
  const seccion = resumen.parentElement;
  if (seccion.open && !ev.target.closest(".acc-ar")) ev.preventDefault();
});
(document.addEventListener("input", (ev) => {
  if (ev.target.id === "cmdkInput") {
    renderPalette(ev.target.value);
    return;
  }
  if (ev.target.id === "sectorSearch") {
    renderSectorResults(ev.target.value);
    return;
  }
  if (ev.target.id === "pubHistBuscar") {
    $("#pubHistLista").innerHTML = pubHistoricoListaHTML(ev.target.value);
    return;
  }
  if (ev.target.id === "tecSearch") {
    ((state.tecFiltro = ev.target.value), renderTecList());
    return;
  }
  if (ev.target.id === "tecFiltBuscar") {
    tecFiltPopBuscar(ev.target.value);
    return;
  }
  if (ev.target.id === "matSearch") {
    ((state.matFiltro = ev.target.value), renderMatList(), matTopSync());
    return;
  }
  if (ev.target.id === "tecCategoria") {
    ((state.tecCategoria = ev.target.value), render());
    return;
  }
  if (ev.target.id === "matCampo") {
    ((state.matCampo = ev.target.value), render());
    return;
  }
  if (ev.target.id === "matCurso") {
    ((state.matCurso = ev.target.value), render());
    return;
  }
  if (ev.target.id === "tecPickSearch") {
    const el = $("#tecPickList");
    if (el) el.innerHTML = tecPickListHTML(state.cards.filter(isCurso), ev.target.value);
    return;
  }
  if (ev.target.id === "tecFilaPickSearch") {
    const el = $("#tecFilaPickList");
    if (el) el.innerHTML = tecFilaPickListHTML(state.tecnico.filter((f) => !f.cardId), ev.target.value);
    return;
  }
  if (
    ev.target.dataset &&
    ev.target.dataset.tecId &&
    ev.target.tagName === "INPUT" &&
    (ev.target.type === "text" || ev.target.type === "date")
  ) {
    (applyTecField(ev.target.dataset.tecId, ev.target.dataset.tecField, ev.target.value),
      ev.target.type === "date" && ev.target.classList.toggle("vacia", !ev.target.value));
    return;
  }
  if (ev.target.dataset && ev.target.dataset.eduId && ev.target.tagName === "INPUT" && ev.target.type === "text") {
    applyEduField(ev.target.dataset.eduId, ev.target.dataset.eduField, ev.target.value);
    return;
  }
  const val = ev.target.dataset.filter;
  if (val) {
    state.filters[val] = ev.target.value;
    // render() y no renderView(): el contenedor de la barra lo dibuja la vista
    // pero lo LLENA renderFilters(), que corre después. Con renderView() solo,
    // el <div id="filters"> nace vacío y el buscador desaparece de la pantalla
    // apenas escribís la primera letra.
    val === "texto" && render();
    return;
  }
  const val2 = ev.target.dataset.field;
  if (val2) {
    const val3 = current();
    if (val3) {
      applyField(val3, val2, ev.target);
      if (val2 === "titulo" && state.view !== "cursos") {
      }
    }
  }
}),
  document.addEventListener(
    "blur",
    (ev) => {
      if (ev.target && ev.target.dataset && ev.target.dataset.field === "titulo" && !ev.target.value.trim()) {
        const tarjeta11 = current();
        if (tarjeta11) {
          ((ev.target.value = "Sin título"), (tarjeta11.titulo = "Sin título"), touch());
          flash("El título no puede quedar vacío", true);
        }
      }
      // Al salir del campo (no mientras se tipea, para no pelearle al
      // datalist): si lo escrito matchea una categoría ya existente salvo
      // mayúsculas/espacios, se pisa por la versión canónica — evita terminar
      // con "Cajas" y "cajas " como si fueran dos categorías distintas.
      if (ev.target && ev.target.dataset && ev.target.dataset.tecField === "categoria") {
        // Primero contra Moodle (que también entiende los nombres viejos:
        // «Frescos 1» pasa a «Frescos I»), después contra las ya usadas.
        const escrito = ev.target.value.trim(),
          clave = escrito.toLowerCase(),
          moodle = categoriaMoodle(escrito),
          canonica =
            (moodle && moodle !== escrito && moodle) ||
            (clave && !moodle && tecCategoriasUsadas().find((c) => c.toLowerCase() === clave && c !== escrito));
        if (canonica) {
          const fila = state.tecnico.find((f) => f.id === ev.target.dataset.tecId);
          if (fila) ((ev.target.value = canonica), (fila.categoria = canonica), touchTecnico());
        }
      }
      if (ev.target && ev.target.dataset && ev.target.dataset.chktpl) {
        const items = ev.target.value
          .split("\n")
          .map((t) => t.trim())
          .filter(Boolean);
        setChecklistOverride(ev.target.dataset.chktpl, items);
      }
    },
    true,
  ),
  document.addEventListener("change", (ev) => {
    const accion = ev.target.dataset && ev.target.dataset.action;
    if (accion === "cal:mes-sel" || accion === "cal:anio-sel") {
      const base = state.calCursor || new Date(),
        mes = accion === "cal:mes-sel" ? +ev.target.value : base.getMonth(),
        anio = accion === "cal:anio-sel" ? +ev.target.value : base.getFullYear();
      // Día 1: saltar de "31 de enero" a febrero con el día puesto daría marzo.
      ((state.calCursor = new Date(anio, mes, 1)), render());
      return;
    }
    if (accion === "tec:orden-sel") {
      const [campoOrd, dirOrd] = (ev.target.value || "").split("|");
      ((state.tecOrden = campoOrd || ""), (state.tecOrdenDir = dirOrd === "-1" ? -1 : 1), render());
      return;
    }
    // Marcar o desmarcar una tarjeta para el lote. No redibuja la lista: la
    // barra se refresca sola y la tarjeta cambia de clase en el lugar, así se
    // pueden marcar diez seguidas sin que la pantalla se arme de nuevo abajo
    // del dedo.
    if (ev.target.dataset && ev.target.dataset.tecSel) {
      const tarjSel = ev.target.closest(".tct");
      (tecSelToggle(ev.target.dataset.tecSel, ev.target.checked),
        tarjSel && tarjSel.classList.toggle("marcada", ev.target.checked),
        tecSelSync());
      return;
    }
    if (ev.target.id === "tecSelDiseno") {
      const filasDis = tecSelFilas(),
        disenoSel = ev.target.value;
      if (!disenoSel || !filasDis.length) return;
      (filasDis.forEach((f) => (f.diseno = disenoSel)),
        touchTecnico(),
        renderTecList(),
        flash("✓ Diseño " + disenoSel + " en " + filasDis.length));
      return;
    }
    if (ev.target.dataset && ev.target.dataset.tecCol) {
      // Solo la tabla, no la barra: redibujar la barra cerraría el popover y
      // habría que reabrirlo para cada columna.
      (tecColToggle(ev.target.dataset.tecCol), tecColsBadgeSync(), renderTecList());
      return;
    }
    // Un valor marcado o desmarcado en el embudo de una columna. Se redibuja
    // la tabla y el encabezado, pero NO el embudo: quien está eligiendo tres
    // valores los elige de corrido, sin que la lista se le arme de nuevo abajo
    // del dedo. Los contadores de al lado sí se refrescan.
    if (ev.target.dataset && ev.target.dataset.tecFv !== undefined) {
      const campoFv = ev.target.dataset.campo;
      (tecColFiltroToggle(campoFv, ev.target.dataset.tecFv),
        renderTecList(),
        tecFiltBtnSync(campoFv),
        tecFiltPopSync(campoFv));
      return;
    }
    // La fecha que se pone desde Revisión: se guarda y la fila desaparece de
    // la lista, que es lo que hace que la pantalla se vacíe sola a medida que
    // se arregla. Por eso redibuja la vista entera y no solo la tabla.
    // La fecha de publicación cargada desde Revisión, sin pasar por la grilla.
    if (ev.target.dataset && ev.target.dataset.valPub) {
      const filaPub = state.tecnico.find((f) => f.id === ev.target.dataset.valPub);
      if (filaPub && ev.target.value) {
        ((filaPub.publicacion = ev.target.value),
          (filaPub.publicacionDesconocida = false),
          touchTecnico(),
          render(),
          flash("✓ Fecha puesta"));
      }
      return;
    }
    if (ev.target.dataset && ev.target.dataset.valFin) {
      const tarjetaFin = state.cards.find((c) => c.id === ev.target.dataset.valFin);
      if (tarjetaFin && ev.target.value) {
        ((tarjetaFin.fin = ev.target.value), touch(), render(), flash("✓ Fecha puesta"));
      }
      return;
    }
    if (ev.target.dataset && ev.target.dataset.tecId) {
      const value = ev.target.type === "checkbox" ? ev.target.checked : ev.target.value;
      (applyTecField(ev.target.dataset.tecId, ev.target.dataset.tecField, value),
        ev.target.type === "date" && ev.target.classList.toggle("vacia", !ev.target.value));
      // En "Qué falta" el tilde mueve el curso de banda y cambia la cuenta de
      // arriba, así que hay que redibujar o la pantalla queda mintiendo. En la
      // lista el renglón se queda donde está y solo cambian su canto y el
      // avance de la categoría: eso se toca a mano.
      if (ev.target.type === "checkbox" && TEC_CHKS.includes(ev.target.dataset.tecField)) {
        state.tecSubView === "falta" ? renderTecList() : tecFilaSync(ev.target.dataset.tecId);
      }
      return;
    }
    if (ev.target.dataset && ev.target.dataset.eduId) {
      applyEduField(ev.target.dataset.eduId, ev.target.dataset.eduField, ev.target.value);
      return;
    }
    if (ev.target.id === "vincAdd") {
      const tarjeta10 = current(),
        val0 = ev.target.value;
      if (tarjeta10 && val0) {
        ((tarjeta10.vinculos = tarjeta10.vinculos || []),
          !tarjeta10.vinculos.includes(val0) && tarjeta10.vinculos.push(val0),
          touch(),
          renderPanel());
      }
      return;
    }
    const val2 = ev.target.dataset.filter;
    if (val2) {
      // El buscador del tablero NO se atiende acá: ya lo atiende "input", que
      // es lo que corresponde para escribir. Atenderlo también en "change" es
      // lo que lo rompía, y de una forma que no se adivina leyendo:
      //
      // al re-renderizar la vista, el <input> enfocado se va del documento con
      // un valor sin confirmar; el navegador le dispara "change" justo al
      // sacarlo; ese change llamaba a render() EN EL MEDIO del innerHTML que lo
      // estaba borrando, y el reemplazo se caía a la mitad con NotFoundError.
      // La vista quedaba a medio dibujar y el foco en el body: por eso se podía
      // escribir una sola letra por vez.
      if (val2 === "texto") return;
      ((state.filters[val2] = ev.target.value), render());
      return;
    }
    const val3 = ev.target.dataset.control;
    if (val3) {
      ((state[val3] = ev.target.value), render());
      return;
    }
    const val4 = ev.target.dataset.set;
    if (val4) {
      applySetting(val4, ev.target.type === "checkbox" ? ev.target.checked : ev.target.value);
      return;
    }
    const val5 = ev.target.dataset.field;
    if (val5) {
      const val6 = current();
      if (val6) {
        applyField(val6, val5, ev.target);
        // Los inputs de fecha nativos disparan "change" más de una vez
        // mientras se completa el valor (por ej. al tipear cada dígito del
        // año): si renderPanel() reconstruye el <input> en el medio, el
        // usuario pierde el foco y no puede terminar de elegir el año.
        if (val5 === "inicio" || val5 === "fin") render();
        else if (STRUCTURAL.includes(val5)) (renderPanel(), render());
        else render();
      }
    }
  }),
  document.addEventListener("dragstart", (ev) => {
    // La fila de quienes llevan la tarjeta: mismo gesto que el checklist.
    const elEq = ev.target.closest(".eqo-grip");
    if (elEq) {
      const fila = elEq.closest(".eqo-i");
      ((state.dragEq = fila.dataset.persona), fila.classList.add("drag"));
      try {
        (ev.dataTransfer.setDragImage(fila, 20, fila.offsetHeight / 2), (ev.dataTransfer.effectAllowed = "move"));
      } catch (err4) {}
      return;
    }
    // El checklist va primero: la manija vive dentro del panel y no se pisa
    // con las tarjetas del tablero.
    const elChk = ev.target.closest(".chk-grip");
    if (elChk) {
      const fila = elChk.closest(".chk");
      ((state.dragChk = fila.dataset.chk), fila.classList.add("drag"));
      try {
        // Se arrastra la fila entera, no la manija sola: de lo contrario el
        // fantasma es un puntito y no se entiende qué se está moviendo.
        (ev.dataTransfer.setDragImage(fila, 20, fila.offsetHeight / 2),
          (ev.dataTransfer.effectAllowed = "move"));
      } catch (err3) {}
      return;
    }
    const el = ev.target.closest(".kcard, .pb-fila");
    if (el) {
      ((state.dragId = el.dataset.id), el.classList.add("drag"));
      try {
        ev.dataTransfer.effectAllowed = "move";
      } catch (err5) {}
      return;
    }
    const el2 = ev.target.closest(".cal-bar");
    if (el2) {
      ((state.dragCal = el2.dataset.id), el2.classList.add("drag"));
      try {
        ev.dataTransfer.effectAllowed = "move";
      } catch (err) {}
      return;
    }
    const el3 = ev.target.closest(".tl-bar");
    if (el3) {
      ((state.dragTl = el3.dataset.id), el3.classList.add("drag"));
      try {
        ev.dataTransfer.effectAllowed = "move";
      } catch (err2) {}
    }
  }),
  document.addEventListener("dragend", (ev) => {
    (document.querySelectorAll(".eqo-i.drag, .eqo-i.eqo-antes, .eqo-i.eqo-despues").forEach((f) =>
      f.classList.remove("drag", "eqo-antes", "eqo-despues"),
    ),
      (state.dragEq = null));
    (document.querySelectorAll(".chk.drag").forEach((f) => f.classList.remove("drag")),
      limpiarMarcasChk(),
      (state.dragChk = null));
    const el = ev.target.closest(".kcard, .pb-fila");
    if (el) el.classList.remove("drag");
    (marcarDestinoOrden(null), (state.dragId = null));
    const el2 = ev.target.closest(".cal-bar");
    if (el2) el2.classList.remove("drag");
    const el3 = ev.target.closest(".tl-bar");
    if (el3) el3.classList.remove("drag");
    (document.querySelectorAll(".kcol-body.drop").forEach((el4) => el4.classList.remove("drop")),
      document.querySelectorAll(".cwd.cwd-drop").forEach((el4) => el4.classList.remove("cwd-drop")),
      document.querySelectorAll(".tl-canvas.drop").forEach((el4) => el4.classList.remove("drop")),
      (state.dragCal = null),
      (state.dragTl = null));
  }),
  document.addEventListener("dragover", (ev) => {
    if (state.dragEq) {
      const fila = ev.target.closest(".eqo-i");
      if (fila && fila.dataset.persona !== state.dragEq) {
        ev.preventDefault();
        const caja = fila.getBoundingClientRect(),
          antes = ev.clientY < caja.top + caja.height / 2;
        (document.querySelectorAll(".eqo-antes, .eqo-despues").forEach((f) => f.classList.remove("eqo-antes", "eqo-despues")),
          fila.classList.add(antes ? "eqo-antes" : "eqo-despues"));
      }
      return;
    }
    if (state.dragChk) {
      const fila = ev.target.closest(".chk");
      if (fila && fila.dataset.chk !== state.dragChk) {
        ev.preventDefault();
        // Mitad de arriba: cae antes; mitad de abajo: cae después. Es la
        // convención de cualquier lista reordenable y evita tener que apuntar
        // a una línea de 2px.
        const caja = fila.getBoundingClientRect(),
          antes = ev.clientY < caja.top + caja.height / 2;
        (limpiarMarcasChk(), fila.classList.add(antes ? "chk-antes" : "chk-despues"));
      }
      return;
    }
    if (state.dragId) {
      const dest = destinoOrden(ev.clientX, ev.clientY, ev.target);
      if (dest) {
        ev.preventDefault();
        const col = ev.target.closest(".kcol-body");
        (document.querySelectorAll(".kcol-body.drop").forEach((c) => c !== col && c.classList.remove("drop")),
          col && col.classList.add("drop"),
          marcarDestinoOrden(dest));
        return;
      }
    }
    if (state.dragCal) {
      const el2 = ev.target.closest(".cwd");
      if (el2) {
        (ev.preventDefault(), el2.classList.add("cwd-drop"));
        return;
      }
    }
    if (state.dragTl) {
      const el3 = ev.target.closest(".tl-canvas");
      el3 && (ev.preventDefault(), el3.classList.add("drop"));
    }
  }),
  document.addEventListener("dragleave", (ev) => {
    const el = ev.target.closest(".kcol-body");
    if (el) el.classList.remove("drop");
    const el2 = ev.target.closest(".cwd");
    if (el2) el2.classList.remove("cwd-drop");
    const el3 = ev.target.closest(".tl-canvas");
    if (el3) el3.classList.remove("drop");
  }),
  document.addEventListener("drop", (ev) => {
    if (state.dragEq) {
      const fila = ev.target.closest(".eqo-i"),
        tarjeta = current();
      if (fila && tarjeta && fila.dataset.persona !== state.dragEq) {
        ev.preventDefault();
        const caja = fila.getBoundingClientRect(),
          antes = ev.clientY < caja.top + caja.height / 2,
          lista = equipoDe(tarjeta).filter((x) => x !== state.dragEq);
        lista.splice(lista.indexOf(fila.dataset.persona) + (antes ? 0 : 1), 0, state.dragEq);
        (ponerEquipo(tarjeta, lista), touch(), renderPanel(), render());
      }
      state.dragEq = null;
      return;
    }
    if (state.dragChk) {
      const fila = ev.target.closest(".chk");
      if (fila && fila.dataset.chk !== state.dragChk) {
        ev.preventDefault();
        const caja = fila.getBoundingClientRect();
        moverChecklist(state.dragChk, fila.dataset.chk, ev.clientY < caja.top + caja.height / 2);
      }
      ((state.dragChk = null), limpiarMarcasChk());
      return;
    }
    if (state.dragId) {
      const dest = destinoOrden(ev.clientX, ev.clientY, ev.target);
      if (dest) {
        ev.preventDefault();
        ordenarTarjeta(state.dragId, dest.estado, dest.ref, dest.despues);
        ((state.dragId = null), marcarDestinoOrden(null), render());
        return;
      }
    }
    const el3 = ev.target.closest(".cwd");
    if (el3 && state.dragCal) {
      (ev.preventDefault(), rescheduleCard(state.dragCal, el3.dataset.iso), (state.dragCal = null));
      return;
    }
    const el = ev.target.closest(".tl-canvas");
    if (el && state.dragTl) {
      ev.preventDefault();
      const caja = el.getBoundingClientRect(),
        n = parseInt(el.dataset.tldays, 10) || 1,
        val = Math.max(0, Math.min(caja.width, (ev.clientX || 0) - caja.left)),
        n2 = caja.width ? Math.round((val / caja.width) * (n - 1)) : 0,
        iso = isoOf(addDays(parseISO(el.dataset.tlstart), n2));
      (rescheduleCard(state.dragTl, iso), (state.dragTl = null));
    }
  }));
// ===== Arrastrar con el dedo =====
// El arrastre del tablero estaba armado con drag-and-drop de HTML5, que en
// pantallas táctiles sencillamente no existe: en una tablet o un celular la
// tarjeta no se levanta nunca, por más que uno insista. Esto lo resuelve con
// eventos de puntero, que sí funcionan en los dos mundos.
//
// El mouse se deja como estaba a propósito. El arrastre nativo da el fantasma
// del sistema, el cursor correcto y el autoscroll gratis; reimplementarlo
// para todos sería cambiar algo que funciona por algo que habría que volver
// a probar entero.
//
// La espera antes de levantar la tarjeta no es un capricho: sin ella, el
// gesto de scrollear la columna se llevaría puesta la primera tarjeta que el
// dedo toque.
const TAP_ESPERA_MS = 320,
  TAP_TOLERANCIA = 12,
  TAP_BORDE = 56,
  TAP_PASO = 14;
let tapDrag = null;
function tapDragLimpiar() {
  if (!tapDrag) return;
  (tapDrag.reloj && clearTimeout(tapDrag.reloj),
    tapDrag.clon && tapDrag.clon.remove(),
    tapDrag.el && tapDrag.el.classList.remove("drag"),
    document.querySelectorAll(".kcol-body.drop").forEach((c) => c.classList.remove("drop")),
    marcarDestinoOrden(null),
    document.body.classList.remove("tap-drag"));
  tapDrag = null;
}
// La tarjeta que sigue al dedo es una copia: la original se queda en su lugar
// atenuada, así se ve de dónde salió y a la columna no le cambia el alto en
// medio del gesto.
function tapDragLevantar() {
  if (!tapDrag || tapDrag.activo) return;
  const caja = tapDrag.el.getBoundingClientRect(),
    clon = tapDrag.el.cloneNode(true);
  (clon.classList.add("kcard-clon"),
    (clon.style.width = caja.width + "px"),
    (clon.style.left = caja.left + "px"),
    (clon.style.top = caja.top + "px"),
    document.body.appendChild(clon));
  ((tapDrag.clon = clon),
    (tapDrag.dx = tapDrag.x0 - caja.left),
    (tapDrag.dy = tapDrag.y0 - caja.top),
    (tapDrag.activo = true),
    tapDrag.el.classList.add("drag"),
    document.body.classList.add("tap-drag"));
  // Un toquecito para avisar que la tarjeta ya está levantada; sin esto no
  // hay forma de saber cuándo terminó la espera.
  try {
    navigator.vibrate && navigator.vibrate(12);
  } catch (e) {}
}
// Con el dedo sobre una tarjeta no se ve el tablero entero, así que acercarse
// al borde corre la vista. Sin esto, en un celular solo se podría soltar en
// la columna que ya estaba a la vista, que es casi lo mismo que no poder
// mover nada.
function tapDragArrimar(x, y) {
  const tablero = document.querySelector(".kanban");
  if (tablero) {
    if (x < tablero.getBoundingClientRect().left + TAP_BORDE) tablero.scrollLeft -= TAP_PASO;
    else if (x > tablero.getBoundingClientRect().right - TAP_BORDE) tablero.scrollLeft += TAP_PASO;
  }
  if (y < TAP_BORDE) window.scrollBy(0, -TAP_PASO);
  else if (y > window.innerHeight - TAP_BORDE) window.scrollBy(0, TAP_PASO);
}
function tapDragColumna(x, y) {
  const abajo = document.elementFromPoint(x, y);
  return abajo ? abajo.closest(".kcol-body") : null;
}
(document.addEventListener("pointerdown", (ev) => {
  // El mouse sigue por el camino nativo.
  if (ev.pointerType === "mouse" || !ev.isPrimary) return;
  const el = ev.target.closest && ev.target.closest(".kcard, .pb-fila");
  // Los botones de acción rápida de la tarjeta se tocan, no se arrastran.
  if (!el || ev.target.closest("button") || ev.target.closest("input,textarea,select")) return;
  tapDragLimpiar();
  tapDrag = {
    id: el.dataset.id,
    el: el,
    x0: ev.clientX,
    y0: ev.clientY,
    activo: false,
    movio: false,
    clon: null,
    reloj: setTimeout(tapDragLevantar, TAP_ESPERA_MS),
  };
}),
  document.addEventListener("pointermove", (ev) => {
    if (!tapDrag || !ev.isPrimary) return;
    if (!tapDrag.activo) {
      // Se movió antes de que la tarjeta se levantara: era un scroll.
      if (Math.abs(ev.clientX - tapDrag.x0) > TAP_TOLERANCIA || Math.abs(ev.clientY - tapDrag.y0) > TAP_TOLERANCIA)
        tapDragLimpiar();
      return;
    }
    tapDrag.movio = true;
    ((tapDrag.clon.style.left = ev.clientX - tapDrag.dx + "px"),
      (tapDrag.clon.style.top = ev.clientY - tapDrag.dy + "px"));
    const col = tapDragColumna(ev.clientX, ev.clientY);
    (document.querySelectorAll(".kcol-body.drop").forEach((c) => c !== col && c.classList.remove("drop")),
      col && col.classList.add("drop"),
      marcarDestinoOrden(destinoOrden(ev.clientX, ev.clientY)));
    tapDragArrimar(ev.clientX, ev.clientY);
  }),
  // touchmove hace falta aparte y sin passive: es el único que puede frenar
  // el scroll de la página mientras la tarjeta va en el aire.
  document.addEventListener(
    "touchmove",
    (ev) => {
      if (tapDrag && tapDrag.activo) ev.preventDefault();
    },
    { passive: false },
  ),
  document.addEventListener("pointerup", (ev) => {
    if (!tapDrag || !ev.isPrimary) return;
    const suelto = tapDrag.activo ? destinoOrden(ev.clientX, ev.clientY) : null,
      id = tapDrag.id,
      arrastro = tapDrag.activo && tapDrag.movio;
    tapDragLimpiar();
    if (suelto && ordenarTarjeta(id, suelto.estado, suelto.ref, suelto.despues)) render();
    // Soltar la tarjeta no puede además abrir el panel: el toque termina en
    // un click sintético que hay que comerse una sola vez.
    if (arrastro) {
      const comer = (e) => (e.stopPropagation(), e.preventDefault());
      document.addEventListener("click", comer, { capture: true, once: true });
      setTimeout(() => document.removeEventListener("click", comer, true), 400);
    }
  }),
  document.addEventListener("pointercancel", tapDragLimpiar));
// ===== Reordenar el checklist =====
// El orden del checklist es información: son los pasos de un trabajo, y hasta
// ahora quedaba fijo al orden de carga. Se mueve arrastrando la manija o con
// Alt+↑/↓ desde el texto — lo segundo es más rápido para correr un ítem un
// lugar y además deja hacerlo sin mouse.
function limpiarMarcasChk() {
  document
    .querySelectorAll(".chk-antes,.chk-despues")
    .forEach((f) => f.classList.remove("chk-antes", "chk-despues"));
}
function moverChecklist(idOrigen, idDestino, antes) {
  const tarjeta = current();
  if (!tarjeta || !tarjeta.checklist) return;
  const desde = tarjeta.checklist.findIndex((i) => i.id === idOrigen);
  if (desde < 0) return;
  const [item] = tarjeta.checklist.splice(desde, 1);
  // El índice del destino se busca DESPUÉS de sacar el ítem: si se calculara
  // antes, mover hacia abajo lo dejaría siempre un lugar corrido.
  let hasta = tarjeta.checklist.findIndex((i) => i.id === idDestino);
  if (hasta < 0) hasta = tarjeta.checklist.length;
  else if (!antes) hasta++;
  (tarjeta.checklist.splice(hasta, 0, item), touch(), renderPanel());
}
// Corrimiento de a un lugar, para el teclado. Devuelve si se pudo mover, para
// no consumir la tecla cuando el ítem ya está en la punta.
function correrChecklist(id, paso) {
  const tarjeta = current();
  if (!tarjeta || !tarjeta.checklist) return false;
  const desde = tarjeta.checklist.findIndex((i) => i.id === id),
    hasta = desde + paso;
  if (desde < 0 || hasta < 0 || hasta >= tarjeta.checklist.length) return false;
  const [item] = tarjeta.checklist.splice(desde, 1);
  (tarjeta.checklist.splice(hasta, 0, item), touch(), renderPanel());
  // Se devuelve el foco al mismo ítem, que ahora está en otra fila: sin esto
  // no se pueden encadenar varios Alt+flecha seguidos.
  const campo = $('.chk-text[data-field="cl:' + id + '"]');
  if (campo) (campo.focus(), campo.setSelectionRange(campo.value.length, campo.value.length));
  return true;
}
function rescheduleCard(arg, iso) {
  const tarjeta = state.cards.find((tarjeta2) => tarjeta2.id === arg);
  if (!tarjeta || !iso) return;
  const val = tarjeta.inicio || tarjeta.fin,
    val2 = tarjeta.fin || tarjeta.inicio,
    n = val && val2 ? Math.max(0, daysBetween(val, val2)) : 0;
  ((tarjeta.inicio = iso),
    (tarjeta.fin = isoOf(addDays(parseISO(iso), n))),
    logAct(tarjeta, "reprogramada a " + fmtShort(iso)),
    touch(),
    render(),
    flash(
      "📅 “" + tarjeta.titulo + "” → " + fmtShort(tarjeta.inicio) + (n ? " – " + fmtShort(tarjeta.fin) : ""),
    ));
}
function copyCardLink(arg) {
  if (!arg) return;
  const txt = location.origin + location.pathname + "#card=" + encodeURIComponent(arg.id),
    fn = () => flash("🔗 Enlace copiado"),
    fn2 = (txt2) => {
      try {
        const el = document.createElement("textarea");
        ((el.value = txt2),
          (el.style.cssText = "position:fixed;opacity:0"),
          document.body.appendChild(el),
          el.select(),
          document.execCommand("copy"),
          el.remove(),
          fn());
      } catch (err) {
        flash("No pude copiar — copialo de la barra del navegador", true);
      }
    };
  if (navigator.clipboard && navigator.clipboard.writeText)
    navigator.clipboard
      .writeText(txt)
      .then(fn)
      ["catch"](() => fn2(txt));
  else fn2(txt);
}
function pushRecent(id2) {
  if (!id2) return;
  state.recent = [id2, ...(state.recent || []).filter((arg) => arg !== id2)].slice(0, 8);
}
(document.addEventListener("click", (ev) => {
  const el = $("#userMenu");
  if (el && !el.classList.contains("hidden")) {
    if (
      !ev.target.closest('[data-action="menu:toggle"]') &&
      (!ev.target.closest("#userMenu") || ev.target.closest(".menu-item"))
    )
      el.classList.add("hidden");
  }
  const elFiltros = $("#filtrosPop");
  if (elFiltros && !elFiltros.classList.contains("hidden") && !ev.target.closest(".filt-pop-wrap"))
    elFiltros.classList.add("hidden");
  const elCols = $("#tecColsPop");
  if (elCols && !elCols.classList.contains("hidden") && !ev.target.closest(".filt-pop-wrap"))
    elCols.classList.add("hidden");
  // El embudo de columna vive colgado del <body> (ver tecFiltPopAbrir), así
  // que se cierra por su cuenta: cualquier clic que no sea adentro del
  // popover ni en el propio ▾ lo saca.
  if ($("#tecFiltPop") && !ev.target.closest("#tecFiltPop") && !ev.target.closest('[data-action="tec:filtcol"]'))
    tecFiltPopCerrar();
  if ($("#pendPop") && !$("#pendPop").classList.contains("hidden") && !ev.target.closest(".pend-launcher")) pendAlternar(false);
  document.querySelectorAll(".panel-menu-wrap.open").forEach((wrap) => {
    if (!wrap.contains(ev.target)) wrap.classList.remove("open");
  });
}),
  document.addEventListener("keydown", (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && (ev.key === "k" || ev.key === "K")) {
      (ev.preventDefault(), openPalette());
      return;
    }
    if ($("#cmdkInput")) {
      if (ev.key === "ArrowDown") {
        (ev.preventDefault(), paletteMove(1));
        return;
      }
      if (ev.key === "ArrowUp") {
        (ev.preventDefault(), paletteMove(-1));
        return;
      }
      if (ev.key === "Enter") {
        const el = document.querySelector(".cmdk-item.sel") || document.querySelector(".cmdk-item");
        el && (ev.preventDefault(), el.click());
        return;
      }
    }
    if (ev.key === "Escape") {
      const el2 = $("#userMenu");
      if (el2 && !el2.classList.contains("hidden")) {
        el2.classList.add("hidden");
        return;
      }
      if ($("#tecFiltPop")) {
        tecFiltPopCerrar();
        return;
      }
      for (const sel of ["#filtrosPop", "#tecColsPop", "#pendPop", "#cotofracePop"]) {
        const pop = $(sel);
        if (pop && !pop.classList.contains("hidden")) {
          pop.classList.add("hidden");
          return;
        }
      }
      if (!$("#modal").classList.contains("hidden")) closeModal();
      else {
        if ($("#panel").classList.contains("open")) closePanel();
      }
    }
    // Alt + ← / → recorre las tarjetas del Planner con el panel abierto. Alt
    // solo: las flechas peladas mueven el cursor adentro de un campo, y
    // Alt+↑/↓ ya reordena el checklist.
    if (ev.altKey && (ev.key === "ArrowLeft" || ev.key === "ArrowRight") && state.selectedId) {
      (ev.preventDefault(), panelMover(ev.key === "ArrowRight" ? 1 : -1));
      return;
    }
    if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey) && ev.target.id === "cmtInput") {
      (ev.preventDefault(), addComment());
      return;
    }
    if (ev.key === "Enter" && (ev.target.id === "gateMail" || ev.target.id === "gatePassInput")) {
      (ev.preventDefault(), gateTry());
      return;
    }
    if (ev.key === "Enter" && ev.target.dataset && ev.target.dataset.quickadd) {
      ev.preventDefault();
      const val = ev.target.dataset.quickadd,
        txt = (ev.target.value || "").trim();
      if (txt) {
        const tarjeta = crearTarjetaUI("libre", txt);
        ((tarjeta.estado = val), logAct(tarjeta, "creada"), state.cards.push(tarjeta), touch(), render());
        const el3 = document.querySelector('[data-quickadd="' + val + '"]');
        if (el3) el3.focus();
      }
    }
    // Alt+↑/↓ desde el texto de un ítem lo corre un lugar, sin soltar el
    // teclado ni tener que apuntar con el mouse a la manija de arrastre.
    if (
      ev.altKey &&
      (ev.key === "ArrowUp" || ev.key === "ArrowDown") &&
      ev.target.dataset &&
      ev.target.dataset.field &&
      ev.target.dataset.field.indexOf("cl:") === 0
    ) {
      const idActual0 = ev.target.dataset.field.slice(3);
      if (correrChecklist(idActual0, ev.key === "ArrowUp" ? -1 : 1)) ev.preventDefault();
      return;
    }
    // Enter en un ítem del checklist confirma el texto tipeado y abre uno
    // nuevo con el foco puesto, para cargar varios sin soltar el teclado.
    if (
      ev.key === "Enter" &&
      ev.target.dataset &&
      ev.target.dataset.field &&
      ev.target.dataset.field.indexOf("cl:") === 0
    ) {
      ev.preventDefault();
      const tarjeta2 = current();
      if (tarjeta2) {
        const idActual = ev.target.dataset.field.slice(3),
          hallado = (tarjeta2.checklist || []).find((arg) => arg.id === idActual);
        if (hallado) hallado.text = ev.target.value;
        const nuevoItem = {
          id: uid(),
          text: "",
          done: false,
        };
        (tarjeta2.checklist.push(nuevoItem), touch(), renderPanel());
        const el4 = document.querySelector('[data-field="cl:' + nuevoItem.id + '"]');
        if (el4) el4.focus();
      }
    }
  }));
function calShift(n) {
  const fecha = state.calCursor;
  ((state.calCursor =
    state.calMode === "mes" ? new Date(fecha.getFullYear(), fecha.getMonth() + n, 1) : addDays(fecha, 7 * n)),
    render());
}
// Crear una tarjeta desde la pantalla. Es aparte de newCard(), que también usan
// la importación y las plantillas: acá se aplica lo que la persona tiene puesto
// delante.
//
// Si está viendo "Mis tareas" y crea una, la tarjeta es suya. Antes nacía sin
// responsable, o sea que el propio filtro que tenía puesto la escondía: se
// creaba bien, se guardaba bien, y no aparecía por ningún lado. Parecía que no
// se había creado.
function crearTarjetaUI(tipo, titulo, extra) {
  const tarjeta = newCard(tipo, titulo, extra);
  if (state.mis && state.userId && !tarjeta.responsable) tarjeta.responsable = state.userId;
  return tarjeta;
}
function doCreate() {
  const txt = ($("#nuevoTitulo").value || "").trim() || "Sin título",
    tarjeta = crearTarjetaUI(state.draftTipo, txt);
  (logAct(tarjeta, "creada"), state.cards.push(tarjeta), touch(), closeModal());
  if (state.view === "mapa") state.view = "kanban";
  (render(), openDetail(tarjeta.id));
}
function doIngest() {
  const ingestReplace = $("#ingestReplace") && $("#ingestReplace").checked;
  let val3;
  try {
    let val = $("#ingestText")
      .value.trim()
      .replace(/^const\s+CURSOS\s*=\s*/, "")
      .replace(/;?\s*$/, "");
    val3 = JSON.parse(val);
  } catch (err) {
    flash("⚠ JSON inválido: " + err.message, true);
    return;
  }
  if (!Array.isArray(val3)) {
    flash("⚠ Esperaba un array", true);
    return;
  }
  const val2 = ingestCatalogo(val3, {
    replace: ingestReplace,
  });
  (touch(),
    closeModal(),
    (state.view = "cursos"),
    render(),
    flash("◎ " + val2 + " curso(s) ingresados como activos"));
}
function doSaveTpl() {
  const tarjeta = current(),
    txt = ($("#tplName").value || "").trim();
  if (!txt) {
    flash("Poné un nombre", true);
    return;
  }
  const txt2 = "tpl-" + txt.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  ((state.customTpl[txt2] = {
    nombre: txt,
    fases: [],
    checklist: (tarjeta.checklist || []).map((arg) => arg.text),
  }),
    touch(),
    closeModal(),
    flash("🧩 Plantilla “" + txt + "” guardada"));
}
function doDup(id) {
  const tarjeta2 = id ? state.cards.find((c) => c.id === id) : current();
  if (!tarjeta2) return;
  const tarjeta = JSON.parse(JSON.stringify(tarjeta2));
  ((tarjeta.id = uid()),
    (tarjeta.titulo = tarjeta2.titulo + " (copia)"),
    (tarjeta.publicado = false),
    // Es una tarjeta nueva para Reportería aunque venga de una copia: nace
    // hoy y todavía no se publicó, sin heredar las fechas del original.
    (tarjeta.creadoEl = todayISO()),
    (tarjeta.publicadoEl = null),
    tarjeta.checklist.forEach((item) => (item.id = uid())),
    (tarjeta.fases || []).forEach((arg) => (arg.id = uid())),
    // La portada está en el mapa de fotos, indexada por id: la copia tiene id
    // nuevo, así que hay que copiarla también o queda sin imagen.
    state.fotos[tarjeta2.id] && ((state.fotos[tarjeta.id] = state.fotos[tarjeta2.id]), (fotosPendientes = true)),
    state.cards.push(tarjeta),
    touch(),
    flash("⧉ Tarjeta duplicada"),
    id ? render() : (openDetail(tarjeta.id), render()));
}
function asignarme(id) {
  if (!state.userId) {
    flash("Entrá con tu nombre del equipo para asignarte", true);
    return;
  }
  const tarjeta = state.cards.find((c) => c.id === id);
  if (!tarjeta) return;
  if (equipoDe(tarjeta).includes(state.userId)) return flash("Ya estás en esta tarjeta", true);
  ponerEquipo(tarjeta, [...equipoDe(tarjeta), state.userId]);
  const pos = posicionEn(tarjeta, state.userId);
  (touch(), render(), flash(pos === 1 ? "⚡ La tenés en acción" : "🙋 Te sumaste: esperando para hacer (" + pos + "º)"));
}
function doDelete(id) {
  const tarjeta = id ? state.cards.find((c) => c.id === id) : current();
  if (!tarjeta) return;
  confirmar("¿Eliminar “" + tarjeta.titulo + "”?", () => {
    const eraSeleccionada = tarjeta.id === state.selectedId;
    (dropCardsWithUndo([tarjeta.id]), eraSeleccionada ? closePanel() : render());
  });
}
// Snackbar de "Deshacer" para el último borrado: guarda una copia completa
// de las tarjetas justo antes de tirarlas, y las repone si nadie tocó nada
// más en el medio.
let _ultimoBorrado = null,
  _undoTimer = null;
function dropCardsWithUndo(ids) {
  const snap = ids
    .map((id) => state.cards.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => JSON.parse(JSON.stringify(c)));
  if (!snap.length) return;
  (dropCards(ids), touch());
  ((_ultimoBorrado = snap), clearTimeout(_undoTimer), mostrarUndo(snap.length));
  _undoTimer = setTimeout(() => {
    ((_ultimoBorrado = null), ocultarUndo());
  }, 6000);
}
function undoBorrado() {
  if (!_ultimoBorrado) return;
  (_ultimoBorrado.forEach((c) => {
    (delete state.deleted[c.id], state.cards.push(c));
  }),
    (_ultimoBorrado = null),
    clearTimeout(_undoTimer),
    ocultarUndo(),
    touch(),
    render(),
    flash("↩ Restaurada"));
}
function mostrarUndo(cantidad) {
  let el = $("#undoBar");
  (!el &&
    ((el = document.createElement("div")), (el.id = "undoBar"), (el.className = "snackbar"),
    document.body.appendChild(el)),
    (el.innerHTML =
      "<span>" +
      (cantidad > 1 ? cantidad + " tarjetas eliminadas" : "Tarjeta eliminada") +
      '</span><button class="btn btn-sm" data-action="undo:del">↩ Deshacer</button>'),
    el.classList.add("show"));
}
function ocultarUndo() {
  const el = $("#undoBar");
  if (el) el.classList.remove("show");
}
// Edición rápida: un mini-modal con solo responsable/prioridad/fecha fin,
// para no tener que abrir el panel completo por un cambio de un campo.
function openQEdit(id) {
  const tarjeta = state.cards.find((c) => c.id === id);
  if (!tarjeta) return;
  openModal(
    '<h2 style="font-size:16px">✎ Edición rápida</h2><div class="sub-t">' +
      esc(tarjeta.titulo) +
      // Mover una tarjeta de columna se hacía SOLO arrastrando, y arrastrar no
      // existe en pantallas táctiles ni funciona igual en todos los teclados y
      // trackpads. Acá la columna se elige de una lista: el mismo resultado,
      // sin depender de que el arrastre ande.
      '</div><div class="fld"><label>Columna del tablero</label><select id="qeEstado">' +
      ESTADOS.map(
        (estado) =>
          '<option value="' +
          estado.id +
          '"' +
          (tarjeta.estado === estado.id ? " selected" : "") +
          ">" +
          esc(estado.nombre) +
          "</option>",
      ).join("") +
      '</select></div><div class="fld-row"><div class="fld"><label>Prioridad</label><select id="qePrio"><option value="normal" ' +
      (tarjeta.prioridad === "normal" ? "selected" : "") +
      '>Normal</option><option value="alta" ' +
      (tarjeta.prioridad === "alta" ? "selected" : "") +
      '>Alta</option></select></div><div class="fld"><label>Fecha fin</label><input type="date" id="qeFin" value="' +
      (tarjeta.fin || "") +
      '"></div></div><div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="qedit:save" data-id="' +
      id +
      '">Guardar</button></div>',
  );
}
// Botón "volver arriba": el Mapa y el Planner pueden crecer mucho (80+
// tarjetas, columnas largas) y la app no tiene un scroll propio por
// sección — es el documento entero el que se desplaza.
(function initGoTop() {
  const el = document.createElement("button");
  ((el.id = "goTop"), (el.className = "gotop"), (el.title = "Volver arriba"), (el.setAttribute("aria-label", "Volver arriba")), (el.innerHTML = "↑"));
  document.addEventListener("click", (ev) => {
    if (ev.target.closest("#goTop")) window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(el));
  if (document.readyState !== "loading") document.body.appendChild(el);
  window.addEventListener(
    "scroll",
    () => {
      el.classList.toggle("show", window.scrollY > 480);
    },
    { passive: true },
  );
})();
function toggleTheme() {
  const el = document.documentElement;
  el.dataset.theme = el.dataset.theme === "dark" ? "light" : "dark";
  const el2 = $("#themeBtn");
  if (el2) el2.innerHTML = el.dataset.theme === "dark" ? ICONOS.sol : ICONOS.luna;
}
// Pantalla de corte cuando no se pudo leer el backend. Es preferible que la
// app no se pueda usar a que se pueda usar en falso.
let errorConexion = null;
function mostrarPantallaSinConexion(err) {
  errorConexion = err || errorConexion;
  const copias = readBackups(),
    ultima = copias && copias[0];
  ($("#view") || document.body).innerHTML =
    '<div class="empty" style="max-width:560px;margin:40px auto;text-align:left">' +
    '<h2 style="margin:0 0 10px">No pude conectarme al tablero del equipo</h2>' +
    "<p>Los datos están en Supabase y ahora mismo no responde, así que no puedo mostrarte " +
    "el tablero real. No te muestro uno de ejemplo para que no trabajes sobre algo que " +
    "después no se guarda.</p>" +
    "<p><b>Qué suele ser:</b> el proyecto de Supabase quedó pausado por inactividad (pasa " +
    "en el plan gratuito), la clave cambió, o se cayó la conexión.</p>" +
    (ultima
      ? "<p>Tenés una copia local de " +
        esc(relTime(ultima.ts)) +
        " con " +
        (ultima.tarjetas || 0) +
        " tarjetas. No se pierde: sigue guardada en este navegador.</p>"
      : "") +
    // Cuando el backend se cae por un rato largo (una cuota agotada, por
    // ejemplo) "reintentar" no alcanza: hace falta poder sacar los datos de acá
    // y poder seguir trabajando igual. Las dos salidas van en la misma
    // pantalla, que es donde la persona está parada cuando lo necesita.
    '<p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn primary" data-action="reintentar:conexion">Reintentar</button>' +
    (ultima
      ? '<button class="btn" data-action="local:bajar">⬇ Bajar mi copia (JSON)</button>' +
        '<button class="btn" data-action="local:trabajar">✎ Trabajar sin conexión</button>'
      : "") +
    "</p>" +
    (ultima
      ? '<p style="font-size:12px;opacity:.75;margin-top:2px">"Trabajar sin conexión" abre el tablero con esa copia y guarda todo en esta computadora. El equipo no ve esos cambios hasta que el backend vuelva y los subas.</p>'
      : "") +
    '<p style="margin-top:14px;font-size:12px;opacity:.7">Detalle técnico: ' +
    esc(String((err && err.message) || err)) +
    "</p></div>";
  // La pantalla de ingreso se esconde: sin backend no hay clave que validar
  // (el hash vive en el documento que no se pudo leer), así que dejarla puesta
  // solo tapa los botones de "bajar mi copia" y "trabajar sin conexión" — y
  // quedarse afuera de la propia copia local es peor que una barrera que, sin
  // datos que mostrar, no protege nada.
  ($("#gate") && $("#gate").classList.add("hidden"),
    $("#filters") && ($("#filters").innerHTML = ""),
    (state.ready = false));
}
// Abre el tablero con la copia local y corta todo trato con el backend hasta
// que la persona decida subir. Es el mismo camino que "restaurar una copia",
// pero sin escribir nada afuera.
function entrarModoLocal(copia) {
  let doc;
  try {
    doc = JSON.parse(copia.doc);
  } catch (e) {
    flash("La copia local está dañada", true);
    return;
  }
  ((modoLocal = true),
    (state.cards = doc.cards || []),
    (state.customTpl = doc.templates || {}),
    (state.deleted = doc.deleted || {}));
  aplicarSectores(doc.sectores);
  (Array.isArray(doc.team) && doc.team.length && ((TEAM.length = 0), doc.team.forEach((m) => TEAM.push(m))),
    aplicarPerfilesDe(doc),
    doc.agenda && typeof doc.agenda === "object" && (state.agenda = doc.agenda),
    typeof doc.appPassHash === "string" && (state.appPassHash = doc.appPassHash));
  // Técnico y Edu Point solo están en las copias hechas desde esta versión en
  // adelante; en una copia vieja no vienen y las grillas quedan vacías, que es
  // preferible a mostrar la semilla del Excel como si fueran sus datos.
  try {
    if (copia.tecnico) state.tecnico = JSON.parse(copia.tecnico).tecnico || [];
    if (copia.edu) state.eduArchivo = JSON.parse(copia.edu).eduArchivo || [];
  } catch (e) {}
  (ensureFraseDay(),
    ensureTeam(),
    injectSectorStyles(),
    prepararGate(),
    rememberFingerprints(state.cards),
    (state.connOk = true),
    (state.saveError = false),
    (state.ready = true),
    (state.view = "kanban"),
    render(),
    showBanner(),
    flash("✎ Trabajando sin conexión — se guarda en esta computadora"));
}
// Sale del modo local: intenta escribir TODO lo que se hizo al backend. Si
// funciona, se recarga para volver al flujo normal; si no, se sigue como
// estaba y no se pierde nada.
async function subirTrabajoLocal() {
  flash("Subiendo…");
  try {
    (sacarFotosDeLasTarjetas(), await Store.save(docSnapshotFotos(), false, FOTOS_FILA));
    await Store.save(docSnapshotTecnico(), false, TEC_FILA);
    await Store.save(docSnapshotEduArchivo(), false, EDU_FILA);
    await Store.save(docSnapshot());
    ((modoLocal = false), flash("✅ Subido — vuelve el trabajo compartido"));
    setTimeout(() => location.reload(), 900);
  } catch (err) {
    flash("El backend sigue sin responder. Seguís trabajando local, no se perdió nada.", true);
  }
}
function showBanner() {
  const val = Store.mode();
  let val2;
  if (modoLocal)
    val2 =
      '<div class="note warn">✎ <b>Trabajando sin conexión.</b> Todo se guarda en esta computadora; el equipo todavía no lo ve. ' +
      '<button class="btn btn-sm" data-action="local:subir" style="margin-left:6px">Subir al backend</button></div>';
  else if (val === "supabase")
    val2 =
      '<div class="note" style="background:var(--ok-soft);border-color:color-mix(in srgb, var(--ok) 40%, transparent);color:var(--ok-tx)">🟢 <b>Equipo conectado</b> Lo que carga cada uno lo ven todos. <span id="syncAgo" class="sync-ago"></span></div>';
  else {
    if (val === "error")
      val2 =
        '<div class="note warn">🔴 <b>Sin conexión al backend.</b> Revisá las claves en <code>BACKEND</code> y recargá. No se guardan cambios para no pisar datos del equipo.</div>';
    else {
      if (val === "memoria")
        val2 =
          '<div class="note warn">⚠ <b>Modo demo (memoria):</b> no hay backend compartido acá; los cambios no se comparten ni persisten al recargar.</div>';
      else
        val2 = '<div class="note">🔗 Persistencia compartida activa — lo que cargás lo ve el equipo.</div>';
    }
  }
  // El aviso de "tu mail no está en el equipo" va acá y no en Inicio: es un
  // problema de la cuenta, y tiene que verse en cualquier vista.
  ($("#banner").innerHTML = sinEquipoAvisoHTML() + val2), updateSyncAgo();
}
function updateSyncAgo() {
  const el = $("#syncAgo");
  if (el && state.lastSyncTs) el.textContent = "· sincronizado " + relTime(state.lastSyncTs);
}
setInterval(updateSyncAgo, 1000);
let flashT = null;
function flash(txt, flag) {
  clearTimeout(flashT);
  let flash2 = $("#flash");
  (!flash2 &&
    ((flash2 = document.createElement("div")),
    (flash2.id = "flash"),
    (flash2.style.cssText =
      "position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:90;padding:11px 20px;border-radius:999px;font-size:13px;font-weight:600;box-shadow:var(--shadow-lg);pointer-events:none"),
    document.body.appendChild(flash2)),
    (flash2.style.background = flag ? "var(--bad)" : "var(--coto-navy)"),
    (flash2.style.color = "#fff"),
    (flash2.textContent = txt),
    (flash2.style.opacity = "1"),
    (flash2.hidden = false),
    (flashT = setTimeout(() => {
      ((flash2.style.opacity = "0"), (flash2.hidden = true));
    }, 2600)));
}
// La pantalla de ingreso ya no muestra al equipo: con la base cerrada, quién
// lo integra recién se sabe después de entrar. Lo que sí se recuerda es el
// último mail usado en esta computadora, para no tipearlo todos los días.
const MAIL_KEY = "cf.ultimoMail";
document.addEventListener("submit", (ev) => {
  if (ev.target && ev.target.id === "gateForm") (ev.preventDefault(), gateTry());
});
document.addEventListener("click", (ev) => {
  if (ev.target && ev.target.closest && ev.target.closest("#gateOtra")) (ev.preventDefault(), gateOtraCuenta());
});
function prepararGate() {
  const elMail = $("#gateMail");
  if (!elMail) return;
  try {
    const previo = localStorage.getItem(MAIL_KEY);
    if (previo && !elMail.value) elMail.value = previo;
  } catch (e) {}
  const elPass = $("#gatePassInput");
  ((previoVacio(elMail) ? elMail : elPass) || elMail).focus();
}
function previoVacio(el) {
  return !el.value;
}
// La pantalla de ingreso tiene dos caras. Con el permiso de esta computadora
// todavía vigente alcanza el clic —no tiene sentido pedir de nuevo una
// contraseña que el navegador va a autocompletar igual—; sin permiso, o
// pasadas las 12 h, se pide completa.
let gateVuelta = false;
function gateModo(viva) {
  gateVuelta = !!(viva && sesion && sesion.email);
  const elMail = $("#gateMail"),
    elPass = $("#gatePassInput"),
    elOtra = $("#gateOtra"),
    elSub = $("#gateSub");
  if (elPass) {
    ((elPass.hidden = gateVuelta), (elPass.disabled = gateVuelta));
    if (gateVuelta) elPass.value = "";
  }
  if (elMail) {
    ((elMail.readOnly = gateVuelta), elMail.classList.toggle("fijo", gateVuelta));
    if (gateVuelta) elMail.value = sesion.email;
  }
  if (elOtra) elOtra.hidden = !gateVuelta;
  if (elSub)
    elSub.textContent = gateVuelta
      ? "Ya entraste en esta computadora. Tocá Entrar para abrir el tablero."
      : "COTO Aprendizaje e-Learning. Entrá con tu cuenta.";
  const foco = gateVuelta ? $("#gateForm button[type=submit]") : previoVacio(elMail) ? elMail : elPass;
  if (foco) foco.focus();
}
// "Entrar con otra cuenta": suelta el permiso de esta computadora y vuelve a
// pedir mail y contraseña. Es además la forma de sacar de acá a quien haya
// quedado conectado en una máquina que no es suya.
function gateOtraCuenta() {
  (anularPermiso(), guardarSesion(null), gateAviso(""));
  // El campo se vacía: si alguien viene a entrar con OTRA cuenta, dejarle el
  // mail de la anterior escrito es hacerle borrarlo a mano.
  const elMail = $("#gateMail");
  if (elMail) elMail.value = "";
  gateModo(false);
}
function gateAviso(txt, tipo) {
  const el = $("#gateMsg");
  if (!el) return;
  ((el.textContent = txt || ""), (el.hidden = !txt), el.classList.toggle("mal", tipo !== "ok"));
}
function gateOcupado(flag) {
  const form = $("#gateForm");
  if (form) form.classList.toggle("ocupado", !!flag);
  const btn = form && form.querySelector("button");
  if (btn) ((btn.disabled = !!flag), (btn.textContent = flag ? "Entrando…" : "Entrar"));
}
// Los mensajes de Supabase vienen en inglés y de sistema. Nadie del equipo
// tiene por qué leer "Invalid login credentials".
function mensajeDeIngreso(err) {
  const txt = String((err && err.message) || "").toLowerCase();
  if (/invalid login|invalid_credentials|bad_credentials/.test(txt))
    return "Ese mail o esa contraseña no coinciden. Fijate que el mail sea el mismo con el que te crearon la cuenta.";
  if (/email not confirmed|not_confirmed/.test(txt))
    return "La cuenta existe pero está sin confirmar. Pedile a quien administra que la confirme desde Supabase.";
  if (/rate|too many/.test(txt)) return "Demasiados intentos seguidos. Esperá un minuto y probá de nuevo.";
  if (/failed to fetch|networkerror/.test(txt)) return "No pude conectarme. Fijate que tengas internet y probá de nuevo.";
  return "No pude entrar: " + ((err && err.message) || "error desconocido");
}
function enterAs(value, id) {
  if (!value) {
    flash("Decinos quién sos 🙂", true);
    return;
  }
  ((state.user = value), $("#gate").classList.add("hidden"));
  // Por id cuando se sabe (el nombre ahora lo elige cada uno y puede cambiar).
  const hallado =
    (id && TEAM.find((miembro) => miembro.id === id)) ||
    TEAM.find((miembro) => miembro.nombre.toLowerCase() === value.toLowerCase());
  const avatarChip = hallado
    ? avatarHTML(hallado.id)
    : '<span class="avatar" style="background:var(--coto-blue)">' + value.slice(0, 1).toUpperCase() + "</span>";
  ((state.userId = hallado ? hallado.id : null),
    aplicarPermisos(),
    ($("#userChip").innerHTML =
      avatarChip + '<span class="uc-nombre">' + esc(value) + '</span><span class="uc-flecha">▾</span>'));
  // Quién sos, arriba del menú: el nombre, tu rol en el equipo (o el mail con
  // el que entraste, si no figurás) y el distintivo de admin cuando
  // corresponde. Antes el menú no decía en ningún lado con qué cuenta estabas
  // trabajando.
  const elYo = $("#menuYo"),
    bajada = (hallado && (hallado.rol || hallado.email)) || state.mailSinEquipo || "";
  if (elYo)
    elYo.innerHTML =
      avatarChip +
      '<span class="menu-yo-tx"><b>' +
      esc(value) +
      "</b>" +
      (bajada ? "<i>" + esc(bajada) + "</i>" : "") +
      "</span>" +
      (esAdmin() ? '<span class="menu-yo-rol">admin</span>' : "");
  try {
    const val = (location.hash || "").match(/card=([^&]+)/);
    if (val) {
      const val2 = decodeURIComponent(val[1]);
      if (state.cards.some((tarjeta) => tarjeta.id === val2)) setTimeout(() => openDetail(val2), 60);
    }
  } catch (err) {}
}

async function gateTry() {
  if (gateVuelta) {
    // Se revalida igual antes de abrir: entre que apareció la pantalla y se
    // apretó el botón pudieron pasar horas, y el permiso puede haber vencido.
    gateOcupado(true);
    if (await sesionValida()) {
      try {
        await arrancarApp();
      } catch (err) {
        (console.error(err), gateAviso("Entraste bien, pero no pude cargar el tablero. Probá recargar la página."));
      }
      gateOcupado(false);
      return;
    }
    (gateOcupado(false), gateModo(false), gateAviso("Tu sesión venció. Poné tu contraseña para volver a entrar."));
    return;
  }
  const elMail = $("#gateMail"),
    elPass = $("#gatePassInput"),
    email = ((elMail && elMail.value) || "").trim().toLowerCase(),
    clave = (elPass && elPass.value) || "";
  if (!email || !clave) {
    gateAviso("Poné tu mail y tu contraseña.");
    return;
  }
  (gateAviso(""), gateOcupado(true));
  try {
    await ingresar(email, clave);
  } catch (err) {
    (gateOcupado(false), gateAviso(mensajeDeIngreso(err)));
    if (elPass) ((elPass.value = ""), elPass.focus());
    return;
  }
  if (elPass) elPass.value = "";
  try {
    localStorage.setItem(MAIL_KEY, email);
  } catch (e) {}
  try {
    await arrancarApp();
  } catch (err) {
    (console.error(err), gateAviso("Entraste bien, pero no pude cargar el tablero. Probá recargar la página."));
  }
  gateOcupado(false);
}
// Quién es, del equipo, la persona que acaba de entrar. El cruce es por mail:
// el mismo que se carga en Ajustes → Equipo. Si no coincide con nadie, no se
// entra: antes de esto cualquier nombre tipeado servía, y una persona sin
// registrar quedaba como un fantasma sin color ni tareas.
function entrarConSesion() {
  if (!useSupabase()) return (enterAs(state.user || "Equipo"), true);
  const email = (sesion && sesion.email) || "",
    miembro = TEAM.find((m) => String(m.email || "").trim().toLowerCase() === email);
  if (miembro) return (state.mailSinEquipo = "", enterAs(miembro.nombre, miembro.id), true);
  // Sin coincidencia NO se bloquea el paso. Entrar ya requirió una cuenta
  // válida: eso es lo que protege los datos. El cruce con el equipo solo
  // decide de quién es el color y las tareas, y hacerlo obligatorio dejaría a
  // todo el equipo afuera por un mail mal tipeado en Ajustes — incluida la
  // persona que tendría que corregirlo. Se entra, y se avisa fuerte.
  state.mailSinEquipo = email;
  return (enterAs(email.split("@")[0] || email), true);
}

function relTime(ts2) {
  if (!ts2) return "";
  const val = Math.floor((Date.now() - ts2) / 1000);
  if (val < 60) return "recién";
  if (val < 3600) return "hace " + Math.floor(val / 60) + " min";
  if (val < 86400) return "hace " + Math.floor(val / 3600) + " h";
  const val2 = Math.floor(val / 86400);
  if (val2 === 1) return "ayer";
  if (val2 < 7) return "hace " + val2 + " días";
  return new Date(ts2).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
  });
}
function logAct(val, txt) {
  if (!val) return;
  ((val.actividad = val.actividad || []),
    val.actividad.push({
      ts: Date.now(),
      autor: state.user || "sistema",
      texto: txt,
    }));
  if (val.actividad.length > 60) val.actividad = val.actividad.slice(-60);
}
// Cuántos mensajes se dibujan sin desplegar. El hilo tiene alto propio y
// scrollea, así que el tope es para no armar cien globos de una en una
// tarjeta con años de conversación; lo anterior está a un clic, arriba de
// todo, donde se espera encontrarlo en un chat.
const MSG_A_LA_VISTA = 12;
let msgTodos = false;
// El autor se guarda por NOMBRE (es lo que se ve), así que para pintarle su
// color hay que ir a buscarlo al equipo. Si no está —alguien que ya no
// trabaja acá—, el mensaje igual se muestra: borrarle la cara a un mensaje
// viejo no lo hace más claro.
function miembroPorNombre(nombre) {
  return TEAM.find((m) => (m.nombre || "").toLowerCase() === String(nombre || "").toLowerCase());
}
// Un mensaje, con forma de globo de chat. Lo que el equipo pidió: "algo más
// parecido a un grupo de wasap". Los míos van a la derecha en azul COTO, los
// del resto a la izquierda; dos seguidos de la misma persona en el mismo rato
// se pegan y no repiten nombre ni carita, que es lo que hace que una
// conversación se lea como una conversación y no como un registro.
const MSG_PEGADO_MS = 5 * 60 * 1000;
// 24 horas a propósito: "16:18" son cinco caracteres que entran en el hueco
// que el globo le reserva; "04:18 p. m." son once y se monta arriba del texto.
function msgHora(ts) {
  return new Date(ts || 0).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
}
// El separador de día: "Hoy", "Ayer" o la fecha. Sin esto, un mensaje de hace
// tres semanas y uno de esta mañana se leen pegados como si fueran la misma
// charla.
function msgDiaLabel(ts) {
  const iso = isoOf(new Date(ts || 0)),
    hoy = isoOf(new Date()),
    ayer = isoOf(addDays(new Date(), -1));
  if (iso === hoy) return "Hoy";
  if (iso === ayer) return "Ayer";
  return new Date(ts || 0).toLocaleDateString("es-AR", { day: "numeric", month: "long" });
}
function mensajeHTML(msg, anterior) {
  const quien = miembroPorNombre(msg.autor),
    mio = !!state.user && msg.autor === state.user,
    inicial = String(msg.autor || "?").slice(0, 1).toUpperCase(),
    color = quien ? quien.color : "var(--line)",
    tinta = quien ? contrasteSobre(quien.color) : "var(--ink-soft)",
    pegado =
      !!anterior &&
      anterior.autor === msg.autor &&
      Math.abs((msg.ts || 0) - (anterior.ts || 0)) < MSG_PEGADO_MS &&
      isoOf(new Date(anterior.ts || 0)) === isoOf(new Date(msg.ts || 0));
  return (
    '<div class="msg' +
    (mio ? " mio" : "") +
    (pegado ? " pegado" : "") +
    '">' +
    (pegado
      ? '<span class="avatar sm hueco"></span>'
      : '<span class="avatar sm" style="background:' +
        esc(color) +
        ";color:" +
        esc(tinta) +
        '" title="' +
        esc(msg.autor) +
        '">' +
        esc(inicial) +
        "</span>") +
    '<div class="burbuja">' +
    (pegado || mio ? "" : '<div class="msg-quien" style="color:' + esc(color) + '">' + esc(msg.autor) + "</div>") +
    '<div class="msg-t">' +
    mentionize(msg.texto) +
    '</div><span class="msg-hora" title="' +
    esc(relTime(msg.ts)) +
    '">' +
    msgHora(msg.ts) +
    "</span></div></div>"
  );
}
function mensajesHTML(tarjeta) {
  // Del más viejo al más nuevo, como se lee una conversación. El hilo tiene
  // alto fijo y scrollea: el equipo pidió los mensajes bien a mano pero
  // también que no se coman la tarjeta entera.
  const todos = (tarjeta.comentarios || []).slice().sort((a, b) => (a.ts || 0) - (b.ts || 0)),
    ocultos = Math.max(0, todos.length - MSG_A_LA_VISTA),
    visibles = msgTodos ? todos : todos.slice(-MSG_A_LA_VISTA);
  let hilo = "",
    dia = "",
    anterior = null;
  visibles.forEach((msg) => {
    const suDia = isoOf(new Date(msg.ts || 0));
    if (suDia !== dia) {
      ((hilo += '<div class="msg-dia"><span>' + esc(msgDiaLabel(msg.ts)) + "</span></div>"), (dia = suDia), (anterior = null));
    }
    ((hilo += mensajeHTML(msg, anterior)), (anterior = msg));
  });
  return (
    '<details class="acc sec-acc" data-acc="mensajes" open><summary class="sub">Mensajes' +
    (todos.length ? " · " + todos.length : "") +
    '<span class="ring"></span><span class="acc-ar" title="Abrir o cerrar esta sección">▸</span></summary>\n        <div class="acc-body">' +
    (todos.length
      ? '<div class="msg-hilo" id="msgHilo">' +
        (ocultos && !msgTodos
          ? '<button class="msg-mas" data-action="msg:todos">Ver los ' + ocultos + " anteriores</button>"
          : "") +
        hilo +
        "</div>"
      : "") +
    // El campo para escribir va abajo del hilo, como en cualquier chat.
    '<div class="msg-nuevo"><textarea id="cmtInput" rows="1" placeholder="Dejale un mensaje al equipo… @nombre para mencionar"></textarea>' +
    '<button class="btn btn-sm btn-primary" data-action="cmt:add" title="Ctrl + Enter">Enviar</button></div>' +
    '<div class="msg-tip">Ctrl + Enter para enviar</div>' +
    "\n  </div></details>"
  );
}
// El hilo arranca abajo de todo, en el último mensaje: es lo que se viene a
// leer, y con alto fijo el de arriba no sirve de nada.
function msgHiloAlFinal() {
  const hilo = $("#msgHilo");
  if (hilo) hilo.scrollTop = hilo.scrollHeight;
}
function addComment() {
  const val = current();
  if (!val) return;
  const campo = $("#cmtInput"),
    txt = ((campo && campo.value) || "").trim();
  if (!txt) return;
  ((val.comentarios = val.comentarios || []),
    val.comentarios.push({
      id: uid(),
      autor: state.user || "—",
      texto: txt,
      ts: Date.now(),
    }),
    // Ya no se anota "comentó" en Actividad: el mensaje ES el registro, con su
    // autor y su hora. Anotarlo dos veces llenaba el historial del sistema de
    // líneas que no decían nada.
    touch(),
    (msgTodos = false),
    renderPanel(),
    msgHiloAlFinal());
  const campo2 = $("#cmtInput");
  if (campo2) campo2.focus();
}
function shiftISO(inicio, arg) {
  if (!inicio) return inicio;
  const fecha = parseISO(inicio);
  if (arg === "semanal") fecha.setDate(fecha.getDate() + 7);
  else {
    if (arg === "mensual") fecha.setMonth(fecha.getMonth() + 1);
    else {
      if (arg === "trimestral") fecha.setMonth(fecha.getMonth() + 3);
    }
  }
  return isoOf(fecha);
}
function recurrar(val) {
  const tarjeta = JSON.parse(JSON.stringify(val));
  return (
    (tarjeta.id = uid()),
    (tarjeta.estado = "pendiente"),
    (tarjeta.publicado = false),
    (tarjeta.creadoEl = todayISO()),
    (tarjeta.publicadoEl = null),
    (tarjeta.enActualizacion = false),
    (tarjeta.comentarios = []),
    (tarjeta.actividad = []),
    (tarjeta.inicio = shiftISO(val.inicio, val.recurrencia)),
    (tarjeta.fin = shiftISO(val.fin, val.recurrencia)),
    (tarjeta.checklist || []).forEach((arg) => {
      ((arg.id = uid()), (arg.done = false));
    }),
    (tarjeta.fases || []).forEach((arg) => {
      ((arg.id = uid()),
        (arg.inicio = shiftISO(arg.inicio, val.recurrencia)),
        (arg.fin = shiftISO(arg.fin, val.recurrencia)),
        (arg.tareas || []).forEach((arg2) => {
          ((arg2.id = uid()), (arg2.done = false), (arg2.fecha = shiftISO(arg2.fecha, val.recurrencia)));
        }));
    }),
    logAct(tarjeta, "instancia recurrente generada"),
    logAct(val, "generó próxima instancia"),
    state.cards.push(tarjeta),
    touch(),
    tarjeta
  );
}
// Sin tildes y en minúscula: nadie escribe "Salón" ni "Técnico" con el acento
// cuando está buscando rápido, y hasta ahora eso no encontraba nada.
function norm(txt) {
  return String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
function paletteCommands() {
  const fn = (txt, txt2, txt3) => ({
    t: txt,
    d: "Saltar a la sección",
    ic: "→",
    act: "view",
    arg: txt2,
    kw: txt3,
  });
  const sub = (txt, txt2, txt3) => ({
    t: txt,
    d: "Saltar a la solapa",
    ic: "→",
    act: "tecsub",
    arg: txt2,
    kw: txt3,
  });
  return [
    fn("Inicio", "inicio", "home panel principal resumen dashboard kpi indicadores carga"),
    fn("Planner en columnas", "kanban", "planner tablero kanban tareas estados"),
    fn("Planner en lista", "plannerb", "planner b etapas filas abajo arriba"),
    fn("Mapa del área", "mapa", "cursos edu points apps bases inventario"),
    fn("Seguimiento técnico", "tecnico", "tecnico grilla excel categorias cursos scorm moodle mail portada mosaico"),
    // Las solapas de Técnico también se buscan: el trabajo del área está en
    // "Qué falta" y en "Revisión", y llegar ahí obligaba a entrar a Técnico y
    // recién entonces ver que existían.
    sub("Técnico · Qué falta", "falta", "que falta pendiente portada mosaico evaluacion textos fechas prioridad"),
    sub("Técnico · Métodos de matriculación", "matri", "matriculacion inscripcion reglas cohorte perfil legajo"),
    sub("Técnico · Revisión", "revision", "revision validar duplicados sueltos vincular errores datos"),
    fn("Reportes", "reportes", "reportes reporteria metricas publicaciones sector revision graficos"),
    {
      t: "Nueva tarjeta",
      d: "Crear una tarjeta",
      ic: "＋",
      act: "do",
      arg: "nuevo:open",
      kw: "nueva crear add tarjeta",
    },
    {
      t: "Mi semana",
      d: "Tu foco: lo tuyo por vencer",
      ic: "📅",
      act: "do",
      arg: "misemana:open",
      kw: "mi semana foco personal vencimientos",
    },
    {
      t: "Imprimir / PDF",
      d: "Imprimir la vista actual",
      ic: "🖨️",
      act: "do",
      arg: "app:print",
      kw: "imprimir pdf reporte exportar",
    },
    {
      t: "Mis tareas",
      d: "Filtrar lo asignado a mí",
      ic: "★",
      act: "do",
      arg: "mis:toggle",
      kw: "mis filtro asignado",
    },
    {
      t: "Carga del equipo",
      d: "Quién tiene más carga",
      ic: "👥",
      act: "do",
      arg: "carga:open",
      kw: "carga equipo reparto",
    },
    {
      t: "Alertas",
      d: "Vencimientos y avisos",
      ic: "🔔",
      act: "do",
      arg: "notif:open",
      kw: "alertas vencidas avisos",
    },
    {
      t: "Ajustes y datos",
      d: "Sectores, equipo, backup",
      ic: "⚙",
      act: "do",
      arg: "settings:open",
      kw: "ajustes config sectores backup",
      soloAdmin: true,
    },
    // Cada sección de Ajustes por su nombre: "sectores", "equipo" o "copias"
    // llevan directo adentro en vez de dejarte en la puerta.
    ...SET_SECS.map((sc) => ({
      t: "Ajustes · " + sc.label,
      d: sc.sub,
      ic: sc.icon,
      act: "act",
      arg: "settings:sec",
      id: sc.k,
      kw: "ajustes configuracion " + sc.label + " " + sc.sub,
      soloAdmin: true,
    })),
    {
      t: "Ayuda",
      d: "Funciones que cuestan de encontrar",
      ic: "❓",
      act: "do",
      arg: "help:open",
      kw: "ayuda faq como funciona atajos tips",
    },
    {
      t: "Cambiar tema",
      d: "Claro / oscuro",
      ic: "◐",
      act: "do",
      arg: "theme:toggle",
      kw: "tema oscuro claro dark light",
    },
  ];
}
function openPalette() {
  if (!$("#app") || $("#app").classList.contains("hidden")) return;
  (openModal(
    '<div class="cmdk">\n    <div class="cmdk-top">' +
      ICONOS.buscar +
      '<input id="cmdkInput" placeholder="Buscar en todo: tareas, cursos, archivos, personas, sectores…" autocomplete="off"><span class="kbd">esc</span></div>\n    <div class="cmdk-list" id="cmdkList"></div>\n    <div class="cmdk-foot"><span><span class="kbd">↑</span><span class="kbd">↓</span> moverse</span><span><span class="kbd">↵</span> abrir</span><span><span class="kbd">⌘K</span> abrir comando</span></div>\n  </div>',
  ),
    renderPalette(""),
    setTimeout(() => {
      const el = $("#cmdkInput");
      if (el) el.focus();
    }, 40));
}
function paletteCardItem(tarjeta) {
  return (
    '<button class="cmdk-item" data-action="palette:run" data-prun="card" data-id="' +
    tarjeta.id +
    '" data-cat="' +
    primaryCat(tarjeta) +
    '"><span class="cmdk-ic ic-cat">' +
    ((allTipos()[tarjeta.tipo] || {}).icon || "•") +
    '</span><span class="cmdk-tx"><b>' +
    esc(tarjeta.titulo) +
    "</b><i>" +
    esc((allTipos()[tarjeta.tipo] || {}).nombre || tarjeta.tipo) +
    '</i></span><span class="cmdk-go">↵</span></button>'
  );
}
// Una fila del buscador, para todo lo que no es una tarjeta.
function paletteItem(ic, titulo, detalle, prun, arg, id, cat) {
  return (
    '<button class="cmdk-item" data-action="palette:run" data-prun="' +
    prun +
    '" data-arg="' +
    esc(arg || "") +
    '" data-id="' +
    esc(id || "") +
    '"' +
    (cat ? ' data-cat="' + esc(cat) + '"' : "") +
    '><span class="cmdk-ic' +
    (cat ? " ic-cat" : "") +
    '">' +
    ic +
    '</span><span class="cmdk-tx"><b>' +
    esc(titulo) +
    "</b><i>" +
    esc(detalle) +
    '</i></span><span class="cmdk-go">↵</span></button>'
  );
}
function paletteGrupo(titulo, items, total) {
  if (!items.length) return "";
  return (
    '<div class="cmdk-group">' +
    esc(titulo) +
    (total > items.length ? ' <span class="cmdk-mas">' + items.length + " de " + total + "</span>" : "") +
    "</div>" +
    items.join("")
  );
}
function renderPalette(value) {
  const el = $("#cmdkList");
  if (!el) return;
  value = norm(value);
  const lista = paletteCommands().filter(
      (arg) => (!arg.soloAdmin || esAdmin()) && (!value || norm(arg.t + " " + arg.kw).includes(value)),
    ),
    // La tarjeta se encuentra por su título, su sector, quién la tiene y lo
    // que diga la nota: antes solo por título y sector, así que buscar a una
    // persona o una palabra de la descripción no traía nada.
    lista2 = value
      ? state.cards.filter((tarjeta) =>
          norm(
            tarjeta.titulo +
              " " +
              (tarjeta.sectores || []).map((arg) => sectorName(arg) || arg).join(" ") +
              " " +
              ((member(tarjeta.responsable) || {}).nombre || "") +
              " " +
              (tarjeta.notas || ""),
          ).includes(value),
        )
      : [],
    lista3 = value
      ? []
      : (state.recent || [])
          .map((arg) => state.cards.find((tarjeta) => tarjeta.id === arg))
          .filter(Boolean)
          .slice(0, 5);
  // Todo lo demás que vive en la app y hasta ahora no se podía buscar.
  const filasTec = value
      ? state.tecnico.filter((f) => norm(f.curso + " " + f.categoria + " " + f.diseno + " " + f.estado).includes(value))
      : [],
    archivosEdu = value
      ? state.eduArchivo.filter((r) => norm(r.nom + " " + r.sub + " " + eduCatDe(r)).includes(value))
      : [],
    gente = value ? TEAM.filter((m) => norm(m.nombre + " " + (m.email || "")).includes(value)) : [],
    sectores = value
      ? Object.keys(SECTORES).filter((k) => norm(SECTORES[k].nombre + " " + k).includes(value))
      : [];
  let txt = "";
  lista3.length && (txt += '<div class="cmdk-group">Recientes</div>' + lista3.map(paletteCardItem).join(""));
  lista.length &&
    (txt +=
      '<div class="cmdk-group">Ir a · Acciones</div>' +
      lista
        .map(
          (arg) =>
            '<button class="cmdk-item" data-action="palette:run" data-prun="' +
            arg.act +
            '" data-arg="' +
            esc(arg.arg) +
            '"><span class="cmdk-ic">' +
            arg.ic +
            '</span><span class="cmdk-tx"><b>' +
            esc(arg.t) +
            "</b><i>" +
            esc(arg.d) +
            '</i></span><span class="cmdk-go">↵</span></button>',
        )
        .join(""));
  txt += paletteGrupo("Tarjetas", lista2.slice(0, 6).map(paletteCardItem), lista2.length);
  txt += paletteGrupo(
    "Seguimiento técnico",
    filasTec
      .slice(0, 5)
      .map((f) =>
        paletteItem(
          "🔧",
          f.curso || "(sin nombre)",
          (f.categoria || "Sin categoría") + (f.diseno ? " · " + f.diseno : ""),
          "act",
          "tec:goto",
          f.id,
        ),
      ),
    filasTec.length,
  );
  txt += paletteGrupo(
    "Archivos de Edu Point",
    archivosEdu
      .slice(0, 5)
      .map((r) =>
        paletteItem("📎", r.nom || "(sin nombre)", eduCatDe(r) + (r.sub ? " · " + r.sub : ""), "act", "edu:goto", r.id),
      ),
    archivosEdu.length,
  );
  txt += paletteGrupo(
    "Equipo",
    gente.map((m) => paletteItem("👤", m.nombre, "Ver sus tareas en el Planner", "act", "carga:go", m.id)),
    gente.length,
  );
  txt += paletteGrupo(
    "Sectores",
    sectores.map((k) =>
      paletteItem("🎨", SECTORES[k].nombre, "Ver el Mapa de este sector", "act", "sector:ir", k, k),
    ),
    sectores.length,
  );
  if (!txt) txt = '<div class="cmdk-empty">Sin resultados para “' + esc(value) + "”</div>";
  el.innerHTML = txt;
  const el2 = el.querySelector(".cmdk-item");
  if (el2) el2.classList.add("sel");
}
// Lo que hace el buscador cuando el resultado no es una tarjeta ni una
// sección: una fila de Técnico, un archivo de Edu Point, una persona, un
// sector o una sección de Ajustes.
function paletteAccion(accion, id) {
  if (accion === "tec:goto") {
    const fila = state.tecnico.find((f) => f.id === id);
    if (!fila) return;
    ((state.tecFiltro = fila.curso),
      (state.tecSubView = "grilla"),
      (state.view = "tecnico"),
      closePanel(),
      pushNav(),
      render());
    resaltarFila('tr[data-tec-row="' + id + '"]');
    return;
  }
  if (accion === "edu:goto") {
    const recurso = state.eduArchivo.find((r) => r.id === id);
    if (!recurso) return;
    ((state.tecFiltro = ""),
      (state.tecCategoria = eduCatDe(recurso)),
      (state.tecSubView = "grilla"),
      (state.view = "tecnico"),
      closePanel(),
      pushNav(),
      render());
    resaltarFila('[data-edu-row="' + id + '"]', true);
    return;
  }
  if (accion === "carga:go") {
    ((state.filters.persona = id), (state.view = "kanban"), closePanel(), pushNav(), render());
    return;
  }
  if (accion === "sector:ir") {
    ((state.filters.sector = id), (state.mapaSec = "todos"), (state.view = "mapa"), closePanel(), pushNav(), render());
    return;
  }
  if (accion === "settings:sec") openSettings(id);
}
// Lleva la vista hasta la fila y la marca un segundo, que si no aparece en
// medio de una grilla de cien filas y hay que buscarla con el ojo.
function resaltarFila(selector, abrirBloque) {
  setTimeout(() => {
    const fila = document.querySelector(selector);
    if (!fila) return;
    // Los archivos de Edu Point cuelgan de un bloque plegado por categoría.
    if (abrirBloque) {
      const det = fila.closest("details");
      if (det) det.open = true;
    }
    (fila.scrollIntoView({ block: "center", behavior: "smooth" }), fila.classList.add("tec-flash"));
    setTimeout(() => fila.classList.remove("tec-flash"), 1600);
  }, 80);
}
function paletteMove(n) {
  const lista = [...document.querySelectorAll(".cmdk-item")];
  if (!lista.length) return;
  let val = lista.findIndex((el) => el.classList.contains("sel"));
  (lista.forEach((el) => el.classList.remove("sel")),
    (val = n > 0 ? (val + 1) % lista.length : (val - 1 + lista.length) % lista.length),
    lista[val].classList.add("sel"),
    lista[val].scrollIntoView({
      block: "nearest",
    }));
}
function confettiBurst(txt, txt2) {
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    if (!document.body) return;
    const lista = ["#006EA0", "#26B3E8", "#2E9E8F", "#E2A03F", "#8232C8", "#D8553F", "#1EAADC"];
    for (let i = 0; i < 20; i++) {
      const el = document.createElement("i");
      el.className = "confetti";
      const n = Math.random() * Math.PI * 2,
        txt3 = 46 + Math.random() * 78;
      ((el.style.cssText =
        "left:" +
        txt +
        "px;top:" +
        txt2 +
        "px;background:" +
        lista[i % lista.length] +
        ";--dx:" +
        ((Math.cos(n) * txt3) | 0) +
        "px;--dy:" +
        ((Math.sin(n) * txt3 + 70) | 0) +
        "px;--r:" +
        ((Math.random() * 420) | 0) +
        "deg;animation-delay:" +
        ((Math.random() * 80) | 0) +
        "ms"),
        document.body.appendChild(el),
        setTimeout(() => el.remove(), 1000));
    }
  } catch (err) {}
}
function computeAlerts() {
  const iso = todayISO(),
    iso2 = isoOf(addDays(new Date(), 3)),
    lista = [];
  (boardCards().forEach((arg) => {
    const val = arg.fin || arg.inicio;
    if (!val) return;
    // Una tarjeta terminada no está vencida ni por vencer, por más que su
    // fecha haya pasado. El resto de la app ya lo daba por sentado —lo dice
    // isOverdue()— pero acá la cuenta estaba hecha a mano y sin ese chequeo:
    // por eso la campana seguía marcando como pendientes cosas ya cerradas.
    if (arg.estado === "finalizado") return;
    // Las alertas son de cada uno: solo lo que tenés EN ACCIÓN (ver mine).
    // Antes avisaba de cualquier tarjeta del equipo, aunque no fuera tuya.
    if (state.userId && !mine(arg)) return;
    if (isOverdue(arg))
      lista.push({
        c: arg,
        kind: "bad",
        ic: "⚑",
        label: "Vencida",
        sub: "venció " + fmtShort(val),
        // Días de atraso (negativos) o que faltan: es lo que ordena la lista.
        // Sin esto las alertas salían en el orden en que estaban las tarjetas
        // en el tablero, o sea en ninguno: lo de hace tres meses quedaba
        // mezclado con lo que vence mañana.
        dias: daysBetween(iso, val),
      });
    else {
      if (val <= iso2)
        lista.push({
          c: arg,
          kind: "warn",
          ic: "⏳",
          label: "Vence pronto",
          sub: "para " + fmtShort(val),
          dias: daysBetween(iso, val),
        });
    }
  }),
    state.cards.forEach((tarjeta) => {
      // Una recurrente terminada sí avisa —de eso se trata, toca la próxima
      // vuelta—, pero una dada de baja no: ya no forma parte del trabajo.
      if (tarjeta.activo === false) return;
      // La recurrente cerrada no tiene a nadie en acción: avisa a quien la lleva.
      if (state.userId && equipoDe(tarjeta)[0] !== state.userId) return;
      if (tarjeta.recurrencia && tarjeta.recurrencia !== "none" && !isInventory(tarjeta)) {
        const val = tarjeta.fin || tarjeta.inicio;
        if (val && val <= iso)
          lista.push({
            c: tarjeta,
            kind: "rec",
            ic: "↻",
            label: "Recurrente",
            sub: "corresponde nueva instancia",
            dias: daysBetween(iso, val),
          });
      }
    }));
  const obj = {},
    orden = { bad: 0, warn: 1, rec: 2 };
  return lista
    .filter((arg) => {
      if (obj[arg.c.id]) return false;
      return ((obj[arg.c.id] = 1), true);
    })
    // Primero lo vencido, después lo que vence pronto, al final lo recurrente;
    // y dentro de cada grupo, lo más atrasado arriba. Lo de hace tres meses
    // importa más que lo de ayer, y lo de mañana más que lo del jueves.
    .sort((a, b) => orden[a.kind] - orden[b.kind] || (a.dias || 0) - (b.dias || 0));
}
// Las alertas se recalculan en vivo desde las tarjetas (no son un log
// guardado), así que "leídas" no las borra: solo las oculta hasta que
// algo cambie en esa tarjeta (nueva fecha, otro estado). Queda en este
// navegador (localStorage), no es un dato de equipo.
function alertaKey(recurso) {
  return recurso.c.id + "|" + recurso.kind + "|" + recurso.sub;
}
function alertasLeidas() {
  try {
    return new Set(JSON.parse(localStorage.getItem("cf.alertasLeidas") || "[]"));
  } catch (e) {
    return new Set();
  }
}
function marcarAlertasLeidas(claves) {
  try {
    const set = alertasLeidas();
    claves.forEach((clave) => set.add(clave));
    localStorage.setItem("cf.alertasLeidas", JSON.stringify([...set]));
  } catch (e) {}
}
function alertasSinLeer() {
  const leidas = alertasLeidas();
  return computeAlerts().filter((recurso) => !leidas.has(alertaKey(recurso)));
}
function updateBell() {
  const cantidad = alertasSinLeer().length;
  const el = $("#notifBadge");
  if (el && el.classList) {
    if (cantidad) ((el.textContent = cantidad), el.classList.remove("hidden"));
    else el.classList.add("hidden");
  }
  // Señal liviana además de la campana: se nota en la pestaña del navegador
  // aunque el equipo esté mirando otra ventana.
  document.title = cantidad ? "(" + cantidad + ") Cotonetes Forever" : "Cotonetes Forever";
}
// Cuánto hace que está vencida, en palabras. "venció el 12/05" no dice si
// eso fue anteayer o en marzo, que es lo único que decide qué se mira primero.
function notifAtraso(recurso) {
  const d = recurso.dias;
  if (typeof d !== "number") return "";
  if (recurso.kind === "warn") return d <= 0 ? "hoy" : d === 1 ? "mañana" : "en " + d + " días";
  const atraso = -d;
  if (atraso <= 0) return "hoy";
  if (atraso === 1) return "hace 1 día";
  if (atraso < 31) return "hace " + atraso + " días";
  const meses = Math.round(atraso / 30);
  return "hace " + meses + (meses === 1 ? " mes" : " meses");
}
// ===== El panel de alertas =====
// Tercera forma. Primero fue una lista de filas separadas por línea punteada,
// con el atraso y el responsable escritos como texto corrido: todo pesaba
// igual. Después la convertí en tarjetas con una franja de color, que ordenó
// pero seguía siendo una pila de cajas iguales, una abajo de la otra.
//
// El problema de fondo era otro: una alerta es una cosa que pasa EN EL
// TIEMPO —venció hace seis días, vence mañana—, y las dos versiones anteriores
// mostraban ese dato como una etiqueta más entre otras. Ahora el panel es una
// línea de tiempo: un riel vertical con un punto por alerta, el cuándo a la
// izquierda, y una marca de HOY cruzando donde termina lo atrasado y empieza
// lo que viene. De un vistazo se ve qué quedó atrás y cuánto.
const NOTIF_TONO = { bad: "var(--bad)", warn: "var(--warn)", rec: "var(--coto-blue)" };
// El cuándo, corto, para que entre en una columna angosta y las cuatro filas
// queden alineadas. La versión larga (notifAtraso) sigue viva en el title.
function alertaCuando(recurso) {
  const d = recurso.dias;
  if (typeof d !== "number") return "";
  if (d === 0) return "hoy";
  if (d === 1) return "mañana";
  if (d > 1) return "en " + d + " d";
  const atraso = -d;
  if (atraso === 1) return "ayer";
  if (atraso < 31) return "hace " + atraso + " d";
  // Abreviado: "hace 2 meses" no entra en la columna del cuándo y se parte en
  // dos renglones, que es lo único que rompe el ritmo de la línea de tiempo.
  // El texto completo sigue estando en el title de la fila.
  return "hace " + Math.round(atraso / 30) + " m";
}
function alertaItemHTML(recurso) {
  const sectores = (recurso.c.sectores || []).map((sec) => sectorName(sec) || sec).join(", "),
    quien = recurso.c.responsable ? (member(recurso.c.responsable) || {}).nombre : "",
    meta = [sectores, quien || "sin responsable"].filter(Boolean).join(" · ");
  return (
    '<li class="al-it ' +
    recurso.kind +
    '" style="--tono:' +
    NOTIF_TONO[recurso.kind] +
    '"><span class="al-cuando" title="' +
    esc(recurso.label + " — " + notifAtraso(recurso)) +
    '">' +
    esc(alertaCuando(recurso)) +
    '</span><span class="al-punto"></span>' +
    '<button class="al-cuerpo" data-action="card:open" data-id="' +
    recurso.c.id +
    '"><b>' +
    esc(recurso.c.titulo) +
    '</b><i>' +
    esc(recurso.sub + (meta ? " · " + meta : "")) +
    "</i></button>" +
    // Una por una, además del "marcar todas": mirar diez y querer sacar una
    // sola es lo normal.
    '<button class="al-ok" data-action="notif:read-one" data-clave="' +
    esc(alertaKey(recurso)) +
    '" title="Marcar esta como leída">✓</button></li>'
  );
}
// La marca de HOY, cruzando el riel: es lo que convierte la lista en una
// línea de tiempo. Solo aparece si hay algo de los dos lados.
function alertaHoyHTML() {
  return '<li class="al-hoy" aria-hidden="true"><span>hoy</span></li>';
}
function alertaTimelineHTML(lista) {
  if (!lista.length) return "";
  // De lo más atrasado a lo que falta más: el orden natural de una línea de
  // tiempo, y también el orden en que hay que ocuparse.
  const orden = lista.slice().sort((a, b) => (a.dias || 0) - (b.dias || 0)),
    hayAtrasadas = orden.some((a) => a.dias < 0),
    hayPorVenir = orden.some((a) => a.dias >= 0);
  let puesta = !(hayAtrasadas && hayPorVenir);
  return (
    '<ol class="al-tl">' +
    orden
      .map((recurso) => {
        let antes = "";
        if (!puesta && recurso.dias >= 0) ((antes = alertaHoyHTML()), (puesta = true));
        return antes + alertaItemHTML(recurso);
      })
      .join("") +
    "</ol>"
  );
}
// Las recurrentes van aparte y abajo: no es "esto vence", es "esta tarea toca
// otra vuelta". Mezcladas en la misma línea de tiempo confundían las dos cosas.
function alertaRecurrentesHTML(lista) {
  if (!lista.length) return "";
  return (
    '<section class="al-grupo"><h3>↻ Recurrentes por rearmar<b>' +
    lista.length +
    "</b></h3>" +
    '<ol class="al-tl">' +
    lista.map(alertaItemHTML).join("") +
    "</ol></section>"
  );
}
function alertaVacioHTML(lista0) {
  const mias = state.alertasMias && lista0.length;
  return (
    '<div class="al-vacio"><div class="al-vacio-ic">✓</div><b>' +
    (mias ? "Nada tuyo pendiente" : "Todo al día") +
    "</b><span>" +
    (mias
      ? "Hay " + lista0.length + " alerta" + (lista0.length !== 1 ? "s" : "") + " del equipo, pero ninguna es tuya."
      : "Ni vencidas ni por vencer en los próximos días.") +
    "</span></div>"
  );
}
function openNotif() {
  const lista0 = alertasSinLeer(),
    lista = state.alertasMias ? lista0.filter((recurso) => mine(recurso.c)) : lista0;
  state.selectedId = null;
  const enTiempo = lista.filter((a) => a.kind !== "rec"),
    recurrentes = lista.filter((a) => a.kind === "rec"),
    vencidas = lista.filter((a) => a.kind === "bad").length,
    // El resumen en una línea de texto, no en tres chips: lo único que hay que
    // decidir mirando la campana es si hay algo atrasado o no.
    bajada = lista.length
      ? lista.length +
        " sin leer" +
        (vencidas ? " · <b>" + vencidas + " vencida" + (vencidas !== 1 ? "s" : "") + "</b>" : " · nada vencido")
      : "Sin pendientes";
  // El tono del encabezado sale del estado: rojo si hay algo vencido, ámbar si
  // solo hay cosas por vencer, verde si está todo al día. Es lo primero que se
  // ve al abrir la campana y lo único que hay que decidir de un vistazo.
  const tono = vencidas ? "mal" : lista.length ? "ojo" : "bien";
  (($("#panel").innerHTML =
    '<div class="panel-head al-head ' +
    tono +
    '"><span class="al-head-punto"></span><div class="al-head-tx"><h2>Alertas</h2><p>' +
    bajada +
    "</p></div>" +
    // Las acciones como iconos al costado del título: antes iban en una barra
    // gris aparte que partía el panel en dos antes de que empezara la lista.
    (state.userId
      ? '<button class="al-acc' +
        (state.alertasMias ? " on" : "") +
        '" data-action="notif:solomias" title="' +
        (state.alertasMias ? "Ver las de todo el equipo" : "Ver solo las de mis tarjetas") +
        '">' +
        (state.alertasMias ? "★" : "☆") +
        "</button>"
      : "") +
    (lista.length
      ? '<button class="al-acc" data-action="notif:markread" title="Marcar todas como leídas">✓</button>'
      : "") +
    '<button class="al-acc" data-action="panel:close" title="Cerrar">✕</button></div>' +
    '<div class="panel-body al-body">' +
    (lista.length ? alertaTimelineHTML(enTiempo) + alertaRecurrentesHTML(recurrentes) : alertaVacioHTML(lista0)) +
    "</div>"),
    $("#panel").classList.add("open"),
    $("#overlay").classList.remove("hidden"));
}
// Reemplaza al cartel de onboarding automático que aparecía solo la
// primera vez: en vez de imponerse, esto se abre cuando alguien lo pide.
function openHelp() {
  const faq = [
    ["Ctrl+K (o tecla /)", "Abre un buscador rápido para saltar a una tarjeta, un curso o directamente a una sección."],
    ["Atajos de teclado", "Con el foco fuera de un campo de texto: N crea una tarjeta nueva, y del 1 al 5 salta directo a Inicio, Planner, Mapa, Técnico o Reportes."],
    ["☰ Filtros del Planner", "Agrupa persona, sector, tipo y estado en un solo botón — el contador muestra cuántos hay activos. También te deja guardar combinaciones de filtros frecuentes."],
    ["Acciones rápidas en las tarjetas", "Pasá el mouse sobre una tarjeta del Planner: aparecen accesos directos para edición rápida, duplicar, copiar el enlace y eliminar, sin tener que abrir el panel completo."],
    ["Exportar CSV / PDF", "En la barra del Planner, junto al orden. Exporta lo que estás viendo en pantalla — respeta los filtros activos."],
    ["🔔 Alertas", "Arriba, cuántas hay de cada tipo. Después, vencidas primero (la más atrasada arriba), lo que vence en los próximos días, y las recurrentes por rearmar. Cada una dice hace cuánto y de quién es. El ✓ de cada fila la saca sola; \"Marcar todas como leídas\" las oculta todas, hasta que algo cambie en esa tarjeta (nueva fecha, otro estado). Una tarjeta finalizada nunca aparece acá."],
    ["Menú de usuario (▾)", "Arriba dice con qué cuenta estás trabajando y si administrás. Debajo, Tu trabajo (Mi semana y Carga del equipo) y Herramientas (Imprimir y, si administrás, Ajustes y datos)."],
    ["Todo número lleva a su lista", "En Reportes, el número grande abre los cursos publicados de ese año, cada barra abre los de ese mes, y cada sector lleva a su página del Mapa. En Inicio, cada estado del pulso abre el Planner ya filtrado."],
    ["🎰 CotoFrase", "En Inicio, a la derecha: una tirada por día, con el historial del equipo debajo."],
    ["El pie de Inicio", "Debajo de las tarjetas: «Lo que viene» son las próximas cuatro fechas del área, con quien la tiene, y «El pulso del área» es cuántas tareas hay en cada estado. Todo se puede tocar."],
    ["Tocá tu nombre", "En Inicio, arriba de todo. No hace nada útil. Es a propósito."],
    ["Mapa del área", "Cada burbuja es un sector: cuanto más grande, más contenidos tiene. Tocala para ver sus cursos. Las pestañas de arriba separan cursos, Edu Points, contenido audiovisual y dados de baja."],
    ["🔧 Seguimiento técnico", "Los cursos están agrupados por categoría, y cada una dice cómo viene y qué le falta. Tocala para abrirla y editar ahí mismo. Con Filtros buscás por cualquier dato y con Columnas elegís cuáles ver; las dos cosas quedan solo en tu computadora. Vincular une un curso con su tarjeta del Mapa. En «Qué falta» están los cursos incompletos, con el nombre de lo que les falta."],
    ["📈 Reportes", "Arriba, cuánto se publicó en el año, mes por mes o en el histórico completo, y lo que está por salir. En el medio, lo que está en marcha. Abajo, cómo está el catálogo. CSV y PDF exportan lo que ves en pantalla."],
  ];
  openModal(
    '<h2>❓ Ayuda</h2><div class="sub-t">Funciones que ya existen pero a veces cuestan de encontrar.</div>\n    <div style="margin-top:4px">' +
      faq
        .map(
          (par) =>
            '<details class="acc"><summary class="sub" style="margin-top:0">' +
            esc(par[0]) +
            '</summary><div style="margin-top:6px;margin-bottom:10px;font-size:13px;color:var(--ink-soft);line-height:1.5">' +
            esc(par[1]) +
            "</div></details>",
        )
        .join("") +
      '</div>\n    <div class="modal-foot"><button class="btn btn-primary" data-action="modal:close">Listo</button></div>',
  );
}
// ===== Ajustes: panel de administración =====
// Antes era un scroll único de ocho secciones: "⬇ Exportar JSON" y
// "🧹 Reiniciar (Planner vacío)" quedaban a un centímetro uno del otro, no
// había forma de ver el estado del área sin recorrerlo entero, y la sección
// de "clave grupal" prometía una protección que ya no existía. Ahora es una
// sección por tarea, con la navegación al costado y lo que puede romper algo
// separado del resto.
const SET_SECS = [
  { k: "panel", icon: "📊", label: "Panel", sub: "Cómo está el área hoy" },
  { k: "equipo", icon: "👥", label: "Equipo", sub: "Quién entra y quién administra" },
  { k: "sectores", icon: "🎨", label: "Sectores", sub: "Nombres y colores" },
  { k: "plantillas", icon: "🧩", label: "Plantillas", sub: "Tipos de tarjeta y checklists" },
  { k: "copias", icon: "🛟", label: "Copias", sub: "Volver atrás y respaldar" },
  { k: "datos", icon: "💾", label: "Datos", sub: "Importar, exportar, reiniciar" },
  { k: "seguridad", icon: "🔐", label: "Seguridad", sub: "Cómo está protegida la base" },
];
// Vive fuera de state a propósito: es dónde está parada la persona que
// administra, no un dato del área. Y openSettings() se vuelve a llamar sola
// después de casi cada cambio (agregar un sector, tildar "Administra"), así
// que si no se acordara, cada clic devolvería la vista al principio.
let setSec = "panel";
function setKb(obj) {
  try {
    return Math.round(JSON.stringify(obj).length / 1024);
  } catch (e) {
    return 0;
  }
}
function setTile(num, label, sub) {
  return (
    '<div class="set-tile"><div class="set-tile-n">' +
    num +
    '</div><div class="set-tile-l">' +
    esc(label) +
    "</div>" +
    (sub ? '<div class="set-tile-s">' + esc(sub) + "</div>" : "") +
    "</div>"
  );
}
// El estado del respaldo, siempre a la vista y no solo cuando ya se pasó de
// los siete días: la pregunta "¿cuándo fue el último?" es la que hay que
// poder contestar antes de tocar cualquier cosa de esta pantalla.
function setRespaldoHTML() {
  const dias = diasSinRespaldo(),
    nunca = dias === Infinity,
    tarde = nunca || dias >= RESPALDO_DIAS,
    txt = nunca
      ? "Todavía no se bajó ningún respaldo."
      : dias === 0
        ? "Último respaldo: hoy."
        : "Último respaldo: hace " + dias + " día" + (dias === 1 ? "" : "s") + ".";
  return (
    '<div class="set-respaldo' +
    (tarde ? " tarde" : "") +
    '"><div><b>' +
    (tarde ? "🛟 " : "✅ ") +
    esc(txt) +
    "</b><div>" +
    (tarde
      ? "El plan gratuito de Supabase no guarda copias ni permite volver atrás en el tiempo. Este archivo es lo único que sobrevive si la base se pierde: bajalo y dejalo en el Drive del área."
      : "Se recomienda bajar uno por semana y dejarlo en el Drive del área.") +
    '</div></div><button class="btn btn-primary btn-sm" data-action="data:export">⬇ Bajar respaldo</button></div>'
  );
}
function setPanelHTML() {
  const admins = TEAM.filter((m) => m.admin),
    sinMail = TEAM.filter((m) => !(m.email || "").trim()).length,
    peso = {
      tablero: setKb(docSnapshot()),
      portadas: setKb(docSnapshotFotos()),
      tecnico: setKb(docSnapshotTecnico()),
      edu: setKb(docSnapshotEduArchivo()),
    };
  return (
    setRespaldoHTML() +
    '<div class="set-tiles">' +
    setTile(state.cards.length, "Tarjetas", "en el Planner y el Mapa") +
    setTile(state.tecnico.length, "Cursos", "en Seguimiento técnico") +
    setTile(state.eduArchivo.length, "Archivos", "de Edu Point") +
    setTile(Object.keys(state.fotos || {}).length, "Portadas", "guardadas aparte") +
    setTile(TEAM.length, "Personas", "en el equipo") +
    setTile(admins.length, admins.length === 1 ? "Administra" : "Administran", admins.map((m) => m.nombre).join(", ")) +
    "</div>" +
    (sinMail
      ? '<div class="set-nota warn">⚠ ' +
        sinMail +
        (sinMail === 1 ? " persona no tiene" : " personas no tienen") +
        " el mail cargado. Sin el mail, la app no reconoce quién entró: sus tareas y su color no le aparecen. Se carga en <b>Equipo</b>." +
        "</div>"
      : "") +
    // Lo que costó tres semanas de proyecto restringido: 1,35 MB de portadas
    // adentro del documento del tablero, bajándose entero cada cinco
    // segundos. El número que hay que mirar es el primero.
    '<div class="set-sub-h">Peso de lo que se sincroniza</div>' +
    '<div class="set-peso">' +
    [
      ["Tablero", peso.tablero, "Baja cada vez que alguien abre la app o cambia algo."],
      ["Portadas", peso.portadas, "Fila aparte: solo se baja al entrar, no en cada cambio."],
      ["Seguimiento técnico", peso.tecnico, "Fila aparte."],
      ["Edu Point", peso.edu, "Fila aparte."],
    ]
      .map(
        (f) =>
          '<div class="set-peso-row"><span class="set-peso-n">' +
          f[1] +
          ' kB</span><span><b>' +
          esc(f[0]) +
          "</b><br>" +
          esc(f[2]) +
          "</span></div>",
      )
      .join("") +
    "</div>" +
    '<div class="set-nota">En septiembre de 2026 el tablero llegó a pesar 1.350 kB y consumió 43,6 GB de la cuota mensual de 5. Mientras el <b>tablero</b> se mantenga en decenas de kB, el consumo del mes queda muy lejos del tope. Si lo ves crecer a cientos, avisá antes de que se restrinja el proyecto.</div>'
  );
}
function setEquipoHTML() {
  return (
    '<div class="set-nota">El mail tiene que ser el mismo con el que cada persona entra a la app. Es lo que la reconoce: sin eso trabaja igual, pero sus tareas y su color no le aparecen.</div>' +
    TEAM.map(
      (miembro) =>
        '<div class="set-row set-mem">' +
        avatarHTML(miembro.id, true) +
        '<input type="text" data-set="team:' +
        miembro.id +
        ':nombre" value="' +
        esc(miembro.nombre) +
        '" placeholder="Nombre"><input type="color" data-set="team:' +
        miembro.id +
        ':color" value="' +
        miembro.color +
        '"><input type="email" data-set="team:' +
        miembro.id +
        ':email" value="' +
        esc(miembro.email || "") +
        '" placeholder="📧 mail con el que entra">' +
        '<label class="set-admin" title="Puede entrar a Ajustes y datos"><input type="checkbox" data-set="team:' +
        miembro.id +
        ':admin"' +
        (miembro.admin ? " checked" : "") +
        "> Administra</label>" +
        '<span class="chk-del" data-action="set:del-member" data-mem="' +
        miembro.id +
        '" title="Sacar del equipo">✕</span></div>',
    ).join("") +
    '<div class="set-row set-add"><input type="text" id="newMemNombre" placeholder="Nombre"><input type="text" id="newMemRol" placeholder="Rol"><input type="color" id="newMemColor" value="#006EA0"><button class="btn btn-sm" data-action="set:add-member">+ Agregar</button></div>' +
    '<div class="set-nota">Sacar a alguien de esta lista no le saca la cuenta con la que entra: eso se hace desde el panel de Supabase. Ver <b>Seguridad</b>.</div>'
  );
}
function setSectoresHTML() {
  return (
    '<div class="set-grid">' +
    Object.keys(SECTORES)
      .map(
        (arg) =>
          '<div class="set-row"><input type="color" data-set="sec:' +
          arg +
          ':cat" value="' +
          SECTORES[arg].cat +
          '"><input type="text" data-set="sec:' +
          arg +
          ':nombre" value="' +
          esc(SECTORES[arg].nombre) +
          '"><span class="set-sec-key">' +
          esc(arg) +
          "</span>" +
          (OFFICIAL_CATS.has(arg)
            ? ""
            : '<span class="chk-del" data-action="set:del-sector" data-sec="' + arg + '" title="Borrar sector">✕</span>') +
          "</div>",
      )
      .join("") +
    '</div><div class="set-row set-add"><input type="color" id="newSecCat" value="#3FA7D6"><input type="text" id="newSecNombre" placeholder="Nuevo sector (nombre)"><button class="btn btn-sm" data-action="set:add-sector">+ Agregar</button></div>'
  );
}
function setPlantillasHTML() {
  return (
    '<div class="set-sub-h">Tipos de tarjeta propios</div>' +
    (Object.keys(state.customTpl).filter((k) => k !== "__checklistOverrides").length
      ? Object.keys(state.customTpl)
          .filter((k) => k !== "__checklistOverrides")
          .map(
            (arg) =>
              '<div class="tpl-row">🧩 ' +
              esc(state.customTpl[arg].nombre) +
              ' <span class="chk-del" data-action="tpl:del" data-tpl="' +
              arg +
              '">✕</span></div>',
          )
          .join("")
      : '<div class="set-nota">Sin plantillas propias todavía.</div>') +
    '<div class="set-sub-h">Checklists por tipo</div>' +
    '<div class="set-nota">El checklist que trae cada tipo al crear una tarjeta nueva — un ítem por línea. Lo que ya está cargado en tarjetas existentes no cambia.</div>' +
    checklistTplHTML()
  );
}
function setCopiasHTML() {
  return (
    setRespaldoHTML() +
    '<div class="set-sub-h">Copias automáticas en este navegador</div>' +
    backupListHTML()
  );
}
function setDatosHTML() {
  return (
    '<div class="set-nota">Estas acciones tocan los datos de todo el equipo, no solo lo que ves vos. Antes de importar o reiniciar, bajá un respaldo.</div>' +
    '<div class="set-data">\n      <button class="btn" data-action="data:export">⬇ Exportar JSON</button>\n      <button class="btn" data-action="data:csv">📄 Exportar CSV</button>\n      <button class="btn" data-action="data:import">⬆ Importar JSON</button>\n      <button class="btn" data-action="ingest:open">⤓ Ingestar catálogo</button>\n    </div>' +
    '<div class="set-peligro"><div class="set-peligro-h">⚠ Zona de riesgo</div>' +
    '<div>Vacía el Planner y vuelve a dejar el catálogo como vino de fábrica. No se puede deshacer desde la app: lo único que lo revierte es un respaldo o una copia del navegador.</div>' +
    '<button class="btn btn-peligro" data-action="data:reset">🧹 Reiniciar (Planner vacío + catálogo)</button></div>' +
    setPortadasHTML() +
    setFrasesHTML()
  );
}
// Las portadas de las tarjetas que ya existían quedaron guardadas como imagen
// adentro de la base (la fila de fotos, ~1,3 MB que se bajan en cada ingreso).
// La gran mayoría son, byte por byte, las mismas que el sitio ya publica en
// assets/cursos. Esto las compara y cambia solo las idénticas por la ruta del
// archivo: la tarjeta muestra la misma imagen y la base deja de cargarla. Las
// que subió el equipo a mano no coinciden con ningún archivo y quedan igual.
function setPortadasHTML() {
  const fotos = Object.keys(state.fotos || {}).length;
  return (
    '<div class="set-seg"><b>🪶 Portadas guardadas en la base</b><div>' +
    (fotos
      ? fotos + (fotos === 1 ? " portada se guarda" : " portadas se guardan") + " como imagen adentro de la base y se baja" + (fotos === 1 ? "" : "n") + " en cada ingreso. Las que sean iguales a las del sitio se pueden cambiar por el archivo: se ven igual y la app carga más rápido."
      : "No hay portadas guardadas adentro de la base: todas se cargan como archivo.") +
    '</div><button class="btn btn-sm" data-action="data:portadas"' +
    (fotos ? "" : " disabled") +
    ">🪶 Aligerar portadas</button></div>"
  );
}
function base64DeBytes(buf) {
  const u8 = new Uint8Array(buf);
  let txt = "";
  for (let i = 0; i < u8.length; i += 0x8000) txt += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(txt);
}
async function portadasIguales() {
  const rutas = [...new Set(CURSOS.map((c) => c.imagen).filter((r) => /^assets\/cursos\//.test(r || "")))],
    porContenido = new Map();
  await Promise.all(
    rutas.map(async (ruta) => {
      try {
        const resp = await fetch(ruta);
        if (resp.ok) porContenido.set(base64DeBytes(await resp.arrayBuffer()), ruta);
      } catch (e) {}
    }),
  );
  if (!porContenido.size) throw new Error("No pude leer las portadas del sitio. Probá de nuevo con conexión.");
  const iguales = [];
  Object.keys(state.fotos || {}).forEach((id) => {
    const dato = state.fotos[id] || "",
      ruta = porContenido.get(dato.slice(dato.indexOf(",") + 1)),
      tarjeta = state.cards.find((c) => c.id === id);
    if (ruta && tarjeta) iguales.push({ tarjeta, ruta, peso: dato.length });
  });
  return iguales;
}
async function portadasAligerar() {
  let iguales;
  try {
    iguales = await portadasIguales();
  } catch (err) {
    return flash(err.message, true);
  }
  const total = Object.keys(state.fotos).length,
    otras = total - iguales.length,
    kb = Math.round(iguales.reduce((a, x) => a + x.peso, 0) / 1024);
  if (!iguales.length)
    return flash("Ninguna de las " + total + " portadas coincide con un archivo del sitio: quedan como están.");
  confirmar(
    iguales.length +
      " de " +
      total +
      " portadas son idénticas a un archivo del sitio (" +
      kb +
      " KB). Se cambian por el archivo: la imagen es la misma." +
      (otras ? " Las otras " + otras + " (subidas por el equipo) no se tocan." : ""),
    () => {
      iguales.forEach((x) => {
        ((x.tarjeta.catalogo = x.tarjeta.catalogo || {}), (x.tarjeta.catalogo.imagen = x.ruta), delete state.fotos[x.tarjeta.id]);
      });
      ((fotosPendientes = true), touch(), render(), openSettings("datos"));
      flash("🪶 Listo: " + iguales.length + " portadas ahora se cargan como archivo (" + kb + " KB menos por ingreso).");
    },
  );
}
// La ronda de CotoFrases se reinicia sola cada día, y también cuando cambian
// las frases. Este botón es para el resto de las veces: el área quiso volver a
// tirar tres veces en un mismo día y cada una fue un deploy de dos minutos.
function setFrasesHTML() {
  const cuantas = Object.keys((state.cotofrase || {}).porUsuario || {}).length;
  return (
    '<div class="set-seg"><b>🎰 CotoFrases de hoy</b><div>' +
    (cuantas
      ? "Tiraron de la palanca " + cuantas + (cuantas === 1 ? " persona." : " personas.")
      : "Todavía no tiró nadie hoy.") +
    " Reiniciar borra las frases de hoy y deja que todo el equipo vuelva a tirar. No toca ninguna otra cosa." +
    '</div><button class="btn btn-sm" data-action="data:frases-reset"' +
    (cuantas ? "" : " disabled") +
    ">🎰 Reiniciar las frases de hoy</button></div>"
  );
}
// Reemplaza a la vieja sección de "clave grupal". Esa clave se guardaba y se
// podía cambiar desde acá, pero desde que se entra con cuenta propia nadie la
// verificaba nunca: el cartel "Clave activa ✓" prometía una protección que no
// existía, que es peor que no decir nada.
function setSeguridadHTML() {
  const admins = TEAM.filter((m) => m.admin);
  return (
    '<div class="set-seg ok"><b>✅ Cada persona entra con su propia cuenta</b><div>La base solo le contesta a quien manda una sesión válida: a quien llegue con la clave pública que va escrita en la página —esa que cualquiera puede leer del código— le devuelve una lista vacía. Las cuentas se dan de alta y se dan de baja en el panel de Supabase, no acá.</div></div>' +
    '<div class="set-seg"><b>🔑 Administran la app: ' +
    esc(admins.map((m) => m.nombre).join(", ") || "nadie") +
    "</b><div>Es lo que decide quién ve esta pantalla y quién puede importar, exportar o reiniciar. Se cambia en <b>Equipo</b>, y tiene que quedar siempre al menos una persona.</div></div>" +
    '<div class="set-seg warn"><b>⚠ Lo que este permiso no protege</b><div>El permiso es de la app, no de la base: alguien con conocimientos lo saltea desde la consola del navegador. Sirve para que nadie toque sin querer algo que le cambia el tablero a todo el equipo, no para frenar a alguien decidido que ya tiene una cuenta válida. Tampoco hay un historial de cambios que no se pueda alterar.</div></div>' +
    '<div class="set-seg warn"><b>⚠ El plan gratuito no hace copias</b><div>No hay backup automático ni forma de volver a un punto en el tiempo. El respaldo semanal del <b>Panel</b> no es una recomendación: es lo único que hay.</div></div>'
  );
}
function setPaneHTML() {
  if (setSec === "equipo") return setEquipoHTML();
  if (setSec === "sectores") return setSectoresHTML();
  if (setSec === "plantillas") return setPlantillasHTML();
  if (setSec === "copias") return setCopiasHTML();
  if (setSec === "datos") return setDatosHTML();
  if (setSec === "seguridad") return setSeguridadHTML();
  return setPanelHTML();
}
function openSettings(sec) {
  if (sec && SET_SECS.some((x) => x.k === sec)) setSec = sec;
  const actual = SET_SECS.find((x) => x.k === setSec) || SET_SECS[0];
  openModal(
    '<h2>Ajustes del área</h2><div class="sub-t">Los cambios se comparten con todo el equipo.</div>' +
      '<div class="set-layout"><nav class="set-nav">' +
      SET_SECS.map(
        (x) =>
          '<button class="set-nav-i' +
          (x.k === setSec ? " on" : "") +
          '" data-action="set:sec" data-sec="' +
          x.k +
          '"><span class="set-nav-ic">' +
          x.icon +
          "</span>" +
          esc(x.label) +
          "</button>",
      ).join("") +
      '</nav><div class="set-pane"><div class="set-pane-h"><h3>' +
      actual.icon +
      " " +
      esc(actual.label) +
      '</h3><span>' +
      esc(actual.sub) +
      "</span></div>" +
      setPaneHTML() +
      "</div></div>" +
      '<div class="modal-foot"><button class="btn btn-primary" data-action="modal:close">Listo</button></div>',
    "modal-set",
  );
}
function checklistTplHTML() {
  const overrides = state.customTpl.__checklistOverrides || {};
  return (
    '<div class="tpl-chk-grid">' +
    Object.keys(TIPOS)
      .filter((tipo) => !TIPOS[tipo].retirado)
      .map((tipo) => {
        const items = checklistTplActual(tipo),
          tocado = !!overrides[tipo];
        return (
          '<div class="tpl-chk-row"><div class="tpl-chk-head"><b>' +
          TIPOS[tipo].icon +
          " " +
          esc(TIPOS[tipo].nombre) +
          "</b>" +
          (tocado
            ? '<button class="btn btn-ghost btn-sm" data-action="tpl:checklist-reset" data-tipo="' +
              tipo +
              '">↺ Restablecer</button>'
            : "") +
          '</div><textarea data-chktpl="' +
          tipo +
          '" rows="3" placeholder="Un ítem por línea…">' +
          esc(items.join("\n")) +
          "</textarea></div>"
        );
      })
      .join("") +
    "</div>"
  );
}
function backupListHTML() {
  const list = readBackups();
  if (!list.length)
    return '<div style="font-size:12.5px;color:var(--ink-soft)">Todavía no hay copias. Se guarda una en este navegador cada vez que se graba, como mucho una cada 15 minutos.</div>';
  return (
    '<div style="font-size:12.5px;color:var(--ink-soft);margin-bottom:8px">Guardadas en este navegador, no en el servidor. Sirven para volver atrás si alguien vacía el tablero.</div>' +
    list
      .map(
        (b) =>
          '<div class="set-row"><span style="flex:1;font-size:13px">' +
          esc(fmtBackupDate(b.ts)) +
          ' <span style="color:var(--ink-soft)">· ' +
          b.tarjetas +
          " tarjetas" +
          (b.autor ? " · " + esc(b.autor) : "") +
          '</span></span><button class="btn btn-sm" data-action="backup:restore" data-ts="' +
          b.ts +
          '">Restaurar</button></div>',
      )
      .join("")
  );
}
function fmtBackupDate(ts) {
  return new Date(ts).toLocaleString("es-AR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function restoreBackup(ts) {
  const hit = readBackups().find((b) => String(b.ts) === String(ts));
  if (!hit) {
    flash("No encontré esa copia", true);
    return;
  }
  confirmar("Restaurar la copia del " + fmtBackupDate(hit.ts) + "? Reemplaza el tablero actual.", () => {
    let doc;
    try {
      doc = JSON.parse(hit.doc);
    } catch (e) {
      flash("La copia está dañada", true);
      return;
    }
    const ids = new Set(doc.cards.map((c) => c.id));
    (dropCards(state.cards.filter((c) => !ids.has(c.id)).map((c) => c.id)),
      (state.cards = doc.cards),
      (state.customTpl = doc.templates || {}));
    aplicarSectores(doc.sectores);
    if (doc.agenda && typeof doc.agenda === "object") state.agenda = doc.agenda;
    if (doc.cotofrase && typeof doc.cotofrase === "object") state.cotofrase = doc.cotofrase;
    if (Array.isArray(doc.tecnico)) state.tecnico = doc.tecnico;
    ensureFraseDay();
    (Array.isArray(doc.team) && doc.team.length && ((TEAM.length = 0), doc.team.forEach((m) => TEAM.push(m))),
      aplicarPerfilesDe(doc),
      injectSectorStyles(),
      touch(),
      closeModal(),
      render(),
      flash("🛟 Copia restaurada"));
  });
}
function applySetting(val, value) {
  const partes = val.split(":");
  // Tanto "sec:" como "team:" tocan datos que no se mezclan por elemento: el
  // guardado que viene ahora no puede dejar que lo remoto los pise.
  if (partes[0] === "sec" || partes[0] === "team") localManda = true;
  if (partes[0] === "sec") {
    const val2 = partes[1];
    SECTORES[val2] && ((SECTORES[val2][partes[2]] = value), injectSectorStyles(), persist(), render());
  } else {
    if (partes[0] === "team") {
      const miembro = member(partes[1]);
      if (!miembro) return;
      if (partes[2] === "admin") {
        // Sacarle el permiso a la única persona que administra dejaría la app
        // sin nadie que pueda entrar a Ajustes, y desde la app no habría vuelta.
        if (!value && TEAM.filter((m) => m.admin).length < 2) {
          (openSettings(), flash("Tiene que quedar al menos una persona administrando", true));
          return;
        }
        ((miembro.admin = !!value), persist(), aplicarPermisos(), openSettings(), render());
        return;
      }
      ((miembro[partes[2]] = value), persist(), render());
    }
  }
}
function addSector() {
  localManda = true;
  const txt = ($("#newSecNombre").value || "").trim(),
    value = $("#newSecCat").value || "#3FA7D6";
  if (!txt) {
    flash("Poné un nombre de sector", true);
    return;
  }
  let val = txt
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!val || SECTORES[val]) val = "sector-" + Date.now();
  ((SECTORES[val] = {
    nombre: txt,
    cat: value,
  }),
    injectSectorStyles(),
    persist(),
    openSettings(),
    render(),
    flash("🎨 Sector agregado"));
}
const SEC_PALETTE = ["#006EA0", "#00C88C", "#8232C8", "#F0A032", "#D71E50", "#1EAADC", "#6E328C", "#CD1E1E"];
function createSectorInline(nombre) {
  const txt = (nombre || "").trim();
  if (!txt) return;
  let val = txt
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!val || SECTORES[val]) val = "sector-" + Date.now();
  ((SECTORES[val] = {
    nombre: txt,
    cat: SEC_PALETTE[Object.keys(SECTORES).length % SEC_PALETTE.length],
  }),
    injectSectorStyles(),
    persist());
  const tarjeta = current();
  if (tarjeta) {
    ((tarjeta.sectores = tarjeta.sectores || []),
      tarjeta.sectores.includes(val) || tarjeta.sectores.push(val),
      touch());
  }
  renderPanel();
  flash('🎨 Sector "' + txt + '" creado');
  const el = $("#sectorSearch");
  if (el) ((el.value = ""), el.focus());
}
function addMember() {
  localManda = true;
  const txt = ($("#newMemNombre").value || "").trim();
  if (!txt) {
    flash("Poné un nombre", true);
    return;
  }
  const txt2 = ($("#newMemRol").value || "").trim() || "Equipo",
    value = $("#newMemColor").value || "#006EA0",
    txt3 = "m-" + txt.toLowerCase().replace(/[^a-z0-9]+/g, "") + "-" + Math.random().toString(36).slice(2, 5);
  (TEAM.push({
    id: txt3,
    nombre: txt,
    rol: txt2,
    color: value,
  }),
    persist(),
    openSettings(),
    render(),
    flash("👤 Miembro agregado"));
}
function delTpl(arg) {
  (delete state.customTpl[arg], persist(), openSettings());
}
function delSector(key) {
  localManda = true;
  if (!key || !SECTORES[key] || OFFICIAL_CATS.has(key)) return;
  const nombre = SECTORES[key].nombre;
  confirmar('¿Borrar el sector "' + nombre + '"? Las tarjetas que lo tenían van a perder esa etiqueta.', () => {
    (delete SECTORES[key], persist(), openSettings(), render(), flash("🗑 Sector borrado"));
  });
}
function delMember(id) {
  localManda = true;
  const miembro = member(id);
  if (!miembro) return;
  confirmar('¿Sacar a "' + miembro.nombre + '" del equipo? Sus tarjetas asignadas van a quedar sin esa persona.', () => {
    const idx = TEAM.findIndex((arg) => arg.id === id);
    if (idx >= 0) TEAM.splice(idx, 1);
    (persist(), openSettings(), render(), flash("🗑 Se sacó del equipo"));
  });
}
function download(txt, json, txt2) {
  try {
    const val = new Blob([json], {
        type: txt2 || "application/json",
      }),
      val2 = URL.createObjectURL(val),
      el = document.createElement("a");
    ((el.href = val2),
      (el.download = txt),
      document.body.appendChild(el),
      el.click(),
      setTimeout(() => {
        (document.body.removeChild(el), URL.revokeObjectURL(val2));
      }, 100));
  } catch (err) {
    flash("No se pudo descargar en este entorno", true);
  }
}
function exportJSON() {
  (download(
    "cotonetes-forever-coto.json",
    JSON.stringify(
      {
        version: 1,
        exportado: new Date().toISOString(),
        cards: state.cards,
        templates: state.customTpl,
        sectores: SECTORES,
        team: TEAM,
        // Lo que vive en filas separadas del backend (portadas, Seguimiento
        // técnico y Archivos Edu Point) va aparte, para que el archivo
        // exportado se baste solo y sirva para mudar todo de proyecto.
        fotos: state.fotos,
        tecnico: state.tecnico,
        eduArchivo: state.eduArchivo,
        moodle: state.moodle,
      },
      null,
      2,
    ),
  ),
    (state.ultimoExport = Date.now()),
    persist(),
    render(),
    flash("⬇ Backup exportado · guardalo en el Drive del área"));
}
function exportCSV() {
  const lista = [
    ["Titulo", "Tipo", "Estado", "Sectores", "Responsable", "Inicio", "Fin", "Prioridad", "Progreso"],
  ];
  // Respeta los filtros activos del Planner (persona/sector/tipo/estado/
  // texto/chips rápidos/"Mis tareas"): lo que exportás es lo que estás
  // viendo, no todo el tablero de memoria.
  (filteredBoard().forEach((tarjeta) => {
    const avance = progress(tarjeta);
    lista.push([
      tarjeta.titulo,
      (allTipos()[tarjeta.tipo] || {}).nombre || tarjeta.tipo,
      tarjeta.estado,
      (tarjeta.sectores || []).map((arg) => sectorName(arg) || arg).join(" / "),
      (member(tarjeta.responsable) || {}).nombre || "",
      tarjeta.inicio || "",
      tarjeta.fin || "",
      tarjeta.prioridad,
      avance.total ? avance.done + "/" + avance.total : "",
    ]);
  }),
    download(
      "tablero-coto.csv",
      "﻿" +
        lista
          .map((lista2) => lista2.map((arg) => '"' + String(arg).replace(/"/g, '""') + '"').join(","))
          .join("\n"),
      "text/csv",
    ),
    flash("📄 CSV exportado"));
}
function doImport() {
  openModal(
    '<h2>Importar JSON</h2><div class="sub-t">Elegí el archivo del backup (o pegá su contenido abajo). <b>Reemplaza</b> los datos actuales.</div>\n  <div class="fld"><label>Archivo de backup</label><input type="file" id="importFile" accept=".json,.cifrado,application/json"></div>\n  <div class="fld hidden" id="importClaveFld"><label>Clave del respaldo automático</label><input type="password" id="importClave" autocomplete="off" placeholder="La que está guardada como RESPALDO_CLAVE"></div>\n  <div class="fld"><label>…o pegá el JSON acá</label><textarea id="importText" style="min-height:120px;font-family:monospace;font-size:12px"></textarea></div>\n  <div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" data-action="data:import-run">Importar y reemplazar</button></div>',
  );
  // Un backup real pesa cientos de KB (con las portadas, más de un mega):
  // copiarlo y pegarlo a mano es incómodo, y el importador del panel de
  // Supabase directamente se cuelga con celdas así de grandes. Eligiendo el
  // archivo, el navegador lo lee entero y la app lo sube por su cuenta.
  const elFile = $("#importFile");
  if (elFile)
    elFile.addEventListener("change", () => {
      const archivo = elFile.files && elFile.files[0];
      if (!archivo) return;
      const lector = new FileReader();
      ((lector.onload = () => {
        const bytes = new Uint8Array(lector.result || new ArrayBuffer(0)),
          cifrado = esRespaldoCifrado(bytes);
        ((importCifrado = cifrado ? bytes : null),
          $("#importClaveFld").classList.toggle("hidden", !cifrado),
          ($("#importText").value = cifrado ? "" : new TextDecoder().decode(bytes)));
        if (cifrado) ($("#importClave").focus(), flash("Respaldo cifrado: escribí la clave para abrirlo"));
        else flash("Archivo leído: " + archivo.name);
      }),
        (lector.onerror = () => flash("No pude leer el archivo", true)),
        lector.readAsArrayBuffer(archivo));
    });
}
// El respaldo automático semanal (scripts/respaldo.mjs) sale cifrado, porque
// queda guardado en un repositorio público. Es el formato de `openssl enc
// -aes-256-cbc -pbkdf2 -iter 200000 -md sha256`: «Salted__», 8 bytes de sal y
// el resto cifrado; clave e IV salen juntos del PBKDF2.
const RESPALDO_ITER = 200000;
let importCifrado = null;
function esRespaldoCifrado(bytes) {
  return bytes.length > 16 && String.fromCharCode.apply(null, bytes.slice(0, 8)) === "Salted__";
}
async function descifrarRespaldo(bytes, clave) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(clave), "PBKDF2", false, ["deriveBits"]),
    kiv = new Uint8Array(
      await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: bytes.slice(8, 16), iterations: RESPALDO_ITER, hash: "SHA-256" },
        base,
        384,
      ),
    ),
    llave = await crypto.subtle.importKey("raw", kiv.slice(0, 32), "AES-CBC", false, ["decrypt"]);
  return new TextDecoder().decode(
    await crypto.subtle.decrypt({ name: "AES-CBC", iv: kiv.slice(32) }, llave, bytes.slice(16)),
  );
}
async function runImportCifrado() {
  const clave = ($("#importClave") || {}).value || "";
  if (!clave) return flash("Falta la clave del respaldo", true);
  try {
    $("#importText").value = await descifrarRespaldo(importCifrado, clave);
    JSON.parse($("#importText").value);
  } catch (err) {
    $("#importText").value = "";
    return flash("Esa clave no abre este respaldo", true);
  }
  ((importCifrado = null), runImport());
}
function runImport() {
  let tarjeta;
  try {
    tarjeta = JSON.parse($("#importText").value);
  } catch (err) {
    flash("JSON inválido", true);
    return;
  }
  // Un archivo puede traer SOLO la parte que hay que corregir. Antes se exigía
  // "cards" siempre, así que arreglar una fila del Seguimiento técnico obligaba
  // a mandar el tablero entero encima — y con él, a revertir cualquier tarjeta
  // que alguien hubiera tocado desde que se bajó el respaldo. Ahora cada
  // sección se aplica solo si viene.
  const traeCards = Array.isArray(tarjeta.cards),
    traeTec = Array.isArray(tarjeta.tecnico) && tarjeta.tecnico.length,
    traeEdu = Array.isArray(tarjeta.eduArchivo) && tarjeta.eduArchivo.length;
  if (!tarjeta || !(traeCards || traeTec || traeEdu)) {
    flash("El archivo no trae ni tablero, ni Seguimiento técnico, ni Edu Point", true);
    return;
  }
  // Cuántas filas de las grillas se van a ir. Se cuenta ANTES de preguntar:
  // "reemplaza todos los datos" no dice lo mismo que "se borran 13 filas del
  // Seguimiento técnico", y esto último es lo que hace falta saber para
  // contestar que sí.
  const cuantasSeVan = (actual, entra) =>
    Array.isArray(entra) && entra.length
      ? actual.filter((f) => !new Set(entra.map((x) => x.id)).has(f.id)).length
      : 0,
    bajasTec = cuantasSeVan(state.tecnico, tarjeta.tecnico),
    bajasEdu = cuantasSeVan(state.eduArchivo, tarjeta.eduArchivo),
    // Qué se toca y qué no: si el archivo no trae el tablero, el tablero ni se
    // roza, y conviene que la pregunta lo diga.
    toca = [traeCards && "el tablero", traeTec && "Seguimiento técnico", traeEdu && "Edu Point"]
      .filter(Boolean)
      .join(", "),
    detalle =
      (bajasTec ? " Se borran " + bajasTec + " fila" + (bajasTec === 1 ? "" : "s") + " de Seguimiento técnico." : "") +
      (bajasEdu ? " Y " + bajasEdu + " de Edu Point." : "");
  confirmar("Se reemplaza: " + toca + "." + detalle + " ¿Seguir?", () => {
    if (traeCards) {
      const restoredIds = new Set(tarjeta.cards.map((c) => c.id));
      (dropCards(state.cards.filter((c) => !restoredIds.has(c.id)).map((c) => c.id)),
        (state.cards = tarjeta.cards),
        (state.customTpl = tarjeta.templates || {}));
    }
    if (tarjeta.moodle && tarjeta.moodle.fecha) state.moodle = moodleMasNuevo(state.moodle, tarjeta.moodle);
    if (tarjeta.fotos && typeof tarjeta.fotos === "object")
      ((state.fotos = Object.assign({}, state.fotos, tarjeta.fotos)), (fotosPendientes = true));
    // Seguimiento técnico y Archivos Edu Point viven en filas propias del
    // backend: sin esto, importar un respaldo devolvía el tablero pero dejaba
    // las dos grillas como estaban — que es justo lo que hace falta al mudar
    // los datos a otro proyecto.
    // Las filas que el archivo NO trae se dan de baja de verdad, con su lápida.
    //
    // Sin esto, importar no podía SACAR ninguna fila de estas dos grillas. Se
    // reemplazaba la lista en memoria, sí, pero al guardar se mezcla con la del
    // servidor y todo lo ausente volvía solo: importar un archivo de 95 filas
    // sobre un Técnico de 108 terminaba dejando 203. dropTecnico() es el mismo
    // camino que usa la ✕ de cada fila, que es el único que deja constancia de
    // que se borró.
    if (traeTec) {
      const vienen = new Set(tarjeta.tecnico.map((f) => f.id));
      (state.tecnico.filter((f) => !vienen.has(f.id)).forEach((f) => dropTecnico(f.id)),
        (state.tecnico = tarjeta.tecnico),
        touchTecnico());
    }
    if (traeEdu) {
      const vienen = new Set(tarjeta.eduArchivo.map((r) => r.id));
      (state.eduArchivo.filter((r) => !vienen.has(r.id)).forEach((r) => dropEduArchivo(r.id)),
        (state.eduArchivo = tarjeta.eduArchivo),
        touchEduArchivo());
    }
    ((localManda = true), tarjeta.sectores && aplicarSectores(tarjeta.sectores));
    (Array.isArray(tarjeta.team) &&
      tarjeta.team.length &&
      ((TEAM.length = 0), tarjeta.team.forEach((miembro) => TEAM.push(miembro))),
      ensureTeam(),
      aplicarPerfilesDe(tarjeta),
      injectSectorStyles(),
      touch(),
      closeModal(),
      render(),
      flash("⬆ Datos importados"));
  });
}
// La acción más destructiva de la app (vacía el Planner de TODO el equipo,
// en el backend compartido) tenía la misma fricción que cualquier otro
// confirmar() genérico. Ahora hay que escribir la palabra para que el botón
// haga algo — un solo clic de más no alcanza para algo que no tiene vuelta
// atrás sin un backup.
function resetSeed() {
  (openModal(
    '<h2>⚠ Reiniciar todo</h2><div class="sub-t">Esto VACÍA el Planner (el tablero) y (re)carga el catálogo de cursos en el Mapa — también en el backend compartido, para todo el equipo. La agenda y los Edu Points se conservan. Conviene exportar un backup antes.</div>\n    <div class="fld"><label>Escribí <b>REINICIAR</b> para confirmar</label><input id="resetConfirmText" placeholder="REINICIAR" autofocus></div>\n    <div class="modal-foot"><button class="btn" data-action="modal:close">Cancelar</button><button class="btn btn-primary" style="background:var(--bad);border-color:var(--bad)" data-action="data:reset-confirmar">Reiniciar</button></div>',
  ),
    setTimeout(() => $("#resetConfirmText") && $("#resetConfirmText").focus(), 50));
}
function resetSeedConfirmar() {
  const el = $("#resetConfirmText"),
    txt = ((el && el.value) || "").trim().toUpperCase();
  if (txt !== "REINICIAR") {
    flash('Escribí "REINICIAR" tal cual para confirmar', true);
    return;
  }
  resetSeedRun();
}
function resetSeedRun() {
  ((state.cards = seedCards()),
    ingestCatalogo(CURSOS, {}),
    (state.selectedId = null),
    touch(),
    closeModal(),
    (state.view = "mapa"),
    (state.mapaSec = "cursos"),
    render(),
    flash("🧹 Planner vacío · catálogo cargado en el Mapa"));
}
// Todo lo que se toca con el mouse se tiene que poder usar con el teclado y
// decir su nombre a un lector de pantalla. En vez de repetirlo en cada pedazo
// de pantalla, se completa acá sobre lo que se va dibujando.
const NATIVOS = "button,a[href],input,select,textarea,summary,label,option";
function hacerAccesible(raiz) {
  const todos = (sel) => [...(raiz.matches(sel) ? [raiz] : []), ...raiz.querySelectorAll(sel)];
  todos("[data-action]:not([tabindex])").forEach((el) => {
    if (el.matches(NATIVOS + ",.overlay,.modal-wrap")) return;
    el.tabIndex = 0;
    if (!el.hasAttribute("role") && !el.querySelector(NATIVOS + ",[data-action]")) el.setAttribute("role", "button");
    if (/^[✕×]$/.test(el.textContent.trim()) && !el.hasAttribute("aria-label"))
      el.setAttribute("aria-label", el.title || "Quitar");
  });
  todos("input:not([type=hidden]):not([aria-label]),select:not([aria-label]),textarea:not([aria-label])").forEach((el) => {
    // el.labels recorre el documento entero cada vez: con la grilla de Técnico
    // abierta sumaba casi un segundo. Solo hace falta si el campo tiene id.
    if (el.closest("label") || (el.id && el.labels.length)) return;
    const fld = el.closest(".fld"),
      label = fld && fld.querySelector("label"),
      nombre = (label && label.textContent.replace("ⓘ", "")) || el.title || el.placeholder;
    if (nombre && nombre.trim()) el.setAttribute("aria-label", nombre.trim());
  });
}
new MutationObserver((cambios) =>
  cambios.forEach((c) => c.addedNodes.forEach((n) => n.nodeType === 1 && n.isConnected && hacerAccesible(n))),
).observe(document.body, { childList: true, subtree: true });
hacerAccesible(document.body);
document.addEventListener("keydown", (ev) => {
  const el = ev.target;
  if ((ev.key !== "Enter" && ev.key !== " ") || ev.defaultPrevented) return;
  if (!el.matches || !el.matches("[data-action][tabindex]") || el.matches(NATIVOS)) return;
  (ev.preventDefault(), el.click());
});
document.addEventListener("keydown", (ev) => {
  const txt = (ev.target.tagName || "").toLowerCase();
  if (txt === "input" || txt === "textarea" || txt === "select" || ev.target.isContentEditable) return;
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  if (ev.key === "/") (ev.preventDefault(), openPalette());
  else {
    if (ev.key.toLowerCase() === "n") openNuevo();
    else {
      if (ev.key >= "1" && ev.key <= "5") {
        const val = ["inicio", plannerPreferido(), "mapa", "tecnico", "reportes"][+ev.key - 1];
        val && ((state.view = val), render());
      }
    }
  }
});
function injectSectorStyles() {
  let txt = "";
  for (const val3 in SECTORES) {
    if (OFFICIAL_CATS.has(val3)) continue;
    const val2 = SECTORES[val3].cat;
    txt +=
      '[data-cat="' +
      val3 +
      '"]{--cat:' +
      val2 +
      ";--cat-strong:color-mix(in srgb," +
      val2 +
      " 70%,#1E2D46);--cat-soft:color-mix(in srgb," +
      val2 +
      " 55%,#fff);--cat-grad:linear-gradient(135deg," +
      val2 +
      ",color-mix(in srgb," +
      val2 +
      " 68%,#000));--on-cat:#fff;}";
  }
  let val = document.getElementById("sectorStyles");
  (!val &&
    ((val = document.createElement("style")), (val.id = "sectorStyles"), document.head.appendChild(val)),
    (val.textContent = txt));
}
async function boot() {
  ((state.savedViews = loadViews()),
    injectSectorStyles(),
    prepararGate(),
    document
      .querySelectorAll(".logo-slot")
      .forEach((el) => (el.innerHTML = logoLockup("brand" in el.dataset))));
  {
    const footYear = $("#footYear");
    if (footYear) footYear.textContent = new Date().getFullYear();
  }
  // Con la base cerrada no se puede leer nada sin sesión: primero se entra y
  // recién después se carga el tablero. Antes era al revés —se cargaba todo y
  // la pantalla de ingreso se ponía encima— porque cualquiera con el link
  // podía leer.
  //
  // Y el tablero no se abre solo. Aunque el permiso de esta computadora siga
  // vigente, la pantalla de ingreso aparece siempre y la app carga recién
  // cuando alguien aprieta Entrar. Que la página se abriera sola con todo el
  // tablero adentro —en una computadora compartida, o con alguien sentado al
  // lado— es justamente lo que no queremos: abrir el link tiene que ser una
  // decisión, no un accidente.
  (gateModo(await sesionValida()), gateOcupado(false), $("#gate").classList.remove("hidden"));
}
async function arrancarApp() {
  let porGuardar = false;
  $("#app").classList.remove("hidden");
  // Fotos de portada: se bajan de su propia fila y ANTES que el tablero. El
  // orden importa: el arranque puede terminar guardando (ver más abajo), y si
  // eso pasara con state.fotos todavía vacío, ese guardado pisaría las
  // portadas ya guardadas en vez de sumarse a ellas.
  try {
    const fotosDoc = await Store.load(FOTOS_FILA);
    if (fotosDoc && fotosDoc.fotos && typeof fotosDoc.fotos === "object") state.fotos = fotosDoc.fotos;
    fotosLeidas = true;
  } catch (errFotos) {
    console.error(errFotos);
  }
  try {
    const tarjeta = await Store.load();
    if (tarjeta && Array.isArray(tarjeta.cards)) {
      // El documento recién bajado ya es la última versión: se anota su sello
      // para que el primer polling no lo vuelva a pedir entero.
      if (tarjeta.rev) revConocida = tarjeta.rev;
      ((state.cards = tarjeta.cards), (state.customTpl = tarjeta.templates || {}));
      if (tarjeta.deleted && typeof tarjeta.deleted === "object")
        state.deleted = pruneTombstones(tarjeta.deleted);
      aplicarSectores(tarjeta.sectores);
      Array.isArray(tarjeta.team) &&
        tarjeta.team.length &&
        ((TEAM.length = 0), tarjeta.team.forEach((miembro) => TEAM.push(miembro)));
      aplicarPerfilesDe(tarjeta);
      if (typeof tarjeta.appPassHash === "string") state.appPassHash = tarjeta.appPassHash;
      if (tarjeta.agenda && typeof tarjeta.agenda === "object") state.agenda = tarjeta.agenda;
      if (tarjeta.cotofrase && typeof tarjeta.cotofrase === "object") state.cotofrase = tarjeta.cotofrase;
      if (typeof tarjeta.ultimoExport === "number") state.ultimoExport = tarjeta.ultimoExport;
      ensureFraseDay();
      (ensureTeam(), injectSectorStyles());
      // Lo que se sume se guarda más abajo por el camino de siempre, que
      // primero lee lo que haya en la base y saca las fotos del documento.
      if (Array.isArray(tarjeta.catalogoVisto)) state.catalogoVisto = tarjeta.catalogoVisto;
      if (CURSOS.length) porGuardar = sumarCatalogo() + backfillCatalogoImages() > 0;
    } else {
      // Primer arranque contra un backend vacío. Este guardado escribe directo
      // (no pasa por guardarAhora), así que tiene que sacar las fotos a mano:
      // si no, el documento del tablero nace con 1,35 MB de imágenes adentro y
      // el polling las arrastra para siempre.
      (ensureFraseDay(),
        (state.cards = seedCards()),
        sumarCatalogo(),
        sacarFotosDeLasTarjetas(),
        await Store.save(docSnapshotFotos(), false, FOTOS_FILA),
        (revConocida =
          (await Store.save({
            cards: cardsSinFotos(),
            templates: state.customTpl,
            sectores: SECTORES,
            team: TEAM,
            cotofrase: state.cotofrase,
            catalogoVisto: state.catalogoVisto,
          })) || null));
    }
  } catch (err2) {
    console.error(err2);
    ensureFraseDay();
    // Si no se pudo leer el backend NO se arma un tablero de demo: mostrar
    // tarjetas inventadas hace creer que la app anda y el equipo termina
    // trabajando sobre algo que no existe y que no se va a guardar.
    if (useSupabase()) {
      (mostrarPantallaSinConexion(err2), (state.connOk = false));
      return;
    }
    ((state.cards = seedCards()), ingestCatalogo(CURSOS, {}), flash("Usando datos semilla", true));
  }
  // Seguimiento técnico vive en su propia fila (TEC_FILA) — no se pisa con
  // el try/catch de arriba: si esto falla, el tablero igual arranca bien y
  // más abajo se completa con la semilla del Excel.
  try {
    const tecDoc = await Store.load(TEC_FILA);
    if (tecDoc && Array.isArray(tecDoc.tecnico)) state.tecnico = tecDoc.tecnico;
    if (tecDoc && tecDoc.moodle) state.moodle = tecDoc.moodle;
    if (tecDoc && tecDoc.deletedTecnico && typeof tecDoc.deletedTecnico === "object")
      state.deletedTecnico = pruneTombstones(tecDoc.deletedTecnico);
  } catch (errTec) {
    console.error(errTec);
  }
  // Archivos Edu Point: misma fila-propia, mismo motivo — antes era la
  // constante fija EDU_DB, ahora son datos vivos sincronizados igual que
  // Técnico.
  try {
    const eduDoc = await Store.load(EDU_FILA);
    if (eduDoc && Array.isArray(eduDoc.eduArchivo)) state.eduArchivo = eduDoc.eduArchivo;
    if (eduDoc && eduDoc.deletedEduArchivo && typeof eduDoc.deletedEduArchivo === "object")
      state.deletedEduArchivo = pruneTombstones(eduDoc.deletedEduArchivo);
  } catch (errEdu) {
    console.error(errEdu);
  }
  if (sacarFotosDeLasTarjetas()) fotosPendientes = true;
  (state.cards.forEach((tarjeta2) => {
    ((tarjeta2.ficha = tarjeta2.ficha || {
      url: "",
      owner: "",
      estadoOp: "operativo",
    }),
      (tarjeta2.comentarios = tarjeta2.comentarios || []),
      (tarjeta2.actividad = tarjeta2.actividad || []));
    if (!tarjeta2.recurrencia) tarjeta2.recurrencia = "none";
    if (!tarjeta2.catalogo)
      tarjeta2.catalogo = {
        categoria: "",
        bajada: "",
        anio: "",
        duracion: "",
        imagen: "",
        personas: "",
        descripcion: "",
      };
    tarjeta2.sectores = (tarjeta2.sectores || []).map((arg) => (SECTORES[arg] ? arg : SLUG_MAP[arg] || arg));
  }),
    // Semilla del Excel de Categorías y Cursos: se carga una sola vez, la
    // primera vez que el documento compartido no trae nada en "tecnico" —
    // igual que el catálogo de cursos, no pisa nada si ya hay filas.
    (!Array.isArray(state.tecnico) || !state.tecnico.length) && ((state.tecnico = seedTecnico()), touchTecnico()),
    (!Array.isArray(state.eduArchivo) || !state.eduArchivo.length) &&
      ((state.eduArchivo = seedEduArchivo()), touchEduArchivo()),
    rememberFingerprints(state.cards),
    rememberFingerprintsTec(state.tecnico),
    rememberFingerprintsEdu(state.eduArchivo),
    (state.ready = true),
    showBanner(),
    render());
  // Recién acá se sabe quién es quién: el equipo viaja en el documento que
  // acabamos de bajar. Si el mail de la sesión no figura en ninguno, no se
  // entra.
  if (!entrarConSesion()) return;
  // El banner se armó unas líneas antes, cuando todavía no se sabía quién
  // había entrado: se rehace ahora para que el aviso de cuenta aparezca.
  showBanner();
  if (migrarEtapasViejas() + normalizarEquipos() + asentarFechasPublicado() || porGuardar) (touch(), render());
  pedirPerfilSiFalta();
  chatArrancar();
  consultarRespaldoAuto();
  try {
    history.replaceState(navState(), "");
  } catch (err3) {}
  startPolling();
}
async function hayNovedades() {
  const rev = await Store.rev();
  // Sin sello (backend que no entiende la consulta, o documento guardado por
  // una versión vieja de la app) no se puede descartar nada: se baja igual.
  if (!rev) return true;
  // El sello NO se anota acá. Lo anota quien baja el documento de verdad: si
  // se anotara antes, la mezcla que viene justo después vería "ya lo tengo" y
  // no bajaría nada — el cambio del otro nunca llegaría. Y si la bajada
  // fallara, en la próxima vuelta se vuelve a intentar en vez de darla por
  // vista.
  return rev !== revConocida;
}
function startPolling() {
  if (!useSupabase()) return;
  state.lastSyncTs = Date.now();
  const tick = async () => {
    if (state.connOk === false) return;
    // Pestaña en segundo plano: nadie está mirando, no hay razón para seguir
    // preguntando. Al volver se hace un chequeo inmediato (ver más abajo).
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      // Primero el sello de versión: unos pocos bytes. El documento entero
      // (que con el catálogo cargado pesa decenas de KB) se baja SOLO si
      // cambió. Antes se bajaba completo cada 5 segundos, mirara alguien o
      // no, y eso solo era ~7 GB por día por pestaña abierta: se comía la
      // cuota de salida de Supabase en pocos días.
      if (!(await hayNovedades())) {
        state.lastSyncTs = Date.now();
        return;
      }
      // Una tarjeta vieja que llegó con alguien asignado pero sin
      // responsable se acomoda acá también (ver normalizarEquipos).
      const editing =
          $("#panel").classList.contains("open") ||
          !$("#modal").classList.contains("hidden") ||
          escribiendo(),
        changed = await mergeRemoteIntoState();
      if (migrarEtapasViejas() + normalizarEquipos() + asentarFechasPublicado()) touch();
      state.lastSyncTs = Date.now();
      if (!changed.length) return;
      if (editing) return;
      (injectSectorStyles(), render());
    } catch (err) {
      // Un solo fallo de polling no significa que se cayó la conexión (el
      // guardado igual reintenta en segundo plano); no hace falta avisar
      // por un hipo puntual de la red.
    }
  };
  (setInterval(tick, BACKEND.pollMs),
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tick();
    }));
}
boot();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  let _swReloaded = false;
  (navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (_swReloaded) return;
    ((_swReloaded = true), location.reload());
  }),
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js")["catch"](() => {});
    }));
}
