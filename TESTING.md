# 🧪 Datos de Prueba para The Mystic Sorter

## Participantes de Ejemplo (24 personas - 6 por casa)

Copia y pega estos nombres uno por uno en la aplicación, o úsalos como referencia:

### Opción 1: Nombres Medievales/Fantásticos

1. Alaric el Valiente
2. Morgana la Sabia
3. Theron el Astuto
4. Isolde la Leal
5. Cedric el Justo
6. Rowena la Mística
7. Gareth el Fuerte
8. Elara la Brillante
9. Tristan el Noble
10. Seraphina la Pura
11. Dorian el Oscuro
12. Lyanna la Feroz
13. Aldric el Sabio
14. Freya la Audaz
15. Rowan el Guardián
16. Aria la Encantadora
17. Magnus el Poderoso
18. Celeste la Visionaria
19. Darius el Estratega
20. Luna la Misteriosa
21. Orion el Cazador
22. Nyx la Sombra
23. Atlas el Titán
24. Aurora la Radiante

### Opción 2: Nombres Modernos

1. Alejandro Martínez
2. Valentina Rodríguez
3. Sebastián López
4. Isabella García
5. Mateo Fernández
6. Sofía González
7. Lucas Pérez
8. Camila Sánchez
9. Diego Ramírez
10. Martina Torres
11. Nicolás Flores
12. Emma Díaz
13. Santiago Morales
14. Lucía Castro
15. Benjamín Ortiz
16. Victoria Silva
17. Gabriel Ruiz
18. Catalina Vargas
19. Joaquín Mendoza
20. Renata Herrera
21. Felipe Navarro
22. Daniela Romero
23. Andrés Gutiérrez
24. Valeria Medina

## 🎯 Escenarios de Prueba

### Test 1: Flujo Completo
1. Agregar 24 participantes
2. Comenzar selección
3. Invocar destino 24 veces
4. Verificar que cada casa tenga 6 miembros

### Test 2: Edición de Casas
1. Cambiar nombres de las 4 casas:
   - Casa Gryffindor
   - Casa Slytherin
   - Casa Hufflepuff
   - Casa Ravenclaw
2. Agregar participantes
3. Verificar que los nombres se mantengan

### Test 3: Persistencia
1. Agregar 10 participantes
2. Recargar la página (F5)
3. Verificar que los participantes sigan ahí
4. Comenzar selección y asignar 5 personas
5. Recargar nuevamente
6. Verificar que las asignaciones se mantienen

### Test 4: Gestión Dinámica
1. Agregar 12 participantes
2. Comenzar selección
3. Asignar 8 personas
4. Volver a configuración
5. Agregar 4 participantes más
6. Continuar selección
7. Verificar que todo funcione correctamente

### Test 5: Límites de Casa
1. Agregar 25 participantes
2. Comenzar selección
3. Invocar destino hasta que 4 casas tengan 6 miembros
4. Verificar que la última persona no pueda ser asignada
5. Eliminar 1 persona de una casa llena
6. Asignar la persona restante

## 🔧 Comandos Útiles para Testing

### Limpiar localStorage (en DevTools Console)
```javascript
localStorage.removeItem('mystic-sorter-data');
location.reload();
```

### Ver datos guardados
```javascript
console.log(JSON.parse(localStorage.getItem('mystic-sorter-data')));
```

### Agregar datos de prueba directamente
```javascript
const testData = {
  houses: [
    { id: 1, name: "Casa del Fuego", color: "#DC2626", secondaryColor: "#F59E0B", participants: ["Alaric", "Morgana"] },
    { id: 2, name: "Casa del Agua", color: "#1E40AF", secondaryColor: "#94A3B8", participants: ["Theron", "Isolde"] },
    { id: 3, name: "Casa de la Tierra", color: "#CA8A04", secondaryColor: "#0A0A0A", participants: ["Cedric", "Rowena"] },
    { id: 4, name: "Casa del Aire", color: "#059669", secondaryColor: "#92400E", participants: ["Gareth", "Elara"] }
  ],
  unassignedParticipants: ["Tristan", "Seraphina", "Dorian", "Lyanna"]
};
localStorage.setItem('mystic-sorter-data', JSON.stringify(testData));
location.reload();
```

## 📊 Casos Extremos a Probar

1. **0 participantes:** Intentar comenzar selección sin participantes
2. **1 participante:** Verificar que se asigne correctamente
3. **Nombres duplicados:** Agregar el mismo nombre dos veces
4. **Nombres muy largos:** "Maximiliano Alejandro Sebastián de la Cruz y Fernández"
5. **Caracteres especiales:** "José María", "François", "Müller", "O'Brien"
6. **Solo espacios:** Intentar agregar "   " como nombre
7. **Emojis:** "Luna 🌙", "Fire 🔥"

## 🎨 Verificaciones Visuales

- [ ] Partículas flotando en el fondo
- [ ] Efecto shimmer en el botón principal
- [ ] Hover effect en las Magic Cards
- [ ] Animación de card stacking suave
- [ ] Border beam en la carta ganadora
- [ ] Gradientes de color correctos en cada casa
- [ ] Tipografía Cinzel en títulos
- [ ] Scrollbar personalizado (si hay overflow)

## 🐛 Bugs Conocidos a Verificar

- [ ] ¿Se mantiene el scroll al recargar?
- [ ] ¿Las animaciones funcionan en Safari?
- [ ] ¿El localStorage tiene límite de tamaño?
- [ ] ¿Qué pasa si se cierra durante la animación?
- [ ] ¿Funciona en dispositivos móviles?

---

**Tip:** Usa las DevTools de Chrome (F12) → Application → Local Storage para ver los datos guardados en tiempo real.
