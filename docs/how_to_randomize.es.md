# Cómo randomizar {: #how-to-randomize }

Ten en cuenta que **no** se puede randomizar todo por cómo el hack ha cambiado las cosas.

Los combates de entrenadores, Pokémon de regalo, MT, objetos del mapa y encuentros fijos (legendarios) quedan fuera: probablemente haya cuelgues si intentas importarlos.

Tampoco podrás traspasar los cambios de texto del randomizador, lo que puede dar problemas cuando ese texto es casi imprescindible (p. ej., iniciales e intercambios).

El proceso requiere un ordenador (no un móvil). Funciona en Windows; no sé en Mac o Linux (quizá con una alternativa a crystaltile2).

## Herramientas {: #tools }
Necesitas lo siguiente:

- Una ROM de Platino sin modificar
- Una ROM de Renegade Platinum
- Universal Pokémon Randomizer (disponible aquí: https://pokehacks.dabomstew.com/randomizer/)
- crystaltile2 (disponible aquí: https://www.romhacking.net/utilities/818/)

## Pasos {: #steps }

1. Randomiza tu ROM de Platino con Universal Randomizer como siempre y guárdala.

2. Abre la ROM randomizada en crystaltile2.

3. Pulsa el icono de arriba con forma de DS (dos a la izquierda del botón ? del círculo azul) para abrir el explorador de archivos de la ROM.

4. Haz clic derecho en cualquiera de estos archivos y elige "Export" para guardarlo en tu PC.
Ahora exporta los archivos de los elementos que hayas randomizado.
De nuevo: busca el archivo en la lista, clic derecho, "Export" y guárdalo.
Los archivos son:











5. Abre tu ROM de Renegade Platinum con crystaltile2 y pulsa otra vez el icono de la DS.

6. Al hacer clic derecho verás también "Import". Haz clic derecho en los archivos que quieras traer del randomizador (los nombres son los de arriba), pulsa "Import", elige el .narc que exportaste y se insertará en la ROM.

7. Cuando hayas importado lo que quieras, cierra crystaltile2. En mi experiencia guarda la ROM solo, pese al mensaje de confirmación; responde "Yes".

8. Abre la ROM editada en tu emulador y los cambios deberían estar activos.

## Limitaciones {: #caveats }
- Los cambios de texto no se traspasan porque Renegade Platinum añade MUCHAS cadenas nuevas y cambia las existentes (nombres de movimientos, de Pokémon, etc.).

- Si randomizas los iniciales, las imágenes del maletín de Serbal no cambiarán. El texto tampoco, así que solo tendrás los gritos para saber cuáles son. ¡Suerte!

- Si randomizas los Pokémon pedidos en los intercambios, te costará mucho saber qué quieren, porque el texto seguirá siendo el original.

- Si randomizas los Pokémon salvajes, sus niveles serán los del Platino original y no los aumentados. Si te supone un problema, puedes usar este código AR para que salgan Pokémon casi totalmente aleatorios:

```
B2101D40 00000000
DA000000 000233EC
D4000000 00000001
D3000000 00000000
D7000000 02FFFD00
92FFFD00 000001ED
D5000000 00000001
D0000000 00000000
B2101D40 00000000
C0000000 0000000B
D7000000 000233EC
DC000000 00000006
D2000000 00000000
```

