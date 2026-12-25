import{$ as e,A as t,An as n,At as r,Cr as i,Ct as a,G as o,J as s,K as c,Ln as l,Mn as u,N as d,O as f,Or as p,P as m,Pn as h,Q as g,Rn as _,St as v,T as y,U as b,X as x,Y as S,Z as C,_r as w,_t as T,a as E,at as D,bt as O,cr as k,ct as A,dr as ee,dt as te,et as ne,ft as re,gt as ie,h as ae,i as oe,jn as j,k as M,kr as se,l as ce,lr as le,lt as N,n as ue,nt as de,o as et,ot as tt,p as nt,pr as rt,pt as it,q as at,r as ot,rt as st,s as ct,st as lt,t as ut,tt as dt,ur as P,ut as en,vt as tn,xt as nn,y as rn,yn as F,yt as an,zn as on}from"./index-DfoOveAP.js";import{A as sn,B as cn,C as ln,D as un,E as dn,G as er,H as tr,I as nr,J as rr,K as ir,L as ar,M as or,N as sr,O as cr,P as lr,Q as ur,R as dr,S as ei,T as ti,U as ni,V as ri,W as ii,X as ai,Y as oi,Z as si,_ as ci,b as li,c as ui,d as di,f as ea,g as ta,h as na,i as ra,k as ia,l as aa,m as oa,n as sa,o as ca,q as la,r as ua,s as da,t as eo,u as to,v as no,w as ro,x as io,y as ao,z as oo}from"./View3DGlobalData-BVI7MTeK.js";function so(e,t,n){P(`[collectAttributes] Attribute "${e}" redefined with different format: "${n}" → "${t}". Keeping original.`)}function co(e){let t=Object.create(null);for(let n of e)if(n.attributes)for(let[e,r]of Object.entries(n.attributes))e in t?t[e]!==r&&so(e,r,t[e]):t[e]=r;return t}var lo=class extends ot{drawCallsBuffer;constructor(e=`DrawCalls`,t=128){super(t),this.drawCallsBuffer=new y({data:this.drawCalls,usage:F.INDIRECT|F.STORAGE|F.COPY_DST|F.COPY_SRC,label:e,shrinkToFit:!1})}ensureCapacity(e){let t=this.drawCalls,n=super.ensureCapacity(e);return n!==t&&(this.drawCallsBuffer.data=n),n}upload(e){this.drawCallsBuffer.update(e*5*4)}copyCommandsFrom(e,t){this.ensureCapacity(t).set(e.drawCalls.subarray(0,t*5)),this.upload(t)}unload(){this.drawCallsBuffer?.unload()}destroy(){this.drawCallsBuffer&&(this.drawCallsBuffer.destroy(),this.drawCallsBuffer=null,super.destroy())}},uo=`
struct DrawArgs {
  indexCount: u32,
  instanceCount: atomic<u32>,
  firstIndex: u32,
  baseVertex: u32,
  firstInstance: u32,
};
`,es=`
${uo}
@group(0) @binding(0) var<storage, read_write> drawCalls: array<DrawArgs>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let k = gid.x;
  if (k >= arrayLength(&drawCalls)) { return; }
  atomicStore(&drawCalls[k].instanceCount, 0u);
}
`,ts=`
${uo}
struct Frustum { planes: array<vec4<f32>, 6> };

@group(0) @binding(0) var<storage, read>       srcInstances: array<u32>;
@group(0) @binding(1) var<storage, read_write> dstInstances: array<u32>;
@group(0) @binding(2) var<storage, read_write> drawCalls:    array<DrawArgs>;
@group(0) @binding(3) var<storage, read>       store:        array<u32>;
@group(0) @binding(4) var<storage, read>       geomBounds:   array<vec4<f32>>;
@group(0) @binding(5) var<uniform>             frustum:      Frustum;

const STRIDE: u32 = 24u;
const GEOM_LANE: u32 = 18u;
const VIS_LANE: u32 = 19u;
const NO_BOUNDS: u32 = 0xffffffffu;

fn loadMatrix(base: u32) -> mat4x4<f32> {
  return mat4x4<f32>(
    bitcast<f32>(store[base + 0u]),  bitcast<f32>(store[base + 1u]),  bitcast<f32>(store[base + 2u]),  bitcast<f32>(store[base + 3u]),
    bitcast<f32>(store[base + 4u]),  bitcast<f32>(store[base + 5u]),  bitcast<f32>(store[base + 6u]),  bitcast<f32>(store[base + 7u]),
    bitcast<f32>(store[base + 8u]),  bitcast<f32>(store[base + 9u]),  bitcast<f32>(store[base + 10u]), bitcast<f32>(store[base + 11u]),
    bitcast<f32>(store[base + 12u]), bitcast<f32>(store[base + 13u]), bitcast<f32>(store[base + 14u]), bitcast<f32>(store[base + 15u]),
  );
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  let instanceCount = arrayLength(&srcInstances);
  if (i >= instanceCount) { return; }

  let id = srcInstances[i];
  if (store[id * STRIDE + VIS_LANE] == 0u) { return; }

  var lo = 0u;
  var hi = arrayLength(&drawCalls) - 1u;
  while (lo < hi) {
    let mid = (lo + hi + 1u) >> 1u;
    if (drawCalls[mid].firstInstance <= i) { lo = mid; } else { hi = mid - 1u; }
  }

  let boundsSlot = store[id * STRIDE + GEOM_LANE];
  if (boundsSlot != NO_BOUNDS) {
    let sphere = geomBounds[boundsSlot * 2u];
    if (sphere.w >= 0.0) {
      let local = loadMatrix(id * STRIDE);
      let center = local * vec4<f32>(sphere.xyz, 1.0);
      let sx = dot(local[0].xyz, local[0].xyz);
      let sy = dot(local[1].xyz, local[1].xyz);
      let sz = dot(local[2].xyz, local[2].xyz);
      let radius = sphere.w * sqrt(max(sx, max(sy, sz)));
      for (var p = 0u; p < 6u; p = p + 1u) {
        let plane = frustum.planes[p];
        if (dot(plane.xyz, center.xyz) + plane.w < -radius) { return; }
      }
    }
  }

  let slot = atomicAdd(&drawCalls[lo].instanceCount, 1u);
  dstInstances[drawCalls[lo].firstInstance + slot] = id;
}
`,ns=class{static extension={type:[p.WebGPUSystem],name:`compute3d`};_renderer;_zeroPipeline=null;_compactPipeline=null;_zeroBinds=new WeakMap;_compactBinds=new WeakMap;_jobs=[];_jobCount=0;_destroyed=!1;constructor(e){this._renderer=e}contextChange(){this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap}renderStart(){this._jobCount=0}dispatch(e,t,n,r,i,a,o,s){if(o===0||s===0)return;let c=this._jobs[this._jobCount];if(!c){let e=new Float32Array(24);c=this._jobs[this._jobCount]={drawCalls:null,src:null,dst:null,store:null,bounds:null,params:new y({data:e,usage:F.UNIFORM|F.COPY_DST,label:`mesh3d_cull_frustum`,shrinkToFit:!1}),paramsF32:e,commandCount:0,instanceCount:0}}c.drawCalls=e,c.src=t,c.dst=n,c.store=r,c.bounds=i,c.paramsF32.set(a),c.params.update(),c.commandCount=o,c.instanceCount=s,this._jobCount++}renderEnd(){let e=this._jobCount;if(this._jobCount=0,e===0)return;let t=this._renderer.gpu.device,n=this._renderer.buffer,r=this._zeroPipeline||this._buildPipeline(t,es,`_zeroPipeline`),i=this._compactPipeline||this._buildPipeline(t,ts,`_compactPipeline`),a=t.createCommandEncoder(),o=this._jobs,s=a.beginComputePass();s.setPipeline(r);for(let i=0;i<e;i++){let e=o[i],a=n.getGPUBuffer(e.drawCalls);s.setBindGroup(0,this._zeroBindGroup(t,r,a,e.commandCount)),s.dispatchWorkgroups(Math.ceil(e.commandCount/64))}s.end();let c=a.beginComputePass();c.setPipeline(i);for(let r=0;r<e;r++){let e=o[r];c.setBindGroup(0,this._compactBindGroup(t,i,e,n)),c.dispatchWorkgroups(Math.ceil(e.instanceCount/64))}c.end(),t.queue.submit([a.finish()]);for(let t=0;t<e;t++)o[t].drawCalls=null,o[t].src=null,o[t].dst=null,o[t].store=null,o[t].bounds=null}_zeroBindGroup(e,t,n,r){let i=this._zeroBinds.get(n);if(i&&i.commandCount===r)return i.bindGroup;let a=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n,offset:0,size:r*20}}]});return this._zeroBinds.set(n,{bindGroup:a,commandCount:r}),a}_compactBindGroup(e,t,n,r){let i=r.getGPUBuffer(n.src),a=r.getGPUBuffer(n.dst),o=r.getGPUBuffer(n.drawCalls),s=r.getGPUBuffer(n.store),c=r.getGPUBuffer(n.bounds),l=r.getGPUBuffer(n.params),u=this._compactBinds.get(o);if(u&&u.src===i&&u.dst===a&&u.drawCalls===o&&u.store===s&&u.bounds===c&&u.params===l&&u.commandCount===n.commandCount&&u.instanceCount===n.instanceCount)return u.bindGroup;let d=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:i,offset:0,size:n.instanceCount*4}},{binding:1,resource:{buffer:a,offset:0,size:n.instanceCount*4}},{binding:2,resource:{buffer:o,offset:0,size:n.commandCount*20}},{binding:3,resource:{buffer:s}},{binding:4,resource:{buffer:c}},{binding:5,resource:{buffer:l}}]});return this._compactBinds.set(o,{bindGroup:d,src:i,dst:a,drawCalls:o,store:s,bounds:c,params:l,commandCount:n.commandCount,instanceCount:n.instanceCount}),d}_buildPipeline(e,t,n){let r=e.createShaderModule({code:t}),i=e.createComputePipeline({layout:`auto`,compute:{module:r,entryPoint:`main`}});return this[n]=i,i}destroy(){if(!this._destroyed){this._destroyed=!0;for(let e of this._jobs)e.params?.destroy();this._jobs=null,this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap,this._jobCount=0}}},I=new r({buffer:new y({data:new Int32Array(1),usage:F.STORAGE|F.COPY_DST|F.COPY_SRC,label:`EmptyBufferResource`,shrinkToFit:!1})});function rs(e,t){if(e.type===`mat2x2<f32>`)return`mat2x2<f32>(bitcast<vec2<f32>>(${t}.xy), bitcast<vec2<f32>>(${t}.zw))`;let n=`${t}${e.swizzle}`;return e.scalar===`u32`?n:`bitcast<${e.type}>(${n})`}function L(e){let t=[];t.push(`fn ${e.name}(index: u32) -> ${e.struct} {`),t.push(`  let base = ${e.base};`),t.push(`  var m: ${e.struct};`);for(let[n,r]of na(e.fields,e.read)){t.push(`  let t${n} = ${e.load(`base + ${n}`)};`);for(let e of r)t.push(`  m.${e.name} = ${rs(e,`t${n}`)};`)}return t.push(`  return m;`),t.push(`}`),t.join(`
`)}function is(e){let{layout:t,loaded:n,varyings:r}=e,i={},a=[`let instance = getInstance(inst.id);`],o=[`var instance: Instance;`];for(let e of r){let n=t.struct[e],r=no(e),s=n===`vec4<u32>`?`instance.${e}`:`bitcast<vec4<u32>>(instance.${e})`,c=n===`vec4<u32>`?`input.${r}`:`bitcast<${n}>(input.${r})`;i[r]=`vec4<u32>`,a.push(`output.${r} = ${s};`),o.push(`instance.${e} = ${c};`)}return{name:`instanceAccess:${t.key}`,interStage:i,bindings:{pipe:{uInstanceStorage:{type:`storage<vec4<u32>>`,visibility:`vertex`}}},gpu:{vertex:{header:L({name:`getInstance`,struct:`Instance`,fields:t.struct,read:n,base:`index * ${t.stride/4}u`,load:e=>`uInstanceStorage[${e}]`}),storeAccess:a.join(`
  `)},fragment:r.length?{storeAccess:o.join(`
  `)}:void 0}}}var as={collectData(e){if(!ao(e.bits))return;let t=li(e.bits,`gpu`,e.inputs.instanceLayout,e.template);e.bits=[...e.bits,is(t)]}},R={name:`meshPipeVertex`,gpu:{vertex:{fetch:`let inst = uRenderableInstanceStorage[instanceIndex];
  let renderable = uRenderableStorage[inst.id];
  vMaterialIndex = renderable.materialIndex;
  modelMatrix = uRenderableStorage[0].transform * renderable.transform;`}}};function os(e){let t=e?8:4;return{name:e?`morphTargetNormal`:`morphTarget`,requires:[R],structs:{GeometryData:sn},bindings:{pipe:{uMorphStorage:`storage<f32>`,uGeometryStorage:`storage<GeometryData>`}},gpu:{vertex:{deform:`
        if (renderable.morphWeightIndex != 0u) {
          let geometryData = uGeometryStorage[renderable.geometryDataIndex];
          let vidLocal = vertexIndex - geometryData.baseVertex;
          let morphDeltaBase = geometryData.morphDeltaBase + vidLocal * geometryData.morphTargetCount * ${t}u;
          var morphedPosition = position.xyz;${e?`
          var morphedNormal = normal;`:``}
          for (var morphIndex = 0u; morphIndex < geometryData.morphTargetCount; morphIndex = morphIndex + 1u) {
            let weight = uMorphStorage[renderable.morphWeightIndex + morphIndex];
            if (weight != 0.0) {
              let deltaOffset = morphDeltaBase + morphIndex * ${t}u;
              morphedPosition += vec3<f32>(
                uMorphStorage[deltaOffset],
                uMorphStorage[deltaOffset + 1u],
                uMorphStorage[deltaOffset + 2u],
              ) * weight;${e?`
              morphedNormal += vec3<f32>(
                uMorphStorage[deltaOffset + 4u],
                uMorphStorage[deltaOffset + 5u],
                uMorphStorage[deltaOffset + 6u],
              ) * weight;`:``}
            }
          }
          position = vec4<f32>(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:``}
        }
      `}}}}var ss=os(!1),cs=os(!0),ls={name:`skinning`,requires:[R],attributes:{aJoints:`uint8x4`,aWeights:`float32x4`},structs:{BoneMatrix:ia},bindings:{pipe:{uBonePitStorage:`storage<BoneMatrix>`}},gpu:{vertex:{header:`
        fn getBoneRows(idx: u32, bonePitIndex: u32) -> mat3x4<f32> {
            return uBonePitStorage[(bonePitIndex) + idx].rows;
        }
      `,deform:`
        var skinRows =
            getBoneRows(input.aJoints.x, renderable.bonePitIndex) * input.aWeights.x +
            getBoneRows(input.aJoints.y, renderable.bonePitIndex) * input.aWeights.y +
            getBoneRows(input.aJoints.z, renderable.bonePitIndex) * input.aWeights.z +
            getBoneRows(input.aJoints.w, renderable.bonePitIndex) * input.aWeights.w;

        position = vec4<f32>(dot(skinRows[0], position), dot(skinRows[1], position), dot(skinRows[2], position), position.w);
        normal = vec3<f32>(dot(skinRows[0].xyz, normal), dot(skinRows[1].xyz, normal), dot(skinRows[2].xyz, normal));
        tangent = vec3<f32>(dot(skinRows[0].xyz, tangent), dot(skinRows[1].xyz, tangent), dot(skinRows[2].xyz, tangent));
      `}}},z=[],us={name:`meshPipe`,structs:{Renderable:lr,RenderableInstance:sr,BoneMatrix:ia,GeometryData:sn},bindings:{pipe:{uRenderableStorage:{type:`storage<Renderable>`,visibility:`vertex`},uRenderableInstanceStorage:{type:`storage<RenderableInstance>`,visibility:`vertex`},uBonePitStorage:{type:`storage<BoneMatrix>`,visibility:`vertex`},uMorphStorage:{type:`storage<f32>`,visibility:`vertex`},uGeometryStorage:{type:`storage<GeometryData>`,visibility:`vertex`}}}};function B(e){let t=e.geometry;return z.length=0,z.push(us,R,nr(t.attributes.aPosition.format)),e._morph&&z.push(t.hasMorphNormals?cs:ss),e.skeleton&&z.push(ls),z}var V=[as];function ds(e){return new h({uRenderableStorage:I,uRenderableInstanceStorage:I,uBonePitStorage:e.bonePit.bufferResource,uMorphStorage:I,uGeometryStorage:I,uInstanceStorage:I})}var ec={atlas:null,indexCount:void 0,firstIndex:void 0,baseVertex:void 0},tc=class{_materialSystem;constructor(e){this._materialSystem=e}build(e){let{renderables:t,globalBindGroup:n,commandList:r,drawData:i,passBit:a,batch:o,view3d:s}=e,c=t.count;if(c===0)return;r.clear();let l=t.indices,u=t.items,d=u[l[0]],f=d._passCache[a],p=d.geometry._geometryAtlasAllocation||ec,m=f.batchKey,h=p.atlas?p.atlas.geometry:d.geometry,g=f.shader,_=oe(m,f.state),v=f.topology,y=d.material,b=f.bindsMaterial,x=0,S=0,C=0,w=y,T=!1;b&&r.captureMaterialTextures(y);for(let e=1;e<c;e++){d=u[l[e]],f=d._passCache[a];let t=f.batchKey,c=d.material,E=t!==m;if(!E&&(!b||c===y))continue;let D=!E&&y._textureSetId===c._textureSetId;if(D){if(T){y=c;continue}if(r.count-C+2>16){r.count=C,x=S,T=!0;let e=u[l[S]];g=e._passCache[a].mergedShader??=this._materialSystem.compilePassShader(e.material,s.passByBit[a],s,B(e),{inputs:ut(e),form:`merged`,bind:!1,plugins:V,instanceLayout:o.instanceStoreBuffer?.layout}).shader,y=c;continue}}let O=r.next();O.geometry=h,O.shader=g,O.globalBindGroup=n,O.batchBindGroup=b?T?w._getMergedBindGroup():y._getBindGroup():void 0,O.state=_,O.topology=v,O.batchKey=m,O.textureSetId=b?w._textureSetId:0,O.merged=b&&T,r.captureGeometry(h);let k=(r.count-1)*5,A=i.ensureCapacity(r.count);A[k]=p.indexCount??(h.indexCount||h.indexBuffer.data.length),A[k+1]=e-x,A[k+2]=p.firstIndex||0,A[k+3]=p.baseVertex||0,A[k+4]=x,x=e;let ee=c!==y;y=c,D||(E&&(p=d.geometry._geometryAtlasAllocation||ec,m=t,h=p.atlas?p.atlas.geometry:d.geometry,_=oe(t,f.state),v=f.topology,b=f.bindsMaterial),g=f.shader,S=e,C=r.count,w=c,T=!1),b&&(ee||E)&&(D?r.refreshMaterialBindings(c):r.captureMaterialTextures(c))}{let e=r.next();e.geometry=h,e.shader=g,e.globalBindGroup=n,e.batchBindGroup=b?T?w._getMergedBindGroup():y._getBindGroup():void 0,e.state=_,e.topology=v,e.batchKey=m,e.textureSetId=b?w._textureSetId:0,e.merged=b&&T,r.captureGeometry(h);let t=(r.count-1)*5,a=i.ensureCapacity(r.count);a[t]=p.indexCount??(h.indexCount||h.indexBuffer.data.length),a[t+1]=c-x,a[t+2]=p.firstIndex||0,a[t+3]=p.baseVertex||0,a[t+4]=x}r.endBuild()}},nc=new Float32Array(24),rc=4e3;function ic(e,t,n,r,i){i.lastVisibilityDirtyId!==n._visibilityDirtyId&&(i.lastVisibilityDirtyId=n._visibilityDirtyId,i.direct||t.view.count<4e3?H(t,n,null,i):e.dispatch(i.indirectDrawData.drawCallsBuffer,t.gpuData.instanceBuffer.buffer,i.survivors.buffer,n.storeBuffer.buffer,r,nc,t.commandList.count,t.view.count))}function H(e,t,n,r){let i=e.gpuData.instanceBuffer.data,a=r.survivors,o=r.indirectDrawData,s=a.data,c=o.drawCalls,l=e.commandList.count,u=e.view.count,d=t.storeBuffer.visible;n!==null&&t._ensureSpheres();let f=t.storeBuffer.boundingSpheres,p=n!==null,m=p?ct(n,t.storeBuffer.data):nc,h=m[0],g=m[1],_=m[2],v=m[3],y=m[4],b=m[5],x=m[6],S=m[7],C=m[8],w=m[9],T=m[10],E=m[11],D=m[12],O=m[13],k=m[14],A=m[15],ee=m[16],te=m[17],ne=m[18],re=m[19],ie=m[20],ae=m[21],oe=m[22],j=m[23],M=!1;for(let e=0;e<l;e++){let t=c[e*5+4],n=e+1<l?c[(e+1)*5+4]:u,r=t;for(let e=t;e<n;e++){let t=i[e];if(d[t]!==0){if(p){let e=t*4,n=f[e+3];if(n>=0){let t=f[e],r=f[e+1],i=f[e+2];if(h*t+g*r+_*i+v<-n||y*t+b*r+x*i+S<-n||C*t+w*r+T*i+E<-n||D*t+O*r+k*i+A<-n||ee*t+te*r+ne*i+re<-n||ie*t+ae*r+oe*i+j<-n)continue}}s[r++]=t}}let a=r-t;c[e*5+1]!==a&&(c[e*5+1]=a,M=!0)}M&&r.countsDirtyId++,a.upload(u),r.direct||o.upload(l)}var ac=class{survivors=new ue(`survivors`);indirectDrawData=new lo(`survivorDrawCalls`);bundle=null;direct=!1;countsDirtyId=0;lastBundleCountsDirtyId=-1;lastCommandListDirtyId=-1;lastRangesDirtyId=-1;lastBundleDirtyId=-1;lastCameraBindGroup=null;lastVisibilityDirtyId=-1;sync(e,t){this.direct!==t&&(this.direct=t,this.bundle=null,this.lastVisibilityDirtyId=-1);let n=e.commandList.dirtyId,r=e.rangesDirtyId;if(this.lastCommandListDirtyId===n&&this.lastRangesDirtyId===r)return!1;let i=this.lastCommandListDirtyId===n,a=this.indirectDrawData.drawCalls,o=this.survivors.data;return this.indirectDrawData.copyCommandsFrom(e.drawData,e.commandList.count),this.survivors.ensureSize(e.view.count),(!i||this.direct||a!==this.indirectDrawData.drawCalls||o!==this.survivors.data)&&(this.bundle=null),this.lastCommandListDirtyId=n,this.lastRangesDirtyId=r,this.lastVisibilityDirtyId=-1,!0}isBundleStale(e,t){return this.lastBundleDirtyId!==e.gpuData.bundleDirtyId||this.lastCameraBindGroup!==t||this.direct&&this.lastBundleCountsDirtyId!==this.countsDirtyId}claimBundleRecorded(e,t){this.lastBundleDirtyId=e.gpuData.bundleDirtyId,this.lastCameraBindGroup=t,this.lastBundleCountsDirtyId=this.countsDirtyId}unload(){this.bundle=null,this.lastCommandListDirtyId=-1,this.lastRangesDirtyId=-1,this.lastBundleDirtyId=-1,this.lastCameraBindGroup=null,this.lastBundleCountsDirtyId=-1,this.lastVisibilityDirtyId=-1,this.survivors.unload(),this.indirectDrawData.unload()}reset(){this.unload()}destroy(){this.bundle=null,this.survivors.destroy(),this.indirectDrawData.destroy()}},U=class{_byBatch=Object.create(null);ensure(e){return this._byBatch[e.uid]??=k.get(ac)}get(e){return this._byBatch[e.uid]}removeDetached(e){for(let t in this._byBatch){let n=+t,r=!1;for(let t=0;t<e.length;t++)if(e[t].uid===n){r=!0;break}r||(k.return(this._byBatch[n]),delete this._byBatch[n])}}release(){for(let e in this._byBatch)k.return(this._byBatch[e]),delete this._byBatch[e]}},oc=new u({}),sc=class{bindGroup;_meshPipe;_view3d;_renderer;_indirectFirstInstance;_lastAtlasBufferVersion=-1;_lastMorphStoreBufferVersion=-1;_lastGeometryStoreBufferVersion=-1;_lastBatchesDirtyId=-1;_culls=Object.create(null);constructor(e,t){this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this._indirectFirstInstance=t.gpu.device.features.has(`indirect-first-instance`),this.bindGroup=ds(e)}computeBatchKey(e,t){let n=e._passCache[t];return this._renderer.pipeline.getPipelineKey(e.geometry,n.shader.gpuProgram,n.state,n.topology,n.shader._overrides??oc)}compilePassShader(e,t,n){return this._renderer.material3d.compilePassShader(e.material,n,this._view3d,B(e),{inputs:ut(e),bind:!1,plugins:V,instanceLayout:t.instanceStoreBuffer?.layout})}update(){let{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:n}=this._renderer.mesh3d;t.update(),e.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==n.bufferVersion||this._lastGeometryStoreBufferVersion!==t.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=n.bufferVersion,this._lastGeometryStoreBufferVersion=t.bufferVersion,this._meshPipe.invalidateDrawCaches());let r=this.bindGroup;r.setResource(this._meshPipe.bonePit.bufferResource,`uBonePitStorage`),r.setResource(n.bufferResource,`uMorphStorage`),r.setResource(t.bufferResource,`uGeometryStorage`);let i=this._meshPipe.batchesDirtyId;if(this._lastBatchesDirtyId!==i){this._lastBatchesDirtyId=i;let e=this._meshPipe.batches,t=this._culls;for(let n in t)t[n].removeDetached(e)}}cullResultFor(e,t){return this._culls[e]?.get(t)}releasePass(e){this._culls[e]?.release(),delete this._culls[e]}prepare(e,t){if(!e.cacheable)return;let n=this._view3d,r=this._renderer,i=this._renderer.mesh3d.batcher,a=e.passBit,o=this._culls[e.passUid]??=new U,s=E(e.mode===rn.DEPTH?`shadow`:`shaded`),c=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,l=e.cullFrustum.planesData;for(let e of this._meshPipe.batches){if(!e.renderData._worldVisible)continue;let u=e.drawLists[a];if(!u)continue;let d=u.view;if(d.count===0)continue;if(u.nextBuild(n._updateTick)){let r=u.gpuData;r.instanceBuffer.populateIds(d),i.build({renderables:d,globalBindGroup:t.globalBindGroup,commandList:u.commandList,drawData:u.drawData,passBit:a,batch:e,view3d:n}),r.instanceBuffer.upload(d.count)}u.claimDrawBuilt();let f=d.count<=s;this._checkIndirect(f);let p=o.ensure(e);p.sync(u,f);let m=et(e,!f);if(m===`off`){ic(r.compute3d,u,e,c,p);continue}if(m===`cpu`){H(u,e,l,p);continue}let h=ct(l,e.storeBuffer.data);r.compute3d.dispatch(p.indirectDrawData.drawCallsBuffer,u.gpuData.instanceBuffer.buffer,p.survivors.buffer,e.storeBuffer.buffer,c,h,u.commandList.count,d.count)}}draw(e,t){let n=this._view3d,r=this._renderer,i=r.encoder,a=this._renderer.mesh3d.batcher,o=r.gc.now,{passBit:s,cameraData:c,cacheable:l}=e,u=this._culls[e.passUid]??=new U,d=e.sort===`distance`,f=e.cullFrustum.planesData,p=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,m=E(e.mode===rn.DEPTH?`shadow`:`shaded`),h=this.bindGroup,g=0;for(let _ of this._meshPipe.batches){if(!_.renderData._worldVisible)continue;let v=_.drawLists[s];if(!v)continue;let y=v.view;if(y.count===0){if(v.claimDrawEmpty(),l){let e=u.get(_);e&&(e.bundle=null,e.claimBundleRecorded(v,c.bindGroup))}continue}let b=u.ensure(_);if(l){let t=b.bundle;t&&!b.isBundleStale(v,c.bindGroup)&&i.isBundleValid(t)||(W(h,_,b),i.beginBundle(e.mode===rn.DEPTH?`shadow cascade batch ${_.uid}`:`view3d pass ${s} batch ${_.uid}`),b.direct?v.commandList.replayDirect(i,b.indirectDrawData,c,h):v.commandList.replay(i,r.buffer,b.indirectDrawData,c,h,0,v.commandList.bodyCount),b.bundle=i.endBundle(),b.claimBundleRecorded(v,c.bindGroup))}else{let e=!0;d?(ca(y,_.storeBuffer.data,c.position),e=v.isDrawStale()||v.isOrderStale()):v.nextBuild(n._updateTick,!0);let i=v.gpuData;e&&(i.instanceBuffer.populateIds(y),a.build({renderables:y,globalBindGroup:t.globalBindGroup,commandList:v.commandList,drawData:v.drawData,passBit:s,batch:_,view3d:n}),i.instanceBuffer.upload(y.count));let o=y.count<=m;this._checkIndirect(o),b.sync(v,o),W(h,_,b);let l=et(_,!d&&!o);if(l===`gpu`){let e=ct(f,_.storeBuffer.data);r.compute3d.dispatch(b.indirectDrawData.drawCallsBuffer,i.instanceBuffer.buffer,b.survivors.buffer,_.storeBuffer.buffer,p,e,v.commandList.count,v.view.count)}else H(v,_,l===`cpu`?f:null,b)}if(v.claimDrawBuilt(),l){let e=v.commandList;e.touch(o),G[g++]=b.bundle,!b.direct&&e.count>e.bodyCount&&(W(h,_,b),e.replay(i,r.buffer,b.indirectDrawData,c,h,e.bodyCount))}else b.direct?v.commandList.replayDirect(i,b.indirectDrawData,c,h):v.commandList.replay(i,r.buffer,b.indirectDrawData,c,h)}g>0&&(i.executeBundle(G),G.length=0)}destroy(){this.bindGroup.destroy();for(let e in this._culls)this._culls[e].release();this._culls=null}_checkIndirect(e){if(!(e||this._indirectFirstInstance))throw Error(`@pixi/3d draws meshes with the WebGPU 'indirect-first-instance' feature, which this device doesn't have.`)}};function W(e,t,n){e.setResource(t.storeBuffer.bufferResource,`uRenderableStorage`),e.setResource(n.survivors.bufferResource,`uRenderableInstanceStorage`),e.setResource(t.instanceStoreBuffer?.bufferResource??I,`uInstanceStorage`)}var G=[];le.register({clear:()=>{G.length=0}});var cc=class{static extension={type:[p.WebGPUSystem],name:`mesh3d`};_morphStoreBuffer=null;_geometryDataStoreBuffer=null;_atlasPool=null;_batcher=null;_renderer;constructor(e){this._renderer=e}createMeshAdaptor(e){return new sc(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??=new ua}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??=new ra}get atlasPool(){return this._atlasPool??=da.from({rebaseIndices:!1})}get batcher(){return this._batcher??=new tc(this._renderer.material3d)}destroy(){this._morphStoreBuffer?.destroy(),this._morphStoreBuffer=null,this._geometryDataStoreBuffer?.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}},lc=`
  var<private> pos: array<vec2<f32>, 3> = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0), vec2<f32>(-1.0, 3.0), vec2<f32>(3.0, -1.0));

  struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) texCoord: vec2<f32>,
  };

  @vertex
  fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
    var output: VertexOutput;
    output.texCoord = pos[vertexIndex] * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);
    output.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
    return output;
  }

  @group(0) @binding(0) var imgSampler: sampler;
  @group(0) @binding(1) var img: texture_2d<f32>;

  @fragment
  fn fragmentMain(@location(0) texCoord: vec2<f32>) -> @location(0) vec4<f32> {
    return textureSample(img, imgSampler, texCoord);
  }
`,uc=class{static extension={type:[p.WebGPUSystem],name:`mipChain3d`};_renderer;_shaderModule=null;_sampler=null;_pipelines=Object.create(null);_cache=Object.create(null);constructor(e){this._renderer=e}contextChange(){this.destroy()}generate(e){if(e.mipLevelCount<=1)return;let t=this._renderer.gpu.device,n=this._renderer.encoder.commandEncoder,r=this._pipeline(t,e.format),{bindGroups:i,dstViews:a}=this._cache[e.uid]||this._buildCacheEntry(e);for(let e=0;e<a.length;e++){let t=n.beginRenderPass({colorAttachments:[{view:a[e],loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}]});t.setPipeline(r),t.setBindGroup(0,i[e]),t.draw(3),t.end()}}_buildCacheEntry(e){let t=this._renderer.gpu.device,n=this._pipeline(t,e.format),r=this._renderer.texture.getGpuSource(e),i=[],a=[],o=n.getBindGroupLayout(0);for(let n=1;n<e.mipLevelCount;n++)a.push(r.createView({baseMipLevel:n,mipLevelCount:1,dimension:`2d`})),i.push(t.createBindGroup({layout:o,entries:[{binding:0,resource:this._sampler},{binding:1,resource:r.createView({baseMipLevel:n-1,mipLevelCount:1,dimension:`2d`})}]}));let s={bindGroups:i,dstViews:a};return this._cache[e.uid]=s,s}_pipeline(e,t){let n=this._pipelines[t];if(n)return n;this._shaderModule||=e.createShaderModule({code:lc}),this._sampler||=e.createSampler({minFilter:`linear`});let r=e.createRenderPipeline({layout:`auto`,vertex:{module:this._shaderModule,entryPoint:`vertexMain`},fragment:{module:this._shaderModule,entryPoint:`fragmentMain`,targets:[{format:t}]}});return this._pipelines[t]=r,r}destroy(){this._shaderModule=null,this._sampler=null,this._pipelines=Object.create(null),this._cache=Object.create(null)}};function K(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function dc(e){let t=e.some(([e,t])=>e!==0||t!==0),n=[];return t&&n.push(`      let texel = 1.0 / sp.z;`),e.forEach(([e,t],r)=>{let i=e===0&&t===0?`uv`:`uv + vec2<f32>(${K(e)}, ${K(t)}) * texel`;n.push(`      ${r===0?`var s = `:`s += `}textureSampleCompareLevel(uShadowMap, uShadowSampler, ${i}, idx, d);`)}),n.push(e.length===1?`      return s;`:`      return s / ${K(e.length)};`),n.join(`
`)}function q(e){var t;return{name:`shadow:${e}`,bindings:{global:{uShadowMap:`texture_depth_2d_array`,uShadowSampler:`sampler_comparison`,uShadowData:`array<vec4<f32>, 96>`}},gpu:{header:`
    fn sampleShadowAtIndex(
      idx: i32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32,
    ) -> f32 {
      let slot = idx * 6;
      let lightSpaceMatrix = mat4x4<f32>(
        global.uShadowData[slot],
        global.uShadowData[slot + 1],
        global.uShadowData[slot + 2],
        global.uShadowData[slot + 3],
      );
      let sp = global.uShadowData[slot + 4];

      let biasedPos = worldPos + normal * (sp.y * (1.0 - NdotL));
      let lsp = lightSpaceMatrix * vec4<f32>(biasedPos, 1.0);
      let proj = lsp.xyz / lsp.w;

      let uv = proj.xy * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);

      if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0)) || proj.z < 0.0 || proj.z > 1.0) {
        return 1.0;
      }

      let d = proj.z - sp.x / lsp.w;

${dc(un[e])}
    }

    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      let baseIndex = i32(shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      let last = i32(cascadeCount) - 1;

      if (last < 1) {
        return sampleShadowAtIndex(baseIndex, worldPos, normal, NdotL);
      }

      let viewDepth = -(camera.uViewMatrix * vec4<f32>(worldPos, 1.0)).z;
      let splits = global.uShadowData[baseIndex * 6 + 5].xyz;

      let crossed = step(splits, vec3<f32>(viewDepth));
      let cascadeIndex = i32(min(dot(crossed, vec3<f32>(1.0)), f32(last)));

      let shadow = sampleShadowAtIndex(baseIndex + cascadeIndex, worldPos, normal, NdotL);

${(t=ai[e])===0?`      return shadow;`:`      if (cascadeIndex == last) {
        return shadow;
      }

      let hot = vec3<f32>(f32(cascadeIndex == 0), f32(cascadeIndex == 1), f32(cascadeIndex == 2));
      let splitFar = dot(splits, hot);
      let splitNear = dot(splits, vec3<f32>(hot.y, hot.z, 0.0));

      let band = max((splitFar - splitNear) * ${K(t)}, 1e-4);
      let blend = saturate((viewDepth - splitFar + band) / band);

      if (blend <= 0.0) {
        return shadow;
      }

      let next = sampleShadowAtIndex(baseIndex + cascadeIndex + 1, worldPos, normal, NdotL);

      return mix(shadow, next, blend);`}
    }
  `}}}var el={hard:q(`hard`),pcf:q(`pcf`),"pcf-high":q(`pcf-high`)},tl={float32:`f32`,float32x2:`vec2<f32>`,float32x3:`vec3<f32>`,float32x4:`vec4<f32>`,sint32:`i32`,sint32x2:`vec2<i32>`,sint32x3:`vec3<i32>`,sint32x4:`vec4<i32>`,uint32:`u32`,uint32x2:`vec2<u32>`,uint32x3:`vec3<u32>`,uint32x4:`vec4<u32>`,float16x2:`vec2<f32>`,float16x4:`vec4<f32>`,unorm8x2:`vec2<f32>`,unorm8x4:`vec4<f32>`,snorm8x2:`vec2<f32>`,snorm8x4:`vec4<f32>`,uint8x2:`vec2<u32>`,uint8x4:`vec4<u32>`,sint8x2:`vec2<i32>`,sint8x4:`vec4<i32>`,unorm16x2:`vec2<f32>`,unorm16x4:`vec4<f32>`,snorm16x2:`vec2<f32>`,snorm16x4:`vec4<f32>`,uint16x2:`vec2<u32>`,uint16x4:`vec4<u32>`,sint16x2:`vec2<i32>`,sint16x4:`vec4<i32>`};function nl(e){return tl[e]||(P(`[compileAttributesWgsl] Unknown vertex format: "${e}"`),`vec4<f32>`)}function rl(e){let t=Object.keys(e);if(t.length===0)return``;let n=[];n.push(`struct VertexInput {`);let r=0;for(let i of t){let t=nl(e[i]);n.push(`  @location(${r++}) ${i}: ${t},`)}return n.push(`}`),n.join(`
`)}var il={collectData(e){e.data.attributes=co(e.bits)},injectCode(e){let t=rl(e.data.attributes);return{header:t,vertexAttributesParam:t&&`input: VertexInput,`}}};function al(e,t,n){P(`[collectBindings] Binding "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function ol(e,t,n){P(`[collectBindings] Bit "${e}" binding "${t}" has invalid storage type: "${n}". Expected format: storage<StructName>`)}function sl(e,t,n){P(`[collectBindings] Bit "${e}" binding "${t}" has invalid uniform buffer type: "${n}". Expected format: uniform<StructName>`)}function cl(e,t){let n=Object.create(null);a(t).forEach(({name:e},t)=>{n[e]=function(e){return{groupIndex:e,bindingIndex:0,resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)}}(t)});let r=Object.create(null);for(let t of e)if(t.structs)for(let[e,n]of Object.entries(t.structs))e in r||(r[e]=n);for(let t of e)if(t.bindings)for(let[e,i]of Object.entries(t.bindings)){if(!i)continue;let a=e in n;for(let{name:o,spec:s,uniformGroup:c}of tt(i,e)){let i=lt(s);if(D.has(i)){if(a){let t=n[e].resources;o in t?t[o]!==i&&al(o,i,t[o]):t[o]=i}}else if(en(i)){if(a){let r=re(i);if(!r){ol(t.name,o,i);continue}let a=n[e].storages;o in a||(a[o]=r)}}else if(te(i)){if(a){let a=it(i);if(!a){sl(t.name,o,i);continue}let s=n[e].uniformBuffers;o in s?s[o]!==a&&al(o,a,s[o]):(s[o]=a,r[a]??={})}}else{let t=a?c:e,s=N(t);s in r||(r[s]={});let l=r[s];l[o]&&l[o]!==i?al(o,i,l[o]):l[o]=i,a&&(n[e].uniformGroups[t]=!0)}}}return{structs:r,bindGroups:n}}function ll(e){let{bindGroups:t}=e,n=Object.create(null);for(let e in t){let r=t[e],i=[],a=r.bindingIndex;r.uniformGroups[e]&&i.push({name:e,binding:a++,kind:`uniform`,type:N(e)});for(let e in r.resources)i.push({name:e,binding:a++,kind:`resource`,type:r.resources[e]});for(let e in r.storages)i.push({name:e,binding:a++,kind:`storage`,type:r.storages[e]});for(let e in r.uniformBuffers)i.push({name:e,binding:a++,kind:`uniform`,type:r.uniformBuffers[e]});for(let t in r.uniformGroups)t!==e&&i.push({name:t,binding:a++,kind:`uniform`,type:N(t)});n[e]={groupIndex:r.groupIndex,entries:i}}return n}function ul(e){let{structs:t,bindGroups:n}=e;for(let e in n){let{uniformBuffers:r}=n[e];for(let e in r){let n=r[e];if(Object.keys(t[n]??{}).length===0)throw Error(`[emitBindingsWgsl] Binding "${e}" is "uniform<${n}>", but no bit declares fields for a "${n}" struct.`)}}let r=[];for(let e in t){let n=t[e];r.push(`struct ${e} {`);for(let[e,t]of Object.entries(n))r.push(`  ${e}: ${t},`);r.push(`}`)}let i=ll(e);for(let e in i){let{groupIndex:t,entries:n}=i[e];for(let e of n){let n=`@group(${t}) @binding(${e.binding})`;e.kind===`uniform`?r.push(`${n} var<uniform> ${e.name}: ${e.type};`):e.kind===`resource`?r.push(`${n} var ${e.name}: ${e.type};`):r.push(`${n} var<storage, read> ${e.name}: array<${e.type}>;`)}}return r.join(`
`)}var dl={collectData(e){e.data.bindings=cl(e.bits,e.template),e.data.structs=e.data.bindings.structs},injectCode(e){return{header:ul(e.data.bindings)}}},eu=`{{fragmentWriteOutputs}}`;function tu(e,t){let n=[`struct Outputs {`];for(let t in e)n.push(`  ${t}: ${e[t]},`);n.push(`}`,``,`struct FragmentOutput {`);for(let r=0;r<t.length;r++)e[t[r]]&&n.push(`  @location(${r}) ${t[r]}: ${e[t[r]]},`);return n.push(`}`),n.join(`
`)}var nu={collectData(e){e.templateString.includes(eu)&&(e.data.outputs=O(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let n=e.outputLocations;return{header:tu(t,n),fragmentDeclareOutputs:`var outputs: Outputs;`,fragmentWriteOutputs:`return FragmentOutput(${n.filter(e=>t[e]).map(e=>`outputs.${e}`).join(`, `)});`}}};function J(e,t){return`${e}${t.charAt(0).toUpperCase()+t.slice(1)}`}function ru(e){let t=io(e);for(let e of t)if(!(e===`header`||e===`textureGetters`||e.startsWith(`vertex`)||e.startsWith(`fragment`))){let t=J(`vertex`,e),n=J(`fragment`,e);P(`[compileShader] Template slot {{${e}}} is not prefixed with "vertex" or "fragment". Did you mean {{${t}}} or {{${n}}}?`)}}var iu={collectData(e){ru(e.templateString),e.data.headers=e.bits.map(e=>e.gpu?.header).filter(e=>!!e?.trim())},injectCode(e){return{header:e.data.headers.join(`

`)}}},au=new Set([`position`,`frontFacing`,`sampleIndex`,`sampleMask`]);function ou(e){return e===`i32`||e===`u32`||e.includes(`<i32>`)||e.includes(`<u32>`)}function su(e,t,n){P(`[compileInterStageWgsl] Inter-stage variable "${e}" redefined with different type: "${n}" → "${t}". Keeping original.`)}function cu(e){let t=Object.create(null);for(let n of e)if(n.interStage)for(let[e,r]of Object.entries(n.interStage))au.has(e)||(e in t?t[e]!==r&&su(e,r,t[e]):t[e]=r);return t}function lu(e){let t=[],n=Object.keys(e);t.push(`struct VertexOutput {`),t.push(`  @builtin(position) position: vec4<f32>,`);let r=0;for(let i of n){let n=e[i],a=ou(n)?` @interpolate(flat)`:``;t.push(`  @location(${r++})${a} ${i}: ${n},`)}t.push(`}`),t.push(``),t.push(`struct FragmentInput {`),t.push(`  @builtin(position) position: vec4<f32>,`),t.push(`  @builtin(front_facing) frontFacing: bool,`),r=0;for(let i of n){let n=e[i],a=ou(n)?` @interpolate(flat)`:``;t.push(`  @location(${r++})${a} ${i}: ${n},`)}return t.push(`}`),t.join(`
`)}var uu={collectData(e){e.data.interStage=cu(e.bits)},injectCode(e){return{header:lu(e.data.interStage)}}},du={collectData(e){e.data.overrides=di(e.bits)},injectCode(e){return{header:oa(e.data.overrides)}}},ed=/\{\{(.*?)\}\}/g;function td(e){let t=new Set;for(let n of e)if(n)for(let e of n.matchAll(ed))t.add(e[1]);return t}var nd={collectData(e){e.data.vertexSlots=ei(e.bits,`gpu`,`vertex`),e.data.fragmentSlots=ei(e.bits,`gpu`,`fragment`)},injectCode(e){let t={};for(let[n,r]of Object.entries(e.data.vertexSlots))t[J(`vertex`,n)]=r.join(`
`);for(let[n,r]of Object.entries(e.data.fragmentSlots))t[J(`fragment`,n)]=r.join(`
`);{let n=e.templateString,r=t,i=io(n),a=td(Object.values(r));for(let[e,t]of Object.entries(r))t&&/\S/.test(t)&&!i.has(e)&&!a.has(e)&&P(`[compileShader] Generated code for slot {{${e}}} but template doesn't have it. Slot names are prefixed with stage: vertex.input → {{vertexInput}}, fragment.end → {{fragmentEnd}}.`)}let n=t.fragmentFetch;return t.fragmentInputParam=n?`stageInput: FragmentInput`:`input: FragmentInput`,n&&(t.fragmentFetch=`var input = stageInput;
${n}`),t}};function rd(e,t){let n=on(e),r=l(n),i=Object.create(null);for(let e of t)if(e.bindings){for(let[t,n]of Object.entries(e.bindings))if(n)for(let{name:e,spec:r}of tt(n,t))e in i||(i[e]=A(r))}for(let e of n.groups){let t=i[e.name];if(!t||t===`both`)continue;let n=r[e.group]?.find(t=>t.binding===e.binding);n&&(n.visibility=t===`vertex`?_.VERTEX:_.FRAGMENT)}return r}var id=`diagnostic(off, derivative_uniformity);
`;function Y(e){let{bits:t,template:n,extraPlugins:r=[],inputs:i={},outputLocations:a=an}=e,o=[du,dl,il,uu,nu,iu,nd],s=[...r,...o],c={bits:g(t),template:n,templateString:n.gpu,data:{},inputs:i,outputLocations:a},l=`${id}${to(c,s)}`;return{vertex:{source:l,entryPoint:`mainVertex`},fragment:{source:l,entryPoint:`mainFragment`},structs:c.data.structs||{},gpuLayout:rd(l,c.bits),bits:c.bits}}var ad={injectCode(e){let t=e.data.structs?.Material;if(!t)return{};let n=`var material = getMaterial(vMaterialIndex);`;return{textureGetters:function(e){return L({name:`getMaterial`,struct:`Material`,fields:e,base:`i32(index)`,load:e=>`textureLoad(uMaterialStorage, ${b(e)}, 0)`})}(t),vertexStoreAccess:n,fragmentStoreAccess:n}}},X={name:`global`,structs:{Light:or},bindings:{global:{uGlobalLightParams:`vec4<f32>`,uTime:`f32`,uFogColor:`vec3<f32>`,uDisplayExposure:`f32`,uFogParams:`vec3<f32>`,uExposure:`f32`,uHemisphereSky:`vec3<f32>`,uHemisphereGround:`vec3<f32>`,uHemisphereUp:`vec3<f32>`,uLightData:`array<vec4<f32>, 128>`,uShadowData:`array<vec4<f32>, 96>`,uSampler:`sampler`,uEnvironmentTexture:`texture_cube<f32>`,uBrdfLutTexture:`texture_2d<f32>`,uBrdfLutSampler:`sampler`,uShadowMap:`texture_depth_2d_array`,uShadowSampler:`sampler_comparison`,uOpaqueDepthTexture:`texture_depth_2d`,uOpaqueColorTexture:`texture_2d<f32>`,uMaterialStorage:`texture_2d<u32>`}},gpu:{header:`
const LIGHT_DIRECTIONAL: f32 = 0.0;
const LIGHT_POINT: f32 = 1.0;
const LIGHT_SPOT: f32 = 2.0;
`}};function Z(e,t){let n=e._gpuData[t.uid];if(!n){let r=oi(e._lightDataList.data,e._shadowDataList.data);t.ubo.ensureUniformGroup(r),r.buffer.autoGarbageCollect=!1;let i=new w;i.addressMode=`repeat`;let a=new w;a.compare=`less`;let s=new w;s.addressMode=`clamp-to-edge`;let l=new h({global:r,uSampler:i,uEnvironmentTexture:o.source,uBrdfLutTexture:rt.EMPTY.source,uBrdfLutSampler:s,uShadowMap:c.source,uShadowSampler:a,uOpaqueDepthTexture:at,uOpaqueColorTexture:rt.EMPTY.source,uMaterialStorage:S.source});n=new eo(r,l,{opaqueColor:{group:l,slot:`uOpaqueColorTexture`},opaqueDepth:{group:l,slot:`uOpaqueDepthTexture`},shadowMap:{group:l,slot:`uShadowMap`}}),e._gpuData[t.uid]=n}return n}function od(e,t,n){let r=`uMaterialTexture${t}, uMaterialSampler${t}`,[i,a]=n?[`, layer: i32`,`, layer`]:[``,``];return[`fn ${e}Direct(uv: vec2<f32>${i}) -> vec4<f32> {`,`  return textureSampleGrad(${r}, uv${a}, vec2<f32>(0.0), vec2<f32>(0.0));`,`}`,`fn ${e}Grad(uv: vec2<f32>${i}, ddx: vec2<f32>, ddy: vec2<f32>) -> vec4<f32> {`,`  return textureSampleGrad(${r}, uv${a}, ddx, ddy);`,`}`,`fn ${e}(uv: vec2<f32>${i}) -> vec4<f32> {`,`  return textureSample(${r}, uv${a});`,`}`]}function sd(e){return{collectData(t){t.bits.some(e=>e.name.startsWith(`materialBindings:`))||t.bits.unshift(C(t.bits,e))},injectCode(e){let t=ne(e.bits),n=e.inputs.textureUvSets,r=new Set(e.bits.flatMap(e=>Object.keys(e.interStage??{}))),i=[],a=[];for(let e=0;e<t.length;e++){let{name:o,type:s}=t[e];i.push(...od(`sample${N(o)}`,e,s===`texture_2d_array<f32>`));let c=n?.[e]===1?`vUV1`:`vUV`;r.has(c)&&a.push(`let ${o}UV = input.${c};`)}return{textureGetters:i.join(`
`),fragmentMaterial:a.join(`
  `)}}}}var cd=new tn({}),ld={direct:[ta,sd(`direct`)],merged:[ta,ad,sd(`merged`)]},ud={name:`layout`,outputs:{color:`vec4<f32>`},interStage:{vNormal:`vec3<f32>`,vUV:`vec2<f32>`,vPosition:`vec3<f32>`,vMaterialIndex:`u32`}},dd={bindGroups:[{name:`global`,ubo:!0},`camera`,`pipe`,`batch`],gpu:`


{{header}}
{{textureGetters}}
{{vertexHeader}}

@vertex
fn mainVertex(
  {{vertexAttributesParam}}
  @builtin(instance_index) instanceIndex: u32,
  @builtin(vertex_index) vertexIndex: u32
) -> VertexOutput {
  var output: VertexOutput;

  var vMaterialIndex: u32 = 0u;
  var position = vec4<f32>(0.0, 0.0, 0.0, 1.0);
  var normal = vec3<f32>(0.0, 0.0, 1.0);
  var tangent = vec3<f32>(0.0);
  var uv = vec2<f32>(0.0);
  var modelMatrix = mat4x4<f32>(
    vec4<f32>(1.0, 0.0, 0.0, 0.0),
    vec4<f32>(0.0, 1.0, 0.0, 0.0),
    vec4<f32>(0.0, 0.0, 1.0, 0.0),
    vec4<f32>(0.0, 0.0, 0.0, 1.0)
  );

  {{vertexFetch}}

  {{vertexInput}}

  {{vertexStoreAccess}}

  {{vertexDeform}}

  {{vertexBeforeTransform}}

  var worldPosition = modelMatrix * position;
  let modelMatrix3 = mat3x3<f32>(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);
  let normalScale = 1.0 / vec3<f32>(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  var worldNormal = modelMatrix3 * (normal * normalScale);
  var clipPosition = camera.uViewProjectionMatrix * worldPosition;

  {{vertexAfterTransform}}

  {{vertexEnd}}

  output.position = clipPosition;
  output.vPosition = worldPosition.xyz;
  output.vNormal = worldNormal;
  output.vUV = uv;
  output.vMaterialIndex = vMaterialIndex;

  return output;
}

@fragment
fn mainFragment({{fragmentInputParam}}) -> FragmentOutput {
  {{fragmentFetch}}
  {{fragmentDeclareOutputs}}
  var normal = normalize(input.vNormal);
  var albedo: vec3<f32> = vec3<f32>(1.0);
  var finalColor: vec3<f32>;
  var alpha: f32 = 1.0;

  let vMaterialIndex = input.vMaterialIndex;
  {{fragmentStoreAccess}}

  {{fragmentMaterial}}

  finalColor = albedo;

  {{fragmentLighting}}

  finalColor *= inputExposure(global.uExposure, global.uDisplayExposure);

  {{fragmentEnd}}

  outputs.color = vec4<f32>(finalColor * alpha, alpha);

  {{fragmentWriteOutputs}}
}
`},ef=[[_.VERTEX,`vertex`],[_.FRAGMENT,`fragment`]];function tf(t,n,r,i,a){let{maxSamplersPerShaderStage:o,maxSampledTexturesPerShaderStage:s,maxStorageBuffersPerShaderStage:c}=r;for(let[r,l]of ef){let u=0,d=0,f=0,p=0,m=0;for(let e=0;e<t.length;e++){let i=t[e];if(i)for(let t of i)t.visibility&r&&(t.texture&&(u++,e===n&&f++),t.sampler&&(d++,e===n&&p++),t.buffer&&t.buffer.type!==`uniform`&&m++)}if(m>c)throw Error(`[MaterialSystemGpu] ${i.constructor.name}'s shader binds ${m} storage buffers in the ${l} stage, but this device allows ${c} (maxStorageBuffersPerShaderStage). Remove a storage binding from its bits, or tag one that a single stage reads with that stage's \`visibility\`.`);let h=d>o;if(!h&&u<=s)continue;let g=`${d} samplers`,_=`${o} (maxSamplersPerShaderStage)`,v=`${u} sampled textures`,y=`${s} (maxSampledTexturesPerShaderStage)`,[b,x,S]=h?[g,_,`Sampled textures: ${u} of ${y}`]:[v,y,`Samplers: ${d} of ${_}`],C=e(a);throw Error(`[MaterialSystemGpu] ${i.constructor.name}'s shader binds ${b} in the ${l} stage, but this device allows ${x}. ${S}. The engine's globals take ${d-p} samplers and ${u-f} sampled textures, and the material's ${C.length} texture slots take ${p} samplers and ${f} sampled textures: ${C.join(`, `)}. Turn off a feature group or remove a texture slot.`)}}var nf=class{static extension={type:[p.WebGPUSystem],name:`material3d`};_destroyed=!1;_renderer;_shaderCache=new Map;_materialStoreBuffer=null;constructor(e){this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??=new ur({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type})}compileViewShader(e,t){let n=Y({bits:[X,ii,...e],template:t});return nn(n.bits,t),j.from({gpu:n})}compilePassShader(e,t,n,r,i={}){let{inputs:a,form:o=`direct`,bind:s=!0,plugins:c,instanceLayout:l}=i,u=this._buildPassDescriptor(e,t,n,a);if(c||(ci(r),ci(u.bitsGpu)),s){let t=this.materialStoreBuffer;t.register(e),t.update()}let d=this.compileShader(r,u,e,c,l,o);return s&&d.bindsMaterial&&(d.shader.groups[3]=o===`merged`?e._getMergedBindGroup():e._getBindGroup()),d}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,n){return j.from({gpu:Y({bits:e,template:t}),groups:n})}compileShader(e,t,n,r=[],i,o=`direct`){let s=[...e],c=``;for(let t=0;t<e.length;t++)v(e[t]),c+=`${e[t].name}|`;(t.includeGlobal??!0)&&(s.push(X),c+=`${X.name}|`),(t.includeCamera??!0)&&(s.push(ii),c+=`${ii.name}|`);let l=t.bitsGpu,u=n._materialLayoutBit,d=x(l),f=d>=0,p=!1;for(let e=0;e<l.length;e++)e===d&&s.push(u),s.push(l[e]),p||=l[e].interStage?.vUV1!==void 0;c+=t.keyGpu,i&&ao(s)&&(c+=`|inst:${i.key}`);let m=f&&p?n._textureUvSets:void 0;m&&(c+=`|uvSets:${m.join(``)}`),f&&(c+=`|${u.name}|${o}`);let h=this._shaderCache.get(c);if(!h){let e=Y({bits:s,template:t.template,extraPlugins:[...f?ld[o]:[],...r],inputs:{instanceLayout:i,textureUvSets:m},outputLocations:t.outputLocations});if(nn(e.bits,t.template),tf(e.gpuLayout,a(t.template).findIndex(e=>e.name===`batch`),this._renderer.gpu.device.limits,n,e.bits),f){let t=dt(e.bits);st(t,n),de(t,n)}h={shader:j.from({gpu:{...e,name:c},overrides:t.overrides}),bindsMaterial:f},this._shaderCache.set(c,h)}return h}_buildPassDescriptor(e,n,r,i){let a=e._passes[n.bit]?.shaderDescriptor||n.descriptor?.shaderDescriptor;if(a?.template)return a;if(a&&!n.level)throw Error(`[MaterialSystemGpu] The '${n.name}' pass draws ${e.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);let o=e.fog?r._fogBit:null,c=r._toneMappingBit,l=!!i?.color&&e.vertexColors,u=ni(e,c,!!o||l),d=e.getPrimaryDescriptor(r),p=[X,ud,u],m=p.length;i?.normal&&p.push(oo);let h=e._textureUvSets;i?.uv&&p.push(ti(i.uv)),i?.uv1&&h.includes(1)&&p.push(ro(i.uv1)),e.doubleSided&&p.push(ri),e.flatShading&&p.push(cn);let g=e.textures.normal,_=!!i?.tangent,v=!!i?.uv||!!i?.uv1&&h[e._slotByName.normal]===1;g&&g!==s&&v&&p.push(_?dn:dr),l&&p.push(ln);let y=e.lit;i?.billboardBit&&p.push(i.billboardBit);let b=i?.shapeBits;if(b)for(let e=0;e<b.length;e++)p.push(b[e]);for(let e=0;e<d.bitsGpu.length;e++){let n=d.bitsGpu[e];p.push(_?t(n):n)}e.alphaMode===`opaque`&&p.push(er),o&&p.push(o),u!==tr&&c&&p.push(e._skipsToneCurve?ce:c),y&&p.push(i?.receiveShadow!==!1&&r._hasShadows?el[r.shadowFilter]:ar,f(c!==null));let x=n.level,S=x!==void 0&&x!==`color`,C=S?void 0:d.template,w=T(p,n,!!C),E=d.overrides;if(S){let e=m;for(let t=m;t<p.length;t++)aa(p[t],x)&&(p[e++]=p[t]);p.length=e}if(a)for(let e=0;e<a.bitsGpu.length;e++)p.push(a.bitsGpu[e]);let D=e._passes[n.bit]?.extraBits;if(D)for(let e=0;e<D.length;e++)p.push(D[e]);return cd.update({bitsGpu:p,template:C??dd,overrides:{...S&&E?ea(E,p):E,...a?.overrides},outputLocations:w,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null,this._materialStoreBuffer?.destroy(),this._materialStoreBuffer=null}}},rf=class extends ir{constructor(e){let t=d();t.depthTest=!0,t.depthMask=!0,t.culling=!0,t.clockwiseFrontFace=!1,t.blend=!1,super({renderer:e.renderer,name:`shadow`,description:`Renders shadow-casting scene geometry into each light shadow map.`,bit:ie.SHADOW,shadowMapHandle:e.shadowMapHandle,level:`cutout`,descriptor:{state:t,shaderDescriptor:{bitsGpu:[cr]}}})}_applyZRangeFix=!0;prepare(e){this._bindShadowSource(e.view3d,this.renderTarget.depthStencilTexture),super.prepare(e)}render(e){let{view3d:t,lights:n}=e,r=this.pipe.renderer,i=r.pipeline,a=t._pipesByMode[this._drawOptions.mode],o=this._drawOptions,{group:s,slot:l}=this._shadowMapBinding,u=s.layout[l];s.setResourceUnwatched(c.source,u),i.setColorMask(0);for(let t of n){if(!ae(t))continue;let n=nt(t);for(let i=0;i<n;i++){let n=this._cascadeSlot(t,i);if(n.needsRender){r.renderTarget.bind({target:this.renderTarget,clear:!0,layer:t._shadowDataIndex+i}),r.ubo.updateUniformGroup(n.cameraData.uniformGroup),n.cameraData.uniformGroup.buffer.autoGarbageCollect=!1,o.passUid=n.uid,o.cameraData=n.cameraData,o.cullFrustum=n.cameraData.frustum;for(let t=0;t<a.length;t++)a[t].draw(o,e)}}this._completeShadowUpdate(t)}i.setColorMask(15),s.setResourceUnwatched(this.renderTarget.depthStencilTexture,u),e.activeTarget=null}},af=0xcccccc,of=new ee,Q=new i,$={x:0,y:0},sf=class{static extension={type:[p.WebGPUPipes],name:`view3d`};renderer;_viewport=new i;_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new ui(e)}createShadowPass(e){return new rf({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.encoder.setViewport(e)}_depthClearShader=null;_depthClearState=null;clearDepth(e){this._depthClearShader||this._buildDepthClear();let{encoder:t,pipeline:n}=this.renderer;n.setColorMask(0),t.draw({geometry:M(),shader:this._depthClearShader,state:this._depthClearState}),n.setColorMask(15)}_buildDepthClear(){let e=new n;e.depthTest=!1,e.depthMask=!0,e.culling=!1,e.blend=!1,this._depthClearState=e,this._depthClearShader=j.from({gpu:{vertex:{entryPoint:`mainVertex`,source:`
            struct VertexOutput { @builtin(position) position: vec4<f32> };

            @vertex
            fn mainVertex(@location(0) aPosition: vec2<f32>) -> VertexOutput {
              var output: VertexOutput;
              output.position = vec4<f32>(aPosition, 1.0, 1.0);
              return output;
            }
          `},fragment:{entryPoint:`mainFragment`,source:`
            @fragment
            fn mainFragment() -> @location(0) vec4<f32> {
              return vec4<f32>(0.0, 0.0, 0.0, 1.0);
            }
          `}}})}copyColor(e,t,n){let{target:r,viewport:i}=e;if(!r.colorTexture)return;this.renderer.renderTarget.finishRenderPass();let a=t.frame,o=t.source.resolution;$.x=Math.round(a.x*o),$.y=Math.round(a.y*o),this.renderer.renderTarget.copyToTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null}outputColor(e,t,n,r){e.target.colorTexture&&(this.renderer.renderTarget.finishRenderPass(),(this._colorOutputDraw??=new la(this.renderer)).draw(this,e,t,r),n.activeTarget=null)}generateMips(e,t){let n=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.finishRenderPass(),t.activeTarget=null,this.renderer.mipChain3d.generate(n)}resolveColor(){}copyDepth(e,t,n){let{target:r,viewport:i}=e;r.depthStencilTexture&&(this.renderer.renderTarget.finishRenderPass(),$.x=0,$.y=0,this.renderer.renderTarget.copyDepthTexture(r,t,Q.copyFrom(i),Q,$),n.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=Z(e,this.renderer),n=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,n.colorTexture.source.resolution),this._managedViews.track(e);let r=e.environment;r&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,`uBrdfLutTexture`);let i=this.renderer.environment3d.getPrefilteredEnvironment(r);t.globalBindGroup.getResource(`uEnvironmentTexture`)!==i&&(t.globalBindGroup.setResource(i,`uEnvironmentTexture`),e._invalidateBundleCaches());let a={view3d:e,lights:e.lights,defaultTarget:n,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!sa(e,a))return;let o=e._pipes;for(let e=0;e<o.length;e++)o[e].update?.(a);let s=this.renderer.material3d._materialStoreBuffer;s&&(s.update(),t.lastMaterialStoreBufferVersion!==s.bufferVersion&&(t.lastMaterialStoreBufferVersion=s.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(s.texture.source,`uMaterialStorage`)),this.prepareView(a),e._graph.run(a)}destroy(){this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._depthClearShader?.destroy(),this._depthClearShader=null,this._depthClearState=null)}prepareView(e){let{view3d:t,lights:n}=e;rr(t,n,Z(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,n=Z(e,this.renderer).globalUniformGroup,r=n.uniforms;if(r.uTime=performance.now()/1e3,r.uExposure=e.exposure,r.uDisplayExposure=e.exposure**(1/2.2),t){of.setValue(t.color??af),m(r.uFogColor,0,of,e.exposure);let n=r.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}n.update(),this.renderer.ubo.updateUniformGroup(n)}};se.add(ns,si,cc,uc,nf,sf);export{ns as ComputeSystemGpu,ac as CullResult,U as CullResults,I as EMPTY_BUFFER_RESOURCE,rc as GPU_VISIBILITY_MIN,nf as MaterialSystemGpu,tc as Mesh3DBatcherGpu,sc as MeshAdaptorGpu,cc as MeshSystemGpu,uc as MipChainSystemGpu,rf as ShadowRenderPassGpu,sf as View3DPipeGpu,ll as buildWgslBindingMap,cl as collectBindings,Y as compileWgslSource,ds as createMeshPipeBindGroupGpu,sd as createTexturesPluginGpu,ul as emitBindingsWgsl,L as generateWgslStructAccessor,Z as getGlobalGpuData,X as globalBitGpu,as as instanceAccessPlugin,ad as materialTextureAccessPlugin,V as meshPipePluginsGpu,R as meshPipeVertexBitGpu,B as meshShaderBitsGpu,ss as morphTargetBitGpu,cs as morphTargetNormalBitGpu,J as prefixSlotName,H as produceCpuCompaction,ic as produceVisibilityCompaction,el as shadowBitsGpu,ls as skinningBitGpu,il as wgslAttributesPlugin,dl as wgslBindingsPlugin,nu as wgslFragmentOutputsPlugin,iu as wgslHeadersPlugin,uu as wgslInterStagePlugin,du as wgslOverridesPlugin,nd as wgslStageSlotsPlugin};