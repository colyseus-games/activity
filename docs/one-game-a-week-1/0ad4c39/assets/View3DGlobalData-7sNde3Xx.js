import{An as e,At as t,Bn as n,C as r,Cr as i,D as a,Dn as o,Dt as s,E as c,Er as l,Et as u,F as d,Fn as f,G as p,K as m,L as h,M as g,Nn as _,Nt as v,Or as y,Ot as b,Pn as x,Pt as S,Q as C,R as w,S as T,Sr as E,T as D,Tt as O,V as k,W as A,_ as j,_n as M,an as N,b as ee,c as te,d as ne,er as re,f as ie,g as ae,gt as oe,h as se,hr as ce,ht as le,it as ue,j as de,k as et,l as tt,lr as nt,m as P,mt as rt,ot as it,p as F,pr as I,st as at,u as ot,ur as st,v as ct,w as lt,wt as ut,x as dt,y as en,yn as L,z as tn}from"./index-DgjZakzm.js";var nn=class extends t{constructor(e){super(e),this.buffer.off(`change`,this.onBufferChange,this)}},rn=1024,R=16;function an(e,t){let n=e,r=t;for(;r;)[n,r]=[r,n%r];return e/n*t}var on=class{data;_retiredTextures=[];texture;_buffer=null;_retiredBuffers=[];_alignment=0;_texelsPerUnit=0;_end=0;_freePlaces=new Map;_dirtyQueue=[];_dirtyCount=0;_ranges=new Uint32Array(64);bufferVersion=0;_bufferCallBytes=0;constructor(e){let{alignment:t,rendererType:n}=e;if(!(t>0))throw Error(`MaterialDataStoreBuffer: renderer.limits.minUniformBufferOffsetAlignment is ${t}; the limits system fills it in after the renderer has a context`);this._alignment=an(t,R),this._texelsPerUnit=this._alignment/R,this._bufferCallBytes=n===_.WEBGPU?r:1/0,this.data=new Float32Array(h(rn*4)),this.texture=new I({source:w(this.data)})}enqueueDirty(e){this.data&&!e._storeQueued&&(e._storeQueued=!0,this._dirtyQueue[this._dirtyCount++]=e)}register(e){let t=e._uploadQueue;(t!==this||e.materialIndex===-1)&&(t&&t!==this&&t.remove(e),e._uploadQueue=this,e._storeQueued=!1,this._allocate(e),this.enqueueDirty(e))}remove(e){let t=e.materialIndex;if(t<0||(e.materialIndex=-1,e._uploadQueue=null,e._storeQueued=!1,!this.data))return;let n=this._units(e),r=this._freePlaces.get(n);r||this._freePlaces.set(n,r=[]),r.push(t)}uniformResource(e){let t=this._buffer??=new D({data:this.data,usage:L.UNIFORM|L.COPY_DST,label:`MaterialStore`}),n=e.materialIndex*R,r=e._uniformResource;return r&&r.buffer===t&&r.offset===n?r:(r?.destroy(!1),r=e._uniformResource=new nn({buffer:t,offset:n,size:this._units(e)*this._alignment}))}update(){let e=this._dirtyQueue,t=this._dirtyCount;if(t===0)return;this._dirtyCount=0;let n=this.data,r=0,i=0,a=1/0,o=-1/0;for(let s=0;s<t;s++){let t=e[s];if(e[s]=null,t._uploadQueue!==this)continue;t._storeQueued=!1;let c=t.data._f32,l=t.materialIndex*4,u=l+c.length;if(n.set(c,l),r*2+2>this._ranges.length){let e=new Uint32Array(this._ranges.length*2);e.set(this._ranges),this._ranges=e}this._ranges[r*2]=l,this._ranges[r*2+1]=u,r++,i+=u-l,l<a&&(a=l),u>o&&(o=u)}if(r===0)return;let s=this._ranges,c=(o-a)*4,l=i*4,u=this.texture.source;if(r*16384+l<c)for(let e=0;e<r;e++)k(u,s[e*2],s[e*2+1]);else k(u,a,o);let d=this._buffer;if(d){if(c>=lt&&r*this._bufferCallBytes+l<c)for(let e=0;e<r;e++){let t=s[e*2];d.update((s[e*2+1]-t)*4,t*4)}else d.update(c,a*4)}}destroy(){if(this.data){this._buffer?.destroy();for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();for(let e=0;e<this._retiredTextures.length;e++)this._retiredTextures[e].destroy(!0);this.texture.destroy(!0),this.data=null,this._buffer=null,this._retiredBuffers=null,this._retiredTextures=null,this.texture=null,this._freePlaces=null,this._dirtyQueue=null,this._dirtyCount=0,this._ranges=null}}_units(e){return Math.ceil(e.data._f32.byteLength/this._alignment)}_allocate(e){if(e.materialIndex>=0)return;let t=this._units(e),n=this._freePlaces.get(t)?.pop();if(n===void 0){let e=(this._end+t)*this._alignment;e>this.data.byteLength&&this._expand(e/4),n=this._end*this._texelsPerUnit,this._end+=t}e.materialIndex=n}_expand(e){let t=this.data.length*2;t<e&&(t=e),t=h(t);let n=new Float32Array(t);n.set(this.data),this.data=n,this._retiredTextures.push(this.texture),this.texture=new I({source:w(this.data)}),this._buffer&&=(this._retiredBuffers.push(this._buffer),null),this.bufferVersion++}},sn={bindGroups:[`local`],gpu:{bindGroups:[`local`],gpu:`
{{header}}

fn geometrySchlickGGX(NdotV: f32, roughness: f32) -> f32 {
   let a = roughness;
   let k = (a * a) / 2.0;
   
   return NdotV / (NdotV * (1.0 - k) + k);
}

fn geometrySmith(N: vec3<f32>, V: vec3<f32>, L: vec3<f32>, roughness: f32) -> f32 {
   let NdotV = max(dot(N, V), 0.0);
   let NdotL = max(dot(N, L), 0.0);
   let ggx1 = geometrySchlickGGX(NdotV, roughness);
   let ggx2 = geometrySchlickGGX(NdotL, roughness);
   
   return ggx1 * ggx2;
}

fn integrateBRDF(NdotV: f32, roughness: f32, sampleCount: u32) -> vec2<f32> {
   let V = vec3<f32>(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
   let N = vec3<f32>(0.0, 0.0, 1.0);
   
   var A = 0.0;
   var B = 0.0;
   
   for (var i = 0u; i < sampleCount; i++) {
       let Xi = hammersley(i, sampleCount);
       let H = importanceSampleGGX(Xi, N, roughness);
       let L = normalize(2.0 * dot(V, H) * H - V);
       
       let NdotL = max(L.z, 0.0);
       let NdotH = max(H.z, 0.0);
       let VdotH = max(dot(V, H), 0.0);
       
       if NdotL > 0.0 {
           let G = geometrySmith(N, V, L, roughness);
           let G_Vis = (G * VdotH) / (NdotH * NdotV);
           let Fc = pow(1.0 - VdotH, 5.0);
           
           A += (1.0 - Fc) * G_Vis;
           B += Fc * G_Vis;
       }
   }
   
   A = A / f32(sampleCount);
   B = B / f32(sampleCount);
   
   return vec2<f32>(A, B);
}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  output.vUv = vec2<f32>(input.aPosition.x * 0.5 + 0.5, -input.aPosition.y * 0.5 + 0.5);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
   let NdotV = input.vUv.x;
   let roughness = input.vUv.y;
   
   let clampedNdotV = max(NdotV, 0.001);
   
   let clampedRoughness = max(roughness, 0.01);
   
   let result = integrateBRDF(clampedNdotV, clampedRoughness, u32(local.sampleCount));
   
   return vec4<f32>(result.x, result.y, 0.0, 1.0);
}
`}.gpu,gl:{bindGroups:[`local`],gl:{vertex:`#version 300 es
      {{header}}
      void main() {
          gl_Position = vec4(aPosition, 0.0, 1.0);
          vUv = aPosition * 0.5 + 0.5;
      }
    `,fragment:`#version 300 es
      {{header}}

      float geometrySchlickGGX(float NdotV, float roughness) {
          float a = roughness;
          float k = (a * a) / 2.0;
          return NdotV / (NdotV * (1.0 - k) + k);
      }

      float geometrySmith(vec3 N, vec3 V, vec3 L, float roughness) {
          float NdotV = max(dot(N, V), 0.0);
          float NdotL = max(dot(N, L), 0.0);
          float ggx1 = geometrySchlickGGX(NdotV, roughness);
          float ggx2 = geometrySchlickGGX(NdotL, roughness);
          return ggx1 * ggx2;
      }

      vec2 integrateBRDF(float NdotV, float roughness, uint sampleCount) {
          vec3 V = vec3(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
          vec3 N = vec3(0.0, 0.0, 1.0);

          float A = 0.0;
          float B = 0.0;

          for(uint i = 0u; i < sampleCount; i++) {
              vec2 Xi = hammersley(i, sampleCount);
              vec3 H = importanceSampleGGX(Xi, N, roughness);
              vec3 L = normalize(2.0 * dot(V, H) * H - V);

              float NdotL = max(L.z, 0.0);
              float NdotH = max(H.z, 0.0);
              float VdotH = max(dot(V, H), 0.0);

              if(NdotL > 0.0) {
                  float G = geometrySmith(N, V, L, roughness);
                  float G_Vis = (G * VdotH) / (NdotH * NdotV);
                  float Fc = pow(1.0 - VdotH, 5.0);

                  A += (1.0 - Fc) * G_Vis;
                  B += Fc * G_Vis;
              }
          }

          return vec2(A / float(sampleCount), B / float(sampleCount));
      }

      out vec4 fragColor;

      void main() {
          float NdotV = vUv.x;
          float roughness = vUv.y;
          float clampedNdotV = max(NdotV, 0.001);
          float clampedRoughness = max(roughness, 0.01);
          
          vec2 result = integrateBRDF(clampedNdotV, clampedRoughness, uint(sampleCount));
          fragColor = vec4(result.x, result.y, 0.0, 1.0);
      }
    `}}.gl};function cn(t){let{renderer:n}=t,r=t.size??256,i=t.sampleCount??1024,o={name:`brdfLut`,requires:[a],attributes:{aPosition:`float32x2`},interStage:{vUv:`vec2<f32>`},bindings:{local:{sampleCount:`f32`}}},s=new x({local:new f({sampleCount:{value:i,type:`f32`}})}),c=n.material3d.compileIsolatedShader([o],sn,{0:s}),l=v.create({width:r,height:r,format:`rg16float`}).source,u=new I({source:l}),d=et(),p=n.renderTarget.renderTarget?n.renderTarget.getBindState():null;return n.renderTarget.bind({target:l,clear:!0}),n.encoder.draw({geometry:d,shader:c,state:e.default2d}),p&&n.renderTarget.bind(p),s.destroy(),c.destroy(),u}var ln=class{static extension={type:[y.WebGLSystem,y.WebGPUSystem],name:`environment3d`};_renderer;_brdfLutTexture;_prefilteredEnvironments=new Map;_onEnvironmentDestroy=e=>{this._prefilteredEnvironments.get(e)?.source.unload(),this._prefilteredEnvironments.delete(e)};constructor(e){this._renderer=e}contextChange(){this._brdfLutTexture=void 0;for(let e of this._prefilteredEnvironments.keys())e.off(`destroy`,this._onEnvironmentDestroy);this._prefilteredEnvironments.clear()}getBrdfLut(){return this._brdfLutTexture||=cn({renderer:this._renderer})}getPrefilteredEnvironment(e){if(!(e instanceof b)||e.source.destroyed)return p.source;let t=this._prefilteredEnvironments.get(e.source);return t||(t=c({renderer:this._renderer,sourceTexture:e}),this._prefilteredEnvironments.set(e.source,t),e.source.once(`destroy`,this._onEnvironmentDestroy)),t.source}destroy(){this._brdfLutTexture?.destroy(!0),this._brdfLutTexture=void 0;for(let[e,t]of this._prefilteredEnvironments)e.off(`destroy`,this._onEnvironmentDestroy),t.destroy(!0);this._prefilteredEnvironments=null}},un={hard:0,pcf:.1,"pcf-high":.1},dn=new u,er=new u,z=new Float64Array(4);function tr(e,t,n,r,i){i.length=n;for(let a=1;a<=n;a++){let o=a/n,s=e*(t/e)**+o,c=e+(t-e)*o;i[a-1]=r*s+(1-r)*c}return i}function nr(e,t){dn.getInverse(e.viewProjection),er.multiplyMatrices(t,dn)}function rr(e,t){let n=er.elements,r=1/0,i=-1/0,a=0,o=0;for(let s=0;s<2;s++){let c=s===0?e:t;for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2){let s=n[0]*t+n[4]*e+n[8]*c+n[12],l=n[1]*t+n[5]*e+n[9]*c+n[13],u=n[2]*t+n[6]*e+n[10]*c+n[14],d=n[3]*t+n[7]*e+n[11]*c+n[15],f=u/d;a+=s/d,o+=l/d,f<r&&(r=f),f>i&&(i=f)}}z[0]=r,z[1]=i,z[2]=a*.125,z[3]=o*.125}function ir(e,t){let n=e.projection.elements;return(n[10]*-t+n[14])/(n[11]*-t+n[15])}function ar(e,t,n){let r=e.elements,i=1/(t-n);r[10]=i,r[14]=t*i}function B(e,t,n){let r=2*t/n;return Math.floor(e/r)*r}function or(e,t,n,r,i,a=!0){rr(ir(e,t),ir(e,n));let o=e.projection.elements,s=e.mode===`perspective`,c=s?n:1,l=s?n-t:0,u=(c+l*Math.abs(e.viewOffset.y))/o[5],d=(c+l*Math.abs(e.viewOffset.x))/o[0],f=(n-t)*.5,p=Math.sqrt(d*d+u*u+f*f),m=-z[1]-p*V,h=-z[0],g=B(z[2],p,i),_=B(z[3],p,i);return r.makeOrthographic(g-p,g+p,_+p,_-p,m,h),a&&ar(r,m,h),H(m,h,p)}var sr=new O,V=40;function H(e,t,n){let r=t-e;return(r-36*n)/r}function cr(e,t,n,r,i=!0){e.applyMatrix4(t,sr);let{min:a,max:o}=sr,s=(o.x-a.x)*.5*1.1,c=(o.y-a.y)*.5*1.1,l=B((a.x+o.x)*.5,s,r),u=B((a.y+o.y)*.5,c,r),d=Math.max(s,c),f=-o.z-d*V,p=-a.z;return n.makeOrthographic(l-s,l+s,u+c,u-c,f,p),i&&ar(n,f,p),H(f,p,d)}function lr(e,t,n){return new f({uGlobalLightParams:{value:new Float32Array([0,0,0,0]),type:`vec4<f32>`},uTime:{value:0,type:`f32`},uFogColor:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uDisplayExposure:{value:1,type:`f32`},uFogParams:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uExposure:{value:1,type:`f32`},uHemisphereSky:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uHemisphereGround:{value:new Float32Array([0,0,0]),type:`vec3<f32>`},uHemisphereUp:{value:new Float32Array([0,1,0]),type:`vec3<f32>`},...n,uLightData:{value:e,type:`vec4<f32>`,size:128},uShadowData:{value:t,type:`vec4<f32>`,size:96}},{isStatic:!0,ubo:!0})}function ur(e,t,n){let r=e.passByBit[oe.SHADOW];r?.beginFrame(e);let i=n.globalUniformGroup.uniforms,a=i.uGlobalLightParams;a[0]=0,a[1]=0,a[2]=0;let o=e.environment;o!==null&&!(o instanceof b)&&ot(o,i.uHemisphereSky,i.uHemisphereGround,i.uHemisphereUp);let s=e._lightDataList;s.reset();for(let n=0;n<t.length;n++){let i=t[n];i._worldVisible&&(i.type===`ambient`?g(a,0,i.color,i.intensity):s.count>=32||(r?.prepareShadow(i,e),s.add(i)))}a[3]=s.count}var U={target:null,clear:o.NONE},dr=new i,ei={name:`colorOutputDraw`,attributes:{aPosition:`float32x2`},bindings:{local:{uSource:`texture_2d<f32>`,uOffset:`vec2<f32>`}}},ti={bindGroups:[`local`],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = textureLoad(uSource, vec2<i32>(input.position.xy + local.uOffset), 0);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = texelFetch(uSource, ivec2(gl_FragCoord.xy + uOffset), 0);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},ni=class{_renderer;_uniforms=new f({uOffset:{value:new Float32Array(2),type:`vec2<f32>`}});_bindGroup;_shaders=new Map;_state;constructor(t){this._renderer=t,this._bindGroup=new x({local:this._uniforms,uSource:I.WHITE.source});let n=new e;n.blend=!1,n.depthTest=!1,n.depthMask=!1,n.culling=!1,this._state=n}draw(e,t,n,r){let i=this._renderer,{viewport:a}=t,s=n.frame,c=n.source.resolution,l=Math.round(s.x*c),u=Math.round(s.y*c),d=this._uniforms.uniforms.uOffset;d[0]=a.x-l,d[1]=a.y-u,this._uniforms.update();let f=`uniformBatch`in i.renderPipes?i.renderPipes.uniformBatch.getUboResource(this._uniforms):this._uniforms;this._bindGroup.setResource(f,`local`),this._bindGroup.setResource(t.target.colorTexture,`uSource`);let p=this._shaders.get(r);p||(p=i.material3d.compileIsolatedShader([ei,...te(r)],ti,{0:this._bindGroup}),this._shaders.set(r,p)),U.target=n,U.clear=n.noFrame?o.COLOR:o.NONE,i.renderTarget.bind(U),U.target=null,e.setViewport(dr.set(l,u,a.width,a.height)),i.encoder.draw({geometry:et(),shader:p,state:this._state}),this._bindGroup.setResource(I.WHITE.source,`uSource`)}destroy(){for(let e of this._shaders.values())e.destroy();this._shaders=null,this._bindGroup.destroy()}},W=new u,G=new s,ri=new l,ii=new s,ai=16,oi=20,si=.001,ci=.15,li=3,ui=50,di=.15,K=256,ea=`Shadow: shadow.bounds and shadow.cascades are both set — cascades take precedence and the bounds box is ignored. Use bounds for a fixed region or cascades for a camera-following shadow, not both.`,ta=`Shadow auto-fit box spans a large scene, so shadows may look soft. Raise view3d.shadowQuality, set light.shadow.bounds to the area that needs shadows, or, for a scene the camera roams across, enable cascades: light.shadow.cascades = 3.`,na=`Too many shadow maps for the shadow budget of 16: each shadow-casting light takes one, or one per cascade. Lights past the budget render without shadows.`,ra=class extends le{_renderTarget=null;_layerCount=0;_quality=`medium`;_frameCount=0;_hasCastersValue=!1;_hasCastersFrame=-1;_sceneCasterBounds=new O;_sceneBoundsFrame=-1;_destroyed=!1;targetVersion=0;_view3d=null;_drawOptions={passBit:this.bit,mode:en.DEPTH,cameraData:null,cullFrustum:null,passUid:-1,sort:`key`,cacheable:!0};shadowMapHandle;_shadowMapBinding;constructor(e){super(e),this.shadowMapHandle=e.shadowMapHandle}get renderTarget(){return this._renderTarget===null&&(this._renderTarget=ae(this._quality,Math.max(this._layerCount,1))),this._renderTarget}_growAtlas(e){e<=this._layerCount||(this._layerCount=Math.min(e,16),this._releaseTarget())}set quality(e){e!==this._quality&&(this._quality=e,this._releaseTarget())}get quality(){return this._quality}beginFrame(e){this._view3d=e,this.quality=e.shadowQuality,this._frameCount++,e._shadowDataList.reset()}unload(){this._releaseAllShadows(),this._releaseTarget()}releaseShadow(e){e._gpuShadowData&&=(this._releaseShadowCascades(e._gpuShadowData,0),null)}_releaseShadowCascades(e,t){let n=e.cascades;if(!n||n.length<=t)return;let r=this._view3d?._pipes;for(let e=t;e<n.length;e++){let t=n[e];if(t&&(t.cameraData.destroy(),r))for(let e=0;e<r.length;e++)r[e].releasePass?.(t.uid)}n.length=t}_releaseAllShadows(){let e=this._view3d?.lights;if(e)for(let t=0;t<e.length;t++)this.releaseShadow(e[t]),e[t].refreshShadows()}_releaseTarget(){let e=this._renderTarget;if(!e)return;this._renderTarget=null,this.targetVersion++,this._view3d&&this._bindShadowSource(this._view3d,m.source);let t=e.depthStencilTexture;e.destroy(),t.destroy()}_bindShadowSource(e,t){let{group:n,slot:r}=this._shadowMapBinding;n.getResource(r)!==t&&(n.setResource(t,r),e._invalidateBundleCaches())}setup(e){e.produce(this.shadowMapHandle),this._shadowMapBinding=e.globalTextureBindings.shadowMap}condition(e){let t=e.lights;for(let n=0;n<t.length;n++)if(t[n].canCastShadow)return this._hasCasters(e.view3d);return!1}_hasCasters(e){if(this._hasCastersFrame===this._frameCount)return this._hasCastersValue;this._hasCastersFrame=this._frameCount;let t=e._pipesByMode[this._drawOptions.mode],n=!1;for(let e=0;e<t.length&&!n;e++)n=t[e].hasDraws(this.bit);return this._hasCastersValue=n,n}prepare(e){let{view3d:t,lights:n}=e,r=t._pipesByMode[this._drawOptions.mode],i=this._drawOptions;for(let t=0;t<n.length;t++){let a=n[t];if(!se(a))continue;let o=F(a);for(let t=0;t<o;t++){let n=this._cascadeSlot(a,t);if(n.needsRender){i.passUid=n.uid,i.cameraData=n.cameraData,i.cullFrustum=n.cameraData.frustum;for(let t=0;t<r.length;t++)r[t].prepare?.(i,e)}}}}getShadowGPUData(e){return e._gpuShadowData??={inverseLightMatrix:new u,lightProjectionMatrix:new u,targetVersion:this.targetVersion}}_cascadeSlot(e,t){let n=this.getShadowGPUData(e).cascades??=[];return n[t]??={uid:E(`passUid`),cameraData:new ee,bias:0,biasScale:1,normalBias:0,mapSize:0,cascadeCount:0,splits:null,needsRender:!0}}_commitCascadeCamera(e,t,n,r){W.getInverse(t),W.extractPosition(G);let i=e.cameraData;ri.set(r,r),i.set(G,t,n,ri),i.frustum.setFromProjectionMatrix(i.viewProjection),n.elements[15]===1&&i.frustum.planesData.copyWithin(oi,ai,20)}updateLightShadowData(e,t){if(!e.canCastShadow)return;let n=t.camera,r=this.getShadowGPUData(e),{inverseLightMatrix:i,lightProjectionMatrix:a}=r;this._releaseShadowCascades(r,F(e));let o=r.targetVersion!==this.targetVersion,s=ie[this._quality],c=e._shadowRefreshRequested,l=e.shadow.update,u=e.shadow.bias??si;if(e.type===`spot`||e.shadow.cascades===void 0){let n=this._cascadeSlot(e,0),r=P(j(l,0),this._frameCount,c);if(!r){if(e.type===`spot`)ct(e,i,a,this._applyZRangeFix),this._commitCascadeCamera(n,i,a,s),n.normalBias=e.shadow.normalBias??ci;else{let r=e.shadow.bounds??this._resolveAutoShadowBounds(e,t,s);r!==void 0&&!r.isEmpty()&&(i.getInverse(e.worldTransform),n.biasScale=cr(r,i,a,s,this._applyZRangeFix),this._commitCascadeCamera(n,i,a,s),n.normalBias=this._resolveNormalBias(e,a,s))}}n.bias=u*n.biasScale,n.mapSize=s,n.cascadeCount=0,n.splits=null,n.needsRender=o||!r;return}e.shadow.bounds!==void 0&&A(`pixijs-3d-shadow-bounds-cascades`,ea),i.getInverse(e.worldTransform);let d=F(e),f=e.shadow.lambda,p=Math.min(e.shadow.maxDistance??ui,n.far),m=this._cascadeSlot(e,0),h=m.splits??=[];tr(n.near,p,d,f,h),nr(n,i);for(let t=0;t<d;t++){let r=t===0?m:this._cascadeSlot(e,t),f=P(j(l,t),this._frameCount,c);f||(r.biasScale=or(n,t===0?n.near:h[t-1],h[t],a,s,this._applyZRangeFix),this._commitCascadeCamera(r,i,a,s),r.normalBias=this._resolveNormalBias(e,a,s)),r.bias=u*r.biasScale,r.mapSize=s,r.cascadeCount=t===0&&d>1?d:0,t>0&&(r.splits=null),r.needsRender=o||!f}}_completeShadowUpdate(e){e._gpuShadowData&&(e._gpuShadowData.targetVersion=this.targetVersion),e._shadowRefreshRequested=!1}_resolveAutoShadowBounds(e,t,n){let r=this._countSceneCasters(t),i=e._autoShadowBounds;if(r>K&&e._autoShadowBoundsFrozen)return i??void 0;let a=this._ensureSceneCasterBounds(t);if(a.isEmpty())return i??void 0;let o=i??(e._autoShadowBounds=new O);return o.copyFrom(a),r<=K?e._autoShadowBoundsFrozen=!1:(e._autoShadowBoundsFrozen=!0,A(`pixijs-3d-shadow-autofit-cap`,`Shadow auto-fit: ${r} shadow casters is over the auto-measure cap (${K}), so the shadow box was fitted once and frozen. If casters move or spawn outside it, set shadow.bounds, enable shadow.cascades, or call light.fitShadowBounds() after changes.`)),this._warnIfShadowBoxLarge(o,n),o}_countSceneCasters(e){let t=e._pipesByMode[this._drawOptions.mode],n=0;for(let e=0;e<t.length;e++)n+=t[e].renderableCount?.(this.bit)??0;return n}_ensureSceneCasterBounds(e){if(this._sceneBoundsFrame===this._frameCount)return this._sceneCasterBounds;this._sceneBoundsFrame=this._frameCount;let t=this._sceneCasterBounds.makeEmpty(),n=e._pipesByMode[this._drawOptions.mode];for(let e=0;e<n.length;e++)n[e].renderableBounds?.(this.bit,t);return t}_warnIfShadowBoxLarge(e,t){if(e.isEmpty())return;let n=e.getSize(ii);Math.max(n.x,n.y,n.z)/t>di&&A(`pixijs-3d-shadow-autofit-large`,ta)}_resolveNormalBias(e,t,n){return e.shadow.normalBias===void 0?li*(2/(t.elements[0]*n)):e.shadow.normalBias}prepareShadow(e,t){let n=t._shadowDataList,r=this._claimShadowSlots(e,t,n.count);if(r===0)return;this._growAtlas(n.count+r),this.updateLightShadowData(e,t);let i=this.getShadowGPUData(e).cascades;for(let e=0;e<r;e++)n.add(i[e])}_claimShadowSlots(e,t,n){let r=e.canCastShadow&&this._hasCasters(t),i=F(e);return r&&n+i<=16?(e._shadowDataIndex=n,i):(r&&A(`pixijs-3d-shadow-budget`,na),e._shadowDataIndex=-1,0)}destroy(){this._destroyed||(this._destroyed=!0,this._releaseAllShadows(),this._view3d=null,this._releaseTarget(),super.destroy())}},ia={name:`alphaOpaque`,gpu:{fragment:{end:`
  alpha = 1.0;
`}},gl:{fragment:{end:`
  alpha = 1.0;
`}}},aa={name:`camera`,bindings:{camera:{uCameraPosition:`vec3<f32>`,uViewMatrix:`mat4x4<f32>`,uProjectionMatrix:`mat4x4<f32>`,uViewProjectionMatrix:`mat4x4<f32>`,uPreviousViewProjectionMatrix:`mat4x4<f32>`,uViewportUVScale:`vec2<f32>`,uFrameSize:`vec2<f32>`,uNearFar:`vec2<f32>`,uLightTiles:`array<vec4<i32>, 36>`,uLightDepthMasks:`array<vec4<i32>, 8>`,uLightDepthPlane:`vec4<f32>`}}};function q(e,t,n,r){let i=`
fn decodeColor(c: vec3<f32>) -> vec3<f32> { return ${t.replace(`VEC3`,`vec3<f32>`)}; }
fn inputTint(linearTint: vec4<f32>, displayTint: vec4<f32>) -> vec4<f32> { return ${n}Tint; }
fn inputExposure(linearExposure: f32, displayExposure: f32) -> f32 { return ${n}Exposure; }
fn decodeFrame(c: vec3<f32>) -> vec3<f32> { return ${r.replace(`VEC3`,`vec3<f32>`)}; }
`,a=`
vec3 decodeColor(vec3 c) { return ${t.replace(`VEC3`,`vec3`)}; }
vec4 inputTint(vec4 linearTint, vec4 displayTint) { return ${n}Tint; }
float inputExposure(float linearExposure, float displayExposure) { return ${n}Exposure; }
vec3 decodeFrame(vec3 c) { return ${r.replace(`VEC3`,`vec3`)}; }
`;return{name:e,gpu:{header:i},gl:{header:a}}}var oa=q(`colorSpaceLinear`,`pow(c, VEC3(2.2))`,`linear`,`pow(c, VEC3(2.2))`),sa=q(`colorSpaceLinearFrames`,`pow(c, VEC3(2.2))`,`linear`,`c`),ca=q(`colorSpaceDisplay`,`c`,`display`,`c`);function la(e,t,n){if(!t)return sa;let r=e._skipsToneCurve||t===tt;return e.colorSpace===`display`&&!e.lit&&r&&!n?ca:oa}var ua={name:`doubleSidedNormal`,gpu:{fragment:{material:`
  normal = select(-normal, normal, input.frontFacing);
`}},gl:{fragment:{material:`
  if (!gl_FrontFacing) {
    normal = -normal;
  }
`}}},da={name:`flatShading`,gpu:{fragment:{material:`
  let flatNormal = normalize(cross(dpdx(input.vPosition), dpdy(input.vPosition)));
  normal = select(-flatNormal, flatNormal, dot(flatNormal, normal) >= 0.0);
`}},gl:{fragment:{material:`
  vec3 flatNormal = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
  normal = dot(flatNormal, normal) >= 0.0 ? flatNormal : -flatNormal;
`}}},eo={name:`normal`,level:`shape`,attributes:{aNormal:`float32x3`},gpu:{vertex:{input:`normal = input.aNormal;`}},gl:{vertex:{input:`normal = aNormal;`}}},to={name:`normalMapping`,requires:[de],gpu:{fragment:{material:`
  let normalMapSample = sampleNormal(normalUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = calculateTBN(normal, input.vPosition, normalUV);
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{fragment:{material:`
  {
  vec3 normalMapSample = sampleNormal(normalUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = calculateTBN(normal, vPosition, normalUV);
  normal = normalize(tbnMatrix * tangentNormal);
  }
`}}},no={name:`no-shadow`,gpu:{header:`
    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      return 1.0;
    }
    `},gl:{header:`
    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      return 1.0;
    }
    `}},ro=Object.create(null);function io(e){let t=ro[e];if(t)return t;if(n(e).size<3)throw Error(`[positionBit] aPosition needs three components, got ${e}`);let r=e===`float32x3`?`aPosition`:`aPosition.xyz`,i={name:`position:${e}`,attributes:{aPosition:e},gpu:{vertex:{input:`position = vec4<f32>(vec3<f32>(input.${r}), 1.0);`}},gl:{vertex:{input:`position = vec4(vec3(${r}), 1.0);`}}};return ro[e]=i,i}var ao={transform:`mat4x4<f32>`,bonePitIndex:`u32`,materialIndex:`u32`,geometryDataIndex:`u32`,visibility:`u32`,morphWeightIndex:`u32`},oo={boundsCenter:`vec3<f32>`,boundsRadius:`f32`,morphDeltaBase:`u32`,morphTargetCount:`u32`,baseVertex:`u32`,_pad:`u32`},so={id:`u32`},co={rows:`mat3x4<f32>`},lo={position:`vec3<f32>`,kind:`f32`,color:`vec3<f32>`,rangeSq:`f32`,direction:`vec3<f32>`,coneCos:`f32`,innerConeCos:`f32`,shadowDataIndex:`f32`,cascadeCount:`f32`,radiusPow4:`f32`},uo={position:`vec3<f32>`,type:`f32`,color:`vec3<f32>`,rangeSq:`f32`,direction:`vec3<f32>`,coneCos:`f32`,innerConeCos:`f32`,shadowDataIndex:`f32`,radiusPow4:`f32`},es={lightSpaceMatrix:`mat4x4<f32>`,shadowParams:`vec4<f32>`,cascadeSplits:`vec4<f32>`},ts={name:`shadowDepthClamp`,gpu:{vertex:{end:`
  clipPosition.z = select(clipPosition.z, max(clipPosition.z, 0.0), camera.uProjectionMatrix[3][3] == 1.0);`}},gl:{vertex:{end:`
  gl_Position.z = uProjectionMatrix[3][3] == 1.0 ? max(gl_Position.z, -1.0) : gl_Position.z;`}}},ns={hard:[[0,0]],pcf:[[-1,-1],[1,-1],[-1,1],[1,1]],"pcf-high":[[-2,-2],[0,-2],[2,-2],[-2,0],[0,0],[2,0],[-2,2],[0,2],[2,2]]},rs={name:`tangentNormalMapping`,attributes:{aTangent:`float32x4`},interStage:{vTangent:`vec3<f32>`,vBitangent:`vec3<f32>`},gpu:{vertex:{input:`
    tangent = input.aTangent.xyz;
  `,end:`
  let worldTangent = normalize(modelMatrix3 * tangent);
  let worldBitangent = cross(worldNormal, worldTangent) * input.aTangent.w;
  output.vTangent = worldTangent;
  output.vBitangent = worldBitangent;
`},fragment:{material:`
  let normalMapSample = sampleNormal(normalUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = mat3x3<f32>(
    normalize(input.vTangent),
    normalize(input.vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{vertex:{input:`
    tangent = aTangent.xyz;
  `,end:`
  vec3 worldTangent = normalize(modelMatrix3 * tangent);
  vec3 worldBitangent = cross(worldNormal, worldTangent) * aTangent.w;
  vTangent = worldTangent;
  vBitangent = worldBitangent;
`},fragment:{material:`
  vec3 normalMapSample = sampleNormal(normalUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = mat3(
    normalize(vTangent),
    normalize(vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}}},is=Object.create(null),as=Object.create(null);function os(e){return is[e]??={name:`uvs:${e}`,level:`shape`,attributes:{aUV:e},gpu:{vertex:{input:`uv = vec2<f32>(input.aUV);`}},gl:{vertex:{input:`uv = vec2(aUV);`}}}}function ss(e){return as[e]??={name:`uvs1:${e}`,level:`shape`,attributes:{aUV1:e},interStage:{vUV1:`vec2<f32>`},gpu:{vertex:{end:`output.vUV1 = vec2<f32>(input.aUV1);`}},gl:{vertex:{end:`vUV1 = vec2(aUV1);`}}}}var cs={name:`vertexColor`,level:`cutout`,attributes:{aColor:`float32x4`},interStage:{vColor:`vec4<f32>`},gpu:{vertex:{end:`output.vColor = input.aColor;`},fragment:{material:`albedo *= input.vColor.rgb;
  alpha *= input.vColor.a;`}},gl:{vertex:{end:`vColor = aColor;`},fragment:{material:`albedo *= vColor.rgb;
  alpha *= vColor.a;`}}};function ls(e,t,n){let r={};for(let i of e){let e=i[t]?.[n];if(e)for(let[t,n]of Object.entries(e))n&&(r[t]??=[],r[t].push(n))}return r}var us=/\{\{(.*?)\}\}/g,ds=8;function ec(e,t){let n=e;for(let e=0;e<ds;e++){let e=n.replace(us,(e,n)=>{let r=t[n];return r?r.join(`
`):``});if(e===n)break;n=e}let r=n.match(us);if(r){let e=[...new Set(r)].join(`, `);throw Error(`[fillTemplateSlots] Slot markers still present after ${ds} substitution passes: ${e}. A slot's code reintroduces its own marker (directly or via another slot) — break the cycle.`)}return n}var tc=/\{\{(.*?)\}\}/g,nc=new Map;function rc(e){let t=nc.get(e);return t||(t=new Set(Object.keys(function(e){let t={};return(e.match(tc)?.map(e=>e.replace(/[{()}]/g,``))??[]).forEach(e=>{t[e]=[]}),t}(e))),nc.set(e,t)),t}function ic(e){for(let t=0;t<e.length;t++)if(e[t].bindings?.instance)return!0;return!1}function ac(e){return`vInstance_${e}`}var oc=/\binstance\b(?:\s*\.\s*([A-Za-z]\w*))?/g,sc=/\/\/[^\n]*|\/\*[\s\S]*?\*\//g;function cc(e,t,n,r,i){for(let a of e){let e=a[t]?.[n];if(e)for(let t in e){let n=e[t];if(n)for(let e of n.replace(sc,``).matchAll(oc))if(e[1]===void 0)for(let e in r)i.add(e);else e[1]in r&&i.add(e[1])}}}function lc(e){let t=e.find(e=>e.bindings?.instance);if(t)throw Error(`[instanceData] Bit "${t.name}" reads instance data, which only the mesh pipe provides. Draw it as a BatchedMesh3D slot and declare the fields in the batch's instanceData option.`)}function uc(e,t,n,r){if(!n){let t=e.find(e=>e.bindings?.instance);throw Error(`[instanceData] Bit "${t?.name}" reads instance data, but the mesh it draws has none. Draw it as a BatchedMesh3D slot and declare the fields in the batch's instanceData option.`)}let i={};for(let t of e){let e=t.bindings?.instance;if(e)for(let{name:r,spec:a}of it(e,`instance`)){let e=at(a),o=n.struct[r];if(o!==e)throw Error(`[instanceData] Bit "${t.name}" reads instance.${r} as ${e}, but the batch `+(o?`declares it as ${o}.`:`has no such field. Its instanceData is: ${n.key}.`));i[r]=o}}let a=new Set;cc(e,t,`fragment`,i,a);let o=new Set(a);cc(e,t,`vertex`,i,o);let s={layout:n,loaded:o,varyings:[...a]};return dc(r,t,s),s}function dc(e,t,n){let r=n.varyings.length>0,i=(t===`gpu`?e.gpu:e.gl?.vertex)??``,a=null;if(t===`gpu`?i.includes(`{{vertexStoreAccess}}`)?r&&!e.gpu.includes(`{{fragmentStoreAccess}}`)&&(a=`{{fragmentStoreAccess}} in its template`):a=`{{vertexStoreAccess}} in its template`:i.includes(`{{storeAccess}}`)?r&&!e.gl.fragment.includes(`{{storeAccess}}`)&&(a=`{{storeAccess}} in its fragment source`):a=`{{storeAccess}} in its vertex source`,a)throw Error(`[instanceData] A bit reads instance data, but the shader has no ${a}. Add the slot where the draw's store row is in scope, or use the material's own template.`)}var el={preCompile(e){let t=e.data.structs;t?.Material&&(t.Material=ue(e.bits))}};function tl(e){return e.includes(`u32`)?`u32`:e.includes(`i32`)?`i32`:`f32`}function nl(e,t){let n=d(e),r=new Map;for(let e of n.elements){if(t&&!t.has(e.name))continue;let n=e.offset/4,i=Math.floor(n/4),a=n%4,o=e.components===4?``:`.${`xyzw`.slice(a,a+e.components)}`,s=r.get(i);s||r.set(i,s=[]),s.push({name:e.name,type:e.type,scalar:tl(e.type),swizzle:o})}return r}function rl(e,t,n){let r=n;if(!r?.type)throw Error(`[ShaderBit:${e}] overrideDefs.${t} missing 'type'.`);let i=Object.prototype.hasOwnProperty.call(r,`default`),a=r.required===!0;if(i&&a)throw Error(`[ShaderBit:${e}] overrideDefs.${t} cannot specify both 'default' and 'required: true'.`);if(!i&&!a)throw Error(`[ShaderBit:${e}] overrideDefs.${t} must specify either 'default' or 'required: true'.`);if(a)return{type:r.type,required:!0};if(typeof r.default!=`number`||!Number.isFinite(r.default))throw Error(`[ShaderBit:${e}] overrideDefs.${t}.default must be a finite number.`);return{type:r.type,default:r.default,required:!1}}function il(e){let t=Object.create(null);for(let n of e)if(n.overrideDefs)for(let[e,r]of Object.entries(n.overrideDefs)){let i=rl(n.name,e,r),a=t[e];if(a&&(a.type!==i.type||a.required!==i.required||!a.required&&a.default!==i.default))throw Error(`[ShaderBit overrides] Duplicate override '${e}' has conflicting definitions.
Existing: ${JSON.stringify(a)}
New (from '${n.name}'): ${JSON.stringify(i)}`);t[e]=a??i}return t}function al(e,t){let n={},r=C(t);for(let t=0;t<r.length;t++){let i=r[t].overrideDefs;if(i)for(let t in i)t in e&&(n[t]=e[t])}return n}function ol(e,t){return e===`u32`?`${Math.trunc(t)}u`:e===`i32`?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function sl(e){let t=[];for(let n of Object.keys(e).sort()){let r=e[n];if(r.required)t.push(`override ${n}: ${r.type};`);else{let e=ol(r.type,r.default);t.push(`override ${n}: ${r.type} = ${e};`)}}return t.length?t.join(`
`):``}function cl(e,t){return e===`u32`||e===`i32`?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function ll(e,t){let n=[];for(let r of Object.keys(e).sort()){let i=e[r],a=t[r],o=a!==void 0;if(i.required&&!o)throw Error(`[glslOverrides] required override '${r}' has no value supplied via descriptor.overrides.`);let s=o?a:i.default;n.push(`#define ${r} ${cl(i.type,s)}`)}return n.length?n.join(`
`):``}function ul(e,t){for(let n of t)n.collectData?.(e);for(let n of t)n.preCompile?.(e);let n={};for(let r of t){let t=r.injectCode?.(e);if(t)for(let[e,r]of Object.entries(t))r&&/\S/.test(r)&&(n[e]??=[],n[e].push(r))}return ec(e.templateString,n)}var dl={shape:0,cutout:1,color:2};function eu(e,t){return dl[e.level??`color`]<=dl[t]}function tu(e){let{camera:t}=e;if(t._view3d!==e)throw Error(`Camera3D is no longer in the View3D scene graph. Don't remove an assigned camera from its parent without reassigning view3d.camera.`);if(t.renderTexture)throw Error(`The View3D's own camera draws the view, not a texture. Put the render texture on a second camera and draw from it with a pass that names that camera.`);if(!t.visible||t._worldVisible===0)throw Error(`Camera3D is hidden (visible=false or an ancestor is hidden). Cannot render with a hidden camera.`)}var nu=class{_renderer;_managedViews;constructor(e){this._renderer=e,this._managedViews=new N({renderer:e,type:`renderable`,name:`view3d`}),re.on(`evict`,this._releasePooledTextures),e.runners.contextChange.add(this)}_releasePooledTextures=()=>{let e=this._managedViews.items;for(let t in e){let n=e[t];n&&n._releasePooledTextures()}};contextChange(){let e=Object.values(this._managedViews.items);for(let t=0;t<e.length;t++)e[t]?.unload()}track(e){this._managedViews.add(e)}destroy(){re.off(`evict`,this._releasePooledTextures),this._renderer.runners.contextChange.remove(this);let e=Object.values(this._managedViews.items);for(let t=0;t<e.length;t++)e[t]?.unload();this._managedViews.destroy()}},ru=1024,iu=2048,au=class{uid=E(`geometryAtlas`);attributeKey;vertexStride=0;_vertexBuffer;_indexBuffer;_retiredBuffers=[];_retiredGeometries=[];_vertexCount=0;_indexCount=0;_deadVertexCount=0;_deadIndexCount=0;_liveAllocations=[];_vertexDirtyMin=1/0;_vertexDirtyMax=-1/0;_indexDirtyMin=1/0;_indexDirtyMax=-1/0;_bufferVersion=0;geometry;_attributeInfo;rebaseIndices;constructor(e){let{referenceGeometry:t,initialVertexCapacity:r=ru,initialIndexCapacity:i=iu,rebaseIndices:a=!1}=e;this.rebaseIndices=a,this.attributeKey=t.attributeKey;let o=t.attributes,s=Object.keys(o).sort();if(!s.some(e=>!o[e].instance))throw Error(`GeometryAtlas: reference geometry has no vertex attributes`);let c=0;this._attributeInfo=[];for(let e of s){let t=o[e];if(t.instance)continue;let r=t.format,i=n(r).stride;c=rt(c);let a=c;c+=i,this._attributeInfo.push({name:e,format:r,offset:a,byteSize:i})}this.vertexStride=rt(c),this._vertexBuffer=new D({data:new Uint8Array(r*this.vertexStride),usage:L.VERTEX|L.COPY_DST,label:`GeometryAtlas-vertex`,shrinkToFit:!1}),this._indexBuffer=new D({data:new Uint32Array(i),usage:L.INDEX|L.COPY_DST,label:`GeometryAtlas-index`,shrinkToFit:!1}),this.geometry=this._buildMergedGeometry()}add(e){let t=e._geometryAtlasAllocation;if(t&&t.atlas===this)return t;for(let t in e.attributes)if(e.attributes[t].instance)throw Error(`GeometryAtlas: Cannot add geometry with instance attribute "${t}". The Atlas is for merging vertex data only; instance data would be lost.`);if(e.attributeKey!==this.attributeKey)throw Error(`GeometryAtlas: attribute structure mismatch. Expected "${this.attributeKey}", got "${e.attributeKey}"`);let n=e.vertexCount,r=e.indexBuffer.data,i=r.length,a=this._vertexBuffer.data.byteLength/this.vertexStride,o=this._indexBuffer.data.length,s=this._vertexCount+n>a,c=this._indexCount+i>o;if(s||c){let e=this._vertexCount-this._deadVertexCount,t=this._indexCount-this._deadIndexCount,r=e+n<=a,s=t+i<=o;r&&s?this.defragment():((this._deadVertexCount>0||this._deadIndexCount>0)&&this.defragment(),this._ensureVertexCapacity(this._vertexCount+n),this._ensureIndexCapacity(this._indexCount+i))}let l=this._vertexCount,u=this._indexCount;this._vertexCount+=n,this._indexCount+=i;let d=this._vertexBuffer.data,f=this._indexBuffer.data,p=this.vertexStride,m=l*p,h=n*p;if(this._matchesAtlasLayout(e)){let t=e.attributes[this._attributeInfo[0].name].buffer.data;d.set(new Uint8Array(t.buffer,t.byteOffset,h),m)}else{let t=new Uint32Array(d.buffer);for(let{name:r,offset:i,byteSize:a}of this._attributeInfo){let o=e.attributes[r],s=o.buffer.data,c=o.stride??a,l=o.offset??0;if((s.byteOffset|l|c|a)&3){let e=new Uint8Array(s.buffer,s.byteOffset,s.byteLength),t=l,r=m+i;for(let i=0;i<n;i++){for(let n=0;n<a;n++)d[r+n]=e[t+n];t+=c,r+=p}}else{let e=new Uint32Array(s.buffer,s.byteOffset,s.byteLength>>2),r=c>>2,o=p>>2,u=l>>2,d=m+i>>2;for(let i=0;i<n;i++)t[d]=e[u],a>4&&(t[d+1]=e[u+1]),a>8&&(t[d+2]=e[u+2]),a>12&&(t[d+3]=e[u+3]),u+=r,d+=o}}}if(this._markVertexDirty(m,m+h),this.rebaseIndices)for(let e=0;e<i;e++)f[u+e]=r[e]+l;else f.set(r,u);this._markIndexDirty(u,u+i);let g={atlas:this,baseVertex:l,firstIndex:u,indexCount:i,vertexCount:n};return e._geometryAtlasAllocation=g,e._atlasVacated=!1,this._liveAllocations.push(g),g}remove(e){let t=e._geometryAtlasAllocation;if(!t||(e._geometryAtlasAllocation=null,e._atlasVacated=!0,this._vertexBuffer===null))return;this._deadVertexCount+=t.vertexCount,this._deadIndexCount+=t.indexCount;let n=this._liveAllocations.indexOf(t);n!==-1&&this._liveAllocations.splice(n,1)}update(){if(this._vertexDirtyMin<this._vertexDirtyMax){let e=this._vertexDirtyMax-this._vertexDirtyMin;this._vertexBuffer.update(e,this._vertexDirtyMin),this._vertexDirtyMin=1/0,this._vertexDirtyMax=-1/0}if(this._indexDirtyMin<this._indexDirtyMax){let e=this._indexDirtyMin*4,t=(this._indexDirtyMax-this._indexDirtyMin)*4;this._indexBuffer.update(t,e),this._indexDirtyMin=1/0,this._indexDirtyMax=-1/0}}_matchesAtlasLayout(e){let t=e.attributes,n=t[this._attributeInfo[0].name].buffer;for(let e of this._attributeInfo){let r=t[e.name];if(r.buffer!==n||r.stride!==this.vertexStride||(r.offset??0)!==e.offset)return!1}return!0}_buildMergedGeometry(){let e=new M;for(let{name:t,format:n,offset:r}of this._attributeInfo)e.addAttribute(t,{buffer:this._vertexBuffer,format:n,stride:this.vertexStride,offset:r});return e.addIndex(this._indexBuffer),e}_markVertexDirty(e,t){e<this._vertexDirtyMin&&(this._vertexDirtyMin=e),t>this._vertexDirtyMax&&(this._vertexDirtyMax=t)}_markIndexDirty(e,t){e<this._indexDirtyMin&&(this._indexDirtyMin=e),t>this._indexDirtyMax&&(this._indexDirtyMax=t)}_retireCurrentGeometry(){this.geometry&&(this.geometry.indexBuffer=null,this._retiredGeometries.push(this.geometry))}_ensureVertexCapacity(e){let t=this._vertexBuffer.data,n=t.byteLength/this.vertexStride;if(e<=n)return;for(;n<e;)n*=2;let r=new Uint8Array(n*this.vertexStride);r.set(t),this._retiredBuffers.push(this._vertexBuffer),this._vertexBuffer=new D({data:r,usage:L.VERTEX|L.COPY_DST,label:`GeometryAtlas-vertex`,shrinkToFit:!1}),this._markVertexDirty(0,this._vertexCount*this.vertexStride),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}_ensureIndexCapacity(e){let t=this._indexBuffer.data,n=t.length;if(e<=n)return;for(;n<e;)n*=2;let r=new Uint32Array(n);r.set(t),this._retiredBuffers.push(this._indexBuffer),this._indexBuffer=new D({data:r,usage:L.INDEX|L.COPY_DST,label:`GeometryAtlas-index`,shrinkToFit:!1}),this._markIndexDirty(0,this._indexCount),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}destroy(){if(this._vertexBuffer!==null){this.geometry&&(this.geometry.indexBuffer=null),this.geometry?.destroy(!1),this.geometry=null,this._vertexBuffer.destroy(),this._indexBuffer.destroy();for(let e=0;e<this._retiredGeometries.length;e++)this._retiredGeometries[e].destroy(!1);this._retiredGeometries=null;for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers=null,this._vertexBuffer=null,this._indexBuffer=null,this._liveAllocations=null}}defragment(){if(this._deadVertexCount===0&&this._deadIndexCount===0)return;let e=this.vertexStride,t=this._vertexBuffer.data,n=this._indexBuffer.data,r=0,i=0,a=this.rebaseIndices;for(let o of this._liveAllocations){let s=o.baseVertex;if(s!==r){let n=s*e,i=r*e,a=o.vertexCount*e;t.copyWithin(i,n,n+a),o.baseVertex=r}if(r+=o.vertexCount,o.firstIndex!==i&&(n.copyWithin(i,o.firstIndex,o.firstIndex+o.indexCount),o.firstIndex=i),a&&s!==o.baseVertex){let e=o.baseVertex-s;for(let t=0;t<o.indexCount;t++)n[o.firstIndex+t]+=e}i+=o.indexCount}this._markVertexDirty(0,r*e),this._markIndexDirty(0,i),this._vertexCount=r,this._indexCount=i,this._deadVertexCount=0,this._deadIndexCount=0,this._bufferVersion++}},ou=Object.create(null),su=class e{_atlases=Object.create(null);_rebaseIndices;_bufferVersion=0;constructor(e){this._rebaseIndices=e.rebaseIndices}static from(t){let n=t.rebaseIndices?`rebased`:`geometryLocal`,r=ou[n];return r||(r=new e(t),ou[n]=r,nt.register(r)),r}get bufferVersion(){return this._bufferVersion}allocate(e){let t=e.attributeKey,n=this._atlases[t],r=e._geometryAtlasAllocation;if(r&&r.atlas===n)return r;n||(n=new au({referenceGeometry:e,rebaseIndices:this._rebaseIndices}),this._atlases[t]=n);let i=n._bufferVersion,a=n.add(e);return n._bufferVersion!==i&&this._bufferVersion++,a}update(){for(let e in this._atlases)this._atlases[e].update()}clear(){for(let e in this._atlases)this._atlases[e].destroy();this._atlases=Object.create(null)}},J=0,Y=new ArrayBuffer(0),X=new Float32Array(Y),Z=new Uint32Array(Y),Q=new Int32Array;function $(e){e<=J||(J=Math.max(256,e+(e>>1)),Y=new ArrayBuffer(J*4),X=new Float32Array(Y),Z=new Uint32Array(Y),Q=new Int32Array(J))}function cu(e,t,n){let r=e.beginForcedSort();if(!r)return;let i=e.count;$(i);let a=n.x,o=n.y,s=n.z,c=e.items,l=X,u=c[r[0]],d=u.renderOrder,f=u._storeIndex*24,p=t[f+12]-a,m=t[f+13]-o,h=t[f+14]-s;l[0]=p*p+m*m+h*h;let g=1;for(;g<i;g++){let e=c[r[g]];if(e.renderOrder!==d)break;f=e._storeIndex*24,p=t[f+12]-a,m=t[f+13]-o,h=t[f+14]-s,l[g]=p*p+m*m+h*h}if(g===i){e.finishForcedSort(l,Z,Q,d,d);return}let _=Q;_.fill(d,0,g);let v=d,y=d;for(;g<i;g++){let e=c[r[g]],n=e.renderOrder;_[g]=n,n<v&&(v=n),n>y&&(y=n),f=e._storeIndex*24,p=t[f+12]-a,m=t[f+13]-o,h=t[f+14]-s,l[g]=p*p+m*m+h*h}e.finishForcedSort(l,Z,_,v,y)}function lu(e,t,n,r){let i=e.beginForcedSort();if(!i)return;let a=e.count;$(a);let o=r.elements,s=o[0],c=o[1],l=o[2],u=o[4],d=o[5],f=o[6],p=o[8],m=o[9],h=o[10],g=o[12]-t.x,_=o[13]-t.y,v=o[14]-t.z,y=e.items,b=X,x=y[i[0]],S=x.renderOrder,C=x._storeIndex*24,w=n[C+12],T=n[C+13],E=n[C+14],D=s*w+u*T+p*E+g,O=c*w+d*T+m*E+_,k=l*w+f*T+h*E+v;b[0]=D*D+O*O+k*k;let A=1;for(;A<a;A++){let e=y[i[A]];if(e.renderOrder!==S)break;C=e._storeIndex*24,w=n[C+12],T=n[C+13],E=n[C+14],D=s*w+u*T+p*E+g,O=c*w+d*T+m*E+_,k=l*w+f*T+h*E+v,b[A]=D*D+O*O+k*k}if(A===a){e.finishForcedSort(b,Z,Q,S,S);return}let j=Q;j.fill(S,0,A);let M=S,N=S;for(;A<a;A++){let e=y[i[A]],t=e.renderOrder;j[A]=t,t<M&&(M=t),t>N&&(N=t),C=e._storeIndex*24,w=n[C+12],T=n[C+13],E=n[C+14],D=s*w+u*T+p*E+g,O=c*w+d*T+m*E+_,k=l*w+f*T+h*E+v,b[A]=D*D+O*O+k*k}e.finishForcedSort(b,Z,j,M,N)}var uu=(e,t,n,r,i)=>{let{center:a,radius:o}=e.boundsSphere;if(t[i]=a.x,t[i+1]=a.y,t[i+2]=a.z,t[i+3]=e.dynamic?-1:o+e._morphBoundsExpansion,e.morphTargetCount>0){let t=e._morphDeltaBase>=0;n[i+4]=t?e._morphDeltaBase:0,n[i+5]=t?e.morphTargetCount:0,n[i+6]=t&&e._geometryAtlasAllocation?.baseVertex||0}},du=class extends T{constructor(e=100){super({stride:8,indexKey:`_geometryDataIndex`,copier:uu,initialSize:e})}set(e){let t=e._geometryDataStore;if(t===this){if(e._geometryDataIndex>=0&&e.morphTargetCount===0)return e._geometryDataIndex}else t?.remove(e),e._geometryDataStore=this;return super.set(e)}},ed=4,td=class{data;_buffer=null;_bufferResource=null;bufferVersion=0;_deltaCursor=0;_deltaCapacity=0;_weightCursor=0;_freeSlots=new Map;_freeDeltaBlocks=new Map;_minDirty=1/0;_maxDirty=-1/0;_retiredBuffers=[];_texture=null;_textureSource=null;constructor(e={}){this._deltaCapacity=e.deltaCapacity??4096;let t=rd(this._deltaCapacity,e.weightCapacity??1024);this.data=new Float32Array(this._deltaCapacity+t)}get buffer(){return this._buffer??=new D({data:this.data,usage:L.STORAGE|L.COPY_DST|L.COPY_SRC,label:`MorphStoreBuffer`,shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new t({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}uploadDeltas(e){let t=e._morphStore;if(t===this)return;if(t){t.freeDeltas(e),st(`MorphStoreBuffer: geometry #${e.uid} was packed by another renderer and draws unmorphed here`);return}let n=e._morphTargets;if(!n||n.length===0)return;let r=e.hasMorphNormals,i=r?8:ed,a=n.length,o=n[0].positions.length/3,s=o*a*i,c=this._freeDeltaBlocks.get(s),l;c&&c.length>0?l=c.pop():((l=this._deltaCursor)+s>this._deltaCapacity&&this._growArena(l+s),this._deltaCursor+=s);let u=new Float64Array(a),d=this.data;for(let e=0;e<o;e++){let t=e*3;for(let o=0;o<a;o++){let s=l+(e*a+o)*i,c=n[o].positions,f=c[t],p=c[t+1],m=c[t+2];d[s]=f,d[s+1]=p,d[s+2]=m,d[s+3]=0;let h=f*f+p*p+m*m;if(h>u[o]&&(u[o]=h),r){let e=n[o].normals;d[s+4]=e[t],d[s+5]=e[t+1],d[s+6]=e[t+2],d[s+7]=0}}}let f=0;for(let e=0;e<a;e++)f+=Math.sqrt(u[e]);e._morphBoundsExpansion=f,e._morphDeltaBase=l,e._morphDeltaFloats=s,e._morphStore=this,e._morphTargets=null,this._markDirty(l,l+s-1)}freeDeltas(e){let t=e._morphDeltaBase;if(t<0)return;let n=e._morphDeltaFloats;e._morphDeltaBase=-1,e._morphDeltaFloats=0,e._morphStore=null,this.data&&nd(this._freeDeltaBlocks,n,t)}sync(e){for(let t=0;t<e.length;t++)this.uploadDeltas(e[t].geometry);let t=this._deltaCapacity;for(let n=0;n<e.length;n++){let r=e[n],i=r._morph;i._store!==this&&(i._store?.freeSlot(i),this.allocSlot(i));let a=t+i._slot;i._weightIndex!==a&&(i._weightIndex=a,r._markStoreDirty()),this.writeWeights(i)}this.update()}allocSlot(e){let t=1;for(;t<e.weights.length;)t<<=1;let n=this._freeSlots.get(t),r;n&&n.length>0?r=n.pop():(r=this._weightCursor,this._deltaCapacity+r+t>this.data.length&&this._growWeights(r+t),this._weightCursor+=t),e._slot=r,e._slotSize=t,e._store=this}freeSlot(e){let t=e._slot;if(t<0)return;let n=e._slotSize;e._slot=-1,e._slotSize=0,e._store=null,this.data&&nd(this._freeSlots,n,t)}writeWeights(e){let t=e.weights,n=this.data,r=this._deltaCapacity+e._slot,i=Math.min(t.length,e._slotSize),a=!1;for(let e=0;e<i;e++){let i=t[e];n[r+e]!==i&&(n[r+e]=i,a=!0)}a&&this._markDirty(r,r+i-1)}update(){this._minDirty>this._maxDirty||(this._buffer?.update((this._maxDirty-this._minDirty+1)*4,this._minDirty*4),this._textureSource&&k(this._textureSource,this._minDirty,this._maxDirty+1),this._minDirty=1/0,this._maxDirty=-1/0)}_freeRetired(){for(let e=0;e<this._retiredBuffers.length;e++)this._retiredBuffers[e].destroy();this._retiredBuffers.length=0}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this._texture=null,this._textureSource=null,this.data=null,this._buffer=null,this._bufferResource=null)}_markDirty(e,t){e<this._minDirty&&(this._minDirty=e),t>this._maxDirty&&(this._maxDirty=t)}_growArena(e){let t=this._deltaCapacity;for(;t<e;)t*=2;this._reallocate(t,this.data.length-this._deltaCapacity)}_growWeights(e){let t=this.data.length-this._deltaCapacity;for(;t<e;)t*=2;this._reallocate(this._deltaCapacity,t)}_reallocate(e,t){t=rd(e,t);let n=new Float32Array(e+t);if(n.set(this.data.subarray(0,this._deltaCursor),0),n.set(this.data.subarray(this._deltaCapacity,this._deltaCapacity+this._weightCursor),e),this.data=n,this._deltaCapacity=e,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:e,height:t}=tn(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==e||this._textureSource.height!==t)&&this._textureSource.resize(e,t),this._textureSource.update()}}_initTexture(){let{width:e,height:t}=tn(this.data.length);return this._textureSource=new ce({resource:this.data,width:e,height:t,format:`rgba32float`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`}),this._texture=new I({source:this._textureSource}),this._texture}};function nd(e,t,n){let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function rd(e,t){let n=e+t;return t+(h(n)-n)}var id=(()=>{let e=new ut;return e._worldVisible=1,e})();function ad(e){let t=e._childrenToUpdate,n=e._updateTick++;for(let r in t){let i=Number(r),a=t[r],o=a.list,s=a.index;for(let t=0;t<s;t++){let r=o[t];r._view3d===e&&r._relativeSceneDepth===i&&od(r,r.parent??id,n,!1,!1)}S(o,s),a.index=0}}function od(e,t,n,r,i){if(n===e._updateTick)return;e._updateTick=n,e.didChange=!1,r||=e._worldTransformDirty,(i||=e._worldVisibleDirty)&&(e._worldVisible=t._worldVisible*e._visible,e._storeWorldVisible()),e._worldVisible&&r&&(e._localTransformDirty&&=(e.updateLocalTransform(),!1),u.multiplyAffine(e.worldTransform.elements,0,t.worldTransform.elements,0,e.localTransform.elements,0),e._worldTransformId++,e._storeWorldTransform()),e._worldVisibleDirty=!1,e._worldTransformDirty=!e._worldVisible&&r;let a=e.children,o=a.length;for(let t=0;t<o;t++)od(a[t],e,n,r,i)}function sd(e,t){ad(e),tu(e),ne(e.camera,t);let n=dt(e.camera).frame;return n.width<=0||n.height<=0?!1:(e._syncShadowSampling(),!0)}var cd=class{globalUniformGroup;globalBindGroup;globalTextureBindings;lastMaterialStoreBufferVersion=-1;_destroyed=!1;constructor(e,t,n){this.globalUniformGroup=e,this.globalBindGroup=t,this.globalTextureBindings=n}destroy(){this._destroyed||(this._destroyed=!0,this.globalBindGroup.destroy(),this.globalUniformGroup.buffer?.destroy())}};export{oo as A,da as B,cs as C,ns as D,rs as E,es as F,ia as G,ca as H,io as I,ur as J,ra as K,no as L,lo as M,so as N,ts as O,ao as P,on as Q,to as R,ls as S,os as T,la as U,ua as V,aa as W,un as X,lr as Y,ln as Z,lc as _,lu as a,uc as b,nu as c,il as d,al as f,el as g,nl as h,du as i,uo as j,co as k,eu as l,sl as m,sd as n,cu as o,ll as p,ni as q,td as r,su as s,cd as t,ul as u,ac as v,ss as w,rc as x,ic as y,eo as z};