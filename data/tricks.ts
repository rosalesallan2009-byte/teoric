export type Trick = { title: string; text: string; play?: string; link?: { label: string; to: string } }
export type TrickGroup = { id: string; title: string; tricks: Trick[] }

export const TRICKS: TrickGroup[] = [
  {
    id: 'ubicarte',
    title: 'Para ubicarte',
    tricks: [
      { title: 'El Do vive antes de las 2 negras', text: 'Busca cualquier grupo de 2 teclas negras. La blanca de su izquierda siempre es Do.', play: 'Do' },
      { title: 'El Fa vive antes de las 3 negras', text: 'Busca un grupo de 3 negras. La blanca de su izquierda siempre es Fa.', play: 'Fa' },
      { title: 'Las negras son tu braille', text: 'Toca sin mirar: palpa los grupos de 2 y 3 negras para saber dónde estás.' },
      { title: 'Una negra tiene dos nombres', text: 'Do# = Reb, Re# = Mib, Fa# = Solb, Sol# = Lab, La# = Sib. Es la misma tecla.', play: 'Do#' },
      { title: 'El patrón 2 y 3 se repite', text: 'Todo el piano es el mismo grupo de 2 negras y 3 negras repetido. Si sabes una octava, sabes todo el piano.' },
    ],
  },
  {
    id: 'acordes',
    title: 'Para armar acordes',
    tricks: [
      { title: 'Regla 4+3 mayor y 3+4 menor', text: 'Mayor: cuenta 4 semitonos y luego 3. Menor: 3 y luego 4. Do→Mi (4)→Sol (3) = C.', play: 'C Cm' },
      { title: 'Baja un solo dedo para hacer menor', text: 'De C a Cm solo baja el dedo del medio: Mi pasa a Mib.', play: 'C Cm' },
      { title: 'Sus4 y Sus2 con un dedo', text: 'Mueve solo la nota del medio. Csus4 = Do-Fa-Sol, Csus2 = Do-Re-Sol.', play: 'Csus4 C Csus2 C' },
      { title: 'Maj7 fácil con dos manos', text: 'Izquierda toca la raíz; derecha toca el acorde menor que empieza 4 semitonos arriba. Do + Em = Cmaj7.', play: 'Cmaj7' },
      { title: 'm7 fácil con dos manos', text: 'Izquierda la raíz; derecha el acorde mayor 3 semitonos arriba. La + C = Am7.', play: 'Am7' },
      { title: 'Hoja con Puntos', text: 'Imprime una plantilla con la escala marcada y ponla encima del teclado. Solo toca los puntos.', link: { label: 'Abrir Hoja con Puntos', to: 'hoja' } },
      { title: '4 acordes, 100 canciones', text: 'C-G-Am-F (1-5-6-4) sirve para cientos de canciones. Apréndelos primero.', play: 'C G Am F' },
      { title: 'La regla de la tercera', text: 'La nota del medio decide todo: 4 semitonos sobre la raíz es mayor, 3 es menor.' },
    ],
  },
  {
    id: 'pro',
    title: 'Para sonar profesional',
    tricks: [
      { title: 'Los 6 acordes de cualquier tono', text: 'Grados 1-4-5 son mayores; 2-3-6 son menores. En Do: C F G y Dm Em Am.', play: 'C Dm Em F G Am', link: { label: 'Ver en el Círculo', to: 'circulo' } },
      { title: 'Quédate cerca, usa inversiones', text: 'De C a Am solo cambia Sol por La. No saltes con toda la mano.', play: 'C Am' },
      { title: 'Cambia el pedal después del acorde', text: 'Toca el acorde nuevo, suelta el pedal y vuelve a pisar. Así no se ensucia.' },
      { title: 'Octavas en la izquierda', text: 'Meñique y pulgar tocan la misma nota en dos alturas. Suena lleno.' },
      { title: 'Menos notas, más espacio', text: 'No toques todo todo el tiempo. El silencio también es música.' },
      { title: 'No toques acordes muy abajo', text: 'Acordes completos en los graves suenan a barro. Abajo solo el bajo.' },
      { title: 'La nota de arriba es la que se oye', text: 'Elige la inversión según la nota más aguda: esa es la que canta.' },
      { title: 'Truco Add9', text: 'Al acorde mayor súmale la 2da arriba. C + Re = Cadd9, suena moderno.', play: 'C Cadd9' },
      { title: 'El bajo te dice el acorde', text: 'Si el bajo toca Sol, lo más probable es que el acorde sea G.' },
      { title: '1-4-5', text: 'En Do: C=1, F=4, G=5. Con estos tres acordes acompañas casi todo.', play: 'C F G C' },
      { title: 'Pulgar por debajo en el dedo 3', text: 'En escalas, al llegar al dedo 3 pasa el pulgar por debajo y sigue.' },
      { title: 'Sus4 para el coro', text: 'Antes de entrar al coro toca Csus4 y resuelve a C. Crea expectativa.', play: 'Csus4 C' },
      { title: 'Pedal: pisas, sueltas, pisas', text: 'Cada vez que cambias de acorde, levanta y vuelve a pisar el pedal.' },
      { title: 'Pentatónica para improvisar', text: 'En Do: Do-Re-Mi-Sol-La. Sobre C-Am-F-G casi nunca suena mal.', play: 'Do Re Mi Sol La' },
      { title: 'Final Pro', text: 'Termina con C-G-C lento y deja sonar el último acorde.', play: 'C G C' },
      { title: 'Meñique en el bajo', text: 'La izquierda usa el meñique para el bajo; así la mano queda libre para la octava.' },
    ],
  },
  {
    id: 'practicar',
    title: 'Para practicar mejor',
    tricks: [
      { title: 'Lento es rápido', text: 'Baja la velocidad hasta que salga perfecto. Luego sube de 5 en 5 BPM.' },
      { title: 'Manos separadas, luego juntas', text: 'Aprende cada mano sola. Cuando salgan bien, júntalas lento.' },
      { title: 'Solo el pedazo difícil', text: 'Toma 2 compases difíciles y repítelos 10 veces. No toques toda la canción.' },
      { title: 'Grábate con el celular', text: 'Al escucharte notas errores que mientras tocas no oyes.' },
      { title: 'Cambia de tono lo que sabes', text: 'Toca lo mismo en Do, luego en Sol, luego en Re. Así entiendes de verdad.', play: 'C G D' },
      { title: 'Cierra los ojos un minuto', text: 'Toca sin mirar un minuto al día. Tus manos aprenden el teclado solas.' },
    ],
  },
  {
    id: 'vivo',
    title: 'Para tocar en vivo',
    tricks: [
      { title: 'Si te pierdes, quédate en el bajo', text: 'Suelta la derecha y toca solo la base con la izquierda hasta ubicarte.' },
      { title: 'Nunca pares ni hagas caras', text: 'Si fallas, sigue. El público casi nunca lo nota.' },
      { title: 'Escucha el bajo', text: 'El bajista te dice el acorde: busca su nota y arma el acorde encima.' },
      { title: 'Sube de tono el último coro', text: 'De Do a Re: pasa por A (el 5 de Re) y entra en D.', play: 'C A D' },
      { title: 'Ten un final listo', text: 'Memoriza un final 4-5-1 lento. En Do: F-G-C.', play: 'F G C' },
      { title: 'Anota con números', text: 'Escribe 1-5-6-4 en vez de C-G-Am-F. Si cambian el tono, no reescribes nada.' },
    ],
  },
]

export const TRICK_COUNT = TRICKS.reduce((n, g) => n + g.tricks.length, 0)
