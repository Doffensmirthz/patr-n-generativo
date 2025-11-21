# Shader Interactivo con Ratón

Este proyecto contiene un **shader de fragmentos** en GLSL que genera un patrón parecido a un **Tablero de ajedrez generativo** con gradientes y animación, interactuando con la posición del ratón.

El shader es compatible con **The Book of Shaders** y se puede guardar como un archivo `.frag`.

## Características

- **Patrón de celdas** con gradientes suaves.  
- **Animación continua**: las celdas “respiran” mediante un suave movimiento de gradiente.  
- **Interacción con el ratón**:  
  - Posición horizontal (`u_mouse.x`) controla la intensidad de la animación.  
  - Posición vertical (`u_mouse.y`) controla la tonalidad/brillo general de las celdas.  
- **Efecto visual dinámico**: cada celda varía ligeramente según un hash simple, dando un efecto generativo sin caos.  
- **Escala de grises** con control de tonalidad, sin colores de acento, manteniendo estética minimalista.


## Cómo usarlo

1. Abrir [The Book of Shaders Editor](https://thebookofshaders.com/edit.php).  
2. Copiar y pegar el contenido del archivo `.frag`.  
3. Ajustar la resolución de la ventana si se desea.  
4. Mover el ratón sobre el canvas para interactuar con el patrón.  

## Explicación del código

- **Uniforms**:  
  ```glsl
  uniform vec2 u_resolution; // tamaño del canvas
  uniform vec2 u_mouse;      // posición del ratón
  uniform float u_time;      // tiempo en segundos

## Partiendo de un código muy similar:

```
#ifdef GL_ES
precision mediump float;
#endif
uniform vec2 u_resolution;

float scale = 15.0;
float lth = 0.4, hth = 0.6;
void main() {
    vec2 st = gl_FragCoord.xy/u_resolution.xy;
    float col, fil;
    
    st = st * scale;
    
    col = floor(st.x);
    fil = floor(st.y);   
    
    st = fract(st);
    float c;
    if (mod(col,2.)==1.)
		if (mod(fil,2.)==1.)
            c = smoothstep(lth,hth,st.y);
        else
            c = smoothstep(lth,hth,st.x);
    else
        if (mod(fil,2.)==1.)
            c = smoothstep(lth,hth,st.x);
        else
            c = smoothstep(lth,hth,st.y);
        

    vec3 color = vec3(c);    

    gl_FragColor = vec4(color,1.0);
}
```
## Se hizo con ayuda de la inteligencia artificial generativa
## Desarrollo:
Se cogió el código de arriba y se intentó crear una animación basada en la orientación usando una función
hash (h21) posteriormente se mezcló con el ejemplo del ratón de la línea verde.
