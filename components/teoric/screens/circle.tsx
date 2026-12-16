import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

const TONOS = [
  { nombre: 'Do', relativo: 'Am', sostenidos: '0#', acordes: 'C-Dm-Em-F-G-Am' },
  { nombre: 'Sol', relativo: 'Em', sostenidos: '1# Fa#', acordes: 'G-Am-Bm-C-D-Em' },
  { nombre: 'Re', relativo: 'Bm', sostenidos: '2# Fa# Do#', acordes: 'D-Em-F#m-G-A-Bm' },
  { nombre: 'La', relativo: 'F#m', sostenidos: '3# Fa# Do# Sol#', acordes: 'A-Bm-C#m-D-E-F#m' },
  { nombre: 'Mi', relativo: 'C#m', sostenidos: '4# Fa# Do# Sol# Re#', acordes: 'E-F#m-G#m-A-B-C#m' },
  { nombre: 'Si', relativo: 'G#m', sostenidos: '5# Fa# Do# Sol# Re# La#', acordes: 'B-C#m-D#m-E-F#-G#m' },
  { nombre: 'Fa#', relativo: 'D#m', sostenidos: '6# Fa# Do# Sol# Re# La# Mi#', acordes: 'F#-G#m-A#m-B-C#-D#m' },
  { nombre: 'Do#', relativo: 'A#m', sostenidos: '7#', acordes: 'C#-D#m-Fm-F#-G#-A#m' },
  { nombre: 'Lab', relativo: 'Fm', sostenidos: '4b Sib Mib Lab Reb', acordes: 'Ab-Bbm-Cm-Db-Eb-Fm' },
  { nombre: 'Mib', relativo: 'Cm', sostenidos: '3b Sib Mib Lab', acordes: 'Eb-Fm-Gm-Ab-Bb-Cm' },
  { nombre: 'Sib', relativo: 'Gm', sostenidos: '2b Sib Mib', acordes: 'Bb-Cm-Dm-Eb-F-Gm' },
  { nombre: 'Fa', relativo: 'Dm', sostenidos: '1b Sib', acordes: 'F-Gm-Am-Bb-C-Dm' },
];

export default function CircleScreen() {
  const [seleccionado, setSeleccionado] = useState(0);
  const t = TONOS[seleccionado];
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Círculo de Quintas</Text>
      <View style={{ width: 360, height: 360 }}>
        <Svg width={360} height={360} viewBox="0 0 360 360" style={{ position: 'absolute' }}>
          <Circle cx={180} cy={180} r={135} fill="none" stroke="#333" strokeWidth={1} />
          <Circle cx={180} cy={180} r={65} fill="#111" stroke="#444" strokeWidth={1} />
        </Svg>
        {TONOS.map((tono, i) => {
          const angulo = (270 + i * 30) * Math.PI / 180;
          const x = 180 + 135 * Math.cos(angulo);
          const y = 180 + 135 * Math.sin(angulo);
          const activo = i === seleccionado;
          return (
            <TouchableOpacity
              key={tono.nombre}
              onPress={() => setSeleccionado(i)}
              style={[styles.boton, { left: x - 26, top: y - 26, backgroundColor: activo ? '#FFD700' : '#222' }]}
            >
              <Text style={[styles.nombre, { color: activo ? '#000' : '#fff' }]}>{tono.nombre}</Text>
            </TouchableOpacity>
          );
        })}
        <View style={styles.centro}>
          <Text style={styles.centroTitulo}>{t.nombre} Mayor</Text>
          <Text style={styles.centroTexto}>Relativo: {t.relativo}</Text>
          <Text style={styles.centroTexto}>{t.sostenidos}</Text>
          <Text style={styles.centroTexto}>{t.acordes}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', paddingTop: 20 },
  titulo: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  boton: { position: 'absolute', width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#555' },
  nombre: { fontSize: 13, fontWeight: 'bold' },
  centro: { position: 'absolute', width: 130, height: 130, borderRadius: 65, left: 115, top: 115, justifyContent: 'center', alignItems: 'center', padding: 8 },
  centroTitulo: { color: '#FFD700', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  centroTexto: { color: '#fff', fontSize: 10, textAlign: 'center', marginTop: 2 },
});
