/*!
 * xq-admin-page v1.7.4 (https://xqkeji.cn/demo/xq-admin-page)
 * Author xqkeji.cn
 * LICENSE AGPL-3.0-only OR LicenseRef-xqkeji-commercial
 * Copyright 2026 xqkeji.cn
 */
 "use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/qrcode/lib/can-promise.js
  var require_can_promise = __commonJS({
    "node_modules/qrcode/lib/can-promise.js"(exports, module) {
      module.exports = function() {
        return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
      };
    }
  });

  // node_modules/qrcode/lib/core/utils.js
  var require_utils = __commonJS({
    "node_modules/qrcode/lib/core/utils.js"(exports) {
      var toSJISFunction;
      var CODEWORDS_COUNT = [
        0,
        // Not used
        26,
        44,
        70,
        100,
        134,
        172,
        196,
        242,
        292,
        346,
        404,
        466,
        532,
        581,
        655,
        733,
        815,
        901,
        991,
        1085,
        1156,
        1258,
        1364,
        1474,
        1588,
        1706,
        1828,
        1921,
        2051,
        2185,
        2323,
        2465,
        2611,
        2761,
        2876,
        3034,
        3196,
        3362,
        3532,
        3706
      ];
      exports.getSymbolSize = function getSymbolSize(version) {
        if (!version) throw new Error('"version" cannot be null or undefined');
        if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
        return version * 4 + 17;
      };
      exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
        return CODEWORDS_COUNT[version];
      };
      exports.getBCHDigit = function(data) {
        let digit = 0;
        while (data !== 0) {
          digit++;
          data >>>= 1;
        }
        return digit;
      };
      exports.setToSJISFunction = function setToSJISFunction(f) {
        if (typeof f !== "function") {
          throw new Error('"toSJISFunc" is not a valid function.');
        }
        toSJISFunction = f;
      };
      exports.isKanjiModeEnabled = function() {
        return typeof toSJISFunction !== "undefined";
      };
      exports.toSJIS = function toSJIS(kanji) {
        return toSJISFunction(kanji);
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-level.js
  var require_error_correction_level = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
      exports.L = { bit: 1 };
      exports.M = { bit: 0 };
      exports.Q = { bit: 3 };
      exports.H = { bit: 2 };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "l":
          case "low":
            return exports.L;
          case "m":
          case "medium":
            return exports.M;
          case "q":
          case "quartile":
            return exports.Q;
          case "h":
          case "high":
            return exports.H;
          default:
            throw new Error("Unknown EC Level: " + string);
        }
      }
      exports.isValid = function isValid(level) {
        return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
      };
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/bit-buffer.js
  var require_bit_buffer = __commonJS({
    "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
      function BitBuffer() {
        this.buffer = [];
        this.length = 0;
      }
      BitBuffer.prototype = {
        get: function(index) {
          const bufIndex = Math.floor(index / 8);
          return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
        },
        put: function(num, length) {
          for (let i = 0; i < length; i++) {
            this.putBit((num >>> length - i - 1 & 1) === 1);
          }
        },
        getLengthInBits: function() {
          return this.length;
        },
        putBit: function(bit) {
          const bufIndex = Math.floor(this.length / 8);
          if (this.buffer.length <= bufIndex) {
            this.buffer.push(0);
          }
          if (bit) {
            this.buffer[bufIndex] |= 128 >>> this.length % 8;
          }
          this.length++;
        }
      };
      module.exports = BitBuffer;
    }
  });

  // node_modules/qrcode/lib/core/bit-matrix.js
  var require_bit_matrix = __commonJS({
    "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
      function BitMatrix(size) {
        if (!size || size < 1) {
          throw new Error("BitMatrix size must be defined and greater than 0");
        }
        this.size = size;
        this.data = new Uint8Array(size * size);
        this.reservedBit = new Uint8Array(size * size);
      }
      BitMatrix.prototype.set = function(row, col, value, reserved) {
        const index = row * this.size + col;
        this.data[index] = value;
        if (reserved) this.reservedBit[index] = true;
      };
      BitMatrix.prototype.get = function(row, col) {
        return this.data[row * this.size + col];
      };
      BitMatrix.prototype.xor = function(row, col, value) {
        this.data[row * this.size + col] ^= value;
      };
      BitMatrix.prototype.isReserved = function(row, col) {
        return this.reservedBit[row * this.size + col];
      };
      module.exports = BitMatrix;
    }
  });

  // node_modules/qrcode/lib/core/alignment-pattern.js
  var require_alignment_pattern = __commonJS({
    "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      exports.getRowColCoords = function getRowColCoords(version) {
        if (version === 1) return [];
        const posCount = Math.floor(version / 7) + 2;
        const size = getSymbolSize(version);
        const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
        const positions = [size - 7];
        for (let i = 1; i < posCount - 1; i++) {
          positions[i] = positions[i - 1] - intervals;
        }
        positions.push(6);
        return positions.reverse();
      };
      exports.getPositions = function getPositions(version) {
        const coords = [];
        const pos = exports.getRowColCoords(version);
        const posLength = pos.length;
        for (let i = 0; i < posLength; i++) {
          for (let j = 0; j < posLength; j++) {
            if (i === 0 && j === 0 || // top-left
            i === 0 && j === posLength - 1 || // bottom-left
            i === posLength - 1 && j === 0) {
              continue;
            }
            coords.push([pos[i], pos[j]]);
          }
        }
        return coords;
      };
    }
  });

  // node_modules/qrcode/lib/core/finder-pattern.js
  var require_finder_pattern = __commonJS({
    "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      var FINDER_PATTERN_SIZE = 7;
      exports.getPositions = function getPositions(version) {
        const size = getSymbolSize(version);
        return [
          // top-left
          [0, 0],
          // top-right
          [size - FINDER_PATTERN_SIZE, 0],
          // bottom-left
          [0, size - FINDER_PATTERN_SIZE]
        ];
      };
    }
  });

  // node_modules/qrcode/lib/core/mask-pattern.js
  var require_mask_pattern = __commonJS({
    "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
      exports.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };
      var PenaltyScores = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
      };
      exports.isValid = function isValid(mask2) {
        return mask2 != null && mask2 !== "" && !isNaN(mask2) && mask2 >= 0 && mask2 <= 7;
      };
      exports.from = function from(value) {
        return exports.isValid(value) ? parseInt(value, 10) : void 0;
      };
      exports.getPenaltyN1 = function getPenaltyN1(data) {
        const size = data.size;
        let points = 0;
        let sameCountCol = 0;
        let sameCountRow = 0;
        let lastCol = null;
        let lastRow = null;
        for (let row = 0; row < size; row++) {
          sameCountCol = sameCountRow = 0;
          lastCol = lastRow = null;
          for (let col = 0; col < size; col++) {
            let module2 = data.get(row, col);
            if (module2 === lastCol) {
              sameCountCol++;
            } else {
              if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
              lastCol = module2;
              sameCountCol = 1;
            }
            module2 = data.get(col, row);
            if (module2 === lastRow) {
              sameCountRow++;
            } else {
              if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
              lastRow = module2;
              sameCountRow = 1;
            }
          }
          if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
          if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
        }
        return points;
      };
      exports.getPenaltyN2 = function getPenaltyN2(data) {
        const size = data.size;
        let points = 0;
        for (let row = 0; row < size - 1; row++) {
          for (let col = 0; col < size - 1; col++) {
            const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
            if (last === 4 || last === 0) points++;
          }
        }
        return points * PenaltyScores.N2;
      };
      exports.getPenaltyN3 = function getPenaltyN3(data) {
        const size = data.size;
        let points = 0;
        let bitsCol = 0;
        let bitsRow = 0;
        for (let row = 0; row < size; row++) {
          bitsCol = bitsRow = 0;
          for (let col = 0; col < size; col++) {
            bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
            if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
            bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
            if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
          }
        }
        return points * PenaltyScores.N3;
      };
      exports.getPenaltyN4 = function getPenaltyN4(data) {
        let darkCount = 0;
        const modulesCount = data.data.length;
        for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
        const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
        return k * PenaltyScores.N4;
      };
      function getMaskAt(maskPattern, i, j) {
        switch (maskPattern) {
          case exports.Patterns.PATTERN000:
            return (i + j) % 2 === 0;
          case exports.Patterns.PATTERN001:
            return i % 2 === 0;
          case exports.Patterns.PATTERN010:
            return j % 3 === 0;
          case exports.Patterns.PATTERN011:
            return (i + j) % 3 === 0;
          case exports.Patterns.PATTERN100:
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
          case exports.Patterns.PATTERN101:
            return i * j % 2 + i * j % 3 === 0;
          case exports.Patterns.PATTERN110:
            return (i * j % 2 + i * j % 3) % 2 === 0;
          case exports.Patterns.PATTERN111:
            return (i * j % 3 + (i + j) % 2) % 2 === 0;
          default:
            throw new Error("bad maskPattern:" + maskPattern);
        }
      }
      exports.applyMask = function applyMask(pattern, data) {
        const size = data.size;
        for (let col = 0; col < size; col++) {
          for (let row = 0; row < size; row++) {
            if (data.isReserved(row, col)) continue;
            data.xor(row, col, getMaskAt(pattern, row, col));
          }
        }
      };
      exports.getBestMask = function getBestMask(data, setupFormatFunc) {
        const numPatterns = Object.keys(exports.Patterns).length;
        let bestPattern = 0;
        let lowerPenalty = Infinity;
        for (let p = 0; p < numPatterns; p++) {
          setupFormatFunc(p);
          exports.applyMask(p, data);
          const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
          exports.applyMask(p, data);
          if (penalty < lowerPenalty) {
            lowerPenalty = penalty;
            bestPattern = p;
          }
        }
        return bestPattern;
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-code.js
  var require_error_correction_code = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
      var ECLevel = require_error_correction_level();
      var EC_BLOCKS_TABLE = [
        // L  M  Q  H
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        1,
        2,
        2,
        4,
        1,
        2,
        4,
        4,
        2,
        4,
        4,
        4,
        2,
        4,
        6,
        5,
        2,
        4,
        6,
        6,
        2,
        5,
        8,
        8,
        4,
        5,
        8,
        8,
        4,
        5,
        8,
        11,
        4,
        8,
        10,
        11,
        4,
        9,
        12,
        16,
        4,
        9,
        16,
        16,
        6,
        10,
        12,
        18,
        6,
        10,
        17,
        16,
        6,
        11,
        16,
        19,
        6,
        13,
        18,
        21,
        7,
        14,
        21,
        25,
        8,
        16,
        20,
        25,
        8,
        17,
        23,
        25,
        9,
        17,
        23,
        34,
        9,
        18,
        25,
        30,
        10,
        20,
        27,
        32,
        12,
        21,
        29,
        35,
        12,
        23,
        34,
        37,
        12,
        25,
        34,
        40,
        13,
        26,
        35,
        42,
        14,
        28,
        38,
        45,
        15,
        29,
        40,
        48,
        16,
        31,
        43,
        51,
        17,
        33,
        45,
        54,
        18,
        35,
        48,
        57,
        19,
        37,
        51,
        60,
        19,
        38,
        53,
        63,
        20,
        40,
        56,
        66,
        21,
        43,
        59,
        70,
        22,
        45,
        62,
        74,
        24,
        47,
        65,
        77,
        25,
        49,
        68,
        81
      ];
      var EC_CODEWORDS_TABLE = [
        // L  M  Q  H
        7,
        10,
        13,
        17,
        10,
        16,
        22,
        28,
        15,
        26,
        36,
        44,
        20,
        36,
        52,
        64,
        26,
        48,
        72,
        88,
        36,
        64,
        96,
        112,
        40,
        72,
        108,
        130,
        48,
        88,
        132,
        156,
        60,
        110,
        160,
        192,
        72,
        130,
        192,
        224,
        80,
        150,
        224,
        264,
        96,
        176,
        260,
        308,
        104,
        198,
        288,
        352,
        120,
        216,
        320,
        384,
        132,
        240,
        360,
        432,
        144,
        280,
        408,
        480,
        168,
        308,
        448,
        532,
        180,
        338,
        504,
        588,
        196,
        364,
        546,
        650,
        224,
        416,
        600,
        700,
        224,
        442,
        644,
        750,
        252,
        476,
        690,
        816,
        270,
        504,
        750,
        900,
        300,
        560,
        810,
        960,
        312,
        588,
        870,
        1050,
        336,
        644,
        952,
        1110,
        360,
        700,
        1020,
        1200,
        390,
        728,
        1050,
        1260,
        420,
        784,
        1140,
        1350,
        450,
        812,
        1200,
        1440,
        480,
        868,
        1290,
        1530,
        510,
        924,
        1350,
        1620,
        540,
        980,
        1440,
        1710,
        570,
        1036,
        1530,
        1800,
        570,
        1064,
        1590,
        1890,
        600,
        1120,
        1680,
        1980,
        630,
        1204,
        1770,
        2100,
        660,
        1260,
        1860,
        2220,
        720,
        1316,
        1950,
        2310,
        750,
        1372,
        2040,
        2430
      ];
      exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
      exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/galois-field.js
  var require_galois_field = __commonJS({
    "node_modules/qrcode/lib/core/galois-field.js"(exports) {
      var EXP_TABLE = new Uint8Array(512);
      var LOG_TABLE = new Uint8Array(256);
      (function initTables() {
        let x = 1;
        for (let i = 0; i < 255; i++) {
          EXP_TABLE[i] = x;
          LOG_TABLE[x] = i;
          x <<= 1;
          if (x & 256) {
            x ^= 285;
          }
        }
        for (let i = 255; i < 512; i++) {
          EXP_TABLE[i] = EXP_TABLE[i - 255];
        }
      })();
      exports.log = function log(n) {
        if (n < 1) throw new Error("log(" + n + ")");
        return LOG_TABLE[n];
      };
      exports.exp = function exp(n) {
        return EXP_TABLE[n];
      };
      exports.mul = function mul(x, y) {
        if (x === 0 || y === 0) return 0;
        return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
      };
    }
  });

  // node_modules/qrcode/lib/core/polynomial.js
  var require_polynomial = __commonJS({
    "node_modules/qrcode/lib/core/polynomial.js"(exports) {
      var GF = require_galois_field();
      exports.mul = function mul(p1, p2) {
        const coeff = new Uint8Array(p1.length + p2.length - 1);
        for (let i = 0; i < p1.length; i++) {
          for (let j = 0; j < p2.length; j++) {
            coeff[i + j] ^= GF.mul(p1[i], p2[j]);
          }
        }
        return coeff;
      };
      exports.mod = function mod(divident, divisor) {
        let result = new Uint8Array(divident);
        while (result.length - divisor.length >= 0) {
          const coeff = result[0];
          for (let i = 0; i < divisor.length; i++) {
            result[i] ^= GF.mul(divisor[i], coeff);
          }
          let offset2 = 0;
          while (offset2 < result.length && result[offset2] === 0) offset2++;
          result = result.slice(offset2);
        }
        return result;
      };
      exports.generateECPolynomial = function generateECPolynomial(degree) {
        let poly = new Uint8Array([1]);
        for (let i = 0; i < degree; i++) {
          poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
        }
        return poly;
      };
    }
  });

  // node_modules/qrcode/lib/core/reed-solomon-encoder.js
  var require_reed_solomon_encoder = __commonJS({
    "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
      var Polynomial = require_polynomial();
      function ReedSolomonEncoder(degree) {
        this.genPoly = void 0;
        this.degree = degree;
        if (this.degree) this.initialize(this.degree);
      }
      ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
        this.degree = degree;
        this.genPoly = Polynomial.generateECPolynomial(this.degree);
      };
      ReedSolomonEncoder.prototype.encode = function encode(data) {
        if (!this.genPoly) {
          throw new Error("Encoder not initialized");
        }
        const paddedData = new Uint8Array(data.length + this.degree);
        paddedData.set(data);
        const remainder = Polynomial.mod(paddedData, this.genPoly);
        const start = this.degree - remainder.length;
        if (start > 0) {
          const buff = new Uint8Array(this.degree);
          buff.set(remainder, start);
          return buff;
        }
        return remainder;
      };
      module.exports = ReedSolomonEncoder;
    }
  });

  // node_modules/qrcode/lib/core/version-check.js
  var require_version_check = __commonJS({
    "node_modules/qrcode/lib/core/version-check.js"(exports) {
      exports.isValid = function isValid(version) {
        return !isNaN(version) && version >= 1 && version <= 40;
      };
    }
  });

  // node_modules/qrcode/lib/core/regex.js
  var require_regex = __commonJS({
    "node_modules/qrcode/lib/core/regex.js"(exports) {
      var numeric = "[0-9]+";
      var alphanumeric = "[A-Z $%*+\\-./:]+";
      var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
      kanji = kanji.replace(/u/g, "\\u");
      var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
      exports.KANJI = new RegExp(kanji, "g");
      exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
      exports.BYTE = new RegExp(byte, "g");
      exports.NUMERIC = new RegExp(numeric, "g");
      exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
      var TEST_KANJI = new RegExp("^" + kanji + "$");
      var TEST_NUMERIC = new RegExp("^" + numeric + "$");
      var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      exports.testKanji = function testKanji(str) {
        return TEST_KANJI.test(str);
      };
      exports.testNumeric = function testNumeric(str) {
        return TEST_NUMERIC.test(str);
      };
      exports.testAlphanumeric = function testAlphanumeric(str) {
        return TEST_ALPHANUMERIC.test(str);
      };
    }
  });

  // node_modules/qrcode/lib/core/mode.js
  var require_mode = __commonJS({
    "node_modules/qrcode/lib/core/mode.js"(exports) {
      var VersionCheck = require_version_check();
      var Regex = require_regex();
      exports.NUMERIC = {
        id: "Numeric",
        bit: 1 << 0,
        ccBits: [10, 12, 14]
      };
      exports.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 1 << 1,
        ccBits: [9, 11, 13]
      };
      exports.BYTE = {
        id: "Byte",
        bit: 1 << 2,
        ccBits: [8, 16, 16]
      };
      exports.KANJI = {
        id: "Kanji",
        bit: 1 << 3,
        ccBits: [8, 10, 12]
      };
      exports.MIXED = {
        bit: -1
      };
      exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
        if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid version: " + version);
        }
        if (version >= 1 && version < 10) return mode.ccBits[0];
        else if (version < 27) return mode.ccBits[1];
        return mode.ccBits[2];
      };
      exports.getBestModeForData = function getBestModeForData(dataStr) {
        if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
        else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
        else if (Regex.testKanji(dataStr)) return exports.KANJI;
        else return exports.BYTE;
      };
      exports.toString = function toString(mode) {
        if (mode && mode.id) return mode.id;
        throw new Error("Invalid mode");
      };
      exports.isValid = function isValid(mode) {
        return mode && mode.bit && mode.ccBits;
      };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "numeric":
            return exports.NUMERIC;
          case "alphanumeric":
            return exports.ALPHANUMERIC;
          case "kanji":
            return exports.KANJI;
          case "byte":
            return exports.BYTE;
          default:
            throw new Error("Unknown mode: " + string);
        }
      }
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/version.js
  var require_version = __commonJS({
    "node_modules/qrcode/lib/core/version.js"(exports) {
      var Utils = require_utils();
      var ECCode = require_error_correction_code();
      var ECLevel = require_error_correction_level();
      var Mode = require_mode();
      var VersionCheck = require_version_check();
      var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      var G18_BCH = Utils.getBCHDigit(G18);
      function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      function getReservedBitsCount(mode, version) {
        return Mode.getCharCountIndicator(mode, version) + 4;
      }
      function getTotalBitsFromDataArray(segments, version) {
        let totalBits = 0;
        segments.forEach(function(data) {
          const reservedBits = getReservedBitsCount(data.mode, version);
          totalBits += reservedBits + data.getBitsLength();
        });
        return totalBits;
      }
      function getBestVersionForMixedData(segments, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          const length = getTotalBitsFromDataArray(segments, currentVersion);
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      exports.from = function from(value, defaultValue) {
        if (VersionCheck.isValid(value)) {
          return parseInt(value, 10);
        }
        return defaultValue;
      };
      exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid QR Code version");
        }
        if (typeof mode === "undefined") mode = Mode.BYTE;
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (mode === Mode.MIXED) return dataTotalCodewordsBits;
        const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
        switch (mode) {
          case Mode.NUMERIC:
            return Math.floor(usableBits / 10 * 3);
          case Mode.ALPHANUMERIC:
            return Math.floor(usableBits / 11 * 2);
          case Mode.KANJI:
            return Math.floor(usableBits / 13);
          case Mode.BYTE:
          default:
            return Math.floor(usableBits / 8);
        }
      };
      exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
        let seg;
        const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
        if (Array.isArray(data)) {
          if (data.length > 1) {
            return getBestVersionForMixedData(data, ecl);
          }
          if (data.length === 0) {
            return 1;
          }
          seg = data[0];
        } else {
          seg = data;
        }
        return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
      };
      exports.getEncodedBits = function getEncodedBits(version) {
        if (!VersionCheck.isValid(version) || version < 7) {
          throw new Error("Invalid QR Code version");
        }
        let d = version << 12;
        while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
          d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
        }
        return version << 12 | d;
      };
    }
  });

  // node_modules/qrcode/lib/core/format-info.js
  var require_format_info = __commonJS({
    "node_modules/qrcode/lib/core/format-info.js"(exports) {
      var Utils = require_utils();
      var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      var G15_BCH = Utils.getBCHDigit(G15);
      exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask2) {
        const data = errorCorrectionLevel.bit << 3 | mask2;
        let d = data << 10;
        while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
          d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
        }
        return (data << 10 | d) ^ G15_MASK;
      };
    }
  });

  // node_modules/qrcode/lib/core/numeric-data.js
  var require_numeric_data = __commonJS({
    "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
      var Mode = require_mode();
      function NumericData(data) {
        this.mode = Mode.NUMERIC;
        this.data = data.toString();
      }
      NumericData.getBitsLength = function getBitsLength(length) {
        return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
      };
      NumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      NumericData.prototype.getBitsLength = function getBitsLength() {
        return NumericData.getBitsLength(this.data.length);
      };
      NumericData.prototype.write = function write(bitBuffer) {
        let i, group, value;
        for (i = 0; i + 3 <= this.data.length; i += 3) {
          group = this.data.substr(i, 3);
          value = parseInt(group, 10);
          bitBuffer.put(value, 10);
        }
        const remainingNum = this.data.length - i;
        if (remainingNum > 0) {
          group = this.data.substr(i);
          value = parseInt(group, 10);
          bitBuffer.put(value, remainingNum * 3 + 1);
        }
      };
      module.exports = NumericData;
    }
  });

  // node_modules/qrcode/lib/core/alphanumeric-data.js
  var require_alphanumeric_data = __commonJS({
    "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
      var Mode = require_mode();
      var ALPHA_NUM_CHARS = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":"
      ];
      function AlphanumericData(data) {
        this.mode = Mode.ALPHANUMERIC;
        this.data = data;
      }
      AlphanumericData.getBitsLength = function getBitsLength(length) {
        return 11 * Math.floor(length / 2) + 6 * (length % 2);
      };
      AlphanumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      AlphanumericData.prototype.getBitsLength = function getBitsLength() {
        return AlphanumericData.getBitsLength(this.data.length);
      };
      AlphanumericData.prototype.write = function write(bitBuffer) {
        let i;
        for (i = 0; i + 2 <= this.data.length; i += 2) {
          let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
          value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
          bitBuffer.put(value, 11);
        }
        if (this.data.length % 2) {
          bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
        }
      };
      module.exports = AlphanumericData;
    }
  });

  // node_modules/qrcode/lib/core/byte-data.js
  var require_byte_data = __commonJS({
    "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
      var Mode = require_mode();
      function ByteData(data) {
        this.mode = Mode.BYTE;
        if (typeof data === "string") {
          this.data = new TextEncoder().encode(data);
        } else {
          this.data = new Uint8Array(data);
        }
      }
      ByteData.getBitsLength = function getBitsLength(length) {
        return length * 8;
      };
      ByteData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      ByteData.prototype.getBitsLength = function getBitsLength() {
        return ByteData.getBitsLength(this.data.length);
      };
      ByteData.prototype.write = function(bitBuffer) {
        for (let i = 0, l = this.data.length; i < l; i++) {
          bitBuffer.put(this.data[i], 8);
        }
      };
      module.exports = ByteData;
    }
  });

  // node_modules/qrcode/lib/core/kanji-data.js
  var require_kanji_data = __commonJS({
    "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
      var Mode = require_mode();
      var Utils = require_utils();
      function KanjiData(data) {
        this.mode = Mode.KANJI;
        this.data = data;
      }
      KanjiData.getBitsLength = function getBitsLength(length) {
        return length * 13;
      };
      KanjiData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      KanjiData.prototype.getBitsLength = function getBitsLength() {
        return KanjiData.getBitsLength(this.data.length);
      };
      KanjiData.prototype.write = function(bitBuffer) {
        let i;
        for (i = 0; i < this.data.length; i++) {
          let value = Utils.toSJIS(this.data[i]);
          if (value >= 33088 && value <= 40956) {
            value -= 33088;
          } else if (value >= 57408 && value <= 60351) {
            value -= 49472;
          } else {
            throw new Error(
              "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
            );
          }
          value = (value >>> 8 & 255) * 192 + (value & 255);
          bitBuffer.put(value, 13);
        }
      };
      module.exports = KanjiData;
    }
  });

  // node_modules/dijkstrajs/dijkstra.js
  var require_dijkstra = __commonJS({
    "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
      "use strict";
      var dijkstra = {
        single_source_shortest_paths: function(graph, s, d) {
          var predecessors = {};
          var costs = {};
          costs[s] = 0;
          var open = dijkstra.PriorityQueue.make();
          open.push(s, 0);
          var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
          while (!open.empty()) {
            closest = open.pop();
            u = closest.value;
            cost_of_s_to_u = closest.cost;
            adjacent_nodes = graph[u] || {};
            for (v in adjacent_nodes) {
              if (adjacent_nodes.hasOwnProperty(v)) {
                cost_of_e = adjacent_nodes[v];
                cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
                cost_of_s_to_v = costs[v];
                first_visit = typeof costs[v] === "undefined";
                if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                  costs[v] = cost_of_s_to_u_plus_cost_of_e;
                  open.push(v, cost_of_s_to_u_plus_cost_of_e);
                  predecessors[v] = u;
                }
              }
            }
          }
          if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
            var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
            throw new Error(msg);
          }
          return predecessors;
        },
        extract_shortest_path_from_predecessor_list: function(predecessors, d) {
          var nodes = [];
          var u = d;
          var predecessor;
          while (u) {
            nodes.push(u);
            predecessor = predecessors[u];
            u = predecessors[u];
          }
          nodes.reverse();
          return nodes;
        },
        find_path: function(graph, s, d) {
          var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
          return dijkstra.extract_shortest_path_from_predecessor_list(
            predecessors,
            d
          );
        },
        /**
         * A very naive priority queue implementation.
         */
        PriorityQueue: {
          make: function(opts) {
            var T = dijkstra.PriorityQueue, t = {}, key;
            opts = opts || {};
            for (key in T) {
              if (T.hasOwnProperty(key)) {
                t[key] = T[key];
              }
            }
            t.queue = [];
            t.sorter = opts.sorter || T.default_sorter;
            return t;
          },
          default_sorter: function(a, b) {
            return a.cost - b.cost;
          },
          /**
           * Add a new item to the queue and ensure the highest priority element
           * is at the front of the queue.
           */
          push: function(value, cost) {
            var item = { value, cost };
            this.queue.push(item);
            this.queue.sort(this.sorter);
          },
          /**
           * Return the highest priority element in the queue.
           */
          pop: function() {
            return this.queue.shift();
          },
          empty: function() {
            return this.queue.length === 0;
          }
        }
      };
      if (typeof module !== "undefined") {
        module.exports = dijkstra;
      }
    }
  });

  // node_modules/qrcode/lib/core/segments.js
  var require_segments = __commonJS({
    "node_modules/qrcode/lib/core/segments.js"(exports) {
      var Mode = require_mode();
      var NumericData = require_numeric_data();
      var AlphanumericData = require_alphanumeric_data();
      var ByteData = require_byte_data();
      var KanjiData = require_kanji_data();
      var Regex = require_regex();
      var Utils = require_utils();
      var dijkstra = require_dijkstra();
      function getStringByteLength(str) {
        return unescape(encodeURIComponent(str)).length;
      }
      function getSegments(regex, mode, str) {
        const segments = [];
        let result;
        while ((result = regex.exec(str)) !== null) {
          segments.push({
            data: result[0],
            index: result.index,
            mode,
            length: result[0].length
          });
        }
        return segments;
      }
      function getSegmentsFromString(dataStr) {
        const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
        const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
        let byteSegs;
        let kanjiSegs;
        if (Utils.isKanjiModeEnabled()) {
          byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
          kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
        } else {
          byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
          kanjiSegs = [];
        }
        const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
        return segs.sort(function(s1, s2) {
          return s1.index - s2.index;
        }).map(function(obj) {
          return {
            data: obj.data,
            mode: obj.mode,
            length: obj.length
          };
        });
      }
      function getSegmentBitsLength(length, mode) {
        switch (mode) {
          case Mode.NUMERIC:
            return NumericData.getBitsLength(length);
          case Mode.ALPHANUMERIC:
            return AlphanumericData.getBitsLength(length);
          case Mode.KANJI:
            return KanjiData.getBitsLength(length);
          case Mode.BYTE:
            return ByteData.getBitsLength(length);
        }
      }
      function mergeSegments(segs) {
        return segs.reduce(function(acc, curr) {
          const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
          if (prevSeg && prevSeg.mode === curr.mode) {
            acc[acc.length - 1].data += curr.data;
            return acc;
          }
          acc.push(curr);
          return acc;
        }, []);
      }
      function buildNodes(segs) {
        const nodes = [];
        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          switch (seg.mode) {
            case Mode.NUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.ALPHANUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.KANJI:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
              break;
            case Mode.BYTE:
              nodes.push([
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
          }
        }
        return nodes;
      }
      function buildGraph(nodes, version) {
        const table2 = {};
        const graph = { start: {} };
        let prevNodeIds = ["start"];
        for (let i = 0; i < nodes.length; i++) {
          const nodeGroup = nodes[i];
          const currentNodeIds = [];
          for (let j = 0; j < nodeGroup.length; j++) {
            const node = nodeGroup[j];
            const key = "" + i + j;
            currentNodeIds.push(key);
            table2[key] = { node, lastCount: 0 };
            graph[key] = {};
            for (let n = 0; n < prevNodeIds.length; n++) {
              const prevNodeId = prevNodeIds[n];
              if (table2[prevNodeId] && table2[prevNodeId].node.mode === node.mode) {
                graph[prevNodeId][key] = getSegmentBitsLength(table2[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table2[prevNodeId].lastCount, node.mode);
                table2[prevNodeId].lastCount += node.length;
              } else {
                if (table2[prevNodeId]) table2[prevNodeId].lastCount = node.length;
                graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
              }
            }
          }
          prevNodeIds = currentNodeIds;
        }
        for (let n = 0; n < prevNodeIds.length; n++) {
          graph[prevNodeIds[n]].end = 0;
        }
        return { map: graph, table: table2 };
      }
      function buildSingleSegment(data, modesHint) {
        let mode;
        const bestMode = Mode.getBestModeForData(data);
        mode = Mode.from(modesHint, bestMode);
        if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
          throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
        }
        if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
          mode = Mode.BYTE;
        }
        switch (mode) {
          case Mode.NUMERIC:
            return new NumericData(data);
          case Mode.ALPHANUMERIC:
            return new AlphanumericData(data);
          case Mode.KANJI:
            return new KanjiData(data);
          case Mode.BYTE:
            return new ByteData(data);
        }
      }
      exports.fromArray = function fromArray(array) {
        return array.reduce(function(acc, seg) {
          if (typeof seg === "string") {
            acc.push(buildSingleSegment(seg, null));
          } else if (seg.data) {
            acc.push(buildSingleSegment(seg.data, seg.mode));
          }
          return acc;
        }, []);
      };
      exports.fromString = function fromString(data, version) {
        const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
        const nodes = buildNodes(segs);
        const graph = buildGraph(nodes, version);
        const path = dijkstra.find_path(graph.map, "start", "end");
        const optimizedSegs = [];
        for (let i = 1; i < path.length - 1; i++) {
          optimizedSegs.push(graph.table[path[i]].node);
        }
        return exports.fromArray(mergeSegments(optimizedSegs));
      };
      exports.rawSplit = function rawSplit(data) {
        return exports.fromArray(
          getSegmentsFromString(data, Utils.isKanjiModeEnabled())
        );
      };
    }
  });

  // node_modules/qrcode/lib/core/qrcode.js
  var require_qrcode = __commonJS({
    "node_modules/qrcode/lib/core/qrcode.js"(exports) {
      var Utils = require_utils();
      var ECLevel = require_error_correction_level();
      var BitBuffer = require_bit_buffer();
      var BitMatrix = require_bit_matrix();
      var AlignmentPattern = require_alignment_pattern();
      var FinderPattern = require_finder_pattern();
      var MaskPattern = require_mask_pattern();
      var ECCode = require_error_correction_code();
      var ReedSolomonEncoder = require_reed_solomon_encoder();
      var Version = require_version();
      var FormatInfo = require_format_info();
      var Mode = require_mode();
      var Segments = require_segments();
      function setupFinderPattern(matrix, version) {
        const size = matrix.size;
        const pos = FinderPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -1; r <= 7; r++) {
            if (row + r <= -1 || size <= row + r) continue;
            for (let c = -1; c <= 7; c++) {
              if (col + c <= -1 || size <= col + c) continue;
              if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupTimingPattern(matrix) {
        const size = matrix.size;
        for (let r = 8; r < size - 8; r++) {
          const value = r % 2 === 0;
          matrix.set(r, 6, value, true);
          matrix.set(6, r, value, true);
        }
      }
      function setupAlignmentPattern(matrix, version) {
        const pos = AlignmentPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
              if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupVersionInfo(matrix, version) {
        const size = matrix.size;
        const bits = Version.getEncodedBits(version);
        let row, col, mod;
        for (let i = 0; i < 18; i++) {
          row = Math.floor(i / 3);
          col = i % 3 + size - 8 - 3;
          mod = (bits >> i & 1) === 1;
          matrix.set(row, col, mod, true);
          matrix.set(col, row, mod, true);
        }
      }
      function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
        const size = matrix.size;
        const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
        let i, mod;
        for (i = 0; i < 15; i++) {
          mod = (bits >> i & 1) === 1;
          if (i < 6) {
            matrix.set(i, 8, mod, true);
          } else if (i < 8) {
            matrix.set(i + 1, 8, mod, true);
          } else {
            matrix.set(size - 15 + i, 8, mod, true);
          }
          if (i < 8) {
            matrix.set(8, size - i - 1, mod, true);
          } else if (i < 9) {
            matrix.set(8, 15 - i - 1 + 1, mod, true);
          } else {
            matrix.set(8, 15 - i - 1, mod, true);
          }
        }
        matrix.set(size - 8, 8, 1, true);
      }
      function setupData(matrix, data) {
        const size = matrix.size;
        let inc = -1;
        let row = size - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        for (let col = size - 1; col > 0; col -= 2) {
          if (col === 6) col--;
          while (true) {
            for (let c = 0; c < 2; c++) {
              if (!matrix.isReserved(row, col - c)) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) === 1;
                }
                matrix.set(row, col - c, dark);
                bitIndex--;
                if (bitIndex === -1) {
                  byteIndex++;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || size <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      }
      function createData(version, errorCorrectionLevel, segments) {
        const buffer = new BitBuffer();
        segments.forEach(function(data) {
          buffer.put(data.mode.bit, 4);
          buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
          data.write(buffer);
        });
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 !== 0) {
          buffer.putBit(0);
        }
        const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
        for (let i = 0; i < remainingByte; i++) {
          buffer.put(i % 2 ? 17 : 236, 8);
        }
        return createCodewords(buffer, version, errorCorrectionLevel);
      }
      function createCodewords(bitBuffer, version, errorCorrectionLevel) {
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewords = totalCodewords - ecTotalCodewords;
        const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
        const blocksInGroup2 = totalCodewords % ecTotalBlocks;
        const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
        const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
        const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
        const rs = new ReedSolomonEncoder(ecCount);
        let offset2 = 0;
        const dcData = new Array(ecTotalBlocks);
        const ecData = new Array(ecTotalBlocks);
        let maxDataSize = 0;
        const buffer = new Uint8Array(bitBuffer.buffer);
        for (let b = 0; b < ecTotalBlocks; b++) {
          const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
          dcData[b] = buffer.slice(offset2, offset2 + dataSize);
          ecData[b] = rs.encode(dcData[b]);
          offset2 += dataSize;
          maxDataSize = Math.max(maxDataSize, dataSize);
        }
        const data = new Uint8Array(totalCodewords);
        let index = 0;
        let i, r;
        for (i = 0; i < maxDataSize; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            if (i < dcData[r].length) {
              data[index++] = dcData[r][i];
            }
          }
        }
        for (i = 0; i < ecCount; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            data[index++] = ecData[r][i];
          }
        }
        return data;
      }
      function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
        let segments;
        if (Array.isArray(data)) {
          segments = Segments.fromArray(data);
        } else if (typeof data === "string") {
          let estimatedVersion = version;
          if (!estimatedVersion) {
            const rawSegments = Segments.rawSplit(data);
            estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
          }
          segments = Segments.fromString(data, estimatedVersion || 40);
        } else {
          throw new Error("Invalid data");
        }
        const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
        if (!bestVersion) {
          throw new Error("The amount of data is too big to be stored in a QR Code");
        }
        if (!version) {
          version = bestVersion;
        } else if (version < bestVersion) {
          throw new Error(
            "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
          );
        }
        const dataBits = createData(version, errorCorrectionLevel, segments);
        const moduleCount = Utils.getSymbolSize(version);
        const modules = new BitMatrix(moduleCount);
        setupFinderPattern(modules, version);
        setupTimingPattern(modules);
        setupAlignmentPattern(modules, version);
        setupFormatInfo(modules, errorCorrectionLevel, 0);
        if (version >= 7) {
          setupVersionInfo(modules, version);
        }
        setupData(modules, dataBits);
        if (isNaN(maskPattern)) {
          maskPattern = MaskPattern.getBestMask(
            modules,
            setupFormatInfo.bind(null, modules, errorCorrectionLevel)
          );
        }
        MaskPattern.applyMask(maskPattern, modules);
        setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
        return {
          modules,
          version,
          errorCorrectionLevel,
          maskPattern,
          segments
        };
      }
      exports.create = function create(data, options) {
        if (typeof data === "undefined" || data === "") {
          throw new Error("No input text");
        }
        let errorCorrectionLevel = ECLevel.M;
        let version;
        let mask2;
        if (typeof options !== "undefined") {
          errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
          version = Version.from(options.version);
          mask2 = MaskPattern.from(options.maskPattern);
          if (options.toSJISFunc) {
            Utils.setToSJISFunction(options.toSJISFunc);
          }
        }
        return createSymbol(data, version, errorCorrectionLevel, mask2);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/utils.js
  var require_utils2 = __commonJS({
    "node_modules/qrcode/lib/renderer/utils.js"(exports) {
      function hex2rgba(hex) {
        if (typeof hex === "number") {
          hex = hex.toString();
        }
        if (typeof hex !== "string") {
          throw new Error("Color should be defined as hex string");
        }
        let hexCode = hex.slice().replace("#", "").split("");
        if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
          throw new Error("Invalid hex color: " + hex);
        }
        if (hexCode.length === 3 || hexCode.length === 4) {
          hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
            return [c, c];
          }));
        }
        if (hexCode.length === 6) hexCode.push("F", "F");
        const hexValue = parseInt(hexCode.join(""), 16);
        return {
          r: hexValue >> 24 & 255,
          g: hexValue >> 16 & 255,
          b: hexValue >> 8 & 255,
          a: hexValue & 255,
          hex: "#" + hexCode.slice(0, 6).join("")
        };
      }
      exports.getOptions = function getOptions(options) {
        if (!options) options = {};
        if (!options.color) options.color = {};
        const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
        const width = options.width && options.width >= 21 ? options.width : void 0;
        const scale = options.scale || 4;
        return {
          width,
          scale: width ? 4 : scale,
          margin,
          color: {
            dark: hex2rgba(options.color.dark || "#000000ff"),
            light: hex2rgba(options.color.light || "#ffffffff")
          },
          type: options.type,
          rendererOpts: options.rendererOpts || {}
        };
      };
      exports.getScale = function getScale(qrSize, opts) {
        return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
      };
      exports.getImageWidth = function getImageWidth(qrSize, opts) {
        const scale = exports.getScale(qrSize, opts);
        return Math.floor((qrSize + opts.margin * 2) * scale);
      };
      exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
        const size = qr.modules.size;
        const data = qr.modules.data;
        const scale = exports.getScale(size, opts);
        const symbolSize = Math.floor((size + opts.margin * 2) * scale);
        const scaledMargin = opts.margin * scale;
        const palette = [opts.color.light, opts.color.dark];
        for (let i = 0; i < symbolSize; i++) {
          for (let j = 0; j < symbolSize; j++) {
            let posDst = (i * symbolSize + j) * 4;
            let pxColor = opts.color.light;
            if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
              const iSrc = Math.floor((i - scaledMargin) / scale);
              const jSrc = Math.floor((j - scaledMargin) / scale);
              pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
            }
            imgData[posDst++] = pxColor.r;
            imgData[posDst++] = pxColor.g;
            imgData[posDst++] = pxColor.b;
            imgData[posDst] = pxColor.a;
          }
        }
      };
    }
  });

  // node_modules/qrcode/lib/renderer/canvas.js
  var require_canvas = __commonJS({
    "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
      var Utils = require_utils2();
      function clearCanvas(ctx, canvas, size) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!canvas.style) canvas.style = {};
        canvas.height = size;
        canvas.width = size;
        canvas.style.height = size + "px";
        canvas.style.width = size + "px";
      }
      function getCanvasElement() {
        try {
          return document.createElement("canvas");
        } catch (e) {
          throw new Error("You need to specify a canvas element");
        }
      }
      exports.render = function render(qrData, canvas, options) {
        let opts = options;
        let canvasEl = canvas;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!canvas) {
          canvasEl = getCanvasElement();
        }
        opts = Utils.getOptions(opts);
        const size = Utils.getImageWidth(qrData.modules.size, opts);
        const ctx = canvasEl.getContext("2d");
        const image = ctx.createImageData(size, size);
        Utils.qrToImageData(image.data, qrData, opts);
        clearCanvas(ctx, canvasEl, size);
        ctx.putImageData(image, 0, 0);
        return canvasEl;
      };
      exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
        let opts = options;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!opts) opts = {};
        const canvasEl = exports.render(qrData, canvas, opts);
        const type = opts.type || "image/png";
        const rendererOpts = opts.rendererOpts || {};
        return canvasEl.toDataURL(type, rendererOpts.quality);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/svg-tag.js
  var require_svg_tag = __commonJS({
    "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
      var Utils = require_utils2();
      function getColorAttrib(color, attrib) {
        const alpha = color.a / 255;
        const str = attrib + '="' + color.hex + '"';
        return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
      }
      function svgCmd(cmd, x, y) {
        let str = cmd + x;
        if (typeof y !== "undefined") str += " " + y;
        return str;
      }
      function qrToPath(data, size, margin) {
        let path = "";
        let moveBy = 0;
        let newRow = false;
        let lineLength = 0;
        for (let i = 0; i < data.length; i++) {
          const col = Math.floor(i % size);
          const row = Math.floor(i / size);
          if (!col && !newRow) newRow = true;
          if (data[i]) {
            lineLength++;
            if (!(i > 0 && col > 0 && data[i - 1])) {
              path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
              moveBy = 0;
              newRow = false;
            }
            if (!(col + 1 < size && data[i + 1])) {
              path += svgCmd("h", lineLength);
              lineLength = 0;
            }
          } else {
            moveBy++;
          }
        }
        return path;
      }
      exports.render = function render(qrData, options, cb) {
        const opts = Utils.getOptions(options);
        const size = qrData.modules.size;
        const data = qrData.modules.data;
        const qrcodesize = size + opts.margin * 2;
        const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
        const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
        const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
        const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
        const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
        if (typeof cb === "function") {
          cb(null, svgTag);
        }
        return svgTag;
      };
    }
  });

  // node_modules/qrcode/lib/browser.js
  var require_browser = __commonJS({
    "node_modules/qrcode/lib/browser.js"(exports) {
      var canPromise = require_can_promise();
      var QRCode2 = require_qrcode();
      var CanvasRenderer = require_canvas();
      var SvgRenderer = require_svg_tag();
      function renderCanvas(renderFunc, canvas, text, opts, cb) {
        const args = [].slice.call(arguments, 1);
        const argsNum = args.length;
        const isLastArgCb = typeof args[argsNum - 1] === "function";
        if (!isLastArgCb && !canPromise()) {
          throw new Error("Callback required as last argument");
        }
        if (isLastArgCb) {
          if (argsNum < 2) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 2) {
            cb = text;
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 3) {
            if (canvas.getContext && typeof cb === "undefined") {
              cb = opts;
              opts = void 0;
            } else {
              cb = opts;
              opts = text;
              text = canvas;
              canvas = void 0;
            }
          }
        } else {
          if (argsNum < 1) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 1) {
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 2 && !canvas.getContext) {
            opts = text;
            text = canvas;
            canvas = void 0;
          }
          return new Promise(function(resolve, reject) {
            try {
              const data = QRCode2.create(text, opts);
              resolve(renderFunc(data, canvas, opts));
            } catch (e) {
              reject(e);
            }
          });
        }
        try {
          const data = QRCode2.create(text, opts);
          cb(null, renderFunc(data, canvas, opts));
        } catch (e) {
          cb(e);
        }
      }
      exports.create = QRCode2.create;
      exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
      exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
      exports.toString = renderCanvas.bind(null, function(data, _, opts) {
        return SvgRenderer.render(data, opts);
      });
    }
  });

  // src/ts/xq-option.ts
  var DEFAULT_OPTIONS = {
    tableClass: ".xq-table",
    orderClass: ".xq-order",
    orderAscClass: ".xq-order-asc",
    orderDescClass: ".xq-order-desc",
    dragClass: ".xq-drag",
    checkAllClass: ".xq-table .xq-check-all",
    addBtnClass: ".xq-table .xq-add",
    editBtnClass: ".xq-edit",
    viewBtnClass: ".xq-view",
    deleteBtnClass: ".xq-delete",
    exportBtnClass: ".xq-export",
    copyBtnClass: ".xq-copy",
    batchBtnClass: ".xq-batch",
    backPageClass: ".xq-backpage",
    authTableClass: ".xq-auth-table",
    authCheckTableClass: ".xq-auth-check-table",
    authCheckRowClass: ".xq-auth-check-row",
    scopeWrapClass: ".xq-scope-wrap",
    pageSizeId: "#xq-page-size"
  };
  var tablelistOptions = {};
  var setOption = (options = {}) => {
    tablelistOptions = Object.assign({}, DEFAULT_OPTIONS);
    if (options) {
      for (const option in options) {
        if (Object.hasOwn(tablelistOptions, option)) {
          tablelistOptions[option] = options[option];
        }
      }
    }
  };
  var getOption = (key) => {
    if (key in tablelistOptions) {
      return tablelistOptions[key];
    }
    const tableClass = tablelistOptions["tableClass"];
    const table2 = document.querySelector(tableClass);
    if (table2.hasAttribute(key)) {
      return String(table2.getAttribute(key));
    }
    return "";
  };

  // src/ts/xq-table.ts
  var table;
  var getTable = () => {
    if (table) {
      return table;
    } else {
      const tableClass = getOption("tableClass");
      const container = document.querySelector(tableClass);
      table = container;
      return table;
    }
  };

  // node_modules/xq-util/dist/index.mjs
  var domReady = (callBack) => {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callBack);
    } else {
      callBack();
    }
  };
  var parents = (element, selector) => {
    const parents2 = [];
    let ancestor = element.parentNode;
    while (ancestor && ancestor.nodeType === Node.ELEMENT_NODE) {
      if (ancestor.matches(selector)) {
        parents2.push(ancestor);
      }
      ancestor = ancestor.parentNode;
    }
    return parents2;
  };
  var next = (element, selector) => {
    let next2 = element.nextElementSibling;
    while (next2) {
      if (next2.matches(selector)) {
        return [next2];
      }
      next2 = next2.nextElementSibling;
    }
    return [];
  };
  var append = (element, dom) => {
    const node = document.createRange().createContextualFragment(dom);
    element.append(node);
  };
  var jsonFormData = (form) => {
    const object = {};
    const formData = new FormData(form);
    for (const item of formData) {
      const top_key = item[0];
      if (top_key.includes("[")) {
        const key1 = top_key.slice(0, Math.max(0, top_key.indexOf("[")));
        const key2 = top_key.slice(top_key.indexOf("[") + 1, top_key.indexOf("]"));
        const data = {};
        data[key2] = item[1];
        if (object[key1]) {
          const tmp = object[key1];
          tmp[key2] = item[1];
          object[key1] = tmp;
        } else {
          object[key1] = data;
        }
      } else {
        object[item[0]] = item[1];
      }
    }
    return object;
  };
  var setUrlParam = (url, key, value) => {
    if (value == void 0 || value == null) {
      return url;
    }
    let re = new RegExp("([?&])" + key + "=.*?(&|$)", "i");
    let separator = url.indexOf("?") !== -1 ? "&" : "?";
    if (url.match(re)) {
      return url.replace(re, "$1" + key + "=" + value + "$2");
    } else {
      return url + separator + key + "=" + value;
    }
  };

  // src/ts/xq-add.ts
  var bindAdd = () => {
    const addBtnClass = getOption("addBtnClass");
    const add_btn = document.querySelector(addBtnClass);
    if (add_btn) {
      add_btn.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const table2 = parents(target, "table")[0];
        const pid = table2.getAttribute("pid");
        let url = target.getAttribute("xq-url");
        if (!url) {
          url = window.location.href;
          if (url.includes(".html") || url.includes("localhost") && !url.includes("localhost:80")) {
            url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
            url += "/add.html";
          } else {
            if (pid) {
              url = url.replace("/" + pid, "");
            }
            url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
            url += pid ? "/add/" + pid : "/add";
          }
        }
        window.location.href = url;
      });
    }
  };

  // node_modules/xq-confirm/dist/index.mjs
  var template = '<div id="xq-bs-modal" class="modal" tabindex="-1" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title"><i></i><span>title</span></h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body"><p>Modal content.</p></div><div class="modal-footer"></div></div></div></div>';
  var DEFAULT_OPTIONS2 = {
    id: "xq-bs-modal",
    type: "alert",
    size: "modal-sm",
    position: "modal-dialog-centered",
    template,
    title: "\u63D0\u793A\u4FE1\u606F",
    content: "\u60A8\u786E\u8BA4\u8981\u8FDB\u884C\u64CD\u4F5C\u5417?",
    icon: "info",
    confirmButton: "\u786E\u8BA4",
    cancelButton: "\u53D6\u6D88",
    confirmButtonClass: "btn-primary",
    cancelButtonClass: "btn-secondary",
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    confirm: () => {
    },
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    cancel: () => {
    },
    backgroundDismiss: true,
    autoClose: false
    // confirm|3000表示3秒后自动确认，cancel|3000表示3秒后自动取消
  };
  var confirmOptions = {};
  var setOption2 = (options = {}) => {
    confirmOptions = Object.assign({}, DEFAULT_OPTIONS2);
    if (options) {
      for (const option in options) {
        if (Object.prototype.hasOwnProperty.call(confirmOptions, option)) {
          confirmOptions[option] = options[option];
        }
      }
    }
  };
  var getOption2 = (key) => {
    if (key in confirmOptions) {
      return confirmOptions[key];
    }
    const id = confirmOptions["id"];
    const modal = document.querySelector("#" + id);
    if (modal.hasAttribute(key)) {
      return String(modal.getAttribute(key));
    }
    return "";
  };
  var ICONS = {
    info: "bi bi-info-circle-fill link-primary",
    warn: "bi bi-info-circle-fill link-warning",
    error: "bi bi-info-circle-fill link-danger"
  };
  var getIcon = (icon) => {
    if (Object.prototype.hasOwnProperty.call(ICONS, icon)) {
      return ICONS[icon];
    } else {
      return icon;
    }
  };
  var build = (options = {}) => {
    setOption2(options);
    const template3 = getOption2("template");
    append(document.body, template3);
    const id = getOption2("id");
    const xq_bs_modal = document.querySelector("#" + id);
    if (xq_bs_modal) {
      const xq_modal_dialog = xq_bs_modal.querySelector(".modal-dialog");
      const size = getOption2("size");
      const position = getOption2("position");
      xq_modal_dialog.classList.add(size);
      xq_modal_dialog.classList.add(position);
      const title_icon = xq_bs_modal.querySelector(".modal-title>i");
      const title_content = xq_bs_modal.querySelector(".modal-title>span");
      const body_content = xq_bs_modal.querySelector(".modal-body>p");
      if (title_icon) {
        const icon = getOption2("icon");
        const iconClass = getIcon(icon);
        title_icon.className = iconClass;
      }
      if (title_content) {
        const title = getOption2("title");
        title_content.innerHTML = title;
      }
      if (body_content) {
        const content = getOption2("content");
        body_content.innerHTML = content;
      }
      if (typeof bootstrap !== void 0 && typeof bootstrap.Modal !== void 0) {
        const xqModal = new bootstrap.Modal(xq_bs_modal);
        const footer = document.querySelector(".modal-footer");
        if (footer) {
          const type = getOption2("type");
          if (type !== "alert") {
            const cancelButtonClass = getOption2("cancelButtonClass");
            const cancelButton = getOption2("cancelButton");
            append(footer, '<button id="xq-bs-modal-cancel" type="button" class="btn ' + cancelButtonClass + '" data-bs-dismiss="modal">' + cancelButton + "</button>");
            const cancel = footer.querySelector("#xq-bs-modal-cancel");
            cancel?.addEventListener("click", (event) => {
              event.preventDefault();
              xqModal.hide();
              const cancel2 = getOption2("cancel");
              if (cancel2 !== null) {
                cancel2();
              }
            });
          }
          const confirmButtonClass = getOption2("confirmButtonClass");
          const confirmButton = getOption2("confirmButton");
          append(footer, '<button id="xq-bs-modal-confirm" type="button" class="btn ' + confirmButtonClass + '">' + confirmButton + "</button>");
          const confirm = footer.querySelector("#xq-bs-modal-confirm");
          confirm?.addEventListener("click", (event) => {
            event.preventDefault();
            xqModal.hide();
            const confirm2 = getOption2("confirm");
            if (confirm2 !== null) {
              confirm2();
            }
          });
        }
        xq_bs_modal.addEventListener("hidden.bs.modal", () => {
          xqModal.dispose();
          xq_bs_modal.remove();
        });
        const autoClose = getOption2("autoClose");
        if (autoClose) {
          const close = autoClose;
          if (close.indexOf("|")) {
            const closeArr = close.split("|");
            const btn = closeArr[0];
            const timer = Number.parseInt(closeArr[1], 10);
            let autoCloseInterval;
            let autoCloseBtn;
            let seconds = Math.ceil(timer / 1e3);
            const countdown = '<span class="countdown"> (' + seconds + ")</span>";
            if (btn === "confirm") {
              autoCloseBtn = footer.querySelector("#xq-bs-modal-confirm");
              append(autoCloseBtn, countdown);
            } else {
              autoCloseBtn = footer.querySelector("#xq-bs-modal-cancel");
              append(autoCloseBtn, countdown);
            }
            xq_bs_modal.addEventListener("show.bs.modal", () => {
              autoCloseInterval = setInterval(function() {
                const countdown2 = autoCloseBtn.querySelector(".countdown");
                seconds = seconds - 1;
                countdown2.innerHTML = " (" + seconds + ") ";
                if (seconds <= 0) {
                  clearInterval(autoCloseInterval);
                  autoCloseBtn.click();
                }
              }, 1e3);
            });
          }
        }
        xqModal.show();
      } else {
        console.log("error", "the bootstrap not loaded!");
      }
    }
  };
  var xqConfirm = (options = {}) => {
    build(options);
  };
  window.xqConfirm = xqConfirm;

  // src/ts/xq-edit.ts
  var bindEdit = (element) => {
    const editBtnClass = getOption("editBtnClass");
    const edit_btn = element.querySelector(editBtnClass);
    if (edit_btn) {
      edit_btn.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const table2 = getTable();
        const pid = table2?.getAttribute("pid");
        let id = element.getAttribute("id");
        id = id.replace("xq_", "");
        if (id) {
          let url = target.getAttribute("xq-url");
          if (!url) {
            url = window.location.href;
            if (url.includes(".html") || url.endsWith("/")) {
              url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
              url = url + "/edit.html?id=" + id;
            } else {
              if (pid) {
                url = url.replace("/" + pid, "");
              }
              url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
              url = url + "/edit/" + id;
            }
          }
          window.location.href = url;
        } else {
          xqConfirm({
            content: "\u627E\u4E0D\u5230tr\u7684id\u5C5E\u6027\uFF01"
          });
        }
      });
    }
  };

  // src/ts/xq-view.ts
  var bindView = (element) => {
    const viewBtnClass = getOption("viewBtnClass");
    const view_btn = element.querySelector(viewBtnClass);
    if (view_btn) {
      view_btn.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const table2 = getTable();
        const pid = table2?.getAttribute("pid");
        let id = element.getAttribute("id");
        id = id.replace("xq_", "");
        if (id) {
          let url = target.getAttribute("xq-url");
          if (!url) {
            url = window.location.href;
            if (url.includes(".html") || url.endsWith("/")) {
              url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
              url = url + "/view.html?id=" + id;
            } else {
              if (pid) {
                url = url.replace("/" + pid, "");
              }
              url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
              url = url + "/view/" + id;
            }
          }
          window.location.href = url;
        } else {
          xqConfirm({
            content: "\u627E\u4E0D\u5230tr\u7684id\u5C5E\u6027\uFF01"
          });
        }
      });
    }
  };

  // src/ts/xq-copy.ts
  var copy = (text) => {
    const el2 = document.createElement("input");
    el2.setAttribute("value", text);
    document.body.append(el2);
    el2.select();
    document.execCommand("copy");
    el2.remove();
  };
  var bindCopy = (element) => {
    const copyBtnClass = getOption("copyBtnClass");
    const copy_btn = element.querySelector(copyBtnClass);
    if (copy_btn) {
      copy_btn.addEventListener("click", () => {
        let id = element.getAttribute("id");
        id = id.replace("xq_", "");
        if (id) {
          copy(id);
          xqConfirm({
            content: "\u5DF2\u7ECF\u5C06id\u590D\u5236\u5230\u7C98\u8D34\u677F"
          });
        }
      });
    }
  };

  // src/ts/xq-delete.ts
  var bindDelete = (element) => {
    const deleteBtnClass = getOption("deleteBtnClass");
    const delete_btn = element.querySelector(deleteBtnClass);
    if (delete_btn) {
      delete_btn.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const table2 = getTable();
        const pid = table2?.getAttribute("pid");
        let id = element.getAttribute("id");
        id = id.replace("xq_", "");
        if (id) {
          let url = target.getAttribute("xq-url");
          if (!url) {
            url = window.location.href;
            if (pid) {
              url = url.replace("/" + pid, "");
            }
            url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
            url += "/delete";
          }
          xqConfirm({
            content: "\u786E\u5B9A\u8981\u5220\u9664\u5417\uFF1F",
            confirm() {
              fetch(url, {
                body: JSON.stringify({ id }),
                headers: {
                  "content-type": "application/json"
                },
                method: "POST"
              }).then(async (response) => {
                return response.json();
              }).then((data) => {
                xqConfirm({
                  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
                  content: data.message,
                  confirm() {
                    if (data.code === 200) {
                      window.location.reload();
                    }
                  }
                });
              });
            }
          });
        } else {
          xqConfirm({
            content: "\u627E\u4E0D\u5230tr\u7684id\u5C5E\u6027\uFF01"
          });
        }
      });
    }
  };

  // src/ts/xq-change.ts
  var bindChange = (element) => {
    const table2 = getTable();
    let id = element.getAttribute("id");
    id = id?.replace("xq_", "");
    const textes = element.querySelectorAll("input,select");
    for (const text of textes) {
      const elementId = text.getAttribute("id");
      if (elementId !== "id" && elementId !== "check_all") {
        text.addEventListener("change", (event) => {
          const targetElement = event.currentTarget;
          let value = null;
          value = targetElement.type === "checkbox" ? targetElement.checked : targetElement.value;
          const target_id = targetElement.getAttribute("id");
          const field = target_id?.slice(0, Math.max(0, target_id.indexOf("_")));
          const pid = table2?.getAttribute("pid");
          let xq_url = table2?.getAttribute("xq-url");
          const data = { id, field, value };
          if (!xq_url) {
            let url = window.location.href;
            if (pid) {
              url = url.replace("/" + pid, "");
            }
            url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
            url += "/change";
            xq_url = url;
          } else {
            xq_url += "/change";
          }
          fetch(xq_url, {
            body: JSON.stringify(data),
            headers: {
              "content-type": "application/json"
            },
            method: "POST"
          }).then(async (response) => {
            return response.json();
          }).then((data2) => {
            console.log(data2);
          });
        });
      }
    }
  };

  // node_modules/xq-mask/dist/index.mjs
  var template2 = '<div id="xq-bs-mask" class="modal modal-dialog-centered" tabindex="-1"  data-bs-backdrop="static" data-bs-keyboard="false"  aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-body"><div class="overlay"><i class="fa-spin bi bi-arrow-repeat"></i></div></div></div></div></div>';
  var DEFAULT_OPTIONS3 = {
    id: "xq-bs-mask",
    template: template2
  };
  var maskOptions = {};
  var setOption3 = (options = {}) => {
    maskOptions = Object.assign({}, DEFAULT_OPTIONS3);
    if (options) {
      for (const option in options) {
        if (Object.prototype.hasOwnProperty.call(maskOptions, option)) {
          maskOptions[option] = options[option];
        }
      }
    }
  };
  var getOption3 = (key) => {
    if (key in maskOptions) {
      return maskOptions[key];
    }
    const id = maskOptions["id"];
    const modal = document.querySelector("#" + id);
    if (modal.hasAttribute(key)) {
      return String(modal.getAttribute(key));
    }
    return "";
  };
  var xqMaskModal = null;
  var mask = () => {
    setOption3({});
    const template3 = getOption3("template");
    append(document.body, template3);
    const id = getOption3("id");
    const xq_bs_mask = document.querySelector("#" + id);
    if (xq_bs_mask) {
      xq_bs_mask.querySelector(".modal-dialog");
      if (typeof bootstrap !== void 0 && typeof bootstrap.Modal !== void 0) {
        xqMaskModal = new bootstrap.Modal(xq_bs_mask);
        xq_bs_mask.addEventListener("hidden.bs.modal", () => {
          xqMaskModal.dispose();
          xq_bs_mask.remove();
        });
        xqMaskModal.show();
      } else {
        console.log("error", "the bootstrap not loaded!");
      }
    }
  };
  var unMask = () => {
    if (xqMaskModal) {
      xqMaskModal.hide();
    }
  };
  var xqMask = () => {
    mask();
  };
  var xqUnMask = () => {
    unMask();
  };
  window.xqMask = xqMask;
  window.xqUnMask = xqUnMask;

  // src/ts/xq-batch.ts
  var bindBatch = () => {
    const batchBtnClass = getOption("batchBtnClass");
    const batch_btns = document.querySelectorAll(batchBtnClass);
    if (batch_btns) {
      for (const batch_btn of batch_btns) {
        batch_btn.addEventListener("click", (event) => {
          const target = event.currentTarget;
          const table2 = parents(target, "table")[0];
          const pid = table2.getAttribute("pid");
          const formObject = parents(target, "form")[0];
          const action = target.getAttribute("name");
          if (action) {
            let url = target.getAttribute("xq-url");
            if (!url) {
              url = window.location.href;
              if (pid) {
                url = url.replace("/" + pid, "");
              }
              url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
              url = url + "/" + action;
            }
            const formData = jsonFormData(formObject);
            const jsonData = JSON.stringify(formData);
            if (jsonData !== "{}") {
              xqConfirm({
                content: "\u786E\u5B9A\u8981\u8FDB\u884C\u6279\u91CF\u64CD\u4F5C\u5417\uFF1F",
                confirm() {
                  xqMask();
                  fetch(url, {
                    body: jsonData,
                    headers: {
                      "content-type": "application/json"
                    },
                    method: "POST"
                  }).then(async (response) => {
                    return response.json();
                  }).then((data) => {
                    xqUnMask();
                    xqConfirm({
                      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
                      content: data.message,
                      confirm() {
                        if (data.code === 200) {
                          window.location.reload();
                        }
                      }
                    });
                  });
                }
              });
            } else {
              xqConfirm({
                content: "\u6CA1\u6709\u9009\u62E9\u64CD\u4F5C\u6570\u636E."
              });
            }
          }
        });
      }
    }
  };

  // node_modules/xq-html5sortable/dist/index.mjs
  function addData(element, key, value) {
    if (value === void 0) {
      return element && element.h5s && element.h5s.data && element.h5s.data[key];
    } else {
      element.h5s = element.h5s || {};
      element.h5s.data = element.h5s.data || {};
      element.h5s.data[key] = value;
    }
  }
  function removeData(element) {
    if (element.h5s) {
      delete element.h5s.data;
    }
  }
  var filter = (nodes, selector) => {
    if (!(nodes instanceof NodeList || nodes instanceof HTMLCollection || nodes instanceof Array)) {
      throw new Error("You must provide a nodeList/HTMLCollection/Array of elements to be filtered.");
    }
    if (typeof selector !== "string") {
      return Array.from(nodes);
    }
    return Array.from(nodes).filter((item) => item.nodeType === 1 && item.matches(selector));
  };
  var stores = /* @__PURE__ */ new Map();
  var Store = class {
    constructor() {
      this._config = /* @__PURE__ */ new Map();
      this._placeholder = void 0;
      this._data = /* @__PURE__ */ new Map();
    }
    set config(config) {
      if (typeof config !== "object") {
        throw new Error("You must provide a valid configuration object to the config setter.");
      }
      const mergedConfig = Object.assign({}, config);
      this._config = new Map(Object.entries(mergedConfig));
    }
    get config() {
      const config = {};
      this._config.forEach((value, key) => {
        config[key] = value;
      });
      return config;
    }
    setConfig(key, value) {
      if (!this._config.has(key)) {
        throw new Error(`Trying to set invalid configuration item: ${key}`);
      }
      this._config.set(key, value);
    }
    getConfig(key) {
      if (!this._config.has(key)) {
        throw new Error(`Invalid configuration item requested: ${key}`);
      }
      return this._config.get(key);
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(placeholder) {
      if (!(placeholder instanceof HTMLElement) && placeholder !== null) {
        throw new Error("A placeholder must be an html element or null.");
      }
      this._placeholder = placeholder;
    }
    setData(key, value) {
      if (typeof key !== "string") {
        throw new Error("The key must be a string.");
      }
      this._data.set(key, value);
    }
    getData(key) {
      if (typeof key !== "string") {
        throw new Error("The key must be a string.");
      }
      return this._data.get(key);
    }
    deleteData(key) {
      if (typeof key !== "string") {
        throw new Error("The key must be a string.");
      }
      return this._data.delete(key);
    }
  };
  var store = (sortableElement) => {
    if (!(sortableElement instanceof HTMLElement)) {
      throw new Error("Please provide a sortable to the store function.");
    }
    if (!stores.has(sortableElement)) {
      stores.set(sortableElement, new Store());
    }
    return stores.get(sortableElement);
  };
  function addEventListener(element, eventName, callback) {
    if (element instanceof Array) {
      for (let i = 0; i < element.length; ++i) {
        addEventListener(element[i], eventName, callback);
      }
      return;
    }
    element.addEventListener(eventName, callback);
    store(element).setData(`event${eventName}`, callback);
  }
  function removeEventListener(element, eventName) {
    if (element instanceof Array) {
      for (let i = 0; i < element.length; ++i) {
        removeEventListener(element[i], eventName);
      }
      return;
    }
    element.removeEventListener(eventName, store(element).getData(`event${eventName}`));
    store(element).deleteData(`event${eventName}`);
  }
  function addAttribute(element, attribute, value) {
    if (element instanceof Array) {
      for (let i = 0; i < element.length; ++i) {
        addAttribute(element[i], attribute, value);
      }
      return;
    }
    element.setAttribute(attribute, value);
  }
  function removeAttribute(element, attribute) {
    if (element instanceof Array) {
      for (let i = 0; i < element.length; ++i) {
        removeAttribute(element[i], attribute);
      }
      return;
    }
    element.removeAttribute(attribute);
  }
  var offset = (element) => {
    if (!element.parentElement || element.getClientRects().length === 0) {
      throw new Error("target element must be part of the dom");
    }
    const rect = element.getClientRects()[0];
    return {
      left: rect.left + window.pageXOffset,
      right: rect.right + window.pageXOffset,
      top: rect.top + window.pageYOffset,
      bottom: rect.bottom + window.pageYOffset
    };
  };
  var debounce = (func, wait = 0) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func(...args);
      }, wait);
    };
  };
  var getIndex = (element, elementList) => {
    if (!(element instanceof HTMLElement) || !(elementList instanceof NodeList || elementList instanceof HTMLCollection || elementList instanceof Array)) {
      throw new Error("You must provide an element and a list of elements.");
    }
    return Array.from(elementList).indexOf(element);
  };
  var isInDom = (element) => {
    if (!(element instanceof HTMLElement)) {
      throw new Error("Element is not a node element.");
    }
    return element.parentNode !== null;
  };
  var insertNode = (referenceNode, newElement, position) => {
    if (!(referenceNode instanceof HTMLElement) || !(referenceNode.parentElement instanceof HTMLElement)) {
      throw new Error("target and element must be a node");
    }
    referenceNode.parentElement.insertBefore(
      newElement,
      position === "before" ? referenceNode : referenceNode.nextElementSibling
    );
  };
  var insertBefore = (target, element) => insertNode(target, element, "before");
  var insertAfter = (target, element) => insertNode(target, element, "after");
  var serialize = (sortableContainer, customItemSerializer = (serializedItem, sortableContainer2) => serializedItem, customContainerSerializer = (serializedContainer) => serializedContainer) => {
    if (!(sortableContainer instanceof HTMLElement) || !sortableContainer.isSortable === true) {
      throw new Error("You need to provide a sortableContainer to be serialized.");
    }
    if (typeof customItemSerializer !== "function" || typeof customContainerSerializer !== "function") {
      throw new Error("You need to provide a valid serializer for items and the container.");
    }
    const options = addData(sortableContainer, "opts");
    const item = options.items;
    const items = filter(sortableContainer.children, item);
    const serializedItems = items.map((item2) => {
      return {
        parent: sortableContainer,
        node: item2,
        html: item2.outerHTML,
        index: getIndex(item2, items)
      };
    });
    const container = {
      node: sortableContainer,
      itemCount: serializedItems.length
    };
    return {
      container: customContainerSerializer(container),
      items: serializedItems.map((item2) => customItemSerializer(item2, sortableContainer))
    };
  };
  var makePlaceholder = (sortableElement, placeholder, placeholderClass = "sortable-placeholder") => {
    if (!(sortableElement instanceof HTMLElement)) {
      throw new Error("You must provide a valid element as a sortable.");
    }
    if (!(placeholder instanceof HTMLElement) && placeholder !== void 0) {
      throw new Error("You must provide a valid element as a placeholder or set ot to undefined.");
    }
    if (placeholder === void 0) {
      if (["UL", "OL"].includes(sortableElement.tagName)) {
        placeholder = document.createElement("li");
      } else if (["TABLE", "TBODY"].includes(sortableElement.tagName)) {
        placeholder = document.createElement("tr");
        placeholder.innerHTML = '<td colspan="100"></td>';
      } else {
        placeholder = document.createElement("div");
      }
    }
    if (typeof placeholderClass === "string") {
      placeholder.classList.add(...placeholderClass.split(" "));
    }
    return placeholder;
  };
  var getElementHeight = (element) => {
    if (!(element instanceof HTMLElement)) {
      throw new Error("You must provide a valid dom element");
    }
    const style = window.getComputedStyle(element);
    if (style.getPropertyValue("box-sizing") === "border-box") {
      return parseInt(style.getPropertyValue("height"), 10);
    }
    return ["height", "padding-top", "padding-bottom"].map((key) => {
      const int = parseInt(style.getPropertyValue(key), 10);
      return isNaN(int) ? 0 : int;
    }).reduce((sum, value) => sum + value);
  };
  var getElementWidth = (element) => {
    if (!(element instanceof HTMLElement)) {
      throw new Error("You must provide a valid dom element");
    }
    const style = window.getComputedStyle(element);
    return ["width", "padding-left", "padding-right"].map((key) => {
      const int = parseInt(style.getPropertyValue(key), 10);
      return isNaN(int) ? 0 : int;
    }).reduce((sum, value) => sum + value);
  };
  var getHandles = (items, selector) => {
    if (!(items instanceof Array)) {
      throw new Error("You must provide a Array of HTMLElements to be filtered.");
    }
    if (typeof selector !== "string") {
      return items;
    }
    return items.filter((item) => {
      return item.querySelector(selector) instanceof HTMLElement || item.shadowRoot && item.shadowRoot.querySelector(selector) instanceof HTMLElement;
    }).map((item) => {
      return item.querySelector(selector) || item.shadowRoot && item.shadowRoot.querySelector(selector);
    });
  };
  var getEventTarget = (event) => {
    return event.composedPath && event.composedPath()[0] || event.target;
  };
  var defaultDragImage = (draggedElement, elementOffset, event) => {
    return {
      element: draggedElement,
      posX: event.pageX - elementOffset.left,
      posY: event.pageY - elementOffset.top
    };
  };
  var setDragImage = (event, draggedElement, customDragImage) => {
    if (!(event instanceof Event)) {
      throw new Error("setDragImage requires a DragEvent as the first argument.");
    }
    if (!(draggedElement instanceof HTMLElement)) {
      throw new Error("setDragImage requires the dragged element as the second argument.");
    }
    if (!customDragImage) {
      customDragImage = defaultDragImage;
    }
    if (event.dataTransfer && event.dataTransfer.setDragImage) {
      const elementOffset = offset(draggedElement);
      const dragImage = customDragImage(draggedElement, elementOffset, event);
      if (!(dragImage.element instanceof HTMLElement) || typeof dragImage.posX !== "number" || typeof dragImage.posY !== "number") {
        throw new Error("The customDragImage function you provided must return and object with the properties element[string], posX[integer], posY[integer].");
      }
      event.dataTransfer.effectAllowed = "copyMove";
      event.dataTransfer.setData("text/plain", getEventTarget(event).id);
      event.dataTransfer.setDragImage(dragImage.element, dragImage.posX, dragImage.posY);
    }
  };
  var listsConnected = (destination, origin) => {
    if (destination.isSortable === true) {
      const acceptFrom = store(destination).getConfig("acceptFrom");
      if (acceptFrom !== null && acceptFrom !== false && typeof acceptFrom !== "string") {
        throw new Error('HTML5Sortable: Wrong argument, "acceptFrom" must be "null", "false", or a valid selector string.');
      }
      if (acceptFrom !== null) {
        return acceptFrom !== false && acceptFrom.split(",").filter(function(sel) {
          return sel.length > 0 && origin.matches(sel);
        }).length > 0;
      }
      if (destination === origin) {
        return true;
      }
      if (store(destination).getConfig("connectWith") !== void 0 && store(destination).getConfig("connectWith") !== null) {
        return store(destination).getConfig("connectWith") === store(origin).getConfig("connectWith");
      }
    }
    return false;
  };
  var defaultConfiguration = {
    items: null,
    connectWith: null,
    disableIEFix: null,
    acceptFrom: null,
    copy: false,
    placeholder: null,
    placeholderClass: "sortable-placeholder",
    draggingClass: "sortable-dragging",
    hoverClass: false,
    dropTargetContainerClass: false,
    debounce: 0,
    throttleTime: 100,
    maxItems: 0,
    itemSerializer: void 0,
    containerSerializer: void 0,
    customDragImage: null,
    orientation: "vertical"
  };
  function throttle(fn, threshold = 250) {
    if (typeof fn !== "function") {
      throw new Error("You must provide a function as the first argument for throttle.");
    }
    if (typeof threshold !== "number") {
      throw new Error("You must provide a number as the second argument for throttle.");
    }
    let lastEventTimestamp = null;
    return (...args) => {
      const now = Date.now();
      if (lastEventTimestamp === null || now - lastEventTimestamp >= threshold) {
        lastEventTimestamp = now;
        fn.apply(this, args);
      }
    };
  }
  var enableHoverClass = (sortableContainer, enable) => {
    if (typeof store(sortableContainer).getConfig("hoverClass") === "string") {
      const hoverClasses = store(sortableContainer).getConfig("hoverClass").split(" ");
      if (enable === true) {
        addEventListener(sortableContainer, "mousemove", throttle((event) => {
          if (event.buttons === 0) {
            filter(sortableContainer.children, store(sortableContainer).getConfig("items")).forEach((item) => {
              if (item === event.target || item.contains(event.target)) {
                item.classList.add(...hoverClasses);
              } else {
                item.classList.remove(...hoverClasses);
              }
            });
          }
        }, store(sortableContainer).getConfig("throttleTime")));
        addEventListener(sortableContainer, "mouseleave", () => {
          filter(sortableContainer.children, store(sortableContainer).getConfig("items")).forEach((item) => {
            item.classList.remove(...hoverClasses);
          });
        });
      } else {
        removeEventListener(sortableContainer, "mousemove");
        removeEventListener(sortableContainer, "mouseleave");
      }
    }
  };
  var dragging;
  var draggingHeight;
  var draggingWidth;
  var originContainer;
  var originIndex;
  var originElementIndex;
  var originItemsBeforeUpdate;
  var previousContainer;
  var destinationItemsBeforeUpdate;
  var removeItemEvents = function(items) {
    removeEventListener(items, "dragstart");
    removeEventListener(items, "dragend");
    removeEventListener(items, "dragover");
    removeEventListener(items, "dragenter");
    removeEventListener(items, "drop");
    removeEventListener(items, "mouseenter");
    removeEventListener(items, "mouseleave");
  };
  var removeContainerEvents = function(originContainer2, previousContainer2) {
    if (originContainer2) {
      removeEventListener(originContainer2, "dragleave");
    }
    if (previousContainer2 && previousContainer2 !== originContainer2) {
      removeEventListener(previousContainer2, "dragleave");
    }
  };
  var getDragging = function(draggedItem, sortable2) {
    let ditem = draggedItem;
    if (store(sortable2).getConfig("copy") === true) {
      ditem = draggedItem.cloneNode(true);
      addAttribute(ditem, "aria-copied", "true");
      draggedItem.parentElement.appendChild(ditem);
      ditem.style.display = "none";
      ditem.oldDisplay = draggedItem.style.display;
    }
    return ditem;
  };
  var removeSortableData = function(sortable2) {
    removeData(sortable2);
    removeAttribute(sortable2, "aria-dropeffect");
  };
  var removeItemData = function(items) {
    removeAttribute(items, "aria-grabbed");
    removeAttribute(items, "aria-copied");
    removeAttribute(items, "draggable");
    removeAttribute(items, "role");
  };
  function findSortable(element, event) {
    if (event.composedPath) {
      return event.composedPath().find((el2) => el2.isSortable);
    }
    while (element.isSortable !== true) {
      element = element.parentElement;
    }
    return element;
  }
  function findDragElement(sortableElement, element) {
    const options = addData(sortableElement, "opts");
    const items = filter(sortableElement.children, options.items);
    const itemlist = items.filter(function(ele) {
      return ele.contains(element) || ele.shadowRoot && ele.shadowRoot.contains(element);
    });
    return itemlist.length > 0 ? itemlist[0] : element;
  }
  var destroySortable = function(sortableElement) {
    const opts = addData(sortableElement, "opts") || {};
    const items = filter(sortableElement.children, opts.items);
    const handles = getHandles(items, opts.handle);
    enableHoverClass(sortableElement, false);
    removeEventListener(sortableElement, "dragover");
    removeEventListener(sortableElement, "dragenter");
    removeEventListener(sortableElement, "dragstart");
    removeEventListener(sortableElement, "dragend");
    removeEventListener(sortableElement, "drop");
    removeSortableData(sortableElement);
    removeEventListener(handles, "mousedown");
    removeItemEvents(items);
    removeItemData(items);
    removeContainerEvents(originContainer, previousContainer);
    sortableElement.isSortable = false;
  };
  var enableSortable = function(sortableElement) {
    const opts = addData(sortableElement, "opts");
    const items = filter(sortableElement.children, opts.items);
    const handles = getHandles(items, opts.handle);
    addAttribute(sortableElement, "aria-dropeffect", "move");
    addData(sortableElement, "_disabled", "false");
    addAttribute(handles, "draggable", "true");
    enableHoverClass(sortableElement, true);
    if (opts.disableIEFix === false) {
      const spanEl = (document || window.document).createElement("span");
      if (typeof spanEl.dragDrop === "function") {
        addEventListener(handles, "mousedown", function() {
          if (items.indexOf(this) !== -1) {
            this.dragDrop();
          } else {
            let parent = this.parentElement;
            while (items.indexOf(parent) === -1) {
              parent = parent.parentElement;
            }
            parent.dragDrop();
          }
        });
      }
    }
  };
  var disableSortable = function(sortableElement) {
    const opts = addData(sortableElement, "opts");
    const items = filter(sortableElement.children, opts.items);
    const handles = getHandles(items, opts.handle);
    addAttribute(sortableElement, "aria-dropeffect", "none");
    addData(sortableElement, "_disabled", "true");
    addAttribute(handles, "draggable", "false");
    removeEventListener(handles, "mousedown");
    enableHoverClass(sortableElement, false);
  };
  var reloadSortable = function(sortableElement) {
    const opts = addData(sortableElement, "opts");
    const items = filter(sortableElement.children, opts.items);
    const handles = getHandles(items, opts.handle);
    addData(sortableElement, "_disabled", "false");
    removeItemEvents(items);
    removeContainerEvents(originContainer, previousContainer);
    removeEventListener(handles, "mousedown");
    removeEventListener(sortableElement, "dragover");
    removeEventListener(sortableElement, "dragenter");
    removeEventListener(sortableElement, "drop");
  };
  function sortable(sortableElements, options) {
    const method = String(options);
    options = options || {};
    if (typeof sortableElements === "string") {
      sortableElements = document.querySelectorAll(sortableElements);
    }
    if (sortableElements instanceof HTMLElement) {
      sortableElements = [sortableElements];
    }
    sortableElements = Array.prototype.slice.call(sortableElements);
    if (/serialize/.test(method)) {
      return sortableElements.map((sortableContainer) => {
        const opts = addData(sortableContainer, "opts");
        return serialize(sortableContainer, opts.itemSerializer, opts.containerSerializer);
      });
    }
    sortableElements.forEach(function(sortableElement) {
      if (/enable|disable|destroy/.test(method)) {
        return sortable[method](sortableElement);
      }
      ["connectWith", "disableIEFix"].forEach((configKey) => {
        if (Object.prototype.hasOwnProperty.call(options, configKey) && options[configKey] !== null) {
          console.warn(`HTML5Sortable: You are using the deprecated configuration "${configKey}". This will be removed in an upcoming version, make sure to migrate to the new options when updating.`);
        }
      });
      options = Object.assign({}, defaultConfiguration, store(sortableElement).config, options);
      store(sortableElement).config = options;
      addData(sortableElement, "opts", options);
      sortableElement.isSortable = true;
      reloadSortable(sortableElement);
      const listItems = filter(sortableElement.children, options.items);
      let customPlaceholder;
      if (options.placeholder !== null && options.placeholder !== void 0) {
        const tempContainer = document.createElement(sortableElement.tagName);
        if (options.placeholder instanceof HTMLElement) {
          tempContainer.appendChild(options.placeholder);
        } else {
          tempContainer.innerHTML = options.placeholder;
        }
        customPlaceholder = tempContainer.children[0];
      }
      store(sortableElement).placeholder = makePlaceholder(sortableElement, customPlaceholder, options.placeholderClass);
      addData(sortableElement, "items", options.items);
      if (options.acceptFrom) {
        addData(sortableElement, "acceptFrom", options.acceptFrom);
      } else if (options.connectWith) {
        addData(sortableElement, "connectWith", options.connectWith);
      }
      enableSortable(sortableElement);
      addAttribute(listItems, "role", "option");
      addAttribute(listItems, "aria-grabbed", "false");
      addEventListener(sortableElement, "dragstart", function(e) {
        const target = getEventTarget(e);
        if (target.isSortable === true) {
          return;
        }
        e.stopImmediatePropagation();
        if (options.handle && !target.matches(options.handle) || target.getAttribute("draggable") === "false") {
          return;
        }
        const sortableContainer = findSortable(target, e);
        const dragItem = findDragElement(sortableContainer, target);
        originItemsBeforeUpdate = filter(sortableContainer.children, options.items);
        originIndex = originItemsBeforeUpdate.indexOf(dragItem);
        originElementIndex = getIndex(dragItem, sortableContainer.children);
        originContainer = sortableContainer;
        setDragImage(e, dragItem, options.customDragImage);
        draggingHeight = getElementHeight(dragItem);
        draggingWidth = getElementWidth(dragItem);
        dragItem.classList.add(options.draggingClass);
        dragging = getDragging(dragItem, sortableContainer);
        addAttribute(dragging, "aria-grabbed", "true");
        sortableContainer.dispatchEvent(new CustomEvent("sortstart", {
          detail: {
            origin: {
              elementIndex: originElementIndex,
              index: originIndex,
              container: originContainer
            },
            item: dragging,
            originalTarget: target,
            dragEvent: e
          }
        }));
      });
      addEventListener(sortableElement, "dragenter", (e) => {
        const target = getEventTarget(e);
        const sortableContainer = findSortable(target, e);
        if (sortableContainer && sortableContainer !== previousContainer) {
          destinationItemsBeforeUpdate = filter(sortableContainer.children, addData(sortableContainer, "items")).filter((item) => item !== store(sortableElement).placeholder);
          if (options.dropTargetContainerClass) {
            sortableContainer.classList.add(options.dropTargetContainerClass);
          }
          sortableContainer.dispatchEvent(new CustomEvent("sortenter", {
            detail: {
              origin: {
                elementIndex: originElementIndex,
                index: originIndex,
                container: originContainer
              },
              destination: {
                container: sortableContainer,
                itemsBeforeUpdate: destinationItemsBeforeUpdate
              },
              item: dragging,
              originalTarget: target
            }
          }));
          addEventListener(sortableContainer, "dragleave", function(e2) {
            const outTarget = e2.relatedTarget || e2.fromElement;
            if (!e2.currentTarget.contains(outTarget)) {
              if (options.dropTargetContainerClass) {
                sortableContainer.classList.remove(options.dropTargetContainerClass);
              }
              sortableContainer.dispatchEvent(new CustomEvent("sortleave", {
                detail: {
                  origin: {
                    elementIndex: originElementIndex,
                    index: originIndex,
                    container: sortableContainer
                  },
                  item: dragging,
                  originalTarget: target
                }
              }));
            }
          });
        }
        previousContainer = sortableContainer;
      });
      addEventListener(sortableElement, "dragend", function(e) {
        if (!dragging) {
          return;
        }
        dragging.classList.remove(options.draggingClass);
        addAttribute(dragging, "aria-grabbed", "false");
        if (dragging.getAttribute("aria-copied") === "true" && addData(dragging, "dropped") !== "true") {
          dragging.remove();
        }
        if (dragging.oldDisplay !== void 0) {
          dragging.style.display = dragging.oldDisplay;
          delete dragging.oldDisplay;
        }
        const visiblePlaceholder = Array.from(stores.values()).map((data2) => data2.placeholder).filter((placeholder) => placeholder instanceof HTMLElement).filter(isInDom)[0];
        if (visiblePlaceholder) {
          visiblePlaceholder.remove();
        }
        sortableElement.dispatchEvent(new CustomEvent("sortstop", {
          detail: {
            origin: {
              elementIndex: originElementIndex,
              index: originIndex,
              container: originContainer
            },
            item: dragging,
            dragEvent: e
          }
        }));
        previousContainer = null;
        dragging = null;
        draggingHeight = null;
        draggingWidth = null;
      });
      addEventListener(sortableElement, "drop", function(e) {
        if (!listsConnected(sortableElement, dragging.parentElement)) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        addData(dragging, "dropped", "true");
        const visiblePlaceholder = Array.from(stores.values()).map((data2) => {
          return data2.placeholder;
        }).filter((placeholder2) => placeholder2 instanceof HTMLElement).filter(isInDom)[0];
        if (visiblePlaceholder) {
          visiblePlaceholder.replaceWith(dragging);
          if (dragging.oldDisplay !== void 0) {
            dragging.style.display = dragging.oldDisplay;
            delete dragging.oldDisplay;
          }
        } else {
          addData(dragging, "dropped", "false");
          return;
        }
        const placeholder = store(sortableElement).placeholder;
        const originItems = filter(originContainer.children, options.items).filter((item) => item !== placeholder);
        const destinationContainer = this.isSortable === true ? this : this.parentElement;
        const destinationItems = filter(destinationContainer.children, addData(destinationContainer, "items")).filter((item) => item !== placeholder);
        const destinationElementIndex = getIndex(dragging, Array.from(dragging.parentElement.children).filter((item) => item !== placeholder));
        const destinationIndex = getIndex(dragging, destinationItems);
        if (options.dropTargetContainerClass) {
          destinationContainer.classList.remove(options.dropTargetContainerClass);
        }
        sortableElement.dispatchEvent(new CustomEvent("sortstop", {
          detail: {
            origin: {
              elementIndex: originElementIndex,
              index: originIndex,
              container: originContainer
            },
            item: dragging,
            destination: {
              index: destinationIndex,
              elementIndex: destinationElementIndex,
              container: destinationContainer,
              itemsBeforeUpdate: destinationItemsBeforeUpdate,
              items: destinationItems
            },
            dragEvent: e
          }
        }));
        if (originElementIndex !== destinationElementIndex || originContainer !== destinationContainer) {
          sortableElement.dispatchEvent(new CustomEvent("sortupdate", {
            detail: {
              origin: {
                elementIndex: originElementIndex,
                index: originIndex,
                container: originContainer,
                itemsBeforeUpdate: originItemsBeforeUpdate,
                items: originItems
              },
              destination: {
                index: destinationIndex,
                elementIndex: destinationElementIndex,
                container: destinationContainer,
                itemsBeforeUpdate: destinationItemsBeforeUpdate,
                items: destinationItems
              },
              item: dragging,
              dragEvent: e
            }
          }));
        }
      });
      const debouncedDragOverEnter = debounce(
        (sortableElement2, element, pageX, pageY) => {
          if (!dragging) {
            return;
          }
          if (options.forcePlaceholderSize) {
            store(sortableElement2).placeholder.style.height = draggingHeight + "px";
            store(sortableElement2).placeholder.style.width = draggingWidth + "px";
          }
          if (Array.from(sortableElement2.children).indexOf(element) > -1) {
            const thisHeight = getElementHeight(element);
            const thisWidth = getElementWidth(element);
            const placeholderIndex = getIndex(store(sortableElement2).placeholder, element.parentElement.children);
            const thisIndex = getIndex(element, element.parentElement.children);
            if (thisHeight > draggingHeight || thisWidth > draggingWidth) {
              const deadZoneVertical = thisHeight - draggingHeight;
              const deadZoneHorizontal = thisWidth - draggingWidth;
              const offsetTop = offset(element).top;
              const offsetLeft = offset(element).left;
              if (placeholderIndex < thisIndex && (options.orientation === "vertical" && pageY < offsetTop || options.orientation === "horizontal" && pageX < offsetLeft)) {
                return;
              }
              if (placeholderIndex > thisIndex && (options.orientation === "vertical" && pageY > offsetTop + thisHeight - deadZoneVertical || options.orientation === "horizontal" && pageX > offsetLeft + thisWidth - deadZoneHorizontal)) {
                return;
              }
            }
            if (dragging.oldDisplay === void 0) {
              dragging.oldDisplay = dragging.style.display;
            }
            if (dragging.style.display !== "none") {
              dragging.style.display = "none";
            }
            let placeAfter = false;
            try {
              const elementMiddleVertical = offset(element).top + element.offsetHeight / 2;
              const elementMiddleHorizontal = offset(element).left + element.offsetWidth / 2;
              placeAfter = options.orientation === "vertical" && pageY >= elementMiddleVertical || options.orientation === "horizontal" && pageX >= elementMiddleHorizontal;
            } catch (e) {
              placeAfter = placeholderIndex < thisIndex;
            }
            if (placeAfter) {
              insertAfter(element, store(sortableElement2).placeholder);
            } else {
              insertBefore(element, store(sortableElement2).placeholder);
            }
            Array.from(stores.values()).filter((data2) => data2.placeholder !== void 0).forEach((data2) => {
              if (data2.placeholder !== store(sortableElement2).placeholder) {
                data2.placeholder.remove();
              }
            });
          } else {
            const placeholders = Array.from(stores.values()).filter((data2) => data2.placeholder !== void 0).map((data2) => {
              return data2.placeholder;
            });
            if (placeholders.indexOf(element) === -1 && sortableElement2 === element && !filter(element.children, options.items).length) {
              placeholders.forEach((element2) => element2.remove());
              element.appendChild(store(sortableElement2).placeholder);
            }
          }
        },
        options.debounce
      );
      const onDragOverEnter = function(e) {
        let element = e.target;
        const sortableElement2 = element.isSortable === true ? element : findSortable(element, e);
        element = findDragElement(sortableElement2, element);
        if (!dragging || !listsConnected(sortableElement2, dragging.parentElement) || addData(sortableElement2, "_disabled") === "true") {
          return;
        }
        const options2 = addData(sortableElement2, "opts");
        if (parseInt(options2.maxItems) && filter(sortableElement2.children, addData(sortableElement2, "items")).length >= parseInt(options2.maxItems) && dragging.parentElement !== sortableElement2) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = store(sortableElement2).getConfig("copy") === true ? "copy" : "move";
        debouncedDragOverEnter(sortableElement2, element, e.pageX, e.pageY);
      };
      addEventListener(listItems.concat(sortableElement), "dragover", onDragOverEnter);
      addEventListener(listItems.concat(sortableElement), "dragenter", onDragOverEnter);
    });
    return sortableElements;
  }
  sortable.destroy = function(sortableElement) {
    destroySortable(sortableElement);
  };
  sortable.enable = function(sortableElement) {
    enableSortable(sortableElement);
  };
  sortable.disable = function(sortableElement) {
    disableSortable(sortableElement);
  };
  sortable.__testing = {
    data: addData,
    removeItemEvents,
    removeItemData,
    removeSortableData,
    removeContainerEvents
  };

  // src/ts/xq-drag.ts
  var bindDrag = () => {
    const dragClass = getOption("dragClass");
    const dragger_table = document.querySelector(dragClass);
    if (dragger_table) {
      let tbody = dragger_table.querySelector("tbody");
      if (tbody) {
        const firstTr = tbody.querySelector("tbody>tr:first-child");
        const firstId = firstTr.getAttribute("id");
        const firstTd = firstTr.querySelector("td:first-child");
        firstTd?.classList.add("xq-move");
        tbody.setAttribute("id", "tbody_" + firstId);
        const trs = tbody.querySelectorAll("tbody>tr:not(:first-child)");
        for (const tr of trs) {
          const td = tr.querySelector("td:first-child");
          td?.classList.add("xq-move");
          const innerbody = document.createElement("tbody");
          innerbody.append(tr);
          const trId = tr.getAttribute("id");
          innerbody.setAttribute("id", "tbody_" + trId);
          tbody.after(innerbody);
          tbody = innerbody;
        }
      }
      sortable(dragClass, {
        items: "tbody",
        handle: ".xq-move",
        placeholder: '<tbody><tr><td colspan="99">&nbsp;</td></tr><tbody>'
      });
      dragger_table.addEventListener("sortupdate", () => {
        const rows = [];
        let rowIndex = 0;
        const tbodies = dragger_table.querySelectorAll("tbody");
        for (const tbody2 of tbodies) {
          rowIndex++;
          const tr = tbody2.querySelector("tr:first-child");
          const trId = tr?.getAttribute("id");
          const row = { id: trId, ordernum: rowIndex };
          rows.push(row);
          const cleanId = trId.startsWith("xq_") ? trId.slice(3) : trId;
          const ordernumInput = document.getElementById("ordernum_" + cleanId);
          if (ordernumInput) {
            ordernumInput.value = String(rowIndex);
          }
        }
        const pid = dragger_table.getAttribute("pid");
        let url = dragger_table.getAttribute("xq-url");
        if (!url) {
          url = window.location.href;
          if (pid) {
            url = url.replace("/" + pid, "");
          }
          url = url.slice(0, Math.max(0, url.lastIndexOf("/")));
          url += "/b-order";
        }
        fetch(url, {
          body: JSON.stringify(rows),
          headers: {
            "content-type": "application/json"
          },
          method: "POST"
        }).then(async (response) => {
          return response.json();
        }).then((data) => {
          if (data.code === 200) {
          }
        });
      });
    }
  };

  // src/ts/xq-check-all.ts
  var bindCheckAll = () => {
    const checkAllClass = getOption("checkAllClass");
    const check_all = document.querySelector(checkAllClass);
    if (check_all) {
      check_all.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const { checked } = target;
        const table2 = getTable();
        const checks = table2?.querySelectorAll("tr > td:first-child > input[type=checkbox]");
        for (const check of checks) {
          if (check === target) {
            continue;
          }
          if (checked) {
            check.checked = true;
          } else {
            check.checked = false;
          }
        }
      });
    }
  };

  // src/ts/xq-back.ts
  var bindBack = () => {
    let referrer;
    let backpage;
    let topReferrer;
    const backPageClass = getOption("backPageClass");
    const els = document.querySelectorAll(backPageClass);
    if (els) {
      referrer = document.referrer;
      topReferrer = null;
      if (window.top !== window) {
        try {
          topReferrer = window.top?.location.href;
        } catch (e) {
        }
      }
      if (referrer && referrer !== document.location.href && referrer !== topReferrer) {
        sessionStorage.setItem(document.location.href, referrer);
        backpage = referrer;
      } else {
        const item = sessionStorage.getItem(document.location.href);
        if (item) {
          backpage = item.toString();
        }
      }
      for (const el2 of els) {
        el2.addEventListener("click", (event) => {
          event.preventDefault();
          if (backpage) {
            document.location.href = backpage;
          } else {
            xqConfirm({
              content: "\u7CFB\u7EDF\u65E0\u6CD5\u81EA\u52A8\u8FD4\u56DE\u4E0A\u4E00\u4E2A\u9875\u9762."
            });
          }
        });
      }
    }
  };

  // src/ts/xq-auth.ts
  var plainText = (node) => {
    return (node ? node.textContent || "" : "").replace(/\s+/g, " ").trim();
  };
  var newBadge = (extra) => {
    const badge = document.createElement("span");
    badge.className = "xq-auth-count " + extra;
    return badge;
  };
  var fillBadge = (badge, granted, total) => {
    badge.textContent = granted + "/" + total;
    badge.classList.toggle("xq-auth-count-none", granted === 0);
  };
  var bindAuth = () => {
    const authTableClass = getOption("authTableClass");
    const auth_tables = document.querySelectorAll(authTableClass);
    if (!auth_tables.length) {
      return;
    }
    const authCheckTableClass = getOption("authCheckTableClass");
    const authCheckRowClass = getOption("authCheckRowClass");
    const actionSelector = ".xqkeji-auth-check input[type=checkbox]";
    const modules = [];
    for (const table2 of auth_tables) {
      const head_cell = table2.querySelector(authCheckTableClass);
      const head = head_cell ? head_cell.querySelector("input[type=checkbox]") : null;
      if (!head_cell || !head) {
        continue;
      }
      const scope = plainText(head_cell).toLowerCase();
      const groups = [];
      for (const row of table2.querySelectorAll(authCheckRowClass)) {
        const row_head = row.querySelector("input[type=checkbox]");
        const cell = next(row, "td")[0];
        const items = cell ? Array.prototype.slice.call(cell.querySelectorAll(actionSelector)) : [];
        const badge = newBadge("xq-auth-count-row");
        if (row_head && row_head.parentNode) {
          row_head.parentNode.appendChild(badge);
        }
        const rowScope = scope + " " + plainText(row).toLowerCase() + " " + (row_head ? row_head.getAttribute("name") || "" : "");
        const texts = [];
        for (const item of items) {
          texts.push((rowScope + " " + plainText(item.closest("li")) + " " + (item.getAttribute("name") || "")).toLowerCase());
        }
        groups.push({ row: row.closest("tr") || row, head: row_head, items, texts, badge });
      }
      const fold = document.createElement("button");
      fold.type = "button";
      fold.className = "xq-auth-fold";
      fold.appendChild(document.createElement("i"));
      head_cell.insertBefore(fold, head);
      const mod_badge = newBadge("xq-auth-count-module");
      head_cell.appendChild(mod_badge);
      modules.push({ table: table2, head, groups, badge: mod_badge, fold, collapsed: true });
    }
    if (!modules.length) {
      return;
    }
    const tools = document.createElement("div");
    tools.className = "xq-auth-tools";
    const search = document.createElement("input");
    search.type = "search";
    search.className = "form-control form-control-sm xq-auth-search";
    search.placeholder = "\u641C\u7D22\u6743\u9650\u540D / \u63A7\u5236\u5668";
    const only = document.createElement("label");
    only.className = "form-check form-check-inline mb-0 xq-auth-only";
    const only_box = document.createElement("input");
    only_box.type = "checkbox";
    only_box.className = "form-check-input xq-auth-only-selected";
    only.appendChild(only_box);
    only.appendChild(document.createTextNode("\u4EC5\u663E\u793A\u5DF2\u9009"));
    const summary = document.createElement("span");
    summary.className = "xq-auth-summary";
    tools.appendChild(search);
    tools.appendChild(only);
    tools.appendChild(summary);
    const holder = modules[0].table;
    if (holder.parentNode) {
      holder.parentNode.insertBefore(tools, holder);
    }
    let filtering = false;
    const applyView = () => {
      const keyword = search.value.trim().toLowerCase();
      const onlySelected = only_box.checked;
      if (!filtering && (keyword !== "" || onlySelected)) {
        for (const mod of modules) {
          mod.collapsed = false;
        }
      }
      filtering = keyword !== "" || onlySelected;
      for (const mod of modules) {
        let visible = 0;
        for (const group of mod.groups) {
          let shown = 0;
          for (let i = 0; i < group.items.length; i++) {
            const hit = (keyword === "" || group.texts[i].indexOf(keyword) >= 0) && (!onlySelected || group.items[i].checked);
            const li = group.items[i].closest("li");
            if (li) {
              li.classList.toggle("xq-auth-item-hide", !hit);
            }
            if (hit) {
              shown++;
            }
          }
          group.row.classList.toggle("xq-auth-row-hide", filtering && shown === 0);
          visible += shown;
        }
        const folded = mod.collapsed;
        mod.table.classList.toggle("xq-auth-nomatch", filtering && visible === 0);
        mod.table.classList.toggle("xq-auth-collapsed", folded);
        const mark = mod.fold.firstElementChild;
        if (mark) {
          mark.className = "bi " + (folded ? "bi-chevron-right" : "bi-chevron-down");
        }
        mod.fold.title = folded ? "\u5C55\u5F00\u8BE5\u6A21\u5757" : "\u6536\u8D77\u8BE5\u6A21\u5757";
      }
    };
    const refresh = () => {
      let granted = 0;
      let total = 0;
      for (const mod of modules) {
        let mod_granted = 0;
        let mod_total = 0;
        for (const group of mod.groups) {
          let group_granted = 0;
          for (const item of group.items) {
            if (item.checked) {
              group_granted++;
            }
          }
          const group_all = group_granted > 0 && group_granted === group.items.length;
          if (group.head) {
            group.head.checked = group_all;
            group.head.indeterminate = !group_all && group_granted > 0;
          }
          fillBadge(group.badge, group_granted, group.items.length);
          mod_granted += group_granted;
          mod_total += group.items.length;
        }
        const mod_all = mod_granted > 0 && mod_granted === mod_total;
        mod.head.checked = mod_all;
        mod.head.indeterminate = !mod_all && mod_granted > 0;
        fillBadge(mod.badge, mod_granted, mod_total);
        granted += mod_granted;
        total += mod_total;
      }
      summary.textContent = modules.length + " \u4E2A\u6A21\u5757 \xB7 \u5DF2\u6388\u6743 " + granted + "/" + total;
      applyView();
    };
    for (const mod of modules) {
      mod.fold.addEventListener("click", () => {
        mod.collapsed = !mod.collapsed;
        applyView();
      });
    }
    for (const table2 of auth_tables) {
      table2.addEventListener("click", (event) => {
        const target = event.target;
        if (!target || target.tagName !== "INPUT") {
          return;
        }
        let covered = null;
        for (const mod of modules) {
          if (mod.head === target) {
            covered = Array.prototype.slice.call(mod.table.querySelectorAll(actionSelector));
            break;
          }
          for (const group of mod.groups) {
            if (group.head === target) {
              covered = group.items;
              break;
            }
          }
          if (covered) {
            break;
          }
        }
        if (covered) {
          for (const item of covered) {
            item.checked = target.checked;
          }
        }
        refresh();
      });
    }
    search.addEventListener("input", applyView);
    only_box.addEventListener("change", applyView);
    const form = modules[0].table.closest("form");
    if (form) {
      form.addEventListener("reset", () => {
        setTimeout(refresh, 0);
      });
    }
    refresh();
  };

  // src/ts/xq-datascope.ts
  var SCOPE_MODES = [
    ["", "\u9ED8\u8BA4\uFF08\u4EC5\u672C\u4EBA\uFF09"],
    ["owner", "\u4EC5\u672C\u4EBA"],
    ["dept", "\u672C\u90E8\u95E8"],
    ["dept_child", "\u672C\u90E8\u95E8\u53CA\u5176\u5B50\u90E8\u95E8"],
    ["all", "\u5168\u90E8\u6570\u636E"]
  ];
  var ACT_MODES = [["", "\u8DDF\u968F"]].concat(SCOPE_MODES.slice(1));
  var MIXED = "mixed";
  var MOD_MODES = [["", "\u4E0D\u6279\u91CF\u8BBE\u7F6E"]].concat(SCOPE_MODES.slice(1)).concat([[MIXED, "\u5404\u63A7\u5236\u5668\u81EA\u5B9A"]]);
  var nameValue = (name) => {
    const matched = name ? name.match(/\[(.+)\]/) : null;
    return matched ? matched[1] : "";
  };
  var el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== void 0) {
      node.textContent = text;
    }
    return node;
  };
  var cellTitle = (node) => {
    const parts = node ? Array.prototype.filter.call(node.childNodes, (child) => child.nodeType === 3).map((child) => child.textContent || "") : [];
    return parts.join(" ").replace(/\s+/g, " ").trim();
  };
  var newFold = () => {
    const fold = el("button", "xq-auth-fold");
    fold.type = "button";
    fold.appendChild(document.createElement("i"));
    return fold;
  };
  var fillFold = (fold, opened, title) => {
    const mark = fold.firstElementChild;
    if (mark) {
      mark.className = "bi " + (opened ? "bi-chevron-down" : "bi-chevron-right");
    }
    fold.title = title;
  };
  var newSelect = (name, modes) => {
    const select = document.createElement("select");
    select.className = "form-select form-select-sm xq-scope-select";
    if (name) {
      select.name = name;
    }
    for (const [value, text] of modes) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;
      if (value === "") {
        option.setAttribute("selected", "selected");
      }
      if (value === MIXED) {
        option.disabled = true;
      }
      select.appendChild(option);
    }
    return select;
  };
  var labelOf = (input) => {
    const sibling = input.nextElementSibling;
    return sibling && sibling.tagName === "LABEL" ? (sibling.textContent || "").trim() : "";
  };
  var eff = (value, sel) => {
    if (value !== "") {
      return value;
    }
    const declared = sel ? sel.getAttribute("data-default") : null;
    return declared ? declared : "owner";
  };
  var hasMode = (sel, value) => {
    for (const opt of sel.options) {
      if (opt.value === value) {
        return true;
      }
    }
    return false;
  };
  var syncModuleModes = (mod) => {
    const sel = mod.select;
    if (!sel) {
      return;
    }
    let anchor = null;
    for (const opt of sel.options) {
      if (opt.value === MIXED) {
        anchor = opt;
        break;
      }
    }
    for (const group of mod.groups) {
      const from = group.select;
      if (!from) {
        continue;
      }
      for (const opt of from.options) {
        const value = opt.value;
        if (value === "" || value === MIXED || hasMode(sel, value)) {
          continue;
        }
        const add = document.createElement("option");
        add.value = value;
        add.textContent = opt.textContent || value;
        sel.insertBefore(add, anchor);
      }
    }
  };
  var countOff = (group) => {
    let off = 0;
    const base = eff(group.select ? group.select.value : "", group.select);
    for (const act of group.acts) {
      if (act.select.value !== "" && act.select.value !== base) {
        off++;
      }
    }
    return off;
  };
  var buildTools = (wrap) => {
    const tools = el("div", "xq-auth-tools");
    const search = el("input", "form-control form-control-sm xq-auth-search");
    search.type = "search";
    search.placeholder = "\u641C\u7D22\u52A8\u4F5C\u540D / \u63A7\u5236\u5668";
    const only = el("label", "form-check form-check-inline mb-0 xq-auth-only");
    const only_box = el("input", "form-check-input xq-auth-only-selected");
    only_box.type = "checkbox";
    only.appendChild(only_box);
    only.appendChild(document.createTextNode("\u4EC5\u663E\u793A\u5DF2\u8BBE\u8303\u56F4"));
    const summary = el("span", "xq-auth-summary");
    tools.appendChild(search);
    tools.appendChild(only);
    tools.appendChild(summary);
    wrap.insertBefore(tools, wrap.firstChild);
  };
  var collectRendered = (wrap, modules) => {
    const authCheckTableClass = getOption("authCheckTableClass");
    const authCheckRowClass = getOption("authCheckRowClass");
    for (const node of wrap.querySelectorAll("table.xq-scope-table")) {
      const table2 = node;
      const head_cell = table2.querySelector(authCheckTableClass);
      if (!head_cell) {
        continue;
      }
      const mod_text = cellTitle(head_cell).toLowerCase();
      const mod = {
        table: table2,
        fold: head_cell.querySelector(".xq-auth-fold"),
        badge: head_cell.querySelector(".xq-auth-count-module"),
        select: head_cell.querySelector("select.xq-scope-select"),
        groups: [],
        // 折叠初值从服务端写的类名接手：出厂是收起态，之后归用户管
        collapsed: table2.classList.contains("xq-auth-collapsed")
      };
      for (const row_cell of table2.querySelectorAll(authCheckRowClass)) {
        const cell = row_cell;
        const row = cell.parentElement;
        const select = cell.querySelector("select.xq-scope-select");
        const badge = cell.querySelector(".xq-auth-count-row");
        if (!row || !badge) {
          continue;
        }
        const url = nameValue(select ? select.getAttribute("name") : null);
        const group_text = mod_text + " " + (cellTitle(cell) || url) + " " + url;
        const acts = [];
        for (const li_cell of row.querySelectorAll(".xqkeji-auth-check li")) {
          const li = li_cell;
          const act_select = li.querySelector("select.xq-scope-select");
          if (!act_select) {
            continue;
          }
          const full = nameValue(act_select.getAttribute("name"));
          const act = url && full.indexOf(url + "/") === 0 ? full.slice(url.length + 1) : full;
          const label = li.querySelector("label");
          const title = label ? (label.textContent || "").trim() : "";
          acts.push({ li, select: act_select, text: (group_text + " " + title + " " + full).toLowerCase() });
        }
        mod.groups.push({ row, select, badge, acts, text: group_text.toLowerCase() });
      }
      if (mod.groups.length) {
        modules.push(mod);
      }
    }
  };
  var bindDatascope = () => {
    const wrap = document.querySelector(getOption("scopeWrapClass"));
    if (!wrap) {
      return;
    }
    const authTables = document.querySelectorAll(getOption("authTableClass"));
    const authCheckTableClass = getOption("authCheckTableClass");
    const authCheckRowClass = getOption("authCheckRowClass");
    const modules = [];
    for (const authTable of authTables) {
      const head_cell = authTable.querySelector(authCheckTableClass);
      const cells = Array.prototype.filter.call(
        authTable.querySelectorAll(authCheckRowClass),
        (cell) => cell.querySelector("input[xq-scope]")
      );
      if (!head_cell || !cells.length) {
        continue;
      }
      const mod_text = cellTitle(head_cell).toLowerCase();
      const table2 = el("table", "table table-bordered table-hover table-striped xq-scope-table");
      const body = document.createElement("tbody");
      const head_row = document.createElement("tr");
      const mod_cell = el("td", "xq-auth-check-table");
      mod_cell.setAttribute("colspan", "2");
      const fold = newFold();
      const mod_select = newSelect("", MOD_MODES);
      const mod_badge = el("span", "xq-auth-count xq-auth-count-module");
      mod_cell.appendChild(fold);
      mod_cell.appendChild(document.createTextNode(" " + cellTitle(head_cell) + " "));
      mod_cell.appendChild(mod_select);
      mod_cell.appendChild(mod_badge);
      head_row.appendChild(mod_cell);
      body.appendChild(head_row);
      const mod = { table: table2, fold, badge: mod_badge, select: mod_select, groups: [], collapsed: true };
      for (const cell of cells) {
        const controller = cell.querySelector("input[xq-scope]");
        const url = nameValue(controller.getAttribute("name"));
        const row = document.createElement("tr");
        const row_text = mod_text + " " + (cellTitle(cell) || url) + " " + url;
        const cell_res = el("td", "xq-auth-check-row");
        const select = newSelect("scope[" + url + "]", SCOPE_MODES);
        const group_badge = el("span", "xq-auth-count xq-auth-count-row");
        cell_res.appendChild(document.createTextNode(" " + (cellTitle(cell) || url) + " "));
        cell_res.appendChild(group_badge);
        cell_res.appendChild(document.createElement("br"));
        cell_res.appendChild(select);
        row.appendChild(cell_res);
        const cell_acts = el("td", "");
        const ul = el("ul", "xqkeji-auth-check");
        cell_acts.appendChild(ul);
        row.appendChild(cell_acts);
        const next_cells = next(cell, "td");
        const actionInputs = next_cells[0] ? Array.prototype.slice.call(next_cells[0].querySelectorAll(".xqkeji-auth-check input[type=checkbox]")) : [];
        const acts = [];
        for (const input of actionInputs) {
          const full = nameValue(input.getAttribute("name"));
          const act = full.indexOf(url + "/") === 0 ? full.slice(url.length + 1) : full;
          if (!act) {
            continue;
          }
          const title = labelOf(input) || act;
          const li = el("li", "d-flex align-items-center");
          const act_select = newSelect("scope[" + url + "/" + act + "]", ACT_MODES);
          li.appendChild(el("label", "", title));
          li.appendChild(act_select);
          ul.appendChild(li);
          acts.push({ li, select: act_select, text: (row_text + " " + title + " " + full).toLowerCase() });
        }
        mod.groups.push({ row, select, badge: group_badge, acts, text: row_text.toLowerCase() });
        body.appendChild(row);
      }
      table2.appendChild(body);
      wrap.appendChild(table2);
      modules.push(mod);
    }
    if (!modules.length) {
      collectRendered(wrap, modules);
    }
    if (!modules.length) {
      return;
    }
    if (!wrap.querySelector(".xq-auth-tools")) {
      buildTools(wrap);
    }
    const search = wrap.querySelector(".xq-auth-search");
    const only_box = wrap.querySelector(".xq-auth-only-selected");
    const summary = wrap.querySelector(".xq-auth-summary");
    let filtering = false;
    const applyView = () => {
      const keyword = search.value.trim().toLowerCase();
      const onlySet = only_box.checked;
      if (!filtering && (keyword !== "" || onlySet)) {
        for (const mod of modules) {
          mod.collapsed = false;
        }
      }
      filtering = keyword !== "" || onlySet;
      for (const mod of modules) {
        let visible = 0;
        for (const group of mod.groups) {
          let shown = 0;
          const groupSet = group.select ? group.select.value !== "" : false;
          for (const act of group.acts) {
            const hit = (keyword === "" || act.text.indexOf(keyword) >= 0) && (!onlySet || act.select.value !== "" || groupSet);
            act.li.classList.toggle("xq-auth-item-hide", !hit);
            if (hit) {
              shown++;
            }
          }
          if (!group.acts.length) {
            shown = (keyword === "" || group.text.indexOf(keyword) >= 0) && (!onlySet || groupSet) ? 1 : 0;
          }
          group.row.classList.toggle("xq-auth-row-hide", filtering && shown === 0);
          visible += shown;
        }
        const folded = mod.collapsed;
        mod.table.classList.toggle("xq-auth-nomatch", filtering && visible === 0);
        mod.table.classList.toggle("xq-auth-collapsed", folded);
        fillFold(mod.fold, !folded, folded ? "\u5C55\u5F00\u8BE5\u6A21\u5757" : "\u6536\u8D77\u8BE5\u6A21\u5757");
      }
    };
    const refresh = () => {
      let granted = 0;
      let total = 0;
      for (const mod of modules) {
        let set = 0;
        let same = "";
        let sameSel = null;
        let first = true;
        for (const group of mod.groups) {
          const value = group.select ? group.select.value : "";
          if (value !== "") {
            set++;
          }
          if (first) {
            same = value;
            sameSel = group.select;
            first = false;
          } else if (eff(value, group.select) !== eff(same, sameSel)) {
            same = MIXED;
          }
          const off = countOff(group);
          group.badge.textContent = group.acts.length + " \u52A8\u4F5C" + (off ? " \xB7 " + off + " \u5355\u72EC\u6307\u5B9A" : "");
          group.badge.classList.toggle("xq-auth-count-none", off === 0);
        }
        if (mod.select) {
          mod.select.value = hasMode(mod.select, same) ? same : MIXED;
        }
        mod.badge.textContent = set + "/" + mod.groups.length;
        mod.badge.classList.toggle("xq-auth-count-none", set === 0);
        granted += set;
        total += mod.groups.length;
      }
      summary.textContent = modules.length + " \u4E2A\u6A21\u5757 \xB7 \u5DF2\u8BBE\u8303\u56F4 " + granted + "/" + total;
      applyView();
    };
    const followModule = (mod) => {
      const value = mod.select.value;
      if (value === MIXED) {
        return;
      }
      for (const group of mod.groups) {
        if (group.select && !hasMode(group.select, value)) {
          continue;
        }
        if (group.select) {
          group.select.value = value;
        }
        for (const act of group.acts) {
          act.select.value = "";
        }
      }
    };
    for (const mod of modules) {
      syncModuleModes(mod);
      mod.fold.addEventListener("click", () => {
        mod.collapsed = !mod.collapsed;
        applyView();
      });
    }
    search.addEventListener("input", applyView);
    only_box.addEventListener("change", applyView);
    wrap.addEventListener("change", (event) => {
      const target = event.target;
      if (!target || !target.classList.contains("xq-scope-select")) {
        return;
      }
      for (const mod of modules) {
        if (mod.select === target) {
          followModule(mod);
          refresh();
          return;
        }
        for (const group of mod.groups) {
          if (group.select === target) {
            for (const act of group.acts) {
              act.select.value = "";
            }
            refresh();
            return;
          }
        }
      }
      refresh();
    });
    const form = wrap.closest("form");
    if (form) {
      form.addEventListener("reset", () => {
        setTimeout(refresh, 0);
      });
    }
    refresh();
  };

  // src/ts/xq-fileinput.ts
  var bindFileinput = () => {
    const fileinputs = document.querySelectorAll(".xq-fileinput");
    if (fileinputs && typeof jQuery !== void 0) {
      let config;
      for (const fileinput of fileinputs) {
        config = fileinput.hasAttribute("xq-config") ? fileinput.getAttribute("xq-config") : "{}";
        $(fileinput).fileinput(JSON.parse(config)).on("filedeleted", (event) => {
          const target = event.currentTarget;
          updateFileInputValue(target);
        }).on("fileuploaded", (event) => {
          const target = event.currentTarget;
          updateFileInputValue(target);
        }).on("filesorted", (event) => {
          const target = event.currentTarget;
          updateFileInputValue(target);
        });
        updateFileInputValue(fileinput);
      }
    }
  };
  var updateFileInputValue = (fileinput) => {
    const fileinput_id = fileinput.getAttribute("id");
    const fileinput_value_id = fileinput_id.replace("-xq-fileinput", "");
    const fileinput_value = document.querySelector("#" + fileinput_value_id);
    const fileinput_preview = $(fileinput).fileinput("getPreview");
    fileinput_value?.setAttribute("value", JSON.stringify(fileinput_preview));
    const fileCount = $(fileinput).fileinput("getFilesCount", true);
    const configStr = fileinput.getAttribute("xq-config");
    const config = JSON.parse(configStr);
    if (config !== null && "required" in config) {
      if (fileCount > 0) {
        fileinput.removeAttribute("required");
      } else {
        fileinput.setAttribute("required", "true");
      }
      if ("content" in fileinput_preview) {
        const { content } = fileinput_preview;
        if (content.length === 0) {
          fileinput.setCustomValidity("\u9700\u8981\u81F3\u5C11\u4E0A\u4F20\u4E00\u4E2A\u6587\u4EF6");
        } else {
          fileinput.setCustomValidity("");
        }
      }
    }
  };

  // src/ts/xq-order.ts
  var bindOrder = () => {
    const table2 = getTable();
    const thead = table2.querySelector("thead");
    const orderClass = getOption("orderClass");
    const orderAscClass = getOption("orderAscClass");
    const orderDescClass = getOption("orderDescClass");
    const orderClassStr = orderClass.slice(1);
    const orderAscClassStr = orderAscClass.slice(1);
    const orderDescClassStr = orderDescClass.slice(1);
    const thes = thead.querySelectorAll(orderClass);
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has("orderby")) {
      const field = urlParams.get("orderby");
      const ordertype = urlParams.get("ordertype") ?? 1;
      const thsort = thead?.querySelector('th[field="' + field + '"]');
      if (thsort) {
        thsort.classList.remove(orderClassStr);
        if (ordertype == 1) {
          thsort.classList.add(orderAscClassStr);
        } else {
          thsort.classList.add(orderDescClassStr);
        }
      }
    }
    for (const th of thes) {
      th.addEventListener("click", (event) => {
        let field = th.getAttribute("field");
        let type = 0;
        if (th.classList.contains(orderClassStr)) {
          th.classList.remove(orderClassStr);
          th.classList.add(orderAscClassStr);
          type = 1;
        } else if (th.classList.contains(orderAscClassStr)) {
          th.classList.remove(orderAscClassStr);
          th.classList.add(orderDescClassStr);
          type = 2;
        } else if (th.classList.contains(orderDescClassStr)) {
          th.classList.remove(orderDescClassStr);
          th.classList.add(orderAscClassStr);
          type = 1;
        }
        let url = window.location.href;
        url = setUrlParam(url, "orderby", field);
        switch (type) {
          case 1:
            url = setUrlParam(url, "ordertype", 1);
            break;
          case 2:
            url = setUrlParam(url, "ordertype", 2);
            break;
          default:
            url = setUrlParam(url, "ordertype", 1);
            break;
        }
        window.location.href = url;
      });
    }
  };

  // src/ts/xq-page-size.ts
  var bindPageSize = () => {
    const pageSizeId = getOption("pageSizeId");
    const pageSize = document.querySelector(pageSizeId);
    if (pageSize) {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has("page-size")) {
        const param = urlParams.get("page-size");
        pageSize.value = param ?? "10";
      }
      pageSize.addEventListener("change", (event) => {
        const target = event.currentTarget;
        const size = target.value;
        let url = window.location.href;
        url = setUrlParam(url, "page-size", size);
        window.location.href = url;
      });
    }
  };

  // src/ts/xq-export.ts
  var bindExport = () => {
    const table2 = getTable();
    const exportBtnClass = getOption("exportBtnClass");
    const export_btn = table2.querySelector(exportBtnClass);
    if (export_btn) {
      export_btn.addEventListener("click", () => {
        const url = new URL(window.location.href);
        let actionUrl = url.origin + url.pathname;
        actionUrl = actionUrl.slice(0, Math.max(0, actionUrl.lastIndexOf("/")));
        actionUrl = actionUrl + "/export";
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.size > 0) {
          actionUrl = actionUrl + "?" + urlParams.toString();
        }
        const id = "xq-export-form";
        let export_form = document.querySelector("#" + id);
        if (export_form) {
          export_form.setAttribute("action", actionUrl);
        } else {
          const export_form_str = '<form action="' + actionUrl + '" method="post" style="display: none;" id="' + id + '"></form>';
          append(document.body, export_form_str);
          export_form = document.querySelector("#" + id);
        }
        export_form.submit();
      });
    }
  };

  // src/ts/xq-twofactor.ts
  var import_qrcode = __toESM(require_browser());
  var showResult = (box, ok, message) => {
    box.className = "xq-twofactor-result alert " + (ok ? "alert-success" : "alert-danger");
    box.textContent = message;
    box.hidden = false;
  };
  var drawQr = (setup) => {
    const uri = setup.getAttribute("data-uri");
    const slot = setup.querySelector(".xq-twofactor-qr");
    if (!uri || !slot) {
      return;
    }
    const canvas = document.createElement("canvas");
    import_qrcode.default.toCanvas(canvas, uri, { errorCorrectionLevel: "M", margin: 2, width: 220 }, (err) => {
      if (err) {
        const p = document.createElement("p");
        p.className = "xq-twofactor-qr-failed";
        p.textContent = "\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u6539\u7528\u4E0B\u65B9\u5BC6\u94A5\u624B\u52A8\u8F93\u5165.";
        slot.appendChild(p);
        return;
      }
      slot.appendChild(canvas);
    });
  };
  var legacyCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };
  var bindCopy2 = (setup) => {
    const btn = setup.querySelector(".xq-twofactor-copy");
    const secret = setup.getAttribute("data-secret");
    if (!btn || !secret) {
      return;
    }
    btn.hidden = false;
    btn.addEventListener("click", () => {
      const back = (ok) => {
        btn.textContent = ok ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5931\u8D25";
        window.setTimeout(() => {
          btn.textContent = "\u590D\u5236";
        }, 2e3);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(secret).then(() => back(true), () => back(legacyCopy(secret)));
      } else {
        back(legacyCopy(secret));
      }
    });
  };
  var buildBody = (form, submitter) => {
    let data = null;
    if (submitter) {
      try {
        data = new FormData(form, submitter);
      } catch (e) {
        data = null;
      }
    }
    if (!data) {
      data = new FormData(form);
    }
    const name = submitter ? submitter.getAttribute("name") : null;
    if (name && data.get(name) === null) {
      data.append(name, submitter ? submitter.getAttribute("value") || "1" : "1");
    }
    return data;
  };
  var apiUrl = (form) => {
    const url = new URL(form.action, window.location.href);
    url.searchParams.set("xq-api", "1");
    return url.toString();
  };
  var fieldRow = (form, name) => {
    const el2 = form.elements.namedItem(name);
    if (!el2) {
      return null;
    }
    return el2.closest(".form-group");
  };
  var setBusy = (form, busy) => {
    for (const btn of form.querySelectorAll('input[type="submit"],button[type="submit"]')) {
      btn.disabled = busy;
    }
  };
  var namedItem = (form, name) => {
    const el2 = form.elements.namedItem(name);
    return el2 ? el2 : null;
  };
  var syncState = (page, form) => {
    const bound = page.classList.contains("is-bound");
    const bind = namedItem(form, "bind");
    const unbind = namedItem(form, "unbind");
    const codeRow = fieldRow(form, "twofactor");
    if (bound) {
      if (bind) {
        bind.hidden = true;
      }
      if (unbind) {
        unbind.hidden = false;
      }
      if (codeRow) {
        codeRow.hidden = true;
      }
    } else if (!page.querySelector(".xq-twofactor-setup")) {
      if (bind) {
        bind.hidden = true;
      }
      if (unbind) {
        unbind.hidden = true;
      }
      if (codeRow) {
        codeRow.hidden = true;
      }
    } else {
      if (unbind) {
        unbind.hidden = true;
      }
    }
  };
  var afterBind = (page, form) => {
    page.classList.add("is-bound");
    const setup = page.querySelector(".xq-twofactor-setup");
    if (setup) {
      setup.hidden = true;
    }
    const pwd = namedItem(form, "password");
    if (pwd) {
      pwd.value = "";
    }
    syncState(page, form);
  };
  var bindForm = (page, form) => {
    let result = page.querySelector(".xq-twofactor-result");
    if (!result) {
      result = document.createElement("div");
      result.className = "xq-twofactor-result";
      result.hidden = true;
      if (form.parentNode) {
        form.parentNode.insertBefore(result, form);
      }
    }
    const box = result;
    let clicked = null;
    for (const btn of form.querySelectorAll('input[type="submit"],button[type="submit"]')) {
      btn.addEventListener("click", () => {
        clicked = btn;
      });
    }
    syncState(page, form);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitter = event.submitter || clicked;
      const unbinding = !!submitter && submitter.getAttribute("name") === "unbind";
      setBusy(form, true);
      fetch(apiUrl(form), {
        body: buildBody(form, submitter),
        method: "POST"
      }).then((response) => {
        return response.json();
      }).then((data) => {
        const ok = !!data && Number(data.code) === 200;
        const message = data && data.message ? String(data.message) : ok ? "\u64CD\u4F5C\u6210\u529F" : "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
        showResult(box, ok, message);
        if (ok) {
          if (unbinding) {
            window.location.reload();
          } else {
            afterBind(page, form);
          }
        } else {
          const code = namedItem(form, "twofactor");
          if (code) {
            code.value = "";
            code.focus();
          }
        }
      }).catch(() => {
        showResult(box, false, "\u7F51\u7EDC\u5F02\u5E38\uFF0C\u672C\u6B21\u63D0\u4EA4\u6CA1\u6709\u9001\u8FBE\uFF0C\u8BF7\u91CD\u8BD5");
      }).finally(() => {
        setBusy(form, false);
      });
    });
  };
  var bindTwofactor = () => {
    const page = document.querySelector(".xq-twofactor-page");
    if (!page) {
      return;
    }
    const setup = page.querySelector(".xq-twofactor-setup");
    if (setup) {
      drawQr(setup);
      bindCopy2(setup);
    }
    const form = page.querySelector("form");
    if (form) {
      bindForm(page, form);
    }
  };

  // src/ts/xq-twofactor-code.ts
  var CODE_LEN = 6;
  var FMT_TIP = "\u8BF7\u8F93\u5165 6 \u4F4D\u6570\u5B57\u9A8C\u8BC1\u7801";
  var BUSY_TIP = "\u6B63\u5728\u6821\u9A8C\u2026";
  var FAIL_TIP = "\u4E8C\u6B21\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u91CD\u65B0\u8F93\u5165";
  var HAS_CAPTCHA = ".xq-captcha";
  var API_KEY = "xq-twofactor-api";
  var apiBroken = () => {
    try {
      return window.sessionStorage.getItem(API_KEY) === "broken";
    } catch (e) {
      return false;
    }
  };
  var markApiBroken = () => {
    try {
      window.sessionStorage.setItem(API_KEY, "broken");
    } catch (e) {
    }
  };
  var bindTwofactorCode = () => {
    if (!hasModal()) {
      return;
    }
    const inputs = document.querySelectorAll(".xq-twofactor");
    for (const input of inputs) {
      const checkUrl = input.getAttribute("data-twofactor-check");
      const form = input.closest("form");
      if (!checkUrl || !form) {
        continue;
      }
      const accountName = input.getAttribute("data-twofactor-account") || "username";
      const accountEl = form.elements.namedItem(accountName);
      if (!accountEl) {
        continue;
      }
      const row = rowOf(input);
      if (!row) {
        continue;
      }
      const field = input;
      row.classList.add("xq-twofactor-row");
      const wipe = () => {
        field.value = "";
        row.hidden = !probeErrored();
      };
      wipe();
      window.addEventListener("pageshow", wipe);
      const buttons = form.querySelectorAll('button[type="submit"],input[type="submit"]');
      let clicked = null;
      for (const btn of buttons) {
        btn.addEventListener("click", () => {
          clicked = btn;
        });
      }
      let submitting = false;
      const passForm = (submitter) => {
        submitting = true;
        if (form.requestSubmit) {
          form.requestSubmit(submitter);
        } else {
          form.submit();
        }
        window.setTimeout(() => {
          submitting = false;
        }, 0);
      };
      form.addEventListener("submit", (event) => {
        if (submitting || !row.hidden) {
          return;
        }
        const submitter = clicked || (buttons.length === 1 ? buttons[0] : null);
        if (!submitter) {
          row.hidden = false;
          return;
        }
        event.preventDefault();
        const account = accountEl.value;
        fetch(checkUrl, {
          body: JSON.stringify({ username: account }),
          headers: {
            "content-type": "application/json"
          },
          method: "POST"
        }).then((response) => {
          return response.json();
        }).then((data) => {
          const answered = !!data && Number(data.code) === 200 && !!data.data;
          rememberProbe(answered);
          if (answered && Number(data.data.need) === 1) {
            if (!askCode(form, field, submitter, passForm)) {
              giveUp(field, submitter, passForm);
            }
          } else {
            if (!answered) {
              row.hidden = false;
            }
            passForm(submitter);
          }
        }).catch(() => {
          giveUp(field, submitter, passForm);
        });
      });
    }
  };
  var giveUp = (field, submitter, passForm) => {
    rememberProbe(false);
    field.value = "";
    const row = rowOf(field);
    if (row) {
      row.hidden = false;
    }
    passForm(submitter);
  };
  var askCode = (form, field, submitter, passForm) => {
    let busy = false;
    xqConfirm({
      type: "confirm",
      title: "\u4E8C\u6B21\u9A8C\u8BC1",
      size: "modal-sm",
      content: '\u8BF7\u8F93\u5165\u9A8C\u8BC1\u5668 App \u7684 6 \u4F4D\u53E3\u4EE4\u3002<input class="form-control mt-2 xq-twofactor-code" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"><div class="text-danger small mt-1 xq-twofactor-code-tip" hidden></div>'
    });
    const modal = document.getElementById("xq-bs-modal");
    if (!modal) {
      return false;
    }
    const box = modal.querySelector(".xq-twofactor-code");
    const tip = modal.querySelector(".xq-twofactor-code-tip");
    const footer = modal.querySelector(".modal-footer");
    if (!box || !tip || !footer) {
      return false;
    }
    const showTip = (text) => {
      tip.textContent = text;
      tip.hidden = false;
    };
    const send = () => {
      const code = box.value.replace(/\D/g, "");
      if (form.querySelector(HAS_CAPTCHA) || apiBroken()) {
        field.value = code;
        closeDialog(modal);
        passForm(submitter);
        return;
      }
      field.value = code;
      busy = true;
      showTip(BUSY_TIP);
      fetch(apiUrl2(form), { body: buildBody2(form, submitter), method: "POST" }).then((response) => {
        return response.json();
      }).then((data) => {
        const ok = !!data && Number(data.code) === 200;
        const message = data && data.message ? String(data.message) : "";
        if (ok) {
          field.value = "";
          window.location.href = backUrl(form);
          return;
        }
        busy = false;
        field.value = "";
        box.value = "";
        showTip(message || FAIL_TIP);
        box.focus();
      }).catch(() => {
        busy = false;
        markApiBroken();
        closeDialog(modal);
        passForm(submitter);
      });
    };
    footer.addEventListener("click", (event) => {
      const target = event.target;
      if (!target || !target.closest("#xq-bs-modal-confirm")) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (busy) {
        showTip(BUSY_TIP);
        return;
      }
      if (box.value.replace(/\D/g, "").length !== CODE_LEN) {
        showTip(FMT_TIP);
        box.focus();
        return;
      }
      send();
    }, true);
    box.focus();
    return true;
  };
  var closeDialog = (modal) => {
    const Modal = window.bootstrap.Modal;
    const inst = Modal.getInstance(modal);
    if (inst) {
      inst.hide();
    } else {
      modal.remove();
    }
  };
  var apiUrl2 = (form) => {
    const url = new URL(form.action, window.location.href);
    url.searchParams.set("xq-api", "1");
    return url.toString();
  };
  var backUrl = (form) => {
    return new URL(form.action, window.location.href).toString();
  };
  var buildBody2 = (form, submitter) => {
    let data = null;
    try {
      data = new FormData(form, submitter);
    } catch (e) {
      data = null;
    }
    if (!data) {
      data = new FormData(form);
    }
    const name = submitter.getAttribute("name");
    if (name && data.get(name) === null) {
      data.append(name, submitter.getAttribute("value") || "1");
    }
    return data;
  };
  var hasModal = () => {
    const bs = window.bootstrap;
    return !!bs && !!bs.Modal;
  };
  var rowOf = (input) => {
    const row = input.closest(".input-group") || input.closest(".form-group") || input.parentElement;
    return row ? row : null;
  };
  var PROBE_KEY = "xq-twofactor-probe";
  var probeErrored = () => {
    try {
      return window.sessionStorage.getItem(PROBE_KEY) === "error";
    } catch (e) {
      return false;
    }
  };
  var rememberProbe = (ok) => {
    try {
      window.sessionStorage.setItem(PROBE_KEY, ok ? "ok" : "error");
    } catch (e) {
    }
  };

  // node_modules/xq-rows/dist/index.mjs
  var GRIP = '<span class="xq-rows-grip text-muted me-2" draggable="true" title="\u62D6\u52A8\u6392\u5E8F" style="cursor:move">&#8801;</span>';
  var DEFAULT_TEXTS = {
    add: "\u6DFB\u52A0",
    edit: "\u7F16\u8F91",
    rowEdit: "\u7F16\u8F91",
    del: "\u5220\u9664",
    none: "\u6682\u65E0\u6570\u636E"
  };
  var HTML_ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  };
  var escapeText = (value) => {
    return String(value).replace(/[&<>"]/g, (ch) => HTML_ESCAPES[ch]);
  };
  var inputOf = (box) => {
    return box.querySelector("input[type=hidden]");
  };
  var textsOf = (box) => {
    let texts = {};
    try {
      texts = JSON.parse(inputOf(box)?.getAttribute("data-rows") || "{}");
    } catch (err) {
      texts = {};
    }
    return Object.assign({}, DEFAULT_TEXTS, texts);
  };
  var fieldsOf = (box) => {
    const out = [];
    const heads = box.querySelectorAll("thead th[field]");
    for (const head of heads) {
      const field = head.getAttribute("field");
      if (field) {
        out.push(field);
      }
    }
    return out;
  };
  var dictsOf = (box) => {
    const out = {};
    const selects = box.querySelectorAll(".xq-rows-proto select[data-key]");
    for (const select of selects) {
      const key = select.getAttribute("data-key");
      if (!key) {
        continue;
      }
      const map = {};
      if (select instanceof HTMLSelectElement) {
        for (const option of select.options) {
          if (option.value !== "") {
            map[option.value] = option.text;
          }
        }
      }
      out[key] = map;
    }
    return out;
  };
  var readRows = (box) => {
    const raw = inputOf(box)?.value || "";
    if (raw === "") {
      return [];
    }
    try {
      return JSON.parse(raw) || [];
    } catch (err) {
      return [];
    }
  };
  var sortEnabled = (box) => {
    return box.classList.contains("xq-rows-sort");
  };
  var drawRows = (box) => {
    const body = box.querySelector(".xq-rows-body");
    if (!body) {
      return;
    }
    const fields = fieldsOf(box);
    const dicts = dictsOf(box);
    const names = textsOf(box);
    const rows = readRows(box);
    const grip = sortEnabled(box) ? GRIP : "";
    let html = "";
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      html += '<tr data-i="' + String(i) + '">';
      for (const field of fields) {
        const value = row[field] === void 0 ? "" : String(row[field]);
        const label = dicts[field] && dicts[field][value] ? dicts[field][value] : row[field + "_text"] || value;
        html += "<td>" + escapeText(label) + "</td>";
      }
      html += "<td>" + grip + '<a href="javascript:;" class="xq-rows-edit me-2">' + escapeText(names.rowEdit) + "</a>";
      html += '<a href="javascript:;" class="xq-rows-del text-danger">' + escapeText(names.del) + "</a></td>";
      html += "</tr>";
    }
    if (rows.length === 0) {
      html = '<tr><td colspan="' + String(fields.length + 1) + '" class="text-secondary">' + escapeText(names.none) + "</td></tr>";
    }
    body.innerHTML = html;
  };
  var writeRows = (box, rows) => {
    const input = inputOf(box);
    if (input) {
      input.value = rows.length ? JSON.stringify(rows) : "";
    }
    drawRows(box);
  };
  var onSortUpdate = (box) => {
    const body = box.querySelector(".xq-rows-body");
    if (!body) {
      return;
    }
    const rows = readRows(box);
    const next2 = [];
    const trs = body.querySelectorAll("tr[data-i]");
    for (const tr of trs) {
      const at = Number(tr.getAttribute("data-i"));
      if (rows[at] !== void 0) {
        next2.push(rows[at]);
      }
    }
    if (next2.length !== rows.length) {
      drawRows(box);
      return;
    }
    const input = inputOf(box);
    if (input) {
      input.value = next2.length ? JSON.stringify(next2) : "";
    }
    trs.forEach((tr, i) => {
      tr.setAttribute("data-i", String(i));
    });
  };
  var bindSort = (box) => {
    const body = box.querySelector(".xq-rows-body");
    if (!body) {
      return;
    }
    sortable(body, {
      items: "tr[data-i]",
      handle: ".xq-rows-grip",
      placeholder: '<tr><td class="table-light" colspan="' + String(fieldsOf(box).length + 1) + '">&nbsp;</td></tr>'
    });
    body.addEventListener("sortupdate", () => {
      onSortUpdate(box);
    });
  };
  var prototypeOf = (box) => {
    const proto = box.querySelector(".xq-rows-proto");
    return proto ? proto.innerHTML.replace(/ disabled(=("[^"]*")|='[^']*')?/g, "") : "";
  };
  var pickedOf = (el2) => {
    if (el2 instanceof HTMLSelectElement) {
      const option = el2.options[el2.selectedIndex];
      return { value: option ? option.value : "", text: option ? option.text : "" };
    }
    const value = el2 instanceof HTMLInputElement || el2 instanceof HTMLTextAreaElement ? el2.value : "";
    return { value, text: value };
  };
  var openModal = (box, index) => {
    if (document.querySelector("#xq-bs-modal.show")) {
      return;
    }
    const rows = readRows(box);
    const row = index === null ? {} : rows[index];
    const editing = index !== null;
    const names = textsOf(box);
    let modal = null;
    xqConfirm({
      title: editing ? names.edit : names.add,
      type: "confirm",
      content: prototypeOf(box),
      confirm: () => {
        if (!modal) {
          return;
        }
        const inputs = modal.querySelectorAll("[data-key]");
        const next2 = {};
        for (const el2 of inputs) {
          const key = el2.getAttribute("data-key");
          if (key) {
            const picked = pickedOf(el2);
            next2[key] = picked.value;
            next2[key + "_text"] = picked.text;
          }
        }
        const first = fieldsOf(box)[0];
        if (first && next2[first] === "") {
          return;
        }
        const all = readRows(box);
        if (editing && index !== null) {
          all[index] = next2;
        } else {
          if (first) {
            for (let j = 0; j < all.length; j++) {
              if (all[j][first] === next2[first]) {
                all[j] = next2;
                writeRows(box, all);
                return;
              }
            }
          }
          all.push(next2);
        }
        writeRows(box, all);
      }
    });
    modal = document.querySelector("#xq-bs-modal.show");
    if (editing && modal && row) {
      const fills = modal.querySelectorAll("[data-key]");
      for (const el2 of fills) {
        const key = el2.getAttribute("data-key");
        if (key && row[key] !== void 0 && (el2 instanceof HTMLSelectElement || el2 instanceof HTMLInputElement || el2 instanceof HTMLTextAreaElement)) {
          el2.value = String(row[key]);
        }
      }
    }
  };
  var indexOfRow = (box, node) => {
    const tr = node.closest("tr");
    const list = box.querySelectorAll(".xq-rows-body tr");
    let at = -1;
    list.forEach((row, i) => {
      if (row === tr) {
        at = i;
      }
    });
    return at;
  };
  var onRowsClick = (event) => {
    const target = event.target;
    if (!target || !target.closest) {
      return;
    }
    const add = target.closest(".xq-rows-add");
    if (add) {
      const box2 = add.closest(".xq-rows");
      if (box2) {
        openModal(box2, null);
      }
      return;
    }
    const box = target.closest(".xq-rows");
    if (!box) {
      return;
    }
    const edit = target.closest(".xq-rows-edit");
    if (edit) {
      const at = indexOfRow(box, edit);
      if (at >= 0) {
        openModal(box, at);
      }
      return;
    }
    const del = target.closest(".xq-rows-del");
    if (del) {
      const rows = readRows(box);
      const pos = indexOfRow(box, del);
      if (pos >= 0) {
        rows.splice(pos, 1);
        writeRows(box, rows);
      }
    }
  };
  var bindRows = () => {
    document.addEventListener("click", onRowsClick);
    const boxes = document.querySelectorAll(".xq-rows");
    for (const box of boxes) {
      drawRows(box);
      if (sortEnabled(box)) {
        bindSort(box);
      }
    }
  };
  window.xqRows = bindRows;

  // src/ts/xq-init.ts
  var init = () => {
    const table2 = getTable();
    if (table2) {
      bindOrder();
      bindPageSize();
      const tres = table2.querySelectorAll("tr");
      for (const tr of tres) {
        bindView(tr);
        bindEdit(tr);
        bindDelete(tr);
        bindChange(tr);
        bindCopy(tr);
      }
      bindCheckAll();
      bindAdd();
      bindBatch();
      bindExport();
      bindDrag();
    }
    bindBack();
    bindAuth();
    bindDatascope();
    bindFileinput();
    if (document.querySelector(".xq-rows")) {
      bindRows();
    }
    if (document.querySelector(".xq-twofactor-page")) {
      bindTwofactor();
    }
    if (document.querySelector(".xq-twofactor[data-twofactor-check]")) {
      bindTwofactorCode();
    }
  };

  // src/ts/index.ts
  var xqTableList = (options = {}) => {
    setOption(options);
    init();
  };
  domReady(() => {
    xqTableList();
  });
})();
/*! Bundled license information:

xq-util/dist/index.mjs:
  (*!
   * xq-util v1.0.4 (http://xqkeji.cn/)
   * Author xqkeji.cn
   * LICENSE SSPL-1.0
   * Copyright 2023 xqkeji.cn
   *)

xq-confirm/dist/index.mjs:
  (*!
   * xq-confirm v1.0.9 (https://xqkeji.cn/demo/xq-confirm)
   * Author xqkeji.cn
   * LICENSE AGPL-3.0-only OR LicenseRef-xqkeji-commercial
   * Copyright 2023 xqkeji.cn
   *)

xq-mask/dist/index.mjs:
  (*!
   * xq-mask v1.0.3 (https://xqkeji.cn/demo/xq-mask)
   * Author xqkeji.cn
   * LICENSE SSPL-1.0
   * Copyright 2024 xqkeji.cn
   *)

xq-html5sortable/dist/index.mjs:
  (*!
   * xq-html5sortable v1.0.2 (https://xqkeji.cn/)
   * Author xqkeji.cn
   * LICENSE MIT
   * Copyright 2023 xqkeji.cn
   *)

xq-rows/dist/index.mjs:
  (*!
   * xq-rows v0.3.0 (https://xqkeji.cn/)
   * Author xqkeji.cn
   * LICENSE AGPL-3.0-only OR LicenseRef-xqkeji-commercial
   * Copyright 2026 xqkeji.cn
   *)
*/
