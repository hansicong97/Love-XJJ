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
import{a as z}from"./chunk-A35GG5WJ.js";import{j as I,k as b}from"./chunk-U3YGOX3C.js";import{a as O,c as L}from"./chunk-EHC3BDVP.js";import{a as W}from"./chunk-TM6SYYHO.js";import{a as m}from"./chunk-VXAZXMUX.js";import{a as v}from"./chunk-GF67PEXE.js";import{f as k}from"./chunk-5XHUDY37.js";var Z=Math.cos,B=Math.sin,p=Math.sqrt,N={computePosition:function(t,n,a,r,o,s,e){let i=n.radiiSquared,l=t.nwCorner,h=t.boundingRectangle,u=l.latitude-t.granYCos*r+o*t.granXSin,g=Z(u),c=B(u),m=i.z*c,C=l.longitude+r*t.granYSin+o*t.granXCos,S=g*Z(C),d=g*B(C),X=i.x*S,w=i.y*d,Y=p(X*S+w*d+m*c);if(s.x=X/Y,s.y=w/Y,s.z=m/Y,a){let n=t.stNwCorner;k(n)?(u=n.latitude-t.stGranYCos*r+o*t.stGranXSin,C=n.longitude+r*t.stGranYSin+o*t.stGranXCos,e.x=(C-t.stWest)*t.lonScalar,e.y=(u-t.stSouth)*t.latScalar):(e.x=(C-h.west)*t.lonScalar,e.y=(u-h.south)*t.latScalar)}}},A=new b,l=new W,F=new O,j=new W,y=new z;function D(t,n,a,r,o,s,e){let i=Math.cos(n),h=r*i,u=a*i,g=Math.sin(n),c=r*g,m=a*g;y._ellipsoid=L.default,l=y.project(t,l),l=W.subtract(l,j,l);let C=b.fromRotation(n,A);l=b.multiplyByVector(C,l,l),l=W.add(l,j,l),t=y.unproject(l,t),s-=1,e-=1;let S=t.latitude,d=S+s*m,p=S-h*e,X=S-h*e+s*m,w=Math.max(S,d,p,X),Y=Math.min(S,d,p,X),O=t.longitude,f=O+s*u,_=O+e*c,I=O+e*c+s*u,M=Math.max(O,f,_,I),G=Math.min(O,f,_,I);return{north:w,south:Y,east:M,west:G,granYCos:h,granYSin:c,granXCos:u,granXSin:m,nwCorner:t}}N.computeOptions=function(t,n,a,r,o,s,e){let i=t.east,l=t.west,h=t.north,u=t.south,g=!1,c=!1;h===m.PI_OVER_TWO&&(g=!0),u===-m.PI_OVER_TWO&&(c=!0);let C,S=h-u;C=l>i?m.TWO_PI-l+i:i-l;let d=Math.ceil(C/n)+1,p=Math.ceil(S/n)+1,X=C/(d-1),w=S/(p-1),Y=I.northwest(t,s),O=I.center(t,F);(0!==a||0!==r)&&(O.longitude<Y.longitude&&(O.longitude+=m.TWO_PI),y._ellipsoid=L.default,j=y.project(O,j));let f=w,W=X,_=0,M=0,G=I.clone(t,o),P={granYCos:f,granYSin:_,granXCos:W,granXSin:M,nwCorner:Y,boundingRectangle:G,width:d,height:p,northCap:g,southCap:c};if(0!==a){let t=D(Y,a,X,w,O,d,p);if(h=t.north,u=t.south,i=t.east,l=t.west,h<-m.PI_OVER_TWO||h>m.PI_OVER_TWO||u<-m.PI_OVER_TWO||u>m.PI_OVER_TWO)throw new v("Rotated rectangle is invalid.  It crosses over either the north or south pole.");P.granYCos=t.granYCos,P.granYSin=t.granYSin,P.granXCos=t.granXCos,P.granXSin=t.granXSin,G.north=h,G.south=u,G.east=i,G.west=l}if(0!==r){a-=r;let t=I.northwest(G,e),n=D(t,a,X,w,O,d,p);P.stGranYCos=n.granYCos,P.stGranXCos=n.granXCos,P.stGranYSin=n.granYSin,P.stGranXSin=n.granXSin,P.stNwCorner=t,P.stWest=n.west,P.stSouth=n.south}return P};var st=N;export{st as a};