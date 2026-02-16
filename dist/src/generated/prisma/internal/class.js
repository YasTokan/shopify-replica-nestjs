"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.4.0",
    "engineVersion": "ab56fe763f921d033a6c195e7ddeb3e255bdbb57",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider     = \"prisma-client\"\n  output       = \"../src/generated/prisma\"\n  moduleFormat = \"cjs\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel User {\n  id        Int      @id @default(autoincrement())\n  email     String   @unique\n  password  String\n  name      String?\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  bookmarks Bookmark[]\n}\n\nmodel Product {\n  id          Int      @id @default(autoincrement())\n  name        String\n  description String?\n  price       Float\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt\n}\n\nmodel Bookmark {\n  id Int @id @default(autoincrement())\n\n  name        String\n  description String?\n\n  link String\n\n  userId Int\n  user   User @relation(fields: [userId], references: [id])\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"bookmarks\",\"kind\":\"object\",\"type\":\"Bookmark\",\"relationName\":\"BookmarkToUser\"}],\"dbName\":null},\"Product\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"price\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"Bookmark\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"link\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"BookmarkToUser\"}],\"dbName\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"user\",\"bookmarks\",\"_count\",\"User.findUnique\",\"User.findUniqueOrThrow\",\"User.findFirst\",\"User.findFirstOrThrow\",\"User.findMany\",\"data\",\"User.createOne\",\"User.createMany\",\"User.createManyAndReturn\",\"User.updateOne\",\"User.updateMany\",\"User.updateManyAndReturn\",\"create\",\"update\",\"User.upsertOne\",\"User.deleteOne\",\"User.deleteMany\",\"having\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"User.groupBy\",\"User.aggregate\",\"Product.findUnique\",\"Product.findUniqueOrThrow\",\"Product.findFirst\",\"Product.findFirstOrThrow\",\"Product.findMany\",\"Product.createOne\",\"Product.createMany\",\"Product.createManyAndReturn\",\"Product.updateOne\",\"Product.updateMany\",\"Product.updateManyAndReturn\",\"Product.upsertOne\",\"Product.deleteOne\",\"Product.deleteMany\",\"Product.groupBy\",\"Product.aggregate\",\"Bookmark.findUnique\",\"Bookmark.findUniqueOrThrow\",\"Bookmark.findFirst\",\"Bookmark.findFirstOrThrow\",\"Bookmark.findMany\",\"Bookmark.createOne\",\"Bookmark.createMany\",\"Bookmark.createManyAndReturn\",\"Bookmark.updateOne\",\"Bookmark.updateMany\",\"Bookmark.updateManyAndReturn\",\"Bookmark.upsertOne\",\"Bookmark.deleteOne\",\"Bookmark.deleteMany\",\"Bookmark.groupBy\",\"Bookmark.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"name\",\"description\",\"link\",\"userId\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"contains\",\"startsWith\",\"endsWith\",\"not\",\"price\",\"createdAt\",\"updatedAt\",\"email\",\"password\",\"every\",\"some\",\"none\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "lwEgMAoEAABoACA-AABnADA_AAAJABBAAABnADBBAgAAAAFCAQBjACFSQABlACFTQABlACFUAQAAAAFVAQBiACEBAAAAAQAgCQMAAGoAID4AAGkAMD8AAAMAEEAAAGkAMEECAGEAIUIBAGIAIUMBAGMAIUQBAGIAIUUCAGEAIQIDAACRAQAgQwAAawAgCQMAAGoAID4AAGkAMD8AAAMAEEAAAGkAMEECAAAAAUIBAGIAIUMBAGMAIUQBAGIAIUUCAGEAIQMAAAADACABAAAEADACAAAFACABAAAAAwAgAQAAAAEAIAoEAABoACA-AABnADA_AAAJABBAAABnADBBAgBhACFCAQBjACFSQABlACFTQABlACFUAQBiACFVAQBiACECBAAAkAEAIEIAAGsAIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAcEAACPAQAgQQIAAAABQgEAAAABUkAAAAABU0AAAAABVAEAAAABVQEAAAABAQsAAA4AIAZBAgAAAAFCAQAAAAFSQAAAAAFTQAAAAAFUAQAAAAFVAQAAAAEBCwAAEAAwAQsAABAAMAcEAACCAQAgQQIAcwAhQgEAcgAhUkAAfAAhU0AAfAAhVAEAcQAhVQEAcQAhAgAAAAEAIAsAABMAIAZBAgBzACFCAQByACFSQAB8ACFTQAB8ACFUAQBxACFVAQBxACECAAAACQAgCwAAFQAgAgAAAAkAIAsAABUAIAMAAAABACASAAAOACATAAATACABAAAAAQAgAQAAAAkAIAYFAAB9ACAYAAB-ACAZAACBAQAgGgAAgAEAIBsAAH8AIEIAAGsAIAk-AABmADA_AAAcABBAAABmADBBAgBPACFCAQBRACFSQABcACFTQABcACFUAQBQACFVAQBQACEDAAAACQAgAQAAGwAwFwAAHAAgAwAAAAkAIAEAAAoAMAIAAAEAIAk-AABgADA_AAAiABBAAABgADBBAgAAAAFCAQBiACFDAQBjACFRCABkACFSQABlACFTQABlACEBAAAAHwAgAQAAAB8AIAk-AABgADA_AAAiABBAAABgADBBAgBhACFCAQBiACFDAQBjACFRCABkACFSQABlACFTQABlACEBQwAAawAgAwAAACIAIAEAACMAMAIAAB8AIAMAAAAiACABAAAjADACAAAfACADAAAAIgAgAQAAIwAwAgAAHwAgBkECAAAAAUIBAAAAAUMBAAAAAVEIAAAAAVJAAAAAAVNAAAAAAQELAAAnACAGQQIAAAABQgEAAAABQwEAAAABUQgAAAABUkAAAAABU0AAAAABAQsAACkAMAELAAApADAGQQIAcwAhQgEAcQAhQwEAcgAhUQgAewAhUkAAfAAhU0AAfAAhAgAAAB8AIAsAACwAIAZBAgBzACFCAQBxACFDAQByACFRCAB7ACFSQAB8ACFTQAB8ACECAAAAIgAgCwAALgAgAgAAACIAIAsAAC4AIAMAAAAfACASAAAnACATAAAsACABAAAAHwAgAQAAACIAIAYFAAB2ACAYAAB3ACAZAAB6ACAaAAB5ACAbAAB4ACBDAABrACAJPgAAWgAwPwAANQAQQAAAWgAwQQIATwAhQgEAUAAhQwEAUQAhUQgAWwAhUkAAXAAhU0AAXAAhAwAAACIAIAEAADQAMBcAADUAIAMAAAAiACABAAAjADACAAAfACABAAAABQAgAQAAAAUAIAMAAAADACABAAAEADACAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAYDAAB1ACBBAgAAAAFCAQAAAAFDAQAAAAFEAQAAAAFFAgAAAAEBCwAAPQAgBUECAAAAAUIBAAAAAUMBAAAAAUQBAAAAAUUCAAAAAQELAAA_ADABCwAAPwAwBgMAAHQAIEECAHMAIUIBAHEAIUMBAHIAIUQBAHEAIUUCAHMAIQIAAAAFACALAABCACAFQQIAcwAhQgEAcQAhQwEAcgAhRAEAcQAhRQIAcwAhAgAAAAMAIAsAAEQAIAIAAAADACALAABEACADAAAABQAgEgAAPQAgEwAAQgAgAQAAAAUAIAEAAAADACAGBQAAbAAgGAAAbQAgGQAAcAAgGgAAbwAgGwAAbgAgQwAAawAgCD4AAE4AMD8AAEsAEEAAAE4AMEECAE8AIUIBAFAAIUMBAFEAIUQBAFAAIUUCAE8AIQMAAAADACABAABKADAXAABLACADAAAAAwAgAQAABAAwAgAABQAgCD4AAE4AMD8AAEsAEEAAAE4AMEECAE8AIUIBAFAAIUMBAFEAIUQBAFAAIUUCAE8AIQ0FAABWACAYAABZACAZAABWACAaAABWACAbAABWACBGAgAAAAFHAgAAAARIAgAAAARJAgAAAAFKAgAAAAFLAgAAAAFMAgAAAAFQAgBYACEOBQAAVgAgGgAAVwAgGwAAVwAgRgEAAAABRwEAAAAESAEAAAAESQEAAAABSgEAAAABSwEAAAABTAEAAAABTQEAAAABTgEAAAABTwEAAAABUAEAVQAhDgUAAFMAIBoAAFQAIBsAAFQAIEYBAAAAAUcBAAAABUgBAAAABUkBAAAAAUoBAAAAAUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAAAAAVABAFIAIQ4FAABTACAaAABUACAbAABUACBGAQAAAAFHAQAAAAVIAQAAAAVJAQAAAAFKAQAAAAFLAQAAAAFMAQAAAAFNAQAAAAFOAQAAAAFPAQAAAAFQAQBSACEIRgIAAAABRwIAAAAFSAIAAAAFSQIAAAABSgIAAAABSwIAAAABTAIAAAABUAIAUwAhC0YBAAAAAUcBAAAABUgBAAAABUkBAAAAAUoBAAAAAUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAAAAAVABAFQAIQ4FAABWACAaAABXACAbAABXACBGAQAAAAFHAQAAAARIAQAAAARJAQAAAAFKAQAAAAFLAQAAAAFMAQAAAAFNAQAAAAFOAQAAAAFPAQAAAAFQAQBVACEIRgIAAAABRwIAAAAESAIAAAAESQIAAAABSgIAAAABSwIAAAABTAIAAAABUAIAVgAhC0YBAAAAAUcBAAAABEgBAAAABEkBAAAAAUoBAAAAAUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAAAAAVABAFcAIQ0FAABWACAYAABZACAZAABWACAaAABWACAbAABWACBGAgAAAAFHAgAAAARIAgAAAARJAgAAAAFKAgAAAAFLAgAAAAFMAgAAAAFQAgBYACEIRggAAAABRwgAAAAESAgAAAAESQgAAAABSggAAAABSwgAAAABTAgAAAABUAgAWQAhCT4AAFoAMD8AADUAEEAAAFoAMEECAE8AIUIBAFAAIUMBAFEAIVEIAFsAIVJAAFwAIVNAAFwAIQ0FAABWACAYAABZACAZAABZACAaAABZACAbAABZACBGCAAAAAFHCAAAAARICAAAAARJCAAAAAFKCAAAAAFLCAAAAAFMCAAAAAFQCABfACELBQAAVgAgGgAAXgAgGwAAXgAgRkAAAAABR0AAAAAESEAAAAAESUAAAAABSkAAAAABS0AAAAABTEAAAAABUEAAXQAhCwUAAFYAIBoAAF4AIBsAAF4AIEZAAAAAAUdAAAAABEhAAAAABElAAAAAAUpAAAAAAUtAAAAAAUxAAAAAAVBAAF0AIQhGQAAAAAFHQAAAAARIQAAAAARJQAAAAAFKQAAAAAFLQAAAAAFMQAAAAAFQQABeACENBQAAVgAgGAAAWQAgGQAAWQAgGgAAWQAgGwAAWQAgRggAAAABRwgAAAAESAgAAAAESQgAAAABSggAAAABSwgAAAABTAgAAAABUAgAXwAhCT4AAGAAMD8AACIAEEAAAGAAMEECAGEAIUIBAGIAIUMBAGMAIVEIAGQAIVJAAGUAIVNAAGUAIQhGAgAAAAFHAgAAAARIAgAAAARJAgAAAAFKAgAAAAFLAgAAAAFMAgAAAAFQAgBWACELRgEAAAABRwEAAAAESAEAAAAESQEAAAABSgEAAAABSwEAAAABTAEAAAABTQEAAAABTgEAAAABTwEAAAABUAEAVwAhC0YBAAAAAUcBAAAABUgBAAAABUkBAAAAAUoBAAAAAUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAAAAAVABAFQAIQhGCAAAAAFHCAAAAARICAAAAARJCAAAAAFKCAAAAAFLCAAAAAFMCAAAAAFQCABZACEIRkAAAAABR0AAAAAESEAAAAAESUAAAAABSkAAAAABS0AAAAABTEAAAAABUEAAXgAhCT4AAGYAMD8AABwAEEAAAGYAMEECAE8AIUIBAFEAIVJAAFwAIVNAAFwAIVQBAFAAIVUBAFAAIQoEAABoACA-AABnADA_AAAJABBAAABnADBBAgBhACFCAQBjACFSQABlACFTQABlACFUAQBiACFVAQBiACEDVgAAAwAgVwAAAwAgWAAAAwAgCQMAAGoAID4AAGkAMD8AAAMAEEAAAGkAMEECAGEAIUIBAGIAIUMBAGMAIUQBAGIAIUUCAGEAIQwEAABoACA-AABnADA_AAAJABBAAABnADBBAgBhACFCAQBjACFSQABlACFTQABlACFUAQBiACFVAQBiACFZAAAJACBaAAAJACAAAAAAAAABXgEAAAABAV4BAAAAAQVeAgAAAAFkAgAAAAFlAgAAAAFmAgAAAAFnAgAAAAEFEgAAkwEAIBMAAJYBACBbAACUAQAgXAAAlQEAIGEAAAEAIAMSAACTAQAgWwAAlAEAIGEAAAEAIAAAAAAABV4IAAAAAWQIAAAAAWUIAAAAAWYIAAAAAWcIAAAAAQFeQAAAAAEAAAAAAAsSAACDAQAwEwAAiAEAMFsAAIQBADBcAACFAQAwXQAAhgEAIF4AAIcBADBfAACHAQAwYAAAhwEAMGEAAIcBADBiAACJAQAwYwAAigEAMARBAgAAAAFCAQAAAAFDAQAAAAFEAQAAAAECAAAABQAgEgAAjgEAIAMAAAAFACASAACOAQAgEwAAjQEAIAELAACSAQAwCQMAAGoAID4AAGkAMD8AAAMAEEAAAGkAMEECAAAAAUIBAGIAIUMBAGMAIUQBAGIAIUUCAGEAIQIAAAAFACALAACNAQAgAgAAAIsBACALAACMAQAgCD4AAIoBADA_AACLAQAQQAAAigEAMEECAGEAIUIBAGIAIUMBAGMAIUQBAGIAIUUCAGEAIQg-AACKAQAwPwAAiwEAEEAAAIoBADBBAgBhACFCAQBiACFDAQBjACFEAQBiACFFAgBhACEEQQIAcwAhQgEAcQAhQwEAcgAhRAEAcQAhBEECAHMAIUIBAHEAIUMBAHIAIUQBAHEAIQRBAgAAAAFCAQAAAAFDAQAAAAFEAQAAAAEEEgAAgwEAMFsAAIQBADBdAACGAQAgYQAAhwEAMAACBAAAkAEAIEIAAGsAIARBAgAAAAFCAQAAAAFDAQAAAAFEAQAAAAEGQQIAAAABQgEAAAABUkAAAAABU0AAAAABVAEAAAABVQEAAAABAgAAAAEAIBIAAJMBACADAAAACQAgEgAAkwEAIBMAAJcBACAIAAAACQAgCwAAlwEAIEECAHMAIUIBAHIAIVJAAHwAIVNAAHwAIVQBAHEAIVUBAHEAIQZBAgBzACFCAQByACFSQAB8ACFTQAB8ACFUAQBxACFVAQBxACECBAYCBQADAQMAAQEEBwAAAAAFBQAIGAAJGQAKGgALGwAMAAAAAAAFBQAIGAAJGQAKGgALGwAMAAAABQUAEhgAExkAFBoAFRsAFgAAAAAABQUAEhgAExkAFBoAFRsAFgEDAAEBAwABBQUAGxgAHBkAHRoAHhsAHwAAAAAABQUAGxgAHBkAHRoAHhsAHwYCAQcIAQgLAQkMAQoNAQwPAQ0RBA4SBQ8UARAWBBEXBhQYARUZARYaBBwdBx0eDR4gDh8hDiAkDiElDiImDiMoDiQqBCUrDyYtDicvBCgwECkxDioyDiszBCw2ES03Fy44Ai85AjA6AjE7AjI8AjM-AjRABDVBGDZDAjdFBDhGGTlHAjpIAjtJBDxMGj1NIA"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map