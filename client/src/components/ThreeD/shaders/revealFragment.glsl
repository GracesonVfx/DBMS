// client/src/components/ThreeD/shaders/revealFragment.glsl
uniform float uProgress;
uniform float uTime;
uniform sampler2D uNoiseTexture;
uniform vec3 uColor1;
uniform vec3 uColor2;
varying vec2 vUv;

void main() {
  float noise = texture2D(uNoiseTexture, vUv * 2.0 + uTime * 0.02).r;
  
  float reveal = smoothstep(uProgress - 0.1, uProgress + 0.1, vUv.y + noise * 0.3);
  
  vec3 color = mix(uColor1, uColor2, vUv.y + noise * 0.2);
  
  float alpha = 1.0 - reveal;
  alpha *= smoothstep(0.0, 0.05, alpha);
  
  gl_FragColor = vec4(color, alpha * 0.85);
}