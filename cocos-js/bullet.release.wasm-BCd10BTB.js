System.register(['./_virtual_cc-Bp3RF3Ff.js'], (function (exports) {
  'use strict';
  var getDefaultExportFromCjs, _createForOfIteratorHelperLoose;
  return {
    setters: [function (module) {
      getDefaultExportFromCjs = module.g;
      _createForOfIteratorHelperLoose = module._;
    }],
    execute: (function () {

      function _mergeNamespaces(n, m) {
        m.forEach(function (e) {
          e && typeof e !== 'string' && !Array.isArray(e) && Object.keys(e).forEach(function (k) {
            if (k !== 'default' && !(k in n)) {
              var d = Object.getOwnPropertyDescriptor(e, k);
              Object.defineProperty(n, k, d.get ? d : {
                enumerable: true,
                get: function () { return e[k]; }
              });
            }
          });
        });
        return Object.freeze(n);
      }

      var bullet_release_wasm$2 = {exports: {}};

      (function (module, exports) {
        var Bullet = function () {
          var _scriptDir = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : undefined;
          return function (Bullet) {
            if (Bullet === undefined) {
              Bullet = {};
            }
            var Module = typeof Bullet != "undefined" ? Bullet : {};
            var readyPromiseResolve, readyPromiseReject;
            Module["ready"] = new Promise(function (resolve, reject) {
              readyPromiseResolve = resolve;
              readyPromiseReject = reject;
            });
            var moduleOverrides = Object.assign({}, Module);
            var ENVIRONMENT_IS_WEB = true;
            var scriptDirectory = "";
            function locateFile(path) {
              if (Module["locateFile"]) {
                return Module["locateFile"](path, scriptDirectory);
              }
              return scriptDirectory + path;
            }
            var readBinary;
            {
              if (typeof document != "undefined" && document.currentScript) {
                scriptDirectory = document.currentScript.src;
              }
              if (_scriptDir) {
                scriptDirectory = _scriptDir;
              }
              if (scriptDirectory.indexOf("blob:") !== 0) {
                scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
              } else {
                scriptDirectory = "";
              }
            }
            Module["print"] || console.log.bind(console);
            var err = Module["printErr"] || console.error.bind(console);
            Object.assign(Module, moduleOverrides);
            moduleOverrides = null;
            if (Module["arguments"]) Module["arguments"];
            if (Module["thisProgram"]) Module["thisProgram"];
            if (Module["quit"]) Module["quit"];
            var wasmBinary;
            if (Module["wasmBinary"]) wasmBinary = Module["wasmBinary"];
            Module["noExitRuntime"] || true;
            if (typeof WebAssembly != "object") {
              abort("no native wasm support detected");
            }
            var wasmMemory;
            var ABORT = false;
            var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
            function updateMemoryViews() {
              var b = wasmMemory.buffer;
              Module["HEAP8"] = HEAP8 = new Int8Array(b);
              Module["HEAP16"] = HEAP16 = new Int16Array(b);
              Module["HEAP32"] = HEAP32 = new Int32Array(b);
              Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
              Module["HEAPU16"] = HEAPU16 = new Uint16Array(b);
              Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
              Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
              Module["HEAPF64"] = HEAPF64 = new Float64Array(b);
            }
            var wasmTable;
            var __ATPRERUN__ = [];
            var __ATINIT__ = [];
            var __ATPOSTRUN__ = [];
            function preRun() {
              if (Module["preRun"]) {
                if (typeof Module["preRun"] == "function") Module["preRun"] = [Module["preRun"]];
                while (Module["preRun"].length) {
                  addOnPreRun(Module["preRun"].shift());
                }
              }
              callRuntimeCallbacks(__ATPRERUN__);
            }
            function initRuntime() {
              callRuntimeCallbacks(__ATINIT__);
            }
            function postRun() {
              if (Module["postRun"]) {
                if (typeof Module["postRun"] == "function") Module["postRun"] = [Module["postRun"]];
                while (Module["postRun"].length) {
                  addOnPostRun(Module["postRun"].shift());
                }
              }
              callRuntimeCallbacks(__ATPOSTRUN__);
            }
            function addOnPreRun(cb) {
              __ATPRERUN__.unshift(cb);
            }
            function addOnInit(cb) {
              __ATINIT__.unshift(cb);
            }
            function addOnPostRun(cb) {
              __ATPOSTRUN__.unshift(cb);
            }
            var runDependencies = 0;
            var dependenciesFulfilled = null;
            function addRunDependency(id) {
              runDependencies++;
              if (Module["monitorRunDependencies"]) {
                Module["monitorRunDependencies"](runDependencies);
              }
            }
            function removeRunDependency(id) {
              runDependencies--;
              if (Module["monitorRunDependencies"]) {
                Module["monitorRunDependencies"](runDependencies);
              }
              if (runDependencies == 0) {
                if (dependenciesFulfilled) {
                  var callback = dependenciesFulfilled;
                  dependenciesFulfilled = null;
                  callback();
                }
              }
            }
            function abort(what) {
              if (Module["onAbort"]) {
                Module["onAbort"](what);
              }
              what = "Aborted(" + what + ")";
              err(what);
              ABORT = true;
              what += ". Build with -sASSERTIONS for more info.";
              var e = new WebAssembly.RuntimeError(what);
              readyPromiseReject(e);
              throw e;
            }
            var dataURIPrefix = "data:application/octet-stream;base64,";
            function isDataURI(filename) {
              return filename.startsWith(dataURIPrefix);
            }
            var wasmBinaryFile;
            wasmBinaryFile = "bullet.release.wasm.wasm";
            if (!isDataURI(wasmBinaryFile)) {
              wasmBinaryFile = locateFile(wasmBinaryFile);
            }
            function getBinary(file) {
              try {
                if (file == wasmBinaryFile && wasmBinary) {
                  return new Uint8Array(wasmBinary);
                }
                if (readBinary) ;
                throw "both async and sync fetching of the wasm failed";
              } catch (err) {
                abort(err);
              }
            }
            function getBinaryPromise(binaryFile) {
              if (!wasmBinary && (ENVIRONMENT_IS_WEB)) {
                if (typeof fetch == "function") {
                  return fetch(binaryFile, {
                    credentials: "same-origin"
                  }).then(function (response) {
                    if (!response["ok"]) {
                      throw "failed to load wasm binary file at '" + binaryFile + "'";
                    }
                    return response["arrayBuffer"]();
                  })["catch"](function () {
                    return getBinary(binaryFile);
                  });
                }
              }
              return Promise.resolve().then(function () {
                return getBinary(binaryFile);
              });
            }
            function instantiateArrayBuffer(binaryFile, imports, receiver) {
              return getBinaryPromise(binaryFile).then(function (binary) {
                return WebAssembly.instantiate(binary, imports);
              }).then(function (instance) {
                return instance;
              }).then(receiver, function (reason) {
                err("failed to asynchronously prepare wasm: " + reason);
                abort(reason);
              });
            }
            function instantiateAsync(binary, binaryFile, imports, callback) {
              if (!binary && typeof WebAssembly.instantiateStreaming == "function" && !isDataURI(binaryFile) && typeof fetch == "function") {
                return fetch(binaryFile, {
                  credentials: "same-origin"
                }).then(function (response) {
                  var result = WebAssembly.instantiateStreaming(response, imports);
                  return result.then(callback, function (reason) {
                    err("wasm streaming compile failed: " + reason);
                    err("falling back to ArrayBuffer instantiation");
                    return instantiateArrayBuffer(binaryFile, imports, callback);
                  });
                });
              } else {
                return instantiateArrayBuffer(binaryFile, imports, callback);
              }
            }
            function createWasm() {
              var info = {
                "a": wasmImports
              };
              function receiveInstance(instance, module) {
                var exports = instance.exports;
                Module["asm"] = exports;
                wasmMemory = Module["asm"]["v"];
                updateMemoryViews();
                wasmTable = Module["asm"]["z"];
                addOnInit(Module["asm"]["w"]);
                removeRunDependency();
                return exports;
              }
              addRunDependency();
              function receiveInstantiationResult(result) {
                receiveInstance(result["instance"]);
              }
              if (Module["instantiateWasm"]) {
                try {
                  return Module["instantiateWasm"](info, receiveInstance);
                } catch (e) {
                  err("Module.instantiateWasm callback failed with error: " + e);
                  readyPromiseReject(e);
                }
              }
              instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult)["catch"](readyPromiseReject);
              return {};
            }
            function callRuntimeCallbacks(callbacks) {
              while (callbacks.length > 0) {
                callbacks.shift()(Module);
              }
            }
            var char_0 = 48;
            var char_9 = 57;
            function makeLegalFunctionName(name) {
              if (undefined === name) {
                return "_unknown";
              }
              name = name.replace(/[^a-zA-Z0-9_]/g, "$");
              var f = name.charCodeAt(0);
              if (f >= char_0 && f <= char_9) {
                return "_" + name;
              }
              return name;
            }
            function createNamedFunction(name, body) {
              var _name$name;
              name = makeLegalFunctionName(name);
              return (_name$name = {}, _name$name[name] = function () {
                return body.apply(this, arguments);
              }, _name$name)[name];
            }
            function HandleAllocator() {
              this.allocated = [undefined];
              this.freelist = [];
              this.get = function (id) {
                return this.allocated[id];
              };
              this.has = function (id) {
                return this.allocated[id] !== undefined;
              };
              this.allocate = function (handle) {
                var id = this.freelist.pop() || this.allocated.length;
                this.allocated[id] = handle;
                return id;
              };
              this.free = function (id) {
                this.allocated[id] = undefined;
                this.freelist.push(id);
              };
            }
            var emval_handles = new HandleAllocator();
            function extendError(baseErrorType, errorName) {
              var errorClass = createNamedFunction(errorName, function (message) {
                this.name = errorName;
                this.message = message;
                var stack = new Error(message).stack;
                if (stack !== undefined) {
                  this.stack = this.toString() + "\n" + stack.replace(/^Error(:[^\n]*)?\n/, "");
                }
              });
              errorClass.prototype = Object.create(baseErrorType.prototype);
              errorClass.prototype.constructor = errorClass;
              errorClass.prototype.toString = function () {
                if (this.message === undefined) {
                  return this.name;
                } else {
                  return this.name + ": " + this.message;
                }
              };
              return errorClass;
            }
            var BindingError = undefined;
            function throwBindingError(message) {
              throw new BindingError(message);
            }
            function count_emval_handles() {
              var count = 0;
              for (var i = emval_handles.reserved; i < emval_handles.allocated.length; ++i) {
                if (emval_handles.allocated[i] !== undefined) {
                  ++count;
                }
              }
              return count;
            }
            function init_emval() {
              emval_handles.allocated.push({
                value: undefined
              }, {
                value: null
              }, {
                value: true
              }, {
                value: false
              });
              emval_handles.reserved = emval_handles.allocated.length;
              Module["count_emval_handles"] = count_emval_handles;
            }
            var Emval = {
              toValue: function toValue(handle) {
                if (!handle) {
                  throwBindingError("Cannot use deleted val. handle = " + handle);
                }
                return emval_handles.get(handle).value;
              },
              toHandle: function toHandle(value) {
                switch (value) {
                  case undefined:
                    return 1;
                  case null:
                    return 2;
                  case true:
                    return 3;
                  case false:
                    return 4;
                  default:
                    {
                      return emval_handles.allocate({
                        refcount: 1,
                        value: value
                      });
                    }
                }
              }
            };
            var PureVirtualError = undefined;
            function embind_init_charCodes() {
              var codes = new Array(256);
              for (var i = 0; i < 256; ++i) {
                codes[i] = String.fromCharCode(i);
              }
              embind_charCodes = codes;
            }
            var embind_charCodes = undefined;
            function readLatin1String(ptr) {
              var ret = "";
              var c = ptr;
              while (HEAPU8[c]) {
                ret += embind_charCodes[HEAPU8[c++]];
              }
              return ret;
            }
            function getInheritedInstanceCount() {
              return Object.keys(registeredInstances).length;
            }
            function getLiveInheritedInstances() {
              var rv = [];
              for (var k in registeredInstances) {
                if (registeredInstances.hasOwnProperty(k)) {
                  rv.push(registeredInstances[k]);
                }
              }
              return rv;
            }
            var deletionQueue = [];
            function flushPendingDeletes() {
              while (deletionQueue.length) {
                var obj = deletionQueue.pop();
                obj.$$.deleteScheduled = false;
                obj["delete"]();
              }
            }
            var delayFunction = undefined;
            function setDelayFunction(fn) {
              delayFunction = fn;
              if (deletionQueue.length && delayFunction) {
                delayFunction(flushPendingDeletes);
              }
            }
            function init_embind() {
              Module["getInheritedInstanceCount"] = getInheritedInstanceCount;
              Module["getLiveInheritedInstances"] = getLiveInheritedInstances;
              Module["flushPendingDeletes"] = flushPendingDeletes;
              Module["setDelayFunction"] = setDelayFunction;
            }
            var registeredInstances = {};
            function getBasestPointer(class_, ptr) {
              if (ptr === undefined) {
                throwBindingError("ptr should not be undefined");
              }
              while (class_.baseClass) {
                ptr = class_.upcast(ptr);
                class_ = class_.baseClass;
              }
              return ptr;
            }
            function registerInheritedInstance(class_, ptr, instance) {
              ptr = getBasestPointer(class_, ptr);
              if (registeredInstances.hasOwnProperty(ptr)) {
                throwBindingError("Tried to register registered instance: " + ptr);
              } else {
                registeredInstances[ptr] = instance;
              }
            }
            var registeredTypes = {};
            function getTypeName(type) {
              var ptr = _getTypeName(type);
              var rv = readLatin1String(ptr);
              _free2(ptr);
              return rv;
            }
            function requireRegisteredType(rawType, humanName) {
              var impl = registeredTypes[rawType];
              if (undefined === impl) {
                throwBindingError(humanName + " has unknown type " + getTypeName(rawType));
              }
              return impl;
            }
            function unregisterInheritedInstance(class_, ptr) {
              ptr = getBasestPointer(class_, ptr);
              if (registeredInstances.hasOwnProperty(ptr)) {
                delete registeredInstances[ptr];
              } else {
                throwBindingError("Tried to unregister unregistered instance: " + ptr);
              }
            }
            function detachFinalizer(handle) {}
            var finalizationRegistry = false;
            function runDestructor($$) {
              if ($$.smartPtr) {
                $$.smartPtrType.rawDestructor($$.smartPtr);
              } else {
                $$.ptrType.registeredClass.rawDestructor($$.ptr);
              }
            }
            function releaseClassHandle($$) {
              $$.count.value -= 1;
              var toDelete = 0 === $$.count.value;
              if (toDelete) {
                runDestructor($$);
              }
            }
            function downcastPointer(ptr, ptrClass, desiredClass) {
              if (ptrClass === desiredClass) {
                return ptr;
              }
              if (undefined === desiredClass.baseClass) {
                return null;
              }
              var rv = downcastPointer(ptr, ptrClass, desiredClass.baseClass);
              if (rv === null) {
                return null;
              }
              return desiredClass.downcast(rv);
            }
            var registeredPointers = {};
            function getInheritedInstance(class_, ptr) {
              ptr = getBasestPointer(class_, ptr);
              return registeredInstances[ptr];
            }
            var InternalError = undefined;
            function throwInternalError(message) {
              throw new InternalError(message);
            }
            function makeClassHandle(prototype, record) {
              if (!record.ptrType || !record.ptr) {
                throwInternalError("makeClassHandle requires ptr and ptrType");
              }
              var hasSmartPtrType = !!record.smartPtrType;
              var hasSmartPtr = !!record.smartPtr;
              if (hasSmartPtrType !== hasSmartPtr) {
                throwInternalError("Both smartPtrType and smartPtr must be specified");
              }
              record.count = {
                value: 1
              };
              return attachFinalizer(Object.create(prototype, {
                $$: {
                  value: record
                }
              }));
            }
            function RegisteredPointer_fromWireType(ptr) {
              var rawPointer = this.getPointee(ptr);
              if (!rawPointer) {
                this.destructor(ptr);
                return null;
              }
              var registeredInstance = getInheritedInstance(this.registeredClass, rawPointer);
              if (undefined !== registeredInstance) {
                if (0 === registeredInstance.$$.count.value) {
                  registeredInstance.$$.ptr = rawPointer;
                  registeredInstance.$$.smartPtr = ptr;
                  return registeredInstance["clone"]();
                } else {
                  var rv = registeredInstance["clone"]();
                  this.destructor(ptr);
                  return rv;
                }
              }
              function makeDefaultHandle() {
                if (this.isSmartPointer) {
                  return makeClassHandle(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: rawPointer,
                    smartPtrType: this,
                    smartPtr: ptr
                  });
                } else {
                  return makeClassHandle(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: ptr
                  });
                }
              }
              var actualType = this.registeredClass.getActualType(rawPointer);
              var registeredPointerRecord = registeredPointers[actualType];
              if (!registeredPointerRecord) {
                return makeDefaultHandle.call(this);
              }
              var toType;
              if (this.isConst) {
                toType = registeredPointerRecord.constPointerType;
              } else {
                toType = registeredPointerRecord.pointerType;
              }
              var dp = downcastPointer(rawPointer, this.registeredClass, toType.registeredClass);
              if (dp === null) {
                return makeDefaultHandle.call(this);
              }
              if (this.isSmartPointer) {
                return makeClassHandle(toType.registeredClass.instancePrototype, {
                  ptrType: toType,
                  ptr: dp,
                  smartPtrType: this,
                  smartPtr: ptr
                });
              } else {
                return makeClassHandle(toType.registeredClass.instancePrototype, {
                  ptrType: toType,
                  ptr: dp
                });
              }
            }
            function attachFinalizer(handle) {
              if ("undefined" === typeof FinalizationRegistry) {
                attachFinalizer = function attachFinalizer(handle) {
                  return handle;
                };
                return handle;
              }
              finalizationRegistry = new FinalizationRegistry(function (info) {
                releaseClassHandle(info.$$);
              });
              attachFinalizer = function attachFinalizer(handle) {
                var $$ = handle.$$;
                var hasSmartPtr = !!$$.smartPtr;
                if (hasSmartPtr) {
                  var info = {
                    $$: $$
                  };
                  finalizationRegistry.register(handle, info, handle);
                }
                return handle;
              };
              detachFinalizer = function detachFinalizer(handle) {
                return finalizationRegistry.unregister(handle);
              };
              return attachFinalizer(handle);
            }
            function __embind_create_inheriting_constructor(constructorName, wrapperType, properties) {
              constructorName = readLatin1String(constructorName);
              wrapperType = requireRegisteredType(wrapperType, "wrapper");
              properties = Emval.toValue(properties);
              var arraySlice = [].slice;
              var registeredClass = wrapperType.registeredClass;
              var wrapperPrototype = registeredClass.instancePrototype;
              var baseClass = registeredClass.baseClass;
              var baseClassPrototype = baseClass.instancePrototype;
              var baseConstructor = registeredClass.baseClass.constructor;
              var ctor = createNamedFunction(constructorName, function () {
                registeredClass.baseClass.pureVirtualFunctions.forEach(function (name) {
                  if (this[name] === baseClassPrototype[name]) {
                    throw new PureVirtualError("Pure virtual function " + name + " must be implemented in JavaScript");
                  }
                }.bind(this));
                Object.defineProperty(this, "__parent", {
                  value: wrapperPrototype
                });
                this["__construct"].apply(this, arraySlice.call(arguments));
              });
              wrapperPrototype["__construct"] = function __construct() {
                if (this === wrapperPrototype) {
                  throwBindingError("Pass correct 'this' to __construct");
                }
                var inner = baseConstructor["implement"].apply(undefined, [this].concat(arraySlice.call(arguments)));
                detachFinalizer(inner);
                var $$ = inner.$$;
                inner["notifyOnDestruction"]();
                $$.preservePointerOnDelete = true;
                Object.defineProperties(this, {
                  $$: {
                    value: $$
                  }
                });
                attachFinalizer(this);
                registerInheritedInstance(registeredClass, $$.ptr, this);
              };
              wrapperPrototype["__destruct"] = function __destruct() {
                if (this === wrapperPrototype) {
                  throwBindingError("Pass correct 'this' to __destruct");
                }
                detachFinalizer(this);
                unregisterInheritedInstance(registeredClass, this.$$.ptr);
              };
              ctor.prototype = Object.create(wrapperPrototype);
              for (var p in properties) {
                ctor.prototype[p] = properties[p];
              }
              return Emval.toHandle(ctor);
            }
            function __embind_register_bigint(primitiveType, name, size, minRange, maxRange) {}
            function getShiftFromSize(size) {
              switch (size) {
                case 1:
                  return 0;
                case 2:
                  return 1;
                case 4:
                  return 2;
                case 8:
                  return 3;
                default:
                  throw new TypeError("Unknown type size: " + size);
              }
            }
            var awaitingDependencies = {};
            var typeDependencies = {};
            function whenDependentTypesAreResolved(myTypes, dependentTypes, getTypeConverters) {
              myTypes.forEach(function (type) {
                typeDependencies[type] = dependentTypes;
              });
              function onComplete(typeConverters) {
                var myTypeConverters = getTypeConverters(typeConverters);
                if (myTypeConverters.length !== myTypes.length) {
                  throwInternalError("Mismatched type converter count");
                }
                for (var i = 0; i < myTypes.length; ++i) {
                  registerType(myTypes[i], myTypeConverters[i]);
                }
              }
              var typeConverters = new Array(dependentTypes.length);
              var unregisteredTypes = [];
              var registered = 0;
              dependentTypes.forEach(function (dt, i) {
                if (registeredTypes.hasOwnProperty(dt)) {
                  typeConverters[i] = registeredTypes[dt];
                } else {
                  unregisteredTypes.push(dt);
                  if (!awaitingDependencies.hasOwnProperty(dt)) {
                    awaitingDependencies[dt] = [];
                  }
                  awaitingDependencies[dt].push(function () {
                    typeConverters[i] = registeredTypes[dt];
                    ++registered;
                    if (registered === unregisteredTypes.length) {
                      onComplete(typeConverters);
                    }
                  });
                }
              });
              if (0 === unregisteredTypes.length) {
                onComplete(typeConverters);
              }
            }
            function registerType(rawType, registeredInstance, options) {
              if (options === undefined) {
                options = {};
              }
              if (!("argPackAdvance" in registeredInstance)) {
                throw new TypeError("registerType registeredInstance requires argPackAdvance");
              }
              var name = registeredInstance.name;
              if (!rawType) {
                throwBindingError("type \"" + name + "\" must have a positive integer typeid pointer");
              }
              if (registeredTypes.hasOwnProperty(rawType)) {
                if (options.ignoreDuplicateRegistrations) {
                  return;
                } else {
                  throwBindingError("Cannot register type '" + name + "' twice");
                }
              }
              registeredTypes[rawType] = registeredInstance;
              delete typeDependencies[rawType];
              if (awaitingDependencies.hasOwnProperty(rawType)) {
                var callbacks = awaitingDependencies[rawType];
                delete awaitingDependencies[rawType];
                callbacks.forEach(function (cb) {
                  return cb();
                });
              }
            }
            function __embind_register_bool(rawType, name, size, trueValue, falseValue) {
              var shift = getShiftFromSize(size);
              name = readLatin1String(name);
              registerType(rawType, {
                name: name,
                "fromWireType": function fromWireType(wt) {
                  return !!wt;
                },
                "toWireType": function toWireType(destructors, o) {
                  return o ? trueValue : falseValue;
                },
                "argPackAdvance": 8,
                "readValueFromPointer": function readValueFromPointer(pointer) {
                  var heap;
                  if (size === 1) {
                    heap = HEAP8;
                  } else if (size === 2) {
                    heap = HEAP16;
                  } else if (size === 4) {
                    heap = HEAP32;
                  } else {
                    throw new TypeError("Unknown boolean type size: " + name);
                  }
                  return this["fromWireType"](heap[pointer >> shift]);
                },
                destructorFunction: null
              });
            }
            function ClassHandle_isAliasOf(other) {
              if (!(this instanceof ClassHandle)) {
                return false;
              }
              if (!(other instanceof ClassHandle)) {
                return false;
              }
              var leftClass = this.$$.ptrType.registeredClass;
              var left = this.$$.ptr;
              var rightClass = other.$$.ptrType.registeredClass;
              var right = other.$$.ptr;
              while (leftClass.baseClass) {
                left = leftClass.upcast(left);
                leftClass = leftClass.baseClass;
              }
              while (rightClass.baseClass) {
                right = rightClass.upcast(right);
                rightClass = rightClass.baseClass;
              }
              return leftClass === rightClass && left === right;
            }
            function shallowCopyInternalPointer(o) {
              return {
                count: o.count,
                deleteScheduled: o.deleteScheduled,
                preservePointerOnDelete: o.preservePointerOnDelete,
                ptr: o.ptr,
                ptrType: o.ptrType,
                smartPtr: o.smartPtr,
                smartPtrType: o.smartPtrType
              };
            }
            function throwInstanceAlreadyDeleted(obj) {
              function getInstanceTypeName(handle) {
                return handle.$$.ptrType.registeredClass.name;
              }
              throwBindingError(getInstanceTypeName(obj) + " instance already deleted");
            }
            function ClassHandle_clone() {
              if (!this.$$.ptr) {
                throwInstanceAlreadyDeleted(this);
              }
              if (this.$$.preservePointerOnDelete) {
                this.$$.count.value += 1;
                return this;
              } else {
                var clone = attachFinalizer(Object.create(Object.getPrototypeOf(this), {
                  $$: {
                    value: shallowCopyInternalPointer(this.$$)
                  }
                }));
                clone.$$.count.value += 1;
                clone.$$.deleteScheduled = false;
                return clone;
              }
            }
            function ClassHandle_delete() {
              if (!this.$$.ptr) {
                throwInstanceAlreadyDeleted(this);
              }
              if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) {
                throwBindingError("Object already scheduled for deletion");
              }
              detachFinalizer(this);
              releaseClassHandle(this.$$);
              if (!this.$$.preservePointerOnDelete) {
                this.$$.smartPtr = undefined;
                this.$$.ptr = undefined;
              }
            }
            function ClassHandle_isDeleted() {
              return !this.$$.ptr;
            }
            function ClassHandle_deleteLater() {
              if (!this.$$.ptr) {
                throwInstanceAlreadyDeleted(this);
              }
              if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) {
                throwBindingError("Object already scheduled for deletion");
              }
              deletionQueue.push(this);
              if (deletionQueue.length === 1 && delayFunction) {
                delayFunction(flushPendingDeletes);
              }
              this.$$.deleteScheduled = true;
              return this;
            }
            function init_ClassHandle() {
              ClassHandle.prototype["isAliasOf"] = ClassHandle_isAliasOf;
              ClassHandle.prototype["clone"] = ClassHandle_clone;
              ClassHandle.prototype["delete"] = ClassHandle_delete;
              ClassHandle.prototype["isDeleted"] = ClassHandle_isDeleted;
              ClassHandle.prototype["deleteLater"] = ClassHandle_deleteLater;
            }
            function ClassHandle() {}
            function ensureOverloadTable(proto, methodName, humanName) {
              if (undefined === proto[methodName].overloadTable) {
                var prevFunc = proto[methodName];
                proto[methodName] = function () {
                  if (!proto[methodName].overloadTable.hasOwnProperty(arguments.length)) {
                    throwBindingError("Function '" + humanName + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + proto[methodName].overloadTable + ")!");
                  }
                  return proto[methodName].overloadTable[arguments.length].apply(this, arguments);
                };
                proto[methodName].overloadTable = [];
                proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
              }
            }
            function exposePublicSymbol(name, value, numArguments) {
              if (Module.hasOwnProperty(name)) {
                if (undefined === numArguments || undefined !== Module[name].overloadTable && undefined !== Module[name].overloadTable[numArguments]) {
                  throwBindingError("Cannot register public name '" + name + "' twice");
                }
                ensureOverloadTable(Module, name, name);
                if (Module.hasOwnProperty(numArguments)) {
                  throwBindingError("Cannot register multiple overloads of a function with the same number of arguments (" + numArguments + ")!");
                }
                Module[name].overloadTable[numArguments] = value;
              } else {
                Module[name] = value;
                if (undefined !== numArguments) {
                  Module[name].numArguments = numArguments;
                }
              }
            }
            function RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast) {
              this.name = name;
              this.constructor = constructor;
              this.instancePrototype = instancePrototype;
              this.rawDestructor = rawDestructor;
              this.baseClass = baseClass;
              this.getActualType = getActualType;
              this.upcast = upcast;
              this.downcast = downcast;
              this.pureVirtualFunctions = [];
            }
            function upcastPointer(ptr, ptrClass, desiredClass) {
              while (ptrClass !== desiredClass) {
                if (!ptrClass.upcast) {
                  throwBindingError("Expected null or instance of " + desiredClass.name + ", got an instance of " + ptrClass.name);
                }
                ptr = ptrClass.upcast(ptr);
                ptrClass = ptrClass.baseClass;
              }
              return ptr;
            }
            function constNoSmartPtrRawPointerToWireType(destructors, handle) {
              if (handle === null) {
                if (this.isReference) {
                  throwBindingError("null is not a valid " + this.name);
                }
                return 0;
              }
              if (!handle.$$) {
                throwBindingError("Cannot pass \"" + embindRepr(handle) + "\" as a " + this.name);
              }
              if (!handle.$$.ptr) {
                throwBindingError("Cannot pass deleted object as a pointer of type " + this.name);
              }
              var handleClass = handle.$$.ptrType.registeredClass;
              var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
              return ptr;
            }
            function genericPointerToWireType(destructors, handle) {
              var ptr;
              if (handle === null) {
                if (this.isReference) {
                  throwBindingError("null is not a valid " + this.name);
                }
                if (this.isSmartPointer) {
                  ptr = this.rawConstructor();
                  if (destructors !== null) {
                    destructors.push(this.rawDestructor, ptr);
                  }
                  return ptr;
                } else {
                  return 0;
                }
              }
              if (!handle.$$) {
                throwBindingError("Cannot pass \"" + embindRepr(handle) + "\" as a " + this.name);
              }
              if (!handle.$$.ptr) {
                throwBindingError("Cannot pass deleted object as a pointer of type " + this.name);
              }
              if (!this.isConst && handle.$$.ptrType.isConst) {
                throwBindingError("Cannot convert argument of type " + (handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name) + " to parameter type " + this.name);
              }
              var handleClass = handle.$$.ptrType.registeredClass;
              ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
              if (this.isSmartPointer) {
                if (undefined === handle.$$.smartPtr) {
                  throwBindingError("Passing raw pointer to smart pointer is illegal");
                }
                switch (this.sharingPolicy) {
                  case 0:
                    if (handle.$$.smartPtrType === this) {
                      ptr = handle.$$.smartPtr;
                    } else {
                      throwBindingError("Cannot convert argument of type " + (handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name) + " to parameter type " + this.name);
                    }
                    break;
                  case 1:
                    ptr = handle.$$.smartPtr;
                    break;
                  case 2:
                    if (handle.$$.smartPtrType === this) {
                      ptr = handle.$$.smartPtr;
                    } else {
                      var clonedHandle = handle["clone"]();
                      ptr = this.rawShare(ptr, Emval.toHandle(function () {
                        clonedHandle["delete"]();
                      }));
                      if (destructors !== null) {
                        destructors.push(this.rawDestructor, ptr);
                      }
                    }
                    break;
                  default:
                    throwBindingError("Unsupporting sharing policy");
                }
              }
              return ptr;
            }
            function nonConstNoSmartPtrRawPointerToWireType(destructors, handle) {
              if (handle === null) {
                if (this.isReference) {
                  throwBindingError("null is not a valid " + this.name);
                }
                return 0;
              }
              if (!handle.$$) {
                throwBindingError("Cannot pass \"" + embindRepr(handle) + "\" as a " + this.name);
              }
              if (!handle.$$.ptr) {
                throwBindingError("Cannot pass deleted object as a pointer of type " + this.name);
              }
              if (handle.$$.ptrType.isConst) {
                throwBindingError("Cannot convert argument of type " + handle.$$.ptrType.name + " to parameter type " + this.name);
              }
              var handleClass = handle.$$.ptrType.registeredClass;
              var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
              return ptr;
            }
            function simpleReadValueFromPointer(pointer) {
              return this["fromWireType"](HEAP32[pointer >> 2]);
            }
            function RegisteredPointer_getPointee(ptr) {
              if (this.rawGetPointee) {
                ptr = this.rawGetPointee(ptr);
              }
              return ptr;
            }
            function RegisteredPointer_destructor(ptr) {
              if (this.rawDestructor) {
                this.rawDestructor(ptr);
              }
            }
            function RegisteredPointer_deleteObject(handle) {
              if (handle !== null) {
                handle["delete"]();
              }
            }
            function init_RegisteredPointer() {
              RegisteredPointer.prototype.getPointee = RegisteredPointer_getPointee;
              RegisteredPointer.prototype.destructor = RegisteredPointer_destructor;
              RegisteredPointer.prototype["argPackAdvance"] = 8;
              RegisteredPointer.prototype["readValueFromPointer"] = simpleReadValueFromPointer;
              RegisteredPointer.prototype["deleteObject"] = RegisteredPointer_deleteObject;
              RegisteredPointer.prototype["fromWireType"] = RegisteredPointer_fromWireType;
            }
            function RegisteredPointer(name, registeredClass, isReference, isConst, isSmartPointer, pointeeType, sharingPolicy, rawGetPointee, rawConstructor, rawShare, rawDestructor) {
              this.name = name;
              this.registeredClass = registeredClass;
              this.isReference = isReference;
              this.isConst = isConst;
              this.isSmartPointer = isSmartPointer;
              this.pointeeType = pointeeType;
              this.sharingPolicy = sharingPolicy;
              this.rawGetPointee = rawGetPointee;
              this.rawConstructor = rawConstructor;
              this.rawShare = rawShare;
              this.rawDestructor = rawDestructor;
              if (!isSmartPointer && registeredClass.baseClass === undefined) {
                if (isConst) {
                  this["toWireType"] = constNoSmartPtrRawPointerToWireType;
                  this.destructorFunction = null;
                } else {
                  this["toWireType"] = nonConstNoSmartPtrRawPointerToWireType;
                  this.destructorFunction = null;
                }
              } else {
                this["toWireType"] = genericPointerToWireType;
              }
            }
            function replacePublicSymbol(name, value, numArguments) {
              if (!Module.hasOwnProperty(name)) {
                throwInternalError("Replacing nonexistant public symbol");
              }
              if (undefined !== Module[name].overloadTable && undefined !== numArguments) {
                Module[name].overloadTable[numArguments] = value;
              } else {
                Module[name] = value;
                Module[name].argCount = numArguments;
              }
            }
            function dynCallLegacy(sig, ptr, args) {
              var f = Module["dynCall_" + sig];
              return args && args.length ? f.apply(null, [ptr].concat(args)) : f.call(null, ptr);
            }
            var wasmTableMirror = [];
            function getWasmTableEntry(funcPtr) {
              var func = wasmTableMirror[funcPtr];
              if (!func) {
                if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
                wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
              }
              return func;
            }
            function dynCall(sig, ptr, args) {
              if (sig.includes("j")) {
                return dynCallLegacy(sig, ptr, args);
              }
              var rtn = getWasmTableEntry(ptr).apply(null, args);
              return rtn;
            }
            function getDynCaller(sig, ptr) {
              var argCache = [];
              return function () {
                argCache.length = 0;
                Object.assign(argCache, arguments);
                return dynCall(sig, ptr, argCache);
              };
            }
            function embind__requireFunction(signature, rawFunction) {
              signature = readLatin1String(signature);
              function makeDynCaller() {
                if (signature.includes("j")) {
                  return getDynCaller(signature, rawFunction);
                }
                return getWasmTableEntry(rawFunction);
              }
              var fp = makeDynCaller();
              if (typeof fp != "function") {
                throwBindingError("unknown function pointer with signature " + signature + ": " + rawFunction);
              }
              return fp;
            }
            var UnboundTypeError = undefined;
            function throwUnboundTypeError(message, types) {
              var unboundTypes = [];
              var seen = {};
              function visit(type) {
                if (seen[type]) {
                  return;
                }
                if (registeredTypes[type]) {
                  return;
                }
                if (typeDependencies[type]) {
                  typeDependencies[type].forEach(visit);
                  return;
                }
                unboundTypes.push(type);
                seen[type] = true;
              }
              types.forEach(visit);
              throw new UnboundTypeError(message + ": " + unboundTypes.map(getTypeName).join([", "]));
            }
            function __embind_register_class(rawType, rawPointerType, rawConstPointerType, baseClassRawType, getActualTypeSignature, getActualType, upcastSignature, upcast, downcastSignature, downcast, name, destructorSignature, rawDestructor) {
              name = readLatin1String(name);
              getActualType = embind__requireFunction(getActualTypeSignature, getActualType);
              if (upcast) {
                upcast = embind__requireFunction(upcastSignature, upcast);
              }
              if (downcast) {
                downcast = embind__requireFunction(downcastSignature, downcast);
              }
              rawDestructor = embind__requireFunction(destructorSignature, rawDestructor);
              var legalFunctionName = makeLegalFunctionName(name);
              exposePublicSymbol(legalFunctionName, function () {
                throwUnboundTypeError("Cannot construct " + name + " due to unbound types", [baseClassRawType]);
              });
              whenDependentTypesAreResolved([rawType, rawPointerType, rawConstPointerType], baseClassRawType ? [baseClassRawType] : [], function (base) {
                base = base[0];
                var baseClass;
                var basePrototype;
                if (baseClassRawType) {
                  baseClass = base.registeredClass;
                  basePrototype = baseClass.instancePrototype;
                } else {
                  basePrototype = ClassHandle.prototype;
                }
                var constructor = createNamedFunction(legalFunctionName, function () {
                  if (Object.getPrototypeOf(this) !== instancePrototype) {
                    throw new BindingError("Use 'new' to construct " + name);
                  }
                  if (undefined === registeredClass.constructor_body) {
                    throw new BindingError(name + " has no accessible constructor");
                  }
                  var body = registeredClass.constructor_body[arguments.length];
                  if (undefined === body) {
                    throw new BindingError("Tried to invoke ctor of " + name + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(registeredClass.constructor_body).toString() + ") parameters instead!");
                  }
                  return body.apply(this, arguments);
                });
                var instancePrototype = Object.create(basePrototype, {
                  constructor: {
                    value: constructor
                  }
                });
                constructor.prototype = instancePrototype;
                var registeredClass = new RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast);
                if (registeredClass.baseClass) {
                  if (registeredClass.baseClass.__derivedClasses === undefined) {
                    registeredClass.baseClass.__derivedClasses = [];
                  }
                  registeredClass.baseClass.__derivedClasses.push(registeredClass);
                }
                var referenceConverter = new RegisteredPointer(name, registeredClass, true, false, false);
                var pointerConverter = new RegisteredPointer(name + "*", registeredClass, false, false, false);
                var constPointerConverter = new RegisteredPointer(name + " const*", registeredClass, false, true, false);
                registeredPointers[rawType] = {
                  pointerType: pointerConverter,
                  constPointerType: constPointerConverter
                };
                replacePublicSymbol(legalFunctionName, constructor);
                return [referenceConverter, pointerConverter, constPointerConverter];
              });
            }
            function runDestructors(destructors) {
              while (destructors.length) {
                var ptr = destructors.pop();
                var del = destructors.pop();
                del(ptr);
              }
            }
            function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
              var argCount = argTypes.length;
              if (argCount < 2) {
                throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!");
              }
              var isClassMethodFunc = argTypes[1] !== null && classType !== null;
              var needsDestructorStack = false;
              for (var i = 1; i < argTypes.length; ++i) {
                if (argTypes[i] !== null && argTypes[i].destructorFunction === undefined) {
                  needsDestructorStack = true;
                  break;
                }
              }
              var returns = argTypes[0].name !== "void";
              var expectedArgCount = argCount - 2;
              var argsWired = new Array(expectedArgCount);
              var invokerFuncArgs = [];
              var destructors = [];
              return function () {
                if (arguments.length !== expectedArgCount) {
                  throwBindingError("function " + humanName + " called with " + arguments.length + " arguments, expected " + expectedArgCount + " args!");
                }
                destructors.length = 0;
                var thisWired;
                invokerFuncArgs.length = isClassMethodFunc ? 2 : 1;
                invokerFuncArgs[0] = cppTargetFunc;
                if (isClassMethodFunc) {
                  thisWired = argTypes[1]["toWireType"](destructors, this);
                  invokerFuncArgs[1] = thisWired;
                }
                for (var i = 0; i < expectedArgCount; ++i) {
                  argsWired[i] = argTypes[i + 2]["toWireType"](destructors, arguments[i]);
                  invokerFuncArgs.push(argsWired[i]);
                }
                var rv = cppInvokerFunc.apply(null, invokerFuncArgs);
                function onDone(rv) {
                  if (needsDestructorStack) {
                    runDestructors(destructors);
                  } else {
                    for (var i = isClassMethodFunc ? 1 : 2; i < argTypes.length; i++) {
                      var param = i === 1 ? thisWired : argsWired[i - 2];
                      if (argTypes[i].destructorFunction !== null) {
                        argTypes[i].destructorFunction(param);
                      }
                    }
                  }
                  if (returns) {
                    return argTypes[0]["fromWireType"](rv);
                  }
                }
                return onDone(rv);
              };
            }
            function heap32VectorToArray(count, firstElement) {
              var array = [];
              for (var i = 0; i < count; i++) {
                array.push(HEAPU32[firstElement + i * 4 >> 2]);
              }
              return array;
            }
            function __embind_register_class_class_function(rawClassType, methodName, argCount, rawArgTypesAddr, invokerSignature, rawInvoker, fn, isAsync) {
              var rawArgTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
              methodName = readLatin1String(methodName);
              rawInvoker = embind__requireFunction(invokerSignature, rawInvoker);
              whenDependentTypesAreResolved([], [rawClassType], function (classType) {
                classType = classType[0];
                var humanName = classType.name + "." + methodName;
                function unboundTypesHandler() {
                  throwUnboundTypeError("Cannot call " + humanName + " due to unbound types", rawArgTypes);
                }
                if (methodName.startsWith("@@")) {
                  methodName = Symbol[methodName.substring(2)];
                }
                var proto = classType.registeredClass.constructor;
                if (undefined === proto[methodName]) {
                  unboundTypesHandler.argCount = argCount - 1;
                  proto[methodName] = unboundTypesHandler;
                } else {
                  ensureOverloadTable(proto, methodName, humanName);
                  proto[methodName].overloadTable[argCount - 1] = unboundTypesHandler;
                }
                whenDependentTypesAreResolved([], rawArgTypes, function (argTypes) {
                  var invokerArgsArray = [argTypes[0], null].concat(argTypes.slice(1));
                  var func = craftInvokerFunction(humanName, invokerArgsArray, null, rawInvoker, fn);
                  if (undefined === proto[methodName].overloadTable) {
                    func.argCount = argCount - 1;
                    proto[methodName] = func;
                  } else {
                    proto[methodName].overloadTable[argCount - 1] = func;
                  }
                  if (classType.registeredClass.__derivedClasses) {
                    for (var _iterator = _createForOfIteratorHelperLoose(classType.registeredClass.__derivedClasses), _step; !(_step = _iterator()).done;) {
                      var derivedClass = _step.value;
                      if (!derivedClass.constructor.hasOwnProperty(methodName)) {
                        derivedClass.constructor[methodName] = func;
                      }
                    }
                  }
                  return [];
                });
                return [];
              });
            }
            function __embind_register_class_function(rawClassType, methodName, argCount, rawArgTypesAddr, invokerSignature, rawInvoker, context, isPureVirtual, isAsync) {
              var rawArgTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
              methodName = readLatin1String(methodName);
              rawInvoker = embind__requireFunction(invokerSignature, rawInvoker);
              whenDependentTypesAreResolved([], [rawClassType], function (classType) {
                classType = classType[0];
                var humanName = classType.name + "." + methodName;
                if (methodName.startsWith("@@")) {
                  methodName = Symbol[methodName.substring(2)];
                }
                if (isPureVirtual) {
                  classType.registeredClass.pureVirtualFunctions.push(methodName);
                }
                function unboundTypesHandler() {
                  throwUnboundTypeError("Cannot call " + humanName + " due to unbound types", rawArgTypes);
                }
                var proto = classType.registeredClass.instancePrototype;
                var method = proto[methodName];
                if (undefined === method || undefined === method.overloadTable && method.className !== classType.name && method.argCount === argCount - 2) {
                  unboundTypesHandler.argCount = argCount - 2;
                  unboundTypesHandler.className = classType.name;
                  proto[methodName] = unboundTypesHandler;
                } else {
                  ensureOverloadTable(proto, methodName, humanName);
                  proto[methodName].overloadTable[argCount - 2] = unboundTypesHandler;
                }
                whenDependentTypesAreResolved([], rawArgTypes, function (argTypes) {
                  var memberFunction = craftInvokerFunction(humanName, argTypes, classType, rawInvoker, context);
                  if (undefined === proto[methodName].overloadTable) {
                    memberFunction.argCount = argCount - 2;
                    proto[methodName] = memberFunction;
                  } else {
                    proto[methodName].overloadTable[argCount - 2] = memberFunction;
                  }
                  return [];
                });
                return [];
              });
            }
            function __emval_decref(handle) {
              if (handle >= emval_handles.reserved && 0 === --emval_handles.get(handle).refcount) {
                emval_handles.free(handle);
              }
            }
            function __embind_register_emval(rawType, name) {
              name = readLatin1String(name);
              registerType(rawType, {
                name: name,
                "fromWireType": function fromWireType(handle) {
                  var rv = Emval.toValue(handle);
                  __emval_decref(handle);
                  return rv;
                },
                "toWireType": function toWireType(destructors, value) {
                  return Emval.toHandle(value);
                },
                "argPackAdvance": 8,
                "readValueFromPointer": simpleReadValueFromPointer,
                destructorFunction: null
              });
            }
            function embindRepr(v) {
              if (v === null) {
                return "null";
              }
              var t = typeof v;
              if (t === "object" || t === "array" || t === "function") {
                return v.toString();
              } else {
                return "" + v;
              }
            }
            function floatReadValueFromPointer(name, shift) {
              switch (shift) {
                case 2:
                  return function (pointer) {
                    return this["fromWireType"](HEAPF32[pointer >> 2]);
                  };
                case 3:
                  return function (pointer) {
                    return this["fromWireType"](HEAPF64[pointer >> 3]);
                  };
                default:
                  throw new TypeError("Unknown float type: " + name);
              }
            }
            function __embind_register_float(rawType, name, size) {
              var shift = getShiftFromSize(size);
              name = readLatin1String(name);
              registerType(rawType, {
                name: name,
                "fromWireType": function fromWireType(value) {
                  return value;
                },
                "toWireType": function toWireType(destructors, value) {
                  return value;
                },
                "argPackAdvance": 8,
                "readValueFromPointer": floatReadValueFromPointer(name, shift),
                destructorFunction: null
              });
            }
            function __embind_register_function(name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) {
              var argTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
              name = readLatin1String(name);
              rawInvoker = embind__requireFunction(signature, rawInvoker);
              exposePublicSymbol(name, function () {
                throwUnboundTypeError("Cannot call " + name + " due to unbound types", argTypes);
              }, argCount - 1);
              whenDependentTypesAreResolved([], argTypes, function (argTypes) {
                var invokerArgsArray = [argTypes[0], null].concat(argTypes.slice(1));
                replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn), argCount - 1);
                return [];
              });
            }
            function integerReadValueFromPointer(name, shift, signed) {
              switch (shift) {
                case 0:
                  return signed ? function readS8FromPointer(pointer) {
                    return HEAP8[pointer];
                  } : function readU8FromPointer(pointer) {
                    return HEAPU8[pointer];
                  };
                case 1:
                  return signed ? function readS16FromPointer(pointer) {
                    return HEAP16[pointer >> 1];
                  } : function readU16FromPointer(pointer) {
                    return HEAPU16[pointer >> 1];
                  };
                case 2:
                  return signed ? function readS32FromPointer(pointer) {
                    return HEAP32[pointer >> 2];
                  } : function readU32FromPointer(pointer) {
                    return HEAPU32[pointer >> 2];
                  };
                default:
                  throw new TypeError("Unknown integer type: " + name);
              }
            }
            function __embind_register_integer(primitiveType, name, size, minRange, maxRange) {
              name = readLatin1String(name);
              var shift = getShiftFromSize(size);
              var fromWireType = function fromWireType(value) {
                return value;
              };
              if (minRange === 0) {
                var bitshift = 32 - 8 * size;
                fromWireType = function fromWireType(value) {
                  return value << bitshift >>> bitshift;
                };
              }
              var isUnsignedType = name.includes("unsigned");
              var checkAssertions = function checkAssertions(value, toTypeName) {};
              var toWireType;
              if (isUnsignedType) {
                toWireType = function toWireType(destructors, value) {
                  checkAssertions(value, this.name);
                  return value >>> 0;
                };
              } else {
                toWireType = function toWireType(destructors, value) {
                  checkAssertions(value, this.name);
                  return value;
                };
              }
              registerType(primitiveType, {
                name: name,
                "fromWireType": fromWireType,
                "toWireType": toWireType,
                "argPackAdvance": 8,
                "readValueFromPointer": integerReadValueFromPointer(name, shift, minRange !== 0),
                destructorFunction: null
              });
            }
            function __embind_register_memory_view(rawType, dataTypeIndex, name) {
              var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
              var TA = typeMapping[dataTypeIndex];
              function decodeMemoryView(handle) {
                handle = handle >> 2;
                var heap = HEAPU32;
                var size = heap[handle];
                var data = heap[handle + 1];
                return new TA(heap.buffer, data, size);
              }
              name = readLatin1String(name);
              registerType(rawType, {
                name: name,
                "fromWireType": decodeMemoryView,
                "argPackAdvance": 8,
                "readValueFromPointer": decodeMemoryView
              }, {
                ignoreDuplicateRegistrations: true
              });
            }
            function stringToUTF8Array(str, heap, outIdx, maxBytesToWrite) {
              if (!(maxBytesToWrite > 0)) return 0;
              var startIdx = outIdx;
              var endIdx = outIdx + maxBytesToWrite - 1;
              for (var i = 0; i < str.length; ++i) {
                var u = str.charCodeAt(i);
                if (u >= 55296 && u <= 57343) {
                  var u1 = str.charCodeAt(++i);
                  u = 65536 + ((u & 1023) << 10) | u1 & 1023;
                }
                if (u <= 127) {
                  if (outIdx >= endIdx) break;
                  heap[outIdx++] = u;
                } else if (u <= 2047) {
                  if (outIdx + 1 >= endIdx) break;
                  heap[outIdx++] = 192 | u >> 6;
                  heap[outIdx++] = 128 | u & 63;
                } else if (u <= 65535) {
                  if (outIdx + 2 >= endIdx) break;
                  heap[outIdx++] = 224 | u >> 12;
                  heap[outIdx++] = 128 | u >> 6 & 63;
                  heap[outIdx++] = 128 | u & 63;
                } else {
                  if (outIdx + 3 >= endIdx) break;
                  heap[outIdx++] = 240 | u >> 18;
                  heap[outIdx++] = 128 | u >> 12 & 63;
                  heap[outIdx++] = 128 | u >> 6 & 63;
                  heap[outIdx++] = 128 | u & 63;
                }
              }
              heap[outIdx] = 0;
              return outIdx - startIdx;
            }
            function stringToUTF8(str, outPtr, maxBytesToWrite) {
              return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
            }
            function lengthBytesUTF8(str) {
              var len = 0;
              for (var i = 0; i < str.length; ++i) {
                var c = str.charCodeAt(i);
                if (c <= 127) {
                  len++;
                } else if (c <= 2047) {
                  len += 2;
                } else if (c >= 55296 && c <= 57343) {
                  len += 4;
                  ++i;
                } else {
                  len += 3;
                }
              }
              return len;
            }
            var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder("utf8") : undefined;
            function UTF8ArrayToString(heapOrArray, idx, maxBytesToRead) {
              var endIdx = idx + maxBytesToRead;
              var endPtr = idx;
              while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
              if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
                return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
              }
              var str = "";
              while (idx < endPtr) {
                var u0 = heapOrArray[idx++];
                if (!(u0 & 128)) {
                  str += String.fromCharCode(u0);
                  continue;
                }
                var u1 = heapOrArray[idx++] & 63;
                if ((u0 & 224) == 192) {
                  str += String.fromCharCode((u0 & 31) << 6 | u1);
                  continue;
                }
                var u2 = heapOrArray[idx++] & 63;
                if ((u0 & 240) == 224) {
                  u0 = (u0 & 15) << 12 | u1 << 6 | u2;
                } else {
                  u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
                }
                if (u0 < 65536) {
                  str += String.fromCharCode(u0);
                } else {
                  var ch = u0 - 65536;
                  str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
                }
              }
              return str;
            }
            function UTF8ToString(ptr, maxBytesToRead) {
              return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
            }
            function __embind_register_std_string(rawType, name) {
              name = readLatin1String(name);
              var stdStringIsUTF8 = name === "std::string";
              registerType(rawType, {
                name: name,
                "fromWireType": function fromWireType(value) {
                  var length = HEAPU32[value >> 2];
                  var payload = value + 4;
                  var str;
                  if (stdStringIsUTF8) {
                    var decodeStartPtr = payload;
                    for (var i = 0; i <= length; ++i) {
                      var currentBytePtr = payload + i;
                      if (i == length || HEAPU8[currentBytePtr] == 0) {
                        var maxRead = currentBytePtr - decodeStartPtr;
                        var stringSegment = UTF8ToString(decodeStartPtr, maxRead);
                        if (str === undefined) {
                          str = stringSegment;
                        } else {
                          str += String.fromCharCode(0);
                          str += stringSegment;
                        }
                        decodeStartPtr = currentBytePtr + 1;
                      }
                    }
                  } else {
                    var a = new Array(length);
                    for (var i = 0; i < length; ++i) {
                      a[i] = String.fromCharCode(HEAPU8[payload + i]);
                    }
                    str = a.join("");
                  }
                  _free2(value);
                  return str;
                },
                "toWireType": function toWireType(destructors, value) {
                  if (value instanceof ArrayBuffer) {
                    value = new Uint8Array(value);
                  }
                  var length;
                  var valueIsOfTypeString = typeof value == "string";
                  if (!(valueIsOfTypeString || value instanceof Uint8Array || value instanceof Uint8ClampedArray || value instanceof Int8Array)) {
                    throwBindingError("Cannot pass non-string to std::string");
                  }
                  if (stdStringIsUTF8 && valueIsOfTypeString) {
                    length = lengthBytesUTF8(value);
                  } else {
                    length = value.length;
                  }
                  var base = _malloc2(4 + length + 1);
                  var ptr = base + 4;
                  HEAPU32[base >> 2] = length;
                  if (stdStringIsUTF8 && valueIsOfTypeString) {
                    stringToUTF8(value, ptr, length + 1);
                  } else {
                    if (valueIsOfTypeString) {
                      for (var i = 0; i < length; ++i) {
                        var charCode = value.charCodeAt(i);
                        if (charCode > 255) {
                          _free2(ptr);
                          throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
                        }
                        HEAPU8[ptr + i] = charCode;
                      }
                    } else {
                      for (var i = 0; i < length; ++i) {
                        HEAPU8[ptr + i] = value[i];
                      }
                    }
                  }
                  if (destructors !== null) {
                    destructors.push(_free2, base);
                  }
                  return base;
                },
                "argPackAdvance": 8,
                "readValueFromPointer": simpleReadValueFromPointer,
                destructorFunction: function destructorFunction(ptr) {
                  _free2(ptr);
                }
              });
            }
            var UTF16Decoder = typeof TextDecoder != "undefined" ? new TextDecoder("utf-16le") : undefined;
            function UTF16ToString(ptr, maxBytesToRead) {
              var endPtr = ptr;
              var idx = endPtr >> 1;
              var maxIdx = idx + maxBytesToRead / 2;
              while (!(idx >= maxIdx) && HEAPU16[idx]) ++idx;
              endPtr = idx << 1;
              if (endPtr - ptr > 32 && UTF16Decoder) return UTF16Decoder.decode(HEAPU8.subarray(ptr, endPtr));
              var str = "";
              for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
                var codeUnit = HEAP16[ptr + i * 2 >> 1];
                if (codeUnit == 0) break;
                str += String.fromCharCode(codeUnit);
              }
              return str;
            }
            function stringToUTF16(str, outPtr, maxBytesToWrite) {
              if (maxBytesToWrite === undefined) {
                maxBytesToWrite = 2147483647;
              }
              if (maxBytesToWrite < 2) return 0;
              maxBytesToWrite -= 2;
              var startPtr = outPtr;
              var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
              for (var i = 0; i < numCharsToWrite; ++i) {
                var codeUnit = str.charCodeAt(i);
                HEAP16[outPtr >> 1] = codeUnit;
                outPtr += 2;
              }
              HEAP16[outPtr >> 1] = 0;
              return outPtr - startPtr;
            }
            function lengthBytesUTF16(str) {
              return str.length * 2;
            }
            function UTF32ToString(ptr, maxBytesToRead) {
              var i = 0;
              var str = "";
              while (!(i >= maxBytesToRead / 4)) {
                var utf32 = HEAP32[ptr + i * 4 >> 2];
                if (utf32 == 0) break;
                ++i;
                if (utf32 >= 65536) {
                  var ch = utf32 - 65536;
                  str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
                } else {
                  str += String.fromCharCode(utf32);
                }
              }
              return str;
            }
            function stringToUTF32(str, outPtr, maxBytesToWrite) {
              if (maxBytesToWrite === undefined) {
                maxBytesToWrite = 2147483647;
              }
              if (maxBytesToWrite < 4) return 0;
              var startPtr = outPtr;
              var endPtr = startPtr + maxBytesToWrite - 4;
              for (var i = 0; i < str.length; ++i) {
                var codeUnit = str.charCodeAt(i);
                if (codeUnit >= 55296 && codeUnit <= 57343) {
                  var trailSurrogate = str.charCodeAt(++i);
                  codeUnit = 65536 + ((codeUnit & 1023) << 10) | trailSurrogate & 1023;
                }
                HEAP32[outPtr >> 2] = codeUnit;
                outPtr += 4;
                if (outPtr + 4 > endPtr) break;
              }
              HEAP32[outPtr >> 2] = 0;
              return outPtr - startPtr;
            }
            function lengthBytesUTF32(str) {
              var len = 0;
              for (var i = 0; i < str.length; ++i) {
                var codeUnit = str.charCodeAt(i);
                if (codeUnit >= 55296 && codeUnit <= 57343) ++i;
                len += 4;
              }
              return len;
            }
            function __embind_register_std_wstring(rawType, charSize, name) {
              name = readLatin1String(name);
              var decodeString, encodeString, getHeap, lengthBytesUTF, shift;
              if (charSize === 2) {
                decodeString = UTF16ToString;
                encodeString = stringToUTF16;
                lengthBytesUTF = lengthBytesUTF16;
                getHeap = function getHeap() {
                  return HEAPU16;
                };
                shift = 1;
              } else if (charSize === 4) {
                decodeString = UTF32ToString;
                encodeString = stringToUTF32;
                lengthBytesUTF = lengthBytesUTF32;
                getHeap = function getHeap() {
                  return HEAPU32;
                };
                shift = 2;
              }
              registerType(rawType, {
                name: name,
                "fromWireType": function fromWireType(value) {
                  var length = HEAPU32[value >> 2];
                  var HEAP = getHeap();
                  var str;
                  var decodeStartPtr = value + 4;
                  for (var i = 0; i <= length; ++i) {
                    var currentBytePtr = value + 4 + i * charSize;
                    if (i == length || HEAP[currentBytePtr >> shift] == 0) {
                      var maxReadBytes = currentBytePtr - decodeStartPtr;
                      var stringSegment = decodeString(decodeStartPtr, maxReadBytes);
                      if (str === undefined) {
                        str = stringSegment;
                      } else {
                        str += String.fromCharCode(0);
                        str += stringSegment;
                      }
                      decodeStartPtr = currentBytePtr + charSize;
                    }
                  }
                  _free2(value);
                  return str;
                },
                "toWireType": function toWireType(destructors, value) {
                  if (!(typeof value == "string")) {
                    throwBindingError("Cannot pass non-string to C++ string type " + name);
                  }
                  var length = lengthBytesUTF(value);
                  var ptr = _malloc2(4 + length + charSize);
                  HEAPU32[ptr >> 2] = length >> shift;
                  encodeString(value, ptr + 4, length + charSize);
                  if (destructors !== null) {
                    destructors.push(_free2, ptr);
                  }
                  return ptr;
                },
                "argPackAdvance": 8,
                "readValueFromPointer": simpleReadValueFromPointer,
                destructorFunction: function destructorFunction(ptr) {
                  _free2(ptr);
                }
              });
            }
            function __embind_register_void(rawType, name) {
              name = readLatin1String(name);
              registerType(rawType, {
                isVoid: true,
                name: name,
                "argPackAdvance": 0,
                "fromWireType": function fromWireType() {
                  return undefined;
                },
                "toWireType": function toWireType(destructors, o) {
                  return undefined;
                }
              });
            }
            var emval_symbols = {};
            function getStringOrSymbol(address) {
              var symbol = emval_symbols[address];
              if (symbol === undefined) {
                return readLatin1String(address);
              }
              return symbol;
            }
            var emval_methodCallers = [];
            function __emval_call_void_method(caller, handle, methodName, args) {
              caller = emval_methodCallers[caller];
              handle = Emval.toValue(handle);
              methodName = getStringOrSymbol(methodName);
              caller(handle, methodName, null, args);
            }
            function emval_addMethodCaller(caller) {
              var id = emval_methodCallers.length;
              emval_methodCallers.push(caller);
              return id;
            }
            function emval_lookupTypes(argCount, argTypes) {
              var a = new Array(argCount);
              for (var i = 0; i < argCount; ++i) {
                a[i] = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], "parameter " + i);
              }
              return a;
            }
            var emval_registeredMethods = [];
            function __emval_get_method_caller(argCount, argTypes) {
              var types = emval_lookupTypes(argCount, argTypes);
              var retType = types[0];
              var signatureName = retType.name + "_$" + types.slice(1).map(function (t) {
                return t.name;
              }).join("_") + "$";
              var returnId = emval_registeredMethods[signatureName];
              if (returnId !== undefined) {
                return returnId;
              }
              var argN = new Array(argCount - 1);
              var invokerFunction = function invokerFunction(handle, name, destructors, args) {
                var offset = 0;
                for (var i = 0; i < argCount - 1; ++i) {
                  argN[i] = types[i + 1]["readValueFromPointer"](args + offset);
                  offset += types[i + 1]["argPackAdvance"];
                }
                var rv = handle[name].apply(handle, argN);
                for (var i = 0; i < argCount - 1; ++i) {
                  if (types[i + 1].deleteObject) {
                    types[i + 1].deleteObject(argN[i]);
                  }
                }
                if (!retType.isVoid) {
                  return retType["toWireType"](destructors, rv);
                }
              };
              returnId = emval_addMethodCaller(invokerFunction);
              emval_registeredMethods[signatureName] = returnId;
              return returnId;
            }
            function __emval_incref(handle) {
              if (handle > 4) {
                emval_handles.get(handle).refcount += 1;
              }
            }
            function _abort() {
              abort("");
            }
            function _emscripten_memcpy_big(dest, src, num) {
              HEAPU8.copyWithin(dest, src, src + num);
            }
            function getHeapMax() {
              return 2147483648;
            }
            function emscripten_realloc_buffer(size) {
              var b = wasmMemory.buffer;
              var pages = size - b.byteLength + 65535 >>> 16;
              try {
                wasmMemory.grow(pages);
                updateMemoryViews();
                return 1;
              } catch (e) {}
            }
            function _emscripten_resize_heap(requestedSize) {
              var oldSize = HEAPU8.length;
              requestedSize = requestedSize >>> 0;
              var maxHeapSize = getHeapMax();
              if (requestedSize > maxHeapSize) {
                return false;
              }
              var alignUp = function alignUp(x, multiple) {
                return x + (multiple - x % multiple) % multiple;
              };
              for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
                var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
                overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
                var newSize = Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536));
                var replacement = emscripten_realloc_buffer(newSize);
                if (replacement) {
                  return true;
                }
              }
              return false;
            }
            BindingError = Module["BindingError"] = extendError(Error, "BindingError");
            init_emval();
            PureVirtualError = Module["PureVirtualError"] = extendError(Error, "PureVirtualError");
            embind_init_charCodes();
            init_embind();
            InternalError = Module["InternalError"] = extendError(Error, "InternalError");
            init_ClassHandle();
            init_RegisteredPointer();
            UnboundTypeError = Module["UnboundTypeError"] = extendError(Error, "UnboundTypeError");
            var wasmImports = {
              "k": __embind_create_inheriting_constructor,
              "p": __embind_register_bigint,
              "t": __embind_register_bool,
              "i": __embind_register_class,
              "h": __embind_register_class_class_function,
              "g": __embind_register_class_function,
              "s": __embind_register_emval,
              "n": __embind_register_float,
              "a": __embind_register_function,
              "f": __embind_register_integer,
              "b": __embind_register_memory_view,
              "m": __embind_register_std_string,
              "l": __embind_register_std_wstring,
              "u": __embind_register_void,
              "c": __emval_call_void_method,
              "e": __emval_decref,
              "d": __emval_get_method_caller,
              "o": __emval_incref,
              "j": _abort,
              "r": _emscripten_memcpy_big,
              "q": _emscripten_resize_heap
            };
            createWasm();
            var _malloc2 = function _malloc() {
              return (_malloc2 = Module["asm"]["x"]).apply(null, arguments);
            };
            var _free2 = function _free() {
              return (_free2 = Module["asm"]["y"]).apply(null, arguments);
            };
            var _getTypeName = function ___getTypeName() {
              return (_getTypeName = Module["asm"]["A"]).apply(null, arguments);
            };
            Module["__embind_initialize_bindings"] = function () {
              return (Module["__embind_initialize_bindings"] = Module["asm"]["B"]).apply(null, arguments);
            };
            var calledRun;
            dependenciesFulfilled = function runCaller() {
              if (!calledRun) run();
              if (!calledRun) dependenciesFulfilled = runCaller;
            };
            function run() {
              if (runDependencies > 0) {
                return;
              }
              preRun();
              if (runDependencies > 0) {
                return;
              }
              function doRun() {
                if (calledRun) return;
                calledRun = true;
                Module["calledRun"] = true;
                if (ABORT) return;
                initRuntime();
                readyPromiseResolve(Module);
                if (Module["onRuntimeInitialized"]) Module["onRuntimeInitialized"]();
                postRun();
              }
              if (Module["setStatus"]) {
                Module["setStatus"]("Running...");
                setTimeout(function () {
                  setTimeout(function () {
                    Module["setStatus"]("");
                  }, 1);
                  doRun();
                }, 1);
              } else {
                doRun();
              }
            }
            if (Module["preInit"]) {
              if (typeof Module["preInit"] == "function") Module["preInit"] = [Module["preInit"]];
              while (Module["preInit"].length > 0) {
                Module["preInit"].pop()();
              }
            }
            run();
            return Bullet.ready;
          };
        }();
        module.exports = Bullet;
      })(bullet_release_wasm$2);
      var bullet_release_wasmExports = bullet_release_wasm$2.exports;
      var bullet_release_wasm = getDefaultExportFromCjs(bullet_release_wasmExports);

      var bullet_release_wasm$1 = /*#__PURE__*/_mergeNamespaces({
        __proto__: null,
        default: bullet_release_wasm
      }, [bullet_release_wasmExports]);
      exports("b", bullet_release_wasm$1);

    })
  };
}));
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVsbGV0LnJlbGVhc2Uud2FzbS1CQ2QxMEJUQi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbURhdGEvY29jb3MvZWRpdG9ycy9DcmVhdG9yLzMuOC44L2V4dGVybmFsOmVtc2NyaXB0ZW4vYnVsbGV0L2J1bGxldC5yZWxlYXNlLndhc20uanMiXSwic291cmNlc0NvbnRlbnQiOlsiXG52YXIgQnVsbGV0ID0gKCgpID0+IHtcbiAgdmFyIF9zY3JpcHREaXIgPSB0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnICYmIGRvY3VtZW50LmN1cnJlbnRTY3JpcHQgPyBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnNyYyA6IHVuZGVmaW5lZDtcbiAgXG4gIHJldHVybiAoXG5mdW5jdGlvbihCdWxsZXQgPSB7fSkgIHtcblxudmFyIE1vZHVsZT10eXBlb2YgQnVsbGV0IT1cInVuZGVmaW5lZFwiP0J1bGxldDp7fTt2YXIgcmVhZHlQcm9taXNlUmVzb2x2ZSxyZWFkeVByb21pc2VSZWplY3Q7TW9kdWxlW1wicmVhZHlcIl09bmV3IFByb21pc2UoKHJlc29sdmUscmVqZWN0KT0+e3JlYWR5UHJvbWlzZVJlc29sdmU9cmVzb2x2ZTtyZWFkeVByb21pc2VSZWplY3Q9cmVqZWN0fSk7dmFyIG1vZHVsZU92ZXJyaWRlcz1PYmplY3QuYXNzaWduKHt9LE1vZHVsZSk7dmFyIGFyZ3VtZW50c189W107dmFyIHRoaXNQcm9ncmFtPVwiLi90aGlzLnByb2dyYW1cIjt2YXIgcXVpdF89KHN0YXR1cyx0b1Rocm93KT0+e3Rocm93IHRvVGhyb3d9O3ZhciBFTlZJUk9OTUVOVF9JU19XRUI9dHJ1ZTt2YXIgRU5WSVJPTk1FTlRfSVNfV09SS0VSPWZhbHNlO3ZhciBzY3JpcHREaXJlY3Rvcnk9XCJcIjtmdW5jdGlvbiBsb2NhdGVGaWxlKHBhdGgpe2lmKE1vZHVsZVtcImxvY2F0ZUZpbGVcIl0pe3JldHVybiBNb2R1bGVbXCJsb2NhdGVGaWxlXCJdKHBhdGgsc2NyaXB0RGlyZWN0b3J5KX1yZXR1cm4gc2NyaXB0RGlyZWN0b3J5K3BhdGh9dmFyIHJlYWRfLHJlYWRBc3luYyxyZWFkQmluYXJ5LHNldFdpbmRvd1RpdGxlO2lmKEVOVklST05NRU5UX0lTX1dFQnx8RU5WSVJPTk1FTlRfSVNfV09SS0VSKXtpZihFTlZJUk9OTUVOVF9JU19XT1JLRVIpe3NjcmlwdERpcmVjdG9yeT1zZWxmLmxvY2F0aW9uLmhyZWZ9ZWxzZSBpZih0eXBlb2YgZG9jdW1lbnQhPVwidW5kZWZpbmVkXCImJmRvY3VtZW50LmN1cnJlbnRTY3JpcHQpe3NjcmlwdERpcmVjdG9yeT1kb2N1bWVudC5jdXJyZW50U2NyaXB0LnNyY31pZihfc2NyaXB0RGlyKXtzY3JpcHREaXJlY3Rvcnk9X3NjcmlwdERpcn1pZihzY3JpcHREaXJlY3RvcnkuaW5kZXhPZihcImJsb2I6XCIpIT09MCl7c2NyaXB0RGlyZWN0b3J5PXNjcmlwdERpcmVjdG9yeS5zdWJzdHIoMCxzY3JpcHREaXJlY3RvcnkucmVwbGFjZSgvWz8jXS4qLyxcIlwiKS5sYXN0SW5kZXhPZihcIi9cIikrMSl9ZWxzZXtzY3JpcHREaXJlY3Rvcnk9XCJcIn17cmVhZF89dXJsPT57dmFyIHhocj1uZXcgWE1MSHR0cFJlcXVlc3Q7eGhyLm9wZW4oXCJHRVRcIix1cmwsZmFsc2UpO3hoci5zZW5kKG51bGwpO3JldHVybiB4aHIucmVzcG9uc2VUZXh0fTtpZihFTlZJUk9OTUVOVF9JU19XT1JLRVIpe3JlYWRCaW5hcnk9dXJsPT57dmFyIHhocj1uZXcgWE1MSHR0cFJlcXVlc3Q7eGhyLm9wZW4oXCJHRVRcIix1cmwsZmFsc2UpO3hoci5yZXNwb25zZVR5cGU9XCJhcnJheWJ1ZmZlclwiO3hoci5zZW5kKG51bGwpO3JldHVybiBuZXcgVWludDhBcnJheSh4aHIucmVzcG9uc2UpfX1yZWFkQXN5bmM9KHVybCxvbmxvYWQsb25lcnJvcik9Pnt2YXIgeGhyPW5ldyBYTUxIdHRwUmVxdWVzdDt4aHIub3BlbihcIkdFVFwiLHVybCx0cnVlKTt4aHIucmVzcG9uc2VUeXBlPVwiYXJyYXlidWZmZXJcIjt4aHIub25sb2FkPSgpPT57aWYoeGhyLnN0YXR1cz09MjAwfHx4aHIuc3RhdHVzPT0wJiZ4aHIucmVzcG9uc2Upe29ubG9hZCh4aHIucmVzcG9uc2UpO3JldHVybn1vbmVycm9yKCl9O3hoci5vbmVycm9yPW9uZXJyb3I7eGhyLnNlbmQobnVsbCl9fXNldFdpbmRvd1RpdGxlPXRpdGxlPT5kb2N1bWVudC50aXRsZT10aXRsZX1lbHNle312YXIgb3V0PU1vZHVsZVtcInByaW50XCJdfHxjb25zb2xlLmxvZy5iaW5kKGNvbnNvbGUpO3ZhciBlcnI9TW9kdWxlW1wicHJpbnRFcnJcIl18fGNvbnNvbGUuZXJyb3IuYmluZChjb25zb2xlKTtPYmplY3QuYXNzaWduKE1vZHVsZSxtb2R1bGVPdmVycmlkZXMpO21vZHVsZU92ZXJyaWRlcz1udWxsO2lmKE1vZHVsZVtcImFyZ3VtZW50c1wiXSlhcmd1bWVudHNfPU1vZHVsZVtcImFyZ3VtZW50c1wiXTtpZihNb2R1bGVbXCJ0aGlzUHJvZ3JhbVwiXSl0aGlzUHJvZ3JhbT1Nb2R1bGVbXCJ0aGlzUHJvZ3JhbVwiXTtpZihNb2R1bGVbXCJxdWl0XCJdKXF1aXRfPU1vZHVsZVtcInF1aXRcIl07dmFyIHdhc21CaW5hcnk7aWYoTW9kdWxlW1wid2FzbUJpbmFyeVwiXSl3YXNtQmluYXJ5PU1vZHVsZVtcIndhc21CaW5hcnlcIl07dmFyIG5vRXhpdFJ1bnRpbWU9TW9kdWxlW1wibm9FeGl0UnVudGltZVwiXXx8dHJ1ZTtpZih0eXBlb2YgV2ViQXNzZW1ibHkhPVwib2JqZWN0XCIpe2Fib3J0KFwibm8gbmF0aXZlIHdhc20gc3VwcG9ydCBkZXRlY3RlZFwiKX12YXIgd2FzbU1lbW9yeTt2YXIgQUJPUlQ9ZmFsc2U7dmFyIEVYSVRTVEFUVVM7dmFyIEhFQVA4LEhFQVBVOCxIRUFQMTYsSEVBUFUxNixIRUFQMzIsSEVBUFUzMixIRUFQRjMyLEhFQVBGNjQ7ZnVuY3Rpb24gdXBkYXRlTWVtb3J5Vmlld3MoKXt2YXIgYj13YXNtTWVtb3J5LmJ1ZmZlcjtNb2R1bGVbXCJIRUFQOFwiXT1IRUFQOD1uZXcgSW50OEFycmF5KGIpO01vZHVsZVtcIkhFQVAxNlwiXT1IRUFQMTY9bmV3IEludDE2QXJyYXkoYik7TW9kdWxlW1wiSEVBUDMyXCJdPUhFQVAzMj1uZXcgSW50MzJBcnJheShiKTtNb2R1bGVbXCJIRUFQVThcIl09SEVBUFU4PW5ldyBVaW50OEFycmF5KGIpO01vZHVsZVtcIkhFQVBVMTZcIl09SEVBUFUxNj1uZXcgVWludDE2QXJyYXkoYik7TW9kdWxlW1wiSEVBUFUzMlwiXT1IRUFQVTMyPW5ldyBVaW50MzJBcnJheShiKTtNb2R1bGVbXCJIRUFQRjMyXCJdPUhFQVBGMzI9bmV3IEZsb2F0MzJBcnJheShiKTtNb2R1bGVbXCJIRUFQRjY0XCJdPUhFQVBGNjQ9bmV3IEZsb2F0NjRBcnJheShiKX12YXIgd2FzbVRhYmxlO3ZhciBfX0FUUFJFUlVOX189W107dmFyIF9fQVRJTklUX189W107dmFyIF9fQVRQT1NUUlVOX189W107dmFyIHJ1bnRpbWVJbml0aWFsaXplZD1mYWxzZTtmdW5jdGlvbiBwcmVSdW4oKXtpZihNb2R1bGVbXCJwcmVSdW5cIl0pe2lmKHR5cGVvZiBNb2R1bGVbXCJwcmVSdW5cIl09PVwiZnVuY3Rpb25cIilNb2R1bGVbXCJwcmVSdW5cIl09W01vZHVsZVtcInByZVJ1blwiXV07d2hpbGUoTW9kdWxlW1wicHJlUnVuXCJdLmxlbmd0aCl7YWRkT25QcmVSdW4oTW9kdWxlW1wicHJlUnVuXCJdLnNoaWZ0KCkpfX1jYWxsUnVudGltZUNhbGxiYWNrcyhfX0FUUFJFUlVOX18pfWZ1bmN0aW9uIGluaXRSdW50aW1lKCl7cnVudGltZUluaXRpYWxpemVkPXRydWU7Y2FsbFJ1bnRpbWVDYWxsYmFja3MoX19BVElOSVRfXyl9ZnVuY3Rpb24gcG9zdFJ1bigpe2lmKE1vZHVsZVtcInBvc3RSdW5cIl0pe2lmKHR5cGVvZiBNb2R1bGVbXCJwb3N0UnVuXCJdPT1cImZ1bmN0aW9uXCIpTW9kdWxlW1wicG9zdFJ1blwiXT1bTW9kdWxlW1wicG9zdFJ1blwiXV07d2hpbGUoTW9kdWxlW1wicG9zdFJ1blwiXS5sZW5ndGgpe2FkZE9uUG9zdFJ1bihNb2R1bGVbXCJwb3N0UnVuXCJdLnNoaWZ0KCkpfX1jYWxsUnVudGltZUNhbGxiYWNrcyhfX0FUUE9TVFJVTl9fKX1mdW5jdGlvbiBhZGRPblByZVJ1bihjYil7X19BVFBSRVJVTl9fLnVuc2hpZnQoY2IpfWZ1bmN0aW9uIGFkZE9uSW5pdChjYil7X19BVElOSVRfXy51bnNoaWZ0KGNiKX1mdW5jdGlvbiBhZGRPblBvc3RSdW4oY2Ipe19fQVRQT1NUUlVOX18udW5zaGlmdChjYil9dmFyIHJ1bkRlcGVuZGVuY2llcz0wO3ZhciBydW5EZXBlbmRlbmN5V2F0Y2hlcj1udWxsO3ZhciBkZXBlbmRlbmNpZXNGdWxmaWxsZWQ9bnVsbDtmdW5jdGlvbiBhZGRSdW5EZXBlbmRlbmN5KGlkKXtydW5EZXBlbmRlbmNpZXMrKztpZihNb2R1bGVbXCJtb25pdG9yUnVuRGVwZW5kZW5jaWVzXCJdKXtNb2R1bGVbXCJtb25pdG9yUnVuRGVwZW5kZW5jaWVzXCJdKHJ1bkRlcGVuZGVuY2llcyl9fWZ1bmN0aW9uIHJlbW92ZVJ1bkRlcGVuZGVuY3koaWQpe3J1bkRlcGVuZGVuY2llcy0tO2lmKE1vZHVsZVtcIm1vbml0b3JSdW5EZXBlbmRlbmNpZXNcIl0pe01vZHVsZVtcIm1vbml0b3JSdW5EZXBlbmRlbmNpZXNcIl0ocnVuRGVwZW5kZW5jaWVzKX1pZihydW5EZXBlbmRlbmNpZXM9PTApe2lmKHJ1bkRlcGVuZGVuY3lXYXRjaGVyIT09bnVsbCl7Y2xlYXJJbnRlcnZhbChydW5EZXBlbmRlbmN5V2F0Y2hlcik7cnVuRGVwZW5kZW5jeVdhdGNoZXI9bnVsbH1pZihkZXBlbmRlbmNpZXNGdWxmaWxsZWQpe3ZhciBjYWxsYmFjaz1kZXBlbmRlbmNpZXNGdWxmaWxsZWQ7ZGVwZW5kZW5jaWVzRnVsZmlsbGVkPW51bGw7Y2FsbGJhY2soKX19fWZ1bmN0aW9uIGFib3J0KHdoYXQpe2lmKE1vZHVsZVtcIm9uQWJvcnRcIl0pe01vZHVsZVtcIm9uQWJvcnRcIl0od2hhdCl9d2hhdD1cIkFib3J0ZWQoXCIrd2hhdCtcIilcIjtlcnIod2hhdCk7QUJPUlQ9dHJ1ZTtFWElUU1RBVFVTPTE7d2hhdCs9XCIuIEJ1aWxkIHdpdGggLXNBU1NFUlRJT05TIGZvciBtb3JlIGluZm8uXCI7dmFyIGU9bmV3IFdlYkFzc2VtYmx5LlJ1bnRpbWVFcnJvcih3aGF0KTtyZWFkeVByb21pc2VSZWplY3QoZSk7dGhyb3cgZX12YXIgZGF0YVVSSVByZWZpeD1cImRhdGE6YXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtO2Jhc2U2NCxcIjtmdW5jdGlvbiBpc0RhdGFVUkkoZmlsZW5hbWUpe3JldHVybiBmaWxlbmFtZS5zdGFydHNXaXRoKGRhdGFVUklQcmVmaXgpfXZhciB3YXNtQmluYXJ5RmlsZTt3YXNtQmluYXJ5RmlsZT1cImJ1bGxldC5yZWxlYXNlLndhc20ud2FzbVwiO2lmKCFpc0RhdGFVUkkod2FzbUJpbmFyeUZpbGUpKXt3YXNtQmluYXJ5RmlsZT1sb2NhdGVGaWxlKHdhc21CaW5hcnlGaWxlKX1mdW5jdGlvbiBnZXRCaW5hcnkoZmlsZSl7dHJ5e2lmKGZpbGU9PXdhc21CaW5hcnlGaWxlJiZ3YXNtQmluYXJ5KXtyZXR1cm4gbmV3IFVpbnQ4QXJyYXkod2FzbUJpbmFyeSl9aWYocmVhZEJpbmFyeSl7cmV0dXJuIHJlYWRCaW5hcnkoZmlsZSl9dGhyb3dcImJvdGggYXN5bmMgYW5kIHN5bmMgZmV0Y2hpbmcgb2YgdGhlIHdhc20gZmFpbGVkXCJ9Y2F0Y2goZXJyKXthYm9ydChlcnIpfX1mdW5jdGlvbiBnZXRCaW5hcnlQcm9taXNlKGJpbmFyeUZpbGUpe2lmKCF3YXNtQmluYXJ5JiYoRU5WSVJPTk1FTlRfSVNfV0VCfHxFTlZJUk9OTUVOVF9JU19XT1JLRVIpKXtpZih0eXBlb2YgZmV0Y2g9PVwiZnVuY3Rpb25cIil7cmV0dXJuIGZldGNoKGJpbmFyeUZpbGUse2NyZWRlbnRpYWxzOlwic2FtZS1vcmlnaW5cIn0pLnRoZW4ocmVzcG9uc2U9PntpZighcmVzcG9uc2VbXCJva1wiXSl7dGhyb3dcImZhaWxlZCB0byBsb2FkIHdhc20gYmluYXJ5IGZpbGUgYXQgJ1wiK2JpbmFyeUZpbGUrXCInXCJ9cmV0dXJuIHJlc3BvbnNlW1wiYXJyYXlCdWZmZXJcIl0oKX0pLmNhdGNoKCgpPT5nZXRCaW5hcnkoYmluYXJ5RmlsZSkpfX1yZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCkudGhlbigoKT0+Z2V0QmluYXJ5KGJpbmFyeUZpbGUpKX1mdW5jdGlvbiBpbnN0YW50aWF0ZUFycmF5QnVmZmVyKGJpbmFyeUZpbGUsaW1wb3J0cyxyZWNlaXZlcil7cmV0dXJuIGdldEJpbmFyeVByb21pc2UoYmluYXJ5RmlsZSkudGhlbihiaW5hcnk9PntyZXR1cm4gV2ViQXNzZW1ibHkuaW5zdGFudGlhdGUoYmluYXJ5LGltcG9ydHMpfSkudGhlbihpbnN0YW5jZT0+e3JldHVybiBpbnN0YW5jZX0pLnRoZW4ocmVjZWl2ZXIscmVhc29uPT57ZXJyKFwiZmFpbGVkIHRvIGFzeW5jaHJvbm91c2x5IHByZXBhcmUgd2FzbTogXCIrcmVhc29uKTthYm9ydChyZWFzb24pfSl9ZnVuY3Rpb24gaW5zdGFudGlhdGVBc3luYyhiaW5hcnksYmluYXJ5RmlsZSxpbXBvcnRzLGNhbGxiYWNrKXtpZighYmluYXJ5JiZ0eXBlb2YgV2ViQXNzZW1ibHkuaW5zdGFudGlhdGVTdHJlYW1pbmc9PVwiZnVuY3Rpb25cIiYmIWlzRGF0YVVSSShiaW5hcnlGaWxlKSYmdHlwZW9mIGZldGNoPT1cImZ1bmN0aW9uXCIpe3JldHVybiBmZXRjaChiaW5hcnlGaWxlLHtjcmVkZW50aWFsczpcInNhbWUtb3JpZ2luXCJ9KS50aGVuKHJlc3BvbnNlPT57dmFyIHJlc3VsdD1XZWJBc3NlbWJseS5pbnN0YW50aWF0ZVN0cmVhbWluZyhyZXNwb25zZSxpbXBvcnRzKTtyZXR1cm4gcmVzdWx0LnRoZW4oY2FsbGJhY2ssZnVuY3Rpb24ocmVhc29uKXtlcnIoXCJ3YXNtIHN0cmVhbWluZyBjb21waWxlIGZhaWxlZDogXCIrcmVhc29uKTtlcnIoXCJmYWxsaW5nIGJhY2sgdG8gQXJyYXlCdWZmZXIgaW5zdGFudGlhdGlvblwiKTtyZXR1cm4gaW5zdGFudGlhdGVBcnJheUJ1ZmZlcihiaW5hcnlGaWxlLGltcG9ydHMsY2FsbGJhY2spfSl9KX1lbHNle3JldHVybiBpbnN0YW50aWF0ZUFycmF5QnVmZmVyKGJpbmFyeUZpbGUsaW1wb3J0cyxjYWxsYmFjayl9fWZ1bmN0aW9uIGNyZWF0ZVdhc20oKXt2YXIgaW5mbz17XCJhXCI6d2FzbUltcG9ydHN9O2Z1bmN0aW9uIHJlY2VpdmVJbnN0YW5jZShpbnN0YW5jZSxtb2R1bGUpe3ZhciBleHBvcnRzPWluc3RhbmNlLmV4cG9ydHM7TW9kdWxlW1wiYXNtXCJdPWV4cG9ydHM7d2FzbU1lbW9yeT1Nb2R1bGVbXCJhc21cIl1bXCJ2XCJdO3VwZGF0ZU1lbW9yeVZpZXdzKCk7d2FzbVRhYmxlPU1vZHVsZVtcImFzbVwiXVtcInpcIl07YWRkT25Jbml0KE1vZHVsZVtcImFzbVwiXVtcIndcIl0pO3JlbW92ZVJ1bkRlcGVuZGVuY3koXCJ3YXNtLWluc3RhbnRpYXRlXCIpO3JldHVybiBleHBvcnRzfWFkZFJ1bkRlcGVuZGVuY3koXCJ3YXNtLWluc3RhbnRpYXRlXCIpO2Z1bmN0aW9uIHJlY2VpdmVJbnN0YW50aWF0aW9uUmVzdWx0KHJlc3VsdCl7cmVjZWl2ZUluc3RhbmNlKHJlc3VsdFtcImluc3RhbmNlXCJdKX1pZihNb2R1bGVbXCJpbnN0YW50aWF0ZVdhc21cIl0pe3RyeXtyZXR1cm4gTW9kdWxlW1wiaW5zdGFudGlhdGVXYXNtXCJdKGluZm8scmVjZWl2ZUluc3RhbmNlKX1jYXRjaChlKXtlcnIoXCJNb2R1bGUuaW5zdGFudGlhdGVXYXNtIGNhbGxiYWNrIGZhaWxlZCB3aXRoIGVycm9yOiBcIitlKTtyZWFkeVByb21pc2VSZWplY3QoZSl9fWluc3RhbnRpYXRlQXN5bmMod2FzbUJpbmFyeSx3YXNtQmluYXJ5RmlsZSxpbmZvLHJlY2VpdmVJbnN0YW50aWF0aW9uUmVzdWx0KS5jYXRjaChyZWFkeVByb21pc2VSZWplY3QpO3JldHVybnt9fWZ1bmN0aW9uIGNhbGxSdW50aW1lQ2FsbGJhY2tzKGNhbGxiYWNrcyl7d2hpbGUoY2FsbGJhY2tzLmxlbmd0aD4wKXtjYWxsYmFja3Muc2hpZnQoKShNb2R1bGUpfX12YXIgY2hhcl8wPTQ4O3ZhciBjaGFyXzk9NTc7ZnVuY3Rpb24gbWFrZUxlZ2FsRnVuY3Rpb25OYW1lKG5hbWUpe2lmKHVuZGVmaW5lZD09PW5hbWUpe3JldHVyblwiX3Vua25vd25cIn1uYW1lPW5hbWUucmVwbGFjZSgvW15hLXpBLVowLTlfXS9nLFwiJFwiKTt2YXIgZj1uYW1lLmNoYXJDb2RlQXQoMCk7aWYoZj49Y2hhcl8wJiZmPD1jaGFyXzkpe3JldHVybmBfJHtuYW1lfWB9cmV0dXJuIG5hbWV9ZnVuY3Rpb24gY3JlYXRlTmFtZWRGdW5jdGlvbihuYW1lLGJvZHkpe25hbWU9bWFrZUxlZ2FsRnVuY3Rpb25OYW1lKG5hbWUpO3JldHVybntbbmFtZV06ZnVuY3Rpb24oKXtyZXR1cm4gYm9keS5hcHBseSh0aGlzLGFyZ3VtZW50cyl9fVtuYW1lXX1mdW5jdGlvbiBIYW5kbGVBbGxvY2F0b3IoKXt0aGlzLmFsbG9jYXRlZD1bdW5kZWZpbmVkXTt0aGlzLmZyZWVsaXN0PVtdO3RoaXMuZ2V0PWZ1bmN0aW9uKGlkKXtyZXR1cm4gdGhpcy5hbGxvY2F0ZWRbaWRdfTt0aGlzLmhhcz1mdW5jdGlvbihpZCl7cmV0dXJuIHRoaXMuYWxsb2NhdGVkW2lkXSE9PXVuZGVmaW5lZH07dGhpcy5hbGxvY2F0ZT1mdW5jdGlvbihoYW5kbGUpe3ZhciBpZD10aGlzLmZyZWVsaXN0LnBvcCgpfHx0aGlzLmFsbG9jYXRlZC5sZW5ndGg7dGhpcy5hbGxvY2F0ZWRbaWRdPWhhbmRsZTtyZXR1cm4gaWR9O3RoaXMuZnJlZT1mdW5jdGlvbihpZCl7dGhpcy5hbGxvY2F0ZWRbaWRdPXVuZGVmaW5lZDt0aGlzLmZyZWVsaXN0LnB1c2goaWQpfX12YXIgZW12YWxfaGFuZGxlcz1uZXcgSGFuZGxlQWxsb2NhdG9yO2Z1bmN0aW9uIGV4dGVuZEVycm9yKGJhc2VFcnJvclR5cGUsZXJyb3JOYW1lKXt2YXIgZXJyb3JDbGFzcz1jcmVhdGVOYW1lZEZ1bmN0aW9uKGVycm9yTmFtZSxmdW5jdGlvbihtZXNzYWdlKXt0aGlzLm5hbWU9ZXJyb3JOYW1lO3RoaXMubWVzc2FnZT1tZXNzYWdlO3ZhciBzdGFjaz1uZXcgRXJyb3IobWVzc2FnZSkuc3RhY2s7aWYoc3RhY2shPT11bmRlZmluZWQpe3RoaXMuc3RhY2s9dGhpcy50b1N0cmluZygpK1wiXFxuXCIrc3RhY2sucmVwbGFjZSgvXkVycm9yKDpbXlxcbl0qKT9cXG4vLFwiXCIpfX0pO2Vycm9yQ2xhc3MucHJvdG90eXBlPU9iamVjdC5jcmVhdGUoYmFzZUVycm9yVHlwZS5wcm90b3R5cGUpO2Vycm9yQ2xhc3MucHJvdG90eXBlLmNvbnN0cnVjdG9yPWVycm9yQ2xhc3M7ZXJyb3JDbGFzcy5wcm90b3R5cGUudG9TdHJpbmc9ZnVuY3Rpb24oKXtpZih0aGlzLm1lc3NhZ2U9PT11bmRlZmluZWQpe3JldHVybiB0aGlzLm5hbWV9ZWxzZXtyZXR1cm5gJHt0aGlzLm5hbWV9OiAke3RoaXMubWVzc2FnZX1gfX07cmV0dXJuIGVycm9yQ2xhc3N9dmFyIEJpbmRpbmdFcnJvcj11bmRlZmluZWQ7ZnVuY3Rpb24gdGhyb3dCaW5kaW5nRXJyb3IobWVzc2FnZSl7dGhyb3cgbmV3IEJpbmRpbmdFcnJvcihtZXNzYWdlKX1mdW5jdGlvbiBjb3VudF9lbXZhbF9oYW5kbGVzKCl7dmFyIGNvdW50PTA7Zm9yKHZhciBpPWVtdmFsX2hhbmRsZXMucmVzZXJ2ZWQ7aTxlbXZhbF9oYW5kbGVzLmFsbG9jYXRlZC5sZW5ndGg7KytpKXtpZihlbXZhbF9oYW5kbGVzLmFsbG9jYXRlZFtpXSE9PXVuZGVmaW5lZCl7Kytjb3VudH19cmV0dXJuIGNvdW50fWZ1bmN0aW9uIGluaXRfZW12YWwoKXtlbXZhbF9oYW5kbGVzLmFsbG9jYXRlZC5wdXNoKHt2YWx1ZTp1bmRlZmluZWR9LHt2YWx1ZTpudWxsfSx7dmFsdWU6dHJ1ZX0se3ZhbHVlOmZhbHNlfSk7ZW12YWxfaGFuZGxlcy5yZXNlcnZlZD1lbXZhbF9oYW5kbGVzLmFsbG9jYXRlZC5sZW5ndGg7TW9kdWxlW1wiY291bnRfZW12YWxfaGFuZGxlc1wiXT1jb3VudF9lbXZhbF9oYW5kbGVzfXZhciBFbXZhbD17dG9WYWx1ZTpoYW5kbGU9PntpZighaGFuZGxlKXt0aHJvd0JpbmRpbmdFcnJvcihcIkNhbm5vdCB1c2UgZGVsZXRlZCB2YWwuIGhhbmRsZSA9IFwiK2hhbmRsZSl9cmV0dXJuIGVtdmFsX2hhbmRsZXMuZ2V0KGhhbmRsZSkudmFsdWV9LHRvSGFuZGxlOnZhbHVlPT57c3dpdGNoKHZhbHVlKXtjYXNlIHVuZGVmaW5lZDpyZXR1cm4gMTtjYXNlIG51bGw6cmV0dXJuIDI7Y2FzZSB0cnVlOnJldHVybiAzO2Nhc2UgZmFsc2U6cmV0dXJuIDQ7ZGVmYXVsdDp7cmV0dXJuIGVtdmFsX2hhbmRsZXMuYWxsb2NhdGUoe3JlZmNvdW50OjEsdmFsdWU6dmFsdWV9KX19fX07dmFyIFB1cmVWaXJ0dWFsRXJyb3I9dW5kZWZpbmVkO2Z1bmN0aW9uIGVtYmluZF9pbml0X2NoYXJDb2Rlcygpe3ZhciBjb2Rlcz1uZXcgQXJyYXkoMjU2KTtmb3IodmFyIGk9MDtpPDI1NjsrK2kpe2NvZGVzW2ldPVN0cmluZy5mcm9tQ2hhckNvZGUoaSl9ZW1iaW5kX2NoYXJDb2Rlcz1jb2Rlc312YXIgZW1iaW5kX2NoYXJDb2Rlcz11bmRlZmluZWQ7ZnVuY3Rpb24gcmVhZExhdGluMVN0cmluZyhwdHIpe3ZhciByZXQ9XCJcIjt2YXIgYz1wdHI7d2hpbGUoSEVBUFU4W2NdKXtyZXQrPWVtYmluZF9jaGFyQ29kZXNbSEVBUFU4W2MrK11dfXJldHVybiByZXR9ZnVuY3Rpb24gZ2V0SW5oZXJpdGVkSW5zdGFuY2VDb3VudCgpe3JldHVybiBPYmplY3Qua2V5cyhyZWdpc3RlcmVkSW5zdGFuY2VzKS5sZW5ndGh9ZnVuY3Rpb24gZ2V0TGl2ZUluaGVyaXRlZEluc3RhbmNlcygpe3ZhciBydj1bXTtmb3IodmFyIGsgaW4gcmVnaXN0ZXJlZEluc3RhbmNlcyl7aWYocmVnaXN0ZXJlZEluc3RhbmNlcy5oYXNPd25Qcm9wZXJ0eShrKSl7cnYucHVzaChyZWdpc3RlcmVkSW5zdGFuY2VzW2tdKX19cmV0dXJuIHJ2fXZhciBkZWxldGlvblF1ZXVlPVtdO2Z1bmN0aW9uIGZsdXNoUGVuZGluZ0RlbGV0ZXMoKXt3aGlsZShkZWxldGlvblF1ZXVlLmxlbmd0aCl7dmFyIG9iaj1kZWxldGlvblF1ZXVlLnBvcCgpO29iai4kJC5kZWxldGVTY2hlZHVsZWQ9ZmFsc2U7b2JqW1wiZGVsZXRlXCJdKCl9fXZhciBkZWxheUZ1bmN0aW9uPXVuZGVmaW5lZDtmdW5jdGlvbiBzZXREZWxheUZ1bmN0aW9uKGZuKXtkZWxheUZ1bmN0aW9uPWZuO2lmKGRlbGV0aW9uUXVldWUubGVuZ3RoJiZkZWxheUZ1bmN0aW9uKXtkZWxheUZ1bmN0aW9uKGZsdXNoUGVuZGluZ0RlbGV0ZXMpfX1mdW5jdGlvbiBpbml0X2VtYmluZCgpe01vZHVsZVtcImdldEluaGVyaXRlZEluc3RhbmNlQ291bnRcIl09Z2V0SW5oZXJpdGVkSW5zdGFuY2VDb3VudDtNb2R1bGVbXCJnZXRMaXZlSW5oZXJpdGVkSW5zdGFuY2VzXCJdPWdldExpdmVJbmhlcml0ZWRJbnN0YW5jZXM7TW9kdWxlW1wiZmx1c2hQZW5kaW5nRGVsZXRlc1wiXT1mbHVzaFBlbmRpbmdEZWxldGVzO01vZHVsZVtcInNldERlbGF5RnVuY3Rpb25cIl09c2V0RGVsYXlGdW5jdGlvbn12YXIgcmVnaXN0ZXJlZEluc3RhbmNlcz17fTtmdW5jdGlvbiBnZXRCYXNlc3RQb2ludGVyKGNsYXNzXyxwdHIpe2lmKHB0cj09PXVuZGVmaW5lZCl7dGhyb3dCaW5kaW5nRXJyb3IoXCJwdHIgc2hvdWxkIG5vdCBiZSB1bmRlZmluZWRcIil9d2hpbGUoY2xhc3NfLmJhc2VDbGFzcyl7cHRyPWNsYXNzXy51cGNhc3QocHRyKTtjbGFzc189Y2xhc3NfLmJhc2VDbGFzc31yZXR1cm4gcHRyfWZ1bmN0aW9uIHJlZ2lzdGVySW5oZXJpdGVkSW5zdGFuY2UoY2xhc3NfLHB0cixpbnN0YW5jZSl7cHRyPWdldEJhc2VzdFBvaW50ZXIoY2xhc3NfLHB0cik7aWYocmVnaXN0ZXJlZEluc3RhbmNlcy5oYXNPd25Qcm9wZXJ0eShwdHIpKXt0aHJvd0JpbmRpbmdFcnJvcihgVHJpZWQgdG8gcmVnaXN0ZXIgcmVnaXN0ZXJlZCBpbnN0YW5jZTogJHtwdHJ9YCl9ZWxzZXtyZWdpc3RlcmVkSW5zdGFuY2VzW3B0cl09aW5zdGFuY2V9fXZhciByZWdpc3RlcmVkVHlwZXM9e307ZnVuY3Rpb24gZ2V0VHlwZU5hbWUodHlwZSl7dmFyIHB0cj1fX19nZXRUeXBlTmFtZSh0eXBlKTt2YXIgcnY9cmVhZExhdGluMVN0cmluZyhwdHIpO19mcmVlKHB0cik7cmV0dXJuIHJ2fWZ1bmN0aW9uIHJlcXVpcmVSZWdpc3RlcmVkVHlwZShyYXdUeXBlLGh1bWFuTmFtZSl7dmFyIGltcGw9cmVnaXN0ZXJlZFR5cGVzW3Jhd1R5cGVdO2lmKHVuZGVmaW5lZD09PWltcGwpe3Rocm93QmluZGluZ0Vycm9yKGh1bWFuTmFtZStcIiBoYXMgdW5rbm93biB0eXBlIFwiK2dldFR5cGVOYW1lKHJhd1R5cGUpKX1yZXR1cm4gaW1wbH1mdW5jdGlvbiB1bnJlZ2lzdGVySW5oZXJpdGVkSW5zdGFuY2UoY2xhc3NfLHB0cil7cHRyPWdldEJhc2VzdFBvaW50ZXIoY2xhc3NfLHB0cik7aWYocmVnaXN0ZXJlZEluc3RhbmNlcy5oYXNPd25Qcm9wZXJ0eShwdHIpKXtkZWxldGUgcmVnaXN0ZXJlZEluc3RhbmNlc1twdHJdfWVsc2V7dGhyb3dCaW5kaW5nRXJyb3IoYFRyaWVkIHRvIHVucmVnaXN0ZXIgdW5yZWdpc3RlcmVkIGluc3RhbmNlOiAke3B0cn1gKX19ZnVuY3Rpb24gZGV0YWNoRmluYWxpemVyKGhhbmRsZSl7fXZhciBmaW5hbGl6YXRpb25SZWdpc3RyeT1mYWxzZTtmdW5jdGlvbiBydW5EZXN0cnVjdG9yKCQkKXtpZigkJC5zbWFydFB0cil7JCQuc21hcnRQdHJUeXBlLnJhd0Rlc3RydWN0b3IoJCQuc21hcnRQdHIpfWVsc2V7JCQucHRyVHlwZS5yZWdpc3RlcmVkQ2xhc3MucmF3RGVzdHJ1Y3RvcigkJC5wdHIpfX1mdW5jdGlvbiByZWxlYXNlQ2xhc3NIYW5kbGUoJCQpeyQkLmNvdW50LnZhbHVlLT0xO3ZhciB0b0RlbGV0ZT0wPT09JCQuY291bnQudmFsdWU7aWYodG9EZWxldGUpe3J1bkRlc3RydWN0b3IoJCQpfX1mdW5jdGlvbiBkb3duY2FzdFBvaW50ZXIocHRyLHB0ckNsYXNzLGRlc2lyZWRDbGFzcyl7aWYocHRyQ2xhc3M9PT1kZXNpcmVkQ2xhc3Mpe3JldHVybiBwdHJ9aWYodW5kZWZpbmVkPT09ZGVzaXJlZENsYXNzLmJhc2VDbGFzcyl7cmV0dXJuIG51bGx9dmFyIHJ2PWRvd25jYXN0UG9pbnRlcihwdHIscHRyQ2xhc3MsZGVzaXJlZENsYXNzLmJhc2VDbGFzcyk7aWYocnY9PT1udWxsKXtyZXR1cm4gbnVsbH1yZXR1cm4gZGVzaXJlZENsYXNzLmRvd25jYXN0KHJ2KX12YXIgcmVnaXN0ZXJlZFBvaW50ZXJzPXt9O2Z1bmN0aW9uIGdldEluaGVyaXRlZEluc3RhbmNlKGNsYXNzXyxwdHIpe3B0cj1nZXRCYXNlc3RQb2ludGVyKGNsYXNzXyxwdHIpO3JldHVybiByZWdpc3RlcmVkSW5zdGFuY2VzW3B0cl19dmFyIEludGVybmFsRXJyb3I9dW5kZWZpbmVkO2Z1bmN0aW9uIHRocm93SW50ZXJuYWxFcnJvcihtZXNzYWdlKXt0aHJvdyBuZXcgSW50ZXJuYWxFcnJvcihtZXNzYWdlKX1mdW5jdGlvbiBtYWtlQ2xhc3NIYW5kbGUocHJvdG90eXBlLHJlY29yZCl7aWYoIXJlY29yZC5wdHJUeXBlfHwhcmVjb3JkLnB0cil7dGhyb3dJbnRlcm5hbEVycm9yKFwibWFrZUNsYXNzSGFuZGxlIHJlcXVpcmVzIHB0ciBhbmQgcHRyVHlwZVwiKX12YXIgaGFzU21hcnRQdHJUeXBlPSEhcmVjb3JkLnNtYXJ0UHRyVHlwZTt2YXIgaGFzU21hcnRQdHI9ISFyZWNvcmQuc21hcnRQdHI7aWYoaGFzU21hcnRQdHJUeXBlIT09aGFzU21hcnRQdHIpe3Rocm93SW50ZXJuYWxFcnJvcihcIkJvdGggc21hcnRQdHJUeXBlIGFuZCBzbWFydFB0ciBtdXN0IGJlIHNwZWNpZmllZFwiKX1yZWNvcmQuY291bnQ9e3ZhbHVlOjF9O3JldHVybiBhdHRhY2hGaW5hbGl6ZXIoT2JqZWN0LmNyZWF0ZShwcm90b3R5cGUseyQkOnt2YWx1ZTpyZWNvcmR9fSkpfWZ1bmN0aW9uIFJlZ2lzdGVyZWRQb2ludGVyX2Zyb21XaXJlVHlwZShwdHIpe3ZhciByYXdQb2ludGVyPXRoaXMuZ2V0UG9pbnRlZShwdHIpO2lmKCFyYXdQb2ludGVyKXt0aGlzLmRlc3RydWN0b3IocHRyKTtyZXR1cm4gbnVsbH12YXIgcmVnaXN0ZXJlZEluc3RhbmNlPWdldEluaGVyaXRlZEluc3RhbmNlKHRoaXMucmVnaXN0ZXJlZENsYXNzLHJhd1BvaW50ZXIpO2lmKHVuZGVmaW5lZCE9PXJlZ2lzdGVyZWRJbnN0YW5jZSl7aWYoMD09PXJlZ2lzdGVyZWRJbnN0YW5jZS4kJC5jb3VudC52YWx1ZSl7cmVnaXN0ZXJlZEluc3RhbmNlLiQkLnB0cj1yYXdQb2ludGVyO3JlZ2lzdGVyZWRJbnN0YW5jZS4kJC5zbWFydFB0cj1wdHI7cmV0dXJuIHJlZ2lzdGVyZWRJbnN0YW5jZVtcImNsb25lXCJdKCl9ZWxzZXt2YXIgcnY9cmVnaXN0ZXJlZEluc3RhbmNlW1wiY2xvbmVcIl0oKTt0aGlzLmRlc3RydWN0b3IocHRyKTtyZXR1cm4gcnZ9fWZ1bmN0aW9uIG1ha2VEZWZhdWx0SGFuZGxlKCl7aWYodGhpcy5pc1NtYXJ0UG9pbnRlcil7cmV0dXJuIG1ha2VDbGFzc0hhbmRsZSh0aGlzLnJlZ2lzdGVyZWRDbGFzcy5pbnN0YW5jZVByb3RvdHlwZSx7cHRyVHlwZTp0aGlzLnBvaW50ZWVUeXBlLHB0cjpyYXdQb2ludGVyLHNtYXJ0UHRyVHlwZTp0aGlzLHNtYXJ0UHRyOnB0cn0pfWVsc2V7cmV0dXJuIG1ha2VDbGFzc0hhbmRsZSh0aGlzLnJlZ2lzdGVyZWRDbGFzcy5pbnN0YW5jZVByb3RvdHlwZSx7cHRyVHlwZTp0aGlzLHB0cjpwdHJ9KX19dmFyIGFjdHVhbFR5cGU9dGhpcy5yZWdpc3RlcmVkQ2xhc3MuZ2V0QWN0dWFsVHlwZShyYXdQb2ludGVyKTt2YXIgcmVnaXN0ZXJlZFBvaW50ZXJSZWNvcmQ9cmVnaXN0ZXJlZFBvaW50ZXJzW2FjdHVhbFR5cGVdO2lmKCFyZWdpc3RlcmVkUG9pbnRlclJlY29yZCl7cmV0dXJuIG1ha2VEZWZhdWx0SGFuZGxlLmNhbGwodGhpcyl9dmFyIHRvVHlwZTtpZih0aGlzLmlzQ29uc3Qpe3RvVHlwZT1yZWdpc3RlcmVkUG9pbnRlclJlY29yZC5jb25zdFBvaW50ZXJUeXBlfWVsc2V7dG9UeXBlPXJlZ2lzdGVyZWRQb2ludGVyUmVjb3JkLnBvaW50ZXJUeXBlfXZhciBkcD1kb3duY2FzdFBvaW50ZXIocmF3UG9pbnRlcix0aGlzLnJlZ2lzdGVyZWRDbGFzcyx0b1R5cGUucmVnaXN0ZXJlZENsYXNzKTtpZihkcD09PW51bGwpe3JldHVybiBtYWtlRGVmYXVsdEhhbmRsZS5jYWxsKHRoaXMpfWlmKHRoaXMuaXNTbWFydFBvaW50ZXIpe3JldHVybiBtYWtlQ2xhc3NIYW5kbGUodG9UeXBlLnJlZ2lzdGVyZWRDbGFzcy5pbnN0YW5jZVByb3RvdHlwZSx7cHRyVHlwZTp0b1R5cGUscHRyOmRwLHNtYXJ0UHRyVHlwZTp0aGlzLHNtYXJ0UHRyOnB0cn0pfWVsc2V7cmV0dXJuIG1ha2VDbGFzc0hhbmRsZSh0b1R5cGUucmVnaXN0ZXJlZENsYXNzLmluc3RhbmNlUHJvdG90eXBlLHtwdHJUeXBlOnRvVHlwZSxwdHI6ZHB9KX19ZnVuY3Rpb24gYXR0YWNoRmluYWxpemVyKGhhbmRsZSl7aWYoXCJ1bmRlZmluZWRcIj09PXR5cGVvZiBGaW5hbGl6YXRpb25SZWdpc3RyeSl7YXR0YWNoRmluYWxpemVyPWhhbmRsZT0+aGFuZGxlO3JldHVybiBoYW5kbGV9ZmluYWxpemF0aW9uUmVnaXN0cnk9bmV3IEZpbmFsaXphdGlvblJlZ2lzdHJ5KGluZm89PntyZWxlYXNlQ2xhc3NIYW5kbGUoaW5mby4kJCl9KTthdHRhY2hGaW5hbGl6ZXI9aGFuZGxlPT57dmFyICQkPWhhbmRsZS4kJDt2YXIgaGFzU21hcnRQdHI9ISEkJC5zbWFydFB0cjtpZihoYXNTbWFydFB0cil7dmFyIGluZm89eyQkOiQkfTtmaW5hbGl6YXRpb25SZWdpc3RyeS5yZWdpc3RlcihoYW5kbGUsaW5mbyxoYW5kbGUpfXJldHVybiBoYW5kbGV9O2RldGFjaEZpbmFsaXplcj1oYW5kbGU9PmZpbmFsaXphdGlvblJlZ2lzdHJ5LnVucmVnaXN0ZXIoaGFuZGxlKTtyZXR1cm4gYXR0YWNoRmluYWxpemVyKGhhbmRsZSl9ZnVuY3Rpb24gX19lbWJpbmRfY3JlYXRlX2luaGVyaXRpbmdfY29uc3RydWN0b3IoY29uc3RydWN0b3JOYW1lLHdyYXBwZXJUeXBlLHByb3BlcnRpZXMpe2NvbnN0cnVjdG9yTmFtZT1yZWFkTGF0aW4xU3RyaW5nKGNvbnN0cnVjdG9yTmFtZSk7d3JhcHBlclR5cGU9cmVxdWlyZVJlZ2lzdGVyZWRUeXBlKHdyYXBwZXJUeXBlLFwid3JhcHBlclwiKTtwcm9wZXJ0aWVzPUVtdmFsLnRvVmFsdWUocHJvcGVydGllcyk7dmFyIGFycmF5U2xpY2U9W10uc2xpY2U7dmFyIHJlZ2lzdGVyZWRDbGFzcz13cmFwcGVyVHlwZS5yZWdpc3RlcmVkQ2xhc3M7dmFyIHdyYXBwZXJQcm90b3R5cGU9cmVnaXN0ZXJlZENsYXNzLmluc3RhbmNlUHJvdG90eXBlO3ZhciBiYXNlQ2xhc3M9cmVnaXN0ZXJlZENsYXNzLmJhc2VDbGFzczt2YXIgYmFzZUNsYXNzUHJvdG90eXBlPWJhc2VDbGFzcy5pbnN0YW5jZVByb3RvdHlwZTt2YXIgYmFzZUNvbnN0cnVjdG9yPXJlZ2lzdGVyZWRDbGFzcy5iYXNlQ2xhc3MuY29uc3RydWN0b3I7dmFyIGN0b3I9Y3JlYXRlTmFtZWRGdW5jdGlvbihjb25zdHJ1Y3Rvck5hbWUsZnVuY3Rpb24oKXtyZWdpc3RlcmVkQ2xhc3MuYmFzZUNsYXNzLnB1cmVWaXJ0dWFsRnVuY3Rpb25zLmZvckVhY2goZnVuY3Rpb24obmFtZSl7aWYodGhpc1tuYW1lXT09PWJhc2VDbGFzc1Byb3RvdHlwZVtuYW1lXSl7dGhyb3cgbmV3IFB1cmVWaXJ0dWFsRXJyb3IoYFB1cmUgdmlydHVhbCBmdW5jdGlvbiAke25hbWV9IG11c3QgYmUgaW1wbGVtZW50ZWQgaW4gSmF2YVNjcmlwdGApfX0uYmluZCh0aGlzKSk7T2JqZWN0LmRlZmluZVByb3BlcnR5KHRoaXMsXCJfX3BhcmVudFwiLHt2YWx1ZTp3cmFwcGVyUHJvdG90eXBlfSk7dGhpc1tcIl9fY29uc3RydWN0XCJdLmFwcGx5KHRoaXMsYXJyYXlTbGljZS5jYWxsKGFyZ3VtZW50cykpfSk7d3JhcHBlclByb3RvdHlwZVtcIl9fY29uc3RydWN0XCJdPWZ1bmN0aW9uIF9fY29uc3RydWN0KCl7aWYodGhpcz09PXdyYXBwZXJQcm90b3R5cGUpe3Rocm93QmluZGluZ0Vycm9yKFwiUGFzcyBjb3JyZWN0ICd0aGlzJyB0byBfX2NvbnN0cnVjdFwiKX12YXIgaW5uZXI9YmFzZUNvbnN0cnVjdG9yW1wiaW1wbGVtZW50XCJdLmFwcGx5KHVuZGVmaW5lZCxbdGhpc10uY29uY2F0KGFycmF5U2xpY2UuY2FsbChhcmd1bWVudHMpKSk7ZGV0YWNoRmluYWxpemVyKGlubmVyKTt2YXIgJCQ9aW5uZXIuJCQ7aW5uZXJbXCJub3RpZnlPbkRlc3RydWN0aW9uXCJdKCk7JCQucHJlc2VydmVQb2ludGVyT25EZWxldGU9dHJ1ZTtPYmplY3QuZGVmaW5lUHJvcGVydGllcyh0aGlzLHskJDp7dmFsdWU6JCR9fSk7YXR0YWNoRmluYWxpemVyKHRoaXMpO3JlZ2lzdGVySW5oZXJpdGVkSW5zdGFuY2UocmVnaXN0ZXJlZENsYXNzLCQkLnB0cix0aGlzKX07d3JhcHBlclByb3RvdHlwZVtcIl9fZGVzdHJ1Y3RcIl09ZnVuY3Rpb24gX19kZXN0cnVjdCgpe2lmKHRoaXM9PT13cmFwcGVyUHJvdG90eXBlKXt0aHJvd0JpbmRpbmdFcnJvcihcIlBhc3MgY29ycmVjdCAndGhpcycgdG8gX19kZXN0cnVjdFwiKX1kZXRhY2hGaW5hbGl6ZXIodGhpcyk7dW5yZWdpc3RlckluaGVyaXRlZEluc3RhbmNlKHJlZ2lzdGVyZWRDbGFzcyx0aGlzLiQkLnB0cil9O2N0b3IucHJvdG90eXBlPU9iamVjdC5jcmVhdGUod3JhcHBlclByb3RvdHlwZSk7Zm9yKHZhciBwIGluIHByb3BlcnRpZXMpe2N0b3IucHJvdG90eXBlW3BdPXByb3BlcnRpZXNbcF19cmV0dXJuIEVtdmFsLnRvSGFuZGxlKGN0b3IpfWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX2JpZ2ludChwcmltaXRpdmVUeXBlLG5hbWUsc2l6ZSxtaW5SYW5nZSxtYXhSYW5nZSl7fWZ1bmN0aW9uIGdldFNoaWZ0RnJvbVNpemUoc2l6ZSl7c3dpdGNoKHNpemUpe2Nhc2UgMTpyZXR1cm4gMDtjYXNlIDI6cmV0dXJuIDE7Y2FzZSA0OnJldHVybiAyO2Nhc2UgODpyZXR1cm4gMztkZWZhdWx0OnRocm93IG5ldyBUeXBlRXJyb3IoYFVua25vd24gdHlwZSBzaXplOiAke3NpemV9YCl9fXZhciBhd2FpdGluZ0RlcGVuZGVuY2llcz17fTt2YXIgdHlwZURlcGVuZGVuY2llcz17fTtmdW5jdGlvbiB3aGVuRGVwZW5kZW50VHlwZXNBcmVSZXNvbHZlZChteVR5cGVzLGRlcGVuZGVudFR5cGVzLGdldFR5cGVDb252ZXJ0ZXJzKXtteVR5cGVzLmZvckVhY2goZnVuY3Rpb24odHlwZSl7dHlwZURlcGVuZGVuY2llc1t0eXBlXT1kZXBlbmRlbnRUeXBlc30pO2Z1bmN0aW9uIG9uQ29tcGxldGUodHlwZUNvbnZlcnRlcnMpe3ZhciBteVR5cGVDb252ZXJ0ZXJzPWdldFR5cGVDb252ZXJ0ZXJzKHR5cGVDb252ZXJ0ZXJzKTtpZihteVR5cGVDb252ZXJ0ZXJzLmxlbmd0aCE9PW15VHlwZXMubGVuZ3RoKXt0aHJvd0ludGVybmFsRXJyb3IoXCJNaXNtYXRjaGVkIHR5cGUgY29udmVydGVyIGNvdW50XCIpfWZvcih2YXIgaT0wO2k8bXlUeXBlcy5sZW5ndGg7KytpKXtyZWdpc3RlclR5cGUobXlUeXBlc1tpXSxteVR5cGVDb252ZXJ0ZXJzW2ldKX19dmFyIHR5cGVDb252ZXJ0ZXJzPW5ldyBBcnJheShkZXBlbmRlbnRUeXBlcy5sZW5ndGgpO3ZhciB1bnJlZ2lzdGVyZWRUeXBlcz1bXTt2YXIgcmVnaXN0ZXJlZD0wO2RlcGVuZGVudFR5cGVzLmZvckVhY2goKGR0LGkpPT57aWYocmVnaXN0ZXJlZFR5cGVzLmhhc093blByb3BlcnR5KGR0KSl7dHlwZUNvbnZlcnRlcnNbaV09cmVnaXN0ZXJlZFR5cGVzW2R0XX1lbHNle3VucmVnaXN0ZXJlZFR5cGVzLnB1c2goZHQpO2lmKCFhd2FpdGluZ0RlcGVuZGVuY2llcy5oYXNPd25Qcm9wZXJ0eShkdCkpe2F3YWl0aW5nRGVwZW5kZW5jaWVzW2R0XT1bXX1hd2FpdGluZ0RlcGVuZGVuY2llc1tkdF0ucHVzaCgoKT0+e3R5cGVDb252ZXJ0ZXJzW2ldPXJlZ2lzdGVyZWRUeXBlc1tkdF07KytyZWdpc3RlcmVkO2lmKHJlZ2lzdGVyZWQ9PT11bnJlZ2lzdGVyZWRUeXBlcy5sZW5ndGgpe29uQ29tcGxldGUodHlwZUNvbnZlcnRlcnMpfX0pfX0pO2lmKDA9PT11bnJlZ2lzdGVyZWRUeXBlcy5sZW5ndGgpe29uQ29tcGxldGUodHlwZUNvbnZlcnRlcnMpfX1mdW5jdGlvbiByZWdpc3RlclR5cGUocmF3VHlwZSxyZWdpc3RlcmVkSW5zdGFuY2Usb3B0aW9ucz17fSl7aWYoIShcImFyZ1BhY2tBZHZhbmNlXCJpbiByZWdpc3RlcmVkSW5zdGFuY2UpKXt0aHJvdyBuZXcgVHlwZUVycm9yKFwicmVnaXN0ZXJUeXBlIHJlZ2lzdGVyZWRJbnN0YW5jZSByZXF1aXJlcyBhcmdQYWNrQWR2YW5jZVwiKX12YXIgbmFtZT1yZWdpc3RlcmVkSW5zdGFuY2UubmFtZTtpZighcmF3VHlwZSl7dGhyb3dCaW5kaW5nRXJyb3IoYHR5cGUgXCIke25hbWV9XCIgbXVzdCBoYXZlIGEgcG9zaXRpdmUgaW50ZWdlciB0eXBlaWQgcG9pbnRlcmApfWlmKHJlZ2lzdGVyZWRUeXBlcy5oYXNPd25Qcm9wZXJ0eShyYXdUeXBlKSl7aWYob3B0aW9ucy5pZ25vcmVEdXBsaWNhdGVSZWdpc3RyYXRpb25zKXtyZXR1cm59ZWxzZXt0aHJvd0JpbmRpbmdFcnJvcihgQ2Fubm90IHJlZ2lzdGVyIHR5cGUgJyR7bmFtZX0nIHR3aWNlYCl9fXJlZ2lzdGVyZWRUeXBlc1tyYXdUeXBlXT1yZWdpc3RlcmVkSW5zdGFuY2U7ZGVsZXRlIHR5cGVEZXBlbmRlbmNpZXNbcmF3VHlwZV07aWYoYXdhaXRpbmdEZXBlbmRlbmNpZXMuaGFzT3duUHJvcGVydHkocmF3VHlwZSkpe3ZhciBjYWxsYmFja3M9YXdhaXRpbmdEZXBlbmRlbmNpZXNbcmF3VHlwZV07ZGVsZXRlIGF3YWl0aW5nRGVwZW5kZW5jaWVzW3Jhd1R5cGVdO2NhbGxiYWNrcy5mb3JFYWNoKGNiPT5jYigpKX19ZnVuY3Rpb24gX19lbWJpbmRfcmVnaXN0ZXJfYm9vbChyYXdUeXBlLG5hbWUsc2l6ZSx0cnVlVmFsdWUsZmFsc2VWYWx1ZSl7dmFyIHNoaWZ0PWdldFNoaWZ0RnJvbVNpemUoc2l6ZSk7bmFtZT1yZWFkTGF0aW4xU3RyaW5nKG5hbWUpO3JlZ2lzdGVyVHlwZShyYXdUeXBlLHtuYW1lOm5hbWUsXCJmcm9tV2lyZVR5cGVcIjpmdW5jdGlvbih3dCl7cmV0dXJuISF3dH0sXCJ0b1dpcmVUeXBlXCI6ZnVuY3Rpb24oZGVzdHJ1Y3RvcnMsbyl7cmV0dXJuIG8/dHJ1ZVZhbHVlOmZhbHNlVmFsdWV9LFwiYXJnUGFja0FkdmFuY2VcIjo4LFwicmVhZFZhbHVlRnJvbVBvaW50ZXJcIjpmdW5jdGlvbihwb2ludGVyKXt2YXIgaGVhcDtpZihzaXplPT09MSl7aGVhcD1IRUFQOH1lbHNlIGlmKHNpemU9PT0yKXtoZWFwPUhFQVAxNn1lbHNlIGlmKHNpemU9PT00KXtoZWFwPUhFQVAzMn1lbHNle3Rocm93IG5ldyBUeXBlRXJyb3IoXCJVbmtub3duIGJvb2xlYW4gdHlwZSBzaXplOiBcIituYW1lKX1yZXR1cm4gdGhpc1tcImZyb21XaXJlVHlwZVwiXShoZWFwW3BvaW50ZXI+PnNoaWZ0XSl9LGRlc3RydWN0b3JGdW5jdGlvbjpudWxsfSl9ZnVuY3Rpb24gQ2xhc3NIYW5kbGVfaXNBbGlhc09mKG90aGVyKXtpZighKHRoaXMgaW5zdGFuY2VvZiBDbGFzc0hhbmRsZSkpe3JldHVybiBmYWxzZX1pZighKG90aGVyIGluc3RhbmNlb2YgQ2xhc3NIYW5kbGUpKXtyZXR1cm4gZmFsc2V9dmFyIGxlZnRDbGFzcz10aGlzLiQkLnB0clR5cGUucmVnaXN0ZXJlZENsYXNzO3ZhciBsZWZ0PXRoaXMuJCQucHRyO3ZhciByaWdodENsYXNzPW90aGVyLiQkLnB0clR5cGUucmVnaXN0ZXJlZENsYXNzO3ZhciByaWdodD1vdGhlci4kJC5wdHI7d2hpbGUobGVmdENsYXNzLmJhc2VDbGFzcyl7bGVmdD1sZWZ0Q2xhc3MudXBjYXN0KGxlZnQpO2xlZnRDbGFzcz1sZWZ0Q2xhc3MuYmFzZUNsYXNzfXdoaWxlKHJpZ2h0Q2xhc3MuYmFzZUNsYXNzKXtyaWdodD1yaWdodENsYXNzLnVwY2FzdChyaWdodCk7cmlnaHRDbGFzcz1yaWdodENsYXNzLmJhc2VDbGFzc31yZXR1cm4gbGVmdENsYXNzPT09cmlnaHRDbGFzcyYmbGVmdD09PXJpZ2h0fWZ1bmN0aW9uIHNoYWxsb3dDb3B5SW50ZXJuYWxQb2ludGVyKG8pe3JldHVybntjb3VudDpvLmNvdW50LGRlbGV0ZVNjaGVkdWxlZDpvLmRlbGV0ZVNjaGVkdWxlZCxwcmVzZXJ2ZVBvaW50ZXJPbkRlbGV0ZTpvLnByZXNlcnZlUG9pbnRlck9uRGVsZXRlLHB0cjpvLnB0cixwdHJUeXBlOm8ucHRyVHlwZSxzbWFydFB0cjpvLnNtYXJ0UHRyLHNtYXJ0UHRyVHlwZTpvLnNtYXJ0UHRyVHlwZX19ZnVuY3Rpb24gdGhyb3dJbnN0YW5jZUFscmVhZHlEZWxldGVkKG9iail7ZnVuY3Rpb24gZ2V0SW5zdGFuY2VUeXBlTmFtZShoYW5kbGUpe3JldHVybiBoYW5kbGUuJCQucHRyVHlwZS5yZWdpc3RlcmVkQ2xhc3MubmFtZX10aHJvd0JpbmRpbmdFcnJvcihnZXRJbnN0YW5jZVR5cGVOYW1lKG9iaikrXCIgaW5zdGFuY2UgYWxyZWFkeSBkZWxldGVkXCIpfWZ1bmN0aW9uIENsYXNzSGFuZGxlX2Nsb25lKCl7aWYoIXRoaXMuJCQucHRyKXt0aHJvd0luc3RhbmNlQWxyZWFkeURlbGV0ZWQodGhpcyl9aWYodGhpcy4kJC5wcmVzZXJ2ZVBvaW50ZXJPbkRlbGV0ZSl7dGhpcy4kJC5jb3VudC52YWx1ZSs9MTtyZXR1cm4gdGhpc31lbHNle3ZhciBjbG9uZT1hdHRhY2hGaW5hbGl6ZXIoT2JqZWN0LmNyZWF0ZShPYmplY3QuZ2V0UHJvdG90eXBlT2YodGhpcykseyQkOnt2YWx1ZTpzaGFsbG93Q29weUludGVybmFsUG9pbnRlcih0aGlzLiQkKX19KSk7Y2xvbmUuJCQuY291bnQudmFsdWUrPTE7Y2xvbmUuJCQuZGVsZXRlU2NoZWR1bGVkPWZhbHNlO3JldHVybiBjbG9uZX19ZnVuY3Rpb24gQ2xhc3NIYW5kbGVfZGVsZXRlKCl7aWYoIXRoaXMuJCQucHRyKXt0aHJvd0luc3RhbmNlQWxyZWFkeURlbGV0ZWQodGhpcyl9aWYodGhpcy4kJC5kZWxldGVTY2hlZHVsZWQmJiF0aGlzLiQkLnByZXNlcnZlUG9pbnRlck9uRGVsZXRlKXt0aHJvd0JpbmRpbmdFcnJvcihcIk9iamVjdCBhbHJlYWR5IHNjaGVkdWxlZCBmb3IgZGVsZXRpb25cIil9ZGV0YWNoRmluYWxpemVyKHRoaXMpO3JlbGVhc2VDbGFzc0hhbmRsZSh0aGlzLiQkKTtpZighdGhpcy4kJC5wcmVzZXJ2ZVBvaW50ZXJPbkRlbGV0ZSl7dGhpcy4kJC5zbWFydFB0cj11bmRlZmluZWQ7dGhpcy4kJC5wdHI9dW5kZWZpbmVkfX1mdW5jdGlvbiBDbGFzc0hhbmRsZV9pc0RlbGV0ZWQoKXtyZXR1cm4hdGhpcy4kJC5wdHJ9ZnVuY3Rpb24gQ2xhc3NIYW5kbGVfZGVsZXRlTGF0ZXIoKXtpZighdGhpcy4kJC5wdHIpe3Rocm93SW5zdGFuY2VBbHJlYWR5RGVsZXRlZCh0aGlzKX1pZih0aGlzLiQkLmRlbGV0ZVNjaGVkdWxlZCYmIXRoaXMuJCQucHJlc2VydmVQb2ludGVyT25EZWxldGUpe3Rocm93QmluZGluZ0Vycm9yKFwiT2JqZWN0IGFscmVhZHkgc2NoZWR1bGVkIGZvciBkZWxldGlvblwiKX1kZWxldGlvblF1ZXVlLnB1c2godGhpcyk7aWYoZGVsZXRpb25RdWV1ZS5sZW5ndGg9PT0xJiZkZWxheUZ1bmN0aW9uKXtkZWxheUZ1bmN0aW9uKGZsdXNoUGVuZGluZ0RlbGV0ZXMpfXRoaXMuJCQuZGVsZXRlU2NoZWR1bGVkPXRydWU7cmV0dXJuIHRoaXN9ZnVuY3Rpb24gaW5pdF9DbGFzc0hhbmRsZSgpe0NsYXNzSGFuZGxlLnByb3RvdHlwZVtcImlzQWxpYXNPZlwiXT1DbGFzc0hhbmRsZV9pc0FsaWFzT2Y7Q2xhc3NIYW5kbGUucHJvdG90eXBlW1wiY2xvbmVcIl09Q2xhc3NIYW5kbGVfY2xvbmU7Q2xhc3NIYW5kbGUucHJvdG90eXBlW1wiZGVsZXRlXCJdPUNsYXNzSGFuZGxlX2RlbGV0ZTtDbGFzc0hhbmRsZS5wcm90b3R5cGVbXCJpc0RlbGV0ZWRcIl09Q2xhc3NIYW5kbGVfaXNEZWxldGVkO0NsYXNzSGFuZGxlLnByb3RvdHlwZVtcImRlbGV0ZUxhdGVyXCJdPUNsYXNzSGFuZGxlX2RlbGV0ZUxhdGVyfWZ1bmN0aW9uIENsYXNzSGFuZGxlKCl7fWZ1bmN0aW9uIGVuc3VyZU92ZXJsb2FkVGFibGUocHJvdG8sbWV0aG9kTmFtZSxodW1hbk5hbWUpe2lmKHVuZGVmaW5lZD09PXByb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGUpe3ZhciBwcmV2RnVuYz1wcm90b1ttZXRob2ROYW1lXTtwcm90b1ttZXRob2ROYW1lXT1mdW5jdGlvbigpe2lmKCFwcm90b1ttZXRob2ROYW1lXS5vdmVybG9hZFRhYmxlLmhhc093blByb3BlcnR5KGFyZ3VtZW50cy5sZW5ndGgpKXt0aHJvd0JpbmRpbmdFcnJvcihgRnVuY3Rpb24gJyR7aHVtYW5OYW1lfScgY2FsbGVkIHdpdGggYW4gaW52YWxpZCBudW1iZXIgb2YgYXJndW1lbnRzICgke2FyZ3VtZW50cy5sZW5ndGh9KSAtIGV4cGVjdHMgb25lIG9mICgke3Byb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGV9KSFgKX1yZXR1cm4gcHJvdG9bbWV0aG9kTmFtZV0ub3ZlcmxvYWRUYWJsZVthcmd1bWVudHMubGVuZ3RoXS5hcHBseSh0aGlzLGFyZ3VtZW50cyl9O3Byb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGU9W107cHJvdG9bbWV0aG9kTmFtZV0ub3ZlcmxvYWRUYWJsZVtwcmV2RnVuYy5hcmdDb3VudF09cHJldkZ1bmN9fWZ1bmN0aW9uIGV4cG9zZVB1YmxpY1N5bWJvbChuYW1lLHZhbHVlLG51bUFyZ3VtZW50cyl7aWYoTW9kdWxlLmhhc093blByb3BlcnR5KG5hbWUpKXtpZih1bmRlZmluZWQ9PT1udW1Bcmd1bWVudHN8fHVuZGVmaW5lZCE9PU1vZHVsZVtuYW1lXS5vdmVybG9hZFRhYmxlJiZ1bmRlZmluZWQhPT1Nb2R1bGVbbmFtZV0ub3ZlcmxvYWRUYWJsZVtudW1Bcmd1bWVudHNdKXt0aHJvd0JpbmRpbmdFcnJvcihgQ2Fubm90IHJlZ2lzdGVyIHB1YmxpYyBuYW1lICcke25hbWV9JyB0d2ljZWApfWVuc3VyZU92ZXJsb2FkVGFibGUoTW9kdWxlLG5hbWUsbmFtZSk7aWYoTW9kdWxlLmhhc093blByb3BlcnR5KG51bUFyZ3VtZW50cykpe3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgcmVnaXN0ZXIgbXVsdGlwbGUgb3ZlcmxvYWRzIG9mIGEgZnVuY3Rpb24gd2l0aCB0aGUgc2FtZSBudW1iZXIgb2YgYXJndW1lbnRzICgke251bUFyZ3VtZW50c30pIWApfU1vZHVsZVtuYW1lXS5vdmVybG9hZFRhYmxlW251bUFyZ3VtZW50c109dmFsdWV9ZWxzZXtNb2R1bGVbbmFtZV09dmFsdWU7aWYodW5kZWZpbmVkIT09bnVtQXJndW1lbnRzKXtNb2R1bGVbbmFtZV0ubnVtQXJndW1lbnRzPW51bUFyZ3VtZW50c319fWZ1bmN0aW9uIFJlZ2lzdGVyZWRDbGFzcyhuYW1lLGNvbnN0cnVjdG9yLGluc3RhbmNlUHJvdG90eXBlLHJhd0Rlc3RydWN0b3IsYmFzZUNsYXNzLGdldEFjdHVhbFR5cGUsdXBjYXN0LGRvd25jYXN0KXt0aGlzLm5hbWU9bmFtZTt0aGlzLmNvbnN0cnVjdG9yPWNvbnN0cnVjdG9yO3RoaXMuaW5zdGFuY2VQcm90b3R5cGU9aW5zdGFuY2VQcm90b3R5cGU7dGhpcy5yYXdEZXN0cnVjdG9yPXJhd0Rlc3RydWN0b3I7dGhpcy5iYXNlQ2xhc3M9YmFzZUNsYXNzO3RoaXMuZ2V0QWN0dWFsVHlwZT1nZXRBY3R1YWxUeXBlO3RoaXMudXBjYXN0PXVwY2FzdDt0aGlzLmRvd25jYXN0PWRvd25jYXN0O3RoaXMucHVyZVZpcnR1YWxGdW5jdGlvbnM9W119ZnVuY3Rpb24gdXBjYXN0UG9pbnRlcihwdHIscHRyQ2xhc3MsZGVzaXJlZENsYXNzKXt3aGlsZShwdHJDbGFzcyE9PWRlc2lyZWRDbGFzcyl7aWYoIXB0ckNsYXNzLnVwY2FzdCl7dGhyb3dCaW5kaW5nRXJyb3IoYEV4cGVjdGVkIG51bGwgb3IgaW5zdGFuY2Ugb2YgJHtkZXNpcmVkQ2xhc3MubmFtZX0sIGdvdCBhbiBpbnN0YW5jZSBvZiAke3B0ckNsYXNzLm5hbWV9YCl9cHRyPXB0ckNsYXNzLnVwY2FzdChwdHIpO3B0ckNsYXNzPXB0ckNsYXNzLmJhc2VDbGFzc31yZXR1cm4gcHRyfWZ1bmN0aW9uIGNvbnN0Tm9TbWFydFB0clJhd1BvaW50ZXJUb1dpcmVUeXBlKGRlc3RydWN0b3JzLGhhbmRsZSl7aWYoaGFuZGxlPT09bnVsbCl7aWYodGhpcy5pc1JlZmVyZW5jZSl7dGhyb3dCaW5kaW5nRXJyb3IoYG51bGwgaXMgbm90IGEgdmFsaWQgJHt0aGlzLm5hbWV9YCl9cmV0dXJuIDB9aWYoIWhhbmRsZS4kJCl7dGhyb3dCaW5kaW5nRXJyb3IoYENhbm5vdCBwYXNzIFwiJHtlbWJpbmRSZXByKGhhbmRsZSl9XCIgYXMgYSAke3RoaXMubmFtZX1gKX1pZighaGFuZGxlLiQkLnB0cil7dGhyb3dCaW5kaW5nRXJyb3IoYENhbm5vdCBwYXNzIGRlbGV0ZWQgb2JqZWN0IGFzIGEgcG9pbnRlciBvZiB0eXBlICR7dGhpcy5uYW1lfWApfXZhciBoYW5kbGVDbGFzcz1oYW5kbGUuJCQucHRyVHlwZS5yZWdpc3RlcmVkQ2xhc3M7dmFyIHB0cj11cGNhc3RQb2ludGVyKGhhbmRsZS4kJC5wdHIsaGFuZGxlQ2xhc3MsdGhpcy5yZWdpc3RlcmVkQ2xhc3MpO3JldHVybiBwdHJ9ZnVuY3Rpb24gZ2VuZXJpY1BvaW50ZXJUb1dpcmVUeXBlKGRlc3RydWN0b3JzLGhhbmRsZSl7dmFyIHB0cjtpZihoYW5kbGU9PT1udWxsKXtpZih0aGlzLmlzUmVmZXJlbmNlKXt0aHJvd0JpbmRpbmdFcnJvcihgbnVsbCBpcyBub3QgYSB2YWxpZCAke3RoaXMubmFtZX1gKX1pZih0aGlzLmlzU21hcnRQb2ludGVyKXtwdHI9dGhpcy5yYXdDb25zdHJ1Y3RvcigpO2lmKGRlc3RydWN0b3JzIT09bnVsbCl7ZGVzdHJ1Y3RvcnMucHVzaCh0aGlzLnJhd0Rlc3RydWN0b3IscHRyKX1yZXR1cm4gcHRyfWVsc2V7cmV0dXJuIDB9fWlmKCFoYW5kbGUuJCQpe3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgcGFzcyBcIiR7ZW1iaW5kUmVwcihoYW5kbGUpfVwiIGFzIGEgJHt0aGlzLm5hbWV9YCl9aWYoIWhhbmRsZS4kJC5wdHIpe3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgcGFzcyBkZWxldGVkIG9iamVjdCBhcyBhIHBvaW50ZXIgb2YgdHlwZSAke3RoaXMubmFtZX1gKX1pZighdGhpcy5pc0NvbnN0JiZoYW5kbGUuJCQucHRyVHlwZS5pc0NvbnN0KXt0aHJvd0JpbmRpbmdFcnJvcihgQ2Fubm90IGNvbnZlcnQgYXJndW1lbnQgb2YgdHlwZSAke2hhbmRsZS4kJC5zbWFydFB0clR5cGU/aGFuZGxlLiQkLnNtYXJ0UHRyVHlwZS5uYW1lOmhhbmRsZS4kJC5wdHJUeXBlLm5hbWV9IHRvIHBhcmFtZXRlciB0eXBlICR7dGhpcy5uYW1lfWApfXZhciBoYW5kbGVDbGFzcz1oYW5kbGUuJCQucHRyVHlwZS5yZWdpc3RlcmVkQ2xhc3M7cHRyPXVwY2FzdFBvaW50ZXIoaGFuZGxlLiQkLnB0cixoYW5kbGVDbGFzcyx0aGlzLnJlZ2lzdGVyZWRDbGFzcyk7aWYodGhpcy5pc1NtYXJ0UG9pbnRlcil7aWYodW5kZWZpbmVkPT09aGFuZGxlLiQkLnNtYXJ0UHRyKXt0aHJvd0JpbmRpbmdFcnJvcihcIlBhc3NpbmcgcmF3IHBvaW50ZXIgdG8gc21hcnQgcG9pbnRlciBpcyBpbGxlZ2FsXCIpfXN3aXRjaCh0aGlzLnNoYXJpbmdQb2xpY3kpe2Nhc2UgMDppZihoYW5kbGUuJCQuc21hcnRQdHJUeXBlPT09dGhpcyl7cHRyPWhhbmRsZS4kJC5zbWFydFB0cn1lbHNle3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgY29udmVydCBhcmd1bWVudCBvZiB0eXBlICR7aGFuZGxlLiQkLnNtYXJ0UHRyVHlwZT9oYW5kbGUuJCQuc21hcnRQdHJUeXBlLm5hbWU6aGFuZGxlLiQkLnB0clR5cGUubmFtZX0gdG8gcGFyYW1ldGVyIHR5cGUgJHt0aGlzLm5hbWV9YCl9YnJlYWs7Y2FzZSAxOnB0cj1oYW5kbGUuJCQuc21hcnRQdHI7YnJlYWs7Y2FzZSAyOmlmKGhhbmRsZS4kJC5zbWFydFB0clR5cGU9PT10aGlzKXtwdHI9aGFuZGxlLiQkLnNtYXJ0UHRyfWVsc2V7dmFyIGNsb25lZEhhbmRsZT1oYW5kbGVbXCJjbG9uZVwiXSgpO3B0cj10aGlzLnJhd1NoYXJlKHB0cixFbXZhbC50b0hhbmRsZShmdW5jdGlvbigpe2Nsb25lZEhhbmRsZVtcImRlbGV0ZVwiXSgpfSkpO2lmKGRlc3RydWN0b3JzIT09bnVsbCl7ZGVzdHJ1Y3RvcnMucHVzaCh0aGlzLnJhd0Rlc3RydWN0b3IscHRyKX19YnJlYWs7ZGVmYXVsdDp0aHJvd0JpbmRpbmdFcnJvcihcIlVuc3VwcG9ydGluZyBzaGFyaW5nIHBvbGljeVwiKX19cmV0dXJuIHB0cn1mdW5jdGlvbiBub25Db25zdE5vU21hcnRQdHJSYXdQb2ludGVyVG9XaXJlVHlwZShkZXN0cnVjdG9ycyxoYW5kbGUpe2lmKGhhbmRsZT09PW51bGwpe2lmKHRoaXMuaXNSZWZlcmVuY2Upe3Rocm93QmluZGluZ0Vycm9yKGBudWxsIGlzIG5vdCBhIHZhbGlkICR7dGhpcy5uYW1lfWApfXJldHVybiAwfWlmKCFoYW5kbGUuJCQpe3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgcGFzcyBcIiR7ZW1iaW5kUmVwcihoYW5kbGUpfVwiIGFzIGEgJHt0aGlzLm5hbWV9YCl9aWYoIWhhbmRsZS4kJC5wdHIpe3Rocm93QmluZGluZ0Vycm9yKGBDYW5ub3QgcGFzcyBkZWxldGVkIG9iamVjdCBhcyBhIHBvaW50ZXIgb2YgdHlwZSAke3RoaXMubmFtZX1gKX1pZihoYW5kbGUuJCQucHRyVHlwZS5pc0NvbnN0KXt0aHJvd0JpbmRpbmdFcnJvcihgQ2Fubm90IGNvbnZlcnQgYXJndW1lbnQgb2YgdHlwZSAke2hhbmRsZS4kJC5wdHJUeXBlLm5hbWV9IHRvIHBhcmFtZXRlciB0eXBlICR7dGhpcy5uYW1lfWApfXZhciBoYW5kbGVDbGFzcz1oYW5kbGUuJCQucHRyVHlwZS5yZWdpc3RlcmVkQ2xhc3M7dmFyIHB0cj11cGNhc3RQb2ludGVyKGhhbmRsZS4kJC5wdHIsaGFuZGxlQ2xhc3MsdGhpcy5yZWdpc3RlcmVkQ2xhc3MpO3JldHVybiBwdHJ9ZnVuY3Rpb24gc2ltcGxlUmVhZFZhbHVlRnJvbVBvaW50ZXIocG9pbnRlcil7cmV0dXJuIHRoaXNbXCJmcm9tV2lyZVR5cGVcIl0oSEVBUDMyW3BvaW50ZXI+PjJdKX1mdW5jdGlvbiBSZWdpc3RlcmVkUG9pbnRlcl9nZXRQb2ludGVlKHB0cil7aWYodGhpcy5yYXdHZXRQb2ludGVlKXtwdHI9dGhpcy5yYXdHZXRQb2ludGVlKHB0cil9cmV0dXJuIHB0cn1mdW5jdGlvbiBSZWdpc3RlcmVkUG9pbnRlcl9kZXN0cnVjdG9yKHB0cil7aWYodGhpcy5yYXdEZXN0cnVjdG9yKXt0aGlzLnJhd0Rlc3RydWN0b3IocHRyKX19ZnVuY3Rpb24gUmVnaXN0ZXJlZFBvaW50ZXJfZGVsZXRlT2JqZWN0KGhhbmRsZSl7aWYoaGFuZGxlIT09bnVsbCl7aGFuZGxlW1wiZGVsZXRlXCJdKCl9fWZ1bmN0aW9uIGluaXRfUmVnaXN0ZXJlZFBvaW50ZXIoKXtSZWdpc3RlcmVkUG9pbnRlci5wcm90b3R5cGUuZ2V0UG9pbnRlZT1SZWdpc3RlcmVkUG9pbnRlcl9nZXRQb2ludGVlO1JlZ2lzdGVyZWRQb2ludGVyLnByb3RvdHlwZS5kZXN0cnVjdG9yPVJlZ2lzdGVyZWRQb2ludGVyX2Rlc3RydWN0b3I7UmVnaXN0ZXJlZFBvaW50ZXIucHJvdG90eXBlW1wiYXJnUGFja0FkdmFuY2VcIl09ODtSZWdpc3RlcmVkUG9pbnRlci5wcm90b3R5cGVbXCJyZWFkVmFsdWVGcm9tUG9pbnRlclwiXT1zaW1wbGVSZWFkVmFsdWVGcm9tUG9pbnRlcjtSZWdpc3RlcmVkUG9pbnRlci5wcm90b3R5cGVbXCJkZWxldGVPYmplY3RcIl09UmVnaXN0ZXJlZFBvaW50ZXJfZGVsZXRlT2JqZWN0O1JlZ2lzdGVyZWRQb2ludGVyLnByb3RvdHlwZVtcImZyb21XaXJlVHlwZVwiXT1SZWdpc3RlcmVkUG9pbnRlcl9mcm9tV2lyZVR5cGV9ZnVuY3Rpb24gUmVnaXN0ZXJlZFBvaW50ZXIobmFtZSxyZWdpc3RlcmVkQ2xhc3MsaXNSZWZlcmVuY2UsaXNDb25zdCxpc1NtYXJ0UG9pbnRlcixwb2ludGVlVHlwZSxzaGFyaW5nUG9saWN5LHJhd0dldFBvaW50ZWUscmF3Q29uc3RydWN0b3IscmF3U2hhcmUscmF3RGVzdHJ1Y3Rvcil7dGhpcy5uYW1lPW5hbWU7dGhpcy5yZWdpc3RlcmVkQ2xhc3M9cmVnaXN0ZXJlZENsYXNzO3RoaXMuaXNSZWZlcmVuY2U9aXNSZWZlcmVuY2U7dGhpcy5pc0NvbnN0PWlzQ29uc3Q7dGhpcy5pc1NtYXJ0UG9pbnRlcj1pc1NtYXJ0UG9pbnRlcjt0aGlzLnBvaW50ZWVUeXBlPXBvaW50ZWVUeXBlO3RoaXMuc2hhcmluZ1BvbGljeT1zaGFyaW5nUG9saWN5O3RoaXMucmF3R2V0UG9pbnRlZT1yYXdHZXRQb2ludGVlO3RoaXMucmF3Q29uc3RydWN0b3I9cmF3Q29uc3RydWN0b3I7dGhpcy5yYXdTaGFyZT1yYXdTaGFyZTt0aGlzLnJhd0Rlc3RydWN0b3I9cmF3RGVzdHJ1Y3RvcjtpZighaXNTbWFydFBvaW50ZXImJnJlZ2lzdGVyZWRDbGFzcy5iYXNlQ2xhc3M9PT11bmRlZmluZWQpe2lmKGlzQ29uc3Qpe3RoaXNbXCJ0b1dpcmVUeXBlXCJdPWNvbnN0Tm9TbWFydFB0clJhd1BvaW50ZXJUb1dpcmVUeXBlO3RoaXMuZGVzdHJ1Y3RvckZ1bmN0aW9uPW51bGx9ZWxzZXt0aGlzW1widG9XaXJlVHlwZVwiXT1ub25Db25zdE5vU21hcnRQdHJSYXdQb2ludGVyVG9XaXJlVHlwZTt0aGlzLmRlc3RydWN0b3JGdW5jdGlvbj1udWxsfX1lbHNle3RoaXNbXCJ0b1dpcmVUeXBlXCJdPWdlbmVyaWNQb2ludGVyVG9XaXJlVHlwZX19ZnVuY3Rpb24gcmVwbGFjZVB1YmxpY1N5bWJvbChuYW1lLHZhbHVlLG51bUFyZ3VtZW50cyl7aWYoIU1vZHVsZS5oYXNPd25Qcm9wZXJ0eShuYW1lKSl7dGhyb3dJbnRlcm5hbEVycm9yKFwiUmVwbGFjaW5nIG5vbmV4aXN0YW50IHB1YmxpYyBzeW1ib2xcIil9aWYodW5kZWZpbmVkIT09TW9kdWxlW25hbWVdLm92ZXJsb2FkVGFibGUmJnVuZGVmaW5lZCE9PW51bUFyZ3VtZW50cyl7TW9kdWxlW25hbWVdLm92ZXJsb2FkVGFibGVbbnVtQXJndW1lbnRzXT12YWx1ZX1lbHNle01vZHVsZVtuYW1lXT12YWx1ZTtNb2R1bGVbbmFtZV0uYXJnQ291bnQ9bnVtQXJndW1lbnRzfX1mdW5jdGlvbiBkeW5DYWxsTGVnYWN5KHNpZyxwdHIsYXJncyl7dmFyIGY9TW9kdWxlW1wiZHluQ2FsbF9cIitzaWddO3JldHVybiBhcmdzJiZhcmdzLmxlbmd0aD9mLmFwcGx5KG51bGwsW3B0cl0uY29uY2F0KGFyZ3MpKTpmLmNhbGwobnVsbCxwdHIpfXZhciB3YXNtVGFibGVNaXJyb3I9W107ZnVuY3Rpb24gZ2V0V2FzbVRhYmxlRW50cnkoZnVuY1B0cil7dmFyIGZ1bmM9d2FzbVRhYmxlTWlycm9yW2Z1bmNQdHJdO2lmKCFmdW5jKXtpZihmdW5jUHRyPj13YXNtVGFibGVNaXJyb3IubGVuZ3RoKXdhc21UYWJsZU1pcnJvci5sZW5ndGg9ZnVuY1B0cisxO3dhc21UYWJsZU1pcnJvcltmdW5jUHRyXT1mdW5jPXdhc21UYWJsZS5nZXQoZnVuY1B0cil9cmV0dXJuIGZ1bmN9ZnVuY3Rpb24gZHluQ2FsbChzaWcscHRyLGFyZ3Mpe2lmKHNpZy5pbmNsdWRlcyhcImpcIikpe3JldHVybiBkeW5DYWxsTGVnYWN5KHNpZyxwdHIsYXJncyl9dmFyIHJ0bj1nZXRXYXNtVGFibGVFbnRyeShwdHIpLmFwcGx5KG51bGwsYXJncyk7cmV0dXJuIHJ0bn1mdW5jdGlvbiBnZXREeW5DYWxsZXIoc2lnLHB0cil7dmFyIGFyZ0NhY2hlPVtdO3JldHVybiBmdW5jdGlvbigpe2FyZ0NhY2hlLmxlbmd0aD0wO09iamVjdC5hc3NpZ24oYXJnQ2FjaGUsYXJndW1lbnRzKTtyZXR1cm4gZHluQ2FsbChzaWcscHRyLGFyZ0NhY2hlKX19ZnVuY3Rpb24gZW1iaW5kX19yZXF1aXJlRnVuY3Rpb24oc2lnbmF0dXJlLHJhd0Z1bmN0aW9uKXtzaWduYXR1cmU9cmVhZExhdGluMVN0cmluZyhzaWduYXR1cmUpO2Z1bmN0aW9uIG1ha2VEeW5DYWxsZXIoKXtpZihzaWduYXR1cmUuaW5jbHVkZXMoXCJqXCIpKXtyZXR1cm4gZ2V0RHluQ2FsbGVyKHNpZ25hdHVyZSxyYXdGdW5jdGlvbil9cmV0dXJuIGdldFdhc21UYWJsZUVudHJ5KHJhd0Z1bmN0aW9uKX12YXIgZnA9bWFrZUR5bkNhbGxlcigpO2lmKHR5cGVvZiBmcCE9XCJmdW5jdGlvblwiKXt0aHJvd0JpbmRpbmdFcnJvcihgdW5rbm93biBmdW5jdGlvbiBwb2ludGVyIHdpdGggc2lnbmF0dXJlICR7c2lnbmF0dXJlfTogJHtyYXdGdW5jdGlvbn1gKX1yZXR1cm4gZnB9dmFyIFVuYm91bmRUeXBlRXJyb3I9dW5kZWZpbmVkO2Z1bmN0aW9uIHRocm93VW5ib3VuZFR5cGVFcnJvcihtZXNzYWdlLHR5cGVzKXt2YXIgdW5ib3VuZFR5cGVzPVtdO3ZhciBzZWVuPXt9O2Z1bmN0aW9uIHZpc2l0KHR5cGUpe2lmKHNlZW5bdHlwZV0pe3JldHVybn1pZihyZWdpc3RlcmVkVHlwZXNbdHlwZV0pe3JldHVybn1pZih0eXBlRGVwZW5kZW5jaWVzW3R5cGVdKXt0eXBlRGVwZW5kZW5jaWVzW3R5cGVdLmZvckVhY2godmlzaXQpO3JldHVybn11bmJvdW5kVHlwZXMucHVzaCh0eXBlKTtzZWVuW3R5cGVdPXRydWV9dHlwZXMuZm9yRWFjaCh2aXNpdCk7dGhyb3cgbmV3IFVuYm91bmRUeXBlRXJyb3IoYCR7bWVzc2FnZX06IGArdW5ib3VuZFR5cGVzLm1hcChnZXRUeXBlTmFtZSkuam9pbihbXCIsIFwiXSkpfWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX2NsYXNzKHJhd1R5cGUscmF3UG9pbnRlclR5cGUscmF3Q29uc3RQb2ludGVyVHlwZSxiYXNlQ2xhc3NSYXdUeXBlLGdldEFjdHVhbFR5cGVTaWduYXR1cmUsZ2V0QWN0dWFsVHlwZSx1cGNhc3RTaWduYXR1cmUsdXBjYXN0LGRvd25jYXN0U2lnbmF0dXJlLGRvd25jYXN0LG5hbWUsZGVzdHJ1Y3RvclNpZ25hdHVyZSxyYXdEZXN0cnVjdG9yKXtuYW1lPXJlYWRMYXRpbjFTdHJpbmcobmFtZSk7Z2V0QWN0dWFsVHlwZT1lbWJpbmRfX3JlcXVpcmVGdW5jdGlvbihnZXRBY3R1YWxUeXBlU2lnbmF0dXJlLGdldEFjdHVhbFR5cGUpO2lmKHVwY2FzdCl7dXBjYXN0PWVtYmluZF9fcmVxdWlyZUZ1bmN0aW9uKHVwY2FzdFNpZ25hdHVyZSx1cGNhc3QpfWlmKGRvd25jYXN0KXtkb3duY2FzdD1lbWJpbmRfX3JlcXVpcmVGdW5jdGlvbihkb3duY2FzdFNpZ25hdHVyZSxkb3duY2FzdCl9cmF3RGVzdHJ1Y3Rvcj1lbWJpbmRfX3JlcXVpcmVGdW5jdGlvbihkZXN0cnVjdG9yU2lnbmF0dXJlLHJhd0Rlc3RydWN0b3IpO3ZhciBsZWdhbEZ1bmN0aW9uTmFtZT1tYWtlTGVnYWxGdW5jdGlvbk5hbWUobmFtZSk7ZXhwb3NlUHVibGljU3ltYm9sKGxlZ2FsRnVuY3Rpb25OYW1lLGZ1bmN0aW9uKCl7dGhyb3dVbmJvdW5kVHlwZUVycm9yKGBDYW5ub3QgY29uc3RydWN0ICR7bmFtZX0gZHVlIHRvIHVuYm91bmQgdHlwZXNgLFtiYXNlQ2xhc3NSYXdUeXBlXSl9KTt3aGVuRGVwZW5kZW50VHlwZXNBcmVSZXNvbHZlZChbcmF3VHlwZSxyYXdQb2ludGVyVHlwZSxyYXdDb25zdFBvaW50ZXJUeXBlXSxiYXNlQ2xhc3NSYXdUeXBlP1tiYXNlQ2xhc3NSYXdUeXBlXTpbXSxmdW5jdGlvbihiYXNlKXtiYXNlPWJhc2VbMF07dmFyIGJhc2VDbGFzczt2YXIgYmFzZVByb3RvdHlwZTtpZihiYXNlQ2xhc3NSYXdUeXBlKXtiYXNlQ2xhc3M9YmFzZS5yZWdpc3RlcmVkQ2xhc3M7YmFzZVByb3RvdHlwZT1iYXNlQ2xhc3MuaW5zdGFuY2VQcm90b3R5cGV9ZWxzZXtiYXNlUHJvdG90eXBlPUNsYXNzSGFuZGxlLnByb3RvdHlwZX12YXIgY29uc3RydWN0b3I9Y3JlYXRlTmFtZWRGdW5jdGlvbihsZWdhbEZ1bmN0aW9uTmFtZSxmdW5jdGlvbigpe2lmKE9iamVjdC5nZXRQcm90b3R5cGVPZih0aGlzKSE9PWluc3RhbmNlUHJvdG90eXBlKXt0aHJvdyBuZXcgQmluZGluZ0Vycm9yKFwiVXNlICduZXcnIHRvIGNvbnN0cnVjdCBcIituYW1lKX1pZih1bmRlZmluZWQ9PT1yZWdpc3RlcmVkQ2xhc3MuY29uc3RydWN0b3JfYm9keSl7dGhyb3cgbmV3IEJpbmRpbmdFcnJvcihuYW1lK1wiIGhhcyBubyBhY2Nlc3NpYmxlIGNvbnN0cnVjdG9yXCIpfXZhciBib2R5PXJlZ2lzdGVyZWRDbGFzcy5jb25zdHJ1Y3Rvcl9ib2R5W2FyZ3VtZW50cy5sZW5ndGhdO2lmKHVuZGVmaW5lZD09PWJvZHkpe3Rocm93IG5ldyBCaW5kaW5nRXJyb3IoYFRyaWVkIHRvIGludm9rZSBjdG9yIG9mICR7bmFtZX0gd2l0aCBpbnZhbGlkIG51bWJlciBvZiBwYXJhbWV0ZXJzICgke2FyZ3VtZW50cy5sZW5ndGh9KSAtIGV4cGVjdGVkICgke09iamVjdC5rZXlzKHJlZ2lzdGVyZWRDbGFzcy5jb25zdHJ1Y3Rvcl9ib2R5KS50b1N0cmluZygpfSkgcGFyYW1ldGVycyBpbnN0ZWFkIWApfXJldHVybiBib2R5LmFwcGx5KHRoaXMsYXJndW1lbnRzKX0pO3ZhciBpbnN0YW5jZVByb3RvdHlwZT1PYmplY3QuY3JlYXRlKGJhc2VQcm90b3R5cGUse2NvbnN0cnVjdG9yOnt2YWx1ZTpjb25zdHJ1Y3Rvcn19KTtjb25zdHJ1Y3Rvci5wcm90b3R5cGU9aW5zdGFuY2VQcm90b3R5cGU7dmFyIHJlZ2lzdGVyZWRDbGFzcz1uZXcgUmVnaXN0ZXJlZENsYXNzKG5hbWUsY29uc3RydWN0b3IsaW5zdGFuY2VQcm90b3R5cGUscmF3RGVzdHJ1Y3RvcixiYXNlQ2xhc3MsZ2V0QWN0dWFsVHlwZSx1cGNhc3QsZG93bmNhc3QpO2lmKHJlZ2lzdGVyZWRDbGFzcy5iYXNlQ2xhc3Mpe2lmKHJlZ2lzdGVyZWRDbGFzcy5iYXNlQ2xhc3MuX19kZXJpdmVkQ2xhc3Nlcz09PXVuZGVmaW5lZCl7cmVnaXN0ZXJlZENsYXNzLmJhc2VDbGFzcy5fX2Rlcml2ZWRDbGFzc2VzPVtdfXJlZ2lzdGVyZWRDbGFzcy5iYXNlQ2xhc3MuX19kZXJpdmVkQ2xhc3Nlcy5wdXNoKHJlZ2lzdGVyZWRDbGFzcyl9dmFyIHJlZmVyZW5jZUNvbnZlcnRlcj1uZXcgUmVnaXN0ZXJlZFBvaW50ZXIobmFtZSxyZWdpc3RlcmVkQ2xhc3MsdHJ1ZSxmYWxzZSxmYWxzZSk7dmFyIHBvaW50ZXJDb252ZXJ0ZXI9bmV3IFJlZ2lzdGVyZWRQb2ludGVyKG5hbWUrXCIqXCIscmVnaXN0ZXJlZENsYXNzLGZhbHNlLGZhbHNlLGZhbHNlKTt2YXIgY29uc3RQb2ludGVyQ29udmVydGVyPW5ldyBSZWdpc3RlcmVkUG9pbnRlcihuYW1lK1wiIGNvbnN0KlwiLHJlZ2lzdGVyZWRDbGFzcyxmYWxzZSx0cnVlLGZhbHNlKTtyZWdpc3RlcmVkUG9pbnRlcnNbcmF3VHlwZV09e3BvaW50ZXJUeXBlOnBvaW50ZXJDb252ZXJ0ZXIsY29uc3RQb2ludGVyVHlwZTpjb25zdFBvaW50ZXJDb252ZXJ0ZXJ9O3JlcGxhY2VQdWJsaWNTeW1ib2wobGVnYWxGdW5jdGlvbk5hbWUsY29uc3RydWN0b3IpO3JldHVybltyZWZlcmVuY2VDb252ZXJ0ZXIscG9pbnRlckNvbnZlcnRlcixjb25zdFBvaW50ZXJDb252ZXJ0ZXJdfSl9ZnVuY3Rpb24gcnVuRGVzdHJ1Y3RvcnMoZGVzdHJ1Y3RvcnMpe3doaWxlKGRlc3RydWN0b3JzLmxlbmd0aCl7dmFyIHB0cj1kZXN0cnVjdG9ycy5wb3AoKTt2YXIgZGVsPWRlc3RydWN0b3JzLnBvcCgpO2RlbChwdHIpfX1mdW5jdGlvbiBjcmFmdEludm9rZXJGdW5jdGlvbihodW1hbk5hbWUsYXJnVHlwZXMsY2xhc3NUeXBlLGNwcEludm9rZXJGdW5jLGNwcFRhcmdldEZ1bmMsaXNBc3luYyl7dmFyIGFyZ0NvdW50PWFyZ1R5cGVzLmxlbmd0aDtpZihhcmdDb3VudDwyKXt0aHJvd0JpbmRpbmdFcnJvcihcImFyZ1R5cGVzIGFycmF5IHNpemUgbWlzbWF0Y2ghIE11c3QgYXQgbGVhc3QgZ2V0IHJldHVybiB2YWx1ZSBhbmQgJ3RoaXMnIHR5cGVzIVwiKX12YXIgaXNDbGFzc01ldGhvZEZ1bmM9YXJnVHlwZXNbMV0hPT1udWxsJiZjbGFzc1R5cGUhPT1udWxsO3ZhciBuZWVkc0Rlc3RydWN0b3JTdGFjaz1mYWxzZTtmb3IodmFyIGk9MTtpPGFyZ1R5cGVzLmxlbmd0aDsrK2kpe2lmKGFyZ1R5cGVzW2ldIT09bnVsbCYmYXJnVHlwZXNbaV0uZGVzdHJ1Y3RvckZ1bmN0aW9uPT09dW5kZWZpbmVkKXtuZWVkc0Rlc3RydWN0b3JTdGFjaz10cnVlO2JyZWFrfX12YXIgcmV0dXJucz1hcmdUeXBlc1swXS5uYW1lIT09XCJ2b2lkXCI7dmFyIGV4cGVjdGVkQXJnQ291bnQ9YXJnQ291bnQtMjt2YXIgYXJnc1dpcmVkPW5ldyBBcnJheShleHBlY3RlZEFyZ0NvdW50KTt2YXIgaW52b2tlckZ1bmNBcmdzPVtdO3ZhciBkZXN0cnVjdG9ycz1bXTtyZXR1cm4gZnVuY3Rpb24oKXtpZihhcmd1bWVudHMubGVuZ3RoIT09ZXhwZWN0ZWRBcmdDb3VudCl7dGhyb3dCaW5kaW5nRXJyb3IoYGZ1bmN0aW9uICR7aHVtYW5OYW1lfSBjYWxsZWQgd2l0aCAke2FyZ3VtZW50cy5sZW5ndGh9IGFyZ3VtZW50cywgZXhwZWN0ZWQgJHtleHBlY3RlZEFyZ0NvdW50fSBhcmdzIWApfWRlc3RydWN0b3JzLmxlbmd0aD0wO3ZhciB0aGlzV2lyZWQ7aW52b2tlckZ1bmNBcmdzLmxlbmd0aD1pc0NsYXNzTWV0aG9kRnVuYz8yOjE7aW52b2tlckZ1bmNBcmdzWzBdPWNwcFRhcmdldEZ1bmM7aWYoaXNDbGFzc01ldGhvZEZ1bmMpe3RoaXNXaXJlZD1hcmdUeXBlc1sxXVtcInRvV2lyZVR5cGVcIl0oZGVzdHJ1Y3RvcnMsdGhpcyk7aW52b2tlckZ1bmNBcmdzWzFdPXRoaXNXaXJlZH1mb3IodmFyIGk9MDtpPGV4cGVjdGVkQXJnQ291bnQ7KytpKXthcmdzV2lyZWRbaV09YXJnVHlwZXNbaSsyXVtcInRvV2lyZVR5cGVcIl0oZGVzdHJ1Y3RvcnMsYXJndW1lbnRzW2ldKTtpbnZva2VyRnVuY0FyZ3MucHVzaChhcmdzV2lyZWRbaV0pfXZhciBydj1jcHBJbnZva2VyRnVuYy5hcHBseShudWxsLGludm9rZXJGdW5jQXJncyk7ZnVuY3Rpb24gb25Eb25lKHJ2KXtpZihuZWVkc0Rlc3RydWN0b3JTdGFjayl7cnVuRGVzdHJ1Y3RvcnMoZGVzdHJ1Y3RvcnMpfWVsc2V7Zm9yKHZhciBpPWlzQ2xhc3NNZXRob2RGdW5jPzE6MjtpPGFyZ1R5cGVzLmxlbmd0aDtpKyspe3ZhciBwYXJhbT1pPT09MT90aGlzV2lyZWQ6YXJnc1dpcmVkW2ktMl07aWYoYXJnVHlwZXNbaV0uZGVzdHJ1Y3RvckZ1bmN0aW9uIT09bnVsbCl7YXJnVHlwZXNbaV0uZGVzdHJ1Y3RvckZ1bmN0aW9uKHBhcmFtKX19fWlmKHJldHVybnMpe3JldHVybiBhcmdUeXBlc1swXVtcImZyb21XaXJlVHlwZVwiXShydil9fXJldHVybiBvbkRvbmUocnYpfX1mdW5jdGlvbiBoZWFwMzJWZWN0b3JUb0FycmF5KGNvdW50LGZpcnN0RWxlbWVudCl7dmFyIGFycmF5PVtdO2Zvcih2YXIgaT0wO2k8Y291bnQ7aSsrKXthcnJheS5wdXNoKEhFQVBVMzJbZmlyc3RFbGVtZW50K2kqND4+Ml0pfXJldHVybiBhcnJheX1mdW5jdGlvbiBfX2VtYmluZF9yZWdpc3Rlcl9jbGFzc19jbGFzc19mdW5jdGlvbihyYXdDbGFzc1R5cGUsbWV0aG9kTmFtZSxhcmdDb3VudCxyYXdBcmdUeXBlc0FkZHIsaW52b2tlclNpZ25hdHVyZSxyYXdJbnZva2VyLGZuLGlzQXN5bmMpe3ZhciByYXdBcmdUeXBlcz1oZWFwMzJWZWN0b3JUb0FycmF5KGFyZ0NvdW50LHJhd0FyZ1R5cGVzQWRkcik7bWV0aG9kTmFtZT1yZWFkTGF0aW4xU3RyaW5nKG1ldGhvZE5hbWUpO3Jhd0ludm9rZXI9ZW1iaW5kX19yZXF1aXJlRnVuY3Rpb24oaW52b2tlclNpZ25hdHVyZSxyYXdJbnZva2VyKTt3aGVuRGVwZW5kZW50VHlwZXNBcmVSZXNvbHZlZChbXSxbcmF3Q2xhc3NUeXBlXSxmdW5jdGlvbihjbGFzc1R5cGUpe2NsYXNzVHlwZT1jbGFzc1R5cGVbMF07dmFyIGh1bWFuTmFtZT1gJHtjbGFzc1R5cGUubmFtZX0uJHttZXRob2ROYW1lfWA7ZnVuY3Rpb24gdW5ib3VuZFR5cGVzSGFuZGxlcigpe3Rocm93VW5ib3VuZFR5cGVFcnJvcihgQ2Fubm90IGNhbGwgJHtodW1hbk5hbWV9IGR1ZSB0byB1bmJvdW5kIHR5cGVzYCxyYXdBcmdUeXBlcyl9aWYobWV0aG9kTmFtZS5zdGFydHNXaXRoKFwiQEBcIikpe21ldGhvZE5hbWU9U3ltYm9sW21ldGhvZE5hbWUuc3Vic3RyaW5nKDIpXX12YXIgcHJvdG89Y2xhc3NUeXBlLnJlZ2lzdGVyZWRDbGFzcy5jb25zdHJ1Y3RvcjtpZih1bmRlZmluZWQ9PT1wcm90b1ttZXRob2ROYW1lXSl7dW5ib3VuZFR5cGVzSGFuZGxlci5hcmdDb3VudD1hcmdDb3VudC0xO3Byb3RvW21ldGhvZE5hbWVdPXVuYm91bmRUeXBlc0hhbmRsZXJ9ZWxzZXtlbnN1cmVPdmVybG9hZFRhYmxlKHByb3RvLG1ldGhvZE5hbWUsaHVtYW5OYW1lKTtwcm90b1ttZXRob2ROYW1lXS5vdmVybG9hZFRhYmxlW2FyZ0NvdW50LTFdPXVuYm91bmRUeXBlc0hhbmRsZXJ9d2hlbkRlcGVuZGVudFR5cGVzQXJlUmVzb2x2ZWQoW10scmF3QXJnVHlwZXMsZnVuY3Rpb24oYXJnVHlwZXMpe3ZhciBpbnZva2VyQXJnc0FycmF5PVthcmdUeXBlc1swXSxudWxsXS5jb25jYXQoYXJnVHlwZXMuc2xpY2UoMSkpO3ZhciBmdW5jPWNyYWZ0SW52b2tlckZ1bmN0aW9uKGh1bWFuTmFtZSxpbnZva2VyQXJnc0FycmF5LG51bGwscmF3SW52b2tlcixmbixpc0FzeW5jKTtpZih1bmRlZmluZWQ9PT1wcm90b1ttZXRob2ROYW1lXS5vdmVybG9hZFRhYmxlKXtmdW5jLmFyZ0NvdW50PWFyZ0NvdW50LTE7cHJvdG9bbWV0aG9kTmFtZV09ZnVuY31lbHNle3Byb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGVbYXJnQ291bnQtMV09ZnVuY31pZihjbGFzc1R5cGUucmVnaXN0ZXJlZENsYXNzLl9fZGVyaXZlZENsYXNzZXMpe2Zvcihjb25zdCBkZXJpdmVkQ2xhc3Mgb2YgY2xhc3NUeXBlLnJlZ2lzdGVyZWRDbGFzcy5fX2Rlcml2ZWRDbGFzc2VzKXtpZighZGVyaXZlZENsYXNzLmNvbnN0cnVjdG9yLmhhc093blByb3BlcnR5KG1ldGhvZE5hbWUpKXtkZXJpdmVkQ2xhc3MuY29uc3RydWN0b3JbbWV0aG9kTmFtZV09ZnVuY319fXJldHVybltdfSk7cmV0dXJuW119KX1mdW5jdGlvbiBfX2VtYmluZF9yZWdpc3Rlcl9jbGFzc19mdW5jdGlvbihyYXdDbGFzc1R5cGUsbWV0aG9kTmFtZSxhcmdDb3VudCxyYXdBcmdUeXBlc0FkZHIsaW52b2tlclNpZ25hdHVyZSxyYXdJbnZva2VyLGNvbnRleHQsaXNQdXJlVmlydHVhbCxpc0FzeW5jKXt2YXIgcmF3QXJnVHlwZXM9aGVhcDMyVmVjdG9yVG9BcnJheShhcmdDb3VudCxyYXdBcmdUeXBlc0FkZHIpO21ldGhvZE5hbWU9cmVhZExhdGluMVN0cmluZyhtZXRob2ROYW1lKTtyYXdJbnZva2VyPWVtYmluZF9fcmVxdWlyZUZ1bmN0aW9uKGludm9rZXJTaWduYXR1cmUscmF3SW52b2tlcik7d2hlbkRlcGVuZGVudFR5cGVzQXJlUmVzb2x2ZWQoW10sW3Jhd0NsYXNzVHlwZV0sZnVuY3Rpb24oY2xhc3NUeXBlKXtjbGFzc1R5cGU9Y2xhc3NUeXBlWzBdO3ZhciBodW1hbk5hbWU9YCR7Y2xhc3NUeXBlLm5hbWV9LiR7bWV0aG9kTmFtZX1gO2lmKG1ldGhvZE5hbWUuc3RhcnRzV2l0aChcIkBAXCIpKXttZXRob2ROYW1lPVN5bWJvbFttZXRob2ROYW1lLnN1YnN0cmluZygyKV19aWYoaXNQdXJlVmlydHVhbCl7Y2xhc3NUeXBlLnJlZ2lzdGVyZWRDbGFzcy5wdXJlVmlydHVhbEZ1bmN0aW9ucy5wdXNoKG1ldGhvZE5hbWUpfWZ1bmN0aW9uIHVuYm91bmRUeXBlc0hhbmRsZXIoKXt0aHJvd1VuYm91bmRUeXBlRXJyb3IoYENhbm5vdCBjYWxsICR7aHVtYW5OYW1lfSBkdWUgdG8gdW5ib3VuZCB0eXBlc2AscmF3QXJnVHlwZXMpfXZhciBwcm90bz1jbGFzc1R5cGUucmVnaXN0ZXJlZENsYXNzLmluc3RhbmNlUHJvdG90eXBlO3ZhciBtZXRob2Q9cHJvdG9bbWV0aG9kTmFtZV07aWYodW5kZWZpbmVkPT09bWV0aG9kfHx1bmRlZmluZWQ9PT1tZXRob2Qub3ZlcmxvYWRUYWJsZSYmbWV0aG9kLmNsYXNzTmFtZSE9PWNsYXNzVHlwZS5uYW1lJiZtZXRob2QuYXJnQ291bnQ9PT1hcmdDb3VudC0yKXt1bmJvdW5kVHlwZXNIYW5kbGVyLmFyZ0NvdW50PWFyZ0NvdW50LTI7dW5ib3VuZFR5cGVzSGFuZGxlci5jbGFzc05hbWU9Y2xhc3NUeXBlLm5hbWU7cHJvdG9bbWV0aG9kTmFtZV09dW5ib3VuZFR5cGVzSGFuZGxlcn1lbHNle2Vuc3VyZU92ZXJsb2FkVGFibGUocHJvdG8sbWV0aG9kTmFtZSxodW1hbk5hbWUpO3Byb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGVbYXJnQ291bnQtMl09dW5ib3VuZFR5cGVzSGFuZGxlcn13aGVuRGVwZW5kZW50VHlwZXNBcmVSZXNvbHZlZChbXSxyYXdBcmdUeXBlcyxmdW5jdGlvbihhcmdUeXBlcyl7dmFyIG1lbWJlckZ1bmN0aW9uPWNyYWZ0SW52b2tlckZ1bmN0aW9uKGh1bWFuTmFtZSxhcmdUeXBlcyxjbGFzc1R5cGUscmF3SW52b2tlcixjb250ZXh0LGlzQXN5bmMpO2lmKHVuZGVmaW5lZD09PXByb3RvW21ldGhvZE5hbWVdLm92ZXJsb2FkVGFibGUpe21lbWJlckZ1bmN0aW9uLmFyZ0NvdW50PWFyZ0NvdW50LTI7cHJvdG9bbWV0aG9kTmFtZV09bWVtYmVyRnVuY3Rpb259ZWxzZXtwcm90b1ttZXRob2ROYW1lXS5vdmVybG9hZFRhYmxlW2FyZ0NvdW50LTJdPW1lbWJlckZ1bmN0aW9ufXJldHVybltdfSk7cmV0dXJuW119KX1mdW5jdGlvbiBfX2VtdmFsX2RlY3JlZihoYW5kbGUpe2lmKGhhbmRsZT49ZW12YWxfaGFuZGxlcy5yZXNlcnZlZCYmMD09PS0tZW12YWxfaGFuZGxlcy5nZXQoaGFuZGxlKS5yZWZjb3VudCl7ZW12YWxfaGFuZGxlcy5mcmVlKGhhbmRsZSl9fWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX2VtdmFsKHJhd1R5cGUsbmFtZSl7bmFtZT1yZWFkTGF0aW4xU3RyaW5nKG5hbWUpO3JlZ2lzdGVyVHlwZShyYXdUeXBlLHtuYW1lOm5hbWUsXCJmcm9tV2lyZVR5cGVcIjpmdW5jdGlvbihoYW5kbGUpe3ZhciBydj1FbXZhbC50b1ZhbHVlKGhhbmRsZSk7X19lbXZhbF9kZWNyZWYoaGFuZGxlKTtyZXR1cm4gcnZ9LFwidG9XaXJlVHlwZVwiOmZ1bmN0aW9uKGRlc3RydWN0b3JzLHZhbHVlKXtyZXR1cm4gRW12YWwudG9IYW5kbGUodmFsdWUpfSxcImFyZ1BhY2tBZHZhbmNlXCI6OCxcInJlYWRWYWx1ZUZyb21Qb2ludGVyXCI6c2ltcGxlUmVhZFZhbHVlRnJvbVBvaW50ZXIsZGVzdHJ1Y3RvckZ1bmN0aW9uOm51bGx9KX1mdW5jdGlvbiBlbWJpbmRSZXByKHYpe2lmKHY9PT1udWxsKXtyZXR1cm5cIm51bGxcIn12YXIgdD10eXBlb2YgdjtpZih0PT09XCJvYmplY3RcInx8dD09PVwiYXJyYXlcInx8dD09PVwiZnVuY3Rpb25cIil7cmV0dXJuIHYudG9TdHJpbmcoKX1lbHNle3JldHVyblwiXCIrdn19ZnVuY3Rpb24gZmxvYXRSZWFkVmFsdWVGcm9tUG9pbnRlcihuYW1lLHNoaWZ0KXtzd2l0Y2goc2hpZnQpe2Nhc2UgMjpyZXR1cm4gZnVuY3Rpb24ocG9pbnRlcil7cmV0dXJuIHRoaXNbXCJmcm9tV2lyZVR5cGVcIl0oSEVBUEYzMltwb2ludGVyPj4yXSl9O2Nhc2UgMzpyZXR1cm4gZnVuY3Rpb24ocG9pbnRlcil7cmV0dXJuIHRoaXNbXCJmcm9tV2lyZVR5cGVcIl0oSEVBUEY2NFtwb2ludGVyPj4zXSl9O2RlZmF1bHQ6dGhyb3cgbmV3IFR5cGVFcnJvcihcIlVua25vd24gZmxvYXQgdHlwZTogXCIrbmFtZSl9fWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX2Zsb2F0KHJhd1R5cGUsbmFtZSxzaXplKXt2YXIgc2hpZnQ9Z2V0U2hpZnRGcm9tU2l6ZShzaXplKTtuYW1lPXJlYWRMYXRpbjFTdHJpbmcobmFtZSk7cmVnaXN0ZXJUeXBlKHJhd1R5cGUse25hbWU6bmFtZSxcImZyb21XaXJlVHlwZVwiOmZ1bmN0aW9uKHZhbHVlKXtyZXR1cm4gdmFsdWV9LFwidG9XaXJlVHlwZVwiOmZ1bmN0aW9uKGRlc3RydWN0b3JzLHZhbHVlKXtyZXR1cm4gdmFsdWV9LFwiYXJnUGFja0FkdmFuY2VcIjo4LFwicmVhZFZhbHVlRnJvbVBvaW50ZXJcIjpmbG9hdFJlYWRWYWx1ZUZyb21Qb2ludGVyKG5hbWUsc2hpZnQpLGRlc3RydWN0b3JGdW5jdGlvbjpudWxsfSl9ZnVuY3Rpb24gX19lbWJpbmRfcmVnaXN0ZXJfZnVuY3Rpb24obmFtZSxhcmdDb3VudCxyYXdBcmdUeXBlc0FkZHIsc2lnbmF0dXJlLHJhd0ludm9rZXIsZm4saXNBc3luYyl7dmFyIGFyZ1R5cGVzPWhlYXAzMlZlY3RvclRvQXJyYXkoYXJnQ291bnQscmF3QXJnVHlwZXNBZGRyKTtuYW1lPXJlYWRMYXRpbjFTdHJpbmcobmFtZSk7cmF3SW52b2tlcj1lbWJpbmRfX3JlcXVpcmVGdW5jdGlvbihzaWduYXR1cmUscmF3SW52b2tlcik7ZXhwb3NlUHVibGljU3ltYm9sKG5hbWUsZnVuY3Rpb24oKXt0aHJvd1VuYm91bmRUeXBlRXJyb3IoYENhbm5vdCBjYWxsICR7bmFtZX0gZHVlIHRvIHVuYm91bmQgdHlwZXNgLGFyZ1R5cGVzKX0sYXJnQ291bnQtMSk7d2hlbkRlcGVuZGVudFR5cGVzQXJlUmVzb2x2ZWQoW10sYXJnVHlwZXMsZnVuY3Rpb24oYXJnVHlwZXMpe3ZhciBpbnZva2VyQXJnc0FycmF5PVthcmdUeXBlc1swXSxudWxsXS5jb25jYXQoYXJnVHlwZXMuc2xpY2UoMSkpO3JlcGxhY2VQdWJsaWNTeW1ib2wobmFtZSxjcmFmdEludm9rZXJGdW5jdGlvbihuYW1lLGludm9rZXJBcmdzQXJyYXksbnVsbCxyYXdJbnZva2VyLGZuLGlzQXN5bmMpLGFyZ0NvdW50LTEpO3JldHVybltdfSl9ZnVuY3Rpb24gaW50ZWdlclJlYWRWYWx1ZUZyb21Qb2ludGVyKG5hbWUsc2hpZnQsc2lnbmVkKXtzd2l0Y2goc2hpZnQpe2Nhc2UgMDpyZXR1cm4gc2lnbmVkP2Z1bmN0aW9uIHJlYWRTOEZyb21Qb2ludGVyKHBvaW50ZXIpe3JldHVybiBIRUFQOFtwb2ludGVyXX06ZnVuY3Rpb24gcmVhZFU4RnJvbVBvaW50ZXIocG9pbnRlcil7cmV0dXJuIEhFQVBVOFtwb2ludGVyXX07Y2FzZSAxOnJldHVybiBzaWduZWQ/ZnVuY3Rpb24gcmVhZFMxNkZyb21Qb2ludGVyKHBvaW50ZXIpe3JldHVybiBIRUFQMTZbcG9pbnRlcj4+MV19OmZ1bmN0aW9uIHJlYWRVMTZGcm9tUG9pbnRlcihwb2ludGVyKXtyZXR1cm4gSEVBUFUxNltwb2ludGVyPj4xXX07Y2FzZSAyOnJldHVybiBzaWduZWQ/ZnVuY3Rpb24gcmVhZFMzMkZyb21Qb2ludGVyKHBvaW50ZXIpe3JldHVybiBIRUFQMzJbcG9pbnRlcj4+Ml19OmZ1bmN0aW9uIHJlYWRVMzJGcm9tUG9pbnRlcihwb2ludGVyKXtyZXR1cm4gSEVBUFUzMltwb2ludGVyPj4yXX07ZGVmYXVsdDp0aHJvdyBuZXcgVHlwZUVycm9yKFwiVW5rbm93biBpbnRlZ2VyIHR5cGU6IFwiK25hbWUpfX1mdW5jdGlvbiBfX2VtYmluZF9yZWdpc3Rlcl9pbnRlZ2VyKHByaW1pdGl2ZVR5cGUsbmFtZSxzaXplLG1pblJhbmdlLG1heFJhbmdlKXtuYW1lPXJlYWRMYXRpbjFTdHJpbmcobmFtZSk7aWYobWF4UmFuZ2U9PT0tMSl7bWF4UmFuZ2U9NDI5NDk2NzI5NX12YXIgc2hpZnQ9Z2V0U2hpZnRGcm9tU2l6ZShzaXplKTt2YXIgZnJvbVdpcmVUeXBlPXZhbHVlPT52YWx1ZTtpZihtaW5SYW5nZT09PTApe3ZhciBiaXRzaGlmdD0zMi04KnNpemU7ZnJvbVdpcmVUeXBlPXZhbHVlPT52YWx1ZTw8Yml0c2hpZnQ+Pj5iaXRzaGlmdH12YXIgaXNVbnNpZ25lZFR5cGU9bmFtZS5pbmNsdWRlcyhcInVuc2lnbmVkXCIpO3ZhciBjaGVja0Fzc2VydGlvbnM9KHZhbHVlLHRvVHlwZU5hbWUpPT57fTt2YXIgdG9XaXJlVHlwZTtpZihpc1Vuc2lnbmVkVHlwZSl7dG9XaXJlVHlwZT1mdW5jdGlvbihkZXN0cnVjdG9ycyx2YWx1ZSl7Y2hlY2tBc3NlcnRpb25zKHZhbHVlLHRoaXMubmFtZSk7cmV0dXJuIHZhbHVlPj4+MH19ZWxzZXt0b1dpcmVUeXBlPWZ1bmN0aW9uKGRlc3RydWN0b3JzLHZhbHVlKXtjaGVja0Fzc2VydGlvbnModmFsdWUsdGhpcy5uYW1lKTtyZXR1cm4gdmFsdWV9fXJlZ2lzdGVyVHlwZShwcmltaXRpdmVUeXBlLHtuYW1lOm5hbWUsXCJmcm9tV2lyZVR5cGVcIjpmcm9tV2lyZVR5cGUsXCJ0b1dpcmVUeXBlXCI6dG9XaXJlVHlwZSxcImFyZ1BhY2tBZHZhbmNlXCI6OCxcInJlYWRWYWx1ZUZyb21Qb2ludGVyXCI6aW50ZWdlclJlYWRWYWx1ZUZyb21Qb2ludGVyKG5hbWUsc2hpZnQsbWluUmFuZ2UhPT0wKSxkZXN0cnVjdG9yRnVuY3Rpb246bnVsbH0pfWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX21lbW9yeV92aWV3KHJhd1R5cGUsZGF0YVR5cGVJbmRleCxuYW1lKXt2YXIgdHlwZU1hcHBpbmc9W0ludDhBcnJheSxVaW50OEFycmF5LEludDE2QXJyYXksVWludDE2QXJyYXksSW50MzJBcnJheSxVaW50MzJBcnJheSxGbG9hdDMyQXJyYXksRmxvYXQ2NEFycmF5XTt2YXIgVEE9dHlwZU1hcHBpbmdbZGF0YVR5cGVJbmRleF07ZnVuY3Rpb24gZGVjb2RlTWVtb3J5VmlldyhoYW5kbGUpe2hhbmRsZT1oYW5kbGU+PjI7dmFyIGhlYXA9SEVBUFUzMjt2YXIgc2l6ZT1oZWFwW2hhbmRsZV07dmFyIGRhdGE9aGVhcFtoYW5kbGUrMV07cmV0dXJuIG5ldyBUQShoZWFwLmJ1ZmZlcixkYXRhLHNpemUpfW5hbWU9cmVhZExhdGluMVN0cmluZyhuYW1lKTtyZWdpc3RlclR5cGUocmF3VHlwZSx7bmFtZTpuYW1lLFwiZnJvbVdpcmVUeXBlXCI6ZGVjb2RlTWVtb3J5VmlldyxcImFyZ1BhY2tBZHZhbmNlXCI6OCxcInJlYWRWYWx1ZUZyb21Qb2ludGVyXCI6ZGVjb2RlTWVtb3J5Vmlld30se2lnbm9yZUR1cGxpY2F0ZVJlZ2lzdHJhdGlvbnM6dHJ1ZX0pfWZ1bmN0aW9uIHN0cmluZ1RvVVRGOEFycmF5KHN0cixoZWFwLG91dElkeCxtYXhCeXRlc1RvV3JpdGUpe2lmKCEobWF4Qnl0ZXNUb1dyaXRlPjApKXJldHVybiAwO3ZhciBzdGFydElkeD1vdXRJZHg7dmFyIGVuZElkeD1vdXRJZHgrbWF4Qnl0ZXNUb1dyaXRlLTE7Zm9yKHZhciBpPTA7aTxzdHIubGVuZ3RoOysraSl7dmFyIHU9c3RyLmNoYXJDb2RlQXQoaSk7aWYodT49NTUyOTYmJnU8PTU3MzQzKXt2YXIgdTE9c3RyLmNoYXJDb2RlQXQoKytpKTt1PTY1NTM2KygodSYxMDIzKTw8MTApfHUxJjEwMjN9aWYodTw9MTI3KXtpZihvdXRJZHg+PWVuZElkeClicmVhaztoZWFwW291dElkeCsrXT11fWVsc2UgaWYodTw9MjA0Nyl7aWYob3V0SWR4KzE+PWVuZElkeClicmVhaztoZWFwW291dElkeCsrXT0xOTJ8dT4+NjtoZWFwW291dElkeCsrXT0xMjh8dSY2M31lbHNlIGlmKHU8PTY1NTM1KXtpZihvdXRJZHgrMj49ZW5kSWR4KWJyZWFrO2hlYXBbb3V0SWR4KytdPTIyNHx1Pj4xMjtoZWFwW291dElkeCsrXT0xMjh8dT4+NiY2MztoZWFwW291dElkeCsrXT0xMjh8dSY2M31lbHNle2lmKG91dElkeCszPj1lbmRJZHgpYnJlYWs7aGVhcFtvdXRJZHgrK109MjQwfHU+PjE4O2hlYXBbb3V0SWR4KytdPTEyOHx1Pj4xMiY2MztoZWFwW291dElkeCsrXT0xMjh8dT4+NiY2MztoZWFwW291dElkeCsrXT0xMjh8dSY2M319aGVhcFtvdXRJZHhdPTA7cmV0dXJuIG91dElkeC1zdGFydElkeH1mdW5jdGlvbiBzdHJpbmdUb1VURjgoc3RyLG91dFB0cixtYXhCeXRlc1RvV3JpdGUpe3JldHVybiBzdHJpbmdUb1VURjhBcnJheShzdHIsSEVBUFU4LG91dFB0cixtYXhCeXRlc1RvV3JpdGUpfWZ1bmN0aW9uIGxlbmd0aEJ5dGVzVVRGOChzdHIpe3ZhciBsZW49MDtmb3IodmFyIGk9MDtpPHN0ci5sZW5ndGg7KytpKXt2YXIgYz1zdHIuY2hhckNvZGVBdChpKTtpZihjPD0xMjcpe2xlbisrfWVsc2UgaWYoYzw9MjA0Nyl7bGVuKz0yfWVsc2UgaWYoYz49NTUyOTYmJmM8PTU3MzQzKXtsZW4rPTQ7KytpfWVsc2V7bGVuKz0zfX1yZXR1cm4gbGVufXZhciBVVEY4RGVjb2Rlcj10eXBlb2YgVGV4dERlY29kZXIhPVwidW5kZWZpbmVkXCI/bmV3IFRleHREZWNvZGVyKFwidXRmOFwiKTp1bmRlZmluZWQ7ZnVuY3Rpb24gVVRGOEFycmF5VG9TdHJpbmcoaGVhcE9yQXJyYXksaWR4LG1heEJ5dGVzVG9SZWFkKXt2YXIgZW5kSWR4PWlkeCttYXhCeXRlc1RvUmVhZDt2YXIgZW5kUHRyPWlkeDt3aGlsZShoZWFwT3JBcnJheVtlbmRQdHJdJiYhKGVuZFB0cj49ZW5kSWR4KSkrK2VuZFB0cjtpZihlbmRQdHItaWR4PjE2JiZoZWFwT3JBcnJheS5idWZmZXImJlVURjhEZWNvZGVyKXtyZXR1cm4gVVRGOERlY29kZXIuZGVjb2RlKGhlYXBPckFycmF5LnN1YmFycmF5KGlkeCxlbmRQdHIpKX12YXIgc3RyPVwiXCI7d2hpbGUoaWR4PGVuZFB0cil7dmFyIHUwPWhlYXBPckFycmF5W2lkeCsrXTtpZighKHUwJjEyOCkpe3N0cis9U3RyaW5nLmZyb21DaGFyQ29kZSh1MCk7Y29udGludWV9dmFyIHUxPWhlYXBPckFycmF5W2lkeCsrXSY2MztpZigodTAmMjI0KT09MTkyKXtzdHIrPVN0cmluZy5mcm9tQ2hhckNvZGUoKHUwJjMxKTw8Nnx1MSk7Y29udGludWV9dmFyIHUyPWhlYXBPckFycmF5W2lkeCsrXSY2MztpZigodTAmMjQwKT09MjI0KXt1MD0odTAmMTUpPDwxMnx1MTw8Nnx1Mn1lbHNle3UwPSh1MCY3KTw8MTh8dTE8PDEyfHUyPDw2fGhlYXBPckFycmF5W2lkeCsrXSY2M31pZih1MDw2NTUzNil7c3RyKz1TdHJpbmcuZnJvbUNoYXJDb2RlKHUwKX1lbHNle3ZhciBjaD11MC02NTUzNjtzdHIrPVN0cmluZy5mcm9tQ2hhckNvZGUoNTUyOTZ8Y2g+PjEwLDU2MzIwfGNoJjEwMjMpfX1yZXR1cm4gc3RyfWZ1bmN0aW9uIFVURjhUb1N0cmluZyhwdHIsbWF4Qnl0ZXNUb1JlYWQpe3JldHVybiBwdHI/VVRGOEFycmF5VG9TdHJpbmcoSEVBUFU4LHB0cixtYXhCeXRlc1RvUmVhZCk6XCJcIn1mdW5jdGlvbiBfX2VtYmluZF9yZWdpc3Rlcl9zdGRfc3RyaW5nKHJhd1R5cGUsbmFtZSl7bmFtZT1yZWFkTGF0aW4xU3RyaW5nKG5hbWUpO3ZhciBzdGRTdHJpbmdJc1VURjg9bmFtZT09PVwic3RkOjpzdHJpbmdcIjtyZWdpc3RlclR5cGUocmF3VHlwZSx7bmFtZTpuYW1lLFwiZnJvbVdpcmVUeXBlXCI6ZnVuY3Rpb24odmFsdWUpe3ZhciBsZW5ndGg9SEVBUFUzMlt2YWx1ZT4+Ml07dmFyIHBheWxvYWQ9dmFsdWUrNDt2YXIgc3RyO2lmKHN0ZFN0cmluZ0lzVVRGOCl7dmFyIGRlY29kZVN0YXJ0UHRyPXBheWxvYWQ7Zm9yKHZhciBpPTA7aTw9bGVuZ3RoOysraSl7dmFyIGN1cnJlbnRCeXRlUHRyPXBheWxvYWQraTtpZihpPT1sZW5ndGh8fEhFQVBVOFtjdXJyZW50Qnl0ZVB0cl09PTApe3ZhciBtYXhSZWFkPWN1cnJlbnRCeXRlUHRyLWRlY29kZVN0YXJ0UHRyO3ZhciBzdHJpbmdTZWdtZW50PVVURjhUb1N0cmluZyhkZWNvZGVTdGFydFB0cixtYXhSZWFkKTtpZihzdHI9PT11bmRlZmluZWQpe3N0cj1zdHJpbmdTZWdtZW50fWVsc2V7c3RyKz1TdHJpbmcuZnJvbUNoYXJDb2RlKDApO3N0cis9c3RyaW5nU2VnbWVudH1kZWNvZGVTdGFydFB0cj1jdXJyZW50Qnl0ZVB0cisxfX19ZWxzZXt2YXIgYT1uZXcgQXJyYXkobGVuZ3RoKTtmb3IodmFyIGk9MDtpPGxlbmd0aDsrK2kpe2FbaV09U3RyaW5nLmZyb21DaGFyQ29kZShIRUFQVThbcGF5bG9hZCtpXSl9c3RyPWEuam9pbihcIlwiKX1fZnJlZSh2YWx1ZSk7cmV0dXJuIHN0cn0sXCJ0b1dpcmVUeXBlXCI6ZnVuY3Rpb24oZGVzdHJ1Y3RvcnMsdmFsdWUpe2lmKHZhbHVlIGluc3RhbmNlb2YgQXJyYXlCdWZmZXIpe3ZhbHVlPW5ldyBVaW50OEFycmF5KHZhbHVlKX12YXIgbGVuZ3RoO3ZhciB2YWx1ZUlzT2ZUeXBlU3RyaW5nPXR5cGVvZiB2YWx1ZT09XCJzdHJpbmdcIjtpZighKHZhbHVlSXNPZlR5cGVTdHJpbmd8fHZhbHVlIGluc3RhbmNlb2YgVWludDhBcnJheXx8dmFsdWUgaW5zdGFuY2VvZiBVaW50OENsYW1wZWRBcnJheXx8dmFsdWUgaW5zdGFuY2VvZiBJbnQ4QXJyYXkpKXt0aHJvd0JpbmRpbmdFcnJvcihcIkNhbm5vdCBwYXNzIG5vbi1zdHJpbmcgdG8gc3RkOjpzdHJpbmdcIil9aWYoc3RkU3RyaW5nSXNVVEY4JiZ2YWx1ZUlzT2ZUeXBlU3RyaW5nKXtsZW5ndGg9bGVuZ3RoQnl0ZXNVVEY4KHZhbHVlKX1lbHNle2xlbmd0aD12YWx1ZS5sZW5ndGh9dmFyIGJhc2U9X21hbGxvYyg0K2xlbmd0aCsxKTt2YXIgcHRyPWJhc2UrNDtIRUFQVTMyW2Jhc2U+PjJdPWxlbmd0aDtpZihzdGRTdHJpbmdJc1VURjgmJnZhbHVlSXNPZlR5cGVTdHJpbmcpe3N0cmluZ1RvVVRGOCh2YWx1ZSxwdHIsbGVuZ3RoKzEpfWVsc2V7aWYodmFsdWVJc09mVHlwZVN0cmluZyl7Zm9yKHZhciBpPTA7aTxsZW5ndGg7KytpKXt2YXIgY2hhckNvZGU9dmFsdWUuY2hhckNvZGVBdChpKTtpZihjaGFyQ29kZT4yNTUpe19mcmVlKHB0cik7dGhyb3dCaW5kaW5nRXJyb3IoXCJTdHJpbmcgaGFzIFVURi0xNiBjb2RlIHVuaXRzIHRoYXQgZG8gbm90IGZpdCBpbiA4IGJpdHNcIil9SEVBUFU4W3B0citpXT1jaGFyQ29kZX19ZWxzZXtmb3IodmFyIGk9MDtpPGxlbmd0aDsrK2kpe0hFQVBVOFtwdHIraV09dmFsdWVbaV19fX1pZihkZXN0cnVjdG9ycyE9PW51bGwpe2Rlc3RydWN0b3JzLnB1c2goX2ZyZWUsYmFzZSl9cmV0dXJuIGJhc2V9LFwiYXJnUGFja0FkdmFuY2VcIjo4LFwicmVhZFZhbHVlRnJvbVBvaW50ZXJcIjpzaW1wbGVSZWFkVmFsdWVGcm9tUG9pbnRlcixkZXN0cnVjdG9yRnVuY3Rpb246ZnVuY3Rpb24ocHRyKXtfZnJlZShwdHIpfX0pfXZhciBVVEYxNkRlY29kZXI9dHlwZW9mIFRleHREZWNvZGVyIT1cInVuZGVmaW5lZFwiP25ldyBUZXh0RGVjb2RlcihcInV0Zi0xNmxlXCIpOnVuZGVmaW5lZDtmdW5jdGlvbiBVVEYxNlRvU3RyaW5nKHB0cixtYXhCeXRlc1RvUmVhZCl7dmFyIGVuZFB0cj1wdHI7dmFyIGlkeD1lbmRQdHI+PjE7dmFyIG1heElkeD1pZHgrbWF4Qnl0ZXNUb1JlYWQvMjt3aGlsZSghKGlkeD49bWF4SWR4KSYmSEVBUFUxNltpZHhdKSsraWR4O2VuZFB0cj1pZHg8PDE7aWYoZW5kUHRyLXB0cj4zMiYmVVRGMTZEZWNvZGVyKXJldHVybiBVVEYxNkRlY29kZXIuZGVjb2RlKEhFQVBVOC5zdWJhcnJheShwdHIsZW5kUHRyKSk7dmFyIHN0cj1cIlwiO2Zvcih2YXIgaT0wOyEoaT49bWF4Qnl0ZXNUb1JlYWQvMik7KytpKXt2YXIgY29kZVVuaXQ9SEVBUDE2W3B0citpKjI+PjFdO2lmKGNvZGVVbml0PT0wKWJyZWFrO3N0cis9U3RyaW5nLmZyb21DaGFyQ29kZShjb2RlVW5pdCl9cmV0dXJuIHN0cn1mdW5jdGlvbiBzdHJpbmdUb1VURjE2KHN0cixvdXRQdHIsbWF4Qnl0ZXNUb1dyaXRlKXtpZihtYXhCeXRlc1RvV3JpdGU9PT11bmRlZmluZWQpe21heEJ5dGVzVG9Xcml0ZT0yMTQ3NDgzNjQ3fWlmKG1heEJ5dGVzVG9Xcml0ZTwyKXJldHVybiAwO21heEJ5dGVzVG9Xcml0ZS09Mjt2YXIgc3RhcnRQdHI9b3V0UHRyO3ZhciBudW1DaGFyc1RvV3JpdGU9bWF4Qnl0ZXNUb1dyaXRlPHN0ci5sZW5ndGgqMj9tYXhCeXRlc1RvV3JpdGUvMjpzdHIubGVuZ3RoO2Zvcih2YXIgaT0wO2k8bnVtQ2hhcnNUb1dyaXRlOysraSl7dmFyIGNvZGVVbml0PXN0ci5jaGFyQ29kZUF0KGkpO0hFQVAxNltvdXRQdHI+PjFdPWNvZGVVbml0O291dFB0cis9Mn1IRUFQMTZbb3V0UHRyPj4xXT0wO3JldHVybiBvdXRQdHItc3RhcnRQdHJ9ZnVuY3Rpb24gbGVuZ3RoQnl0ZXNVVEYxNihzdHIpe3JldHVybiBzdHIubGVuZ3RoKjJ9ZnVuY3Rpb24gVVRGMzJUb1N0cmluZyhwdHIsbWF4Qnl0ZXNUb1JlYWQpe3ZhciBpPTA7dmFyIHN0cj1cIlwiO3doaWxlKCEoaT49bWF4Qnl0ZXNUb1JlYWQvNCkpe3ZhciB1dGYzMj1IRUFQMzJbcHRyK2kqND4+Ml07aWYodXRmMzI9PTApYnJlYWs7KytpO2lmKHV0ZjMyPj02NTUzNil7dmFyIGNoPXV0ZjMyLTY1NTM2O3N0cis9U3RyaW5nLmZyb21DaGFyQ29kZSg1NTI5NnxjaD4+MTAsNTYzMjB8Y2gmMTAyMyl9ZWxzZXtzdHIrPVN0cmluZy5mcm9tQ2hhckNvZGUodXRmMzIpfX1yZXR1cm4gc3RyfWZ1bmN0aW9uIHN0cmluZ1RvVVRGMzIoc3RyLG91dFB0cixtYXhCeXRlc1RvV3JpdGUpe2lmKG1heEJ5dGVzVG9Xcml0ZT09PXVuZGVmaW5lZCl7bWF4Qnl0ZXNUb1dyaXRlPTIxNDc0ODM2NDd9aWYobWF4Qnl0ZXNUb1dyaXRlPDQpcmV0dXJuIDA7dmFyIHN0YXJ0UHRyPW91dFB0cjt2YXIgZW5kUHRyPXN0YXJ0UHRyK21heEJ5dGVzVG9Xcml0ZS00O2Zvcih2YXIgaT0wO2k8c3RyLmxlbmd0aDsrK2kpe3ZhciBjb2RlVW5pdD1zdHIuY2hhckNvZGVBdChpKTtpZihjb2RlVW5pdD49NTUyOTYmJmNvZGVVbml0PD01NzM0Myl7dmFyIHRyYWlsU3Vycm9nYXRlPXN0ci5jaGFyQ29kZUF0KCsraSk7Y29kZVVuaXQ9NjU1MzYrKChjb2RlVW5pdCYxMDIzKTw8MTApfHRyYWlsU3Vycm9nYXRlJjEwMjN9SEVBUDMyW291dFB0cj4+Ml09Y29kZVVuaXQ7b3V0UHRyKz00O2lmKG91dFB0cis0PmVuZFB0cilicmVha31IRUFQMzJbb3V0UHRyPj4yXT0wO3JldHVybiBvdXRQdHItc3RhcnRQdHJ9ZnVuY3Rpb24gbGVuZ3RoQnl0ZXNVVEYzMihzdHIpe3ZhciBsZW49MDtmb3IodmFyIGk9MDtpPHN0ci5sZW5ndGg7KytpKXt2YXIgY29kZVVuaXQ9c3RyLmNoYXJDb2RlQXQoaSk7aWYoY29kZVVuaXQ+PTU1Mjk2JiZjb2RlVW5pdDw9NTczNDMpKytpO2xlbis9NH1yZXR1cm4gbGVufWZ1bmN0aW9uIF9fZW1iaW5kX3JlZ2lzdGVyX3N0ZF93c3RyaW5nKHJhd1R5cGUsY2hhclNpemUsbmFtZSl7bmFtZT1yZWFkTGF0aW4xU3RyaW5nKG5hbWUpO3ZhciBkZWNvZGVTdHJpbmcsZW5jb2RlU3RyaW5nLGdldEhlYXAsbGVuZ3RoQnl0ZXNVVEYsc2hpZnQ7aWYoY2hhclNpemU9PT0yKXtkZWNvZGVTdHJpbmc9VVRGMTZUb1N0cmluZztlbmNvZGVTdHJpbmc9c3RyaW5nVG9VVEYxNjtsZW5ndGhCeXRlc1VURj1sZW5ndGhCeXRlc1VURjE2O2dldEhlYXA9KCk9PkhFQVBVMTY7c2hpZnQ9MX1lbHNlIGlmKGNoYXJTaXplPT09NCl7ZGVjb2RlU3RyaW5nPVVURjMyVG9TdHJpbmc7ZW5jb2RlU3RyaW5nPXN0cmluZ1RvVVRGMzI7bGVuZ3RoQnl0ZXNVVEY9bGVuZ3RoQnl0ZXNVVEYzMjtnZXRIZWFwPSgpPT5IRUFQVTMyO3NoaWZ0PTJ9cmVnaXN0ZXJUeXBlKHJhd1R5cGUse25hbWU6bmFtZSxcImZyb21XaXJlVHlwZVwiOmZ1bmN0aW9uKHZhbHVlKXt2YXIgbGVuZ3RoPUhFQVBVMzJbdmFsdWU+PjJdO3ZhciBIRUFQPWdldEhlYXAoKTt2YXIgc3RyO3ZhciBkZWNvZGVTdGFydFB0cj12YWx1ZSs0O2Zvcih2YXIgaT0wO2k8PWxlbmd0aDsrK2kpe3ZhciBjdXJyZW50Qnl0ZVB0cj12YWx1ZSs0K2kqY2hhclNpemU7aWYoaT09bGVuZ3RofHxIRUFQW2N1cnJlbnRCeXRlUHRyPj5zaGlmdF09PTApe3ZhciBtYXhSZWFkQnl0ZXM9Y3VycmVudEJ5dGVQdHItZGVjb2RlU3RhcnRQdHI7dmFyIHN0cmluZ1NlZ21lbnQ9ZGVjb2RlU3RyaW5nKGRlY29kZVN0YXJ0UHRyLG1heFJlYWRCeXRlcyk7aWYoc3RyPT09dW5kZWZpbmVkKXtzdHI9c3RyaW5nU2VnbWVudH1lbHNle3N0cis9U3RyaW5nLmZyb21DaGFyQ29kZSgwKTtzdHIrPXN0cmluZ1NlZ21lbnR9ZGVjb2RlU3RhcnRQdHI9Y3VycmVudEJ5dGVQdHIrY2hhclNpemV9fV9mcmVlKHZhbHVlKTtyZXR1cm4gc3RyfSxcInRvV2lyZVR5cGVcIjpmdW5jdGlvbihkZXN0cnVjdG9ycyx2YWx1ZSl7aWYoISh0eXBlb2YgdmFsdWU9PVwic3RyaW5nXCIpKXt0aHJvd0JpbmRpbmdFcnJvcihgQ2Fubm90IHBhc3Mgbm9uLXN0cmluZyB0byBDKysgc3RyaW5nIHR5cGUgJHtuYW1lfWApfXZhciBsZW5ndGg9bGVuZ3RoQnl0ZXNVVEYodmFsdWUpO3ZhciBwdHI9X21hbGxvYyg0K2xlbmd0aCtjaGFyU2l6ZSk7SEVBUFUzMltwdHI+PjJdPWxlbmd0aD4+c2hpZnQ7ZW5jb2RlU3RyaW5nKHZhbHVlLHB0cis0LGxlbmd0aCtjaGFyU2l6ZSk7aWYoZGVzdHJ1Y3RvcnMhPT1udWxsKXtkZXN0cnVjdG9ycy5wdXNoKF9mcmVlLHB0cil9cmV0dXJuIHB0cn0sXCJhcmdQYWNrQWR2YW5jZVwiOjgsXCJyZWFkVmFsdWVGcm9tUG9pbnRlclwiOnNpbXBsZVJlYWRWYWx1ZUZyb21Qb2ludGVyLGRlc3RydWN0b3JGdW5jdGlvbjpmdW5jdGlvbihwdHIpe19mcmVlKHB0cil9fSl9ZnVuY3Rpb24gX19lbWJpbmRfcmVnaXN0ZXJfdm9pZChyYXdUeXBlLG5hbWUpe25hbWU9cmVhZExhdGluMVN0cmluZyhuYW1lKTtyZWdpc3RlclR5cGUocmF3VHlwZSx7aXNWb2lkOnRydWUsbmFtZTpuYW1lLFwiYXJnUGFja0FkdmFuY2VcIjowLFwiZnJvbVdpcmVUeXBlXCI6ZnVuY3Rpb24oKXtyZXR1cm4gdW5kZWZpbmVkfSxcInRvV2lyZVR5cGVcIjpmdW5jdGlvbihkZXN0cnVjdG9ycyxvKXtyZXR1cm4gdW5kZWZpbmVkfX0pfXZhciBlbXZhbF9zeW1ib2xzPXt9O2Z1bmN0aW9uIGdldFN0cmluZ09yU3ltYm9sKGFkZHJlc3Mpe3ZhciBzeW1ib2w9ZW12YWxfc3ltYm9sc1thZGRyZXNzXTtpZihzeW1ib2w9PT11bmRlZmluZWQpe3JldHVybiByZWFkTGF0aW4xU3RyaW5nKGFkZHJlc3MpfXJldHVybiBzeW1ib2x9dmFyIGVtdmFsX21ldGhvZENhbGxlcnM9W107ZnVuY3Rpb24gX19lbXZhbF9jYWxsX3ZvaWRfbWV0aG9kKGNhbGxlcixoYW5kbGUsbWV0aG9kTmFtZSxhcmdzKXtjYWxsZXI9ZW12YWxfbWV0aG9kQ2FsbGVyc1tjYWxsZXJdO2hhbmRsZT1FbXZhbC50b1ZhbHVlKGhhbmRsZSk7bWV0aG9kTmFtZT1nZXRTdHJpbmdPclN5bWJvbChtZXRob2ROYW1lKTtjYWxsZXIoaGFuZGxlLG1ldGhvZE5hbWUsbnVsbCxhcmdzKX1mdW5jdGlvbiBlbXZhbF9hZGRNZXRob2RDYWxsZXIoY2FsbGVyKXt2YXIgaWQ9ZW12YWxfbWV0aG9kQ2FsbGVycy5sZW5ndGg7ZW12YWxfbWV0aG9kQ2FsbGVycy5wdXNoKGNhbGxlcik7cmV0dXJuIGlkfWZ1bmN0aW9uIGVtdmFsX2xvb2t1cFR5cGVzKGFyZ0NvdW50LGFyZ1R5cGVzKXt2YXIgYT1uZXcgQXJyYXkoYXJnQ291bnQpO2Zvcih2YXIgaT0wO2k8YXJnQ291bnQ7KytpKXthW2ldPXJlcXVpcmVSZWdpc3RlcmVkVHlwZShIRUFQVTMyW2FyZ1R5cGVzK2kqND4+Ml0sXCJwYXJhbWV0ZXIgXCIraSl9cmV0dXJuIGF9dmFyIGVtdmFsX3JlZ2lzdGVyZWRNZXRob2RzPVtdO2Z1bmN0aW9uIF9fZW12YWxfZ2V0X21ldGhvZF9jYWxsZXIoYXJnQ291bnQsYXJnVHlwZXMpe3ZhciB0eXBlcz1lbXZhbF9sb29rdXBUeXBlcyhhcmdDb3VudCxhcmdUeXBlcyk7dmFyIHJldFR5cGU9dHlwZXNbMF07dmFyIHNpZ25hdHVyZU5hbWU9cmV0VHlwZS5uYW1lK1wiXyRcIit0eXBlcy5zbGljZSgxKS5tYXAoZnVuY3Rpb24odCl7cmV0dXJuIHQubmFtZX0pLmpvaW4oXCJfXCIpK1wiJFwiO3ZhciByZXR1cm5JZD1lbXZhbF9yZWdpc3RlcmVkTWV0aG9kc1tzaWduYXR1cmVOYW1lXTtpZihyZXR1cm5JZCE9PXVuZGVmaW5lZCl7cmV0dXJuIHJldHVybklkfXZhciBhcmdOPW5ldyBBcnJheShhcmdDb3VudC0xKTt2YXIgaW52b2tlckZ1bmN0aW9uPShoYW5kbGUsbmFtZSxkZXN0cnVjdG9ycyxhcmdzKT0+e3ZhciBvZmZzZXQ9MDtmb3IodmFyIGk9MDtpPGFyZ0NvdW50LTE7KytpKXthcmdOW2ldPXR5cGVzW2krMV1bXCJyZWFkVmFsdWVGcm9tUG9pbnRlclwiXShhcmdzK29mZnNldCk7b2Zmc2V0Kz10eXBlc1tpKzFdW1wiYXJnUGFja0FkdmFuY2VcIl19dmFyIHJ2PWhhbmRsZVtuYW1lXS5hcHBseShoYW5kbGUsYXJnTik7Zm9yKHZhciBpPTA7aTxhcmdDb3VudC0xOysraSl7aWYodHlwZXNbaSsxXS5kZWxldGVPYmplY3Qpe3R5cGVzW2krMV0uZGVsZXRlT2JqZWN0KGFyZ05baV0pfX1pZighcmV0VHlwZS5pc1ZvaWQpe3JldHVybiByZXRUeXBlW1widG9XaXJlVHlwZVwiXShkZXN0cnVjdG9ycyxydil9fTtyZXR1cm5JZD1lbXZhbF9hZGRNZXRob2RDYWxsZXIoaW52b2tlckZ1bmN0aW9uKTtlbXZhbF9yZWdpc3RlcmVkTWV0aG9kc1tzaWduYXR1cmVOYW1lXT1yZXR1cm5JZDtyZXR1cm4gcmV0dXJuSWR9ZnVuY3Rpb24gX19lbXZhbF9pbmNyZWYoaGFuZGxlKXtpZihoYW5kbGU+NCl7ZW12YWxfaGFuZGxlcy5nZXQoaGFuZGxlKS5yZWZjb3VudCs9MX19ZnVuY3Rpb24gX2Fib3J0KCl7YWJvcnQoXCJcIil9ZnVuY3Rpb24gX2Vtc2NyaXB0ZW5fbWVtY3B5X2JpZyhkZXN0LHNyYyxudW0pe0hFQVBVOC5jb3B5V2l0aGluKGRlc3Qsc3JjLHNyYytudW0pfWZ1bmN0aW9uIGdldEhlYXBNYXgoKXtyZXR1cm4gMjE0NzQ4MzY0OH1mdW5jdGlvbiBlbXNjcmlwdGVuX3JlYWxsb2NfYnVmZmVyKHNpemUpe3ZhciBiPXdhc21NZW1vcnkuYnVmZmVyO3ZhciBwYWdlcz1zaXplLWIuYnl0ZUxlbmd0aCs2NTUzNT4+PjE2O3RyeXt3YXNtTWVtb3J5Lmdyb3cocGFnZXMpO3VwZGF0ZU1lbW9yeVZpZXdzKCk7cmV0dXJuIDF9Y2F0Y2goZSl7fX1mdW5jdGlvbiBfZW1zY3JpcHRlbl9yZXNpemVfaGVhcChyZXF1ZXN0ZWRTaXplKXt2YXIgb2xkU2l6ZT1IRUFQVTgubGVuZ3RoO3JlcXVlc3RlZFNpemU9cmVxdWVzdGVkU2l6ZT4+PjA7dmFyIG1heEhlYXBTaXplPWdldEhlYXBNYXgoKTtpZihyZXF1ZXN0ZWRTaXplPm1heEhlYXBTaXplKXtyZXR1cm4gZmFsc2V9dmFyIGFsaWduVXA9KHgsbXVsdGlwbGUpPT54KyhtdWx0aXBsZS14JW11bHRpcGxlKSVtdWx0aXBsZTtmb3IodmFyIGN1dERvd249MTtjdXREb3duPD00O2N1dERvd24qPTIpe3ZhciBvdmVyR3Jvd25IZWFwU2l6ZT1vbGRTaXplKigxKy4yL2N1dERvd24pO292ZXJHcm93bkhlYXBTaXplPU1hdGgubWluKG92ZXJHcm93bkhlYXBTaXplLHJlcXVlc3RlZFNpemUrMTAwNjYzMjk2KTt2YXIgbmV3U2l6ZT1NYXRoLm1pbihtYXhIZWFwU2l6ZSxhbGlnblVwKE1hdGgubWF4KHJlcXVlc3RlZFNpemUsb3Zlckdyb3duSGVhcFNpemUpLDY1NTM2KSk7dmFyIHJlcGxhY2VtZW50PWVtc2NyaXB0ZW5fcmVhbGxvY19idWZmZXIobmV3U2l6ZSk7aWYocmVwbGFjZW1lbnQpe3JldHVybiB0cnVlfX1yZXR1cm4gZmFsc2V9QmluZGluZ0Vycm9yPU1vZHVsZVtcIkJpbmRpbmdFcnJvclwiXT1leHRlbmRFcnJvcihFcnJvcixcIkJpbmRpbmdFcnJvclwiKTtpbml0X2VtdmFsKCk7UHVyZVZpcnR1YWxFcnJvcj1Nb2R1bGVbXCJQdXJlVmlydHVhbEVycm9yXCJdPWV4dGVuZEVycm9yKEVycm9yLFwiUHVyZVZpcnR1YWxFcnJvclwiKTtlbWJpbmRfaW5pdF9jaGFyQ29kZXMoKTtpbml0X2VtYmluZCgpO0ludGVybmFsRXJyb3I9TW9kdWxlW1wiSW50ZXJuYWxFcnJvclwiXT1leHRlbmRFcnJvcihFcnJvcixcIkludGVybmFsRXJyb3JcIik7aW5pdF9DbGFzc0hhbmRsZSgpO2luaXRfUmVnaXN0ZXJlZFBvaW50ZXIoKTtVbmJvdW5kVHlwZUVycm9yPU1vZHVsZVtcIlVuYm91bmRUeXBlRXJyb3JcIl09ZXh0ZW5kRXJyb3IoRXJyb3IsXCJVbmJvdW5kVHlwZUVycm9yXCIpO3ZhciB3YXNtSW1wb3J0cz17XCJrXCI6X19lbWJpbmRfY3JlYXRlX2luaGVyaXRpbmdfY29uc3RydWN0b3IsXCJwXCI6X19lbWJpbmRfcmVnaXN0ZXJfYmlnaW50LFwidFwiOl9fZW1iaW5kX3JlZ2lzdGVyX2Jvb2wsXCJpXCI6X19lbWJpbmRfcmVnaXN0ZXJfY2xhc3MsXCJoXCI6X19lbWJpbmRfcmVnaXN0ZXJfY2xhc3NfY2xhc3NfZnVuY3Rpb24sXCJnXCI6X19lbWJpbmRfcmVnaXN0ZXJfY2xhc3NfZnVuY3Rpb24sXCJzXCI6X19lbWJpbmRfcmVnaXN0ZXJfZW12YWwsXCJuXCI6X19lbWJpbmRfcmVnaXN0ZXJfZmxvYXQsXCJhXCI6X19lbWJpbmRfcmVnaXN0ZXJfZnVuY3Rpb24sXCJmXCI6X19lbWJpbmRfcmVnaXN0ZXJfaW50ZWdlcixcImJcIjpfX2VtYmluZF9yZWdpc3Rlcl9tZW1vcnlfdmlldyxcIm1cIjpfX2VtYmluZF9yZWdpc3Rlcl9zdGRfc3RyaW5nLFwibFwiOl9fZW1iaW5kX3JlZ2lzdGVyX3N0ZF93c3RyaW5nLFwidVwiOl9fZW1iaW5kX3JlZ2lzdGVyX3ZvaWQsXCJjXCI6X19lbXZhbF9jYWxsX3ZvaWRfbWV0aG9kLFwiZVwiOl9fZW12YWxfZGVjcmVmLFwiZFwiOl9fZW12YWxfZ2V0X21ldGhvZF9jYWxsZXIsXCJvXCI6X19lbXZhbF9pbmNyZWYsXCJqXCI6X2Fib3J0LFwiclwiOl9lbXNjcmlwdGVuX21lbWNweV9iaWcsXCJxXCI6X2Vtc2NyaXB0ZW5fcmVzaXplX2hlYXB9O3ZhciBhc209Y3JlYXRlV2FzbSgpO3ZhciBfX193YXNtX2NhbGxfY3RvcnM9ZnVuY3Rpb24oKXtyZXR1cm4oX19fd2FzbV9jYWxsX2N0b3JzPU1vZHVsZVtcImFzbVwiXVtcIndcIl0pLmFwcGx5KG51bGwsYXJndW1lbnRzKX07dmFyIF9tYWxsb2M9ZnVuY3Rpb24oKXtyZXR1cm4oX21hbGxvYz1Nb2R1bGVbXCJhc21cIl1bXCJ4XCJdKS5hcHBseShudWxsLGFyZ3VtZW50cyl9O3ZhciBfZnJlZT1mdW5jdGlvbigpe3JldHVybihfZnJlZT1Nb2R1bGVbXCJhc21cIl1bXCJ5XCJdKS5hcHBseShudWxsLGFyZ3VtZW50cyl9O3ZhciBfX19nZXRUeXBlTmFtZT1mdW5jdGlvbigpe3JldHVybihfX19nZXRUeXBlTmFtZT1Nb2R1bGVbXCJhc21cIl1bXCJBXCJdKS5hcHBseShudWxsLGFyZ3VtZW50cyl9O3ZhciBfX2VtYmluZF9pbml0aWFsaXplX2JpbmRpbmdzPU1vZHVsZVtcIl9fZW1iaW5kX2luaXRpYWxpemVfYmluZGluZ3NcIl09ZnVuY3Rpb24oKXtyZXR1cm4oX19lbWJpbmRfaW5pdGlhbGl6ZV9iaW5kaW5ncz1Nb2R1bGVbXCJfX2VtYmluZF9pbml0aWFsaXplX2JpbmRpbmdzXCJdPU1vZHVsZVtcImFzbVwiXVtcIkJcIl0pLmFwcGx5KG51bGwsYXJndW1lbnRzKX07dmFyIF9fX2Vycm5vX2xvY2F0aW9uPWZ1bmN0aW9uKCl7cmV0dXJuKF9fX2Vycm5vX2xvY2F0aW9uPU1vZHVsZVtcImFzbVwiXVtcIl9fZXJybm9fbG9jYXRpb25cIl0pLmFwcGx5KG51bGwsYXJndW1lbnRzKX07dmFyIGNhbGxlZFJ1bjtkZXBlbmRlbmNpZXNGdWxmaWxsZWQ9ZnVuY3Rpb24gcnVuQ2FsbGVyKCl7aWYoIWNhbGxlZFJ1bilydW4oKTtpZighY2FsbGVkUnVuKWRlcGVuZGVuY2llc0Z1bGZpbGxlZD1ydW5DYWxsZXJ9O2Z1bmN0aW9uIHJ1bigpe2lmKHJ1bkRlcGVuZGVuY2llcz4wKXtyZXR1cm59cHJlUnVuKCk7aWYocnVuRGVwZW5kZW5jaWVzPjApe3JldHVybn1mdW5jdGlvbiBkb1J1bigpe2lmKGNhbGxlZFJ1bilyZXR1cm47Y2FsbGVkUnVuPXRydWU7TW9kdWxlW1wiY2FsbGVkUnVuXCJdPXRydWU7aWYoQUJPUlQpcmV0dXJuO2luaXRSdW50aW1lKCk7cmVhZHlQcm9taXNlUmVzb2x2ZShNb2R1bGUpO2lmKE1vZHVsZVtcIm9uUnVudGltZUluaXRpYWxpemVkXCJdKU1vZHVsZVtcIm9uUnVudGltZUluaXRpYWxpemVkXCJdKCk7cG9zdFJ1bigpfWlmKE1vZHVsZVtcInNldFN0YXR1c1wiXSl7TW9kdWxlW1wic2V0U3RhdHVzXCJdKFwiUnVubmluZy4uLlwiKTtzZXRUaW1lb3V0KGZ1bmN0aW9uKCl7c2V0VGltZW91dChmdW5jdGlvbigpe01vZHVsZVtcInNldFN0YXR1c1wiXShcIlwiKX0sMSk7ZG9SdW4oKX0sMSl9ZWxzZXtkb1J1bigpfX1pZihNb2R1bGVbXCJwcmVJbml0XCJdKXtpZih0eXBlb2YgTW9kdWxlW1wicHJlSW5pdFwiXT09XCJmdW5jdGlvblwiKU1vZHVsZVtcInByZUluaXRcIl09W01vZHVsZVtcInByZUluaXRcIl1dO3doaWxlKE1vZHVsZVtcInByZUluaXRcIl0ubGVuZ3RoPjApe01vZHVsZVtcInByZUluaXRcIl0ucG9wKCkoKX19cnVuKCk7XG5cblxuICByZXR1cm4gQnVsbGV0LnJlYWR5XG59XG5cbik7XG59KSgpO1xuaWYgKHR5cGVvZiBleHBvcnRzID09PSAnb2JqZWN0JyAmJiB0eXBlb2YgbW9kdWxlID09PSAnb2JqZWN0JylcbiAgbW9kdWxlLmV4cG9ydHMgPSBCdWxsZXQ7XG5lbHNlIGlmICh0eXBlb2YgZGVmaW5lID09PSAnZnVuY3Rpb24nICYmIGRlZmluZVsnYW1kJ10pXG4gIGRlZmluZShbXSwgZnVuY3Rpb24oKSB7IHJldHVybiBCdWxsZXQ7IH0pO1xuZWxzZSBpZiAodHlwZW9mIGV4cG9ydHMgPT09ICdvYmplY3QnKVxuICBleHBvcnRzW1wiQnVsbGV0XCJdID0gQnVsbGV0O1xuIl0sIm5hbWVzIjpbIm1vZHVsZSIsImV4cG9ydHMiLCJCdWxsZXQiLCJfc2NyaXB0RGlyIiwiZG9jdW1lbnQiLCJjdXJyZW50U2NyaXB0Iiwic3JjIiwidW5kZWZpbmVkIiwiTW9kdWxlIiwicmVhZHlQcm9taXNlUmVzb2x2ZSIsInJlYWR5UHJvbWlzZVJlamVjdCIsIlByb21pc2UiLCJyZXNvbHZlIiwicmVqZWN0IiwibW9kdWxlT3ZlcnJpZGVzIiwiT2JqZWN0IiwiYXNzaWduIiwiRU5WSVJPTk1FTlRfSVNfV0VCIiwic2NyaXB0RGlyZWN0b3J5IiwibG9jYXRlRmlsZSIsInBhdGgiLCJyZWFkQmluYXJ5IiwiaW5kZXhPZiIsInN1YnN0ciIsInJlcGxhY2UiLCJsYXN0SW5kZXhPZiIsImNvbnNvbGUiLCJsb2ciLCJiaW5kIiwiZXJyIiwiZXJyb3IiLCJ3YXNtQmluYXJ5IiwiV2ViQXNzZW1ibHkiLCJhYm9ydCIsIndhc21NZW1vcnkiLCJBQk9SVCIsIkhFQVA4IiwiSEVBUFU4IiwiSEVBUDE2IiwiSEVBUFUxNiIsIkhFQVAzMiIsIkhFQVBVMzIiLCJIRUFQRjMyIiwiSEVBUEY2NCIsInVwZGF0ZU1lbW9yeVZpZXdzIiwiYiIsImJ1ZmZlciIsIkludDhBcnJheSIsIkludDE2QXJyYXkiLCJJbnQzMkFycmF5IiwiVWludDhBcnJheSIsIlVpbnQxNkFycmF5IiwiVWludDMyQXJyYXkiLCJGbG9hdDMyQXJyYXkiLCJGbG9hdDY0QXJyYXkiLCJ3YXNtVGFibGUiLCJfX0FUUFJFUlVOX18iLCJfX0FUSU5JVF9fIiwiX19BVFBPU1RSVU5fXyIsInByZVJ1biIsImxlbmd0aCIsImFkZE9uUHJlUnVuIiwic2hpZnQiLCJjYWxsUnVudGltZUNhbGxiYWNrcyIsImluaXRSdW50aW1lIiwicG9zdFJ1biIsImFkZE9uUG9zdFJ1biIsImNiIiwidW5zaGlmdCIsImFkZE9uSW5pdCIsInJ1bkRlcGVuZGVuY2llcyIsImRlcGVuZGVuY2llc0Z1bGZpbGxlZCIsImFkZFJ1bkRlcGVuZGVuY3kiLCJpZCIsInJlbW92ZVJ1bkRlcGVuZGVuY3kiLCJjYWxsYmFjayIsIndoYXQiLCJlIiwiUnVudGltZUVycm9yIiwiZGF0YVVSSVByZWZpeCIsImlzRGF0YVVSSSIsImZpbGVuYW1lIiwic3RhcnRzV2l0aCIsIndhc21CaW5hcnlGaWxlIiwiZ2V0QmluYXJ5IiwiZmlsZSIsImdldEJpbmFyeVByb21pc2UiLCJiaW5hcnlGaWxlIiwiZmV0Y2giLCJjcmVkZW50aWFscyIsInRoZW4iLCJyZXNwb25zZSIsImluc3RhbnRpYXRlQXJyYXlCdWZmZXIiLCJpbXBvcnRzIiwicmVjZWl2ZXIiLCJiaW5hcnkiLCJpbnN0YW50aWF0ZSIsImluc3RhbmNlIiwicmVhc29uIiwiaW5zdGFudGlhdGVBc3luYyIsImluc3RhbnRpYXRlU3RyZWFtaW5nIiwicmVzdWx0IiwiY3JlYXRlV2FzbSIsImluZm8iLCJ3YXNtSW1wb3J0cyIsInJlY2VpdmVJbnN0YW5jZSIsInJlY2VpdmVJbnN0YW50aWF0aW9uUmVzdWx0IiwiY2FsbGJhY2tzIiwiY2hhcl8wIiwiY2hhcl85IiwibWFrZUxlZ2FsRnVuY3Rpb25OYW1lIiwibmFtZSIsImYiLCJjaGFyQ29kZUF0IiwiY3JlYXRlTmFtZWRGdW5jdGlvbiIsImJvZHkiLCJfbmFtZSRuYW1lIiwiYXBwbHkiLCJhcmd1bWVudHMiLCJIYW5kbGVBbGxvY2F0b3IiLCJhbGxvY2F0ZWQiLCJmcmVlbGlzdCIsImdldCIsImhhcyIsImFsbG9jYXRlIiwiaGFuZGxlIiwicG9wIiwiZnJlZSIsInB1c2giLCJlbXZhbF9oYW5kbGVzIiwiZXh0ZW5kRXJyb3IiLCJiYXNlRXJyb3JUeXBlIiwiZXJyb3JOYW1lIiwiZXJyb3JDbGFzcyIsIm1lc3NhZ2UiLCJzdGFjayIsIkVycm9yIiwidG9TdHJpbmciLCJwcm90b3R5cGUiLCJjcmVhdGUiLCJjb25zdHJ1Y3RvciIsIkJpbmRpbmdFcnJvciIsInRocm93QmluZGluZ0Vycm9yIiwiY291bnRfZW12YWxfaGFuZGxlcyIsImNvdW50IiwiaSIsInJlc2VydmVkIiwiaW5pdF9lbXZhbCIsInZhbHVlIiwiRW12YWwiLCJ0b1ZhbHVlIiwidG9IYW5kbGUiLCJyZWZjb3VudCIsIlB1cmVWaXJ0dWFsRXJyb3IiLCJlbWJpbmRfaW5pdF9jaGFyQ29kZXMiLCJjb2RlcyIsIkFycmF5IiwiU3RyaW5nIiwiZnJvbUNoYXJDb2RlIiwiZW1iaW5kX2NoYXJDb2RlcyIsInJlYWRMYXRpbjFTdHJpbmciLCJwdHIiLCJyZXQiLCJjIiwiZ2V0SW5oZXJpdGVkSW5zdGFuY2VDb3VudCIsImtleXMiLCJyZWdpc3RlcmVkSW5zdGFuY2VzIiwiZ2V0TGl2ZUluaGVyaXRlZEluc3RhbmNlcyIsInJ2IiwiayIsImhhc093blByb3BlcnR5IiwiZGVsZXRpb25RdWV1ZSIsImZsdXNoUGVuZGluZ0RlbGV0ZXMiLCJvYmoiLCIkJCIsImRlbGV0ZVNjaGVkdWxlZCIsImRlbGF5RnVuY3Rpb24iLCJzZXREZWxheUZ1bmN0aW9uIiwiZm4iLCJpbml0X2VtYmluZCIsImdldEJhc2VzdFBvaW50ZXIiLCJjbGFzc18iLCJiYXNlQ2xhc3MiLCJ1cGNhc3QiLCJyZWdpc3RlckluaGVyaXRlZEluc3RhbmNlIiwicmVnaXN0ZXJlZFR5cGVzIiwiZ2V0VHlwZU5hbWUiLCJ0eXBlIiwiX19fZ2V0VHlwZU5hbWUiLCJfZnJlZSIsInJlcXVpcmVSZWdpc3RlcmVkVHlwZSIsInJhd1R5cGUiLCJodW1hbk5hbWUiLCJpbXBsIiwidW5yZWdpc3RlckluaGVyaXRlZEluc3RhbmNlIiwiZGV0YWNoRmluYWxpemVyIiwiZmluYWxpemF0aW9uUmVnaXN0cnkiLCJydW5EZXN0cnVjdG9yIiwic21hcnRQdHIiLCJzbWFydFB0clR5cGUiLCJyYXdEZXN0cnVjdG9yIiwicHRyVHlwZSIsInJlZ2lzdGVyZWRDbGFzcyIsInJlbGVhc2VDbGFzc0hhbmRsZSIsInRvRGVsZXRlIiwiZG93bmNhc3RQb2ludGVyIiwicHRyQ2xhc3MiLCJkZXNpcmVkQ2xhc3MiLCJkb3duY2FzdCIsInJlZ2lzdGVyZWRQb2ludGVycyIsImdldEluaGVyaXRlZEluc3RhbmNlIiwiSW50ZXJuYWxFcnJvciIsInRocm93SW50ZXJuYWxFcnJvciIsIm1ha2VDbGFzc0hhbmRsZSIsInJlY29yZCIsImhhc1NtYXJ0UHRyVHlwZSIsImhhc1NtYXJ0UHRyIiwiYXR0YWNoRmluYWxpemVyIiwiUmVnaXN0ZXJlZFBvaW50ZXJfZnJvbVdpcmVUeXBlIiwicmF3UG9pbnRlciIsImdldFBvaW50ZWUiLCJkZXN0cnVjdG9yIiwicmVnaXN0ZXJlZEluc3RhbmNlIiwibWFrZURlZmF1bHRIYW5kbGUiLCJpc1NtYXJ0UG9pbnRlciIsImluc3RhbmNlUHJvdG90eXBlIiwicG9pbnRlZVR5cGUiLCJhY3R1YWxUeXBlIiwiZ2V0QWN0dWFsVHlwZSIsInJlZ2lzdGVyZWRQb2ludGVyUmVjb3JkIiwiY2FsbCIsInRvVHlwZSIsImlzQ29uc3QiLCJjb25zdFBvaW50ZXJUeXBlIiwicG9pbnRlclR5cGUiLCJkcCIsIkZpbmFsaXphdGlvblJlZ2lzdHJ5IiwicmVnaXN0ZXIiLCJ1bnJlZ2lzdGVyIiwiX19lbWJpbmRfY3JlYXRlX2luaGVyaXRpbmdfY29uc3RydWN0b3IiLCJjb25zdHJ1Y3Rvck5hbWUiLCJ3cmFwcGVyVHlwZSIsInByb3BlcnRpZXMiLCJhcnJheVNsaWNlIiwic2xpY2UiLCJ3cmFwcGVyUHJvdG90eXBlIiwiYmFzZUNsYXNzUHJvdG90eXBlIiwiYmFzZUNvbnN0cnVjdG9yIiwiY3RvciIsInB1cmVWaXJ0dWFsRnVuY3Rpb25zIiwiZm9yRWFjaCIsImRlZmluZVByb3BlcnR5IiwiX19jb25zdHJ1Y3QiLCJpbm5lciIsImNvbmNhdCIsInByZXNlcnZlUG9pbnRlck9uRGVsZXRlIiwiZGVmaW5lUHJvcGVydGllcyIsIl9fZGVzdHJ1Y3QiLCJwIiwiX19lbWJpbmRfcmVnaXN0ZXJfYmlnaW50IiwicHJpbWl0aXZlVHlwZSIsInNpemUiLCJtaW5SYW5nZSIsIm1heFJhbmdlIiwiZ2V0U2hpZnRGcm9tU2l6ZSIsIlR5cGVFcnJvciIsImF3YWl0aW5nRGVwZW5kZW5jaWVzIiwidHlwZURlcGVuZGVuY2llcyIsIndoZW5EZXBlbmRlbnRUeXBlc0FyZVJlc29sdmVkIiwibXlUeXBlcyIsImRlcGVuZGVudFR5cGVzIiwiZ2V0VHlwZUNvbnZlcnRlcnMiLCJvbkNvbXBsZXRlIiwidHlwZUNvbnZlcnRlcnMiLCJteVR5cGVDb252ZXJ0ZXJzIiwicmVnaXN0ZXJUeXBlIiwidW5yZWdpc3RlcmVkVHlwZXMiLCJyZWdpc3RlcmVkIiwiZHQiLCJvcHRpb25zIiwiaWdub3JlRHVwbGljYXRlUmVnaXN0cmF0aW9ucyIsIl9fZW1iaW5kX3JlZ2lzdGVyX2Jvb2wiLCJ0cnVlVmFsdWUiLCJmYWxzZVZhbHVlIiwiZnJvbVdpcmVUeXBlIiwid3QiLCJ0b1dpcmVUeXBlIiwiZGVzdHJ1Y3RvcnMiLCJvIiwicmVhZFZhbHVlRnJvbVBvaW50ZXIiLCJwb2ludGVyIiwiaGVhcCIsImRlc3RydWN0b3JGdW5jdGlvbiIsIkNsYXNzSGFuZGxlX2lzQWxpYXNPZiIsIm90aGVyIiwiQ2xhc3NIYW5kbGUiLCJsZWZ0Q2xhc3MiLCJsZWZ0IiwicmlnaHRDbGFzcyIsInJpZ2h0Iiwic2hhbGxvd0NvcHlJbnRlcm5hbFBvaW50ZXIiLCJ0aHJvd0luc3RhbmNlQWxyZWFkeURlbGV0ZWQiLCJnZXRJbnN0YW5jZVR5cGVOYW1lIiwiQ2xhc3NIYW5kbGVfY2xvbmUiLCJjbG9uZSIsImdldFByb3RvdHlwZU9mIiwiQ2xhc3NIYW5kbGVfZGVsZXRlIiwiQ2xhc3NIYW5kbGVfaXNEZWxldGVkIiwiQ2xhc3NIYW5kbGVfZGVsZXRlTGF0ZXIiLCJpbml0X0NsYXNzSGFuZGxlIiwiZW5zdXJlT3ZlcmxvYWRUYWJsZSIsInByb3RvIiwibWV0aG9kTmFtZSIsIm92ZXJsb2FkVGFibGUiLCJwcmV2RnVuYyIsImFyZ0NvdW50IiwiZXhwb3NlUHVibGljU3ltYm9sIiwibnVtQXJndW1lbnRzIiwiUmVnaXN0ZXJlZENsYXNzIiwidXBjYXN0UG9pbnRlciIsImNvbnN0Tm9TbWFydFB0clJhd1BvaW50ZXJUb1dpcmVUeXBlIiwiaXNSZWZlcmVuY2UiLCJlbWJpbmRSZXByIiwiaGFuZGxlQ2xhc3MiLCJnZW5lcmljUG9pbnRlclRvV2lyZVR5cGUiLCJyYXdDb25zdHJ1Y3RvciIsInNoYXJpbmdQb2xpY3kiLCJjbG9uZWRIYW5kbGUiLCJyYXdTaGFyZSIsIm5vbkNvbnN0Tm9TbWFydFB0clJhd1BvaW50ZXJUb1dpcmVUeXBlIiwic2ltcGxlUmVhZFZhbHVlRnJvbVBvaW50ZXIiLCJSZWdpc3RlcmVkUG9pbnRlcl9nZXRQb2ludGVlIiwicmF3R2V0UG9pbnRlZSIsIlJlZ2lzdGVyZWRQb2ludGVyX2Rlc3RydWN0b3IiLCJSZWdpc3RlcmVkUG9pbnRlcl9kZWxldGVPYmplY3QiLCJpbml0X1JlZ2lzdGVyZWRQb2ludGVyIiwiUmVnaXN0ZXJlZFBvaW50ZXIiLCJyZXBsYWNlUHVibGljU3ltYm9sIiwiZHluQ2FsbExlZ2FjeSIsInNpZyIsImFyZ3MiLCJ3YXNtVGFibGVNaXJyb3IiLCJnZXRXYXNtVGFibGVFbnRyeSIsImZ1bmNQdHIiLCJmdW5jIiwiZHluQ2FsbCIsImluY2x1ZGVzIiwicnRuIiwiZ2V0RHluQ2FsbGVyIiwiYXJnQ2FjaGUiLCJlbWJpbmRfX3JlcXVpcmVGdW5jdGlvbiIsInNpZ25hdHVyZSIsInJhd0Z1bmN0aW9uIiwibWFrZUR5bkNhbGxlciIsImZwIiwiVW5ib3VuZFR5cGVFcnJvciIsInRocm93VW5ib3VuZFR5cGVFcnJvciIsInR5cGVzIiwidW5ib3VuZFR5cGVzIiwic2VlbiIsInZpc2l0IiwibWFwIiwiam9pbiIsIl9fZW1iaW5kX3JlZ2lzdGVyX2NsYXNzIiwicmF3UG9pbnRlclR5cGUiLCJyYXdDb25zdFBvaW50ZXJUeXBlIiwiYmFzZUNsYXNzUmF3VHlwZSIsImdldEFjdHVhbFR5cGVTaWduYXR1cmUiLCJ1cGNhc3RTaWduYXR1cmUiLCJkb3duY2FzdFNpZ25hdHVyZSIsImRlc3RydWN0b3JTaWduYXR1cmUiLCJsZWdhbEZ1bmN0aW9uTmFtZSIsImJhc2UiLCJiYXNlUHJvdG90eXBlIiwiY29uc3RydWN0b3JfYm9keSIsIl9fZGVyaXZlZENsYXNzZXMiLCJyZWZlcmVuY2VDb252ZXJ0ZXIiLCJwb2ludGVyQ29udmVydGVyIiwiY29uc3RQb2ludGVyQ29udmVydGVyIiwicnVuRGVzdHJ1Y3RvcnMiLCJkZWwiLCJjcmFmdEludm9rZXJGdW5jdGlvbiIsImFyZ1R5cGVzIiwiY2xhc3NUeXBlIiwiY3BwSW52b2tlckZ1bmMiLCJjcHBUYXJnZXRGdW5jIiwiaXNBc3luYyIsImlzQ2xhc3NNZXRob2RGdW5jIiwibmVlZHNEZXN0cnVjdG9yU3RhY2siLCJyZXR1cm5zIiwiZXhwZWN0ZWRBcmdDb3VudCIsImFyZ3NXaXJlZCIsImludm9rZXJGdW5jQXJncyIsInRoaXNXaXJlZCIsIm9uRG9uZSIsInBhcmFtIiwiaGVhcDMyVmVjdG9yVG9BcnJheSIsImZpcnN0RWxlbWVudCIsImFycmF5IiwiX19lbWJpbmRfcmVnaXN0ZXJfY2xhc3NfY2xhc3NfZnVuY3Rpb24iLCJyYXdDbGFzc1R5cGUiLCJyYXdBcmdUeXBlc0FkZHIiLCJpbnZva2VyU2lnbmF0dXJlIiwicmF3SW52b2tlciIsInJhd0FyZ1R5cGVzIiwidW5ib3VuZFR5cGVzSGFuZGxlciIsIlN5bWJvbCIsInN1YnN0cmluZyIsImludm9rZXJBcmdzQXJyYXkiLCJfaXRlcmF0b3IiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlckxvb3NlIiwiX3N0ZXAiLCJkb25lIiwiZGVyaXZlZENsYXNzIiwiX19lbWJpbmRfcmVnaXN0ZXJfY2xhc3NfZnVuY3Rpb24iLCJjb250ZXh0IiwiaXNQdXJlVmlydHVhbCIsIm1ldGhvZCIsImNsYXNzTmFtZSIsIm1lbWJlckZ1bmN0aW9uIiwiX19lbXZhbF9kZWNyZWYiLCJfX2VtYmluZF9yZWdpc3Rlcl9lbXZhbCIsInYiLCJ0IiwiZmxvYXRSZWFkVmFsdWVGcm9tUG9pbnRlciIsIl9fZW1iaW5kX3JlZ2lzdGVyX2Zsb2F0IiwiX19lbWJpbmRfcmVnaXN0ZXJfZnVuY3Rpb24iLCJpbnRlZ2VyUmVhZFZhbHVlRnJvbVBvaW50ZXIiLCJzaWduZWQiLCJyZWFkUzhGcm9tUG9pbnRlciIsInJlYWRVOEZyb21Qb2ludGVyIiwicmVhZFMxNkZyb21Qb2ludGVyIiwicmVhZFUxNkZyb21Qb2ludGVyIiwicmVhZFMzMkZyb21Qb2ludGVyIiwicmVhZFUzMkZyb21Qb2ludGVyIiwiX19lbWJpbmRfcmVnaXN0ZXJfaW50ZWdlciIsImJpdHNoaWZ0IiwiaXNVbnNpZ25lZFR5cGUiLCJjaGVja0Fzc2VydGlvbnMiLCJ0b1R5cGVOYW1lIiwiX19lbWJpbmRfcmVnaXN0ZXJfbWVtb3J5X3ZpZXciLCJkYXRhVHlwZUluZGV4IiwidHlwZU1hcHBpbmciLCJUQSIsImRlY29kZU1lbW9yeVZpZXciLCJkYXRhIiwic3RyaW5nVG9VVEY4QXJyYXkiLCJzdHIiLCJvdXRJZHgiLCJtYXhCeXRlc1RvV3JpdGUiLCJzdGFydElkeCIsImVuZElkeCIsInUiLCJ1MSIsInN0cmluZ1RvVVRGOCIsIm91dFB0ciIsImxlbmd0aEJ5dGVzVVRGOCIsImxlbiIsIlVURjhEZWNvZGVyIiwiVGV4dERlY29kZXIiLCJVVEY4QXJyYXlUb1N0cmluZyIsImhlYXBPckFycmF5IiwiaWR4IiwibWF4Qnl0ZXNUb1JlYWQiLCJlbmRQdHIiLCJkZWNvZGUiLCJzdWJhcnJheSIsInUwIiwidTIiLCJjaCIsIlVURjhUb1N0cmluZyIsIl9fZW1iaW5kX3JlZ2lzdGVyX3N0ZF9zdHJpbmciLCJzdGRTdHJpbmdJc1VURjgiLCJwYXlsb2FkIiwiZGVjb2RlU3RhcnRQdHIiLCJjdXJyZW50Qnl0ZVB0ciIsIm1heFJlYWQiLCJzdHJpbmdTZWdtZW50IiwiYSIsIkFycmF5QnVmZmVyIiwidmFsdWVJc09mVHlwZVN0cmluZyIsIlVpbnQ4Q2xhbXBlZEFycmF5IiwiX21hbGxvYyIsImNoYXJDb2RlIiwiVVRGMTZEZWNvZGVyIiwiVVRGMTZUb1N0cmluZyIsIm1heElkeCIsImNvZGVVbml0Iiwic3RyaW5nVG9VVEYxNiIsInN0YXJ0UHRyIiwibnVtQ2hhcnNUb1dyaXRlIiwibGVuZ3RoQnl0ZXNVVEYxNiIsIlVURjMyVG9TdHJpbmciLCJ1dGYzMiIsInN0cmluZ1RvVVRGMzIiLCJ0cmFpbFN1cnJvZ2F0ZSIsImxlbmd0aEJ5dGVzVVRGMzIiLCJfX2VtYmluZF9yZWdpc3Rlcl9zdGRfd3N0cmluZyIsImNoYXJTaXplIiwiZGVjb2RlU3RyaW5nIiwiZW5jb2RlU3RyaW5nIiwiZ2V0SGVhcCIsImxlbmd0aEJ5dGVzVVRGIiwiSEVBUCIsIm1heFJlYWRCeXRlcyIsIl9fZW1iaW5kX3JlZ2lzdGVyX3ZvaWQiLCJpc1ZvaWQiLCJlbXZhbF9zeW1ib2xzIiwiZ2V0U3RyaW5nT3JTeW1ib2wiLCJhZGRyZXNzIiwic3ltYm9sIiwiZW12YWxfbWV0aG9kQ2FsbGVycyIsIl9fZW12YWxfY2FsbF92b2lkX21ldGhvZCIsImNhbGxlciIsImVtdmFsX2FkZE1ldGhvZENhbGxlciIsImVtdmFsX2xvb2t1cFR5cGVzIiwiZW12YWxfcmVnaXN0ZXJlZE1ldGhvZHMiLCJfX2VtdmFsX2dldF9tZXRob2RfY2FsbGVyIiwicmV0VHlwZSIsInNpZ25hdHVyZU5hbWUiLCJyZXR1cm5JZCIsImFyZ04iLCJpbnZva2VyRnVuY3Rpb24iLCJvZmZzZXQiLCJkZWxldGVPYmplY3QiLCJfX2VtdmFsX2luY3JlZiIsIl9hYm9ydCIsIl9lbXNjcmlwdGVuX21lbWNweV9iaWciLCJkZXN0IiwibnVtIiwiY29weVdpdGhpbiIsImdldEhlYXBNYXgiLCJlbXNjcmlwdGVuX3JlYWxsb2NfYnVmZmVyIiwicGFnZXMiLCJieXRlTGVuZ3RoIiwiZ3JvdyIsIl9lbXNjcmlwdGVuX3Jlc2l6ZV9oZWFwIiwicmVxdWVzdGVkU2l6ZSIsIm9sZFNpemUiLCJtYXhIZWFwU2l6ZSIsImFsaWduVXAiLCJ4IiwibXVsdGlwbGUiLCJjdXREb3duIiwib3Zlckdyb3duSGVhcFNpemUiLCJNYXRoIiwibWluIiwibmV3U2l6ZSIsIm1heCIsInJlcGxhY2VtZW50IiwiY2FsbGVkUnVuIiwicnVuQ2FsbGVyIiwicnVuIiwiZG9SdW4iLCJzZXRUaW1lb3V0IiwicmVhZHkiLCJidWxsZXRfcmVsZWFzZV93YXNtTW9kdWxlIiwiYnVsbGV0X3JlbGVhc2Vfd2FzbUV4cG9ydHMiLCJjb21tb25qc0hlbHBlcnMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztNQUlDLENBQVVBLFVBQUFBLE1BQU0sRUFBRUMsT0FBTyxFQUFFO1FBQzNCLElBQUlDLE1BQU0sR0FBSSxZQUFNO01BQ2xCLElBQUEsSUFBSUMsVUFBVSxHQUFHLE9BQU9DLFFBQVEsS0FBSyxXQUFXLElBQUlBLFFBQVEsQ0FBQ0MsYUFBYSxHQUFHRCxRQUFRLENBQUNDLGFBQWEsQ0FBQ0MsR0FBRyxHQUFHQyxTQUFTO1VBRW5ILE9BQ0YsVUFBU0wsTUFBTSxFQUFRO01BQUEsTUFBQSxJQUFkQSxNQUFNLEtBQUEsU0FBQSxFQUFBO2NBQU5BLE1BQU0sR0FBRyxFQUFFO01BQUE7WUFFcEIsSUFBSU0sTUFBTSxHQUFDLE9BQU9OLE1BQU0sSUFBRSxXQUFXLEdBQUNBLE1BQU0sR0FBQyxFQUFFO1lBQUMsSUFBSU8sbUJBQW1CLEVBQUNDLGtCQUFrQjtZQUFDRixNQUFNLENBQUMsT0FBTyxDQUFDLEdBQUMsSUFBSUcsT0FBTyxDQUFDLFVBQUNDLE9BQU8sRUFBQ0MsTUFBTSxFQUFHO01BQUNKLFFBQUFBLG1CQUFtQixHQUFDRyxPQUFPO01BQUNGLFFBQUFBLGtCQUFrQixHQUFDRyxNQUFNO01BQUEsT0FBQyxDQUFDO1lBQUMsSUFBSUMsZUFBZSxHQUFDQyxNQUFNLENBQUNDLE1BQU0sQ0FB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
