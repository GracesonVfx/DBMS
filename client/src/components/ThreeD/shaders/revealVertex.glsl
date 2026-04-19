// client/src/components/ThreeD/shaders/revealVertex.glsl
varying vec2 vUv;
varying float vElevation;

void main() {
  vUv = uv;
  vElevation = position.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}