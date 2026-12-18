"use client";
import { useState } from "react";

type Truco = [string, string, string]; // [categoria, titulo, descripcion]

const TRUCOS: Truco[] = [
 // ===== PARA UBICARTE - 30 =====
 ["Para ubicarte","El Do vive antes de las 2 negras","Busca cualquier grupo de 2 teclas negras. La blanca de su izquierda siempre es Do."],
 ["Para ubicarte","El Fa vive antes de las 3 negras","Busca un grupo de 3 negras. La blanca de su izquierda siempre es Fa."],
 ["Para ubicarte","Las negras son tu braille","Toca sin mirar, palpa los grupos de 2 y 3 negras para saber dónde estás."],
 ["Para ubicarte","Una negra tiene dos nombres","Do# = Reb. Re# = Mib. Fa# = Solb. Sol# = Lab. La# = Sib. Es la misma tecla."],
 ["Para ubicarte","El patrón 2 y 3 se repite","Todo el piano es el mismo grupo de 2 negras y 3 negras repetido. Si sabes una octava, sabes todo el piano."],
 ["Para ubicarte","Do central es tu casa","El Do del medio del piano es tu punto de partida. Todo lo mides desde ahí."],
 ["Para ubicarte","Cuenta blancas, no teclas","Do-Re-Mi-Fa-Sol-La-Si. Repite en voz alta mientras tocas, así memorizas el orden."],
 ["Para ubicarte","Mi-Fa y Si-Do son vecinos","Entre Mi-Fa y Si-Do no hay tecla negra. Son semitono directo. Ahí mucha gente se pierde."],
 ["Para ubicarte","Marca el Do con una pegatina","Pon un puntito en un solo Do. Cuando te pierdas, vuelve a ese Do."],
 ["Para ubicarte","Aprende primero Do Mayor","Do Mayor no tiene teclas negras. Es la escala más fácil para ubicarte."],
 ["Para ubicarte","Subir es a la derecha","Derecha = más agudo. Izquierda = más grave. Siempre."],
 ["Para ubicarte","La octava es el mismo nombre","Do grave y Do agudo se llaman igual. Solo cambia la altura."],
 ["Para ubicarte","Toca con los ojos cerrados","Cierra los ojos 1 minuto al día. Tus manos aprenden el teclado solas."],
 ["Para ubicarte","Dedos 1 y 5 son anclas","Pulgar (1) y meñique (5) te dicen dónde estás. Si los pierdes, vuelve al Do."],
 ["Para ubicarte","Los 2 pulgares se miran","En Do central, pulgar izquierdo y derecho casi se tocan. Ahí empieza todo."],
 ["Para ubicarte","No mires las manos, mira la partitura","Si miras tus manos todo el tiempo, te pierdes. Mira adelante, siente las teclas."],
 ["Para ubicarte","Aprende los 5 Do del piano","Hay un Do grave, Do central, Do agudo, y 2 más. Encuéntralos todos en 10 segundos."],
 ["Para ubicarte","Sol está después del grupo de 3","Después de las 3 negras, la blanca es Sol. Úsalo como segundo punto."],
 ["Para ubicarte","Re está entre las 2 negras","Entre las 2 negras vive Re. Es la tecla blanca del medio."],
 ["Para ubicarte","La está después de las 3 negras","La última blanca del grupo de 3 es La. Ahí empieza La menor."],
 ["Para ubicarte","Siente el hueco entre Mi-Fa","Entre Mi y Fa no hay negra, hay un hueco. Tócalo y memorízalo."],
 ["Para ubicarte","Practica saltos de octava","Toca Do grave, salta a Do agudo sin mirar. Repite 10 veces. Así calibras la distancia."],
 ["Para ubicarte","Usa el espejo del piano","Si tu piano tiene tapa, mira el reflejo para ver tus manos sin bajar la cabeza."],
 ["Para ubicarte","Nombra en voz alta","Cada vez que tocas una tecla, di su nombre: Do, Mi, Sol. En 1 semana ya no te pierdes."],
 ["Para ubicarte","El piano es un mapa, no un laberinto","Solo hay 12 notas que se repiten. No son 88 notas distintas."],
 ["Para ubicarte","Empieza siempre desde Do","Aunque vayas a tocar en otra tonalidad, ubícate primero en Do y luego muévete."],
 ["Para ubicarte","La mano izquierda va a lo grave","Izquierda = graves = bajo. Derecha = agudos = melodía. No las cruces."],
 ["Para ubicarte","Dos negras = Do, Re, Mi","Las blancas alrededor de las 2 negras son Do (izq), Re (medio), Mi (der)."],
 ["Para ubicarte","Tres negras = Fa, Sol, La, Si","Las blancas alrededor de las 3 negras son Fa, Sol, La, Si."],
 ["Para ubicarte","Si te pierdes, busca Fa","Fa es la blanca antes de las 3 negras. Desde Fa encuentras todo lo demás."],
 // ===== PARA ARMAR ACORDES - 30 =====
 ["Para armar acordes","Regla 4+3 mayor y 3+4 menor","Mayor: cuenta 4 semitonos y luego 3. Menor: 3 y luego 4. Do-Mi-Sol es Mayor. Do-Mib-Sol es menor."],
 ["Para armar acordes","Baja un solo dedo para hacer menor","De C a Cm solo baja el dedo del medio: Mi pasa a Mib."],
 ["Para armar acordes","Sus4 y Sus2 con un dedo","Mueve solo la nota del medio. Csus4 = Do-Fa-Sol. Csus2 = Do-Re-Sol."],
 ["Para armar acordes","Maj7 fácil con dos manos","Izquierda toca la raíz, derecha toca el acorde menor que empieza 4 semitonos arriba. Do + Em = Cmaj7."],
 ["Para armar acordes","m7 fácil con dos manos","Izquierda la raíz, derecha el acorde mayor 3 semitonos arriba. La + C = Am7."],
 ["Para armar acordes","4 acordes, 100 canciones","C-G-Am-F (1-5-6-4) sirve para cientos de canciones. Apréndelos primero."],
 ["Para armar acordes","La regla de la tercera","La nota del medio decide todo: 4 semitonos sobre la raíz es mayor, 3 es menor."],
 ["Para armar acordes","Acorde = 1-3-5","Todo acorde básico es nota 1, nota 3 y nota 5 de su escala. C = Do (1) - Mi (3) - Sol (5)."],
 ["Para armar acordes","Inversión = mismo acorde, otro orden","C = Do-Mi-Sol = Mi-Sol-Do = Sol-Do-Mi. Suena igual pero más cerca."],
 ["Para armar acordes","Quinta justa = poder","Raíz + 7 semitonos = 5ta. Es el sonido de rock. Do + Sol."],
 ["Para armar acordes","Añade la 7ma para sonar pro","C + Si = Cmaj7. C + Sib = C7. La 7ma cambia todo el color."],
 ["Para armar acordes","Power chord con 2 dedos","Solo raíz + 5ta. Do + Sol. Para rock, fácil y fuerte."],
 ["Para armar acordes","Acordes con 4 notas = jazz","1-3-5-7. C-E-G-B = Cmaj7. Suena elegante."],
 ["Para armar acordes","Disminuido = 3+3","3 semitonos + 3 semitonos. Do-Mib-Solb. Suena tenso, para pasar a otro acorde."],
 ["Para armar acordes","Aumentado = 4+4","4 + 4. Do-Mi-Sol#. Suena misterioso, de película."],
 ["Para armar acordes","No toques todo junto siempre","Toca las notas una por una: Do, luego Mi, luego Sol. Es arpegio, suena hermoso."],
 ["Para armar acordes","Mano izquierda = bajo + 5ta","Izquierda toca Do grave + Sol. Derecha toca el acorde completo. Suena lleno."],
 ["Para armar acordes","El bajo manda","Si la izquierda toca Sol, el oído cree que el acorde es Sol, aunque la derecha toque otra cosa."],
 ["Para armar acordes","Cambia un dedo, cambia el acorde","De C a Am solo cambia un dedo: Sol pasa a La. Practica ese cambio lento."],
 ["Para armar acordes","Acordes vecinos se parecen","C y Am se parecen. F y Dm se parecen. Por eso combinan tan bien."],
 ["Para armar acordes","Truco Add9","Al acorde mayor súmale la 2da arriba. C + Re = Cadd9. Suena moderno."],
 ["Para armar acordes","Sus4 para el coro","Antes de entrar al coro toca Csus4 y resuelve a C. Crea expectativa."],
 ["Para armar acordes","El 1-4-5 lo acompaña todo","En Do: C, F, G. Con esos tres acompañas casi todo."],
 ["Para armar acordes","Practica cambios en loop","C-F-G-C, 10 veces sin parar. Lento. Luego más rápido."],
 ["Para armar acordes","Dedos 1-3-5 para acordes","Pulgar, medio y meñique. Esa es la posición base para acordes en la derecha."],
 ["Para armar acordes","No aprietes, apoya","No aplastes las teclas. Apoya el peso de la mano. Suena más bonito y no te cansas."],
 ["Para armar acordes","Toca el acorde y canta la raíz","Toca C y canta Do. Toca F y canta Fa. Así conectas oído y mano."],
 ["Para armar acordes","Acordes con teclas negras = no tengas miedo","Eb, Ab, Bb son iguales, solo cambia la posición. La regla 4+3 sigue igual."],
 ["Para armar acordes","Si suena raro, revisa la tercera","Casi siempre el error está en la nota del medio. ¿Es Mi o Mib?"],
 ["Para armar acordes","Un acorde, 3 posiciones","Aprende C en 3 lugares del piano: grave, medio, agudo. Así no saltas tanto."],
 // ===== PARA SONAR PROFESIONAL - 30 =====
 ["Para sonar profesional","Los 6 acordes de cualquier tono","Grados 1-4-5 son mayores; 2-3-6 son menores. En Do: C-F-G y Dm-Em-Am."],
 ["Para sonar profesional","Quédate cerca, usa inversiones","De C a Am solo cambia Sol por La. No saltes con toda la mano."],
 ["Para sonar profesional","Cambia el pedal después del acorde","Toca el acorde nuevo, suelta el pedal y vuelve a pisar. Así no se ensucia."],
 ["Para sonar profesional","Octavas en la izquierda","Meñique y pulgar tocan la misma nota en dos alturas. Suena lleno."],
 ["Para sonar profesional","Menos notas, más espacio","No toques todo todo el tiempo. El silencio también es música."],
 ["Para sonar profesional","No toques acordes muy abajo","Acordes completos en los graves suenan a barro. Abajo solo el bajo."],
 ["Para sonar profesional","La nota de arriba es la que se oye","Elige la inversión según la nota más aguda: esa es la que canta."],
 ["Para sonar profesional","Truco Add9","Al acorde mayor súmale la 2da arriba. C + Re = Cadd9, suena moderno."],
 ["Para sonar profesional","El bajo te dice el acorde","Si el bajo toca Sol, lo más probable es que el acorde sea G."],
 ["Para sonar profesional","Pulgar por debajo en el dedo 3","En escalas, al llegar al dedo 3 pasa el pulgar por debajo y sigue."],
 ["Para sonar profesional","Sus4 para el coro","Antes de entrar al coro toca Csus4 y resuelve a C. Crea expectativa."],
 ["Para sonar profesional","Pedal: pisas, sueltas, pisas","Cada vez que cambias de acorde, levanta y vuelve a pisar el pedal."],
 ["Para sonar profesional","Pentatónica para improvisar","En Do: Do-Re-Mi-Sol-La. Sobre C-Am-F-G casi nunca suena mal."],
 ["Para sonar profesional","Final Pro","Termina con C-G-C lento y deja sonar el último acorde."],
 ["Para sonar profesional","Meñique en el bajo","El meñique izquierdo es el más fuerte para el bajo. Úsalo para la nota grave."],
 ["Para sonar profesional","Toca la melodía más fuerte","Derecha canta, izquierda acompaña bajito. La melodía siempre 2 niveles más fuerte."],
 ["Para sonar profesional","Rubato = roba tiempo","En baladas, alarga un poco una nota y acorta la siguiente. Suena con sentimiento."],
 ["Para sonar profesional","Dinámica: piano y forte","Toca unas partes suaves (piano) y otras fuertes (forte). Sin dinámica suena plano."],
 ["Para sonar profesional","Legato = conectado","No levantes el dedo hasta que el siguiente ya tocó. Así suena ligado, no cortado."],
 ["Para sonar profesional","Staccato = picado","Toca corto y con rebote. Para partes alegres, funk, reguetón."],
 ["Para sonar profesional","Crescendo en el coro","Empieza el coro suave y sube poco a poco. El público lo siente."],
 ["Para sonar profesional","Arpegio en el verso","En el verso toca el acorde nota por nota. En el coro, todo junto. Contraste = pro."],
 ["Para sonar profesional","Octava en la melodía","Toca la melodía con dos dedos a la vez en octava. Suena grande, de concierto."],
 ["Para sonar profesional","Bajo Alberti","Izquierda: bajo - acorde - acorde - bajo. Do-Sol-Mi-Sol. Suena clásico."],
 ["Para sonar profesional","Syncopa = fuera del golpe","Toca un poquito antes o después del golpe. Así suena a groove, no a robot."],
 ["Para sonar profesional","Deja respirar la canción","Entre frase y frase, 1 segundo de silencio. La canción respira."],
 ["Para sonar profesional","Repetición con cambio","Repite la melodía pero cambia la última nota. Así no aburre."],
 ["Para sonar profesional","Voz líder en la derecha","La nota más aguda de la derecha es la que el oído sigue. Cuídala."],
 ["Para sonar profesional","No satures el pedal","Si todo suena borroso, suelta el pedal y vuelve a pisar. El pedal no es para todo."],
 ["Para sonar profesional","Escucha al cantante","Si acompañas, toca bajito cuando canta y sube cuando calla. No compitas."],
 // ===== PARA PRACTICAR MEJOR - 30 =====
 ["Para practicar mejor","Lento es rápido","Baja la velocidad hasta que salga perfecto. Luego sube de 5 en 5 BPM."],
 ["Para practicar mejor","Manos separadas, luego juntas","Aprende cada mano sola. Cuando salgan bien, júntalas lento."],
 ["Para practicar mejor","Solo el pedazo difícil","Toma 2 compases difíciles y repítelos 10 veces. No toques toda la canción."],
 ["Para practicar mejor","Grábate con el celular","Al escucharte notas errores que mientras tocas no oyes."],
 ["Para practicar mejor","Cambia de tono lo que sabes","Toca lo mismo en Do, luego en Sol, luego en Re. Así entiendes de verdad."],
 ["Para practicar mejor","Cierra los ojos un minuto","Toca sin mirar un minuto al día. Tus manos aprenden el teclado solas."],
 ["Para practicar mejor","10 minutos todos los días","10 min diarios es mejor que 2 horas un sábado. La constancia gana."],
 ["Para practicar mejor","Metrónomo desde el día 1","Practica con metrónomo. Si no, tu ritmo va a bailar. Empieza en 60 BPM."],
 ["Para practicar mejor","Calienta 2 minutos","Escalas y dedos 1-2-3-4-5 antes de tocar la canción. Tus dedos se despiertan."],
 ["Para practicar mejor","Practica en 3 bloques","2 min calentamiento, 5 min pedazo difícil, 3 min canción completa."],
 ["Para practicar mejor","No practiques el error","Si te equivocas 3 veces seguidas, baja la velocidad a la mitad. No repitas el error."],
 ["Para practicar mejor","Canta mientras tocas","Si puedes cantar la melodía mientras tocas, ya la aprendiste de verdad."],
 ["Para practicar mejor","Escribe lo que aprendes","Anota: Hoy aprendí C-F-G. Mañana lo repasas en 1 minuto."],
 ["Para practicar mejor","Practica al revés","Toca la canción desde el final hacia el principio, por partes. Así no dependes del inicio."],
 ["Para practicar mejor","Dedos correctos desde el inicio","Si usas dedos malos al inicio, después es muy difícil cambiarlos."],
 ["Para practicar mejor","Descansa 1 minuto cada 10","Tus manos se cansan. Descansa, sacude las manos, sigue."],
 ["Para practicar mejor","Toca de pie una vez","Si tocas de pie, sientes diferente el peso. Te ayuda a no tensarte."],
 ["Para practicar mejor","Practica con la mano débil","Si eres derecho, practica más la izquierda. Es la que más se queda atrás."],
 ["Para practicar mejor","Un truco por día","No quieras aprender 10 trucos en un día. Uno por día, bien aprendido."],
 ["Para practicar mejor","Grábate en video","El video te muestra tu postura, tus dedos, si estás tenso."],
 ["Para practicar mejor","Toca para alguien","Tocar para tu mamá, tu amigo, aunque te de vergüenza, te hace avanzar el doble."],
 ["Para practicar mejor","Aprende la canción por partes","Verso, luego coro, luego puente. No intentes toda de una."],
 ["Para practicar mejor","Repite en loop 5 veces","Si te sale 5 veces seguidas sin error, ya lo aprendiste. Si fallas, vuelve a 0."],
 ["Para practicar mejor","Practica sin pedal primero","Primero sin pedal, limpio. Cuando salga bien, añade pedal."],
 ["Para practicar mejor","Usa el espejo","Mira tu postura: espalda recta, hombros relajados, muñecas altas."],
 ["Para practicar mejor","No compares, compara contigo","No te compares con el de TikTok. Compara con tu yo de ayer."],
 ["Para practicar mejor","Escucha la canción original","Antes de tocarla, escúchala 3 veces. Tu oído ya sabe a dónde va."],
 ["Para practicar mejor","Aprende 1 escala por semana","Do, luego Sol, luego Re, luego Fa. Una por semana es suficiente."],
 ["Para practicar mejor","Haz un reto de 7 días","7 días seguidos, 10 min. Si fallas un día, empiezas de nuevo. Te motiva."],
 ["Para practicar mejor","Celebra cada avance","¿Te salió el cambio C-F? ¡Eso es avance! Celébralo, no lo minimices."],
 // ===== PARA TOCAR EN VIVO - 30 =====
 ["Para tocar en vivo","Si te pierdes, quédate en el bajo","Suelta la derecha y toca solo la base con la izquierda hasta ubicarte."],
 ["Para tocar en vivo","Nunca pares ni hagas caras","Si fallas, sigue. El público casi nunca lo nota."],
 ["Para tocar en vivo","Escucha el bajo","El bajista te dice el acorde: busca su nota y arma el acorde encima."],
 ["Para tocar en vivo","Sube de tono el último coro","De Do a Re: pasa por A (el 5 de Re) y entra en D. Suena épico."],
 ["Para tocar en vivo","Ten un final listo","Memoriza un final 4-1 lento. En Do: F-G-C. Úsalo siempre que te pierdas."],
 ["Para tocar en vivo","Anota con números","Escribe 1-5-6-4 en vez de C-G-Am-F. Si cambian el tono, no reescribes nada."],
 ["Para tocar en vivo","Prepara tu intro","Ten una intro de 4 compases lista. Si empiezas bien, todo sale bien."],
 ["Para tocar en vivo","No toques más fuerte que el cantante","Si acompañas, eres el fondo. El cantante es la estrella."],
 ["Para tocar en vivo","Mira al público, no al teclado","Mira 1 segundo al público cada 10 segundos. Conectas más."],
 ["Para tocar en vivo","Ten un plan B","Si una canción se complica, ten otra más fácil lista para cambiar."],
 ["Para tocar en vivo","Prueba el piano antes","Toca 1 minuto antes de empezar. Revisa pedal, volumen, teclas duras."],
 ["Para tocar en vivo","Lleva tu lista en el celular","Lista de canciones + tono de cada una. No confíes en tu memoria bajo nervios."],
 ["Para tocar en vivo","Empieza con la más fácil","La primera canción debe ser la que más dominas. Te da confianza."],
 ["Para tocar en vivo","Respira antes de empezar","3 respiraciones profundas antes de tocar. Baja los nervios en 10 segundos."],
 ["Para tocar en vivo","Si te equivocas, repite como si fuera a propósito","Si tocas una nota rara, repítela 2 veces y suena a jazz."],
 ["Para tocar en vivo","Habla con el público","Di: Esta canción es para... Conectas y te relajas."],
 ["Para tocar en vivo","No toques la canción más difícil al final","Al final estás cansado. Deja la difícil para el medio."],
 ["Para tocar en vivo","Afinación: revisa con el guitarrista","Antes de empezar, toca un La juntos. Si no están afinados, todo suena mal."],
 ["Para tocar en vivo","Ten agua cerca","Nervios = boca seca. Un sorbo de agua entre canciones te salva."],
 ["Para tocar en vivo","Usa el pedal con cuidado en vivo","En vivo el pedal se escucha más. Písalo menos que en casa."],
 ["Para tocar en vivo","No estrenes canción en vivo","Nunca toques en vivo una canción que no dominas al 100% en casa."],
 ["Para tocar en vivo","Si el cantante se pierde, tú mandas","Toca el acorde fuerte y claro para guiarlo de vuelta."],
 ["Para tocar en vivo","Termina con energía","El último acorde, fuerte y con pedal. Deja que suene 3 segundos. No lo cortes."],
 ["Para tocar en vivo","Graba tu toque en vivo","Después lo escuchas y ves qué mejorar. Cada toque en vivo te hace mejor."],
 ["Para tocar en vivo","Llega 20 minutos antes","Llegar corriendo = nervios. Llega antes, prueba, respira."],
 ["Para tocar en vivo","Vístete cómodo para tocar","Si tu ropa te aprieta, tocas tenso. Cómodo = tocas mejor."],
 ["Para tocar en vivo","No mires tus errores, mira adelante","Si fallaste, ya pasó. Piensa en el siguiente acorde, no en el error."],
 ["Para tocar en vivo","Sonríe aunque estés nervioso","Sonreír relaja tu cara y tus manos. El público lo siente."],
 ["Para tocar en vivo","El primer acorde lo decide todo","Toca el primer acorde con seguridad. Si suena seguro, la gente confía."],
 ["Para tocar en vivo","Disfruta, no sufras","Si tú disfrutas, el público disfruta. Si tú sufres, ellos también. Toca para disfrutar."],
];

const CATS = ["Todos","Para ubicarte","Para armar acordes","Para sonar profesional","Para practicar mejor","Para tocar en vivo"];

export function TricksScreen() {
  const [cat, setCat] = useState("Todos");
  const [busc, setBusc] = useState("");
  const list = TRUCOS.filter(([c,t,d]) => (cat==="Todos"||c===cat) && (t+" "+d).toLowerCase().includes(busc.toLowerCase()));
  const count = TRUCOS.length;
  return (
    <div className="flex flex-col w-full">
      <a href="/mas" className="text-[13px] font-semibold mb-2">← Volver</a>
      <h1 className="text-[28px] font-bold leading-tight">Trucos del piano</h1>
      <p className="text-[13px] text-black/60 mt-1 mb-4">{count} trucos para tocar mejor desde hoy.</p>

      <input value={busc} onChange={e=>setBusc(e.target.value)} placeholder="🔍 Buscar truco... ej: pedal, menor, escala" className="w-full bg-white border-2 border-black rounded-full px-4 py-2 text-[13px] mb-3 outline-none" />

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {CATS.map(c=>(
          <button key={c} onClick={()=>setCat(c)} className={cat===c?"shrink-0 bg-black text-white rounded-full px-4 py-1.5 text-[12px] font-bold":"shrink-0 bg-white border border-black/20 rounded-full px-4 py-1.5 text-[12px] font-bold"}>{c==="Todos"?`Todos • ${count}`:c}</button>
        ))}
      </div>

      <p className="text-[14px] font-bold mt-4 mb-3">{cat==="Todos"?`Todos • ${list.length}`:cat}</p>

      <div className="flex flex-col gap-3">
        {list.map(([c,t,d],i)=>(
          <div key={i} className="bg-white rounded-2xl p-4 border border-black/10">
            <p className="text-[10px] font-bold text-black/50 uppercase tracking-wide">{c}</p>
            <p className="font-bold text-[15px] mt-1">{t}</p>
            <p className="text-[13px] text-black/70 leading-5 mt-1">{d}</p>
            <button onClick={()=>{try{const u=new SpeechSynthesisUtterance(t+". "+d); u.lang="es-ES"; u.rate=0.95; speechSynthesis.speak(u);}catch{}}} className="bg-[#FFD400] border-2 border-black rounded-full px-4 py-1.5 text-[12px] font-bold mt-3">▶ Escuchar</button>
          </div>
        ))}
      </div>
      {list.length===0 && <p className="text-center text-[13px] text-black/60 mt-6">No hay trucos con esa búsqueda. Prueba con otra palabra.</p>}
    </div>
  );
  }
