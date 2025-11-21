#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float h21(vec2 p){ p=fract(p*vec2(23.3,45.2)); return fract(p.x*p.y*(p.x+p.y)); }

void main(){
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 m  = u_mouse / u_resolution.xy;
    float a = u_resolution.x / u_resolution.y;

    vec2 st = uv * vec2(12.0*a, 12.0);
    vec2 id = floor(st);
    vec2 f  = fract(st);

    float h = h21(id);
    // función del tiempo (valores pseudo aleatorios)
    float t = sin(u_time*1.2 + h*6.3) * (0.15 + 0.3*m.x); 

    // influencia del ratón
    float dist = distance(uv, m);
    float influence = smoothstep(0.4, 0.0, dist);

    // orientación 
    float orient = step(0.5, mod(id.x+id.y,2.0));
    orient = mod(orient + step(0.5, h + influence), 2.0);

    // gradiente de la celda 
    float g = orient < 1.0 ?
        smoothstep(0.3+t, 0.7+t, f.x + 0.2*influence) :
        smoothstep(0.3+t, 0.7+t, f.y + 0.2*influence);

    // tonalidad según Y del ratón: más arriba → más brillante
    float hue = mix(0.3, 1.0, m.y); // minimo 0.3
    vec3 color = vec3(g * hue);

    gl_FragColor = vec4(color,1.0);
}
