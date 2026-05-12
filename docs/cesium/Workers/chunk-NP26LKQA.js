/**
 * @license
 * Cesium - https://github.com/CesiumGS/cesium
 * Version 1.141.0
 *
 * Copyright 2011-2022 Cesium Contributors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Columbus View (Pat. Pend.)
 *
 * Portions licensed separately.
 * See https://github.com/CesiumGS/cesium/blob/main/LICENSE.md for full licensing details.
 */
import{h as C}from"./chunk-U3YGOX3C.js";import{a as n,b}from"./chunk-TM6SYYHO.js";import{a as w}from"./chunk-VXAZXMUX.js";var j={},q=new n,L=new n,Q=new C,G=new b;function W(t,e,r,a,o,i,l,s,y,c){let m=t+e;n.multiplyByScalar(a,Math.cos(m),q),n.multiplyByScalar(r,Math.sin(m),L),n.add(q,L,q);let u=Math.cos(t);u*=u;let w=Math.sin(t);w*=w;let h=i/Math.sqrt(l*u+o*w)/s;return C.fromAxisAngle(q,h,Q),b.fromQuaternion(Q,G),b.multiplyByVector(G,y,c),n.normalize(c,c),n.multiplyByScalar(c,s,c),c}var U=new n,Z=new n,N=new n,v=new n;j.raisePositionsToHeight=function(t,e,r){let a=e.ellipsoid,o=e.height,i=e.extrudedHeight,l=r?t.length/3*2:t.length/3,s=new Float64Array(3*l),y=t.length,c=r?y:0;for(let m=0;m<y;m+=3){let e=m+1,l=m+2,y=n.fromArray(t,m,U);a.scaleToGeodeticSurface(y,y);let u=n.clone(y,Z),w=a.geodeticSurfaceNormal(y,v),h=n.multiplyByScalar(w,o,N);n.add(y,h,y),r&&(n.multiplyByScalar(w,i,h),n.add(u,h,u),s[m+c]=u.x,s[e+c]=u.y,s[l+c]=u.z),s[m]=y.x,s[e]=y.y,s[l]=y.z}return s};var D=new n,J=new n,K=new n;j.computeEllipsePositions=function(t,e,r){let a=t.semiMinorAxis,o=t.semiMajorAxis,i=t.rotation,l=t.center,s=8*t.granularity,y=a*a,c=o*o,m=o*a,u=n.magnitude(l),h=n.normalize(l,D),x=n.cross(n.UNIT_Z,l,J);x=n.normalize(x,x);let z=n.cross(h,x,K),f=1+Math.ceil(w.PI_OVER_TWO/s),O=w.PI_OVER_TWO/(f-1),_=w.PI_OVER_TWO-f*O;_<0&&(f-=Math.ceil(Math.abs(_)/O));let p,d,M,P,T,I=f*(f+2)*2,g=e?new Array(3*I):void 0,V=0,A=U,E=Z,j=4*f*3,v=j-1,R=0,S=r?new Array(j):void 0;for(_=w.PI_OVER_TWO,A=W(_,i,z,x,y,m,c,u,h,A),e&&(g[V++]=A.x,g[V++]=A.y,g[V++]=A.z),r&&(S[v--]=A.z,S[v--]=A.y,S[v--]=A.x),_=w.PI_OVER_TWO-O,p=1;p<f+1;++p){if(A=W(_,i,z,x,y,m,c,u,h,A),E=W(Math.PI-_,i,z,x,y,m,c,u,h,E),e){for(g[V++]=A.x,g[V++]=A.y,g[V++]=A.z,M=2*p+2,d=1;d<M-1;++d)P=d/(M-1),T=n.lerp(A,E,P,N),g[V++]=T.x,g[V++]=T.y,g[V++]=T.z;g[V++]=E.x,g[V++]=E.y,g[V++]=E.z}r&&(S[v--]=A.z,S[v--]=A.y,S[v--]=A.x,S[R++]=E.x,S[R++]=E.y,S[R++]=E.z),_=w.PI_OVER_TWO-(p+1)*O}for(p=f;p>1;--p){if(_=w.PI_OVER_TWO-(p-1)*O,A=W(-_,i,z,x,y,m,c,u,h,A),E=W(_+Math.PI,i,z,x,y,m,c,u,h,E),e){for(g[V++]=A.x,g[V++]=A.y,g[V++]=A.z,M=2*(p-1)+2,d=1;d<M-1;++d)P=d/(M-1),T=n.lerp(A,E,P,N),g[V++]=T.x,g[V++]=T.y,g[V++]=T.z;g[V++]=E.x,g[V++]=E.y,g[V++]=E.z}r&&(S[v--]=A.z,S[v--]=A.y,S[v--]=A.x,S[R++]=E.x,S[R++]=E.y,S[R++]=E.z)}_=w.PI_OVER_TWO,A=W(-_,i,z,x,y,m,c,u,h,A);let q={};return e&&(g[V++]=A.x,g[V++]=A.y,g[V++]=A.z,q.positions=g,q.numPts=f),r&&(S[v--]=A.z,S[v--]=A.y,S[v--]=A.x,q.outerPositions=S),q};var tt=j;export{tt as a};