// client/src/components/ThreeD/shaders/leafVertex.glsl
uniform float uTime;
uniform float uScrollProgress;
attribute float aSize;
attribute float aSpeed;
attribute float aPhase;
varying float vAlpha;
varying float vRotation;

void main() {
  vec3 pos = position;
  
  float t = uTime * aSpeed + aPhase;
  
  // Gentle falling motion
  pos.y -= mod(t * 0.5, 10.0) - 5.0;
  
  // Swaying side to side
  pos.x += sin(t * 0.7 + pos.y * 0.3) * 1.5;
  pos.z += cos(t * 0.5 + pos.y * 0.2) * 0.8;
  
  // Scroll interaction - leaves scatter
  pos.x += uScrollProgress * sin(aPhase) * 3.0;
  pos.y += uScrollProgress * cos(aPhase) * 2.0;
  
  vAlpha = smoothstep(0.0, 0.3, 1.0 - abs(pos.y) / 5.0);
  vAlpha *= (1.0 - uScrollProgress * 0.5);
  vRotation = t * 2.0 + aPhase;
  
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = aSize * (300.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
}