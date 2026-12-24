import{A as e,An as t,B as n,Cr as r,Ct as i,Dn as a,Et as o,Fn as s,G as c,H as l,I as u,J as d,K as f,N as p,O as m,Or as h,P as g,Pn as _,Q as v,St as y,X as b,Y as x,Z as S,_t as C,at as w,bt as T,dr as E,dt as D,et as O,gt as k,h as A,hr as j,i as ee,jn as M,kr as te,l as ne,lt as N,nt as re,ot as ie,p as ae,pr as P,pt as oe,rt as se,s as ce,st as le,t as ue,tt as de,ur as F,ut as et,vt as tt,xt as nt,yt as rt}from"./index-B1fguPma.js";import{B as it,C as at,D as ot,E as st,F as ct,G as lt,H as ut,I as dt,J as en,K as tn,L as nn,O as rn,Q as an,R as on,S as sn,T as cn,U as ln,V as un,W as I,X as dn,Y as er,Z as tr,_ as nr,a as rr,b as ir,c as ar,d as or,f as sr,g as cr,h as lr,i as ur,j as dr,l as ei,n as ti,o as ni,p as ri,q as ii,r as ai,s as oi,t as si,u as ci,v as li,w as ui,x as di,y as ea,z as ta}from"./View3DGlobalData-DetSdNAR.js";function na(e,t){let n=Object.create(null),r=i(t);for(let{name:e}of r)n[e]={resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)};for(let t of e)if(t.bindings)for(let[e,r]of Object.entries(t.bindings)){let t=n[e];if(t)for(let{name:n,spec:i,uniformGroup:a}of ie(r,e)){let e=le(i);w.has(e)?t.resources[n]=!0:et(e)?t.storages[n]=!0:D(e)?t.uniformBuffers[n]=!0:t.uniformGroups[a]=!0}}let a={};return r.forEach(({name:e},t)=>{let r=n[e],i={},o=0;r.uniformGroups[e]&&(i[o++]=e);for(let e in r.resources)i[o++]=e;for(let e in r.storages)i[o++]=e;for(let e in r.uniformBuffers)i[o++]=e;for(let t in r.uniformGroups)t!==e&&(i[o++]=t);a[t]=i}),a}var ra=1,ia=0xffffffff,aa=class{data;_source;_texture;_capacity=0;constructor(e=256){this.ensureCapacity(e)}get texture(){return this._texture}get capacity(){return this._capacity}ensureCapacity(e){if(e<=this._capacity)return;let t=Math.max(256,this._capacity);for(;t<e;)t*=2;this._capacity=t;let n=Math.min(t,u),r=Math.ceil(t/n);this.data=new Uint32Array(n*r*ra).fill(ia),this._source?(this._source.resource=this.data,(this._source.width!==n||this._source.height!==r)&&this._source.resize(n,r)):(this._source=new j({resource:this.data,width:n,height:r,format:`r32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`,label:`InstanceIndex`}),this._texture=new P({source:this._source}))}upload(e,t){e<t&&l(this._source,e,t)}unload(){this._source?.unload()}destroy(){this._texture&&(this._texture.destroy(!0),this._texture=null,this._source=null,this.data=null)}};function oa(e,t){if(e.type===`mat2x2<f32>`)return`mat2(uintBitsToFloat(${t}.xy), uintBitsToFloat(${t}.zw))`;let n=`${t}${e.swizzle}`;return e.scalar===`u32`?n:e.scalar===`i32`?`${e.type===`vec4<i32>`?`ivec4`:`int`}(${n})`:`uintBitsToFloat(${n})`}function sa(e){let t=[];t.push(`${e.struct} ${e.name}(uint index) {`),t.push(`  int base = ${e.base};`),t.push(`  ${e.struct} m;`);for(let[n,r]of lr(e.fields,e.read)){t.push(`  uvec4 t${n} = ${e.load(`base + ${n}`)};`);for(let e of r)t.push(`  m.${e.name} = ${oa(e,`t${n}`)};`)}return t.push(`  return m;`),t.push(`}`),t.join(`
`)}function ca(e){let{layout:t,loaded:r,varyings:i}=e,a={},o=[`Instance instance = getInstance(renderInstance.x);`],s=[`Instance instance;`];for(let e of i){let n=t.struct[e],r=li(e),i=n===`vec4<f32>`?`floatBitsToUint(instance.${e})`:n===`vec4<i32>`?`uvec4(instance.${e})`:`instance.${e}`,c=n===`vec4<f32>`?`uintBitsToFloat(${r})`:n===`vec4<i32>`?`ivec4(${r})`:r;a[r]=`vec4<u32>`,o.push(`${r} = ${i};`),s.push(`instance.${e} = ${c};`)}return{name:`instanceAccess:${t.key}`,interStage:a,bindings:{pipe:{uInstanceStoreTexture:`texture_2d<u32>`}},gl:{vertex:{header:sa({name:`getInstance`,struct:`Instance`,fields:t.struct,read:r,base:`int(index) * ${t.stride/4}`,load:e=>`texelFetch(uInstanceStoreTexture, ${n(e)}, 0)`}),storeAccess:o.join(`
  `)},fragment:i.length?{storeAccess:s.join(`
  `)}:void 0}}}var la={collectData(e){if(!ea(e.bits))return;let t=ir(e.bits,`gl`,e.inputs.instanceLayout,e.template);e.bits=[...e.bits,ca(t)]}},ua=[`x`,`y`,`z`,`w`],L=e=>({texel:e>>2,component:ua[e&3]}),da=L(16),eo=L(18),to=L(20),no=L(17),ro={name:`meshPipeVertexGl`,gl:{vertex:{header:`
      uniform int uInstanceBase;

      uvec4 fetchStoreTexel(int texel) {
        return texelFetch(uMeshStoreTexture, ${n(`texel`)}, 0);
      }
      `,input:`
      int instanceSlot = uInstanceBase + gl_InstanceID;
      uvec4 renderInstance = texelFetch(uRenderInstanceTexture, ${n(`instanceSlot`)}, 0);

      int storeTexel = int(renderInstance.x) * 6;

      modelMatrix = uBatchWorldMatrix * mat4(
        uintBitsToFloat(fetchStoreTexel(storeTexel)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 1)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 2)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 3)));

      uvec4 indexLanes = fetchStoreTexel(storeTexel + ${da.texel});
      float bonePitIndex = float(indexLanes.${da.component});
      vec2 morphData = vec2(
        float(fetchStoreTexel(storeTexel + ${to.texel}).${to.component}),
        float(int(indexLanes.${eo.component})));
      `}}},io={name:`materialRowGl`,gl:{vertex:{input:`vMaterialIndex = indexLanes.${no.component};`}}};function ao(e){let t=e?` * 2`:``;return{name:e?`morphTargetNormalGl`:`morphTargetGl`,bindings:{pipe:{uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`}},gl:{vertex:{header:`
        vec4 fetchMorphTexel(int texel) {
          return texelFetch(uMorphTexture, ${n(`texel`)}, 0);
        }

        float fetchMorphWeight(int index) {
          return fetchMorphTexel(index >> 2)[index & 3];
        }

        uvec4 fetchGeometryMorphFacts(int geometryIndex) {
          int texel = geometryIndex * 2 + 1;
          return texelFetch(uGeometryTexture, ${n(`texel`)}, 0);
        }
      `,deform:`
        if (morphData.x != 0.0) {
          uvec4 morphFacts = fetchGeometryMorphFacts(int(morphData.y));
          int morphTargetCount = int(morphFacts.y);
          int vidLocal = gl_VertexID - int(morphFacts.z);
          int morphDeltaTexel = int(morphFacts.x) / 4 + vidLocal * morphTargetCount${t};
          int morphWeightIndex = int(morphData.x);
          vec3 morphedPosition = position.xyz;${e?`
          vec3 morphedNormal = normal;`:``}
          for (int morphIndex = 0; morphIndex < morphTargetCount; morphIndex++) {
            float morphWeight = fetchMorphWeight(morphWeightIndex + morphIndex);
            if (morphWeight != 0.0) {
              morphedPosition += fetchMorphTexel(morphDeltaTexel + morphIndex${t}).xyz * morphWeight;${e?`
              morphedNormal += fetchMorphTexel(morphDeltaTexel + morphIndex * 2 + 1).xyz * morphWeight;`:``}
            }
          }
          position = vec4(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:``}
        }
      `}}}}var oo=ao(!1),so=ao(!0),co={name:`skinningGl`,attributes:{aJoints:`uint8x4`,aWeights:`float32x4`},bindings:{pipe:{uBonePitTexture:`texture_2d<f32>`}},gl:{vertex:{header:`
        void getBoneRows(uint jointIndex, uint bonePitIndex, out vec4 r0, out vec4 r1, out vec4 r2) {
          int baseTexel = int(bonePitIndex + jointIndex) * 3;

          r0 = texelFetch(uBonePitTexture, ${n(`baseTexel`)}, 0);
          r1 = texelFetch(uBonePitTexture, ${n(`baseTexel + 1`)}, 0);
          r2 = texelFetch(uBonePitTexture, ${n(`baseTexel + 2`)}, 0);
        }
      `,deform:`
        vec4 skinRow0, skinRow1, skinRow2;
        vec4 b0, b1, b2;

        getBoneRows(uint(aJoints.x), uint(bonePitIndex), b0, b1, b2);
        skinRow0 = b0 * aWeights.x;
        skinRow1 = b1 * aWeights.x;
        skinRow2 = b2 * aWeights.x;

        getBoneRows(uint(aJoints.y), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.y;
        skinRow1 += b1 * aWeights.y;
        skinRow2 += b2 * aWeights.y;

        getBoneRows(uint(aJoints.z), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.z;
        skinRow1 += b1 * aWeights.z;
        skinRow2 += b2 * aWeights.z;

        getBoneRows(uint(aJoints.w), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.w;
        skinRow1 += b1 * aWeights.w;
        skinRow2 += b2 * aWeights.w;

        position = vec4(dot(skinRow0, position), dot(skinRow1, position), dot(skinRow2, position), position.w);
        normal = vec3(dot(skinRow0.xyz, normal), dot(skinRow1.xyz, normal), dot(skinRow2.xyz, normal));
        tangent = vec3(dot(skinRow0.xyz, tangent), dot(skinRow1.xyz, tangent), dot(skinRow2.xyz, tangent));
      `}}},R=[],lo={name:`meshPipeGl`,bindings:{pipe:{uMeshStoreTexture:`texture_2d<u32>`,uRenderInstanceTexture:`texture_2d<u32>`,uBonePitTexture:`texture_2d<f32>`,uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`,batchTransform:{uBatchWorldMatrix:`mat4x4<f32>`}}}};function z(e){let t=e.geometry;return R.length=0,R.push(lo,ro,dt(t.attributes.aPosition.format)),e._morph&&R.push(t.hasMorphNormals?so:oo),e.skeleton&&R.push(co),R}var B=[la];function uo(e){return new _({uMeshStoreTexture:x.source,uRenderInstanceTexture:x.source,uBonePitTexture:P.EMPTY.source,uMorphTexture:P.EMPTY.source,uGeometryTexture:x.source,batchTransform:e.batchTransform,uInstanceStoreTexture:x.source})}var es={atlas:null,indexCount:void 0,firstIndex:void 0},ts=new Float32Array(24),ns=class{batchTransform=new s({uBatchWorldMatrix:{value:new o,type:`mat4x4<f32>`}},{isStatic:!0,ubo:!1});_materialSystem;constructor(e){this._materialSystem=e}build(e){let{renderables:t,list:n,globalBindGroup:r,passBit:i,batch:a,view3d:o}=e,{commandList:s,drawData:c}=n,l=t.count;if(l===0)return 0;s.clear(),this._ensureCapacity(n,l);let u=t.indices,d=t.items,f=n.glData.indexStaging,p=d[u[0]],m=p._passCache[i],h=p.geometry._geometryAtlasAllocation||es,g=m.batchKey,_=h.atlas?h.atlas.geometry:p.geometry,v=m.shader,y=ee(g,m.state),b=m.topology,x=p.material,S=m.bindsMaterial,C=0,w=0,T=0,E=x,D=!1;S&&s.captureMaterialTextures(x),f[0]=p._storeIndex;for(let e=1;e<l;e++){p=d[u[e]],m=p._passCache[i],f[e]=p._storeIndex;let t=m.batchKey,n=p.material,l=t!==g;if(!l&&(!S||n===x))continue;let O=!l&&x._textureSetId===n._textureSetId;if(O){if(D){x=n;continue}if(s.count-T+2>16){s.count=T,C=w,D=!0;let e=d[u[w]];v=e._passCache[i].mergedShader??=this._materialSystem.compilePassShader(e.material,o.passByBit[i],o,z(e),{inputs:ue(e),form:`merged`,bind:!1,plugins:B,instanceLayout:a.instanceStoreBuffer?.layout,materialRowBitGl:io}).shader,x=n;continue}}let k=s.next();k.geometry=_,k.shader=v,k.globalBindGroup=r,k.batchBindGroup=S?D?E._getMergedBindGroup():x._getBindGroup():void 0,k.state=y,k.topology=b,k.batchKey=g,k.textureSetId=S?E._textureSetId:0,k.merged=S&&D,s.captureGeometry(_);let A=(s.count-1)*5,j=c.ensureCapacity(s.count);j[A]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),j[A+1]=e-C,j[A+2]=h.firstIndex||0,j[A+3]=0,j[A+4]=C,C=e;let M=n!==x;x=n,O||(l&&(h=p.geometry._geometryAtlasAllocation||es,g=t,_=h.atlas?h.atlas.geometry:p.geometry,y=ee(t,m.state),b=m.topology,S=m.bindsMaterial),v=m.shader,w=e,T=s.count,E=n,D=!1),S&&(M||l)&&(O?s.refreshMaterialBindings(n):s.captureMaterialTextures(n))}{let e=s.next();e.geometry=_,e.shader=v,e.globalBindGroup=r,e.batchBindGroup=S?D?E._getMergedBindGroup():x._getBindGroup():void 0,e.state=y,e.topology=b,e.batchKey=g,e.textureSetId=S?E._textureSetId:0,e.merged=S&&D,s.captureGeometry(_);let t=(s.count-1)*5,n=c.ensureCapacity(s.count);n[t]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),n[t+1]=l-C,n[t+2]=h.firstIndex||0,n[t+3]=0,n[t+4]=C}return s.endBuild(),n.glData.lastVisibilityDirtyId=-1,l}draw(e,t,n,r,i,a){let o=t.glData.indexTexture;if(!o)return;let s=r!==null&&n.cull!==`off`;(s||t.glData.lastVisibilityDirtyId!==n._visibilityDirtyId)&&this._compact(t,n,s?r:null,o),this.batchTransform.uniforms.uBatchWorldMatrix=n.renderData.worldTransform,this.batchTransform.update();let c=e.gl,l=e.shader,u=e.geometry,d=e.state,f=t.commandList,p=f.count,m=t.drawData.drawCalls;for(let e=0;e<p;e++){let t=e*5;if(m[t+1]===0||m[t]===0)continue;let n=f.commands[e];n.shader.groups[0]=n.globalBindGroup,n.shader.groups[1]=i.bindGroup,n.shader.groups[2]=a,n.batchBindGroup&&(n.shader.groups[3]=n.batchBindGroup),l.bind(n.shader),u.bind(n.geometry,l._activeProgram),n.state&&d.set(n.state);let r=l._getProgramData(l._activeProgram).uniformData.uInstanceBase?.location;r!==void 0&&c.uniform1i(r,m[t+4]),u.draw(n.topology,m[t],m[t+2],m[t+1])}}_compact(e,t,n,r){let i=e.glData,a=e.commandList.count,o=e.drawData.drawCalls,s=e.view.count,c=t.storeBuffer.visible;n!==null&&t._ensureSpheres();let l=t.storeBuffer.boundingSpheres,u=i.indexStaging,d=r.data,f=n===null?null:ce(n.planesData,t.storeBuffer.data),p=f??ts,m=s,h=0;for(let e=0;e<a;e++){let t=o[e*5+4],n=e+1<a?o[(e+1)*5+4]:s,r=t;for(let e=t;e<n;e++){let t=u[e];if(c[t]!==0){if(f!==null){let e=t*4,n=l[e+3];if(n>=0){let t=l[e],r=l[e+1],i=l[e+2];if(p[0]*t+p[1]*r+p[2]*i+p[3]<-n||p[4]*t+p[5]*r+p[6]*i+p[7]<-n||p[8]*t+p[9]*r+p[10]*i+p[11]<-n||p[12]*t+p[13]*r+p[14]*i+p[15]<-n||p[16]*t+p[17]*r+p[18]*i+p[19]<-n||p[20]*t+p[21]*r+p[22]*i+p[23]<-n)continue}}d[r]!==t&&(d[r]=t,r<m&&(m=r),h=r+1),r++}}o[e*5+1]=r-t}r.upload(m,h),e.glData.lastVisibilityDirtyId=t._visibilityDirtyId}_ensureCapacity(e,t){let n=e.glData,r=n.indexTexture??=new aa(Math.max(256,t));r.ensureCapacity(t),(!n.indexStaging||n.indexStaging.length<r.data.length)&&(n.indexStaging=new Uint32Array(r.data.length))}},rs=256,is=8,as=32,os=256*as*is*rs,ss={"point-list":0,"line-list":1,"line-strip":2,"triangle-list":3,"triangle-strip":4},cs=new Map,ls=0;function us(e,t,n){var r,i;let a=((t.data*as+t._blendModeId)*is+ss[n])*rs+(r=t.polygonOffset,(i=cs.get(r))===void 0&&(i=ls++,cs.set(r,i)),i);return e*os+a}var ds=class{bindGroup;_meshPipe;_view3d;_renderer;_lastAtlasBufferVersion=-1;_lastMorphStoreBufferVersion=-1;constructor(e,t){this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this.bindGroup=uo(t.mesh3d.batcher)}computeBatchKey(e,t){let n=e._passCache[t];return us(n.shader.uid,n.state,n.topology)}compilePassShader(e,t,n){return this._renderer.material3d.compilePassShader(e.material,n,this._view3d,z(e),{inputs:ue(e),bind:!1,plugins:B,instanceLayout:t.instanceStoreBuffer?.layout,materialRowBitGl:io})}update(){let{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:n}=this._renderer.mesh3d;e.update(),t.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==n.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=n.bufferVersion,this._meshPipe.invalidateDrawCaches());let r=this.bindGroup;r.setResource(this._meshPipe.bonePit.texture.source,`uBonePitTexture`),r.setResource(n.texture.source,`uMorphTexture`),r.setResource(t.texture.source,`uGeometryTexture`)}draw(e,t){let n=this._view3d,r=this._renderer,i=this._renderer.mesh3d.batcher,{passBit:a,cameraData:o,cullFrustum:s}=e,c=e.sort===`distance`,l=this.bindGroup;for(let u of this._meshPipe.batches){if(!u.renderData._worldVisible)continue;let d=u.drawLists[a];if(!d)continue;let f=d.view,p;f.count!==0&&(c?(u.isUserBatch?rr(f,o.position,u.storeBuffer.data,u.renderData.worldTransform):ni(f,u.storeBuffer.data,o.position),p=d.isDrawStale()||d.isOrderStale()):p=d.nextBuild(n._updateTick,!e.cacheable),p&&(d.claimDrawBuilt(),i.build({renderables:f,list:d,globalBindGroup:t.globalBindGroup,passBit:a,batch:u,view3d:n})),ec(l,u,d),i.draw(r,d,u,s,o,l))}}destroy(){this.bindGroup.destroy()}};function ec(e,t,n){e.setResource(t.storeBuffer.texture.source,`uMeshStoreTexture`),n.glData.indexTexture&&e.setResource(n.glData.indexTexture.texture.source,`uRenderInstanceTexture`),e.setResource(t.instanceStoreBuffer?.texture.source??x.source,`uInstanceStoreTexture`)}var tc=class{static extension={type:[h.WebGLSystem],name:`mesh3d`};_morphStoreBuffer=null;_geometryDataStoreBuffer=null;_atlasPool=null;_batcher=null;_renderer;constructor(e){this._renderer=e}createMeshAdaptor(e){return new ds(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??=new ai}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??=new ur}get atlasPool(){return this._atlasPool??=oi.from({rebaseIndices:!0})}get batcher(){return this._batcher??=new ns(this._renderer.material3d)}destroy(){this._morphStoreBuffer?.destroy(),this._morphStoreBuffer=null,this._geometryDataStoreBuffer?.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}};function V(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function nc(e){let t=e.some(([e,t])=>e!==0||t!==0),n=([e,t])=>e===0&&t===0?`uv`:`uv + vec2(${V(e)}, ${V(t)}) * texelSize`,r=[`      float currentDepth = depth - params.x / lightSpacePos.w;`];if(t&&r.push(`      float texelSize = 1.0 / params.z;`),r.push(`      float fl = float(layer);`,``),e.length===1)r.push(`      return texture(uShadowMap, vec4(${n(e[0])}, fl, currentDepth));`);else{let t=e.map(e=>`        texture(uShadowMap, vec4(${n(e)}, fl, currentDepth))`).join(` +
`);r.push(`      float shadow =
${t};`,``,`      return shadow / ${V(e.length)};`)}return r.join(`
`)}function H(e){var t;return{name:`shadowGl:${e}`,structs:{ShadowData:ct},bindings:{global:{uShadowMap:`texture_depth_2d_array`,uShadowData:`array<vec4<f32>, 96>`}},gl:{header:`

    ShadowData getShadowData(int index) {
      int offset = index * 6;
      ShadowData sd;
      sd.lightSpaceMatrix = mat4(
        uShadowData[offset + 0],
        uShadowData[offset + 1],
        uShadowData[offset + 2],
        uShadowData[offset + 3]
      );
      sd.shadowParams = uShadowData[offset + 4];
      sd.cascadeSplits = uShadowData[offset + 5];
      return sd;
    }

    float sampleShadowLayer(int layer, mat4 lightSpaceMatrix, vec3 worldPos, vec3 normal, vec3 params, float NdotL) {
      vec3 biasedPos = worldPos + normal * (params.y * (1.0 - NdotL));
      vec4 lightSpacePos = lightSpaceMatrix * vec4(biasedPos, 1.0);
      vec3 projPos = lightSpacePos.xyz / lightSpacePos.w;

      vec2 uv = projPos.xy * 0.5 + 0.5;
      float depth = projPos.z * 0.5 + 0.5;

      vec3 uvd = vec3(uv, depth);
      if (any(notEqual(clamp(uvd, 0.0, 1.0), uvd))) {
        return 1.0;
      }

${nc(ot[e])}
    }

    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      int baseIndex = int(light.shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      ShadowData base = getShadowData(baseIndex);
      int last = int(base.shadowParams.w) - 1;

      if (last < 1) {
        return sampleShadowLayer(baseIndex, base.lightSpaceMatrix, worldPos, normal, base.shadowParams.xyz, NdotL);
      }

      float viewDepth = -(uViewMatrix * vec4(worldPos, 1.0)).z;
      vec3 splits = base.cascadeSplits.xyz;

      vec3 crossed = step(splits, vec3(viewDepth));
      int cascadeIndex = int(min(dot(crossed, vec3(1.0)), float(last)));

      int idx = baseIndex + cascadeIndex;
      ShadowData sd = getShadowData(idx);
      float shadow = sampleShadowLayer(idx, sd.lightSpaceMatrix, worldPos, normal, sd.shadowParams.xyz, NdotL);

${(t=dn[e])===0?`      return shadow;`:`      if (cascadeIndex == last) {
        return shadow;
      }

      vec3 hot = vec3(float(cascadeIndex == 0), float(cascadeIndex == 1), float(cascadeIndex == 2));
      float splitFar = dot(splits, hot);
      float splitNear = dot(splits, vec3(hot.y, hot.z, 0.0));

      float band = max((splitFar - splitNear) * ${V(t)}, 1e-4);
      float blend = clamp((viewDepth - splitFar + band) / band, 0.0, 1.0);

      if (blend <= 0.0) {
        return shadow;
      }

      ShadowData nd = getShadowData(idx + 1);
      float next = sampleShadowLayer(idx + 1, nd.lightSpaceMatrix, worldPos, normal, nd.shadowParams.xyz, NdotL);

      return mix(shadow, next, blend);`}
    }
  `}}}var rc={hard:H(`hard`),pcf:H(`pcf`),"pcf-high":H(`pcf-high`)},ic={float32:`float`,float32x2:`vec2`,float32x3:`vec3`,float32x4:`vec4`,sint32:`int`,sint32x2:`ivec2`,sint32x3:`ivec3`,sint32x4:`ivec4`,uint32:`uint`,uint32x2:`uvec2`,uint32x3:`uvec3`,uint32x4:`uvec4`,float16x2:`vec2`,float16x4:`vec4`,unorm8x2:`vec2`,unorm8x4:`vec4`,snorm8x2:`vec2`,snorm8x4:`vec4`,uint8x2:`uvec2`,uint8x4:`uvec4`,sint8x2:`ivec2`,sint8x4:`ivec4`,unorm16x2:`vec2`,unorm16x4:`vec4`,snorm16x2:`vec2`,snorm16x4:`vec4`,uint16x2:`uvec2`,uint16x4:`uvec4`,sint16x2:`ivec2`,sint16x4:`ivec4`};function ac(e){return ic[e]||(F(`[compileAttributesGlsl] Unknown vertex format: "${e}"`),`vec4`)}function oc(e,t,n){F(`[compileAttributesGlsl] Attribute "${e}" redefined with different format: "${n}" → "${t}". Keeping original.`)}function sc(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.attributes)for(let[e,n]of Object.entries(t.attributes))r.has(e)?r.get(e)!==n&&oc(e,n,r.get(e)):r.set(e,n);let i=[],a=0;for(let[e,t]of r){let r=ac(t);n?i.push(`layout(location = ${a++}) in ${r} ${e};`):i.push(`in ${r} ${e};`)}return i.join(`
`)}var cc={collectData(e){if(e.stage===`vertex`){let t=e.data.glsl??={};t.attributes??=sc(e.bits,{useLocations:e.glslOptions?.useLocations})}},injectCode(e){return e.stage===`vertex`?{header:e.data.glsl.attributes}:{}}},U={f32:`float`,i32:`int`,u32:`uint`,"vec2<f32>":`vec2`,"vec3<f32>":`vec3`,"vec4<f32>":`vec4`,"vec2<i32>":`ivec2`,"vec3<i32>":`ivec3`,"vec4<i32>":`ivec4`,"vec2<u32>":`uvec2`,"vec3<u32>":`uvec3`,"vec4<u32>":`uvec4`},W={...U,bool:`bool`,"mat2x2<f32>":`mat2`,"mat3x3<f32>":`mat3`,"mat4x4<f32>":`mat4`,"mat2x3<f32>":`mat2x3`,"mat2x4<f32>":`mat2x4`,"mat3x2<f32>":`mat3x2`,"mat3x4<f32>":`mat3x4`,"mat4x2<f32>":`mat4x2`,"mat4x3<f32>":`mat4x3`,"texture_2d<f32>":`sampler2D`,"texture_2d<u32>":`usampler2D`,"texture_2d<i32>":`isampler2D`,"texture_2d_array<f32>":`sampler2DArray`,"texture_3d<f32>":`sampler3D`,"texture_cube<f32>":`samplerCube`,texture_depth_2d:`sampler2DShadow`,texture_depth_2d_array:`sampler2DArrayShadow`,texture_depth_cube:`samplerCubeShadow`,texture_depth_cube_array:`samplerCubeArrayShadow`,sampler:``,sampler_comparison:``};function lc(e){let t=e.match(/^array<(.+),\s*(\d+)>$/);return t?{baseType:t[1],size:t[2]}:null}function uc(e){let t=lc(e);if(t){let e=W[t.baseType]??t.baseType;return e?{glslType:e,arraySize:t.size}:null}let n=W[e];return n===void 0?e:n||null}var dc=new Set([`sampler2D`,`usampler2D`,`isampler2D`,`sampler2DArray`,`sampler3D`,`samplerCube`,`sampler2DShadow`,`sampler2DArrayShadow`,`samplerCubeShadow`,`samplerCubeArrayShadow`]);function G(e){return`u${N(e)}`}function K(e,t){return`${e}_${t}`}function el(e){let t=W[e];return t===void 0?e:t||e}function tl(e,t,n){F(`[collectBindingsGlsl] Binding "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function nl(e,t){let n=i(t),r=Object.create(null);for(let{name:e}of n)r[e]={uniformGroups:Object.create(null),resources:Object.create(null),uniformBuffers:Object.create(null)};let a=Object.create(null);for(let t of e)if(t.structs)for(let[e,n]of Object.entries(t.structs))e in a||(a[e]=n);for(let t of e)if(t.bindings)for(let[e,n]of Object.entries(t.bindings)){if(!n)continue;let i=N(e),o=e in r;for(let{name:s,spec:c,uniformGroup:l}of ie(n,e)){let n=le(c);if(et(n))continue;if(D(n)){if(!o)continue;let i=oe(n);if(!i){F(`[collectBindingsGlsl] Bit "${t.name}" binding "${s}" has invalid uniform buffer type: "${n}". Expected format: uniform<StructName>`);continue}let c=r[e].uniformBuffers;s in c?c[s]!==i&&tl(s,i,c[s]):(c[s]=i,a[i]??={});continue}let u=uc(n);if(!u)continue;let d=typeof u==`object`,f=d?u.glslType:u,p=d?u.arraySize:void 0;if(dc.has(f)){if(o){let t=r[e].resources;s in t?t[s]!==f&&tl(s,f,t[s]):t[s]=f}}else{let t=o?l:e;if(o){let n=r[e].uniformGroups[t]??=Object.create(null);s in n||(n[s]={glslType:f,arraySize:p})}if(t!==e)continue;i in a||(a[i]={});let c=a[i];c[s]&&c[s]!==n?tl(s,n,c[s]):c[s]=n}}}return{groups:n,bindGroups:r,structs:a}}function rl(e,t,n){if(!function(e){let t=lc(e),n=t?t.baseType:e;return/^mat[234]x2</.test(n)?!t&&n===`mat2x2<f32>`:!t||n.startsWith(`vec4`)||n.startsWith(`mat`)}(n))throw Error(`[emitBindingsGlsl] Field "${t}" of uniform block "${e}" is "${n}", which std140 lays out differently from WGSL. A buffer-backed block takes scalars, vectors, mat2x2<f32>, matrices of vec3 or vec4 columns, and arrays of 16-byte elements.`);if(n===`mat2x2<f32>`)return[`  vec2 ${K(t,0)};`,`  vec2 ${K(t,1)};`];let r=uc(n);return[`  ${q(t,typeof r==`object`?r:{glslType:r})};`]}function q(e,t){return t.arraySize?`${t.glslType} ${e}[${t.arraySize}]`:`${t.glslType} ${e}`}function il(e,t){let{groups:n,bindGroups:r}=e;for(let e in r){let{uniformBuffers:n}=r[e];for(let e in n){let r=n[e];if(Object.keys(t[r]??{}).length===0)throw Error(`[emitBindingsGlsl] Binding "${e}" is "uniform<${r}>", but no bit declares fields for a "${r}" struct.`)}}let i=[];for(let e in t){let n=e.charAt(0).toLowerCase()+e.slice(1);if(r[n]?.uniformGroups[n])continue;let a=t[e];i.push(`struct ${e} {`);for(let[e,t]of Object.entries(a))i.push(`  ${el(t)} ${e};`);i.push(`};`)}for(let{name:e,ubo:a}of n){let n=r[e],o=n.uniformGroups[e];if(o&&a){i.push(`layout(std140) uniform ${e} {`);for(let e in o)i.push(`  ${q(e,o[e])};`);i.push(`};`)}else if(o)for(let e in o)i.push(`uniform ${q(e,o[e])};`);for(let e in n.resources)i.push(`uniform ${n.resources[e]} ${e};`);for(let e in n.uniformBuffers){let r=t[n.uniformBuffers[e]];i.push(`layout(std140) uniform ${e} {`);for(let t in r)i.push(...rl(e,t,r[t]));i.push(`} ${G(e)};`)}for(let t in n.uniformGroups){if(t===e)continue;let r=n.uniformGroups[t];for(let e in r)i.push(`uniform ${q(e,r[e])};`)}}return i.join(`
`)}var al={collectData(e){let t=e.data.glsl??={};t.bindingGroups===void 0&&(t.bindingGroups=nl(e.bits,e.template),e.data.structs=t.bindingGroups.structs)},injectCode(e){let t=e.data.glsl;return t.bindings??=il(t.bindingGroups,e.data.structs),{header:t.bindings}}},ol=`{{writeOutputs}}`;function sl(e){return`frag${e[0].toUpperCase()}${e.slice(1)}`}function cl(e,t){let n=[`struct Outputs {`];for(let t in e)n.push(`  ${U[e[t]]} ${t};`);n.push(`};`,``);for(let r=0;r<t.length;r++)e[t[r]]&&n.push(`layout(location = ${r}) out ${U[e[t[r]]]} ${sl(t[r])};`);return n.join(`
`)}var ll={collectData(e){e.templateString.includes(ol)&&(e.data.outputs=T(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let n=e.outputLocations,r=[],i=[];for(let e in t)r.push(`${U[t[e]]}(0)`);for(let e=0;e<n.length;e++)t[n[e]]&&i.push(`${sl(n[e])} = outputs.${n[e]};`);return{header:cl(t,n),declareOutputs:`Outputs outputs = Outputs(${r.join(`, `)});`,writeOutputs:i.join(`
`)}}},ul={collectData(e){e.data.groupMap||(e.data.groupMap=na(e.bits,e.template))}},dl={collectData(e){e.data.headers||(e.data.headers=e.bits.map(e=>e.gl?.header).filter(e=>!!(e&&/\S/.test(e))))},injectCode(e){return{header:e.data.headers.join(`
`)}}},eu=new Set([`position`,`frontFacing`,`sampleIndex`,`sampleMask`]);function tu(e){return e===`i32`||e===`u32`||e.includes(`<i32>`)||e.includes(`<u32>`)}function nu(e){return U[e]||(F(`[compileInterStageGlsl] Unknown inter-stage type: "${e}"`),`vec4`)}function ru(e,t,n){F(`[compileInterStageGlsl] Inter-stage variable "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function iu(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.interStage)for(let[e,n]of Object.entries(t.interStage))eu.has(e)||(r.has(e)?r.get(e)!==n&&ru(e,n,r.get(e)):r.set(e,n));let i=[],a=0;for(let[e,t]of r){let r=nu(t),o=tu(t)?`flat `:``;n?i.push(`layout(location = ${a++}) ${o}out ${r} ${e};`):i.push(`${o}out ${r} ${e};`)}let o=[];a=0;for(let[e,t]of r){let r=nu(t),i=tu(t)?`flat `:``;n?o.push(`layout(location = ${a++}) ${i}in ${r} ${e};`):o.push(`${i}in ${r} ${e};`)}return{vertex:i.join(`
`),fragment:o.join(`
`)}}var au={collectData(e){let t=e.data.glsl??={};t.interStage??=iu(e.bits,{useLocations:e.glslOptions?.useLocations})},injectCode(e){let t=e.data.glsl.interStage;return{header:e.stage===`vertex`?t.vertex:t.fragment}}},ou={collectData(e){e.data.overrides=or(e.bits)},injectCode(e){let t=e.glslOptions?.overrides??{};return{header:ri(e.data.overrides,t)}}},J=`#version 300 es`,su=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler3D;
precision highp samplerCube;
precision highp sampler2DArray;
precision highp sampler2DShadow;
precision highp samplerCubeShadow;
precision highp sampler2DArrayShadow;`,cu={preCompile(e){let{templateString:t}=e;t.includes(J)?e.templateString=t.replace(J,`${J}
${su}`):F(`[compileShader] ${e.stage===`vertex`?`Vertex`:`Fragment`} template has no '${J}' line - highp precision will not be declared.`)}},lu=/\{\{(.*?)\}\}/g;function uu(e){let t=new Set;for(let n of Object.values(e))for(let e of n)if(e)for(let n of e.matchAll(lu))t.add(n[1]);return t}function du(e,t,n){let r=di(e),i=uu(t);for(let[e,a]of Object.entries(t))a.some(e=>e&&/\S/.test(e))&&!r.has(e)&&!i.has(e)&&F(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} generated code for slot {{${e}}} but template doesn't have it.`)}var ed={injectCode(e){if(!e.stage)return{};let t=sn(e.bits,`gl`,e.stage),n={};for(let[e,r]of Object.entries(t))n[e]=r.join(`
`);let r={};for(let[e,t]of Object.entries(n))r[e]=[t];return du(e.templateString,r,e.stage),n}};function td(e,t,n){t&&/\S/.test(t)&&!e.includes(`{{header}}`)&&F(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} template missing {{header}} slot - bindings, attributes, and inter-stage variables will not be injected.`)}function Y(e){let{bits:t,template:n,extraPlugins:r=[],inputs:i={},outputLocations:a=rt,...o}=e,s=v(t),c=[cu,ul,ou,al,au,ll,cc,dl,ed],l=[...r,...c],u={bits:s,template:n,templateString:n.gl.vertex,data:{},stage:`vertex`,glslOptions:o,inputs:i,outputLocations:a},d=ci(u,l);td(n.gl.vertex,u.data.headers.join(``),`vertex`);let f={bits:s,template:n,templateString:n.gl.fragment,data:u.data,stage:`fragment`,glslOptions:o,inputs:i,outputLocations:a},p=ci(f,l);return td(n.gl.fragment,f.data.headers.join(``),`fragment`),{vertex:d,fragment:p,structs:f.data.structs??{},groupMap:f.data.groupMap,bits:f.bits}}var nd={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:function(e){return sa({name:`getMaterial`,struct:`Material`,fields:e,base:`int(index)`,load:e=>`texelFetch(uMaterialStorage, ${n(e)}, 0)`})}(t),storeAccess:`Material material = getMaterial(vMaterialIndex);`}:{}}},rd=G(`material`);function id(e){let t=[`Material getMaterial() {`,`  Material m;`];for(let n in e){let r=e[n]===`mat2x2<f32>`?`mat2(${rd}.${K(n,0)}, ${rd}.${K(n,1)})`:`${rd}.${n}`;t.push(`  m.${n} = ${r};`)}return t.push(`  return m;`,`}`),t.join(`
`)}var ad={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:id(t),storeAccess:`Material material = getMaterial();`}:{}}},X={name:`globalGl`,structs:{Light:dr,ShadowData:ct},bindings:{global:{uGlobalLightParams:`vec4<f32>`,uTime:`f32`,uFogColor:`vec3<f32>`,uDisplayExposure:`f32`,uFogParams:`vec3<f32>`,uExposure:`f32`,uHemisphereSky:`vec3<f32>`,uHemisphereGround:`vec3<f32>`,uHemisphereUp:`vec3<f32>`,uEnvironmentMaxMipLevel:`f32`,uLightData:`array<vec4<f32>, 128>`,uShadowData:`array<vec4<f32>, 96>`,uEnvironmentTexture:`texture_cube<f32>`,uBrdfLutTexture:`texture_2d<f32>`,uMaterialStorage:`texture_2d<u32>`,uShadowMap:`texture_depth_2d_array`,uOpaqueDepthTexture:`texture_2d<f32>`,uOpaqueColorTexture:`texture_2d<f32>`}},gl:{header:`
const float LIGHT_DIRECTIONAL = 0.0;
const float LIGHT_POINT = 1.0;
const float LIGHT_SPOT = 2.0;
`}};function Z(e,t){let n=e._gpuData[t.uid];if(!n){let r=er(e._lightDataList.data,e._shadowDataList.data,{uEnvironmentMaxMipLevel:{value:0,type:`f32`}}),i=new _({global:r,uEnvironmentTexture:c.source,uBrdfLutTexture:P.EMPTY.source,uMaterialStorage:x.source,uShadowMap:f.source,uOpaqueDepthTexture:P.EMPTY.source,uOpaqueColorTexture:P.EMPTY.source});n=new si(r,i,{opaqueColor:{group:i,slot:`uOpaqueColorTexture`},opaqueDepth:{group:i,slot:`uOpaqueDepthTexture`},shadowMap:{group:i,slot:`uShadowMap`}}),e._gpuData[t.uid]=n}return n}function od(e,t,n,r){let[i,a]=n?[`, int layer`,`vec3(uv, float(layer))`]:[``,`uv`],o=[`vec4 ${e}Direct(vec2 uv${i}) {`,`  return textureLod(uMaterialTexture${t}, ${a}, 0.0);`,`}`,`vec4 ${e}Grad(vec2 uv${i}, vec2 ddx, vec2 ddy) {`,`  return textureGrad(uMaterialTexture${t}, ${a}, ddx, ddy);`,`}`];return r&&o.push(`vec4 ${e}(vec2 uv${i}) {`,`  return texture(uMaterialTexture${t}, ${a});`,`}`),o}function sd(e){return{collectData(t){t.bits.some(e=>e.name.startsWith(`materialBindings:`))||t.bits.unshift(S(t.bits,e))},injectCode(e){let t=O(e.bits),n=e.inputs.textureUvSets,r=new Set(e.bits.flatMap(e=>Object.keys(e.interStage??{}))),i=[],a=[],o=e.stage===`fragment`;for(let e=0;e<t.length;e++){let{name:s,type:c}=t[e];i.push(...od(`sample${N(s)}`,e,c===`texture_2d_array<f32>`,o));let l=n?.[e]===1?`vUV1`:`vUV`;o&&r.has(l)&&a.push(`vec2 ${s}UV = ${l};`)}return{textureGetters:i.join(`
`),material:a.join(`
  `)}}}}var cd=new tt({}),ld={direct:[cr,ad,sd(`direct`)],merged:[cr,nd,sd(`merged`)]},ud={name:`layout`,outputs:{color:`vec4<f32>`},interStage:{vNormal:`vec3<f32>`,vUV:`vec2<f32>`,vPosition:`vec3<f32>`,vMaterialIndex:`u32`}},dd={bindGroups:[{name:`global`,ubo:!0},`camera`,`pipe`,`batch`],gl:{vertex:`#version 300 es

{{header}}
{{textureGetters}}

void main() {
  vMaterialIndex = 0u;
  vec4 position = vec4(0.0, 0.0, 0.0, 1.0);
  vec3 normal = vec3(0.0, 0.0, 1.0);
  vec3 tangent = vec3(0.0);
  vec2 uv = vec2(0.0);
  mat4 modelMatrix = mat4(1.0);

  {{fetch}}

  {{input}}

  {{storeAccess}}

  {{deform}}

  {{beforeTransform}}

  vec4 worldPosition = modelMatrix * position;
  mat3 modelMatrix3 = mat3(modelMatrix);
  vec3 normalScale = 1.0 / vec3(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  vec3 worldNormal = modelMatrix3 * (normal * normalScale);
  gl_Position = uViewProjectionMatrix * worldPosition;

  {{afterTransform}}

  {{end}}

  vPosition = worldPosition.xyz;
  vNormal = worldNormal;
  vUV = uv;
}`,fragment:`#version 300 es

{{header}}

{{textureGetters}}

void main() {
  {{declareOutputs}}
  vec3 normal = normalize(vNormal);
  vec3 albedo = vec3(1.0);
  vec3 finalColor;
  float alpha = 1.0;

  {{storeAccess}}

  {{material}}

  finalColor = albedo;

  {{lighting}}

  finalColor *= inputExposure(uExposure, uDisplayExposure);

  {{end}}

  outputs.color = vec4(finalColor * alpha, alpha);

  {{writeOutputs}}
}`}},ef=class{static extension={type:[h.WebGLSystem],name:`material3d`};_destroyed=!1;_renderer;_shaderCache=new Map;_materialStoreBuffer=null;constructor(e){this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??=new an({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type})}compileViewShader(e,t){let n=Y({bits:[X,I,...e],template:t,useLocations:!1});return nt(n.bits,t),M.from({gl:n,groups:{},groupMap:n.groupMap})}compilePassShader(e,t,n,r,i={}){let{inputs:a,form:o=`direct`,bind:s=!0,plugins:c,instanceLayout:l,materialRowBitGl:u}=i,d=this._buildPassDescriptor(e,t,n,u,a);if(c||(nr(r),nr(d.bitsGl)),s){let t=this.materialStoreBuffer;t.register(e),t.update()}let f=this.compileShader(r,d,e,c,l,o);return s&&f.bindsMaterial&&(f.shader.groups[3]=o===`merged`?e._getMergedBindGroup():e._getBindGroup()),f}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,n){let r=Y({bits:e,template:t,useLocations:!1});return M.from({gl:r,groups:n,groupMap:r.groupMap})}compileShader(e,t,n,r=[],i,a=`direct`){let o=[...e],s=``;for(let t=0;t<e.length;t++)y(e[t]),s+=`${e[t].name}|`;(t.includeGlobal??!0)&&(o.push(X),s+=`${X.name}|`),(t.includeCamera??!0)&&(o.push(I),s+=`${I.name}|`);let c=t.bitsGl,l=n._materialLayoutBit,u=b(c),d=u>=0,f=!1;for(let e=0;e<c.length;e++)e===u&&o.push(l),o.push(c[e]),f||=c[e].interStage?.vUV1!==void 0;s+=t.keyGl,i&&ea(o)&&(s+=`|inst:${i.key}`);let p=d&&f?n._textureUvSets:void 0;p&&(s+=`|uvSets:${p.join(``)}`),d&&(s+=`|${l.name}|${a}`);let m=this._shaderCache.get(s);if(!m){let e=Y({bits:o,template:t.template,extraPlugins:[...d?ld[a]:[],...r],inputs:{instanceLayout:i,textureUvSets:p},useLocations:!1,overrides:t.overrides,outputLocations:t.outputLocations});if(nt(e.bits,t.template),d){let t=de(e.bits);se(t,n),re(t,n)}m={shader:M.from({gl:{...e,name:s},groups:{},overrides:t.overrides,groupMap:e.groupMap}),bindsMaterial:d},this._shaderCache.set(s,m)}return m}_buildPassDescriptor(t,n,r,i,a){let o=t._passes[n.bit]?.shaderDescriptor||n.descriptor?.shaderDescriptor;if(o?.template)return o;if(o&&!n.level)throw Error(`[MaterialSystemGl] The '${n.name}' pass draws ${t.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);let s=t.fog?r._fogBit:null,c=r._toneMappingBit,l=!!a?.color&&t.vertexColors,u=ln(t,c,!!s||l),f=t.getPrimaryDescriptor(r),p=i?[X,ud,i,u]:[X,ud,u],h=p.length;a?.normal&&p.push(ta);let g=t._textureUvSets;a?.uv&&p.push(cn(a.uv)),a?.uv1&&g.includes(1)&&p.push(ui(a.uv1)),t.doubleSided&&p.push(un),t.flatShading&&p.push(it);let _=t.textures.normal,v=!!a?.tangent,y=!!a?.uv||!!a?.uv1&&g[t._slotByName.normal]===1;_&&_!==d&&y&&p.push(v?st:on),l&&p.push(at);let b=t.lit;a?.billboardBit&&p.push(a.billboardBit);let x=a?.shapeBits;if(x)for(let e=0;e<x.length;e++)p.push(x[e]);for(let t=0;t<f.bitsGl.length;t++){let n=f.bitsGl[t];p.push(v?e(n):n)}t.alphaMode===`opaque`&&p.push(lt),s&&p.push(s),u!==ut&&c&&p.push(t._skipsToneCurve?ne:c),b&&p.push(a?.receiveShadow!==!1&&r._hasShadows?rc[r.shadowFilter]:nn,m(c!==null));let S=n.level,w=S!==void 0&&S!==`color`,T=w?void 0:f.template,E=C(p,n,!!T),D=f.overrides;if(w){let e=h;for(let t=h;t<p.length;t++)ei(p[t],S)&&(p[e++]=p[t]);p.length=e}if(o)for(let e=0;e<o.bitsGl.length;e++)p.push(o.bitsGl[e]);let O=t._passes[n.bit]?.extraBits;if(O)for(let e=0;e<O.length;e++)p.push(O[e]);return cd.update({bitsGl:p,template:T??dd,overrides:{...w&&D?sr(D,p):D,...o?.overrides},outputLocations:E,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null,this._materialStoreBuffer?.destroy(),this._materialStoreBuffer=null}}},tf=class extends tn{constructor(e){let t=p();t.depthTest=!0,t.culling=!0,t.clockwiseFrontFace=!0,t.blend=!1,super({renderer:e.renderer,name:`shadow`,description:`Renders shadow-casting scene geometry into each light shadow map.`,bit:k.SHADOW,shadowMapHandle:e.shadowMapHandle,level:`cutout`,descriptor:{state:t,shaderDescriptor:{bitsGl:[rn]}}})}_applyZRangeFix=!1;render(e){let{view3d:t,lights:n}=e;this._bindShadowSource(t,this.renderTarget.depthStencilTexture);let r=this.pipe.renderer,i=t._pipesByMode[this._drawOptions.mode],a=this._drawOptions;r.colorMask.setMask(0);for(let t of n){if(!A(t))continue;let n=ae(t);for(let o=0;o<n;o++){let n=this._cascadeSlot(t,o);if(n.needsRender){r.renderTarget.bind({target:this.renderTarget,clear:!0,layer:t._shadowDataIndex+o}),a.passUid=n.uid,a.cameraData=n.cameraData,a.cullFrustum=n.cameraData.frustum;for(let t=0;t<i.length;t++)i[t].draw(a,e)}}this._completeShadowUpdate(t)}r.colorMask.setMask(15),e.activeTarget=null}},nf=0xcccccc,rf=new E,Q=new r,$={x:0,y:0},af=class{static extension={type:[h.WebGLPipes],name:`view3d`};renderer;_viewport=new r;_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new ar(e)}createShadowPass(e){return new tf({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.gl.viewport(e.x,e.y,e.width,e.height)}_depthClearState=null;clearDepth(e){if(!this._depthClearState){let e=new t;e.depthMask=!0,e.depthTest=!1,e.culling=!1,e.blend=!1,this._depthClearState=e}let n=this.renderer.gl,r=e.activeViewport;this.renderer.state.set(this._depthClearState),n.enable(n.SCISSOR_TEST),n.scissor(r.x,r.y,r.width,r.height),this.renderer.renderTarget.clear(this.renderer.renderTarget.renderTarget,a.DEPTH),n.disable(n.SCISSOR_TEST)}copyColor(e,t,n){let{target:r,viewport:i}=e;if(!r.colorTexture)return;let a=t.frame,o=t.source.resolution;$.x=Math.round(a.x*o),$.y=Math.round(a.y*o),this.renderer.renderTarget.copyToTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null}outputColor(e,t,n,r){let{target:i}=e;if(!i.colorTexture)return;let a=this.renderer.renderTarget;(this._colorOutputDraw??=new ii(this.renderer)).draw(this,e,t,r),a.finishRenderPass(),n.activeTarget=null}generateMips(e,t){let n=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.bind({target:t.defaultTarget,clear:a.NONE}),t.activeTarget=null,n.updateMipmaps()}resolveColor(){this.renderer.renderTarget.finishRenderPass()}copyDepth(e,t,n){let{target:r,viewport:i}=e;r.depthStencilTexture&&($.x=0,$.y=0,this.renderer.renderTarget.copyDepthTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=Z(e,this.renderer),n=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,n.colorTexture.source.resolution),this._managedViews.track(e);let r=e.environment;r&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,`uBrdfLutTexture`);let i=this.renderer.environment3d.getPrefilteredEnvironment(r);t.globalBindGroup.setResource(i,`uEnvironmentTexture`),t.globalUniformGroup.uniforms.uEnvironmentMaxMipLevel=i.mipLevelCount-1;let a={view3d:e,lights:e.lights,defaultTarget:n,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!ti(e,a))return;let o=e._pipes;for(let e=0;e<o.length;e++)o[e].update?.(a);let s=this.renderer.material3d._materialStoreBuffer;s&&(s.update(),t.lastMaterialStoreBufferVersion!==s.bufferVersion&&(t.lastMaterialStoreBufferVersion=s.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(s.texture.source,`uMaterialStorage`)),this.prepareView(a),e._graph.run(a)}destroy(){this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._depthClearState=null)}prepareView(e){let{view3d:t,lights:n}=e;en(t,n,Z(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,n=Z(e,this.renderer),r=n.globalUniformGroup.uniforms;if(r.uTime=performance.now()/1e3,r.uExposure=e.exposure,r.uDisplayExposure=e.exposure**(1/2.2),t){rf.setValue(t.color??nf),g(r.uFogColor,0,rf,e.exposure);let n=r.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}n.globalUniformGroup.update()}};te.add(tr,tc,ef,af);export{os as GL_STATE_KEY_RANGE,ef as MaterialSystemGl,ns as Mesh3DBatcherGl,ds as MeshAdaptorGl,tc as MeshSystemGl,tf as ShadowRenderPassGl,af as View3DPipeGl,W as WGSL_TO_GLSL_BINDING_TYPE,U as WGSL_TO_GLSL_TYPE,Y as compileGlslSource,uo as createMeshPipeBindGroupGl,sd as createTexturesPluginGl,sa as generateGlslStructAccessor,Z as getGlobalGlData,X as globalBitGl,cc as glslAttributesPlugin,al as glslBindingsPlugin,ll as glslFragmentOutputsPlugin,ul as glslGroupMapPlugin,dl as glslHeadersPlugin,au as glslInterStagePlugin,ou as glslOverridesPlugin,cu as glslPrecisionPlugin,ed as glslStageSlotsPlugin,la as instanceAccessPluginGl,K as mat2ColumnMember,io as materialRowBitGl,nd as materialTextureAccessPluginGl,ad as materialUniformAccessPluginGl,B as meshPipePluginsGl,ro as meshPipeVertexBitGl,z as meshShaderBitsGl,oo as morphTargetBitGl,so as morphTargetNormalBitGl,us as packGlBatchKey,rc as shadowBitsGl,co as skinningBitGl,G as uniformBlockInstanceName};