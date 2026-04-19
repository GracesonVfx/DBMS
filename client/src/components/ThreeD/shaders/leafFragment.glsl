// client/src/components/ThreeD/shaders/leafFragment.glsl
uniform sampler2D uLeafTexture;
varying float vAlpha;
varying float vRotation;

void main() {
  vec2 uv = gl_PointCoord;
  
  // Rotate UV
  float c = cos(vRotation);
  float s = sin(vRotation);
  vec2 center = vec2(0.5);
  uv = center + mat2(c, -s, s, c) * (uv - center);
  
  vec4 texColor = texture2D(uLeafTexture, uv);
  
  if (texColor.a < 0.1) discard;
  
  gl_FragColor = vec4(texColor.rgb, texColor.a * vAlpha);
}