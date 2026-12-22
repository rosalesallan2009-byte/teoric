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

export const LEVELS = [
  { id: 1, title: 'Nivel 1 - Principiante', subtitle: 'El piano, notas, cifrado, dedos, pulso' },
  { id: 2, title: 'Nivel 2 - Basico', subtitle: 'Tono, sostenidos, escalas, acordes' },
  { id: 3, title: 'Nivel 3 - Intermedio', subtitle: 'Numeros, progresiones, menor, pentatonica' },
  { id: 4, title: 'Nivel 4 - Avanzado', subtitle: 'Inversiones, color, cadencias, acompanar' },
  { id: 5, title: 'Nivel 5 - Pro', subtitle: 'Trucos, estilos, en vivo, crear' },
]

const c = (title: string, what: string, why: string, see: string, listen: string, play: string, mistake: string, practice: string, check: string, exam: string): Concept => ({ title, what, why, see, listen, play, mistake, practice, check, exam })

export const MODULES: Module[] = [
  { id: 1, level: 1, title: 'Conoce tu piano', subtitle: 'Blancas, negras, grave y agudo', concepts: [
    c('Blancas y negras', 'El piano tiene grupos de 2 negras y 3 negras que se repiten.', 'Para encontrar cualquier nota sin perderte.', 'Mira: 2 negras juntas, 3 negras juntas, y se repite.', 'Escucha como suena distinto el grupo de 2 y el de 3.', 'grupo-2', 'Confundir los grupos y empezar en cualquier tecla.', 'Encuentra 5 grupos de 2 negras en 1 minuto.', '¿Cuantas negras tiene el grupo chiquito? 2', 'Te preguntan: ¿cuantas negras tiene el grupo chiquito?'),
    c('Grave y agudo', 'Grave = abajo, a la izquierda. Agudo = arriba, a la derecha.', 'Para saber donde tocar sin mirar las manos.', 'Izquierda = grave, derecha = agudo.', 'Toca una tecla de la izquierda y una de la derecha.', 'grave', 'Tocar grave con la mano derecha arriba.', 'Toca 3 graves y 3 agudos, alternando.', '¿Donde suena grave? Izquierda', '¿Donde suena grave?'),
    c('Do central', 'Do es la blanca antes del grupo de 2 negras. El Do central esta en el medio.', 'Es tu punto de inicio para todo.', 'Busca el grupo de 2 negras del centro. La blanca antes es Do.', 'Toca Do central, suena en el medio, ni grave ni agudo.', 'C', 'Creer que cualquier Do es el central.', 'Encuentra 3 Do en el piano.', 'Toca Do central.', '¿Donde esta Do central?'),
  ]},
  { id: 2, level: 1, title: 'Las 7 notas', subtitle: 'Do Re Mi Fa Sol La Si', concepts: [
    c('Las 7 notas', 'Solo hay 7 notas blancas: Do Re Mi Fa Sol La Si, y se repiten.', 'Para nombrar cualquier tecla blanca.', 'Do es antes del grupo de 2. Re esta entre las 2 negras.', 'Toca Do-Re-Mi-Fa-Sol-La-Si en orden.', 'C-D-E-F-G-A-B', 'Decir Do-Re-Mi y saltarse Fa.', 'Toca las 7 notas subiendo y bajando.', '¿Despues de Mi que viene? Fa', 'Orden de las 7 notas'),
    c('Cifrado: C D E F G A B', 'Do=C, Re=D, Mi=E, Fa=F, Sol=G, La=A, Si=B. Es lo mismo.', 'Porque las canciones usan letras, no Do-Re-Mi.', 'C es Do, D es Re, E es Mi.', 'Escucha C y Do, suenan igual.', 'C', 'Creer que C es otra nota distinta a Do.', 'Di en voz alta: C=Do, D=Re, E=Mi.', '¿Que nota es C? Do', 'Cifrado de las 7 notas'),
  ]},
  { id: 3, level: 1, title: 'Dedos y postura', subtitle: '1-2-3-4-5, sin tension', concepts: [
    c('Numeros de dedos', 'Pulgar=1, indice=2, medio=3, anular=4, menique=5. En las dos manos.', 'Para tocar sin cruzar los dedos mal.', 'Mira tu mano derecha: 1 a la izquierda, 5 a la derecha.', 'Toca con 1-2-3-4-5 subiendo.', 'C-D-E-F-G', 'Tocar todo con el indice.', 'Toca C-D-E-F-G con 1-2-3-4-5.', '¿Que dedo es el pulgar? 1', 'Numeros de dedos'),
    c('Postura', 'Manos redondas, como agarrando una pelotita. Munecas rectas.', 'Para no cansarte y tocar rapido despues.', 'Mira tu mano: dedos curvos, no planos.', 'Toca 5 notas suaves, sin golpear.', 'C-D-E-D-C', 'Tocar con dedos tiesos y muneca caida.', 'Toca 1 minuto con manos redondas.', '¿Como van las manos? Redondas', 'Postura'),
  ]},
  { id: 4, level: 1, title: 'Pulso y ritmo', subtitle: '1-2-3-4, negras y silencios', concepts: [
    c('Pulso', 'Pulso es el latido de la musica. Siempre igual: 1-2-3-4, 1-2-3-4.', 'Para no irte rapido o lento.', 'Aplaude 1-2-3-4 sin parar.', 'Escucha el metronomo en 1-2-3-4.', 'C', 'Acelerar cuando te emocionas.', 'Aplaude 1-2-3-4 por 30 segundos.', '¿El pulso cambia? No', 'Pulso'),
    c('Negras y silencios', 'Negra = 1 golpe. Silencio = no tocas, pero cuentas.', 'Para tocar con ritmo, no solo notas.', 'Toca C, silencio, C, silencio.', 'Escucha: toca - silencio - toca - silencio.', 'C', 'Tocar en el silencio.', 'Toca C, cuenta 1-2, toca C.', '¿Cuanto vale una negra? 1 golpe', 'Negras'),
  ]},
  { id: 5, level: 1, title: 'Tu primera melodia', subtitle: 'Toca una cancion con 5 notas', concepts: [
    c('Melodia con 5 notas', 'Con C-D-E-F-G ya puedes tocar canciones.', 'Para que toques algo real desde el primer dia.', 'C-D-E-F-G en el centro.', 'Escucha la melodia y repitela.', 'C-D-E-F-G', 'Tocar sin contar el pulso.', 'Toca C-D-E-F-G 3 veces seguidas.', 'Toca C-D-E-F-G sin parar.', 'Melodia con 5 notas'),
    c('Subir y bajar', 'Subir = a la derecha. Bajar = a la izquierda.', 'Para leer melodias sin notas escritas.', 'Sube C-D-E, baja E-D-C.', 'Escucha subir y bajar.', 'C-D-E-D-C', 'Confundir subir con tocar mas fuerte.', 'Sube y baja 5 veces.', '¿Subir es a la derecha? Si', 'Subir y bajar'),
  ]},
  { id: 6, level: 2, title: 'Tono y semitono', subtitle: '1 tecla = semitono, 2 teclas = tono', concepts: [
    c('Semitono y tono', 'Semitono = 1 tecla al lado. Tono = 2 teclas.', 'Para entender sostenidos y escalas.', 'De C a C# hay 1 tecla = semitono. De C a D hay 2 = tono.', 'Toca C, C#, D. Escucha el paso chiquito y el grande.', 'C-C#-D', 'Creer que tono y semitono son lo mismo.', 'Toca C a D: ¿cuantas teclas? 2 = tono.', '¿Cuantas teclas es un tono? 2', 'Tono y semitono'),
    c('Sostenido y bemol', '# sube 1 tecla. b baja 1 tecla. C# es igual que Db.', 'Porque una misma tecla negra tiene 2 nombres.', 'C# es la negra despues de C. Db es la misma negra, pero antes de D.', 'Toca C# y Db, suenan igual.', 'C#', 'Creer que C# y Db son teclas distintas.', 'Toca todas las negras y di sus 2 nombres.', '¿C# es igual que Db? Si', 'Enarmonia C# = Db'),
  ]},
  { id: 7, level: 2, title: 'Escala de Do mayor', subtitle: 'Tono-Tono-Semitono-Tono-Tono-Tono-Semitono', concepts: [
    c('Escala de Do mayor', 'Do mayor = solo blancas: C-D-E-F-G-A-B-C. Patron T-T-S-T-T-T-S.', 'Es la escala base de todo.', 'C-D-E-F-G-A-B-C, sin negras.', 'Toca la escala subiendo, suena alegre.', 'C-D-E-F-G-A-B-C', 'Tocar C# en Do mayor.', 'Toca la escala 3 veces.', '¿Que notas tiene Do mayor? Solo blancas', 'Escala de Do mayor'),
    c('Tocar escala con dedos', 'Derecha: 1-2-3, pasa 1, 2-3-4-5. Izquierda: 5-4-3-2-1, pasa 3, 2-1.', 'Para tocar escalas rapido sin trabarte.', 'Mira el paso del pulgar.', 'Toca lento con dedos correctos.', 'C-D-E-F-G-A-B-C', 'No pasar el pulgar y quedarte sin dedos.', 'Toca escala lenta con dedos 5 veces.', '¿Con que dedo pasas? Pulgar 1', 'Dedos de escala'),
  ]},
  { id: 8, level: 2, title: 'Acordes mayores', subtitle: 'Regla 4+3, C - F - G', concepts: [
    c('Que es un acorde', '3 notas juntas, saltando una tecla: 1-3-5. Ej: C-E-G.', 'Para acompanar canciones.', 'C, salta D, E, salta F, G.', 'Toca C solo, luego C-E-G juntos.', 'C-E-G', 'Tocar 3 notas seguidas, no juntas.', 'Toca C-E-G 5 veces.', '¿Cuantas notas tiene un acorde? 3', 'Acordes'),
    c('Regla 4+3', 'Mayor = 4 semitonos + 3 semitonos. C a E = 4, E a G = 3.', 'Para formar cualquier mayor sin memorizar.', 'De C cuenta 4 teclas a E, luego 3 a G.', 'Escucha C mayor, suena alegre.', 'C-E-G', 'Contar 3+4 y que te salga menor.', 'Forma F mayor: F-A-C.', '¿Mayor es 4+3? Si', 'Regla 4+3'),
    c('C - F - G', 'Los 3 acordes base de Do: C, F, G. Con esos tocas mil canciones.', 'Para acompanar tu primera cancion.', 'C = C-E-G, F = F-A-C, G = G-B-D.', 'Toca C-F-G, suena a cancion.', 'C-F-G', 'Tocar F con dedos mal puestos.', 'Toca C-F-G 3 veces en pulso.', '¿Cuales son los 3 de Do? C-F-G', 'C-F-G'),
  ]},
  { id: 9, level: 2, title: 'Acordes menores', subtitle: 'Regla 3+4, Am - Dm - Em', concepts: [
    c('Regla 3+4', 'Menor = 3 semitonos + 4 semitonos. A a C = 3, C a E = 4.', 'Para formar cualquier menor.', 'De A cuenta 3 a C, luego 4 a E.', 'Escucha Am, suena triste.', 'A-C-E', 'Confundir 4+3 con 3+4.', 'Forma Dm: D-F-A.', '¿Menor es 3+4? Si', 'Regla 3+4'),
    c('Am - Dm - Em', 'Los 3 menores de Do: Am, Dm, Em.', 'Para tocar canciones tristes.', 'Am = A-C-E, Dm = D-F-A, Em = E-G-B.', 'Toca Am-Dm-Em.', 'Am-Dm-Em', 'Tocar Am como mayor.', 'Toca Am-Dm-Em en pulso.', '¿Cuales son los menores de Do? Am-Dm-Em', 'Menores de Do'),
  ]},
  { id: 10, level: 2, title: 'Mano izquierda: bajo', subtitle: 'Bajo + acorde, 1-5', concepts: [
    c('Bajo 1-5', 'Izquierda toca la nota 1 y la 5 del acorde. En C: C y G.', 'Para que suene lleno, como en canciones.', 'En C: izquierda C, luego G.', 'Toca bajo C-G, suena grave y lleno.', 'C-G', 'Tocar bajo con la derecha.', 'Toca bajo C-G 5 veces.', '¿Bajo 1-5 en C es? C-G', 'Bajo 1-5'),
    c('Juntas las dos manos', 'Izquierda bajo, derecha acorde. Juntas en pulso.', 'Para acompanar de verdad.', 'Izquierda C-G, derecha C-E-G.', 'Escucha juntas, suena a cancion.', 'C-E-G', 'Tocar las manos a destiempo.', 'Toca 4 veces: bajo + acorde.', '¿Que toca la izquierda? Bajo', 'Dos manos'),
  ]},
  { id: 11, level: 3, title: 'Numeros: I-V-vi-IV', subtitle: '1-5-6-4 en Do', concepts: [
    c('Numeros en Do', 'En Do: 1=C, 2=Dm, 3=Em, 4=F, 5=G, 6=Am, 7=Bdim.', 'Para tocar en cualquier tono sin memorizar 100 acordes.', '1=C, 4=F, 5=G, 6=Am.', 'Toca 1-5-6-4: C-G-Am-F.', 'C-G-Am-F', 'Creer que 1 siempre es C en todos los tonos.', 'Toca 1-5-6-4 en Do.', '¿Que es 1 en Do? C', 'Numeros'),
    c('Progresion famosa', '1-5-6-4 es la progresion de mil canciones pop.', 'Para tocar canciones rapido.', 'C-G-Am-F, repite.', 'Escucha, la has oido en la radio.', 'C-G-Am-F', 'Tocar sin pulso.', 'Toca 1-5-6-4 por 1 minuto.', '¿1-5-6-4 en Do es? C-G-Am-F', '1-5-6-4'),
  ]},
  { id: 12, level: 3, title: 'Cambiar de tono', subtitle: 'Transponer con numeros', concepts: [
    c('Cambiar de tono', 'Si la cancion es C-G-Am-F, en Sol es G-D-Em-C. Los numeros no cambian.', 'Para cantar comodo sin sufrir.', '1-5-6-4 en Sol: G-D-Em-C.', 'Toca 1-5-6-4 en Sol.', 'G-D-Em-C', 'Cambiar los numeros al cambiar de tono.', 'Toca 1-5-6-4 en Sol y en Fa.', '¿1-5-6-4 en Sol es? G-D-Em-C', 'Transponer'),
    c('Tono de la cancion', 'Tono = acorde 1. Si termina en G, probablemente es Sol.', 'Para saber en que tono tocar.', 'Busca el acorde que suena a casa.', 'Escucha donde descansa la cancion.', 'G', 'Creer que el primer acorde es el tono.', 'Escucha una cancion y busca su casa.', '¿Tono es el acorde 1? Si', 'Tono'),
  ]},
  { id: 13, level: 3, title: 'Escala menor', subtitle: 'Am, triste, patron T-S-T-T-S-T-T', concepts: [
    c('Menor natural', 'Am = A-B-C-D-E-F-G-A. Solo blancas, pero empieza en La.', 'Para tocar canciones tristes.', 'A-B-C-D-E-F-G-A.', 'Toca Am, suena triste.', 'A-B-C-D-E-F-G-A', 'Creer que menor es solo mayor triste.', 'Toca escala de Am 3 veces.', '¿Am tiene sostenidos? No', 'Escala menor'),
    c('Relativo menor', 'Cada mayor tiene un menor con las mismas notas. C mayor = Am.', 'Para cambiar de alegre a triste facil.', 'C mayor y Am usan las mismas blancas.', 'Toca C mayor, luego Am.', 'A-C-E', 'Confundir relativo con paralelo.', 'Toca C y Am alternando.', '¿Relativo de C es? Am', 'Relativo menor'),
  ]},
  { id: 14, level: 3, title: 'Pentatonica', subtitle: '5 notas para improvisar', concepts: [
    c('Pentatonica mayor', 'Pentatonica = 5 notas. En Do: C-D-E-G-A. Sin F y sin B.', 'Para improvisar sin que suene mal.', 'Quita F y B de Do mayor.', 'Improvisa con C-D-E-G-A, todo suena bien.', 'C-D-E-G-A', 'Usar todas las 7 notas y que suene mal.', 'Improvisa 1 minuto con 5 notas.', '¿Cuantas notas tiene? 5', 'Pentatonica'),
    c('Pentatonica menor', 'En Am: A-C-D-E-G. Es la de rock y blues.', 'Para solos de rock.', 'A-C-D-E-G.', 'Toca A-C-D-E-G.', 'A-C-D-E-G', 'Tocar pentatonica mayor en cancion menor.', 'Improvisa con Am pentatonica.', '¿Pentatonica menor en Am es? A-C-D-E-G', 'Pentatonica menor'),
  ]},
  { id: 15, level: 3, title: 'Ritmos de acompanamiento', subtitle: 'Bam-cha-cha, balada, pop', concepts: [
    c('Bam-cha-cha', 'Izquierda: bajo, derecha: cha-cha. Bajo en 1, acorde en 2 y 3.', 'Para acompanar baladas y pop.', '1: bajo, 2: acorde, 3: acorde.', 'Escucha Bam-cha-cha.', 'C', 'Tocar todo en 1.', 'Toca Bam-cha-cha con C-F-G.', '¿Bam-cha-cha es bajo en 1? Si', 'Bam-cha-cha'),
    c('Pop 1-5-6-4 con ritmo', 'Toca 1-5-6-4 con ritmo Bam-cha-cha.', 'Para tocar canciones completas.', 'C-G-Am-F con ritmo.', 'Toca C-G-Am-F con ritmo.', 'C-G-Am-F', 'Tocar sin pulso.', 'Toca 1-5-6-4 con ritmo 1 minuto.', '¿Pop usa 1-5-6-4? Si', 'Pop con ritmo'),
  ]},
  { id: 16, level: 4, title: 'Inversiones', subtitle: 'Mismo acorde, otro orden', concepts: [
    c('Inversion', 'Inversion = mismo acorde, pero el bajo es otra nota. C/E = C con bajo en E.', 'Para que la mano no salte tanto.', 'C-E-G, 1ra inversion: E-G-C.', 'Toca C y C/E, suenan parecido.', 'C-E-G', 'Creer que es otro acorde.', 'Toca C en 3 posiciones.', '¿C/E es C? Si', 'Inversiones'),
    c('Mano sin saltos', 'Usa inversiones para moverte poco: C - F/C - G/B.', 'Para tocar fluido.', 'C, luego F con bajo C, luego G con bajo B.', 'Toca C-F-G sin saltar.', 'C-F-G', 'Saltar toda la mano en cada acorde.', 'Toca C-F-G con inversiones.', '¿Inversion ayuda a no saltar? Si', 'Sin saltos'),
  ]},
  { id: 17, level: 4, title: 'Acordes con color', subtitle: '7, maj7, m7, sus, add9', concepts: [
    c('7 y maj7', 'C7 = C-E-G-Bb. Cmaj7 = C-E-G-B. Suena mas moderno.', 'Para que tus acordes suenen profesionales.', 'C7 tiene Bb, Cmaj7 tiene B.', 'Escucha C, C7, Cmaj7.', 'C-E-G-Bb', 'Confundir 7 con maj7.', 'Toca C, C7, Cmaj7.', '¿C7 tiene Bb? Si', '7 y maj7'),
    c('sus y add9', 'Csus4 = C-F-G. Cadd9 = C-E-G-D. Suenan abiertos.', 'Para dar aire a tus canciones.', 'Sus cambia la 3ra por la 4ta.', 'Escucha Csus4, pide volver a C.', 'C-F-G', 'Dejar sus sonando para siempre.', 'Toca C - Csus4 - C.', '¿Sus4 cambia la 3ra? Si', 'Sus'),
  ]},
  { id: 18, level: 4, title: 'Cadencias', subtitle: 'V-I, IV-V-I, ii-V-I', concepts: [
    c('V-I', 'V-I es la cadencia que cierra. En Do: G-C. Suena a final.', 'Para terminar canciones.', 'G-C.', 'Escucha G-C, suena a final.', 'G-C', 'Terminar en V.', 'Toca V-I 5 veces.', '¿V-I en Do es? G-C', 'V-I'),
    c('ii-V-I', 'ii-V-I = Dm-G-C. Es la base del jazz y pop.', 'Para sonar mas avanzado.', 'Dm-G-C.', 'Escucha Dm-G-C.', 'Dm-G-C', 'Tocar ii-V-I sin pulso.', 'Toca ii-V-I en Do y en Sol.', '¿ii-V-I en Do es? Dm-G-C', 'ii-V-I'),
  ]},
  { id: 19, level: 4, title: 'Acompanar una cancion', subtitle: 'Intro, verso, coro', concepts: [
    c('Estructura', 'Intro - Verso - Coro - Verso - Coro - Final. Cada parte usa distintos acordes.', 'Para no tocar lo mismo todo el tiempo.', 'Intro suave, Coro mas fuerte.', 'Escucha una cancion y marca intro-verso-coro.', 'C-G-Am-F', 'Tocar coro igual que verso.', 'Marca intro-verso-coro en una cancion.', '¿Coro es mas fuerte? Si', 'Estructura'),
    c('Acompanar cantando', 'Izquierda bajo, derecha acorde, y cantas encima.', 'Para tocar y cantar a la vez.', 'Toca bajo + acorde suave, canta encima.', 'Toca C-G-Am-F y canta.', 'C-G-Am-F', 'Tocar muy fuerte y no oirte cantar.', 'Toca y canta 1 cancion.', '¿Acompanar es bajo + acorde? Si', 'Acompanar'),
  ]},
  { id: 20, level: 4, title: 'Blues y 12 compases', subtitle: 'I-IV-V en blues', concepts: [
    c('Blues 12 compases', 'Blues = 12 compases: I-I-I-I, IV-IV-I-I, V-IV-I-V. En Do: C-C-C-C, F-F-C-C, G-F-C-G.', 'Para tocar blues de verdad.', 'C 4 veces, F 2, C 2, G-F-C-G.', 'Toca blues 12 compases.', 'C-F-G', 'Tocar blues sin swing.', 'Toca blues completo 2 veces.', '¿Blues tiene 12 compases? Si', 'Blues'),
    c('Escala blues', 'Blues = pentatonica menor + nota azul. En Am: A-C-D-Eb-E-G.', 'Para solos de blues.', 'A-C-D-Eb-E-G.', 'Improvisa con escala blues.', 'A-C-D-Eb-E-G', 'Usar escala mayor en blues.', 'Improvisa blues 1 minuto.', '¿Blues tiene nota azul? Si', 'Escala blues'),
  ]},
  { id: 21, level: 5, title: 'Trucos pro', subtitle: 'Acordes de paso, adornos', concepts: [
    c('Acorde de paso', 'Acorde de paso = acorde chiquito entre 2 acordes para conectar. Ej: C - C#dim - Dm.', 'Para sonar pro y no saltar.', 'C, luego C#dim, luego Dm.', 'Escucha C - C#dim - Dm, suena suave.', 'C-C#dim-Dm', 'Meter acordes de paso en todos lados.', 'Toca C - C#dim - Dm.', '¿Acorde de paso conecta? Si', 'Acorde de paso'),
    c('Adornos', 'Adorno = nota de paso, mordente, nota vecina. No cambia el acorde.', 'Para que tu melodia suene mas bonita.', 'Toca C-D-E, agrega D como adorno.', 'Escucha con y sin adorno.', 'C-D-E', 'Llenar de adornos y perder la melodia.', 'Toca una melodia con 1 adorno.', '¿Adorno cambia el acorde? No', 'Adornos'),
  ]},
  { id: 22, level: 5, title: 'Estilos', subtitle: 'Pop, balada, rock, gospel, salsa', concepts: [
    c('Pop y balada', 'Pop = 1-5-6-4 con ritmo suave. Balada = lento, con maj7 y add9.', 'Para tocar en distintos estilos.', 'Pop: C-G-Am-F. Balada: Cmaj7-Fmaj7.', 'Toca pop y balada.', 'C-G-Am-F', 'Tocar balada rapido como pop.', 'Toca 1 pop y 1 balada.', '¿Balada usa maj7? Si', 'Pop y balada'),
    c('Rock y gospel', 'Rock = acordes con 5ta y ritmo fuerte. Gospel = 7, 9, y mucho color.', 'Para sonar en banda.', 'Rock: C5-G5. Gospel: C9-F9.', 'Toca rock y gospel.', 'C-G', 'Tocar gospel como pop.', 'Toca rock 1 minuto.', '¿Gospel usa 9? Si', 'Rock y gospel'),
  ]},
  { id: 23, level: 5, title: 'Tocar en vivo', subtitle: 'Sin parar, con errores, con banda', concepts: [
    c('Seguir aunque te equivoques', 'En vivo no paras. Si te equivocas, sigues en el siguiente compas.', 'Para no arruinar la cancion en vivo.', 'Si fallas, mira el siguiente acorde y sigue.', 'Toca y sigue aunque falles.', 'C-G-Am-F', 'Parar y volver a empezar.', 'Toca 1-5-6-4 sin parar aunque falles.', '¿En vivo paras si fallas? No', 'En vivo'),
    c('Escuchar a la banda', 'Escucha el bajo y la bateria, no solo tu piano.', 'Para tocar en grupo.', 'Sigue el pulso de la bateria.', 'Toca con bateria.', 'C', 'Tocar mas fuerte que todos.', 'Toca con una cancion de fondo.', '¿Escuchas a la banda? Si', 'Banda'),
  ]},
  { id: 24, level: 5, title: 'Crea tu cancion', subtitle: 'Tu primera cancion completa', concepts: [
    c('Tu progresion', 'Elige una progresion: 1-5-6-4, o 1-6-4-5, o 1-4-5-1.', 'Para crear tu cancion.', 'Elige 4 acordes.', 'Toca tu progresion.', 'C-G-Am-F', 'Copiar una cancion entera.', 'Toca tu progresion 3 veces.', '¿Tu cancion tiene 4 acordes? Si', 'Tu progresion'),
    c('Tu melodia', 'Con pentatonica crea una melodia sobre tu progresion.', 'Para que sea tuya de verdad.', 'Improvisa con 5 notas sobre tu progresion.', 'Toca progresion + melodia.', 'C-D-E-G-A', 'Hacer melodia muy larga.', 'Graba tu cancion de 30 segundos.', '¿Melodia con pentatonica? Si', 'Tu melodia'),
  ]},
]
