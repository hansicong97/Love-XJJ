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
import{a as f}from"./chunk-LYLRYC4L.js";import"./chunk-EARRZPMO.js";import"./chunk-IH7GXIUB.js";import{a as u}from"./chunk-XR7MN4PJ.js";import"./chunk-EYZUSGKM.js";import"./chunk-AXNBHUAG.js";import"./chunk-XU6O4MRS.js";import"./chunk-VXCJOT4W.js";import"./chunk-VBYOXOSM.js";import"./chunk-EZSKHVA2.js";import"./chunk-2ZYB3DYT.js";import"./chunk-ZY2KCIWI.js";import"./chunk-A35GG5WJ.js";import"./chunk-FC6IYMYF.js";import"./chunk-U3YGOX3C.js";import"./chunk-XZBHEBLF.js";import"./chunk-SP35IT73.js";import"./chunk-DC3K7YTH.js";import"./chunk-PQ3V63XF.js";import"./chunk-EHC3BDVP.js";import"./chunk-TM6SYYHO.js";import"./chunk-VXAZXMUX.js";import"./chunk-GF67PEXE.js";import"./chunk-5XHUDY37.js";function h(i,t){let n=f.upsampleMesh(i),o=n.vertices.buffer,u=n.indices.buffer,r=n.westIndicesSouthToNorth.buffer,e=n.southIndicesEastToWest.buffer,s=n.eastIndicesNorthToSouth.buffer,h=n.northIndicesWestToEast.buffer;return t.push(o,u,r,e,s,h),{verticesBuffer:o,indicesBuffer:u,vertexCountWithoutSkirts:n.vertexCountWithoutSkirts,indexCountWithoutSkirts:n.indexCountWithoutSkirts,encoding:n.encoding,westIndicesBuffer:r,southIndicesBuffer:e,eastIndicesBuffer:s,northIndicesBuffer:h,minimumHeight:n.minimumHeight,maximumHeight:n.maximumHeight,boundingSphere:n.boundingSphere3D,orientedBoundingBox:n.orientedBoundingBox,horizonOcclusionPoint:n.horizonOcclusionPoint}}var I=u(h);export{I as default};