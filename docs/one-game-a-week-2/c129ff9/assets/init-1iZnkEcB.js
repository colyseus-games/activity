import{A as e,B as t,Ct as n,Dr as r,Er as i,Et as a,G as o,H as s,I as c,J as l,K as u,Mn as d,N as f,Nn as p,O as m,On as h,P as g,Q as _,St as v,Tn as y,X as b,Y as x,Z as S,_t as C,at as w,bt as T,cr as E,dr as D,dt as O,et as k,gt as A,h as j,i as ee,kn as M,l as te,lr as ne,lt as N,nt as re,ot as ie,p as ae,pr as oe,pt as se,rt as ce,s as le,st as ue,t as de,tt as et,ut as tt,vt as nt,xr as rt,xt as it,yt as at}from"./index-DSIUuttn.js";import{B as ot,C as st,D as ct,E as lt,F as ut,G as dt,H as en,I as tn,J as nn,K as rn,L as an,O as on,Q as sn,R as cn,S as ln,T as un,U as dn,V as er,W as P,X as tr,Y as nr,Z as rr,_ as ir,a as ar,b as or,c as sr,d as cr,f as lr,g as ur,h as dr,i as ei,j as ti,l as ni,n as ri,o as ii,p as ai,q as oi,r as si,s as ci,t as li,u as ui,v as di,w as ea,x as ta,y as na,z as ra}from"./View3DGlobalData-Bl2IOE1W.js";function ia(e,t){let r=Object.create(null),i=n(t);for(let{name:e}of i)r[e]={resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)};for(let t of e)if(t.bindings)for(let[e,n]of Object.entries(t.bindings)){let t=r[e];if(t)for(let{name:r,spec:i,uniformGroup:a}of ie(n,e)){let e=ue(i);w.has(e)?t.resources[r]=!0:tt(e)?t.storages[r]=!0:O(e)?t.uniformBuffers[r]=!0:t.uniformGroups[a]=!0}}let a={};return i.forEach(({name:e},t)=>{let n=r[e],i={},o=0;n.uniformGroups[e]&&(i[o++]=e);for(let e in n.resources)i[o++]=e;for(let e in n.storages)i[o++]=e;for(let e in n.uniformBuffers)i[o++]=e;for(let t in n.uniformGroups)t!==e&&(i[o++]=t);a[t]=i}),a}var aa=1,oa=0xffffffff,sa=class{data;_source;_texture;_capacity=0;constructor(e=256){this.ensureCapacity(e)}get texture(){return this._texture}get capacity(){return this._capacity}ensureCapacity(e){if(e<=this._capacity)return;let t=Math.max(256,this._capacity);for(;t<e;)t*=2;this._capacity=t;let n=Math.min(t,c),r=Math.ceil(t/n);this.data=new Uint32Array(n*r*aa).fill(oa),this._source?(this._source.resource=this.data,(this._source.width!==n||this._source.height!==r)&&this._source.resize(n,r)):(this._source=new oe({resource:this.data,width:n,height:r,format:`r32uint`,scaleMode:`nearest`,alphaMode:`no-premultiply-alpha`,label:`InstanceIndex`}),this._texture=new D({source:this._source}))}upload(e,t){e<t&&s(this._source,e,t)}unload(){this._source?.unload()}destroy(){this._texture&&(this._texture.destroy(!0),this._texture=null,this._source=null,this.data=null)}};function ca(e,t){if(e.type===`mat2x2<f32>`)return`mat2(uintBitsToFloat(${t}.xy), uintBitsToFloat(${t}.zw))`;let n=`${t}${e.swizzle}`;return e.scalar===`u32`?n:e.scalar===`i32`?`${e.type===`vec4<i32>`?`ivec4`:`int`}(${n})`:`uintBitsToFloat(${n})`}function F(e){let t=[];t.push(`${e.struct} ${e.name}(uint index) {`),t.push(`  int base = ${e.base};`),t.push(`  ${e.struct} m;`);for(let[n,r]of dr(e.fields,e.read)){t.push(`  uvec4 t${n} = ${e.load(`base + ${n}`)};`);for(let e of r)t.push(`  m.${e.name} = ${ca(e,`t${n}`)};`)}return t.push(`  return m;`),t.push(`}`),t.join(`
`)}function la(e){let{layout:n,loaded:r,varyings:i}=e,a={},o=[`Instance instance = getInstance(renderInstance.x);`],s=[`Instance instance;`];for(let e of i){let t=n.struct[e],r=di(e),i=t===`vec4<f32>`?`floatBitsToUint(instance.${e})`:t===`vec4<i32>`?`uvec4(instance.${e})`:`instance.${e}`,c=t===`vec4<f32>`?`uintBitsToFloat(${r})`:t===`vec4<i32>`?`ivec4(${r})`:r;a[r]=`vec4<u32>`,o.push(`${r} = ${i};`),s.push(`instance.${e} = ${c};`)}return{name:`instanceAccess:${n.key}`,interStage:a,bindings:{pipe:{uInstanceStoreTexture:`texture_2d<u32>`}},gl:{vertex:{header:F({name:`getInstance`,struct:`Instance`,fields:n.struct,read:r,base:`int(index) * ${n.stride/4}`,load:e=>`texelFetch(uInstanceStoreTexture, ${t(e)}, 0)`}),storeAccess:o.join(`
  `)},fragment:i.length?{storeAccess:s.join(`
  `)}:void 0}}}var ua={collectData(e){if(!na(e.bits))return;let t=or(e.bits,`gl`,e.inputs.instanceLayout,e.template);e.bits=[...e.bits,la(t)]}},da=[`x`,`y`,`z`,`w`],I=e=>({texel:e>>2,component:da[e&3]}),eo=I(16),to=I(18),no=I(20),ro=I(17),io={name:`meshPipeVertexGl`,gl:{vertex:{header:`
      uniform int uInstanceBase;

      uvec4 fetchStoreTexel(int texel) {
        return texelFetch(uMeshStoreTexture, ${t(`texel`)}, 0);
      }
      `,input:`
      int instanceSlot = uInstanceBase + gl_InstanceID;
      uvec4 renderInstance = texelFetch(uRenderInstanceTexture, ${t(`instanceSlot`)}, 0);

      int storeTexel = int(renderInstance.x) * 6;

      modelMatrix = uBatchWorldMatrix * mat4(
        uintBitsToFloat(fetchStoreTexel(storeTexel)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 1)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 2)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 3)));

      uvec4 indexLanes = fetchStoreTexel(storeTexel + ${eo.texel});
      float bonePitIndex = float(indexLanes.${eo.component});
      vec2 morphData = vec2(
        float(fetchStoreTexel(storeTexel + ${no.texel}).${no.component}),
        float(int(indexLanes.${to.component})));
      `}}},L={name:`materialRowGl`,gl:{vertex:{input:`vMaterialIndex = indexLanes.${ro.component};`}}};function ao(e){let n=e?` * 2`:``;return{name:e?`morphTargetNormalGl`:`morphTargetGl`,bindings:{pipe:{uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`}},gl:{vertex:{header:`
        vec4 fetchMorphTexel(int texel) {
          return texelFetch(uMorphTexture, ${t(`texel`)}, 0);
        }

        float fetchMorphWeight(int index) {
          return fetchMorphTexel(index >> 2)[index & 3];
        }

        uvec4 fetchGeometryMorphFacts(int geometryIndex) {
          int texel = geometryIndex * 2 + 1;
          return texelFetch(uGeometryTexture, ${t(`texel`)}, 0);
        }
      `,deform:`
        if (morphData.x != 0.0) {
          uvec4 morphFacts = fetchGeometryMorphFacts(int(morphData.y));
          int morphTargetCount = int(morphFacts.y);
          int vidLocal = gl_VertexID - int(morphFacts.z);
          int morphDeltaTexel = int(morphFacts.x) / 4 + vidLocal * morphTargetCount${n};
          int morphWeightIndex = int(morphData.x);
          vec3 morphedPosition = position.xyz;${e?`
          vec3 morphedNormal = normal;`:``}
          for (int morphIndex = 0; morphIndex < morphTargetCount; morphIndex++) {
            float morphWeight = fetchMorphWeight(morphWeightIndex + morphIndex);
            if (morphWeight != 0.0) {
              morphedPosition += fetchMorphTexel(morphDeltaTexel + morphIndex${n}).xyz * morphWeight;${e?`
              morphedNormal += fetchMorphTexel(morphDeltaTexel + morphIndex * 2 + 1).xyz * morphWeight;`:``}
            }
          }
          position = vec4(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:``}
        }
      `}}}}var oo=ao(!1),so=ao(!0),co={name:`skinningGl`,attributes:{aJoints:`uint8x4`,aWeights:`float32x4`},bindings:{pipe:{uBonePitTexture:`texture_2d<f32>`}},gl:{vertex:{header:`
        void getBoneRows(uint jointIndex, uint bonePitIndex, out vec4 r0, out vec4 r1, out vec4 r2) {
          int baseTexel = int(bonePitIndex + jointIndex) * 3;

          r0 = texelFetch(uBonePitTexture, ${t(`baseTexel`)}, 0);
          r1 = texelFetch(uBonePitTexture, ${t(`baseTexel + 1`)}, 0);
          r2 = texelFetch(uBonePitTexture, ${t(`baseTexel + 2`)}, 0);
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
      `}}},R=[],lo={name:`meshPipeGl`,bindings:{pipe:{uMeshStoreTexture:`texture_2d<u32>`,uRenderInstanceTexture:`texture_2d<u32>`,uBonePitTexture:`texture_2d<f32>`,uMorphTexture:`texture_2d<f32>`,uGeometryTexture:`texture_2d<u32>`,batchTransform:{uBatchWorldMatrix:`mat4x4<f32>`}}}};function z(e){let t=e.geometry;return R.length=0,R.push(lo,io,tn(t.attributes.aPosition.format)),e._morph&&R.push(t.hasMorphNormals?so:oo),e.skeleton&&R.push(co),R}var B=[ua];function uo(e){return new d({uMeshStoreTexture:x.source,uRenderInstanceTexture:x.source,uBonePitTexture:D.EMPTY.source,uMorphTexture:D.EMPTY.source,uGeometryTexture:x.source,batchTransform:e.batchTransform,uInstanceStoreTexture:x.source})}var es={atlas:null,indexCount:void 0,firstIndex:void 0},ts=new Float32Array(24),ns=class{batchTransform=new p({uBatchWorldMatrix:{value:new a,type:`mat4x4<f32>`}},{isStatic:!0,ubo:!1});_materialSystem;constructor(e){this._materialSystem=e}build(e){let{renderables:t,list:n,globalBindGroup:r,passBit:i,batch:a,view3d:o}=e,{commandList:s,drawData:c}=n,l=t.count;if(l===0)return 0;s.clear(),this._ensureCapacity(n,l);let u=t.indices,d=t.items,f=n.glData.indexStaging,p=d[u[0]],m=p._passCache[i],h=p.geometry._geometryAtlasAllocation||es,g=m.batchKey,_=h.atlas?h.atlas.geometry:p.geometry,v=m.shader,y=ee(g,m.state),b=m.topology,x=p.material,S=m.bindsMaterial,C=0,w=0,T=0,E=x,D=!1;S&&s.captureMaterialTextures(x),f[0]=p._storeIndex;for(let e=1;e<l;e++){p=d[u[e]],m=p._passCache[i],f[e]=p._storeIndex;let t=m.batchKey,n=p.material,l=t!==g;if(!l&&(!S||n===x))continue;let O=!l&&x._textureSetId===n._textureSetId;if(O){if(D){x=n;continue}if(s.count-T+2>16){s.count=T,C=w,D=!0;let e=d[u[w]];v=e._passCache[i].mergedShader??=this._materialSystem.compilePassShader(e.material,o.passByBit[i],o,z(e),{inputs:de(e),form:`merged`,bind:!1,plugins:B,instanceLayout:a.instanceStoreBuffer?.layout,materialRowBitGl:L}).shader,x=n;continue}}let k=s.next();k.geometry=_,k.shader=v,k.globalBindGroup=r,k.batchBindGroup=S?D?E._getMergedBindGroup():x._getBindGroup():void 0,k.state=y,k.topology=b,k.batchKey=g,k.textureSetId=S?E._textureSetId:0,k.merged=S&&D,s.captureGeometry(_);let A=(s.count-1)*5,j=c.ensureCapacity(s.count);j[A]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),j[A+1]=e-C,j[A+2]=h.firstIndex||0,j[A+3]=0,j[A+4]=C,C=e;let M=n!==x;x=n,O||(l&&(h=p.geometry._geometryAtlasAllocation||es,g=t,_=h.atlas?h.atlas.geometry:p.geometry,y=ee(t,m.state),b=m.topology,S=m.bindsMaterial),v=m.shader,w=e,T=s.count,E=n,D=!1),S&&(M||l)&&(O?s.refreshMaterialBindings(n):s.captureMaterialTextures(n))}{let e=s.next();e.geometry=_,e.shader=v,e.globalBindGroup=r,e.batchBindGroup=S?D?E._getMergedBindGroup():x._getBindGroup():void 0,e.state=y,e.topology=b,e.batchKey=g,e.textureSetId=S?E._textureSetId:0,e.merged=S&&D,s.captureGeometry(_);let t=(s.count-1)*5,n=c.ensureCapacity(s.count);n[t]=h.indexCount??(_.indexCount||_.indexBuffer.data.length),n[t+1]=l-C,n[t+2]=h.firstIndex||0,n[t+3]=0,n[t+4]=C}return s.endBuild(),n.glData.lastVisibilityDirtyId=-1,l}draw(e,t,n,r,i,a){let o=t.glData.indexTexture;if(!o)return;let s=r!==null&&n.cull!==`off`;(s||t.glData.lastVisibilityDirtyId!==n._visibilityDirtyId)&&this._compact(t,n,s?r:null,o),this.batchTransform.uniforms.uBatchWorldMatrix=n.renderData.worldTransform,this.batchTransform.update();let c=e.gl,l=e.shader,u=e.geometry,d=e.state,f=t.commandList,p=f.count,m=t.drawData.drawCalls;for(let e=0;e<p;e++){let t=e*5;if(m[t+1]===0||m[t]===0)continue;let n=f.commands[e];n.shader.groups[0]=n.globalBindGroup,n.shader.groups[1]=i.bindGroup,n.shader.groups[2]=a,n.batchBindGroup&&(n.shader.groups[3]=n.batchBindGroup),l.bind(n.shader),u.bind(n.geometry,l._activeProgram),n.state&&d.set(n.state);let r=l._getProgramData(l._activeProgram).uniformData.uInstanceBase?.location;r!==void 0&&c.uniform1i(r,m[t+4]),u.draw(n.topology,m[t],m[t+2],m[t+1])}}_compact(e,t,n,r){let i=e.glData,a=e.commandList.count,o=e.drawData.drawCalls,s=e.view.count,c=t.storeBuffer.visible;n!==null&&t._ensureSpheres();let l=t.storeBuffer.boundingSpheres,u=i.indexStaging,d=r.data,f=n===null?null:le(n.planesData,t.storeBuffer.data),p=f??ts,m=s,h=0;for(let e=0;e<a;e++){let t=o[e*5+4],n=e+1<a?o[(e+1)*5+4]:s,r=t;for(let e=t;e<n;e++){let t=u[e];if(c[t]!==0){if(f!==null){let e=t*4,n=l[e+3];if(n>=0){let t=l[e],r=l[e+1],i=l[e+2];if(p[0]*t+p[1]*r+p[2]*i+p[3]<-n||p[4]*t+p[5]*r+p[6]*i+p[7]<-n||p[8]*t+p[9]*r+p[10]*i+p[11]<-n||p[12]*t+p[13]*r+p[14]*i+p[15]<-n||p[16]*t+p[17]*r+p[18]*i+p[19]<-n||p[20]*t+p[21]*r+p[22]*i+p[23]<-n)continue}}d[r]!==t&&(d[r]=t,r<m&&(m=r),h=r+1),r++}}o[e*5+1]=r-t}r.upload(m,h),e.glData.lastVisibilityDirtyId=t._visibilityDirtyId}_ensureCapacity(e,t){let n=e.glData,r=n.indexTexture??=new sa(Math.max(256,t));r.ensureCapacity(t),(!n.indexStaging||n.indexStaging.length<r.data.length)&&(n.indexStaging=new Uint32Array(r.data.length))}},rs=256,is=8,as=32,os=256*as*is*rs,ss={"point-list":0,"line-list":1,"line-strip":2,"triangle-list":3,"triangle-strip":4},cs=new Map,ls=0;function us(e,t,n){var r,i;let a=((t.data*as+t._blendModeId)*is+ss[n])*rs+(r=t.polygonOffset,(i=cs.get(r))===void 0&&(i=ls++,cs.set(r,i)),i);return e*os+a}var ds=class{bindGroup;_meshPipe;_view3d;_renderer;_lastAtlasBufferVersion=-1;_lastMorphStoreBufferVersion=-1;constructor(e,t){this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this.bindGroup=uo(t.mesh3d.batcher)}computeBatchKey(e,t){let n=e._passCache[t];return us(n.shader.uid,n.state,n.topology)}compilePassShader(e,t,n){return this._renderer.material3d.compilePassShader(e.material,n,this._view3d,z(e),{inputs:de(e),bind:!1,plugins:B,instanceLayout:t.instanceStoreBuffer?.layout,materialRowBitGl:L})}update(){let{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:n}=this._renderer.mesh3d;e.update(),t.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==n.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=n.bufferVersion,this._meshPipe.invalidateDrawCaches());let r=this.bindGroup;r.setResource(this._meshPipe.bonePit.texture.source,`uBonePitTexture`),r.setResource(n.texture.source,`uMorphTexture`),r.setResource(t.texture.source,`uGeometryTexture`)}draw(e,t){let n=this._view3d,r=this._renderer,i=this._renderer.mesh3d.batcher,{passBit:a,cameraData:o,cullFrustum:s}=e,c=e.sort===`distance`,l=this.bindGroup;for(let u of this._meshPipe.batches){if(!u.renderData._worldVisible)continue;let d=u.drawLists[a];if(!d)continue;let f=d.view,p;f.count!==0&&(c?(u.isUserBatch?ar(f,o.position,u.storeBuffer.data,u.renderData.worldTransform):ii(f,u.storeBuffer.data,o.position),p=d.isDrawStale()||d.isOrderStale()):p=d.nextBuild(n._updateTick,!e.cacheable),p&&(d.claimDrawBuilt(),i.build({renderables:f,list:d,globalBindGroup:t.globalBindGroup,passBit:a,batch:u,view3d:n})),ec(l,u,d),i.draw(r,d,u,s,o,l))}}destroy(){this.bindGroup.destroy()}};function ec(e,t,n){e.setResource(t.storeBuffer.texture.source,`uMeshStoreTexture`),n.glData.indexTexture&&e.setResource(n.glData.indexTexture.texture.source,`uRenderInstanceTexture`),e.setResource(t.instanceStoreBuffer?.texture.source??x.source,`uInstanceStoreTexture`)}var tc=class{static extension={type:[i.WebGLSystem],name:`mesh3d`};_morphStoreBuffer=null;_geometryDataStoreBuffer=null;_atlasPool=null;_batcher=null;_renderer;constructor(e){this._renderer=e}createMeshAdaptor(e){return new ds(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??=new si}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??=new ei}get atlasPool(){return this._atlasPool??=ci.from({rebaseIndices:!0})}get batcher(){return this._batcher??=new ns(this._renderer.material3d)}destroy(){this._morphStoreBuffer?.destroy(),this._morphStoreBuffer=null,this._geometryDataStoreBuffer?.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}};function V(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function nc(e){let t=e.some(([e,t])=>e!==0||t!==0),n=([e,t])=>e===0&&t===0?`uv`:`uv + vec2(${V(e)}, ${V(t)}) * texelSize`,r=[`      float currentDepth = depth - params.x / lightSpacePos.w;`];if(t&&r.push(`      float texelSize = 1.0 / params.z;`),r.push(`      float fl = float(layer);`,``),e.length===1)r.push(`      return texture(uShadowMap, vec4(${n(e[0])}, fl, currentDepth));`);else{let t=e.map(e=>`        texture(uShadowMap, vec4(${n(e)}, fl, currentDepth))`).join(` +
`);r.push(`      float shadow =
${t};`,``,`      return shadow / ${V(e.length)};`)}return r.join(`
`)}function H(e){var t;return{name:`shadowGl:${e}`,structs:{ShadowData:ut},bindings:{global:{uShadowMap:`texture_depth_2d_array`,uShadowData:`array<vec4<f32>, 96>`}},gl:{header:`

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

${nc(ct[e])}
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

${(t=tr[e])===0?`      return shadow;`:`      if (cascadeIndex == last) {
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
  `}}}var rc={hard:H(`hard`),pcf:H(`pcf`),"pcf-high":H(`pcf-high`)},ic={float32:`float`,float32x2:`vec2`,float32x3:`vec3`,float32x4:`vec4`,sint32:`int`,sint32x2:`ivec2`,sint32x3:`ivec3`,sint32x4:`ivec4`,uint32:`uint`,uint32x2:`uvec2`,uint32x3:`uvec3`,uint32x4:`uvec4`,float16x2:`vec2`,float16x4:`vec4`,unorm8x2:`vec2`,unorm8x4:`vec4`,snorm8x2:`vec2`,snorm8x4:`vec4`,uint8x2:`uvec2`,uint8x4:`uvec4`,sint8x2:`ivec2`,sint8x4:`ivec4`,unorm16x2:`vec2`,unorm16x4:`vec4`,snorm16x2:`vec2`,snorm16x4:`vec4`,uint16x2:`uvec2`,uint16x4:`uvec4`,sint16x2:`ivec2`,sint16x4:`ivec4`};function ac(e){return ic[e]||(E(`[compileAttributesGlsl] Unknown vertex format: "${e}"`),`vec4`)}function oc(e,t,n){E(`[compileAttributesGlsl] Attribute "${e}" redefined with different format: "${n}" → "${t}". Keeping original.`)}function sc(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.attributes)for(let[e,n]of Object.entries(t.attributes))r.has(e)?r.get(e)!==n&&oc(e,n,r.get(e)):r.set(e,n);let i=[],a=0;for(let[e,t]of r){let r=ac(t);n?i.push(`layout(location = ${a++}) in ${r} ${e};`):i.push(`in ${r} ${e};`)}return i.join(`
`)}var cc={collectData(e){if(e.stage===`vertex`){let t=e.data.glsl??={};t.attributes??=sc(e.bits,{useLocations:e.glslOptions?.useLocations})}},injectCode(e){return e.stage===`vertex`?{header:e.data.glsl.attributes}:{}}},U={f32:`float`,i32:`int`,u32:`uint`,"vec2<f32>":`vec2`,"vec3<f32>":`vec3`,"vec4<f32>":`vec4`,"vec2<i32>":`ivec2`,"vec3<i32>":`ivec3`,"vec4<i32>":`ivec4`,"vec2<u32>":`uvec2`,"vec3<u32>":`uvec3`,"vec4<u32>":`uvec4`},W={...U,bool:`bool`,"mat2x2<f32>":`mat2`,"mat3x3<f32>":`mat3`,"mat4x4<f32>":`mat4`,"mat2x3<f32>":`mat2x3`,"mat2x4<f32>":`mat2x4`,"mat3x2<f32>":`mat3x2`,"mat3x4<f32>":`mat3x4`,"mat4x2<f32>":`mat4x2`,"mat4x3<f32>":`mat4x3`,"texture_2d<f32>":`sampler2D`,"texture_2d<u32>":`usampler2D`,"texture_2d<i32>":`isampler2D`,"texture_2d_array<f32>":`sampler2DArray`,"texture_3d<f32>":`sampler3D`,"texture_cube<f32>":`samplerCube`,texture_depth_2d:`sampler2DShadow`,texture_depth_2d_array:`sampler2DArrayShadow`,texture_depth_cube:`samplerCubeShadow`,texture_depth_cube_array:`samplerCubeArrayShadow`,sampler:``,sampler_comparison:``};function lc(e){let t=e.match(/^array<(.+),\s*(\d+)>$/);return t?{baseType:t[1],size:t[2]}:null}function uc(e){let t=lc(e);if(t){let e=W[t.baseType]??t.baseType;return e?{glslType:e,arraySize:t.size}:null}let n=W[e];return n===void 0?e:n||null}var dc=new Set([`sampler2D`,`usampler2D`,`isampler2D`,`sampler2DArray`,`sampler3D`,`samplerCube`,`sampler2DShadow`,`sampler2DArrayShadow`,`samplerCubeShadow`,`samplerCubeArrayShadow`]);function G(e){return`u${N(e)}`}function K(e,t){return`${e}_${t}`}function el(e){let t=W[e];return t===void 0?e:t||e}function tl(e,t,n){E(`[collectBindingsGlsl] Binding "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function nl(e,t){let r=n(t),i=Object.create(null);for(let{name:e}of r)i[e]={uniformGroups:Object.create(null),resources:Object.create(null),uniformBuffers:Object.create(null)};let a=Object.create(null);for(let t of e)if(t.structs)for(let[e,n]of Object.entries(t.structs))e in a||(a[e]=n);for(let t of e)if(t.bindings)for(let[e,n]of Object.entries(t.bindings)){if(!n)continue;let r=N(e),o=e in i;for(let{name:s,spec:c,uniformGroup:l}of ie(n,e)){let n=ue(c);if(tt(n))continue;if(O(n)){if(!o)continue;let r=se(n);if(!r){E(`[collectBindingsGlsl] Bit "${t.name}" binding "${s}" has invalid uniform buffer type: "${n}". Expected format: uniform<StructName>`);continue}let c=i[e].uniformBuffers;s in c?c[s]!==r&&tl(s,r,c[s]):(c[s]=r,a[r]??={});continue}let u=uc(n);if(!u)continue;let d=typeof u==`object`,f=d?u.glslType:u,p=d?u.arraySize:void 0;if(dc.has(f)){if(o){let t=i[e].resources;s in t?t[s]!==f&&tl(s,f,t[s]):t[s]=f}}else{let t=o?l:e;if(o){let n=i[e].uniformGroups[t]??=Object.create(null);s in n||(n[s]={glslType:f,arraySize:p})}if(t!==e)continue;r in a||(a[r]={});let c=a[r];c[s]&&c[s]!==n?tl(s,n,c[s]):c[s]=n}}}return{groups:r,bindGroups:i,structs:a}}function rl(e,t,n){if(!function(e){let t=lc(e),n=t?t.baseType:e;return/^mat[234]x2</.test(n)?!t&&n===`mat2x2<f32>`:!t||n.startsWith(`vec4`)||n.startsWith(`mat`)}(n))throw Error(`[emitBindingsGlsl] Field "${t}" of uniform block "${e}" is "${n}", which std140 lays out differently from WGSL. A buffer-backed block takes scalars, vectors, mat2x2<f32>, matrices of vec3 or vec4 columns, and arrays of 16-byte elements.`);if(n===`mat2x2<f32>`)return[`  vec2 ${K(t,0)};`,`  vec2 ${K(t,1)};`];let r=uc(n);return[`  ${q(t,typeof r==`object`?r:{glslType:r})};`]}function q(e,t){return t.arraySize?`${t.glslType} ${e}[${t.arraySize}]`:`${t.glslType} ${e}`}function il(e,t){let{groups:n,bindGroups:r}=e;for(let e in r){let{uniformBuffers:n}=r[e];for(let e in n){let r=n[e];if(Object.keys(t[r]??{}).length===0)throw Error(`[emitBindingsGlsl] Binding "${e}" is "uniform<${r}>", but no bit declares fields for a "${r}" struct.`)}}let i=[];for(let e in t){let n=e.charAt(0).toLowerCase()+e.slice(1);if(r[n]?.uniformGroups[n])continue;let a=t[e];i.push(`struct ${e} {`);for(let[e,t]of Object.entries(a))i.push(`  ${el(t)} ${e};`);i.push(`};`)}for(let{name:e,ubo:a}of n){let n=r[e],o=n.uniformGroups[e];if(o&&a){i.push(`layout(std140) uniform ${e} {`);for(let e in o)i.push(`  ${q(e,o[e])};`);i.push(`};`)}else if(o)for(let e in o)i.push(`uniform ${q(e,o[e])};`);for(let e in n.resources)i.push(`uniform ${n.resources[e]} ${e};`);for(let e in n.uniformBuffers){let r=t[n.uniformBuffers[e]];i.push(`layout(std140) uniform ${e} {`);for(let t in r)i.push(...rl(e,t,r[t]));i.push(`} ${G(e)};`)}for(let t in n.uniformGroups){if(t===e)continue;let r=n.uniformGroups[t];for(let e in r)i.push(`uniform ${q(e,r[e])};`)}}return i.join(`
`)}var al={collectData(e){let t=e.data.glsl??={};t.bindingGroups===void 0&&(t.bindingGroups=nl(e.bits,e.template),e.data.structs=t.bindingGroups.structs)},injectCode(e){let t=e.data.glsl;return t.bindings??=il(t.bindingGroups,e.data.structs),{header:t.bindings}}},ol=`{{writeOutputs}}`;function sl(e){return`frag${e[0].toUpperCase()}${e.slice(1)}`}function cl(e,t){let n=[`struct Outputs {`];for(let t in e)n.push(`  ${U[e[t]]} ${t};`);n.push(`};`,``);for(let r=0;r<t.length;r++)e[t[r]]&&n.push(`layout(location = ${r}) out ${U[e[t[r]]]} ${sl(t[r])};`);return n.join(`
`)}var ll={collectData(e){e.templateString.includes(ol)&&(e.data.outputs=T(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let n=e.outputLocations,r=[],i=[];for(let e in t)r.push(`${U[t[e]]}(0)`);for(let e=0;e<n.length;e++)t[n[e]]&&i.push(`${sl(n[e])} = outputs.${n[e]};`);return{header:cl(t,n),declareOutputs:`Outputs outputs = Outputs(${r.join(`, `)});`,writeOutputs:i.join(`
`)}}},ul={collectData(e){e.data.groupMap||(e.data.groupMap=ia(e.bits,e.template))}},dl={collectData(e){e.data.headers||(e.data.headers=e.bits.map(e=>e.gl?.header).filter(e=>!!(e&&/\S/.test(e))))},injectCode(e){return{header:e.data.headers.join(`
`)}}},eu=new Set([`position`,`frontFacing`,`sampleIndex`,`sampleMask`]);function tu(e){return e===`i32`||e===`u32`||e.includes(`<i32>`)||e.includes(`<u32>`)}function nu(e){return U[e]||(E(`[compileInterStageGlsl] Unknown inter-stage type: "${e}"`),`vec4`)}function ru(e,t,n){E(`[compileInterStageGlsl] Inter-stage variable "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function iu(e,t={}){let{useLocations:n=!0}=t,r=new Map;for(let t of e)if(t.interStage)for(let[e,n]of Object.entries(t.interStage))eu.has(e)||(r.has(e)?r.get(e)!==n&&ru(e,n,r.get(e)):r.set(e,n));let i=[],a=0;for(let[e,t]of r){let r=nu(t),o=tu(t)?`flat `:``;n?i.push(`layout(location = ${a++}) ${o}out ${r} ${e};`):i.push(`${o}out ${r} ${e};`)}let o=[];a=0;for(let[e,t]of r){let r=nu(t),i=tu(t)?`flat `:``;n?o.push(`layout(location = ${a++}) ${i}in ${r} ${e};`):o.push(`${i}in ${r} ${e};`)}return{vertex:i.join(`
`),fragment:o.join(`
`)}}var au={collectData(e){let t=e.data.glsl??={};t.interStage??=iu(e.bits,{useLocations:e.glslOptions?.useLocations})},injectCode(e){let t=e.data.glsl.interStage;return{header:e.stage===`vertex`?t.vertex:t.fragment}}},ou={collectData(e){e.data.overrides=cr(e.bits)},injectCode(e){let t=e.glslOptions?.overrides??{};return{header:ai(e.data.overrides,t)}}},J=`#version 300 es`,su=`precision highp float;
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
${su}`):E(`[compileShader] ${e.stage===`vertex`?`Vertex`:`Fragment`} template has no '${J}' line - highp precision will not be declared.`)}},lu=/\{\{(.*?)\}\}/g;function uu(e){let t=new Set;for(let n of Object.values(e))for(let e of n)if(e)for(let n of e.matchAll(lu))t.add(n[1]);return t}function du(e,t,n){let r=ta(e),i=uu(t);for(let[e,a]of Object.entries(t))a.some(e=>e&&/\S/.test(e))&&!r.has(e)&&!i.has(e)&&E(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} generated code for slot {{${e}}} but template doesn't have it.`)}var ed={injectCode(e){if(!e.stage)return{};let t=ln(e.bits,`gl`,e.stage),n={};for(let[e,r]of Object.entries(t))n[e]=r.join(`
`);let r={};for(let[e,t]of Object.entries(n))r[e]=[t];return du(e.templateString,r,e.stage),n}};function td(e,t,n){t&&/\S/.test(t)&&!e.includes(`{{header}}`)&&E(`[compileShader] ${n===`vertex`?`Vertex`:`Fragment`} template missing {{header}} slot - bindings, attributes, and inter-stage variables will not be injected.`)}function Y(e){let{bits:t,template:n,extraPlugins:r=[],inputs:i={},outputLocations:a=at,...o}=e,s=_(t),c=[cu,ul,ou,al,au,ll,cc,dl,ed],l=[...r,...c],u={bits:s,template:n,templateString:n.gl.vertex,data:{},stage:`vertex`,glslOptions:o,inputs:i,outputLocations:a},d=ui(u,l);td(n.gl.vertex,u.data.headers.join(``),`vertex`);let f={bits:s,template:n,templateString:n.gl.fragment,data:u.data,stage:`fragment`,glslOptions:o,inputs:i,outputLocations:a},p=ui(f,l);return td(n.gl.fragment,f.data.headers.join(``),`fragment`),{vertex:d,fragment:p,structs:f.data.structs??{},groupMap:f.data.groupMap,bits:f.bits}}var nd={injectCode(e){let n=e.data.structs?.Material;return n?{textureGetters:function(e){return F({name:`getMaterial`,struct:`Material`,fields:e,base:`int(index)`,load:e=>`texelFetch(uMaterialStorage, ${t(e)}, 0)`})}(n),storeAccess:`Material material = getMaterial(vMaterialIndex);`}:{}}},rd=G(`material`);function id(e){let t=[`Material getMaterial() {`,`  Material m;`];for(let n in e){let r=e[n]===`mat2x2<f32>`?`mat2(${rd}.${K(n,0)}, ${rd}.${K(n,1)})`:`${rd}.${n}`;t.push(`  m.${n} = ${r};`)}return t.push(`  return m;`,`}`),t.join(`
`)}var ad={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:id(t),storeAccess:`Material material = getMaterial();`}:{}}},X={name:`globalGl`,structs:{Light:ti,ShadowData:ut},bindings:{global:{uGlobalLightParams:`vec4<f32>`,uTime:`f32`,uFogColor:`vec3<f32>`,uDisplayExposure:`f32`,uFogParams:`vec3<f32>`,uExposure:`f32`,uHemisphereSky:`vec3<f32>`,uHemisphereGround:`vec3<f32>`,uHemisphereUp:`vec3<f32>`,uEnvironmentMaxMipLevel:`f32`,uLightData:`array<vec4<f32>, 128>`,uShadowData:`array<vec4<f32>, 96>`,uEnvironmentTexture:`texture_cube<f32>`,uBrdfLutTexture:`texture_2d<f32>`,uMaterialStorage:`texture_2d<u32>`,uShadowMap:`texture_depth_2d_array`,uOpaqueDepthTexture:`texture_2d<f32>`,uOpaqueColorTexture:`texture_2d<f32>`}},gl:{header:`
const float LIGHT_DIRECTIONAL = 0.0;
const float LIGHT_POINT = 1.0;
const float LIGHT_SPOT = 2.0;
`}};function Z(e,t){let n=e._gpuData[t.uid];if(!n){let r=nr(e._lightDataList.data,e._shadowDataList.data,{uEnvironmentMaxMipLevel:{value:0,type:`f32`}}),i=new d({global:r,uEnvironmentTexture:o.source,uBrdfLutTexture:D.EMPTY.source,uMaterialStorage:x.source,uShadowMap:u.source,uOpaqueDepthTexture:D.EMPTY.source,uOpaqueColorTexture:D.EMPTY.source});n=new li(r,i,{opaqueColor:{group:i,slot:`uOpaqueColorTexture`},opaqueDepth:{group:i,slot:`uOpaqueDepthTexture`},shadowMap:{group:i,slot:`uShadowMap`}}),e._gpuData[t.uid]=n}return n}function od(e,t,n,r){let[i,a]=n?[`, int layer`,`vec3(uv, float(layer))`]:[``,`uv`],o=[`vec4 ${e}Direct(vec2 uv${i}) {`,`  return textureLod(uMaterialTexture${t}, ${a}, 0.0);`,`}`,`vec4 ${e}Grad(vec2 uv${i}, vec2 ddx, vec2 ddy) {`,`  return textureGrad(uMaterialTexture${t}, ${a}, ddx, ddy);`,`}`];return r&&o.push(`vec4 ${e}(vec2 uv${i}) {`,`  return texture(uMaterialTexture${t}, ${a});`,`}`),o}function sd(e){return{collectData(t){t.bits.some(e=>e.name.startsWith(`materialBindings:`))||t.bits.unshift(S(t.bits,e))},injectCode(e){let t=k(e.bits),n=e.inputs.textureUvSets,r=new Set(e.bits.flatMap(e=>Object.keys(e.interStage??{}))),i=[],a=[],o=e.stage===`fragment`;for(let e=0;e<t.length;e++){let{name:s,type:c}=t[e];i.push(...od(`sample${N(s)}`,e,c===`texture_2d_array<f32>`,o));let l=n?.[e]===1?`vUV1`:`vUV`;o&&r.has(l)&&a.push(`vec2 ${s}UV = ${l};`)}return{textureGetters:i.join(`
`),material:a.join(`
  `)}}}}var cd=new nt({}),ld={direct:[ur,ad,sd(`direct`)],merged:[ur,nd,sd(`merged`)]},ud={name:`layout`,outputs:{color:`vec4<f32>`},interStage:{vNormal:`vec3<f32>`,vUV:`vec2<f32>`,vPosition:`vec3<f32>`,vMaterialIndex:`u32`}},dd={bindGroups:[{name:`global`,ubo:!0},`camera`,`pipe`,`batch`],gl:{vertex:`#version 300 es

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
}`}},ef=class{static extension={type:[i.WebGLSystem],name:`material3d`};_destroyed=!1;_renderer;_shaderCache=new Map;_materialStoreBuffer=null;constructor(e){this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??=new sn({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type})}compileViewShader(e,t){let n=Y({bits:[X,P,...e],template:t,useLocations:!1});return it(n.bits,t),M.from({gl:n,groups:{},groupMap:n.groupMap})}compilePassShader(e,t,n,r,i={}){let{inputs:a,form:o=`direct`,bind:s=!0,plugins:c,instanceLayout:l,materialRowBitGl:u}=i,d=this._buildPassDescriptor(e,t,n,u,a);if(c||(ir(r),ir(d.bitsGl)),s){let t=this.materialStoreBuffer;t.register(e),t.update()}let f=this.compileShader(r,d,e,c,l,o);return s&&f.bindsMaterial&&(f.shader.groups[3]=o===`merged`?e._getMergedBindGroup():e._getBindGroup()),f}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,n){let r=Y({bits:e,template:t,useLocations:!1});return M.from({gl:r,groups:n,groupMap:r.groupMap})}compileShader(e,t,n,r=[],i,a=`direct`){let o=[...e],s=``;for(let t=0;t<e.length;t++)v(e[t]),s+=`${e[t].name}|`;(t.includeGlobal??!0)&&(o.push(X),s+=`${X.name}|`),(t.includeCamera??!0)&&(o.push(P),s+=`${P.name}|`);let c=t.bitsGl,l=n._materialLayoutBit,u=b(c),d=u>=0,f=!1;for(let e=0;e<c.length;e++)e===u&&o.push(l),o.push(c[e]),f||=c[e].interStage?.vUV1!==void 0;s+=t.keyGl,i&&na(o)&&(s+=`|inst:${i.key}`);let p=d&&f?n._textureUvSets:void 0;p&&(s+=`|uvSets:${p.join(``)}`),d&&(s+=`|${l.name}|${a}`);let m=this._shaderCache.get(s);if(!m){let e=Y({bits:o,template:t.template,extraPlugins:[...d?ld[a]:[],...r],inputs:{instanceLayout:i,textureUvSets:p},useLocations:!1,overrides:t.overrides,outputLocations:t.outputLocations});if(it(e.bits,t.template),d){let t=et(e.bits);ce(t,n),re(t,n)}m={shader:M.from({gl:{...e,name:s},groups:{},overrides:t.overrides,groupMap:e.groupMap}),bindsMaterial:d},this._shaderCache.set(s,m)}return m}_buildPassDescriptor(t,n,r,i,a){let o=t._passes[n.bit]?.shaderDescriptor||n.descriptor?.shaderDescriptor;if(o?.template)return o;if(o&&!n.level)throw Error(`[MaterialSystemGl] The '${n.name}' pass draws ${t.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);let s=t.fog?r._fogBit:null,c=r._toneMappingBit,u=!!a?.color&&t.vertexColors,d=dn(t,c,!!s||u),f=t.getPrimaryDescriptor(r),p=i?[X,ud,i,d]:[X,ud,d],h=p.length;a?.normal&&p.push(ra);let g=t._textureUvSets;a?.uv&&p.push(un(a.uv)),a?.uv1&&g.includes(1)&&p.push(ea(a.uv1)),t.doubleSided&&p.push(er),t.flatShading&&p.push(ot);let _=t.textures.normal,v=!!a?.tangent,y=!!a?.uv||!!a?.uv1&&g[t._slotByName.normal]===1;_&&_!==l&&y&&p.push(v?lt:cn),u&&p.push(st);let b=t.lit;a?.billboardBit&&p.push(a.billboardBit);let x=a?.shapeBits;if(x)for(let e=0;e<x.length;e++)p.push(x[e]);for(let t=0;t<f.bitsGl.length;t++){let n=f.bitsGl[t];p.push(v?e(n):n)}t.alphaMode===`opaque`&&p.push(dt),s&&p.push(s),d!==en&&c&&p.push(t._skipsToneCurve?te:c),b&&p.push(a?.receiveShadow!==!1&&r._hasShadows?rc[r.shadowFilter]:an,m(c!==null));let S=n.level,w=S!==void 0&&S!==`color`,T=w?void 0:f.template,E=C(p,n,!!T),D=f.overrides;if(w){let e=h;for(let t=h;t<p.length;t++)ni(p[t],S)&&(p[e++]=p[t]);p.length=e}if(o)for(let e=0;e<o.bitsGl.length;e++)p.push(o.bitsGl[e]);let O=t._passes[n.bit]?.extraBits;if(O)for(let e=0;e<O.length;e++)p.push(O[e]);return cd.update({bitsGl:p,template:T??dd,overrides:{...w&&D?lr(D,p):D,...o?.overrides},outputLocations:E,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null,this._materialStoreBuffer?.destroy(),this._materialStoreBuffer=null}}},tf=class extends rn{constructor(e){let t=f();t.depthTest=!0,t.culling=!0,t.clockwiseFrontFace=!0,t.blend=!1,super({renderer:e.renderer,name:`shadow`,description:`Renders shadow-casting scene geometry into each light shadow map.`,bit:A.SHADOW,shadowMapHandle:e.shadowMapHandle,level:`cutout`,descriptor:{state:t,shaderDescriptor:{bitsGl:[on]}}})}_applyZRangeFix=!1;render(e){let{view3d:t,lights:n}=e;this._bindShadowSource(t,this.renderTarget.depthStencilTexture);let r=this.pipe.renderer,i=t._pipesByMode[this._drawOptions.mode],a=this._drawOptions;r.colorMask.setMask(0);for(let t of n){if(!j(t))continue;let n=ae(t);for(let o=0;o<n;o++){let n=this._cascadeSlot(t,o);if(n.needsRender){r.renderTarget.bind({target:this.renderTarget,clear:!0,layer:t._shadowDataIndex+o}),a.passUid=n.uid,a.cameraData=n.cameraData,a.cullFrustum=n.cameraData.frustum;for(let t=0;t<i.length;t++)i[t].draw(a,e)}}this._completeShadowUpdate(t)}r.colorMask.setMask(15),e.activeTarget=null}},nf=0xcccccc,rf=new ne,Q=new rt,$={x:0,y:0},af=class{static extension={type:[i.WebGLPipes],name:`view3d`};renderer;_viewport=new rt;_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new sr(e)}createShadowPass(e){return new tf({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.gl.viewport(e.x,e.y,e.width,e.height)}_depthClearState=null;clearDepth(e){if(!this._depthClearState){let e=new h;e.depthMask=!0,e.depthTest=!1,e.culling=!1,e.blend=!1,this._depthClearState=e}let t=this.renderer.gl,n=e.activeViewport;this.renderer.state.set(this._depthClearState),t.enable(t.SCISSOR_TEST),t.scissor(n.x,n.y,n.width,n.height),this.renderer.renderTarget.clear(this.renderer.renderTarget.renderTarget,y.DEPTH),t.disable(t.SCISSOR_TEST)}copyColor(e,t,n){let{target:r,viewport:i}=e;if(!r.colorTexture)return;let a=t.frame,o=t.source.resolution;$.x=Math.round(a.x*o),$.y=Math.round(a.y*o),this.renderer.renderTarget.copyToTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null}outputColor(e,t,n,r){let{target:i}=e;if(!i.colorTexture)return;let a=this.renderer.renderTarget;(this._colorOutputDraw??=new oi(this.renderer)).draw(this,e,t,r),a.finishRenderPass(),n.activeTarget=null}generateMips(e,t){let n=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.bind({target:t.defaultTarget,clear:y.NONE}),t.activeTarget=null,n.updateMipmaps()}resolveColor(){this.renderer.renderTarget.finishRenderPass()}copyDepth(e,t,n){let{target:r,viewport:i}=e;r.depthStencilTexture&&($.x=0,$.y=0,this.renderer.renderTarget.copyDepthTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=Z(e,this.renderer),n=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,n.colorTexture.source.resolution),this._managedViews.track(e);let r=e.environment;r&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,`uBrdfLutTexture`);let i=this.renderer.environment3d.getPrefilteredEnvironment(r);t.globalBindGroup.setResource(i,`uEnvironmentTexture`),t.globalUniformGroup.uniforms.uEnvironmentMaxMipLevel=i.mipLevelCount-1;let a={view3d:e,lights:e.lights,defaultTarget:n,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!ri(e,a))return;let o=e._pipes;for(let e=0;e<o.length;e++)o[e].update?.(a);let s=this.renderer.material3d._materialStoreBuffer;s&&(s.update(),t.lastMaterialStoreBufferVersion!==s.bufferVersion&&(t.lastMaterialStoreBufferVersion=s.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(s.texture.source,`uMaterialStorage`)),this.prepareView(a),e._graph.run(a)}destroy(){this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._depthClearState=null)}prepareView(e){let{view3d:t,lights:n}=e;nn(t,n,Z(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,n=Z(e,this.renderer),r=n.globalUniformGroup.uniforms;if(r.uTime=performance.now()/1e3,r.uExposure=e.exposure,r.uDisplayExposure=e.exposure**(1/2.2),t){rf.setValue(t.color??nf),g(r.uFogColor,0,rf,e.exposure);let n=r.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}n.globalUniformGroup.update()}};r.add(rr,tc,ef,af);export{os as GL_STATE_KEY_RANGE,ef as MaterialSystemGl,ns as Mesh3DBatcherGl,ds as MeshAdaptorGl,tc as MeshSystemGl,tf as ShadowRenderPassGl,af as View3DPipeGl,W as WGSL_TO_GLSL_BINDING_TYPE,U as WGSL_TO_GLSL_TYPE,Y as compileGlslSource,uo as createMeshPipeBindGroupGl,sd as createTexturesPluginGl,F as generateGlslStructAccessor,Z as getGlobalGlData,X as globalBitGl,cc as glslAttributesPlugin,al as glslBindingsPlugin,ll as glslFragmentOutputsPlugin,ul as glslGroupMapPlugin,dl as glslHeadersPlugin,au as glslInterStagePlugin,ou as glslOverridesPlugin,cu as glslPrecisionPlugin,ed as glslStageSlotsPlugin,ua as instanceAccessPluginGl,K as mat2ColumnMember,L as materialRowBitGl,nd as materialTextureAccessPluginGl,ad as materialUniformAccessPluginGl,B as meshPipePluginsGl,io as meshPipeVertexBitGl,z as meshShaderBitsGl,oo as morphTargetBitGl,so as morphTargetNormalBitGl,us as packGlBatchKey,rc as shadowBitsGl,co as skinningBitGl,G as uniformBlockInstanceName};