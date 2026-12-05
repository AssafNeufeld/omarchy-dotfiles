#version 300 es
precision highp float;

uniform sampler2D tex;
in vec2 v_texcoord;
layout(location = 0) out vec4 fragmentColor;

void main() {
    vec4 pixel = texture(tex, v_texcoord);
    // Bring dark and light colors 10 percent closer to the midpoint.
    fragmentColor = vec4(mix(pixel.rgb, vec3(0.5), 0.10), pixel.a);
}
