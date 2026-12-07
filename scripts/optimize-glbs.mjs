import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const MODELS_DIR = path.join(ROOT_DIR, 'models');

const GLB_MAGIC = 0x46546c67; // "glTF"
const CHUNK_JSON = 0x4e4f534a; // "JSON"
const CHUNK_BIN = 0x004e4942; // "BIN\0"

const COMPONENT_BYTE_SIZE = {
  5120: 1, // BYTE
  5121: 1, // UNSIGNED_BYTE
  5122: 2, // SHORT
  5123: 2, // UNSIGNED_SHORT
  5125: 4, // UNSIGNED_INT
  5126: 4  // FLOAT
};

const TYPE_NUM_COMPONENTS = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
};

function readAccessorSlice(gltf, binBuf, accessorIdx) {
  const acc = gltf.accessors[accessorIdx];
  const bv = gltf.bufferViews[acc.bufferView];
  const compSize = COMPONENT_BYTE_SIZE[acc.componentType];
  const numComps = TYPE_NUM_COMPONENTS[acc.type];
  const elemSize = compSize * numComps;
  const stride = bv.byteStride || elemSize;
  const baseOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);

  if (stride === elemSize) {
    return {
      acc,
      bv,
      buffer: binBuf.subarray(baseOffset, baseOffset + acc.count * elemSize)
    };
  }

  // De-interleave into tightly packed buffer
  const out = Buffer.allocUnsafe(acc.count * elemSize);
  for (let i = 0; i < acc.count; i++) {
    binBuf.copy(out, i * elemSize, baseOffset + i * stride, baseOffset + i * stride + elemSize);
  }
  return { acc, bv, buffer: out };
}

function readIndicesArray(gltf, binBuf, accessorIdx) {
  const { acc, buffer } = readAccessorSlice(gltf, binBuf, accessorIdx);
  const out = new Uint32Array(acc.count);
  for (let i = 0; i < acc.count; i++) {
    if (acc.componentType === 5125) out[i] = buffer.readUInt32LE(i * 4);
    else if (acc.componentType === 5123) out[i] = buffer.readUInt16LE(i * 2);
    else if (acc.componentType === 5121) out[i] = buffer.readUInt8(i);
    else throw new Error(`Unsupported index componentType: ${acc.componentType}`);
  }
  return { acc, indices: out };
}

function optimizeGlbFile(filePath) {
  const raw = fs.readFileSync(filePath);
  if (raw.readUInt32LE(0) !== GLB_MAGIC || raw.readUInt32LE(4) !== 2) {
    throw new Error(`Invalid GLB v2 file: ${filePath}`);
  }

  let offset = 12;
  let gltf = null;
  let binBuf = Buffer.alloc(0);

  while (offset < raw.length) {
    const chunkLen = raw.readUInt32LE(offset);
    const chunkType = raw.readUInt32LE(offset + 4);
    const chunkData = raw.subarray(offset + 8, offset + 8 + chunkLen);
    if (chunkType === CHUNK_JSON) {
      gltf = JSON.parse(chunkData.toString('utf8'));
    } else if (chunkType === CHUNK_BIN) {
      binBuf = chunkData;
    }
    offset += 8 + chunkLen;
  }

  if (!gltf) throw new Error(`Missing JSON chunk in ${filePath}`);

  const newChunks = [];
  let newBinOffset = 0;
  const newBufferViews = [];
  const newAccessors = [];

  const appendBufferView = (buf, target) => {
    const padLen = (4 - (buf.length % 4)) % 4;
    const padded = padLen > 0 ? Buffer.concat([buf, Buffer.alloc(padLen)]) : buf;
    const bvIdx = newBufferViews.length;
    const bv = {
      buffer: 0,
      byteOffset: newBinOffset,
      byteLength: buf.length
    };
    if (target) bv.target = target;
    newBufferViews.push(bv);
    newChunks.push(padded);
    newBinOffset += padded.length;
    return bvIdx;
  };

  for (const mesh of gltf.meshes || []) {
    for (const prim of mesh.primitives || []) {
      const nextAttributes = {};
      let vertexCount = 0;

      for (const [attrName, accIdx] of Object.entries(prim.attributes || {})) {
        // Strip NORMAL (recomputed by morphGlbGeometryToCar) and TEXCOORD_0 (unused by materials)
        if (attrName === 'NORMAL' || attrName === 'TEXCOORD_0') {
          continue;
        }
        const { acc, bv, buffer } = readAccessorSlice(gltf, binBuf, accIdx);
        if (attrName === 'POSITION') vertexCount = acc.count;

        const newBvIdx = appendBufferView(buffer, bv.target || 34962);
        const newAcc = {
          bufferView: newBvIdx,
          byteOffset: 0,
          componentType: acc.componentType,
          count: acc.count,
          type: acc.type
        };
        if (acc.min) newAcc.min = acc.min;
        if (acc.max) newAcc.max = acc.max;
        if (acc.normalized) newAcc.normalized = acc.normalized;

        const newAccIdx = newAccessors.length;
        newAccessors.push(newAcc);
        nextAttributes[attrName] = newAccIdx;
      }

      prim.attributes = nextAttributes;

      if (prim.indices !== undefined) {
        const { acc, indices } = readIndicesArray(gltf, binBuf, prim.indices);
        const useUint16 = vertexCount > 0 && vertexCount <= 65535;
        let idxBuf;
        let componentType;
        if (useUint16) {
          componentType = 5123; // UNSIGNED_SHORT
          idxBuf = Buffer.allocUnsafe(indices.length * 2);
          for (let i = 0; i < indices.length; i++) {
            idxBuf.writeUInt16LE(indices[i], i * 2);
          }
        } else {
          componentType = 5125; // UNSIGNED_INT
          idxBuf = Buffer.allocUnsafe(indices.length * 4);
          for (let i = 0; i < indices.length; i++) {
            idxBuf.writeUInt32LE(indices[i], i * 4);
          }
        }
        const newBvIdx = appendBufferView(idxBuf, 34963);
        const newAcc = {
          bufferView: newBvIdx,
          byteOffset: 0,
          componentType,
          count: acc.count,
          type: 'SCALAR'
        };
        const newAccIdx = newAccessors.length;
        newAccessors.push(newAcc);
        prim.indices = newAccIdx;
      }
    }
  }

  gltf.bufferViews = newBufferViews;
  gltf.accessors = newAccessors;
  gltf.buffers = [{ byteLength: newBinOffset }];

  const jsonRaw = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonRaw.length % 4)) % 4;
  const jsonChunk = jsonPad > 0
    ? Buffer.concat([jsonRaw, Buffer.alloc(jsonPad, 0x20)])
    : jsonRaw;

  const binRaw = Buffer.concat(newChunks);
  const binPad = (4 - (binRaw.length % 4)) % 4;
  const binChunk = binPad > 0
    ? Buffer.concat([binRaw, Buffer.alloc(binPad, 0x00)])
    : binRaw;

  const totalLength = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
  const out = Buffer.allocUnsafe(totalLength);
  let pos = 0;
  out.writeUInt32LE(GLB_MAGIC, pos); pos += 4;
  out.writeUInt32LE(2, pos); pos += 4;
  out.writeUInt32LE(totalLength, pos); pos += 4;

  out.writeUInt32LE(jsonChunk.length, pos); pos += 4;
  out.writeUInt32LE(CHUNK_JSON, pos); pos += 4;
  jsonChunk.copy(out, pos); pos += jsonChunk.length;

  out.writeUInt32LE(binChunk.length, pos); pos += 4;
  out.writeUInt32LE(CHUNK_BIN, pos); pos += 4;
  binChunk.copy(out, pos);

  fs.writeFileSync(filePath, out);
  return { before: raw.length, after: out.length };
}

const files = fs.readdirSync(MODELS_DIR).filter((f) => f.endsWith('.glb')).sort();
let totalBefore = 0;
let totalAfter = 0;
for (const file of files) {
  const full = path.join(MODELS_DIR, file);
  const { before, after } = optimizeGlbFile(full);
  totalBefore += before;
  totalAfter += after;
  const pct = (((before - after) / before) * 100).toFixed(1);
  console.log(`${file}: ${before.toLocaleString()} -> ${after.toLocaleString()} bytes (-${pct}%)`);
}
const totalPct = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1);
console.log(`Total GLBs: ${totalBefore.toLocaleString()} -> ${totalAfter.toLocaleString()} bytes (-${totalPct}%)`);
