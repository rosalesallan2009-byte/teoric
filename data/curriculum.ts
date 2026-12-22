export type Concept = {
  title: string
  what: string
  why: string
  see: string
  listen: string
  play: string
  mistake: string
  practice: string
  check: string
  exam: string
}

export type Module = {
  id: number
  level: number
  title: string
  subtitle: string
  concepts: Concept[]
}

export const MODULES: Module[] = [
  {
    id: 1,
    level: 1,
    title: "El piano",
    subtitle: "Blancas, negras, grave y agudo",
    concepts: [
      {
        title: "Blancas y negras",
        what: "El piano tiene teclas blancas y negras. Las negras estan en grupos: grupo de 2 juntas, grupo de 3 juntas, y se repite 2-3-2-3 en todo el piano.",
        why: "Si sabes ver los grupos, ya sabes donde estas en el piano. Sin esto, todo se ve igual.",
        see: "Te muestro el piano y te pinto el grupo de 2 negras de un color y el grupo de 3 de otro color.",
        listen: "Tocas una blanca y una negra. Suenan diferente. La negra suena mas a entre notas.",
        play: "Toca con tu dedo todos los grupos de 2 negras que encuentres, de izquierda a derecha. Despues todos los grupos de 3.",
        mistake: "Pensar que todas las negras son iguales. No. Hay grupo de 2 y grupo de 3, y eso cambia todo.",
        practice: "Encuentra 5 grupos de 2 y 5 grupos de 3, sin equivocarte.",
        check: "Te muestro un piano sin colores y tocas un grupo de 2 y un grupo de 3.",
        exam: "Te muestran un piano y te piden tocar el grupo de 2."
      },
      {
        title: "Grave y agudo",
        what: "Grave suena bajo, grueso. Agudo suena alto, finito.",
        why: "Para saber para donde ir. Si quieres sonar bajo, vas a la izquierda. Si quieres sonar alto, vas a la derecha.",
        see: "Izquierda es grave, derecha es agudo. Te lo marco en el piano.",
        listen: "Suena un Do grave y un Do agudo. El grave suena como voz de hombre, el agudo como voz de nino. Es el mismo Do.",
        play: "Toca el Do mas grave que encuentres y despues el Do mas agudo. Di en voz alta: grave y agudo.",
        mistake: "Pensar que grave es a la derecha porque grave suena a grande. No. Grave es a la izquierda.",
        practice: "Toca 3 notas graves y 3 notas agudas, y di cual es cual.",
        check: "Suenan 2 notas. Tu eliges cual sono a la derecha, la grave o la aguda.",
        exam: "Suenan 2 notas y tienes que decir cual es la aguda."
      }
    ]
  },
  {
    id: 2,
    level: 1,
    title: "Las notas y Do y Fa",
    subtitle: "Las 7 notas, donde esta Do y donde esta Fa",
    concepts: [
      {
        title: "Las 7 notas",
        what: "Solo hay 7 notas: Do Re Mi Fa Sol La Si. Despues se repiten otra vez Do Re Mi Fa Sol La Si.",
        why: "Todo lo que vas a tocar en la app se hace con estas 7. No hay mas.",
        see: "Te muestro las 7 blancas seguidas, de Do a Si.",
        listen: "Suenan Do-Re-Mi-Fa-Sol-La-Si en orden, subiendo. Suena como una escalera.",
        play: "Toca con la derecha Do-Re-Mi-Fa-Sol-La-Si, con un dedo cada tecla, lento.",
        mistake: "Decir Do Re Mi Fa Sol La Si Do, y pensar que son 8 notas diferentes. No, el ultimo Do es el mismo Do pero mas agudo. Son 7.",
        practice: "Di en voz alta Do Re Mi Fa Sol La Si, 3 veces, mientras tocas.",
        check: "Te doy las notas desordenadas y las arrastras en orden: Do-Re-Mi-Fa-Sol-La-Si.",
        exam: "Te dan notas desordenadas y las ordenas."
      },
      {
        title: "Donde esta Do",
        what: "Do esta justo antes del grupo de 2 negras. Siempre. En todo el piano.",
        why: "Si encuentras Do, encuentras todo lo demas. Do es tu punto de partida.",
        see: "Te pinto el grupo de 2 negras y la blanca que esta antes, esa es Do.",
        listen: "Suena Do. Es la nota que suena como casa, como inicio.",
        play: "Busca todos los Do del piano y tocalos, uno por uno.",
        mistake: "Confundir Do con Fa. Fa tambien esta antes de un grupo, pero antes del grupo de 3, no del grupo de 2.",
        practice: "Encuentra 5 Do en el piano en menos de 20 segundos.",
        check: "Te muestro un piano sin letras y tocas donde esta Do.",
        exam: "Te muestran un piano sin letras y tocas Do."
      },
      {
        title: "Donde esta Fa",
        what: "Fa esta justo antes del grupo de 3 negras. Siempre.",
        why: "Con Do y Fa ya tienes 2 puntos. Ya no te pierdes en el piano.",
        see: "Te pinto el grupo de 3 negras y la blanca que esta antes, esa es Fa.",
        listen: "Suena Fa, suena un poquito mas alto que Mi.",
        play: "Busca todos los Fa y tocalos.",
        mistake: "Pensar que Fa esta despues del grupo de 3. No, esta ANTES del grupo de 3.",
        practice: "Toca Do, despues Fa, despues Do, despues Fa. 3 veces.",
        check: "Te muestro un piano y tocas un Do y un Fa, sin equivocarte.",
        exam: "Te piden tocar Do y Fa en el piano, en orden."
      }
    ]
  },
  {
    id: 3,
    level: 1,
    title: "Cifrado",
    subtitle: "Como leer canciones de internet",
    concepts: [
      {
        title: "Cifrado americano",
        what: "Do es C, Re es D, Mi es E, Fa es F, Sol es G, La es A, Si es B. Es como leen las canciones en internet.",
        why: "Sin cifrado no puedes tocar ninguna cancion que veas en Google o YouTube.",
        see: "Te muestro Do es C, Re es D, etc. en el piano con letras.",
        listen: "Suena Do y dices C. Suena La y dices A.",
        play: "Toca Do y di C. Toca Sol y di G.",
        mistake: "Pensar que C es Do porque C es la primera letra. No, C es Do porque asi lo inventaron, tienes que practicarlo.",
        practice: "Di 7 veces: Do-C, Re-D, Mi-E, Fa-F, Sol-G, La-A, Si-B.",
        check: "Te muestro una nota y eliges su letra. Te muestro una letra y tocas su nota.",
        exam: "Te muestran G y tocas Sol en el piano."
      },
      {
        title: "Cifrado al reves",
        what: "C es Do, D es Re, E es Mi, F es Fa, G es Sol, A es La, B es Si. Lo mismo pero al reves.",
        why: "En las canciones te ponen la letra, tu tienes que saber que nota es.",
        see: "Tabla de letras a notas.",
        listen: "Suena Mi y dices E.",
        play: "Te digo E y tocas Mi. Te digo A y tocas La.",
        mistake: "Confundir E con Mi y B con Si, porque E suena a i y B suena a bi. Toca y di en voz alta.",
        practice: "Te digo 5 letras al azar y las tocas.",
        check: "Interactivo: letra a tecla.",
        exam: "Te dan una letra y tocas su tecla."
      }
    ]
  },
  {
    id: 4,
    level: 1,
    title: "Dedos y postura",
    subtitle: "Dedos 1 al 5, mano curva",
    concepts: [
      {
        title: "Dedos 1 al 5",
        what: "1 pulgar, 2 indice, 3 medio, 4 anular, 5 menique. Igual en las 2 manos.",
        why: "Sin dedos correctos, no puedes tocar escalas ni acordes rapido.",
        see: "Mano dibujada con numeros en cada dedo.",
        listen: "Suena 1-2-3-4-5 en orden.",
        play: "Toca Do con 1, Re con 2, Mi con 3, Fa con 4, Sol con 5. Derecha y despues izquierda.",
        mistake: "Tocar todo con el indice. Asi nunca avanzas.",
        practice: "1-2-3-4-5 y 5-4-3-2-1, 3 veces cada mano.",
        check: "Te dice toca con 3 y tocas con el medio.",
        exam: "Te dicen un numero de dedo y tocas con ese dedo."
      },
      {
        title: "Postura",
        what: "Dedos curvos como agarrando una pelota, muneca suelta, espalda recta, sin tension.",
        why: "Si tocas tenso, te duele y suenas feo.",
        see: "Dibujo mano curva vs mano plana.",
        listen: "Suena una nota con mano curva y una con mano plana. La curva suena mas limpia.",
        play: "Tocas Do con mano curva, despues con mano plana, y sientes la diferencia.",
        mistake: "Hundir la muneca, tocar con la una.",
        practice: "Toca 10 notas con mano curva, sin tension.",
        check: "La app te pregunta: Tu mano esta curva? Tu te revisas y dices si o no.",
        exam: "Te muestran 2 manos y eliges cual esta bien."
      }
    ]
  },
  {
    id: 5,
    level: 1,
    title: "Pulso y primera melodia",
    subtitle: "Tocar a tiempo, primera cancion de 5 notas",
    concepts: [
      {
        title: "Pulso",
        what: "El latido de la musica. 1-2-3-4, 1-2-3-4.",
        why: "Si no tienes pulso, tocas a destiempo aunque te sepas las notas.",
        see: "Metronomo marcando 1-2-3-4.",
        listen: "Metronomo a 60. Suena tic-tic-tic-tic.",
        play: "Das palmas en cada tic. Despues tocas Do en cada tic.",
        mistake: "Acelerarte. Casi todos se aceleran sin darse cuenta.",
        practice: "1 minuto con metronomo, palmas en cada tic, sin acelerar.",
        check: "Metronomo suena y tu tocas Do en cada tic, 8 veces seguidas a tiempo.",
        exam: "Suena metronomo y tocas a tiempo."
      },
      {
        title: "Contar en voz alta",
        what: "Decir 1-2-3-4 mientras tocas.",
        why: "Te obliga a estar a tiempo.",
        see: "Numeros 1-2-3-4 sobre las teclas.",
        listen: "Suena contar 1-2-3-4 mientras tocas.",
        play: "Tocas Do-Re-Mi-Re-Do contando 1-2-3-4-5.",
        mistake: "Contar en la cabeza y perderte. Hay que contar en voz alta.",
        practice: "Toca Do-Re-Mi contando 1-2-3, 5 veces.",
        check: "Tocas y cuentas, la app te escucha si cuentas.",
        exam: "Tocas contando en voz alta."
      },
      {
        title: "Primera melodia",
        what: "Do-Re-Mi-Re-Do, con dedos 1-2-3-2-1, contando.",
        why: "Es tu primera cancion de 5 notas. Si puedes tocar 5 notas a tiempo, puedes tocar todo lo demas.",
        see: "Melodia escrita con numeros de dedos.",
        listen: "Suena la melodia completa.",
        play: "Derecha, lento, a tiempo.",
        mistake: "Querer tocar rapido. Primero lento, despues rapido.",
        practice: "5 veces lento, sin fallar.",
        check: "Tocas la melodia completa sin fallar, a tiempo.",
        exam: "Tocas Do-Re-Mi-Re-Do sin fallar."
      }
    ]
  },
  {
    id: 6,
    level: 1,
    title: "2 manos y oido",
    subtitle: "Juntas lento, mayor alegre menor triste",
    concepts: [
      {
        title: "2 manos juntas",
        what: "Derecha toca melodia, izquierda toca Do grave cada 4 tiempos.",
        why: "Asi empiezas a usar las 2 manos como en las canciones de verdad.",
        see: "Derecha melodia, izquierda bajo.",
        listen: "Suena derecha sola, izquierda sola, despues juntas.",
        play: "Derecha Do-Re-Mi-Re-Do, izquierda Do grave en el 1.",
        mistake: "Querer tocar las 2 manos rapido. Primero cada mano sola, despues juntas lento.",
        practice: "3 veces: derecha sola, izquierda sola, juntas lento.",
        check: "Tocas juntas, 1 vez sin parar.",
        exam: "Tocas con 2 manos juntas."
      },
      {
        title: "Mayor alegre, menor triste, solo escuchar",
        what: "C suena alegre, Am suena triste. Todavia no los armas, solo los escuchas.",
        why: "Tu oido tiene que aprender a sentir si es alegre o triste antes de armar acordes.",
        see: "Dos acordes pintados, uno alegre, uno triste.",
        listen: "Suena C, suena Am. Tu dices cual es alegre y cual triste.",
        play: "Tocas C y Am y escuchas la diferencia.",
        mistake: "Decir que suenan igual. No, escucha con calma.",
        practice: "5 veces: suena un acorde, dices alegre o triste.",
        check: "3 acordes, dices alegre o triste, sin ver.",
        exam: "Escuchas un acorde y dices si es mayor o menor."
      }
    ]
  },
  {
    id: 7,
    level: 2,
    title: "Tono y semitono",
    subtitle: "Cuanto saltas entre notas",
    concepts: [
      {
        title: "Tono y semitono",
        what: "Tono es saltar 2 teclas. Semitono es saltar 1 tecla.",
        why: "Con esto armas escalas y acordes. Sin esto, no entiendes por que la escala suena como suena.",
        see: "Do a Re son 2 teclas, es tono. Mi a Fa es 1 tecla, es semitono.",
        listen: "Suena Do-Re, es tono. Suena Mi-Fa, es semitono.",
        play: "Toca Do-Re, es tono. Toca Mi-Fa, es semitono.",
        mistake: "Pensar que todas las notas estan a la misma distancia. No, Mi-Fa y Si-Do son mas cerca.",
        practice: "Toca todas las distancias: Do-Re, Re-Mi, Mi-Fa, Fa-Sol, Sol-La, La-Si, Si-Do, y di tono o semitono.",
        check: "Te dan 2 notas y dices si es tono o semitono.",
        exam: "Te dan 2 notas y dices tono o semitono."
      }
    ]
  },
  {
    id: 8,
    level: 2,
    title: "Sostenidos y bemoles",
    subtitle: "Subir y bajar medio tono",
    concepts: [
      {
        title: "Sostenido",
        what: "Sube 1 tecla, 1 semitono. Do pasa a Do sostenido.",
        why: "Sin sostenido no puedes tocar Sol mayor, Re mayor, ni casi ninguna cancion.",
        see: "Do blanca, Do sostenido es la negra que esta a su derecha.",
        listen: "Suena Do, despues Do sostenido. Escuchas que subio poquito.",
        play: "Toca Do, despues Do sostenido.",
        mistake: "Pensar que sostenido sube 1 tono. No, sube 1 semitono.",
        practice: "Toca Do-Do sostenido, Re-Re sostenido, Fa-Fa sostenido, Sol-Sol sostenido, La-La sostenido.",
        check: "Te dicen Do sostenido y tocas la tecla correcta.",
        exam: "Te dicen una nota con sostenido y la tocas."
      },
      {
        title: "Bemol",
        what: "Baja 1 tecla, 1 semitono. Mi pasa a Mi bemol.",
        why: "Sin bemol no puedes tocar Fa mayor, ni blues, ni worship con Sib.",
        see: "Mi blanca, Mi bemol es la negra a su izquierda.",
        listen: "Suena Mi, despues Mi bemol. Escuchas que bajo poquito.",
        play: "Toca Mi, despues Mi bemol.",
        mistake: "Pensar que bemol sube. No, bemol baja.",
        practice: "Toca Mi-Mi bemol, Si-Si bemol, Re-Re bemol, Sol-Sol bemol, La-La bemol.",
        check: "Te dicen Si bemol y tocas la tecla.",
        exam: "Te dicen una nota con bemol y la tocas."
      },
      {
        title: "Becuadro",
        what: "Cancela el sostenido o el bemol y vuelve a la nota blanca. Do sostenido con becuadro vuelve a ser Do.",
        why: "Si en una cancion ves Do sostenido y despues Do con becuadro, sabes que ya no es sostenido.",
        see: "Do sostenido tachado, vuelve a Do.",
        listen: "Suena Do sostenido, despues Do natural.",
        play: "Toca Do sostenido, despues Do natural.",
        mistake: "Seguir tocando sostenido despues del becuadro.",
        practice: "Toca Do sostenido, despues Do natural, 3 veces.",
        check: "Te muestran Do sostenido y despues Do con becuadro, tocas las 2.",
        exam: "Te muestran becuadro y tocas la nota natural."
      }
    ]
  },
  {
    id: 9,
    level: 2,
    title: "Enarmonia",
    subtitle: "Misma tecla, dos nombres",
    concepts: [
      {
        title: "Misma tecla, dos nombres",
        what: "Do sostenido es igual a Re bemol, Re sostenido es igual a Mi bemol, Fa sostenido es igual a Sol bemol, Sol sostenido es igual a La bemol, La sostenido es igual a Si bemol. Son 5 negras, 10 nombres.",
        why: "En unas canciones te ponen Do sostenido, en otras Re bemol. Es la misma tecla. Si no lo sabes, te confundes.",
        see: "Te muestro la negra entre Do y Re, tiene 2 nombres.",
        listen: "Suena Do sostenido y despues Re bemol, es el mismo sonido.",
        play: "Toca Do sostenido y despues Re bemol, es la misma tecla.",
        mistake: "Pensar que son 2 teclas diferentes. No, es 1 tecla.",
        practice: "Toca las 5 negras y di sus 2 nombres.",
        check: "Te senalan una negra y dices sus 2 nombres.",
        exam: "Te senalan una negra y dices sus 2 nombres."
      },
      {
        title: "Casos raros",
        what: "Mi sostenido es Fa, Si sostenido es Do, Fa bemol es Mi, Do bemol es Si. Son blancas, no negras.",
        why: "En el examen te van a poner Mi sostenido y si no lo sabes, te confundes.",
        see: "Mi sostenido es la tecla de Fa.",
        listen: "Suena Mi sostenido, suena igual que Fa.",
        play: "Toca Mi sostenido, es Fa. Toca Fa bemol, es Mi.",
        mistake: "Buscar una negra para Mi sostenido. No hay, es blanca.",
        practice: "Toca Mi sostenido, Si sostenido, Fa bemol, Do bemol.",
        check: "Te dicen Mi sostenido y tocas Fa.",
        exam: "Te dicen Mi sostenido y tocas la tecla correcta."
      }
    ]
  },
  {
    id: 10,
    level: 2,
    title: "Escala mayor de Do",
    subtitle: "La escala base, con dedos correctos",
    concepts: [
      {
        title: "Escala mayor de Do",
        what: "Do-Re-Mi-Fa-Sol-La-Si-Do. Formula: Tono-Tono-Semitono-Tono-Tono-Tono-Semitono.",
        why: "Es la base de todo. Con esta formula armas cualquier escala mayor.",
        see: "Te muestro las 7 blancas seguidas.",
        listen: "Suena la escala subiendo y bajando.",
        play: "Toca Do a Do, subiendo y bajando.",
        mistake: "Olvidar que Mi-Fa y Si-Do son semitonos. Si los tocas como tonos, suena mal.",
        practice: "5 veces subiendo y bajando, lento.",
        check: "Tocas la escala completa sin fallar.",
        exam: "Tocas la escala de Do completa."
      },
      {
        title: "Digitacion escala de Do",
        what: "Derecha 1-2-3-1-2-3-4-5, pulgar pasa por debajo despues del 3. Izquierda 5-4-3-2-1-3-2-1.",
        why: "Sin digitacion correcta, te quedas sin dedos a la mitad de la escala.",
        see: "Numeros sobre cada nota.",
        listen: "Suena escala con digitacion correcta.",
        play: "Derecha lento, pulgar pasa por debajo. Izquierda lento.",
        mistake: "No pasar el pulgar y quedarte sin dedos.",
        practice: "Derecha 3 veces, izquierda 3 veces, lento.",
        check: "Tocas escala derecha con digitacion correcta.",
        exam: "Tocas escala con digitacion correcta."
      }
    ]
  },
  {
    id: 11,
    level: 2,
    title: "Otras escalas mayores",
    subtitle: "Sol, Fa y Re con sostenidos y bemoles",
    concepts: [
      {
        title: "Sol mayor con Fa sostenido",
        what: "Sol-La-Si-Do-Re-Mi-Fa sostenido-Sol. Tiene Fa sostenido porque de Mi a Fa sostenido tiene que ser tono.",
        why: "Asi aprendes a usar sostenido en una escala de verdad.",
        see: "Escala de Sol con Fa sostenido marcado.",
        listen: "Suena Sol mayor.",
        play: "Toca Sol mayor, siente el Fa sostenido.",
        mistake: "Tocar Fa natural. Suena mal, porque rompe la formula.",
        practice: "Toca Sol mayor 3 veces.",
        check: "Tocas Sol mayor y tocas Fa sostenido donde va.",
        exam: "Tocas Sol mayor completa."
      },
      {
        title: "Fa mayor con Si bemol",
        what: "Fa-Sol-La-Si bemol-Do-Re-Mi-Fa. Tiene Si bemol porque de La a Si bemol tiene que ser semitono.",
        why: "Asi aprendes a usar bemol en una escala de verdad.",
        see: "Escala de Fa con Si bemol marcado.",
        listen: "Suena Fa mayor.",
        play: "Toca Fa mayor.",
        mistake: "Tocar Si natural.",
        practice: "Toca Fa mayor 3 veces.",
        check: "Tocas Fa mayor con Si bemol.",
        exam: "Tocas Fa mayor completa."
      },
      {
        title: "Re mayor con 2 sostenidos",
        what: "Re-Mi-Fa sostenido-Sol-La-Si-Do sostenido-Re. Tiene Fa sostenido y Do sostenido.",
        why: "Asi ves que mientras mas sostenidos, mas cambia la escala.",
        see: "Escala de Re con 2 sostenidos.",
        listen: "Suena Re mayor.",
        play: "Toca Re mayor.",
        mistake: "Olvidar uno de los 2 sostenidos.",
        practice: "Toca Re mayor 3 veces.",
        check: "Tocas Re mayor con los 2 sostenidos.",
        exam: "Tocas Re mayor completa."
      }
    ]
  },
  {
    id: 12,
    level: 2,
    title: "Acordes mayor y menor",
    subtitle: "4 mas 3 y 3 mas 4",
    concepts: [
      {
        title: "Que es acorde",
        what: "3 notas juntas que suenan bien. Raiz mas 3ra mas 5ta.",
        why: "Con acordes acompanas canciones. Sin acordes, solo tocas notas sueltas.",
        see: "Do-Mi-Sol juntas en el piano.",
        listen: "Suena Do-Mi-Sol juntas. Suena lleno.",
        play: "Toca Do-Mi-Sol juntas.",
        mistake: "Tocar 3 notas al azar. No, tienen que ser con regla.",
        practice: "Toca C 5 veces.",
        check: "Armas un acorde de 3 notas.",
        exam: "Armas C mayor."
      },
      {
        title: "Mayor 4 mas 3",
        what: "4 semitonos mas 3 semitonos. C es Do-Mi-Sol. Suena alegre.",
        why: "Con esta regla armas cualquier acorde mayor.",
        see: "Cuenta 4 teclas de Do a Mi, 3 de Mi a Sol.",
        listen: "Suena C mayor, alegre.",
        play: "Cuenta 4 de Do a Mi, 3 de Mi a Sol. Toca C.",
        mistake: "Contar mal los semitonos y que suene raro.",
        practice: "Arma C, F, G con regla 4 mas 3.",
        check: "Te dicen arma C mayor y lo tocas.",
        exam: "Armas un acorde mayor con regla 4 mas 3."
      },
      {
        title: "Menor 3 mas 4",
        what: "3 semitonos mas 4 semitonos. Am es La-Do-Mi. Suena triste.",
        why: "Con esta regla armas cualquier acorde menor.",
        see: "Cuenta 3 de La a Do, 4 de Do a Mi.",
        listen: "Suena Am, triste.",
        play: "Cuenta 3 de La a Do, 4 de Do a Mi.",
        mistake: "Confundir mayor con menor. Mayor es 4 mas 3, menor es 3 mas 4.",
        practice: "Arma Am, Dm, Em.",
        check: "Escuchas un acorde y dices si es mayor o menor.",
        exam: "Escuchas y dices si es mayor o menor, y lo armas."
      }
    ]
  },
  {
    id: 13,
    level: 2,
    title: "Disminuido, aumentado y todos",
    subtitle: "Todos los acordes con 1 regla",
    concepts: [
      {
        title: "Disminuido 3 mas 3",
        what: "Bdim es Si-Re-Fa. Suena tenso, inestable.",
        why: "Si en el examen te sale Bdim y nunca lo viste, se te hace hiper dificil.",
        see: "Cuenta 3 mas 3.",
        listen: "Suena Bdim, tenso.",
        play: "Cuenta 3 mas 3 y toca Bdim.",
        mistake: "Pensar que disminuido es menor. No, es mas tenso.",
        practice: "Arma Bdim 3 veces.",
        check: "Armas Bdim.",
        exam: "Armas un acorde disminuido."
      },
      {
        title: "Aumentado 4 mas 4",
        what: "C aumentado es Do-Mi-Sol sostenido. Suena misterioso.",
        why: "Es el otro acorde basico que falta para tener todos.",
        see: "Cuenta 4 mas 4.",
        listen: "Suena C aumentado, misterioso.",
        play: "Cuenta 4 mas 4 y toca C aumentado.",
        mistake: "Confundir aumentado con mayor. Aumentado tiene Sol sostenido, no Sol.",
        practice: "Arma C aumentado 3 veces.",
        check: "Armas C aumentado.",
        exam: "Armas un acorde aumentado."
      },
      {
        title: "Todos los mayores y menores",
        what: "Con la misma regla 4 mas 3 y 3 mas 4 sacas C, D, E, F, G, A, B y Cm, Dm, Em, Fm, Gm, Am, Bm. No memorizas, armas.",
        why: "No memorizas 14 acordes, armas 1 regla y sacas los 14.",
        see: "Tabla de todos los acordes.",
        listen: "Suenan todos los mayores y menores.",
        play: "Arma D mayor y Dm, E mayor y Em.",
        mistake: "Memorizar sin entender la regla. Si te cambian de tono, te pierdes.",
        practice: "Arma 4 acordes al azar.",
        check: "Te dicen un acorde al azar y lo armas.",
        exam: "Armas 2 acordes al azar."
      }
    ]
  },
  {
    id: 14,
    level: 3,
    title: "Acordes con 2 manos",
    subtitle: "Izquierda bajo, derecha acorde",
    concepts: [
      {
        title: "Izquierda base, derecha acorde",
        what: "Izquierda toca Do, derecha toca Do-Mi-Sol.",
        why: "Asi acompanas de verdad, no solo con una mano.",
        see: "Izquierda una nota, derecha 3 notas.",
        listen: "Suena C con 2 manos, suena lleno.",
        play: "Toca C con 2 manos.",
        mistake: "Tocar todo con la derecha y dejar la izquierda sin hacer nada.",
        practice: "Toca C, F, G con 2 manos.",
        check: "Tocas C con 2 manos sin fallar.",
        exam: "Tocas un acorde con 2 manos."
      },
      {
        title: "Bajo en octava",
        what: "Izquierda toca Do grave y Do agudo con 5 y 1. Suena lleno.",
        why: "Da sonido lleno sin tocar mas notas.",
        see: "Izquierda 5 y 1 juntas, misma nota en 2 octavas.",
        listen: "Suena bajo en octava, mas lleno.",
        play: "Izquierda 5 y 1 juntas.",
        mistake: "Tocar 2 notas diferentes. No, es la misma nota en 2 octavas.",
        practice: "Toca C con bajo en octava, 3 veces.",
        check: "Tocas C con bajo en octava.",
        exam: "Tocas bajo en octava."
      },
      {
        title: "Arpegio",
        what: "Tocar Do-Mi-Sol una por una, no juntas.",
        why: "Asi suena a balada, a acompanamiento suave.",
        see: "Notas una por una.",
        listen: "Suena C en arpegio.",
        play: "Toca C en arpegio, lento.",
        mistake: "Tocar todo junto cuando te piden arpegio.",
        practice: "Toca C en arpegio 3 veces.",
        check: "Tocas C en arpegio sin fallar.",
        exam: "Tocas un acorde en arpegio."
      }
    ]
  },
  {
    id: 15,
    level: 3,
    title: "Numeros",
    subtitle: "Tocar en cualquier tono",
    concepts: [
      {
        title: "Numeros en Do",
        what: "En Do: 1 es Do, 2 es Re menor, 3 es Mi menor, 4 es Fa, 5 es Sol, 6 es La menor, 7 es Si disminuido.",
        why: "Con numeros tocas en cualquier tono sin memorizar letras.",
        see: "Tabla 1 a 7 en Do.",
        listen: "Suenan 1, 4, 5 en orden.",
        play: "Toca 1, despues 4, despues 5. Es C-F-G.",
        mistake: "Pensar que 2 es Re mayor. No, 2 es Re menor en Do mayor.",
        practice: "Toca 1-4-5, 1-5-6-4, 1-6-4-5 con numeros.",
        check: "Te dicen toca el 4 en Do y tocas F.",
        exam: "Te dicen un numero y tocas su acorde."
      }
    ]
  },
  {
    id: 16,
    level: 3,
    title: "Progresiones",
    subtitle: "1-4-5, 1-5-6-4, 1-6-4-5, 2-5-1",
    concepts: [
      {
        title: "1-4-5",
        what: "En Do: C-F-G. En Sol: G-C-D.",
        why: "Es la progresion mas simple. Con 3 acordes tocas muchas canciones.",
        see: "Progresion 1-4-5.",
        listen: "Suena 1-4-5.",
        play: "Toca 1-4-5 en Do y en Sol.",
        mistake: "Tocar 1-4-5 en Do cuando te piden en Sol.",
        practice: "Toca 1-4-5 en Do y en Sol, 2 veces cada uno.",
        check: "Tocas 1-4-5 en Sol sin ver.",
        exam: "Tocas 1-4-5 en un tono que te digan."
      },
      {
        title: "1-5-6-4 pop",
        what: "En Do: C-G-Am-F. La de casi todo el pop.",
        why: "Con esta progresion tocas cientos de canciones pop.",
        see: "C-G-Am-F.",
        listen: "Suena pop.",
        play: "Toca la progresion completa, 2 veces.",
        mistake: "Cambiar el orden. Es 1-5-6-4, no 1-6-4-5.",
        practice: "Toca 1-5-6-4, 3 veces.",
        check: "Tocas 1-5-6-4 en Do.",
        exam: "Tocas 1-5-6-4."
      },
      {
        title: "1-6-4-5 balada",
        what: "En Do: C-Am-F-G.",
        why: "Es la progresion de balada.",
        see: "C-Am-F-G.",
        listen: "Suena balada.",
        play: "Toca la progresion.",
        mistake: "Confundirla con 1-5-6-4.",
        practice: "Toca 1-6-4-5, 3 veces.",
        check: "Tocas 1-6-4-5.",
        exam: "Escuchas una progresion y dices si es 1-5-6-4 o 1-6-4-5."
      },
      {
        title: "2-5-1 jazz",
        what: "En Do: Dm-G-C. Empieza en 2 menor, va a 5, termina en 1.",
        why: "Es la base del jazz.",
        see: "Dm-G-C.",
        listen: "Suena jazz.",
        play: "Toca 2-5-1.",
        mistake: "Tocar 2 mayor. No, 2 es menor.",
        practice: "Toca 2-5-1, 3 veces.",
        check: "Tocas 2-5-1.",
        exam: "Tocas 2-5-1."
      }
    ]
  },
  {
    id: 17,
    level: 3,
    title: "Escala menor",
    subtitle: "Natural, relativo y armonica",
    concepts: [
      {
        title: "Menor natural",
        what: "La menor: La-Si-Do-Re-Mi-Fa-Sol-La. Formula: Tono-Semitono-Tono-Tono-Semitono-Tono-Tono.",
        why: "Sin menor no puedes tocar canciones tristes.",
        see: "Escala de La menor.",
        listen: "Suena La menor, triste.",
        play: "Toca La menor subiendo y bajando.",
        mistake: "Tocar La mayor. No, menor tiene Do y Fa y Sol naturales, no sostenidos.",
        practice: "Toca La menor 3 veces.",
        check: "Tocas La menor.",
        exam: "Tocas La menor."
      },
      {
        title: "Relativo menor",
        what: "Do mayor y La menor tienen las mismas notas. Bajas 3 semitonos de Do y llegas a La.",
        why: "Asi entiendes por que Do mayor y La menor suenan juntas.",
        see: "Do mayor y La menor con mismas notas.",
        listen: "Suena Do mayor y despues La menor, comparten notas.",
        play: "Toca Do mayor y despues La menor.",
        mistake: "Pensar que relativo menor es otro tono. No, son las mismas notas.",
        practice: "Toca Do mayor y La menor, 2 veces.",
        check: "Te dicen relativo menor de Do y dices La menor.",
        exam: "Te dicen una mayor y dices su relativo menor."
      },
      {
        title: "Menor armonica",
        what: "La menor armonica: Sol sube a Sol sostenido. Solo cambia la 7ma.",
        why: "Suena mas a final, mas a flamenco, mas a clasico.",
        see: "La menor con Sol sostenido.",
        listen: "Suena La menor armonica.",
        play: "Toca La menor natural y despues armonica, siente el Sol sostenido.",
        mistake: "Subir otra nota. Solo sube la 7ma.",
        practice: "Toca La menor armonica 3 veces.",
        check: "Tocas La menor armonica.",
        exam: "Tocas menor armonica."
      }
    ]
  },
  {
    id: 18,
    level: 3,
    title: "Pentatonica y blues",
    subtitle: "5 notas para improvisar",
    concepts: [
      {
        title: "Pentatonica mayor",
        what: "Do mayor sin 4ta ni 7ma: Do-Re-Mi-Sol-La. 5 notas.",
        why: "Con 5 notas puedes improvisar sin equivocarte.",
        see: "Do mayor sin Fa ni Si.",
        listen: "Suena pentatonica mayor.",
        play: "Toca la pentatonica, improvisa con esas 5, no suena mal.",
        mistake: "Meter Fa o Si. No, pentatonica no tiene Fa ni Si.",
        practice: "Improvisa 4 notas con pentatonica.",
        check: "Improvisas 4 notas con pentatonica.",
        exam: "Tocas pentatonica mayor."
      },
      {
        title: "Pentatonica menor",
        what: "La-Do-Re-Mi-Sol.",
        why: "Es la que mas se usa para improvisar en pop y rock.",
        see: "Pentatonica menor.",
        listen: "Suena pentatonica menor.",
        play: "Improvisas con esas 5.",
        mistake: "Meter Fa. No, pentatonica menor no tiene Fa.",
        practice: "Improvisa con pentatonica menor.",
        check: "Tocas pentatonica menor.",
        exam: "Tocas pentatonica menor."
      },
      {
        title: "Blues",
        what: "Pentatonica menor mas Mi bemol. La blues: La-Do-Re-Mi bemol-Mi-Sol. Mi bemol es la nota blues.",
        why: "Con la nota blues suena a blues de verdad.",
        see: "Pentatonica menor mas Mi bemol.",
        listen: "Suena blues.",
        play: "Toca La blues.",
        mistake: "Olvidar el Mi bemol.",
        practice: "Toca La blues 3 veces.",
        check: "Te dicen toca la nota blues de La y tocas Mi bemol.",
        exam: "Tocas escala de blues."
      }
    ]
  },
  {
    id: 19,
    level: 4,
    title: "Inversiones y voicings",
    subtitle: "No saltar con la mano",
    concepts: [
      {
        title: "Inversiones",
        what: "Mismo acorde, otra posicion. 1ra: Mi-Sol-Do. 2da: Sol-Do-Mi.",
        why: "Para no saltar con la mano cuando cambias de acorde.",
        see: "C en posicion normal, 1ra y 2da.",
        listen: "Suena C en 3 posiciones, mismo acorde.",
        play: "Toca C en posicion normal, 1ra y 2da.",
        mistake: "Pensar que es otro acorde. No, es el mismo C.",
        practice: "Toca C en 3 posiciones.",
        check: "Te dicen 1ra inversion de C y tocas Mi-Sol-Do.",
        exam: "Te dicen inversion y la tocas."
      },
      {
        title: "Voicings",
        what: "Usar la inversion mas cercana para no saltar. De C a F, no saltas, usas F en inversion cercana.",
        why: "Asi suenas profesional, no saltando.",
        see: "C a F sin saltar.",
        listen: "Suena C-F sin salto.",
        play: "Toca C-F-G sin saltar, usando inversiones.",
        mistake: "Saltar de C a F en posicion normal. Suena a principiante.",
        practice: "Toca C-F sin saltar.",
        check: "Tocas C-F sin saltar.",
        exam: "Tocas 2 acordes sin saltar."
      }
    ]
  },
  {
    id: 20,
    level: 4,
    title: "Acordes con color",
    subtitle: "7ma, sus, add9",
    concepts: [
      {
        title: "7ma",
        what: "Cmaj7 es Do-Mi-Sol-Si. C7 es Do-Mi-Sol-Si bemol. Cm7 es Do-Mi bemol-Sol-Si bemol. Es triada mas 1 nota.",
        why: "Con 7ma suenas a jazz, a worship, a profesional.",
        see: "Triada mas 7ma.",
        listen: "Suena Cmaj7, C7, Cm7.",
        play: "Arma los 3.",
        mistake: "Confundir maj7 con 7. Maj7 tiene Si, 7 tiene Si bemol.",
        practice: "Arma Cmaj7, C7, Cm7.",
        check: "Armas C7.",
        exam: "Armas un acorde con 7ma."
      },
      {
        title: "Sus4 y sus2",
        what: "Csus4 es Do-Fa-Sol, cambias 3ra por 4ta. Csus2 es Do-Re-Sol, cambias 3ra por 2da.",
        why: "Sus suena abierto, a worship, a esperar.",
        see: "C, Csus4, C.",
        listen: "Suena C, despues Csus4, despues C. Escuchas el cambio.",
        play: "Toca C, despues Csus4, despues C.",
        mistake: "Dejar la 3ra. No, sus quita la 3ra.",
        practice: "Toca C, Csus4, C.",
        check: "Armas Csus4.",
        exam: "Armas sus4 o sus2."
      },
      {
        title: "Add9",
        what: "Cadd9 es Do-Mi-Sol-Re. Suena abierto, a worship.",
        why: "Es el color de worship.",
        see: "C mas Re.",
        listen: "Suena Cadd9.",
        play: "Arma Cadd9.",
        mistake: "Confundir add9 con sus2. Add9 tiene 3ra, sus2 no.",
        practice: "Arma Cadd9 3 veces.",
        check: "Armas Cadd9 y dices donde suena: worship.",
        exam: "Armas add9."
      }
    ]
  },
  {
    id: 21,
    level: 4,
    title: "Notas guia y cadencias",
    subtitle: "3ra y 7ma, como terminar",
    concepts: [
      {
        title: "Notas guia",
        what: "La 3ra dice si es mayor o menor, la 7ma dice si es maj7 o 7.",
        why: "Con solo 2 notas sabes que acorde es.",
        see: "3ra y 7ma marcadas.",
        listen: "Suena C y Cm, solo cambia la 3ra.",
        play: "Toca C y Cm, siente que solo cambia la 3ra. Toca Cmaj7 y C7, siente que solo cambia la 7ma.",
        mistake: "Fijarte en la raiz. La raiz no te dice si es mayor o menor.",
        practice: "Toca C, Cm, Cmaj7, C7 y di su 3ra y 7ma.",
        check: "Te dan un acorde y dices cual es su 3ra y 7ma.",
        exam: "Te dan un acorde y dices sus notas guia."
      },
      {
        title: "Cadencias",
        what: "5-1 perfecta: G-C, suena a final. 4-1 amen: F-C, suena a iglesia. 2-5-1: Dm-G-C.",
        why: "Con cadencias sabes como terminar una cancion.",
        see: "3 cadencias.",
        listen: "Suenan las 3 cadencias.",
        play: "Toca las 3 cadencias.",
        mistake: "Terminar en 5. No, 5 suena a que falta algo, tienes que terminar en 1.",
        practice: "Toca 5-1, 4-1, 2-5-1.",
        check: "Escuchas una cadencia y dices cual es.",
        exam: "Escuchas y dices que cadencia es."
      }
    ]
  },
  {
    id: 22,
    level: 4,
    title: "Acompanar y estructura",
    subtitle: "No tapar la voz, intro verso coro",
    concepts: [
      {
        title: "Acompanar a un cantante",
        what: "Izquierda bajo suave, derecha acorde suave, no tapas la voz, dejas espacios.",
        why: "Tu trabajo es que el cantante suene bien, no tu.",
        see: "Piano suave, voz fuerte.",
        listen: "Suena acompanamiento suave y voz.",
        play: "Acompanas una melodia simple sin taparla.",
        mistake: "Tocar mas fuerte que la voz.",
        practice: "Acompanas y dejas espacios.",
        check: "Acompanas y dejas espacios.",
        exam: "Acompanas sin tapar."
      },
      {
        title: "Intro, verso, coro, puente, final",
        what: "Intro es progresion del coro suave. Verso suave, coro fuerte. Puente es algo diferente. Final dejas sonar.",
        why: "Asi armas una cancion completa, no solo acordes sueltos.",
        see: "Estructura de cancion.",
        listen: "Suena intro, verso, coro, final.",
        play: "Tocas una cancion con intro-verso-coro-final.",
        mistake: "Tocar todo igual. Verso suave, coro fuerte.",
        practice: "Armas una estructura con progresion.",
        check: "Armas una estructura con progresion.",
        exam: "Armas intro, verso, coro, final."
      },
      {
        title: "Rellenos",
        what: "Notas en los huecos donde no canta la voz. Nunca encima.",
        why: "Asi suenas profesional, no tapas.",
        see: "Huecos marcados.",
        listen: "Suena relleno en el hueco.",
        play: "Acompanas y en el hueco tocas 2 notas de relleno.",
        mistake: "Tocar encima de la voz.",
        practice: "Tocas relleno en el hueco, no encima.",
        check: "Tocas relleno en el hueco.",
        exam: "Tocas relleno en el hueco."
      }
    ]
  },
  {
    id: 23,
    level: 5,
    title: "Trucos avanzados",
    subtitle: "Sincopa, dominante secundario, tritonal, modal",
    concepts: [
      {
        title: "Sincopa y contratiempo",
        what: "Acentuar entre los tiempos. Suena a latin, gospel, funk.",
        why: "Asi dejas de sonar cuadrado.",
        see: "Acento entre tiempos.",
        listen: "Suena a tiempo y despues en contratiempo.",
        play: "Tocas a tiempo y despues en contratiempo.",
        mistake: "Tocar siempre en el tiempo y sonar cuadrado.",
        practice: "Tocas un patron sincopado.",
        check: "Tocas un patron sincopado.",
        exam: "Tocas sincopa."
      },
      {
        title: "Dominante secundario",
        what: "A7 te lleva a Dm, porque A7 es el 5 de Dm.",
        why: "Asi le das mas fuerza a llegar a un acorde.",
        see: "A7 a Dm.",
        listen: "Suena A7-Dm.",
        play: "Toca A7-Dm.",
        mistake: "Usar A mayor. No, es A7.",
        practice: "Toca A7-Dm 3 veces.",
        check: "Te dicen dominante de Dm y dices A7.",
        exam: "Te dicen a que acorde lleva un dominante."
      },
      {
        title: "Sustituto tritonal",
        what: "Db7 suena parecido a G7, esta a 6 semitonos. Los puedes cambiar.",
        why: "Es un truco de jazz para sonar pro.",
        see: "G7 y Db7 a 6 semitonos.",
        listen: "Suena G7-C y despues Db7-C, suenan parecido.",
        play: "Toca G7-C y despues Db7-C.",
        mistake: "Pensar que son acordes diferentes. Suenan parecido.",
        practice: "Toca Db7-C.",
        check: "Sustituto de G7 es Db7.",
        exam: "Dices el sustituto tritonal."
      },
      {
        title: "Intercambio modal",
        what: "En Do mayor, tomas Fm del Do menor. Suena triste en medio de algo alegre.",
        why: "Asi le das color triste a una cancion alegre.",
        see: "Fm prestado en Do mayor.",
        listen: "Suena C-F-Fm-C.",
        play: "Toca C-F-Fm-C.",
        mistake: "Tocar F mayor siempre. A veces Fm suena mejor.",
        practice: "Toca C-F-Fm-C.",
        check: "Te dicen prestado en Do y tocas Fm.",
        exam: "Tocas intercambio modal."
      }
    ]
  },
  {
    id: 24,
    level: 5,
    title: "Estilos, en vivo y crear",
    subtitle: "Blues, worship, balada, gospel, latin, grabar",
    concepts: [
      {
        title: "Estilos",
        what: "Blues 12 compases: C7-F7-G7. Worship: add9 y sus. Balada: arpegio. Gospel: color y bajos que caminan. Latin: montuno sincopado.",
        why: "Con lo que ya sabes, puedes tocar 5 estilos.",
        see: "Tabla de estilos con sus acordes.",
        listen: "Suena 1 ejemplo de cada estilo.",
        play: "Tocas 1 ejemplo de cada estilo, con lo que ya sabes.",
        mistake: "Querer tocar gospel sin saber 7ma y sus. Primero 7ma y sus, despues gospel.",
        practice: "Tocas blues de 12 compases.",
        check: "Escuchas un estilo y dices cual es.",
        exam: "Escuchas y dices que estilo es."
      },
      {
        title: "En vivo",
        what: "Si fallas, sigues sin parar. Si te pierdes, bajo con izquierda. Tocas al 70 por ciento, no al 100 por ciento.",
        why: "En vivo no puedes parar y empezar de nuevo.",
        see: "Lista de que hacer si fallas.",
        listen: "Suena un error y como se sigue.",
        play: "Practicas fallar a proposito y seguir.",
        mistake: "Parar cuando fallas. Nadie lo nota si sigues.",
        practice: "Te pierdes y te quedas en el bajo.",
        check: "Te pierdes y te quedas en el bajo.",
        exam: "Te dicen que hacer si fallas en vivo."
      },
      {
        title: "Crear y grabar",
        what: "Componer con 4 acordes y una melodia. Grabar con celular en silencio. MIDI es informacion que puedes cambiar, audio es sonido que ya no puedes cambiar.",
        why: "Asi dejas de solo tocar canciones de otros y creas las tuyas.",
        see: "4 acordes mas melodia.",
        listen: "Suena cancion creada con 4 acordes.",
        play: "Creas 4 acordes mas melodia y lo grabas.",
        mistake: "Querer componer con 20 acordes. Con 4 es mejor.",
        practice: "Creas tu cancion de 4 acordes.",
        check: "Creas tu cancion de 4 acordes.",
        exam: "Creas una cancion de 4 acordes."
      }
    ]
  }
]
