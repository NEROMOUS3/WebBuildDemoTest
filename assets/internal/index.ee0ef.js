System.register("chunks:///_virtual/builtin-pipeline-settings.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './builtin-pipeline-types.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Camera, CCBoolean, CCInteger, CCFloat, Material, Texture2D, rendering, Component, BloomType, fillRequiredPipelineSettings, makePipelineSettings;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Camera = module.Camera;
      CCBoolean = module.CCBoolean;
      CCInteger = module.CCInteger;
      CCFloat = module.CCFloat;
      Material = module.Material;
      Texture2D = module.Texture2D;
      rendering = module.rendering;
      Component = module.Component;
    }, function (module) {
      BloomType = module.BloomType;
      fillRequiredPipelineSettings = module.fillRequiredPipelineSettings;
      makePipelineSettings = module.makePipelineSettings;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _dec25, _dec26, _dec27, _dec28, _dec29, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "de1c2EHcMhAIYRZY5nyTQHG", "builtin-pipeline-settings", undefined);
      var ccclass = _decorator.ccclass,
        disallowMultiple = _decorator.disallowMultiple,
        executeInEditMode = _decorator.executeInEditMode,
        menu = _decorator.menu,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        type = _decorator.type;
      var BuiltinPipelineSettings = exports('BuiltinPipelineSettings', (_dec = ccclass('BuiltinPipelineSettings'), _dec2 = menu('Rendering/BuiltinPipelineSettings'), _dec3 = requireComponent(Camera), _dec4 = property(CCBoolean), _dec5 = property({
        displayName: 'Editor Preview (Experimental)',
        type: CCBoolean
      }), _dec6 = property({
        group: {
          id: 'MSAA',
          name: 'Multisample Anti-Aliasing'
        },
        type: CCBoolean
      }), _dec7 = property({
        group: {
          id: 'MSAA',
          name: 'Multisample Anti-Aliasing',
          style: 'section'
        },
        type: CCInteger,
        range: [2, 4, 2]
      }), _dec8 = property({
        group: {
          id: 'ShadingScale',
          name: 'ShadingScale',
          style: 'section'
        },
        type: CCBoolean
      }), _dec9 = property({
        tooltip: 'i18n:postprocess.shadingScale',
        group: {
          id: 'ShadingScale',
          name: 'ShadingScale'
        },
        type: CCFloat,
        range: [0.01, 4, 0.01],
        slide: true
      }), _dec10 = property({
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: CCBoolean
      }), _dec11 = type(BloomType), _dec12 = property({
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        }
      }), _dec13 = property({
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: Material
      }), _dec14 = property({
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: Material
      }), _dec15 = property({
        tooltip: 'i18n:bloom.enableAlphaMask',
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: CCBoolean
      }), _dec16 = property({
        tooltip: 'i18n:bloom.iterations',
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: CCInteger,
        range: [1, 6, 1],
        slide: true
      }), _dec17 = property({
        tooltip: 'i18n:bloom.threshold',
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        },
        type: CCFloat,
        min: 0
      }), _dec18 = type(CCFloat), _dec19 = property({
        group: {
          id: 'Bloom',
          name: 'Bloom (PostProcessing)',
          style: 'section'
        }
      }), _dec20 = property({
        group: {
          id: 'Color Grading',
          name: 'ColorGrading (LDR) (PostProcessing)',
          style: 'section'
        },
        type: CCBoolean
      }), _dec21 = property({
        group: {
          id: 'Color Grading',
          name: 'ColorGrading (LDR) (PostProcessing)',
          style: 'section'
        },
        type: Material
      }), _dec22 = property({
        tooltip: 'i18n:color_grading.contribute',
        group: {
          id: 'Color Grading',
          name: 'ColorGrading (LDR) (PostProcessing)',
          style: 'section'
        },
        type: CCFloat,
        range: [0, 1, 0.01],
        slide: true
      }), _dec23 = property({
        tooltip: 'i18n:color_grading.originalMap',
        group: {
          id: 'Color Grading',
          name: 'ColorGrading (LDR) (PostProcessing)',
          style: 'section'
        },
        type: Texture2D
      }), _dec24 = property({
        group: {
          id: 'FXAA',
          name: 'Fast Approximate Anti-Aliasing (PostProcessing)',
          style: 'section'
        },
        type: CCBoolean
      }), _dec25 = property({
        group: {
          id: 'FXAA',
          name: 'Fast Approximate Anti-Aliasing (PostProcessing)',
          style: 'section'
        },
        type: Material
      }), _dec26 = property({
        group: {
          id: 'FSR',
          name: 'FidelityFX Super Resolution',
          style: 'section'
        },
        type: CCBoolean
      }), _dec27 = property({
        group: {
          id: 'FSR',
          name: 'FidelityFX Super Resolution',
          style: 'section'
        },
        type: Material
      }), _dec28 = property({
        group: {
          id: 'FSR',
          name: 'FidelityFX Super Resolution',
          style: 'section'
        },
        type: CCFloat,
        range: [0, 1, 0.01],
        slide: true
      }), _dec29 = property({
        group: {
          id: 'ToneMapping',
          name: 'ToneMapping',
          style: 'section'
        },
        type: Material
      }), _dec(_class = _dec2(_class = _dec3(_class = disallowMultiple(_class = executeInEditMode(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BuiltinPipelineSettings, _Component);
        function BuiltinPipelineSettings() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "_settings", _descriptor, _assertThisInitialized(_this));
          // Editor Preview
          _initializerDefineProperty(_this, "_editorPreview", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = BuiltinPipelineSettings.prototype;
        _proto.getPipelineSettings = function getPipelineSettings() {
          return this._settings;
        }

        // Enable/Disable
        ;

        _proto.onEnable = function onEnable() {
          fillRequiredPipelineSettings(this._settings);
          var cameraComponent = this.getComponent(Camera);
          var camera = cameraComponent.camera;
          camera.pipelineSettings = this._settings;
        };
        _proto.onDisable = function onDisable() {
          var cameraComponent = this.getComponent(Camera);
          var camera = cameraComponent.camera;
          if (camera) {
            camera.pipelineSettings = null;
          }
        };
        _proto._tryEnableEditorPreview = function _tryEnableEditorPreview() {
          if (rendering === undefined) {
            return;
          }
          if (this._editorPreview) {
            rendering.setEditorPipelineSettings(this._settings);
          } else {
            this._disableEditorPreview();
          }
        };
        _proto._disableEditorPreview = function _disableEditorPreview() {
          if (rendering === undefined) {
            return;
          }
          var current = rendering.getEditorPipelineSettings();
          if (current === this._settings) {
            rendering.setEditorPipelineSettings(null);
          }
        }

        // MSAA
        ;

        _createClass(BuiltinPipelineSettings, [{
          key: "editorPreview",
          get: function get() {
            return this._editorPreview;
          },
          set: function set(v) {
            this._editorPreview = v;
          }
        }, {
          key: "MsaaEnable",
          get: function get() {
            return this._settings.msaa.enabled;
          },
          set: function set(value) {
            this._settings.msaa.enabled = value;
          }
        }, {
          key: "msaaSampleCount",
          get: function get() {
            return this._settings.msaa.sampleCount;
          }

          // Shading Scale
          ,

          set: function set(value) {
            value = Math.pow(2, Math.ceil(Math.log2(Math.max(value, 2))));
            value = Math.min(value, 4);
            this._settings.msaa.sampleCount = value;
          }
        }, {
          key: "shadingScaleEnable",
          get: function get() {
            return this._settings.enableShadingScale;
          },
          set: function set(value) {
            this._settings.enableShadingScale = value;
          }
        }, {
          key: "shadingScale",
          get: function get() {
            return this._settings.shadingScale;
          }

          // Bloom
          ,

          set: function set(value) {
            this._settings.shadingScale = value;
          }
        }, {
          key: "bloomEnable",
          get: function get() {
            return this._settings.bloom.enabled;
          },
          set: function set(value) {
            this._settings.bloom.enabled = value;
          }
        }, {
          key: "bloomType",
          get: function get() {
            return this._settings.bloom.type;
          },
          set: function set(value) {
            this._settings.bloom.type = value;
          }
        }, {
          key: "kawaseBloomMaterial",
          get: function get() {
            return this._settings.bloom.kawaseFilterMaterial;
          },
          set: function set(value) {
            if (this._settings.bloom.kawaseFilterMaterial === value) {
              return;
            }
            this._settings.bloom.kawaseFilterMaterial = value;
          }
        }, {
          key: "mipmapBloomMaterial",
          get: function get() {
            return this._settings.bloom.mipmapFilterMaterial;
          },
          set: function set(value) {
            if (this._settings.bloom.mipmapFilterMaterial === value) {
              return;
            }
            this._settings.bloom.mipmapFilterMaterial = value;
          }
        }, {
          key: "bloomEnableAlphaMask",
          get: function get() {
            return this._settings.bloom.enableAlphaMask;
          },
          set: function set(value) {
            this._settings.bloom.enableAlphaMask = value;
          }
        }, {
          key: "bloomIterations",
          get: function get() {
            return this._settings.bloom.iterations;
          },
          set: function set(value) {
            this._settings.bloom.iterations = value;
          }
        }, {
          key: "bloomThreshold",
          get: function get() {
            return this._settings.bloom.threshold;
          },
          set: function set(value) {
            this._settings.bloom.threshold = value;
          }
        }, {
          key: "bloomIntensity",
          get: function get() {
            return this._settings.bloom.intensity;
          }

          // Color Grading (LDR)
          ,

          set: function set(value) {
            this._settings.bloom.intensity = value;
          }
        }, {
          key: "colorGradingEnable",
          get: function get() {
            return this._settings.colorGrading.enabled;
          },
          set: function set(value) {
            this._settings.colorGrading.enabled = value;
          }
        }, {
          key: "colorGradingMaterial",
          get: function get() {
            return this._settings.colorGrading.material;
          },
          set: function set(value) {
            if (this._settings.colorGrading.material === value) {
              return;
            }
            this._settings.colorGrading.material = value;
          }
        }, {
          key: "colorGradingContribute",
          get: function get() {
            return this._settings.colorGrading.contribute;
          },
          set: function set(value) {
            this._settings.colorGrading.contribute = value;
          }
        }, {
          key: "colorGradingMap",
          get: function get() {
            return this._settings.colorGrading.colorGradingMap;
          }

          // FXAA
          ,

          set: function set(val) {
            this._settings.colorGrading.colorGradingMap = val;
          }
        }, {
          key: "fxaaEnable",
          get: function get() {
            return this._settings.fxaa.enabled;
          },
          set: function set(value) {
            this._settings.fxaa.enabled = value;
          }
        }, {
          key: "fxaaMaterial",
          get: function get() {
            return this._settings.fxaa.material;
          }

          // FSR
          ,

          set: function set(value) {
            if (this._settings.fxaa.material === value) {
              return;
            }
            this._settings.fxaa.material = value;
          }
        }, {
          key: "fsrEnable",
          get: function get() {
            return this._settings.fsr.enabled;
          },
          set: function set(value) {
            this._settings.fsr.enabled = value;
          }
        }, {
          key: "fsrMaterial",
          get: function get() {
            return this._settings.fsr.material;
          },
          set: function set(value) {
            if (this._settings.fsr.material === value) {
              return;
            }
            this._settings.fsr.material = value;
          }
        }, {
          key: "fsrSharpness",
          get: function get() {
            return this._settings.fsr.sharpness;
          },
          set: function set(value) {
            this._settings.fsr.sharpness = value;
          }
        }, {
          key: "toneMappingMaterial",
          get: function get() {
            return this._settings.toneMapping.material;
          },
          set: function set(value) {
            if (this._settings.toneMapping.material === value) {
              return;
            }
            this._settings.toneMapping.material = value;
          }
        }]);
        return BuiltinPipelineSettings;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "_settings", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return makePipelineSettings();
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "_editorPreview", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "editorPreview", [_dec5], Object.getOwnPropertyDescriptor(_class2.prototype, "editorPreview"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "MsaaEnable", [_dec6], Object.getOwnPropertyDescriptor(_class2.prototype, "MsaaEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "msaaSampleCount", [_dec7], Object.getOwnPropertyDescriptor(_class2.prototype, "msaaSampleCount"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "shadingScaleEnable", [_dec8], Object.getOwnPropertyDescriptor(_class2.prototype, "shadingScaleEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "shadingScale", [_dec9], Object.getOwnPropertyDescriptor(_class2.prototype, "shadingScale"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomEnable", [_dec10], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomType", [_dec11, _dec12], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomType"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "kawaseBloomMaterial", [_dec13], Object.getOwnPropertyDescriptor(_class2.prototype, "kawaseBloomMaterial"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "mipmapBloomMaterial", [_dec14], Object.getOwnPropertyDescriptor(_class2.prototype, "mipmapBloomMaterial"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomEnableAlphaMask", [_dec15], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomEnableAlphaMask"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomIterations", [_dec16], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomIterations"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomThreshold", [_dec17], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomThreshold"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bloomIntensity", [_dec18, _dec19], Object.getOwnPropertyDescriptor(_class2.prototype, "bloomIntensity"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "colorGradingEnable", [_dec20], Object.getOwnPropertyDescriptor(_class2.prototype, "colorGradingEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "colorGradingMaterial", [_dec21], Object.getOwnPropertyDescriptor(_class2.prototype, "colorGradingMaterial"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "colorGradingContribute", [_dec22], Object.getOwnPropertyDescriptor(_class2.prototype, "colorGradingContribute"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "colorGradingMap", [_dec23], Object.getOwnPropertyDescriptor(_class2.prototype, "colorGradingMap"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fxaaEnable", [_dec24], Object.getOwnPropertyDescriptor(_class2.prototype, "fxaaEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fxaaMaterial", [_dec25], Object.getOwnPropertyDescriptor(_class2.prototype, "fxaaMaterial"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fsrEnable", [_dec26], Object.getOwnPropertyDescriptor(_class2.prototype, "fsrEnable"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fsrMaterial", [_dec27], Object.getOwnPropertyDescriptor(_class2.prototype, "fsrMaterial"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fsrSharpness", [_dec28], Object.getOwnPropertyDescriptor(_class2.prototype, "fsrSharpness"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "toneMappingMaterial", [_dec29], Object.getOwnPropertyDescriptor(_class2.prototype, "toneMappingMaterial"), _class2.prototype)), _class2)) || _class) || _class) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/builtin-pipeline-types.ts", ['cc'], function (exports) {
  var cclegacy, gfx, ccenum;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      gfx = module.gfx;
      ccenum = module.ccenum;
    }],
    execute: function () {
      exports({
        fillRequiredBloom: fillRequiredBloom,
        fillRequiredColorGrading: fillRequiredColorGrading,
        fillRequiredFSR: fillRequiredFSR,
        fillRequiredFXAA: fillRequiredFXAA,
        fillRequiredHBAO: fillRequiredHBAO,
        fillRequiredMSAA: fillRequiredMSAA,
        fillRequiredPipelineSettings: fillRequiredPipelineSettings,
        fillRequiredToneMapping: fillRequiredToneMapping,
        makeBloom: makeBloom,
        makeColorGrading: makeColorGrading,
        makeFSR: makeFSR,
        makeFXAA: makeFXAA,
        makeHBAO: makeHBAO,
        makeMSAA: makeMSAA,
        makePipelineSettings: makePipelineSettings,
        makeToneMapping: makeToneMapping
      });
      cclegacy._RF.push({}, "cbf30kCUX9A3K+QpVC6wnzx", "builtin-pipeline-types", undefined);
      var SampleCount = gfx.SampleCount;
      function makeMSAA() {
        return {
          enabled: false,
          sampleCount: SampleCount.X4
        };
      }
      function fillRequiredMSAA(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.sampleCount === undefined) {
          value.sampleCount = SampleCount.X4;
        }
      }
      function makeHBAO() {
        return {
          enabled: false,
          radiusScale: 1,
          angleBiasDegree: 10,
          blurSharpness: 3,
          aoSaturation: 1,
          needBlur: false
        };
      }
      function fillRequiredHBAO(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.radiusScale === undefined) {
          value.radiusScale = 1;
        }
        if (value.angleBiasDegree === undefined) {
          value.angleBiasDegree = 10;
        }
        if (value.blurSharpness === undefined) {
          value.blurSharpness = 3;
        }
        if (value.aoSaturation === undefined) {
          value.aoSaturation = 1;
        }
        if (value.needBlur === undefined) {
          value.needBlur = false;
        }
      }
      var BloomType = exports('BloomType', /*#__PURE__*/function (BloomType) {
        BloomType[BloomType["KawaseDualFilter"] = 0] = "KawaseDualFilter";
        BloomType[BloomType["MipmapFilter"] = 1] = "MipmapFilter";
        return BloomType;
      }({}));
      ccenum(BloomType);
      function makeBloom() {
        return {
          enabled: false,
          type: BloomType.KawaseDualFilter,
          material: null,
          kawaseFilterMaterial: null,
          mipmapFilterMaterial: null,
          enableAlphaMask: false,
          iterations: 3,
          threshold: 0.8,
          intensity: 1
        };
      }
      function fillRequiredBloom(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.type === undefined) {
          value.type = BloomType.KawaseDualFilter;
        }
        if (value.material === undefined) {
          value.material = null;
        }
        if (value.kawaseFilterMaterial === undefined) {
          value.kawaseFilterMaterial = value.material || null;
        }
        if (value.mipmapFilterMaterial === undefined) {
          value.mipmapFilterMaterial = null;
        }
        if (value.enableAlphaMask === undefined) {
          value.enableAlphaMask = false;
        }
        if (value.iterations === undefined) {
          value.iterations = 3;
        }
        if (value.threshold === undefined) {
          value.threshold = 0.8;
        }
        if (value.intensity === undefined) {
          value.intensity = 1;
        }
      }
      function makeColorGrading() {
        return {
          enabled: false,
          material: null,
          contribute: 1,
          colorGradingMap: null
        };
      }
      function fillRequiredColorGrading(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.material === undefined) {
          value.material = null;
        }
        if (value.contribute === undefined) {
          value.contribute = 1;
        }
        if (value.colorGradingMap === undefined) {
          value.colorGradingMap = null;
        }
      }
      function makeFSR() {
        return {
          enabled: false,
          material: null,
          sharpness: 0.8
        };
      }
      function fillRequiredFSR(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.material === undefined) {
          value.material = null;
        }
        if (value.sharpness === undefined) {
          value.sharpness = 0.8;
        }
      }
      function makeFXAA() {
        return {
          enabled: false,
          material: null
        };
      }
      function fillRequiredFXAA(value) {
        if (value.enabled === undefined) {
          value.enabled = false;
        }
        if (value.material === undefined) {
          value.material = null;
        }
      }
      function makeToneMapping() {
        return {
          material: null
        };
      }
      function fillRequiredToneMapping(value) {
        if (value.material === undefined) {
          value.material = null;
        }
      }
      function makePipelineSettings() {
        return {
          msaa: makeMSAA(),
          enableShadingScale: false,
          shadingScale: 0.5,
          bloom: makeBloom(),
          toneMapping: makeToneMapping(),
          colorGrading: makeColorGrading(),
          fsr: makeFSR(),
          fxaa: makeFXAA()
        };
      }
      function fillRequiredPipelineSettings(value) {
        if (!value.msaa) {
          value.msaa = makeMSAA();
        } else {
          fillRequiredMSAA(value.msaa);
        }
        if (value.enableShadingScale === undefined) {
          value.enableShadingScale = false;
        }
        if (value.shadingScale === undefined) {
          value.shadingScale = 0.5;
        }
        if (!value.bloom) {
          value.bloom = makeBloom();
        } else {
          fillRequiredBloom(value.bloom);
        }
        if (!value.toneMapping) {
          value.toneMapping = makeToneMapping();
        } else {
          fillRequiredToneMapping(value.toneMapping);
        }
        if (!value.colorGrading) {
          value.colorGrading = makeColorGrading();
        } else {
          fillRequiredColorGrading(value.colorGrading);
        }
        if (!value.fsr) {
          value.fsr = makeFSR();
        } else {
          fillRequiredFSR(value.fsr);
        }
        if (!value.fxaa) {
          value.fxaa = makeFXAA();
        } else {
          fillRequiredFXAA(value.fxaa);
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/builtin-pipeline.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './builtin-pipeline-types.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, geometry, gfx, renderer, Vec2, Vec4, macro, rendering, assert, warn, clamp, Vec3, Material, Layers, PipelineEventType, sys, pipeline, makePipelineSettings, BloomType;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      geometry = module.geometry;
      gfx = module.gfx;
      renderer = module.renderer;
      Vec2 = module.Vec2;
      Vec4 = module.Vec4;
      macro = module.macro;
      rendering = module.rendering;
      assert = module.assert;
      warn = module.warn;
      clamp = module.clamp;
      Vec3 = module.Vec3;
      Material = module.Material;
      Layers = module.Layers;
      PipelineEventType = module.PipelineEventType;
      sys = module.sys;
      pipeline = module.pipeline;
    }, function (module) {
      makePipelineSettings = module.makePipelineSettings;
      BloomType = module.BloomType;
    }],
    execute: function () {
      exports('getPingPongRenderTarget', getPingPongRenderTarget);
      cclegacy._RF.push({}, "ff9b0GZzgRM/obMbHGfCNbk", "builtin-pipeline", undefined);
      var AABB = geometry.AABB,
        Sphere = geometry.Sphere,
        intersect = geometry.intersect;
      var ClearFlagBit = gfx.ClearFlagBit,
        Color = gfx.Color,
        Format = gfx.Format,
        FormatFeatureBit = gfx.FormatFeatureBit,
        LoadOp = gfx.LoadOp,
        StoreOp = gfx.StoreOp,
        TextureType = gfx.TextureType,
        Viewport = gfx.Viewport;
      var scene = renderer.scene;
      var CameraUsage = scene.CameraUsage,
        CSMLevel = scene.CSMLevel,
        LightType = scene.LightType;
      function forwardNeedClearColor(camera) {
        return !!(camera.clearFlag & (ClearFlagBit.COLOR | ClearFlagBit.STENCIL << 1));
      }
      function getCsmMainLightViewport(light, w, h, level, vp, screenSpaceSignY) {
        if (light.shadowFixedArea || light.csmLevel === CSMLevel.LEVEL_1) {
          vp.left = 0;
          vp.top = 0;
          vp.width = Math.trunc(w);
          vp.height = Math.trunc(h);
        } else {
          vp.left = Math.trunc(level % 2 * 0.5 * w);
          if (screenSpaceSignY > 0) {
            vp.top = Math.trunc((1 - Math.floor(level / 2)) * 0.5 * h);
          } else {
            vp.top = Math.trunc(Math.floor(level / 2) * 0.5 * h);
          }
          vp.width = Math.trunc(0.5 * w);
          vp.height = Math.trunc(0.5 * h);
        }
        vp.left = Math.max(0, vp.left);
        vp.top = Math.max(0, vp.top);
        vp.width = Math.max(1, vp.width);
        vp.height = Math.max(1, vp.height);
      }
      var PipelineConfigs = exports('PipelineConfigs', function PipelineConfigs() {
        this.isWeb = false;
        this.isWebGL1 = false;
        this.isWebGL2 = false;
        this.isWebGPU = false;
        this.isMobile = false;
        this.isHDR = false;
        this.useFloatOutput = false;
        this.toneMappingType = 0;
        // 0: ACES, 1: None
        this.shadowEnabled = false;
        this.shadowMapFormat = Format.R32F;
        this.shadowMapSize = new Vec2(1, 1);
        this.usePlanarShadow = false;
        this.screenSpaceSignY = 1;
        this.supportDepthSample = false;
        this.mobileMaxSpotLightShadowMaps = 1;
        this.platform = new Vec4(0, 0, 0, 0);
      });
      function setupPipelineConfigs(ppl, configs) {
        var sampleFeature = FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
        var device = ppl.device;
        // Platform
        configs.isWeb = !sys.isNative;
        configs.isWebGL1 = device.gfxAPI === gfx.API.WEBGL;
        configs.isWebGL2 = device.gfxAPI === gfx.API.WEBGL2;
        configs.isWebGPU = device.gfxAPI === gfx.API.WEBGPU;
        configs.isMobile = sys.isMobile;

        // Rendering
        configs.isHDR = ppl.pipelineSceneData.isHDR; // Has tone mapping
        configs.useFloatOutput = ppl.getMacroBool('CC_USE_FLOAT_OUTPUT');
        configs.toneMappingType = ppl.pipelineSceneData.postSettings.toneMappingType;
        // Shadow
        var shadowInfo = ppl.pipelineSceneData.shadows;
        configs.shadowEnabled = shadowInfo.enabled;
        configs.shadowMapFormat = pipeline.supportsR32FloatTexture(ppl.device) ? Format.R32F : Format.RGBA8;
        configs.shadowMapSize.set(shadowInfo.size);
        configs.usePlanarShadow = shadowInfo.enabled && shadowInfo.type === renderer.scene.ShadowType.Planar;
        // Device
        configs.screenSpaceSignY = ppl.device.capabilities.screenSpaceSignY;
        configs.supportDepthSample = (ppl.device.getFormatFeatures(Format.DEPTH_STENCIL) & sampleFeature) === sampleFeature;
        // Constants
        var screenSpaceSignY = device.capabilities.screenSpaceSignY;
        configs.platform.x = configs.isMobile ? 1.0 : 0.0;
        configs.platform.w = screenSpaceSignY * 0.5 + 0.5 << 1 | device.capabilities.clipSpaceSignY * 0.5 + 0.5;
      }
      var defaultSettings = makePipelineSettings();
      var CameraConfigs = exports('CameraConfigs', function CameraConfigs() {
        this.settings = defaultSettings;
        // Window
        this.isMainGameWindow = false;
        this.renderWindowId = 0;
        // Camera
        this.colorName = '';
        this.depthStencilName = '';
        // Pipeline
        this.enableFullPipeline = false;
        this.enableProfiler = false;
        this.remainingPasses = 0;
        // Shading Scale
        this.enableShadingScale = false;
        this.shadingScale = 1.0;
        this.nativeWidth = 1;
        this.nativeHeight = 1;
        this.width = 1;
        // Scaled width
        this.height = 1;
        // Scaled height
        // Radiance
        this.enableHDR = false;
        this.radianceFormat = gfx.Format.RGBA8;
        // Tone Mapping
        this.copyAndTonemapMaterial = null;
        // Depth
        /** @en mutable */
        this.enableStoreSceneDepth = false;
      });
      var sClearColorTransparentBlack = new Color(0, 0, 0, 0);
      function sortPipelinePassBuildersByConfigOrder(passBuilders) {
        passBuilders.sort(function (a, b) {
          return a.getConfigOrder() - b.getConfigOrder();
        });
      }
      function sortPipelinePassBuildersByRenderOrder(passBuilders) {
        passBuilders.sort(function (a, b) {
          return a.getRenderOrder() - b.getRenderOrder();
        });
      }
      function addCopyToScreenPass(ppl, pplConfigs, cameraConfigs, input) {
        assert(!!cameraConfigs.copyAndTonemapMaterial);
        var pass = ppl.addRenderPass(cameraConfigs.nativeWidth, cameraConfigs.nativeHeight, 'cc-tone-mapping');
        pass.addRenderTarget(cameraConfigs.colorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
        pass.addTexture(input, 'inputTexture');
        pass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(cameraConfigs.copyAndTonemapMaterial, 1);
        return pass;
      }
      function getPingPongRenderTarget(prevName, prefix, id) {
        if (prevName.startsWith(prefix)) {
          return "" + prefix + (1 - Number(prevName.charAt(prefix.length))) + "_" + id;
        } else {
          return prefix + "0_" + id;
        }
      }
      var ForwardLighting = /*#__PURE__*/function () {
        function ForwardLighting() {
          // Active lights
          this.lights = [];
          // Active spot lights with shadows (Mutually exclusive with `lights`)
          this.shadowEnabledSpotLights = [];
          // Internal cached resources
          this._sphere = Sphere.create(0, 0, 0, 1);
          this._boundingBox = new AABB();
          this._rangedDirLightBoundingBox = new AABB(0.0, 0.0, 0.0, 0.5, 0.5, 0.5);
        }
        var _proto = ForwardLighting.prototype;
        // ----------------------------------------------------------------
        // Interface
        // ----------------------------------------------------------------
        _proto.cullLights = function cullLights(scene, frustum, cameraPos) {
          // TODO(zhouzhenglong): Make light culling native
          this.lights.length = 0;
          this.shadowEnabledSpotLights.length = 0;
          // spot lights
          for (var _iterator = _createForOfIteratorHelperLoose(scene.spotLights), _step; !(_step = _iterator()).done;) {
            var light = _step.value;
            if (light.baked) {
              continue;
            }
            Sphere.set(this._sphere, light.position.x, light.position.y, light.position.z, light.range);
            if (intersect.sphereFrustum(this._sphere, frustum)) {
              if (light.shadowEnabled) {
                this.shadowEnabledSpotLights.push(light);
              } else {
                this.lights.push(light);
              }
            }
          }
          // sphere lights
          for (var _iterator2 = _createForOfIteratorHelperLoose(scene.sphereLights), _step2; !(_step2 = _iterator2()).done;) {
            var _light = _step2.value;
            if (_light.baked) {
              continue;
            }
            Sphere.set(this._sphere, _light.position.x, _light.position.y, _light.position.z, _light.range);
            if (intersect.sphereFrustum(this._sphere, frustum)) {
              this.lights.push(_light);
            }
          }
          // point lights
          for (var _iterator3 = _createForOfIteratorHelperLoose(scene.pointLights), _step3; !(_step3 = _iterator3()).done;) {
            var _light2 = _step3.value;
            if (_light2.baked) {
              continue;
            }
            Sphere.set(this._sphere, _light2.position.x, _light2.position.y, _light2.position.z, _light2.range);
            if (intersect.sphereFrustum(this._sphere, frustum)) {
              this.lights.push(_light2);
            }
          }
          // ranged dir lights
          for (var _iterator4 = _createForOfIteratorHelperLoose(scene.rangedDirLights), _step4; !(_step4 = _iterator4()).done;) {
            var _light3 = _step4.value;
            AABB.transform(this._boundingBox, this._rangedDirLightBoundingBox, _light3.node.getWorldMatrix());
            if (intersect.aabbFrustum(this._boundingBox, frustum)) {
              this.lights.push(_light3);
            }
          }
          if (cameraPos) {
            this.shadowEnabledSpotLights.sort(function (lhs, rhs) {
              return Vec3.squaredDistance(cameraPos, lhs.position) - Vec3.squaredDistance(cameraPos, rhs.position);
            });
          }
        };
        _proto._addLightQueues = function _addLightQueues(camera, pass) {
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.lights), _step5; !(_step5 = _iterator5()).done;) {
            var light = _step5.value;
            var queue = pass.addQueue(rendering.QueueHint.BLEND, 'forward-add');
            switch (light.type) {
              case LightType.SPHERE:
                queue.name = 'sphere-light';
                break;
              case LightType.SPOT:
                queue.name = 'spot-light';
                break;
              case LightType.POINT:
                queue.name = 'point-light';
                break;
              case LightType.RANGED_DIRECTIONAL:
                queue.name = 'ranged-directional-light';
                break;
              default:
                queue.name = 'unknown-light';
            }
            queue.addScene(camera, rendering.SceneFlags.BLEND, light);
          }
        };
        _proto.addSpotlightShadowPasses = function addSpotlightShadowPasses(ppl, camera, maxNumShadowMaps) {
          var i = 0;
          for (var _iterator6 = _createForOfIteratorHelperLoose(this.shadowEnabledSpotLights), _step6; !(_step6 = _iterator6()).done;) {
            var light = _step6.value;
            var shadowMapSize = ppl.pipelineSceneData.shadows.size;
            var shadowPass = ppl.addRenderPass(shadowMapSize.x, shadowMapSize.y, 'default');
            shadowPass.name = "SpotLightShadowPass" + i;
            shadowPass.addRenderTarget("SpotShadowMap" + i, LoadOp.CLEAR, StoreOp.STORE, new Color(1, 1, 1, 1));
            shadowPass.addDepthStencil("SpotShadowDepth" + i, LoadOp.CLEAR, StoreOp.DISCARD);
            shadowPass.addQueue(rendering.QueueHint.NONE, 'shadow-caster').addScene(camera, rendering.SceneFlags.OPAQUE | rendering.SceneFlags.MASK | rendering.SceneFlags.SHADOW_CASTER).useLightFrustum(light);
            ++i;
            if (i >= maxNumShadowMaps) {
              break;
            }
          }
        };
        _proto.addLightQueues = function addLightQueues(pass, camera, maxNumShadowMaps) {
          this._addLightQueues(camera, pass);
          var i = 0;
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.shadowEnabledSpotLights), _step7; !(_step7 = _iterator7()).done;) {
            var light = _step7.value;
            // Add spot-light pass
            // Save last RenderPass to the `pass` variable
            // TODO(zhouzhenglong): Fix per queue addTexture
            pass.addTexture("SpotShadowMap" + i, 'cc_spotShadowMap');
            var queue = pass.addQueue(rendering.QueueHint.BLEND, 'forward-add');
            queue.addScene(camera, rendering.SceneFlags.BLEND, light);
            ++i;
            if (i >= maxNumShadowMaps) {
              break;
            }
          }
        }

        // Notice: ForwardLighting cannot handle a lot of lights.
        // If there are too many lights, the performance will be very poor.
        // If many lights are needed, please implement a forward+ or deferred rendering pipeline.
        ;

        _proto.addLightPasses = function addLightPasses(colorName, depthStencilName, depthStencilStoreOp, id,
        // window id
        width, height, camera, viewport, ppl, pass) {
          this._addLightQueues(camera, pass);
          var count = 0;
          var shadowMapSize = ppl.pipelineSceneData.shadows.size;
          for (var _iterator8 = _createForOfIteratorHelperLoose(this.shadowEnabledSpotLights), _step8; !(_step8 = _iterator8()).done;) {
            var light = _step8.value;
            var shadowPass = ppl.addRenderPass(shadowMapSize.x, shadowMapSize.y, 'default');
            shadowPass.name = 'SpotlightShadowPass';
            // Reuse csm shadow map
            shadowPass.addRenderTarget("ShadowMap" + id, LoadOp.CLEAR, StoreOp.STORE, new Color(1, 1, 1, 1));
            shadowPass.addDepthStencil("ShadowDepth" + id, LoadOp.CLEAR, StoreOp.DISCARD);
            shadowPass.addQueue(rendering.QueueHint.NONE, 'shadow-caster').addScene(camera, rendering.SceneFlags.OPAQUE | rendering.SceneFlags.MASK | rendering.SceneFlags.SHADOW_CASTER).useLightFrustum(light);

            // Add spot-light pass
            // Save last RenderPass to the `pass` variable
            ++count;
            var storeOp = count === this.shadowEnabledSpotLights.length ? depthStencilStoreOp : StoreOp.STORE;
            pass = ppl.addRenderPass(width, height, 'default');
            pass.name = 'SpotlightWithShadowMap';
            pass.setViewport(viewport);
            pass.addRenderTarget(colorName, LoadOp.LOAD);
            pass.addDepthStencil(depthStencilName, LoadOp.LOAD, storeOp);
            pass.addTexture("ShadowMap" + id, 'cc_spotShadowMap');
            var queue = pass.addQueue(rendering.QueueHint.BLEND, 'forward-add');
            queue.addScene(camera, rendering.SceneFlags.BLEND, light);
          }
          return pass;
        };
        _proto.isMultipleLightPassesNeeded = function isMultipleLightPassesNeeded() {
          return this.shadowEnabledSpotLights.length > 0;
        };
        return ForwardLighting;
      }();
      var BuiltinForwardPassBuilder = exports('BuiltinForwardPassBuilder', /*#__PURE__*/function () {
        function BuiltinForwardPassBuilder() {
          this.forwardLighting = new ForwardLighting();
          this._viewport = new Viewport();
          this._clearColor = new Color(0, 0, 0, 1);
          this._reflectionProbeClearColor = new Vec3(0, 0, 0);
        }
        var _proto2 = BuiltinForwardPassBuilder.prototype;
        _proto2.getConfigOrder = function getConfigOrder() {
          return BuiltinForwardPassBuilder.ConfigOrder;
        };
        _proto2.getRenderOrder = function getRenderOrder() {
          return BuiltinForwardPassBuilder.RenderOrder;
        };
        _proto2.configCamera = function configCamera(camera, pipelineConfigs, cameraConfigs) {
          // Shadow
          cameraConfigs.enableMainLightShadowMap = pipelineConfigs.shadowEnabled && !pipelineConfigs.usePlanarShadow && !!camera.scene && !!camera.scene.mainLight && camera.scene.mainLight.shadowEnabled;
          cameraConfigs.enableMainLightPlanarShadowMap = pipelineConfigs.shadowEnabled && pipelineConfigs.usePlanarShadow && !!camera.scene && !!camera.scene.mainLight && camera.scene.mainLight.shadowEnabled;

          // Reflection Probe
          cameraConfigs.enablePlanarReflectionProbe = cameraConfigs.isMainGameWindow || camera.cameraUsage === CameraUsage.SCENE_VIEW || camera.cameraUsage === CameraUsage.GAME_VIEW;

          // MSAA
          cameraConfigs.enableMSAA = cameraConfigs.settings.msaa.enabled && (!pipelineConfigs.isWebGL2 || cameraConfigs.remainingPasses > 0 || !macro.ENABLE_WEBGL_ANTIALIAS && macro.ENABLE_TRANSPARENT_CANVAS) && !cameraConfigs.enableStoreSceneDepth // Cannot store MS depth, resolve depth is also not cross-platform
          && !pipelineConfigs.isWebGL1;

          // Forward rendering (Depend on MSAA and TBR)
          cameraConfigs.enableSingleForwardPass = pipelineConfigs.isMobile || cameraConfigs.enableMSAA;
          ++cameraConfigs.remainingPasses;
        };
        _proto2.windowResize = function windowResize(ppl, pplConfigs, cameraConfigs, window, camera, nativeWidth, nativeHeight) {
          var ResourceFlags = rendering.ResourceFlags;
          var ResourceResidency = rendering.ResourceResidency;
          var id = window.renderWindowId;
          var settings = cameraConfigs.settings;
          var width = cameraConfigs.enableShadingScale ? Math.max(Math.floor(nativeWidth * cameraConfigs.shadingScale), 1) : nativeWidth;
          var height = cameraConfigs.enableShadingScale ? Math.max(Math.floor(nativeHeight * cameraConfigs.shadingScale), 1) : nativeHeight;

          // MsaaRadiance
          if (cameraConfigs.enableMSAA) {
            // Notice: We never store multisample results.
            // These samples are always resolved and discarded at the end of the render pass.
            // So the ResourceResidency should be MEMORYLESS.
            if (cameraConfigs.enableHDR) {
              ppl.addTexture("MsaaRadiance" + id, TextureType.TEX2D, cameraConfigs.radianceFormat, width, height, 1, 1, 1, settings.msaa.sampleCount, ResourceFlags.COLOR_ATTACHMENT, ResourceResidency.MEMORYLESS);
            } else {
              ppl.addTexture("MsaaRadiance" + id, TextureType.TEX2D, Format.RGBA8, width, height, 1, 1, 1, settings.msaa.sampleCount, ResourceFlags.COLOR_ATTACHMENT, ResourceResidency.MEMORYLESS);
            }
            ppl.addTexture("MsaaDepthStencil" + id, TextureType.TEX2D, Format.DEPTH_STENCIL, width, height, 1, 1, 1, settings.msaa.sampleCount, ResourceFlags.DEPTH_STENCIL_ATTACHMENT, ResourceResidency.MEMORYLESS);
          }

          // Mainlight ShadowMap
          ppl.addRenderTarget("ShadowMap" + id, pplConfigs.shadowMapFormat, pplConfigs.shadowMapSize.x, pplConfigs.shadowMapSize.y);
          ppl.addDepthStencil("ShadowDepth" + id, Format.DEPTH_STENCIL, pplConfigs.shadowMapSize.x, pplConfigs.shadowMapSize.y);

          // Spot-light shadow maps
          if (cameraConfigs.enableSingleForwardPass) {
            var count = pplConfigs.mobileMaxSpotLightShadowMaps;
            for (var i = 0; i !== count; ++i) {
              ppl.addRenderTarget("SpotShadowMap" + i, pplConfigs.shadowMapFormat, pplConfigs.shadowMapSize.x, pplConfigs.shadowMapSize.y);
              ppl.addDepthStencil("SpotShadowDepth" + i, Format.DEPTH_STENCIL, pplConfigs.shadowMapSize.x, pplConfigs.shadowMapSize.y);
            }
          }
        };
        _proto2.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context) {
          // Add global constants
          ppl.setVec4('g_platform', pplConfigs.platform);
          var id = camera.window.renderWindowId;
          var scene = camera.scene;
          var mainLight = scene.mainLight;
          --cameraConfigs.remainingPasses;
          assert(cameraConfigs.remainingPasses >= 0);

          // Forward Lighting (Light Culling)
          this.forwardLighting.cullLights(scene, camera.frustum);

          // Main Directional light CSM Shadow Map
          if (cameraConfigs.enableMainLightShadowMap) {
            assert(!!mainLight);
            this._addCascadedShadowMapPass(ppl, pplConfigs, id, mainLight, camera);
          }

          // Spot light shadow maps (Mobile or MSAA)
          if (cameraConfigs.enableSingleForwardPass) {
            // Currently, only support 1 spot light with shadow map on mobile platform.
            // TODO(zhouzhenglong): Relex this limitation.
            this.forwardLighting.addSpotlightShadowPasses(ppl, camera, pplConfigs.mobileMaxSpotLightShadowMaps);
          }
          this._tryAddReflectionProbePasses(ppl, cameraConfigs, id, mainLight, camera.scene);
          if (cameraConfigs.remainingPasses > 0 || cameraConfigs.enableShadingScale) {
            context.colorName = cameraConfigs.enableShadingScale ? "ScaledRadiance0_" + id : "Radiance0_" + id;
            context.depthStencilName = cameraConfigs.enableShadingScale ? "ScaledSceneDepth_" + id : "SceneDepth_" + id;
          } else {
            context.colorName = cameraConfigs.colorName;
            context.depthStencilName = cameraConfigs.depthStencilName;
          }
          var pass = this._addForwardRadiancePasses(ppl, pplConfigs, cameraConfigs, id, camera, cameraConfigs.width, cameraConfigs.height, mainLight, context.colorName, context.depthStencilName, !cameraConfigs.enableMSAA, cameraConfigs.enableStoreSceneDepth ? StoreOp.STORE : StoreOp.DISCARD);
          if (!cameraConfigs.enableStoreSceneDepth) {
            context.depthStencilName = '';
          }
          if (cameraConfigs.remainingPasses === 0 && cameraConfigs.enableShadingScale) {
            return addCopyToScreenPass(ppl, pplConfigs, cameraConfigs, context.colorName);
          } else {
            return pass;
          }
        };
        _proto2._addCascadedShadowMapPass = function _addCascadedShadowMapPass(ppl, pplConfigs, id, light, camera) {
          var QueueHint = rendering.QueueHint;
          var SceneFlags = rendering.SceneFlags;
          // ----------------------------------------------------------------
          // Dynamic states
          // ----------------------------------------------------------------
          var shadowSize = ppl.pipelineSceneData.shadows.size;
          var width = shadowSize.x;
          var height = shadowSize.y;
          var viewport = this._viewport;
          viewport.left = viewport.top = 0;
          viewport.width = width;
          viewport.height = height;

          // ----------------------------------------------------------------
          // CSM Shadow Map
          // ----------------------------------------------------------------
          var pass = ppl.addRenderPass(width, height, 'default');
          pass.name = 'CascadedShadowMap';
          pass.addRenderTarget("ShadowMap" + id, LoadOp.CLEAR, StoreOp.STORE, new Color(1, 1, 1, 1));
          pass.addDepthStencil("ShadowDepth" + id, LoadOp.CLEAR, StoreOp.DISCARD);
          var csmLevel = ppl.pipelineSceneData.csmSupported ? light.csmLevel : 1;

          // Add shadow map viewports
          for (var level = 0; level !== csmLevel; ++level) {
            getCsmMainLightViewport(light, width, height, level, this._viewport, pplConfigs.screenSpaceSignY);
            var queue = pass.addQueue(QueueHint.NONE, 'shadow-caster');
            if (!pplConfigs.isWebGPU) {
              // Temporary workaround for WebGPU
              queue.setViewport(this._viewport);
            }
            queue.addScene(camera, SceneFlags.OPAQUE | SceneFlags.MASK | SceneFlags.SHADOW_CASTER).useLightFrustum(light, level);
          }
        };
        _proto2._tryAddReflectionProbePasses = function _tryAddReflectionProbePasses(ppl, cameraConfigs, id, mainLight, scene) {
          var reflectionProbeManager = cclegacy.internal.reflectionProbeManager;
          if (!reflectionProbeManager) {
            return;
          }
          var ResourceResidency = rendering.ResourceResidency;
          var probes = reflectionProbeManager.getProbes();
          var maxProbeCount = 4;
          var probeID = 0;
          for (var _iterator9 = _createForOfIteratorHelperLoose(probes), _step9; !(_step9 = _iterator9()).done;) {
            var probe = _step9.value;
            if (!probe.needRender) {
              continue;
            }
            var area = probe.renderArea();
            var width = Math.max(Math.floor(area.x), 1);
            var height = Math.max(Math.floor(area.y), 1);
            if (probe.probeType === renderer.scene.ProbeType.PLANAR) {
              if (!cameraConfigs.enablePlanarReflectionProbe) {
                continue;
              }
              var window = probe.realtimePlanarTexture.window;
              var colorName = "PlanarProbeRT" + probeID;
              var depthStencilName = "PlanarProbeDS" + probeID;
              // ProbeResource
              ppl.addRenderWindow(colorName, cameraConfigs.radianceFormat, width, height, window);
              ppl.addDepthStencil(depthStencilName, gfx.Format.DEPTH_STENCIL, width, height, ResourceResidency.MEMORYLESS);

              // Rendering
              var probePass = ppl.addRenderPass(width, height, 'default');
              probePass.name = "PlanarReflectionProbe" + probeID;
              this._buildReflectionProbePass(probePass, cameraConfigs, id, probe.camera, colorName, depthStencilName, mainLight, scene);
            }
            ++probeID;
            if (probeID === maxProbeCount) {
              break;
            }
          }
        };
        _proto2._buildReflectionProbePass = function _buildReflectionProbePass(pass, cameraConfigs, id, camera, colorName, depthStencilName, mainLight, scene) {
          if (scene === void 0) {
            scene = null;
          }
          var QueueHint = rendering.QueueHint;
          var SceneFlags = rendering.SceneFlags;
          // set viewport
          var colorStoreOp = cameraConfigs.enableMSAA ? StoreOp.DISCARD : StoreOp.STORE;

          // bind output render target
          if (forwardNeedClearColor(camera)) {
            this._reflectionProbeClearColor.x = camera.clearColor.x;
            this._reflectionProbeClearColor.y = camera.clearColor.y;
            this._reflectionProbeClearColor.z = camera.clearColor.z;
            var clearColor = rendering.packRGBE(this._reflectionProbeClearColor);
            this._clearColor.x = clearColor.x;
            this._clearColor.y = clearColor.y;
            this._clearColor.z = clearColor.z;
            this._clearColor.w = clearColor.w;
            pass.addRenderTarget(colorName, LoadOp.CLEAR, colorStoreOp, this._clearColor);
          } else {
            pass.addRenderTarget(colorName, LoadOp.LOAD, colorStoreOp);
          }

          // bind depth stencil buffer
          if (camera.clearFlag & ClearFlagBit.DEPTH_STENCIL) {
            pass.addDepthStencil(depthStencilName, LoadOp.CLEAR, StoreOp.DISCARD, camera.clearDepth, camera.clearStencil, camera.clearFlag & ClearFlagBit.DEPTH_STENCIL);
          } else {
            pass.addDepthStencil(depthStencilName, LoadOp.LOAD, StoreOp.DISCARD);
          }

          // Set shadow map if enabled
          if (cameraConfigs.enableMainLightShadowMap) {
            pass.addTexture("ShadowMap" + id, 'cc_shadowMap');
          }

          // TODO(zhouzhenglong): Separate OPAQUE and MASK queue

          // add opaque and mask queue
          pass.addQueue(QueueHint.NONE, 'reflect-map') // Currently we put OPAQUE and MASK into one queue, so QueueHint is NONE
          .addScene(camera, SceneFlags.OPAQUE | SceneFlags.MASK | SceneFlags.REFLECTION_PROBE, mainLight || undefined, scene ? scene : undefined);
        };
        _proto2._addForwardRadiancePasses = function _addForwardRadiancePasses(ppl, pplConfigs, cameraConfigs, id, camera, width, height, mainLight, colorName, depthStencilName, disableMSAA, depthStencilStoreOp) {
          if (disableMSAA === void 0) {
            disableMSAA = false;
          }
          if (depthStencilStoreOp === void 0) {
            depthStencilStoreOp = StoreOp.DISCARD;
          }
          var QueueHint = rendering.QueueHint;
          var SceneFlags = rendering.SceneFlags;
          // ----------------------------------------------------------------
          // Dynamic states
          // ----------------------------------------------------------------
          // Prepare camera clear color
          var clearColor = camera.clearColor; // Reduce C++/TS interop
          this._clearColor.x = clearColor.x;
          this._clearColor.y = clearColor.y;
          this._clearColor.z = clearColor.z;
          this._clearColor.w = clearColor.w;

          // Prepare camera viewport
          var viewport = camera.viewport; // Reduce C++/TS interop
          this._viewport.left = Math.round(viewport.x * width);
          this._viewport.top = Math.round(viewport.y * height);
          // Here we must use camera.viewport.width instead of camera.viewport.z, which
          // is undefined on native platform. The same as camera.viewport.height.
          this._viewport.width = Math.max(Math.round(viewport.width * width), 1);
          this._viewport.height = Math.max(Math.round(viewport.height * height), 1);

          // MSAA
          var enableMSAA = !disableMSAA && cameraConfigs.enableMSAA;
          assert(!enableMSAA || cameraConfigs.enableSingleForwardPass);

          // ----------------------------------------------------------------
          // Forward Lighting (Main Directional Light)
          // ----------------------------------------------------------------
          var pass = cameraConfigs.enableSingleForwardPass ? this._addForwardSingleRadiancePass(ppl, pplConfigs, cameraConfigs, id, camera, enableMSAA, width, height, mainLight, colorName, depthStencilName, depthStencilStoreOp) : this._addForwardMultipleRadiancePasses(ppl, cameraConfigs, id, camera, width, height, mainLight, colorName, depthStencilName, depthStencilStoreOp);

          // Planar Shadow
          if (cameraConfigs.enableMainLightPlanarShadowMap) {
            this._addPlanarShadowQueue(camera, mainLight, pass);
          }

          // ----------------------------------------------------------------
          // Forward Lighting (Blend)
          // ----------------------------------------------------------------
          // Add transparent queue

          var sceneFlags = SceneFlags.BLEND | (camera.geometryRenderer ? SceneFlags.GEOMETRY : SceneFlags.NONE);
          pass.addQueue(QueueHint.BLEND).addScene(camera, sceneFlags, mainLight || undefined);
          return pass;
        };
        _proto2._addForwardSingleRadiancePass = function _addForwardSingleRadiancePass(ppl, pplConfigs, cameraConfigs, id, camera, enableMSAA, width, height, mainLight, colorName, depthStencilName, depthStencilStoreOp) {
          assert(cameraConfigs.enableSingleForwardPass);
          // ----------------------------------------------------------------
          // Forward Lighting (Main Directional Light)
          // ----------------------------------------------------------------
          var pass;
          if (enableMSAA) {
            var msaaRadianceName = "MsaaRadiance" + id;
            var msaaDepthStencilName = "MsaaDepthStencil" + id;
            var sampleCount = cameraConfigs.settings.msaa.sampleCount;
            var msPass = ppl.addMultisampleRenderPass(width, height, sampleCount, 0, 'default');
            msPass.name = 'MsaaForwardPass';

            // MSAA always discards depth stencil
            this._buildForwardMainLightPass(msPass, cameraConfigs, id, camera, msaaRadianceName, msaaDepthStencilName, StoreOp.DISCARD, mainLight);
            msPass.resolveRenderTarget(msaaRadianceName, colorName);
            pass = msPass;
          } else {
            pass = ppl.addRenderPass(width, height, 'default');
            pass.name = 'ForwardPass';
            this._buildForwardMainLightPass(pass, cameraConfigs, id, camera, colorName, depthStencilName, depthStencilStoreOp, mainLight);
          }
          assert(pass !== undefined);

          // Forward Lighting (Additive Lights)
          this.forwardLighting.addLightQueues(pass, camera, pplConfigs.mobileMaxSpotLightShadowMaps);
          return pass;
        };
        _proto2._addForwardMultipleRadiancePasses = function _addForwardMultipleRadiancePasses(ppl, cameraConfigs, id, camera, width, height, mainLight, colorName, depthStencilName, depthStencilStoreOp) {
          assert(!cameraConfigs.enableSingleForwardPass);

          // Forward Lighting (Main Directional Light)
          var pass = ppl.addRenderPass(width, height, 'default');
          pass.name = 'ForwardPass';
          var firstStoreOp = this.forwardLighting.isMultipleLightPassesNeeded() ? StoreOp.STORE : depthStencilStoreOp;
          this._buildForwardMainLightPass(pass, cameraConfigs, id, camera, colorName, depthStencilName, firstStoreOp, mainLight);

          // Forward Lighting (Additive Lights)
          pass = this.forwardLighting.addLightPasses(colorName, depthStencilName, depthStencilStoreOp, id, width, height, camera, this._viewport, ppl, pass);
          return pass;
        };
        _proto2._buildForwardMainLightPass = function _buildForwardMainLightPass(pass, cameraConfigs, id, camera, colorName, depthStencilName, depthStencilStoreOp, mainLight, scene) {
          if (scene === void 0) {
            scene = null;
          }
          var QueueHint = rendering.QueueHint;
          var SceneFlags = rendering.SceneFlags;
          // set viewport
          pass.setViewport(this._viewport);
          var colorStoreOp = cameraConfigs.enableMSAA ? StoreOp.DISCARD : StoreOp.STORE;

          // bind output render target
          if (forwardNeedClearColor(camera)) {
            pass.addRenderTarget(colorName, LoadOp.CLEAR, colorStoreOp, this._clearColor);
          } else {
            pass.addRenderTarget(colorName, LoadOp.LOAD, colorStoreOp);
          }

          // bind depth stencil buffer
          {
            if (colorName === cameraConfigs.colorName && depthStencilName !== cameraConfigs.depthStencilName) {
              warn('Default framebuffer cannot use custom depth stencil buffer');
            }
          }
          if (camera.clearFlag & ClearFlagBit.DEPTH_STENCIL) {
            pass.addDepthStencil(depthStencilName, LoadOp.CLEAR, depthStencilStoreOp, camera.clearDepth, camera.clearStencil, camera.clearFlag & ClearFlagBit.DEPTH_STENCIL);
          } else {
            pass.addDepthStencil(depthStencilName, LoadOp.LOAD, depthStencilStoreOp);
          }

          // Set shadow map if enabled
          if (cameraConfigs.enableMainLightShadowMap) {
            pass.addTexture("ShadowMap" + id, 'cc_shadowMap');
          }

          // TODO(zhouzhenglong): Separate OPAQUE and MASK queue

          // add opaque and mask queue
          pass.addQueue(QueueHint.NONE) // Currently we put OPAQUE and MASK into one queue, so QueueHint is NONE
          .addScene(camera, SceneFlags.OPAQUE | SceneFlags.MASK, mainLight || undefined, scene ? scene : undefined);
        };
        _proto2._addPlanarShadowQueue = function _addPlanarShadowQueue(camera, mainLight, pass) {
          var QueueHint = rendering.QueueHint;
          var SceneFlags = rendering.SceneFlags;
          pass.addQueue(QueueHint.BLEND, 'planar-shadow').addScene(camera, SceneFlags.SHADOW_CASTER | SceneFlags.PLANAR_SHADOW | SceneFlags.BLEND, mainLight || undefined);
        };
        return BuiltinForwardPassBuilder;
      }());
      BuiltinForwardPassBuilder.ConfigOrder = 100;
      BuiltinForwardPassBuilder.RenderOrder = 100;
      function downSize(size, scale) {
        return Math.max(Math.floor(size * scale), 1);
      }
      var BuiltinBloomPassBuilder = exports('BuiltinBloomPassBuilder', /*#__PURE__*/function () {
        function BuiltinBloomPassBuilder() {
          // Bloom
          this._clearColorTransparentBlack = new Color(0, 0, 0, 0);
          this._bloomParams = new Vec4(0, 0, 0, 0);
          this._bloomTexSize = new Vec4(0, 0, 0, 0);
          this._bloomWidths = [];
          this._bloomHeights = [];
          this._bloomTexNames = [];
          // Mipmap Bloom
          this._bloomUpSampleTexDescs = [];
          this._bloomDownSampleTexDescs = [];
          this._prefilterTexDesc = {
            name: '',
            width: 0,
            height: 0
          };
          this._originalColorDesc = {
            name: '',
            width: 0,
            height: 0
          };
        }
        var _proto3 = BuiltinBloomPassBuilder.prototype;
        _proto3.getConfigOrder = function getConfigOrder() {
          return 0;
        };
        _proto3.getRenderOrder = function getRenderOrder() {
          return 200;
        };
        _proto3.configCamera = function configCamera(camera, pipelineConfigs, cameraConfigs) {
          var bloom = cameraConfigs.settings.bloom;
          var hasValidMaterial = bloom.type === BloomType.KawaseDualFilter && !!bloom.kawaseFilterMaterial || bloom.type === BloomType.MipmapFilter && !!bloom.mipmapFilterMaterial;
          cameraConfigs.enableBloom = bloom.enabled && hasValidMaterial;
          if (cameraConfigs.enableBloom) {
            ++cameraConfigs.remainingPasses;
          }
        };
        _proto3.windowResize = function windowResize(ppl, pplConfigs, cameraConfigs, window) {
          if (!cameraConfigs.enableBloom) {
            return;
          }
          var width = cameraConfigs.width,
            height = cameraConfigs.height,
            bloom = cameraConfigs.settings.bloom;
          var id = window.renderWindowId;
          var format = cameraConfigs.radianceFormat;
          if (bloom.type === BloomType.KawaseDualFilter) {
            var bloomWidth = cameraConfigs.width;
            var bloomHeight = cameraConfigs.height;
            for (var i = 0; i !== bloom.iterations + 1; ++i) {
              bloomWidth = Math.max(Math.floor(bloomWidth / 2), 1);
              bloomHeight = Math.max(Math.floor(bloomHeight / 2), 1);
              ppl.addRenderTarget("BloomTex" + id + "_" + i, format, bloomWidth, bloomHeight);
            }
          } else if (bloom.type === BloomType.MipmapFilter) {
            var iterations = bloom.iterations;
            for (var _i = 0; _i !== iterations + 1; ++_i) {
              // DownSample
              if (_i < iterations) {
                var scale = Math.pow(0.5, _i + 2);
                this._bloomDownSampleTexDescs[_i] = this.createTexture(ppl, "DownSampleColor" + id + _i, downSize(width, scale), downSize(height, scale), format);
              }
              // UpSample
              if (_i < iterations - 1) {
                var _scale = Math.pow(0.5, iterations - _i - 1);
                this._bloomUpSampleTexDescs[_i] = this.createTexture(ppl, "UpSampleColor" + id + _i, downSize(width, _scale), downSize(height, _scale), format);
              }
            }
            this._originalColorDesc = this.createTexture(ppl, "OriginalColor" + id, width, height, format);
            this._prefilterTexDesc = this.createTexture(ppl, "PrefilterColor" + id, downSize(width, 0.5), downSize(height, 0.5), format);
          }
        };
        _proto3.createTexture = function createTexture(ppl, name, width, height, format) {
          var desc = {
            name: name,
            width: width,
            height: height
          };
          ppl.addRenderTarget(desc.name, format, desc.width, desc.height);
          return desc;
        };
        _proto3.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context, prevRenderPass) {
          if (!cameraConfigs.enableBloom) {
            return prevRenderPass;
          }
          --cameraConfigs.remainingPasses;
          assert(cameraConfigs.remainingPasses >= 0);
          var bloom = cameraConfigs.settings.bloom;
          var id = camera.window.renderWindowId;
          switch (bloom.type) {
            case BloomType.KawaseDualFilter:
              {
                var material = bloom.kawaseFilterMaterial;
                assert(!!material);
                return this._addKawaseDualFilterBloomPasses(ppl, pplConfigs, cameraConfigs, cameraConfigs.settings, material, id, cameraConfigs.width, cameraConfigs.height, context.colorName);
              }
            case BloomType.MipmapFilter:
              {
                var _material = bloom.mipmapFilterMaterial;
                assert(!!_material);
                return this._addMipmapFilterBloomPasses(ppl, pplConfigs, cameraConfigs, cameraConfigs.settings, _material, id, cameraConfigs.width, cameraConfigs.height, context.colorName);
              }
            default:
              return prevRenderPass;
          }
        };
        _proto3._addKawaseDualFilterBloomPasses = function _addKawaseDualFilterBloomPasses(ppl, pplConfigs, cameraConfigs, settings, bloomMaterial, id, width, height, radianceName) {
          var QueueHint = rendering.QueueHint;
          // Based on Kawase Dual Filter Blur. Saves bandwidth on mobile devices.
          // eslint-disable-next-line max-len
          // https://community.arm.com/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph2015_2D00_mmg_2D00_marius_2D00_slides.pdf

          // Size: [prefilter(1/2), downsample(1/4), downsample(1/8), downsample(1/16), ...]
          var iterations = settings.bloom.iterations;
          var sizeCount = iterations + 1;
          this._bloomWidths.length = sizeCount;
          this._bloomHeights.length = sizeCount;
          this._bloomWidths[0] = Math.max(Math.floor(width / 2), 1);
          this._bloomHeights[0] = Math.max(Math.floor(height / 2), 1);
          for (var i = 1; i !== sizeCount; ++i) {
            this._bloomWidths[i] = Math.max(Math.floor(this._bloomWidths[i - 1] / 2), 1);
            this._bloomHeights[i] = Math.max(Math.floor(this._bloomHeights[i - 1] / 2), 1);
          }

          // Bloom texture names
          this._bloomTexNames.length = sizeCount;
          for (var _i2 = 0; _i2 !== sizeCount; ++_i2) {
            this._bloomTexNames[_i2] = "BloomTex" + id + "_" + _i2;
          }

          // Setup bloom parameters
          this._bloomParams.x = pplConfigs.useFloatOutput ? 1 : 0;
          this._bloomParams.y = 0; // unused
          this._bloomParams.z = settings.bloom.threshold;
          this._bloomParams.w = settings.bloom.enableAlphaMask ? 1 : 0;

          // Prefilter pass
          var prefilterPass = ppl.addRenderPass(this._bloomWidths[0], this._bloomHeights[0], 'cc-bloom-prefilter');
          prefilterPass.addRenderTarget(this._bloomTexNames[0], LoadOp.CLEAR, StoreOp.STORE, this._clearColorTransparentBlack);
          prefilterPass.addTexture(radianceName, 'inputTexture');
          prefilterPass.setVec4('bloomParams', this._bloomParams);
          prefilterPass.addQueue(QueueHint.OPAQUE).addFullscreenQuad(bloomMaterial, 0);

          // Downsample passes
          for (var _i3 = 1; _i3 !== sizeCount; ++_i3) {
            var downPass = ppl.addRenderPass(this._bloomWidths[_i3], this._bloomHeights[_i3], 'cc-bloom-downsample');
            downPass.addRenderTarget(this._bloomTexNames[_i3], LoadOp.CLEAR, StoreOp.STORE, this._clearColorTransparentBlack);
            downPass.addTexture(this._bloomTexNames[_i3 - 1], 'bloomTexture');
            this._bloomTexSize.x = this._bloomWidths[_i3 - 1];
            this._bloomTexSize.y = this._bloomHeights[_i3 - 1];
            downPass.setVec4('bloomTexSize', this._bloomTexSize);
            downPass.addQueue(QueueHint.OPAQUE).addFullscreenQuad(bloomMaterial, 1);
          }

          // Upsample passes
          for (var _i4 = iterations; _i4-- > 0;) {
            var upPass = ppl.addRenderPass(this._bloomWidths[_i4], this._bloomHeights[_i4], 'cc-bloom-upsample');
            upPass.addRenderTarget(this._bloomTexNames[_i4], LoadOp.CLEAR, StoreOp.STORE, this._clearColorTransparentBlack);
            upPass.addTexture(this._bloomTexNames[_i4 + 1], 'bloomTexture');
            this._bloomTexSize.x = this._bloomWidths[_i4 + 1];
            this._bloomTexSize.y = this._bloomHeights[_i4 + 1];
            upPass.setVec4('bloomTexSize', this._bloomTexSize);
            upPass.addQueue(QueueHint.OPAQUE).addFullscreenQuad(bloomMaterial, 2);
          }

          // Combine pass
          this._bloomParams.w = settings.bloom.intensity;
          var combinePass = ppl.addRenderPass(width, height, 'cc-bloom-combine');
          combinePass.addRenderTarget(radianceName, LoadOp.LOAD, StoreOp.STORE);
          combinePass.addTexture(this._bloomTexNames[0], 'bloomTexture');
          combinePass.setVec4('bloomParams', this._bloomParams);
          combinePass.addQueue(QueueHint.BLEND).addFullscreenQuad(bloomMaterial, 3);
          if (cameraConfigs.remainingPasses === 0) {
            return addCopyToScreenPass(ppl, pplConfigs, cameraConfigs, radianceName);
          } else {
            return combinePass;
          }
        };
        _proto3._addPass = function _addPass(ppl, width, height, layout, colorName, material, passIndex, loadOp, clearColor, queueHint) {
          if (loadOp === void 0) {
            loadOp = LoadOp.CLEAR;
          }
          if (clearColor === void 0) {
            clearColor = sClearColorTransparentBlack;
          }
          if (queueHint === void 0) {
            queueHint = rendering.QueueHint.OPAQUE;
          }
          var pass = ppl.addRenderPass(width, height, layout);
          pass.addRenderTarget(colorName, loadOp, StoreOp.STORE, clearColor);
          pass.addQueue(queueHint).addFullscreenQuad(material, passIndex);
          return pass;
        };
        _proto3._addMipmapFilterBloomPasses = function _addMipmapFilterBloomPasses(ppl, pplConfigs, cameraConfigs, settings, bloomMaterial, id, width, height, radianceName) {
          // Setup bloom parameters
          this._bloomParams.x = pplConfigs.useFloatOutput ? 1 : 0;
          this._bloomParams.x = 0; // unused
          this._bloomParams.z = settings.bloom.threshold;
          this._bloomParams.w = settings.bloom.intensity;
          var prefilterInfo = this._prefilterTexDesc;

          // Prefilter pass
          var currSamplePass = this._addPass(ppl, prefilterInfo.width, prefilterInfo.height, 'cc-bloom-mipmap-prefilter', prefilterInfo.name, bloomMaterial, 0);
          currSamplePass.addTexture(radianceName, 'mainTexture');
          currSamplePass.setVec4('bloomParams', this._bloomParams);
          var downSampleInfos = this._bloomDownSampleTexDescs;
          // Downsample passes
          for (var i = 0; i < downSampleInfos.length; ++i) {
            var currInfo = downSampleInfos[i];
            var samplerSrc = i === 0 ? prefilterInfo : downSampleInfos[i - 1];
            var samplerSrcName = samplerSrc.name;
            this._bloomTexSize.x = 1 / samplerSrc.width;
            this._bloomTexSize.y = 1 / samplerSrc.height;
            currSamplePass = this._addPass(ppl, currInfo.width, currInfo.height, 'cc-bloom-mipmap-downsample', currInfo.name, bloomMaterial, 1);
            currSamplePass.addTexture(samplerSrcName, 'mainTexture');
            currSamplePass.setVec4('bloomParams', this._bloomTexSize);
          }
          var lastIndex = downSampleInfos.length - 1;
          var upSampleInfos = this._bloomUpSampleTexDescs;
          // Upsample passes
          for (var _i5 = 0; _i5 < upSampleInfos.length; _i5++) {
            var _currInfo = upSampleInfos[_i5];
            var sampleSrc = _i5 === 0 ? downSampleInfos[lastIndex] : upSampleInfos[_i5 - 1];
            var sampleSrcName = sampleSrc.name;
            this._bloomTexSize.x = 1 / sampleSrc.width;
            this._bloomTexSize.y = 1 / sampleSrc.height;
            currSamplePass = this._addPass(ppl, _currInfo.width, _currInfo.height, 'cc-bloom-mipmap-upsample', _currInfo.name, bloomMaterial, 2);
            currSamplePass.addTexture(sampleSrcName, 'mainTexture');
            currSamplePass.addTexture(downSampleInfos[lastIndex - 1 - _i5].name, 'downsampleTexture');
            currSamplePass.setVec4('bloomParams', this._bloomTexSize);
          }

          // Combine pass
          var combinePass = this._addPass(ppl, width, height, 'cc-bloom-mipmap-combine', radianceName, bloomMaterial, 3, LoadOp.LOAD);
          combinePass.addTexture(upSampleInfos[upSampleInfos.length - 1].name, 'bloomTexture');
          combinePass.setVec4('bloomParams', this._bloomParams);
          if (cameraConfigs.remainingPasses === 0) {
            return addCopyToScreenPass(ppl, pplConfigs, cameraConfigs, radianceName);
          } else {
            return combinePass;
          }
        };
        return BuiltinBloomPassBuilder;
      }());
      var BuiltinToneMappingPassBuilder = exports('BuiltinToneMappingPassBuilder', /*#__PURE__*/function () {
        function BuiltinToneMappingPassBuilder() {
          this._colorGradingTexSize = new Vec2(0, 0);
        }
        var _proto4 = BuiltinToneMappingPassBuilder.prototype;
        _proto4.getConfigOrder = function getConfigOrder() {
          return 0;
        };
        _proto4.getRenderOrder = function getRenderOrder() {
          return 300;
        };
        _proto4.configCamera = function configCamera(camera, pplConfigs, cameraConfigs) {
          var settings = cameraConfigs.settings;
          cameraConfigs.enableColorGrading = settings.colorGrading.enabled && !!settings.colorGrading.material && !!settings.colorGrading.colorGradingMap;
          cameraConfigs.enableToneMapping = cameraConfigs.enableHDR // From Half to RGBA8
          || cameraConfigs.enableColorGrading; // Color grading

          if (cameraConfigs.enableToneMapping) {
            ++cameraConfigs.remainingPasses;
          }
        };
        _proto4.windowResize = function windowResize(ppl, pplConfigs, cameraConfigs) {
          if (cameraConfigs.enableColorGrading) {
            assert(!!cameraConfigs.settings.colorGrading.material);
            cameraConfigs.settings.colorGrading.material.setProperty('colorGradingMap', cameraConfigs.settings.colorGrading.colorGradingMap);
          }
        };
        _proto4.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context, prevRenderPass) {
          if (!cameraConfigs.enableToneMapping) {
            return prevRenderPass;
          }
          --cameraConfigs.remainingPasses;
          assert(cameraConfigs.remainingPasses >= 0);
          if (cameraConfigs.remainingPasses === 0) {
            return this._addCopyAndTonemapPass(ppl, pplConfigs, cameraConfigs, cameraConfigs.width, cameraConfigs.height, context.colorName, cameraConfigs.colorName);
          } else {
            var id = cameraConfigs.renderWindowId;
            var ldrColorPrefix = cameraConfigs.enableShadingScale ? "ScaledLdrColor" : "LdrColor";
            var ldrColorName = getPingPongRenderTarget(context.colorName, ldrColorPrefix, id);
            var radianceName = context.colorName;
            context.colorName = ldrColorName;
            return this._addCopyAndTonemapPass(ppl, pplConfigs, cameraConfigs, cameraConfigs.width, cameraConfigs.height, radianceName, ldrColorName);
          }
        };
        _proto4._addCopyAndTonemapPass = function _addCopyAndTonemapPass(ppl, pplConfigs, cameraConfigs, width, height, radianceName, colorName) {
          var pass;
          var settings = cameraConfigs.settings;
          if (cameraConfigs.enableColorGrading) {
            assert(!!settings.colorGrading.material);
            assert(!!settings.colorGrading.colorGradingMap);
            var lutTex = settings.colorGrading.colorGradingMap;
            this._colorGradingTexSize.x = lutTex.width;
            this._colorGradingTexSize.y = lutTex.height;
            var isSquareMap = lutTex.width === lutTex.height;
            if (isSquareMap) {
              pass = ppl.addRenderPass(width, height, 'cc-color-grading-8x8');
            } else {
              pass = ppl.addRenderPass(width, height, 'cc-color-grading-nx1');
            }
            pass.addRenderTarget(colorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
            pass.addTexture(radianceName, 'sceneColorMap');
            pass.setVec2('lutTextureSize', this._colorGradingTexSize);
            pass.setFloat('contribute', settings.colorGrading.contribute);
            pass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(settings.colorGrading.material, isSquareMap ? 1 : 0);
          } else {
            pass = ppl.addRenderPass(width, height, 'cc-tone-mapping');
            pass.addRenderTarget(colorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
            pass.addTexture(radianceName, 'inputTexture');
            if (settings.toneMapping.material) {
              pass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(settings.toneMapping.material, 0);
            } else {
              assert(!!cameraConfigs.copyAndTonemapMaterial);
              pass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(cameraConfigs.copyAndTonemapMaterial, 0);
            }
          }
          return pass;
        };
        return BuiltinToneMappingPassBuilder;
      }());
      var BuiltinFXAAPassBuilder = exports('BuiltinFXAAPassBuilder', /*#__PURE__*/function () {
        function BuiltinFXAAPassBuilder() {
          // FXAA
          this._fxaaParams = new Vec4(0, 0, 0, 0);
        }
        var _proto5 = BuiltinFXAAPassBuilder.prototype;
        _proto5.getConfigOrder = function getConfigOrder() {
          return 0;
        };
        _proto5.getRenderOrder = function getRenderOrder() {
          return 400;
        };
        _proto5.configCamera = function configCamera(camera, pplConfigs, cameraConfigs) {
          cameraConfigs.enableFXAA = cameraConfigs.settings.fxaa.enabled && !!cameraConfigs.settings.fxaa.material;
          if (cameraConfigs.enableFXAA) {
            ++cameraConfigs.remainingPasses;
          }
        };
        _proto5.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context, prevRenderPass) {
          if (!cameraConfigs.enableFXAA) {
            return prevRenderPass;
          }
          --cameraConfigs.remainingPasses;
          assert(cameraConfigs.remainingPasses >= 0);
          var id = cameraConfigs.renderWindowId;
          var ldrColorPrefix = cameraConfigs.enableShadingScale ? "ScaledLdrColor" : "LdrColor";
          var ldrColorName = getPingPongRenderTarget(context.colorName, ldrColorPrefix, id);
          assert(!!cameraConfigs.settings.fxaa.material);
          if (cameraConfigs.remainingPasses === 0) {
            if (cameraConfigs.enableShadingScale) {
              this._addFxaaPass(ppl, pplConfigs, cameraConfigs.settings.fxaa.material, cameraConfigs.width, cameraConfigs.height, context.colorName, ldrColorName);
              return addCopyToScreenPass(ppl, pplConfigs, cameraConfigs, ldrColorName);
            } else {
              assert(cameraConfigs.width === cameraConfigs.nativeWidth);
              assert(cameraConfigs.height === cameraConfigs.nativeHeight);
              return this._addFxaaPass(ppl, pplConfigs, cameraConfigs.settings.fxaa.material, cameraConfigs.width, cameraConfigs.height, context.colorName, cameraConfigs.colorName);
            }
          } else {
            var inputColorName = context.colorName;
            context.colorName = ldrColorName;
            var lastPass = this._addFxaaPass(ppl, pplConfigs, cameraConfigs.settings.fxaa.material, cameraConfigs.width, cameraConfigs.height, inputColorName, ldrColorName);
            return lastPass;
          }
        };
        _proto5._addFxaaPass = function _addFxaaPass(ppl, pplConfigs, fxaaMaterial, width, height, ldrColorName, colorName) {
          this._fxaaParams.x = width;
          this._fxaaParams.y = height;
          this._fxaaParams.z = 1 / width;
          this._fxaaParams.w = 1 / height;
          var pass = ppl.addRenderPass(width, height, 'cc-fxaa');
          pass.addRenderTarget(colorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
          pass.addTexture(ldrColorName, 'sceneColorMap');
          pass.setVec4('texSize', this._fxaaParams);
          pass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(fxaaMaterial, 0);
          return pass;
        };
        return BuiltinFXAAPassBuilder;
      }());
      var BuiltinFsrPassBuilder = exports('BuiltinFsrPassBuilder', /*#__PURE__*/function () {
        function BuiltinFsrPassBuilder() {
          // FSR
          this._fsrParams = new Vec4(0, 0, 0, 0);
          this._fsrTexSize = new Vec4(0, 0, 0, 0);
        }
        var _proto6 = BuiltinFsrPassBuilder.prototype;
        _proto6.getConfigOrder = function getConfigOrder() {
          return 0;
        };
        _proto6.getRenderOrder = function getRenderOrder() {
          return 500;
        };
        _proto6.configCamera = function configCamera(camera, pplConfigs, cameraConfigs) {
          // FSR (Depend on Shading scale)
          cameraConfigs.enableFSR = cameraConfigs.settings.fsr.enabled && !!cameraConfigs.settings.fsr.material && cameraConfigs.enableShadingScale && cameraConfigs.shadingScale < 1.0;
          if (cameraConfigs.enableFSR) {
            ++cameraConfigs.remainingPasses;
          }
        };
        _proto6.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context, prevRenderPass) {
          if (!cameraConfigs.enableFSR) {
            return prevRenderPass;
          }
          --cameraConfigs.remainingPasses;
          var inputColorName = context.colorName;
          var outputColorName = cameraConfigs.remainingPasses === 0 ? cameraConfigs.colorName : getPingPongRenderTarget(context.colorName, 'UiColor', cameraConfigs.renderWindowId);
          context.colorName = outputColorName;
          assert(!!cameraConfigs.settings.fsr.material);
          return this._addFsrPass(ppl, pplConfigs, cameraConfigs, cameraConfigs.settings, cameraConfigs.settings.fsr.material, cameraConfigs.renderWindowId, cameraConfigs.width, cameraConfigs.height, inputColorName, cameraConfigs.nativeWidth, cameraConfigs.nativeHeight, outputColorName);
        };
        _proto6._addFsrPass = function _addFsrPass(ppl, pplConfigs, cameraConfigs, settings, fsrMaterial, id, width, height, inputColorName, nativeWidth, nativeHeight, outputColorName) {
          this._fsrTexSize.x = width;
          this._fsrTexSize.y = height;
          this._fsrTexSize.z = nativeWidth;
          this._fsrTexSize.w = nativeHeight;
          this._fsrParams.x = clamp(1.0 - settings.fsr.sharpness, 0.02, 0.98);
          var uiColorPrefix = 'UiColor';
          var fsrColorName = getPingPongRenderTarget(outputColorName, uiColorPrefix, id);
          var easuPass = ppl.addRenderPass(nativeWidth, nativeHeight, 'cc-fsr-easu');
          easuPass.addRenderTarget(fsrColorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
          easuPass.addTexture(inputColorName, 'outputResultMap');
          easuPass.setVec4('fsrTexSize', this._fsrTexSize);
          easuPass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(fsrMaterial, 0);
          var rcasPass = ppl.addRenderPass(nativeWidth, nativeHeight, 'cc-fsr-rcas');
          rcasPass.addRenderTarget(outputColorName, LoadOp.CLEAR, StoreOp.STORE, sClearColorTransparentBlack);
          rcasPass.addTexture(fsrColorName, 'outputResultMap');
          rcasPass.setVec4('fsrTexSize', this._fsrTexSize);
          rcasPass.setVec4('fsrParams', this._fsrParams);
          rcasPass.addQueue(rendering.QueueHint.OPAQUE).addFullscreenQuad(fsrMaterial, 1);
          return rcasPass;
        };
        return BuiltinFsrPassBuilder;
      }());
      var BuiltinUiPassBuilder = exports('BuiltinUiPassBuilder', /*#__PURE__*/function () {
        function BuiltinUiPassBuilder() {}
        var _proto7 = BuiltinUiPassBuilder.prototype;
        _proto7.getConfigOrder = function getConfigOrder() {
          return 0;
        };
        _proto7.getRenderOrder = function getRenderOrder() {
          return 1000;
        };
        _proto7.setup = function setup(ppl, pplConfigs, cameraConfigs, camera, context, prevRenderPass) {
          assert(!!prevRenderPass);
          var flags = rendering.SceneFlags.UI;
          if (cameraConfigs.enableProfiler) {
            flags |= rendering.SceneFlags.PROFILER;
            prevRenderPass.showStatistics = true;
          }
          prevRenderPass.addQueue(rendering.QueueHint.BLEND, 'default', 'default').addScene(camera, flags);
          return prevRenderPass;
        };
        return BuiltinUiPassBuilder;
      }());
      if (rendering) {
        var _QueueHint = rendering.QueueHint,
          SceneFlags = rendering.SceneFlags;
        var BuiltinPipelineBuilder = /*#__PURE__*/function () {
          function BuiltinPipelineBuilder() {
            this._pipelineEvent = cclegacy.director.root.pipelineEvent;
            this._forwardPass = new BuiltinForwardPassBuilder();
            this._bloomPass = new BuiltinBloomPassBuilder();
            this._toneMappingPass = new BuiltinToneMappingPassBuilder();
            this._fxaaPass = new BuiltinFXAAPassBuilder();
            this._fsrPass = new BuiltinFsrPassBuilder();
            this._uiPass = new BuiltinUiPassBuilder();
            // Internal cached resources
            this._clearColor = new Color(0, 0, 0, 1);
            this._viewport = new Viewport();
            this._configs = new PipelineConfigs();
            this._cameraConfigs = new CameraConfigs();
            // Materials
            this._copyAndTonemapMaterial = new Material();
            // Internal States
            this._initialized = false;
            // TODO(zhouzhenglong): Make default effect asset loading earlier and remove this flag
            this._passBuilders = [];
          }
          var _proto8 = BuiltinPipelineBuilder.prototype;
          _proto8._setupPipelinePreview = function _setupPipelinePreview(camera, cameraConfigs) {
            var isEditorView = camera.cameraUsage === CameraUsage.SCENE_VIEW || camera.cameraUsage === CameraUsage.PREVIEW;
            if (isEditorView) {
              var editorSettings = rendering.getEditorPipelineSettings();
              if (editorSettings) {
                cameraConfigs.settings = editorSettings;
              } else {
                cameraConfigs.settings = defaultSettings;
              }
            } else {
              if (camera.pipelineSettings) {
                cameraConfigs.settings = camera.pipelineSettings;
              } else {
                cameraConfigs.settings = defaultSettings;
              }
            }
          };
          _proto8._preparePipelinePasses = function _preparePipelinePasses(cameraConfigs) {
            var passBuilders = this._passBuilders;
            passBuilders.length = 0;
            var settings = cameraConfigs.settings;
            if (settings._passes) {
              for (var _iterator10 = _createForOfIteratorHelperLoose(settings._passes), _step10; !(_step10 = _iterator10()).done;) {
                var pass = _step10.value;
                passBuilders.push(pass);
              }
              assert(passBuilders.length === settings._passes.length);
            }
            passBuilders.push(this._forwardPass);
            if (settings.bloom.enabled) {
              passBuilders.push(this._bloomPass);
            }
            passBuilders.push(this._toneMappingPass);
            if (settings.fxaa.enabled) {
              passBuilders.push(this._fxaaPass);
            }
            if (settings.fsr.enabled) {
              passBuilders.push(this._fsrPass);
            }
            passBuilders.push(this._uiPass);
          };
          _proto8._setupBuiltinCameraConfigs = function _setupBuiltinCameraConfigs(ppl, camera, pipelineConfigs, cameraConfigs) {
            var window = camera.window;
            var isMainGameWindow = camera.cameraUsage === CameraUsage.GAME && !!window.swapchain;
            var isGameView = isMainGameWindow || camera.cameraUsage === CameraUsage.GAME_VIEW;

            // Window
            cameraConfigs.isMainGameWindow = isMainGameWindow;
            cameraConfigs.renderWindowId = window.renderWindowId;

            // Camera
            cameraConfigs.colorName = window.colorName;
            cameraConfigs.depthStencilName = window.depthStencilName;

            // Pipeline
            cameraConfigs.enableFullPipeline = (camera.visibility & Layers.Enum.DEFAULT) !== 0;
            cameraConfigs.enableProfiler = ppl.profiler && isGameView;
            cameraConfigs.remainingPasses = 0;

            // Shading scale
            cameraConfigs.shadingScale = cameraConfigs.settings.shadingScale;
            cameraConfigs.enableShadingScale = cameraConfigs.settings.enableShadingScale && cameraConfigs.shadingScale !== 1.0;
            cameraConfigs.nativeWidth = Math.max(Math.floor(window.width), 1);
            cameraConfigs.nativeHeight = Math.max(Math.floor(window.height), 1);
            cameraConfigs.width = cameraConfigs.enableShadingScale ? Math.max(Math.floor(cameraConfigs.nativeWidth * cameraConfigs.shadingScale), 1) : cameraConfigs.nativeWidth;
            cameraConfigs.height = cameraConfigs.enableShadingScale ? Math.max(Math.floor(cameraConfigs.nativeHeight * cameraConfigs.shadingScale), 1) : cameraConfigs.nativeHeight;

            // Radiance
            cameraConfigs.enableHDR = cameraConfigs.enableFullPipeline && pipelineConfigs.useFloatOutput;
            cameraConfigs.radianceFormat = cameraConfigs.enableHDR ? gfx.Format.RGBA16F : gfx.Format.RGBA8;

            // Tone Mapping
            cameraConfigs.copyAndTonemapMaterial = this._copyAndTonemapMaterial;

            // Depth
            cameraConfigs.enableStoreSceneDepth = false;
          };
          _proto8._setupCameraConfigs = function _setupCameraConfigs(ppl, camera, pipelineConfigs, cameraConfigs) {
            this._setupPipelinePreview(camera, cameraConfigs);
            this._preparePipelinePasses(cameraConfigs);
            sortPipelinePassBuildersByConfigOrder(this._passBuilders);
            this._setupBuiltinCameraConfigs(ppl, camera, pipelineConfigs, cameraConfigs);
            for (var _iterator11 = _createForOfIteratorHelperLoose(this._passBuilders), _step11; !(_step11 = _iterator11()).done;) {
              var builder = _step11.value;
              if (builder.configCamera) {
                builder.configCamera(camera, pipelineConfigs, cameraConfigs);
              }
            }
          }

          // ----------------------------------------------------------------
          // Interface
          // ----------------------------------------------------------------
          ;

          _proto8.windowResize = function windowResize(ppl, window, camera, nativeWidth, nativeHeight) {
            setupPipelineConfigs(ppl, this._configs);
            this._setupCameraConfigs(ppl, camera, this._configs, this._cameraConfigs);

            // Render Window (UI)
            var id = window.renderWindowId;
            ppl.addRenderWindow(this._cameraConfigs.colorName, Format.RGBA8, nativeWidth, nativeHeight, window, this._cameraConfigs.depthStencilName);
            var width = this._cameraConfigs.width;
            var height = this._cameraConfigs.height;
            if (this._cameraConfigs.enableShadingScale) {
              ppl.addDepthStencil("ScaledSceneDepth_" + id, Format.DEPTH_STENCIL, width, height);
              ppl.addRenderTarget("ScaledRadiance0_" + id, this._cameraConfigs.radianceFormat, width, height);
              ppl.addRenderTarget("ScaledRadiance1_" + id, this._cameraConfigs.radianceFormat, width, height);
              ppl.addRenderTarget("ScaledLdrColor0_" + id, Format.RGBA8, width, height);
              ppl.addRenderTarget("ScaledLdrColor1_" + id, Format.RGBA8, width, height);
            } else {
              ppl.addDepthStencil("SceneDepth_" + id, Format.DEPTH_STENCIL, width, height);
              ppl.addRenderTarget("Radiance0_" + id, this._cameraConfigs.radianceFormat, width, height);
              ppl.addRenderTarget("Radiance1_" + id, this._cameraConfigs.radianceFormat, width, height);
              ppl.addRenderTarget("LdrColor0_" + id, Format.RGBA8, width, height);
              ppl.addRenderTarget("LdrColor1_" + id, Format.RGBA8, width, height);
            }
            ppl.addRenderTarget("UiColor0_" + id, Format.RGBA8, nativeWidth, nativeHeight);
            ppl.addRenderTarget("UiColor1_" + id, Format.RGBA8, nativeWidth, nativeHeight);
            for (var _iterator12 = _createForOfIteratorHelperLoose(this._passBuilders), _step12; !(_step12 = _iterator12()).done;) {
              var builder = _step12.value;
              if (builder.windowResize) {
                builder.windowResize(ppl, this._configs, this._cameraConfigs, window, camera, nativeWidth, nativeHeight);
              }
            }
          };
          _proto8.setup = function setup(cameras, ppl) {
            // TODO(zhouzhenglong): Make default effect asset loading earlier and remove _initMaterials
            if (this._initMaterials(ppl)) {
              return;
            }

            // Render cameras
            // log(`==================== One Frame ====================`);
            for (var _iterator13 = _createForOfIteratorHelperLoose(cameras), _step13; !(_step13 = _iterator13()).done;) {
              var camera = _step13.value;
              // Skip invalid camera
              if (!camera.scene || !camera.window) {
                continue;
              }
              // Setup camera configs
              this._setupCameraConfigs(ppl, camera, this._configs, this._cameraConfigs);
              // log(`Setup camera: ${camera.node!.name}, window: ${camera.window.renderWindowId}, isFull: ${this._cameraConfigs.enableFullPipeline}, `
              //     + `size: ${camera.window.width}x${camera.window.height}`);

              this._pipelineEvent.emit(PipelineEventType.RENDER_CAMERA_BEGIN, camera);

              // Build pipeline
              if (this._cameraConfigs.enableFullPipeline) {
                this._buildForwardPipeline(ppl, camera, camera.scene, this._passBuilders);
              } else {
                this._buildSimplePipeline(ppl, camera);
              }
              this._pipelineEvent.emit(PipelineEventType.RENDER_CAMERA_END, camera);
            }
          }
          // ----------------------------------------------------------------
          // Pipelines
          // ----------------------------------------------------------------
          ;

          _proto8._buildSimplePipeline = function _buildSimplePipeline(ppl, camera) {
            var width = Math.max(Math.floor(camera.window.width), 1);
            var height = Math.max(Math.floor(camera.window.height), 1);
            var colorName = this._cameraConfigs.colorName;
            var depthStencilName = this._cameraConfigs.depthStencilName;
            var viewport = camera.viewport; // Reduce C++/TS interop
            this._viewport.left = Math.round(viewport.x * width);
            this._viewport.top = Math.round(viewport.y * height);
            // Here we must use camera.viewport.width instead of camera.viewport.z, which
            // is undefined on native platform. The same as camera.viewport.height.
            this._viewport.width = Math.max(Math.round(viewport.width * width), 1);
            this._viewport.height = Math.max(Math.round(viewport.height * height), 1);
            var clearColor = camera.clearColor; // Reduce C++/TS interop
            this._clearColor.x = clearColor.x;
            this._clearColor.y = clearColor.y;
            this._clearColor.z = clearColor.z;
            this._clearColor.w = clearColor.w;
            var pass = ppl.addRenderPass(width, height, 'default');

            // bind output render target
            if (forwardNeedClearColor(camera)) {
              pass.addRenderTarget(colorName, LoadOp.CLEAR, StoreOp.STORE, this._clearColor);
            } else {
              pass.addRenderTarget(colorName, LoadOp.LOAD, StoreOp.STORE);
            }

            // bind depth stencil buffer
            if (camera.clearFlag & ClearFlagBit.DEPTH_STENCIL) {
              pass.addDepthStencil(depthStencilName, LoadOp.CLEAR, StoreOp.DISCARD, camera.clearDepth, camera.clearStencil, camera.clearFlag & ClearFlagBit.DEPTH_STENCIL);
            } else {
              pass.addDepthStencil(depthStencilName, LoadOp.LOAD, StoreOp.DISCARD);
            }
            pass.setViewport(this._viewport);

            // The opaque queue is used for Reflection probe preview
            pass.addQueue(_QueueHint.OPAQUE).addScene(camera, SceneFlags.OPAQUE);

            // The blend queue is used for UI and Gizmos
            var flags = SceneFlags.BLEND | SceneFlags.UI;
            if (this._cameraConfigs.enableProfiler) {
              flags |= SceneFlags.PROFILER;
              pass.showStatistics = true;
            }
            pass.addQueue(_QueueHint.BLEND).addScene(camera, flags);
          };
          _proto8._buildForwardPipeline = function _buildForwardPipeline(ppl, camera, scene, passBuilders) {
            sortPipelinePassBuildersByRenderOrder(passBuilders);
            var context = {
              colorName: '',
              depthStencilName: ''
            };
            var lastPass = undefined;
            for (var _iterator14 = _createForOfIteratorHelperLoose(passBuilders), _step14; !(_step14 = _iterator14()).done;) {
              var builder = _step14.value;
              if (builder.setup) {
                lastPass = builder.setup(ppl, this._configs, this._cameraConfigs, camera, context, lastPass);
              }
            }
            assert(this._cameraConfigs.remainingPasses === 0);
          };
          _proto8._initMaterials = function _initMaterials(ppl) {
            if (this._initialized) {
              return 0;
            }
            setupPipelineConfigs(ppl, this._configs);

            // When add new effect asset, please add its uuid to the dependentAssets in cc.config.json.
            this._copyAndTonemapMaterial._uuid = "builtin-pipeline-tone-mapping-material";
            this._copyAndTonemapMaterial.initialize({
              effectName: 'pipeline/post-process/tone-mapping'
            });
            if (this._copyAndTonemapMaterial.effectAsset) {
              this._initialized = true;
            }
            return this._initialized ? 0 : 1;
          };
          return BuiltinPipelineBuilder;
        }();
        rendering.setCustomPipeline('Builtin', new BuiltinPipelineBuilder());
      } // if (rendering)
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/internal", ['./builtin-pipeline-settings.ts', './builtin-pipeline-types.ts', './builtin-pipeline.ts'], function () {
  return {
    setters: [null, null, null],
    execute: function () {}
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/internal', 'chunks:///_virtual/internal'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL2ZpbGU6L0M6L1Byb2dyYW1EYXRhL2NvY29zL2VkaXRvcnMvQ3JlYXRvci8zLjguOC9yZXNvdXJjZXMvcmVzb3VyY2VzLzNkL2VuZ2luZS9lZGl0b3IvYXNzZXRzL2RlZmF1bHRfcmVuZGVycGlwZWxpbmUvZmlsZTovQzovUHJvZ3JhbURhdGEvY29jb3MvZWRpdG9ycy9DcmVhdG9yLzMuOC44L3Jlc291cmNlcy9yZXNvdXJjZXMvM2QvZW5naW5lL2VkaXRvci9hc3NldHMvZGVmYXVsdF9yZW5kZXJwaXBlbGluZS9idWlsdGluLXBpcGVsaW5lLXNldHRpbmdzLnRzIiwiLi4vZmlsZTovQzovUHJvZ3JhbURhdGEvY29jb3MvZWRpdG9ycy9DcmVhdG9yLzMuOC44L3Jlc291cmNlcy9yZXNvdXJjZXMvM2QvZW5naW5lL2VkaXRvci9hc3NldHMvZGVmYXVsdF9yZW5kZXJwaXBlbGluZS9maWxlOi9DOi9Qcm9ncmFtRGF0YS9jb2Nvcy9lZGl0b3JzL0NyZWF0b3IvMy44LjgvcmVzb3VyY2VzL3Jlc291cmNlcy8zZC9lbmdpbmUvZWRpdG9yL2Fzc2V0cy9kZWZhdWx0X3JlbmRlcnBpcGVsaW5lL2J1aWx0aW4tcGlwZWxpbmUtdHlwZXMudHMiLCIuLi9maWxlOi9DOi9Qcm9ncmFtRGF0YS9jb2Nvcy9lZGl0b3JzL0NyZWF0b3IvMy44LjgvcmVzb3VyY2VzL3Jlc291cmNlcy8zZC9lbmdpbmUvZWRpdG9yL2Fzc2V0cy9kZWZhdWx0X3JlbmRlcnBpcGVsaW5lL2ZpbGU6L0M6L1Byb2dyYW1EYXRhL2NvY29zL2VkaXRvcnMvQ3JlYXRvci8zLjguOC9yZXNvdXJjZXMvcmVzb3VyY2VzLzNkL2VuZ2luZS9lZGl0b3IvYXNzZXRzL2RlZmF1bHRfcmVuZGVycGlwZWxpbmUvYnVpbHRpbi1waXBlbGluZS50cyJdLCJuYW1lcyI6WyJjY2NsYXNzIiwiX2RlY29yYXRvciIsImRpc2FsbG93TXVsdGlwbGUiLCJleGVjdXRlSW5FZGl0TW9kZSIsIm1lbnUiLCJwcm9wZXJ0eSIsInJlcXVpcmVDb21wb25lbnQiLCJ0eXBlIiwiQnVpbHRpblBpcGVsaW5lU2V0dGluZ3MiLCJfZGVjIiwiX2RlYzIiLCJfZGVjMyIsIkNhbWVyYSIsIl9kZWM0IiwiQ0NCb29sZWFuIiwiX2RlYzUiLCJkaXNwbGF5TmFtZSIsIl9kZWM2IiwiZ3JvdXAiLCJpZCIsIm5hbWUiLCJfZGVjNyIsInN0eWxlIiwiQ0NJbnRlZ2VyIiwicmFuZ2UiLCJfZGVjOCIsIl9kZWM5IiwidG9vbHRpcCIsIkNDRmxvYXQiLCJzbGlkZSIsIl9kZWMxMCIsIl9kZWMxMSIsIkJsb29tVHlwZSIsIl9kZWMxMiIsIl9kZWMxMyIsIk1hdGVyaWFsIiwiX2RlYzE0IiwiX2RlYzE1IiwiX2RlYzE2IiwiX2RlYzE3IiwibWluIiwiX2RlYzE4IiwiX2RlYzE5IiwiX2RlYzIwIiwiX2RlYzIxIiwiX2RlYzIyIiwiX2RlYzIzIiwiVGV4dHVyZTJEIiwiX2RlYzI0IiwiX2RlYzI1IiwiX2RlYzI2IiwiX2RlYzI3IiwiX2RlYzI4IiwiX2RlYzI5IiwiX2NsYXNzIiwiX2NsYXNzMiIsIl9Db21wb25lbnQiLCJfaW5oZXJpdHNMb29zZSIsIl90aGlzIiwiX2xlbiIsImFyZ3VtZW50cyIsImxlbmd0aCIsImFyZ3MiLCJBcnJheSIsIl9rZXkiLCJjYWxsIiwiYXBwbHkiLCJjb25jYXQiLCJfaW5pdGlhbGl6ZXJEZWZpbmVQcm9wZXJ0eSIsIl9kZXNjcmlwdG9yIiwiX2Fzc2VydFRoaXNJbml0aWFsaXplZCIsIl9kZXNjcmlwdG9yMiIsIl9wcm90byIsInByb3RvdHlwZSIsImdldFBpcGVsaW5lU2V0dGluZ3MiLCJfc2V0dGluZ3MiLCJvbkVuYWJsZSIsImZpbGxSZXF1aXJlZFBpcGVsaW5lU2V0dGluZ3MiLCJjYW1lcmFDb21wb25lbnQiLCJnZXRDb21wb25lbnQiLCJjYW1lcmEiLCJwaXBlbGluZVNldHRpbmdzIiwib25EaXNhYmxlIiwiX3RyeUVuYWJsZUVkaXRvclByZXZpZXciLCJyZW5kZXJpbmciLCJ1bmRlZmluZWQiLCJfZWRpdG9yUHJldmlldyIsInNldEVkaXRvclBpcGVsaW5lU2V0dGluZ3MiLCJfZGlzYWJsZUVkaXRvclByZXZpZXciLCJjdXJyZW50IiwiZ2V0RWRpdG9yUGlwZWxpbmVTZXR0aW5ncyIsIl9jcmVhdGVDbGFzcyIsImtleSIsImdldCIsInNldCIsInYiLCJtc2FhIiwiZW5hYmxlZCIsInZhbHVlIiwic2FtcGxlQ291bnQiLCJNYXRoIiwicG93IiwiY2VpbCIsImxvZzIiLCJtYXgiLCJlbmFibGVTaGFkaW5nU2NhbGUiLCJzaGFkaW5nU2NhbGUiLCJibG9vbSIsImthd2FzZUZpbHRlck1hdGVyaWFsIiwibWlwbWFwRmlsdGVyTWF0ZXJpYWwiLCJlbmFibGVBbHBoYU1hc2siLCJpdGVyYXRpb25zIiwidGhyZXNob2xkIiwiaW50ZW5zaXR5IiwiY29sb3JHcmFkaW5nIiwibWF0ZXJpYWwiLCJjb250cmlidXRlIiwiY29sb3JHcmFkaW5nTWFwIiwidmFsIiwiZnhhYSIsImZzciIsInNoYXJwbmVzcyIsInRvbmVNYXBwaW5nIiwiQ29tcG9uZW50IiwiX2FwcGx5RGVjb3JhdGVkRGVzY3JpcHRvciIsImNvbmZpZ3VyYWJsZSIsImVudW1lcmFibGUiLCJ3cml0YWJsZSIsImluaXRpYWxpemVyIiwibWFrZVBpcGVsaW5lU2V0dGluZ3MiLCJPYmplY3QiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJfUkYiLCJwb3AiLCJTYW1wbGVDb3VudCIsImdmeCIsIm1ha2VNU0FBIiwiWDQiLCJmaWxsUmVxdWlyZWRNU0FBIiwibWFrZUhCQU8iLCJyYWRpdXNTY2FsZSIsImFuZ2xlQmlhc0RlZ3JlZSIsImJsdXJTaGFycG5lc3MiLCJhb1NhdHVyYXRpb24iLCJuZWVkQmx1ciIsImZpbGxSZXF1aXJlZEhCQU8iLCJjY2VudW0iLCJtYWtlQmxvb20iLCJLYXdhc2VEdWFsRmlsdGVyIiwiZmlsbFJlcXVpcmVkQmxvb20iLCJtYWtlQ29sb3JHcmFkaW5nIiwiZmlsbFJlcXVpcmVkQ29sb3JHcmFkaW5nIiwibWFrZUZTUiIsImZpbGxSZXF1aXJlZEZTUiIsIm1ha2VGWEFBIiwiZmlsbFJlcXVpcmVkRlhBQSIsIm1ha2VUb25lTWFwcGluZyIsImZpbGxSZXF1aXJlZFRvbmVNYXBwaW5nIiwiQUFCQiIsImdlb21ldHJ5IiwiU3BoZXJlIiwiaW50ZXJzZWN0IiwiQ2xlYXJGbGFnQml0IiwiQ29sb3IiLCJGb3JtYXQiLCJGb3JtYXRGZWF0dXJlQml0IiwiTG9hZE9wIiwiU3RvcmVPcCIsIlRleHR1cmVUeXBlIiwiVmlld3BvcnQiLCJzY2VuZSIsInJlbmRlcmVyIiwiQ2FtZXJhVXNhZ2UiLCJDU01MZXZlbCIsIkxpZ2h0VHlwZSIsImZvcndhcmROZWVkQ2xlYXJDb2xvciIsImNsZWFyRmxhZyIsIkNPTE9SIiwiU1RFTkNJTCIsImdldENzbU1haW5MaWdodFZpZXdwb3J0IiwibGlnaHQiLCJ3IiwiaCIsImxldmVsIiwidnAiLCJzY3JlZW5TcGFjZVNpZ25ZIiwic2hhZG93Rml4ZWRBcmVhIiwiY3NtTGV2ZWwiLCJMRVZFTF8xIiwibGVmdCIsInRvcCIsIndpZHRoIiwidHJ1bmMiLCJoZWlnaHQiLCJmbG9vciIsIlBpcGVsaW5lQ29uZmlncyIsImlzV2ViIiwiaXNXZWJHTDEiLCJpc1dlYkdMMiIsImlzV2ViR1BVIiwiaXNNb2JpbGUiLCJpc0hEUiIsInVzZUZsb2F0T3V0cHV0IiwidG9uZU1hcHBpbmdUeXBlIiwic2hhZG93RW5hYmxlZCIsInNoYWRvd01hcEZvcm1hdCIsIlIzMkYiLCJzaGFkb3dNYXBTaXplIiwiVmVjMiIsInVzZVBsYW5hclNoYWRvdyIsInN1cHBvcnREZXB0aFNhbXBsZSIsIm1vYmlsZU1heFNwb3RMaWdodFNoYWRvd01hcHMiLCJwbGF0Zm9ybSIsIlZlYzQiLCJzZXR1cFBpcGVsaW5lQ29uZmlncyIsInBwbCIsImNvbmZpZ3MiLCJzYW1wbGVGZWF0dXJlIiwiU0FNUExFRF9URVhUVVJFIiwiTElORUFSX0ZJTFRFUiIsImRldmljZSIsInN5cyIsImlzTmF0aXZlIiwiZ2Z4QVBJIiwiQVBJIiwiV0VCR0wiLCJXRUJHTDIiLCJXRUJHUFUiLCJwaXBlbGluZVNjZW5lRGF0YSIsImdldE1hY3JvQm9vbCIsInBvc3RTZXR0aW5ncyIsInNoYWRvd0luZm8iLCJzaGFkb3dzIiwicGlwZWxpbmUiLCJzdXBwb3J0c1IzMkZsb2F0VGV4dHVyZSIsIlJHQkE4Iiwic2l6ZSIsIlNoYWRvd1R5cGUiLCJQbGFuYXIiLCJjYXBhYmlsaXRpZXMiLCJnZXRGb3JtYXRGZWF0dXJlcyIsIkRFUFRIX1NURU5DSUwiLCJ4IiwiY2xpcFNwYWNlU2lnblkiLCJkZWZhdWx0U2V0dGluZ3MiLCJDYW1lcmFDb25maWdzIiwic2V0dGluZ3MiLCJpc01haW5HYW1lV2luZG93IiwicmVuZGVyV2luZG93SWQiLCJjb2xvck5hbWUiLCJkZXB0aFN0ZW5jaWxOYW1lIiwiZW5hYmxlRnVsbFBpcGVsaW5lIiwiZW5hYmxlUHJvZmlsZXIiLCJyZW1haW5pbmdQYXNzZXMiLCJuYXRpdmVXaWR0aCIsIm5hdGl2ZUhlaWdodCIsImVuYWJsZUhEUiIsInJhZGlhbmNlRm9ybWF0IiwiY29weUFuZFRvbmVtYXBNYXRlcmlhbCIsImVuYWJsZVN0b3JlU2NlbmVEZXB0aCIsInNDbGVhckNvbG9yVHJhbnNwYXJlbnRCbGFjayIsInNvcnRQaXBlbGluZVBhc3NCdWlsZGVyc0J5Q29uZmlnT3JkZXIiLCJwYXNzQnVpbGRlcnMiLCJzb3J0IiwiYSIsImIiLCJnZXRDb25maWdPcmRlciIsInNvcnRQaXBlbGluZVBhc3NCdWlsZGVyc0J5UmVuZGVyT3JkZXIiLCJnZXRSZW5kZXJPcmRlciIsImFkZENvcHlUb1NjcmVlblBhc3MiLCJwcGxDb25maWdzIiwiY2FtZXJhQ29uZmlncyIsImlucHV0IiwiYXNzZXJ0IiwicGFzcyIsImFkZFJlbmRlclBhc3MiLCJhZGRSZW5kZXJUYXJnZXQiLCJDTEVBUiIsIlNUT1JFIiwiYWRkVGV4dHVyZSIsImFkZFF1ZXVlIiwiUXVldWVIaW50IiwiT1BBUVVFIiwiYWRkRnVsbHNjcmVlblF1YWQiLCJnZXRQaW5nUG9uZ1JlbmRlclRhcmdldCIsInByZXZOYW1lIiwicHJlZml4Iiwic3RhcnRzV2l0aCIsIk51bWJlciIsImNoYXJBdCIsIkZvcndhcmRMaWdodGluZyIsImxpZ2h0cyIsInNoYWRvd0VuYWJsZWRTcG90TGlnaHRzIiwiX3NwaGVyZSIsImNyZWF0ZSIsIl9ib3VuZGluZ0JveCIsIl9yYW5nZWREaXJMaWdodEJvdW5kaW5nQm94IiwiY3VsbExpZ2h0cyIsImZydXN0dW0iLCJjYW1lcmFQb3MiLCJfaXRlcmF0b3IiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlckxvb3NlIiwic3BvdExpZ2h0cyIsIl9zdGVwIiwiZG9uZSIsImJha2VkIiwicG9zaXRpb24iLCJ5IiwieiIsInNwaGVyZUZydXN0dW0iLCJwdXNoIiwiX2l0ZXJhdG9yMiIsInNwaGVyZUxpZ2h0cyIsIl9zdGVwMiIsIl9pdGVyYXRvcjMiLCJwb2ludExpZ2h0cyIsIl9zdGVwMyIsIl9pdGVyYXRvcjQiLCJyYW5nZWREaXJMaWdodHMiLCJfc3RlcDQiLCJ0cmFuc2Zvcm0iLCJub2RlIiwiZ2V0V29ybGRNYXRyaXgiLCJhYWJiRnJ1c3R1bSIsImxocyIsInJocyIsIlZlYzMiLCJzcXVhcmVkRGlzdGFuY2UiLCJfYWRkTGlnaHRRdWV1ZXMiLCJfaXRlcmF0b3I1IiwiX3N0ZXA1IiwicXVldWUiLCJCTEVORCIsIlNQSEVSRSIsIlNQT1QiLCJQT0lOVCIsIlJBTkdFRF9ESVJFQ1RJT05BTCIsImFkZFNjZW5lIiwiU2NlbmVGbGFncyIsImFkZFNwb3RsaWdodFNoYWRvd1Bhc3NlcyIsIm1heE51bVNoYWRvd01hcHMiLCJpIiwiX2l0ZXJhdG9yNiIsIl9zdGVwNiIsInNoYWRvd1Bhc3MiLCJhZGREZXB0aFN0ZW5jaWwiLCJESVNDQVJEIiwiTk9ORSIsIk1BU0siLCJTSEFET1dfQ0FTVEVSIiwidXNlTGlnaHRGcnVzdHVtIiwiYWRkTGlnaHRRdWV1ZXMiLCJfaXRlcmF0b3I3IiwiX3N0ZXA3IiwiYWRkTGlnaHRQYXNzZXMiLCJkZXB0aFN0ZW5jaWxTdG9yZU9wIiwidmlld3BvcnQiLCJjb3VudCIsIl9pdGVyYXRvcjgiLCJfc3RlcDgiLCJzdG9yZU9wIiwic2V0Vmlld3BvcnQiLCJMT0FEIiwiaXNNdWx0aXBsZUxpZ2h0UGFzc2VzTmVlZGVkIiwiQnVpbHRpbkZvcndhcmRQYXNzQnVpbGRlciIsImZvcndhcmRMaWdodGluZyIsIl92aWV3cG9ydCIsIl9jbGVhckNvbG9yIiwiX3JlZmxlY3Rpb25Qcm9iZUNsZWFyQ29sb3IiLCJfcHJvdG8yIiwiQ29uZmlnT3JkZXIiLCJSZW5kZXJPcmRlciIsImNvbmZpZ0NhbWVyYSIsInBpcGVsaW5lQ29uZmlncyIsImVuYWJsZU1haW5MaWdodFNoYWRvd01hcCIsIm1haW5MaWdodCIsImVuYWJsZU1haW5MaWdodFBsYW5hclNoYWRvd01hcCIsImVuYWJsZVBsYW5hclJlZmxlY3Rpb25Qcm9iZSIsImNhbWVyYVVzYWdlIiwiU0NFTkVfVklFVyIsIkdBTUVfVklFVyIsImVuYWJsZU1TQUEiLCJtYWNybyIsIkVOQUJMRV9XRUJHTF9BTlRJQUxJQVMiLCJFTkFCTEVfVFJBTlNQQVJFTlRfQ0FOVkFTIiwiZW5hYmxlU2luZ2xlRm9yd2FyZFBhc3MiLCJ3aW5kb3dSZXNpemUiLCJ3aW5kb3ciLCJSZXNvdXJjZUZsYWdzIiwiUmVzb3VyY2VSZXNpZGVuY3kiLCJURVgyRCIsIkNPTE9SX0FUVEFDSE1FTlQiLCJNRU1PUllMRVNTIiwiREVQVEhfU1RFTkNJTF9BVFRBQ0hNRU5UIiwic2V0dXAiLCJjb250ZXh0Iiwic2V0VmVjNCIsIl9hZGRDYXNjYWRlZFNoYWRvd01hcFBhc3MiLCJfdHJ5QWRkUmVmbGVjdGlvblByb2JlUGFzc2VzIiwiX2FkZEZvcndhcmRSYWRpYW5jZVBhc3NlcyIsInNoYWRvd1NpemUiLCJjc21TdXBwb3J0ZWQiLCJyZWZsZWN0aW9uUHJvYmVNYW5hZ2VyIiwiY2NsZWdhY3kiLCJpbnRlcm5hbCIsInByb2JlcyIsImdldFByb2JlcyIsIm1heFByb2JlQ291bnQiLCJwcm9iZUlEIiwiX2l0ZXJhdG9yOSIsIl9zdGVwOSIsInByb2JlIiwibmVlZFJlbmRlciIsImFyZWEiLCJyZW5kZXJBcmVhIiwicHJvYmVUeXBlIiwiUHJvYmVUeXBlIiwiUExBTkFSIiwicmVhbHRpbWVQbGFuYXJUZXh0dXJlIiwiYWRkUmVuZGVyV2luZG93IiwicHJvYmVQYXNzIiwiX2J1aWxkUmVmbGVjdGlvblByb2JlUGFzcyIsImNvbG9yU3RvcmVPcCIsImNsZWFyQ29sb3IiLCJwYWNrUkdCRSIsImNsZWFyRGVwdGgiLCJjbGVhclN0ZW5jaWwiLCJSRUZMRUNUSU9OX1BST0JFIiwiZGlzYWJsZU1TQUEiLCJyb3VuZCIsIl9hZGRGb3J3YXJkU2luZ2xlUmFkaWFuY2VQYXNzIiwiX2FkZEZvcndhcmRNdWx0aXBsZVJhZGlhbmNlUGFzc2VzIiwiX2FkZFBsYW5hclNoYWRvd1F1ZXVlIiwic2NlbmVGbGFncyIsImdlb21ldHJ5UmVuZGVyZXIiLCJHRU9NRVRSWSIsIm1zYWFSYWRpYW5jZU5hbWUiLCJtc2FhRGVwdGhTdGVuY2lsTmFtZSIsIm1zUGFzcyIsImFkZE11bHRpc2FtcGxlUmVuZGVyUGFzcyIsIl9idWlsZEZvcndhcmRNYWluTGlnaHRQYXNzIiwicmVzb2x2ZVJlbmRlclRhcmdldCIsImZpcnN0U3RvcmVPcCIsIndhcm4iLCJQTEFOQVJfU0hBRE9XIiwiZG93blNpemUiLCJzY2FsZSIsIkJ1aWx0aW5CbG9vbVBhc3NCdWlsZGVyIiwiX2NsZWFyQ29sb3JUcmFuc3BhcmVudEJsYWNrIiwiX2Jsb29tUGFyYW1zIiwiX2Jsb29tVGV4U2l6ZSIsIl9ibG9vbVdpZHRocyIsIl9ibG9vbUhlaWdodHMiLCJfYmxvb21UZXhOYW1lcyIsIl9ibG9vbVVwU2FtcGxlVGV4RGVzY3MiLCJfYmxvb21Eb3duU2FtcGxlVGV4RGVzY3MiLCJfcHJlZmlsdGVyVGV4RGVzYyIsIl9vcmlnaW5hbENvbG9yRGVzYyIsIl9wcm90bzMiLCJoYXNWYWxpZE1hdGVyaWFsIiwiTWlwbWFwRmlsdGVyIiwiZW5hYmxlQmxvb20iLCJmb3JtYXQiLCJibG9vbVdpZHRoIiwiYmxvb21IZWlnaHQiLCJjcmVhdGVUZXh0dXJlIiwiZGVzYyIsInByZXZSZW5kZXJQYXNzIiwiX2FkZEthd2FzZUR1YWxGaWx0ZXJCbG9vbVBhc3NlcyIsIl9hZGRNaXBtYXBGaWx0ZXJCbG9vbVBhc3NlcyIsImJsb29tTWF0ZXJpYWwiLCJyYWRpYW5jZU5hbWUiLCJzaXplQ291bnQiLCJwcmVmaWx0ZXJQYXNzIiwiZG93blBhc3MiLCJ1cFBhc3MiLCJjb21iaW5lUGFzcyIsIl9hZGRQYXNzIiwibGF5b3V0IiwicGFzc0luZGV4IiwibG9hZE9wIiwicXVldWVIaW50IiwicHJlZmlsdGVySW5mbyIsImN1cnJTYW1wbGVQYXNzIiwiZG93blNhbXBsZUluZm9zIiwiY3VyckluZm8iLCJzYW1wbGVyU3JjIiwic2FtcGxlclNyY05hbWUiLCJsYXN0SW5kZXgiLCJ1cFNhbXBsZUluZm9zIiwic2FtcGxlU3JjIiwic2FtcGxlU3JjTmFtZSIsIkJ1aWx0aW5Ub25lTWFwcGluZ1Bhc3NCdWlsZGVyIiwiX2NvbG9yR3JhZGluZ1RleFNpemUiLCJfcHJvdG80IiwiZW5hYmxlQ29sb3JHcmFkaW5nIiwiZW5hYmxlVG9uZU1hcHBpbmciLCJzZXRQcm9wZXJ0eSIsIl9hZGRDb3B5QW5kVG9uZW1hcFBhc3MiLCJsZHJDb2xvclByZWZpeCIsImxkckNvbG9yTmFtZSIsImx1dFRleCIsImlzU3F1YXJlTWFwIiwic2V0VmVjMiIsInNldEZsb2F0IiwiQnVpbHRpbkZYQUFQYXNzQnVpbGRlciIsIl9meGFhUGFyYW1zIiwiX3Byb3RvNSIsImVuYWJsZUZYQUEiLCJfYWRkRnhhYVBhc3MiLCJpbnB1dENvbG9yTmFtZSIsImxhc3RQYXNzIiwiZnhhYU1hdGVyaWFsIiwiQnVpbHRpbkZzclBhc3NCdWlsZGVyIiwiX2ZzclBhcmFtcyIsIl9mc3JUZXhTaXplIiwiX3Byb3RvNiIsImVuYWJsZUZTUiIsIm91dHB1dENvbG9yTmFtZSIsIl9hZGRGc3JQYXNzIiwiZnNyTWF0ZXJpYWwiLCJjbGFtcCIsInVpQ29sb3JQcmVmaXgiLCJmc3JDb2xvck5hbWUiLCJlYXN1UGFzcyIsInJjYXNQYXNzIiwiQnVpbHRpblVpUGFzc0J1aWxkZXIiLCJfcHJvdG83IiwiZmxhZ3MiLCJVSSIsIlBST0ZJTEVSIiwic2hvd1N0YXRpc3RpY3MiLCJCdWlsdGluUGlwZWxpbmVCdWlsZGVyIiwiX3BpcGVsaW5lRXZlbnQiLCJkaXJlY3RvciIsInJvb3QiLCJwaXBlbGluZUV2ZW50IiwiX2ZvcndhcmRQYXNzIiwiX2Jsb29tUGFzcyIsIl90b25lTWFwcGluZ1Bhc3MiLCJfZnhhYVBhc3MiLCJfZnNyUGFzcyIsIl91aVBhc3MiLCJfY29uZmlncyIsIl9jYW1lcmFDb25maWdzIiwiX2NvcHlBbmRUb25lbWFwTWF0ZXJpYWwiLCJfaW5pdGlhbGl6ZWQiLCJfcGFzc0J1aWxkZXJzIiwiX3Byb3RvOCIsIl9zZXR1cFBpcGVsaW5lUHJldmlldyIsImlzRWRpdG9yVmlldyIsIlBSRVZJRVciLCJlZGl0b3JTZXR0aW5ncyIsIl9wcmVwYXJlUGlwZWxpbmVQYXNzZXMiLCJfcGFzc2VzIiwiX2l0ZXJhdG9yMTAiLCJfc3RlcDEwIiwiX3NldHVwQnVpbHRpbkNhbWVyYUNvbmZpZ3MiLCJHQU1FIiwic3dhcGNoYWluIiwiaXNHYW1lVmlldyIsInZpc2liaWxpdHkiLCJMYXllcnMiLCJFbnVtIiwiREVGQVVMVCIsInByb2ZpbGVyIiwiUkdCQTE2RiIsIl9zZXR1cENhbWVyYUNvbmZpZ3MiLCJfaXRlcmF0b3IxMSIsIl9zdGVwMTEiLCJidWlsZGVyIiwiX2l0ZXJhdG9yMTIiLCJfc3RlcDEyIiwiY2FtZXJhcyIsIl9pbml0TWF0ZXJpYWxzIiwiX2l0ZXJhdG9yMTMiLCJfc3RlcDEzIiwiZW1pdCIsIlBpcGVsaW5lRXZlbnRUeXBlIiwiUkVOREVSX0NBTUVSQV9CRUdJTiIsIl9idWlsZEZvcndhcmRQaXBlbGluZSIsIl9idWlsZFNpbXBsZVBpcGVsaW5lIiwiUkVOREVSX0NBTUVSQV9FTkQiLCJfaXRlcmF0b3IxNCIsIl9zdGVwMTQiLCJfdXVpZCIsImluaXRpYWxpemUiLCJlZmZlY3ROYW1lIiwiZWZmZWN0QXNzZXQiLCJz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QVksR0FBRyxJQUFJOztZQUc1QixPQUFPLElBQUksQ0FBQ0EsWUFBWSxHQUFHLENBQUMsR0FBRyxDQUFDO1dBQ25DO1VBQUEsT0FBQWQsc0JBQUE7O1FBR0xoYyxTQUFTLENBQUN5ZixpQkFBaUIsQ0FBQyxTQUFTLEVBQUUsSUFBSXpELHNCQUFzQixFQUFFLENBQUM7TUFFeEUsQ0FBQztjQUFDLENBQUFoWixHQUFBLENBQUFDLEdBQUEiLCJmaWxlIjoiYWxsLmpzIiwic291cmNlc0NvbnRlbnQiOlsiLypcclxuIENvcHlyaWdodCAoYykgMjAyMS0yMDI0IFhpYW1lbiBZYWppIFNvZnR3YXJlIENvLiwgTHRkLlxyXG5cclxuIGh0dHBzOi8vd3d3LmNvY29zLmNvbS9cclxuXHJcbiBQZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XHJcbiBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXHJcbiBpbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzIHRvXHJcbiB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsIGNvcGllc1xyXG4gb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXMgZnVybmlzaGVkIHRvIGRvIHNvLFxyXG4gc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XHJcblxyXG4gVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW5cclxuIGFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxyXG5cclxuIFRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCBcIkFTIElTXCIsIFdJVEhPVVQgV0FSUkFOVFkgT0YgQU5ZIEtJTkQsIEVYUFJFU1MgT1JcclxuIElNUExJRUQsIElOQ0xVRElORyBCVVQgTk9UIExJTUlURUQgVE8gVEhFIFdBUlJBTlRJRVMgT0YgTUVSQ0hBTlRBQklMSVRZLFxyXG4gRklUTkVTUyBGT1IgQSBQQVJUSUNVTEFSIFBVUlBPU0UgQU5EIE5PTklORlJJTkdFTUVOVC4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFXHJcbiBBVVRIT1JTIE9SIENPUFlSSUdIVCBIT0xERVJTIEJFIExJQUJMRSBGT1IgQU5ZIENMQUlNLCBEQU1BR0VTIE9SIE9USEVSXHJcbiBMSUFCSUxJVFksIFdIRVRIRVIgSU4gQU4gQUNUSU9OIE9GIENPTlRSQUNULCBUT1JUIE9SIE9USEVSV0lTRSwgQVJJU0lORyBGUk9NLFxyXG4gT1VUIE9GIE9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgU09GVFdBUkUgT1IgVEhFIFVTRSBPUiBPVEhFUiBERUFMSU5HUyBJTlxyXG4gVEhFIFNPRlRXQVJFLlxyXG4qL1xyXG5cclxuaW1wb3J0IHtcclxuICAgIF9kZWNvcmF0b3IsIENhbWVyYSwgQ0NCb29sZWFuLCBDQ0Zsb2F0LCBDQ0ludGVnZXIsIENvbXBvbmVudCxcclxuICAgIE1hdGVyaWFsLCByZW5kZXJpbmcsIFRleHR1cmUyRCxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBFRElUT1IgfSBmcm9tICdjYy9lbnYnO1xyXG5cclxuaW1wb3J0IHtcclxuICAgIEJsb29tVHlwZSxcclxuICAgIGZpbGxSZXF1aXJlZFBpcGVsaW5lU2V0dGluZ3MsIG1ha2VQaXBlbGluZVNldHRpbmdzLCBQaXBlbGluZVNldHRpbmdzLFxyXG59IGZyb20gJy4vYnVpbHRpbi1waXBlbGluZS10eXBlcyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIGRpc2FsbG93TXVsdGlwbGUsIGV4ZWN1dGVJbkVkaXRNb2RlLCBtZW51LCBwcm9wZXJ0eSwgcmVxdWlyZUNvbXBvbmVudCwgdHlwZSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdCdWlsdGluUGlwZWxpbmVTZXR0aW5ncycpXHJcbkBtZW51KCdSZW5kZXJpbmcvQnVpbHRpblBpcGVsaW5lU2V0dGluZ3MnKVxyXG5AcmVxdWlyZUNvbXBvbmVudChDYW1lcmEpXHJcbkBkaXNhbGxvd011bHRpcGxlXHJcbkBleGVjdXRlSW5FZGl0TW9kZVxyXG5leHBvcnQgY2xhc3MgQnVpbHRpblBpcGVsaW5lU2V0dGluZ3MgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9zZXR0aW5nczogUGlwZWxpbmVTZXR0aW5ncyA9IG1ha2VQaXBlbGluZVNldHRpbmdzKCk7XHJcblxyXG4gICAgZ2V0UGlwZWxpbmVTZXR0aW5ncygpOiBQaXBlbGluZVNldHRpbmdzIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3M7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gRW5hYmxlL0Rpc2FibGVcclxuICAgIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGZpbGxSZXF1aXJlZFBpcGVsaW5lU2V0dGluZ3ModGhpcy5fc2V0dGluZ3MpO1xyXG4gICAgICAgIGNvbnN0IGNhbWVyYUNvbXBvbmVudCA9IHRoaXMuZ2V0Q29tcG9uZW50KENhbWVyYSkhO1xyXG4gICAgICAgIGNvbnN0IGNhbWVyYSA9IGNhbWVyYUNvbXBvbmVudC5jYW1lcmE7XHJcbiAgICAgICAgY2FtZXJhLnBpcGVsaW5lU2V0dGluZ3MgPSB0aGlzLl9zZXR0aW5ncztcclxuXHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNhbWVyYUNvbXBvbmVudCA9IHRoaXMuZ2V0Q29tcG9uZW50KENhbWVyYSkhO1xyXG4gICAgICAgIGNvbnN0IGNhbWVyYSA9IGNhbWVyYUNvbXBvbmVudC5jYW1lcmE7XHJcbiAgICAgICAgaWYgKGNhbWVyYSkge1xyXG4gICAgICAgICAgICBjYW1lcmEucGlwZWxpbmVTZXR0aW5ncyA9IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fZGlzYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gRWRpdG9yIFByZXZpZXdcclxuICAgIEBwcm9wZXJ0eShDQ0Jvb2xlYW4pXHJcbiAgICBwcm90ZWN0ZWQgX2VkaXRvclByZXZpZXcgPSBmYWxzZTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnRWRpdG9yIFByZXZpZXcgKEV4cGVyaW1lbnRhbCknLFxyXG4gICAgICAgIHR5cGU6IENDQm9vbGVhbixcclxuICAgIH0pXHJcbiAgICBnZXQgZWRpdG9yUHJldmlldygpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fZWRpdG9yUHJldmlldztcclxuICAgIH1cclxuICAgIHNldCBlZGl0b3JQcmV2aWV3KHY6IGJvb2xlYW4pIHtcclxuICAgICAgICB0aGlzLl9lZGl0b3JQcmV2aWV3ID0gdjtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBwdWJsaWMgX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHJlbmRlcmluZyA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRoaXMuX2VkaXRvclByZXZpZXcpIHtcclxuICAgICAgICAgICAgcmVuZGVyaW5nLnNldEVkaXRvclBpcGVsaW5lU2V0dGluZ3ModGhpcy5fc2V0dGluZ3MpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2Rpc2FibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHVibGljIF9kaXNhYmxlRWRpdG9yUHJldmlldygpOiB2b2lkIHtcclxuICAgICAgICBpZiAocmVuZGVyaW5nID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICBjb25zdCBjdXJyZW50ID0gcmVuZGVyaW5nLmdldEVkaXRvclBpcGVsaW5lU2V0dGluZ3MoKSBhcyBQaXBlbGluZVNldHRpbmdzIHwgbnVsbDtcclxuICAgICAgICBpZiAoY3VycmVudCA9PT0gdGhpcy5fc2V0dGluZ3MpIHtcclxuICAgICAgICAgICAgcmVuZGVyaW5nLnNldEVkaXRvclBpcGVsaW5lU2V0dGluZ3MobnVsbCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIE1TQUFcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdNU0FBJywgbmFtZTogJ011bHRpc2FtcGxlIEFudGktQWxpYXNpbmcnIH0sXHJcbiAgICAgICAgdHlwZTogQ0NCb29sZWFuLFxyXG4gICAgfSlcclxuICAgIGdldCBNc2FhRW5hYmxlKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5tc2FhLmVuYWJsZWQ7XHJcbiAgICB9XHJcbiAgICBzZXQgTXNhYUVuYWJsZSh2YWx1ZTogYm9vbGVhbikge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLm1zYWEuZW5hYmxlZCA9IHZhbHVlO1xyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fdHJ5RW5hYmxlRWRpdG9yUHJldmlldygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnTVNBQScsIG5hbWU6ICdNdWx0aXNhbXBsZSBBbnRpLUFsaWFzaW5nJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IENDSW50ZWdlcixcclxuICAgICAgICByYW5nZTogWzIsIDQsIDJdLFxyXG4gICAgfSlcclxuICAgIHNldCBtc2FhU2FtcGxlQ291bnQodmFsdWU6IG51bWJlcikge1xyXG4gICAgICAgIHZhbHVlID0gMiAqKiBNYXRoLmNlaWwoTWF0aC5sb2cyKE1hdGgubWF4KHZhbHVlLCAyKSkpO1xyXG4gICAgICAgIHZhbHVlID0gTWF0aC5taW4odmFsdWUsIDQpO1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLm1zYWEuc2FtcGxlQ291bnQgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgbXNhYVNhbXBsZUNvdW50KCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzLm1zYWEuc2FtcGxlQ291bnQ7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gU2hhZGluZyBTY2FsZVxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBncm91cDogeyBpZDogJ1NoYWRpbmdTY2FsZScsIG5hbWU6ICdTaGFkaW5nU2NhbGUnLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogQ0NCb29sZWFuLFxyXG4gICAgfSlcclxuICAgIHNldCBzaGFkaW5nU2NhbGVFbmFibGUodmFsdWU6IGJvb2xlYW4pIHtcclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5lbmFibGVTaGFkaW5nU2NhbGUgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgc2hhZGluZ1NjYWxlRW5hYmxlKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5lbmFibGVTaGFkaW5nU2NhbGU7XHJcbiAgICB9XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAnaTE4bjpwb3N0cHJvY2Vzcy5zaGFkaW5nU2NhbGUnLFxyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnU2hhZGluZ1NjYWxlJywgbmFtZTogJ1NoYWRpbmdTY2FsZScgfSxcclxuICAgICAgICB0eXBlOiBDQ0Zsb2F0LFxyXG4gICAgICAgIHJhbmdlOiBbMC4wMSwgNCwgMC4wMV0sXHJcbiAgICAgICAgc2xpZGU6IHRydWUsXHJcbiAgICB9KVxyXG4gICAgc2V0IHNoYWRpbmdTY2FsZSh2YWx1ZTogbnVtYmVyKSB7XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3Muc2hhZGluZ1NjYWxlID0gdmFsdWU7XHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZ2V0IHNoYWRpbmdTY2FsZSgpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5zaGFkaW5nU2NhbGU7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gQmxvb21cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdCbG9vbScsIG5hbWU6ICdCbG9vbSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IENDQm9vbGVhbixcclxuICAgIH0pXHJcbiAgICBzZXQgYmxvb21FbmFibGUodmFsdWU6IGJvb2xlYW4pIHtcclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5ibG9vbS5lbmFibGVkID0gdmFsdWU7XHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZ2V0IGJsb29tRW5hYmxlKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5ibG9vbS5lbmFibGVkO1xyXG4gICAgfVxyXG5cclxuICAgIEB0eXBlKEJsb29tVHlwZSlcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdCbG9vbScsIG5hbWU6ICdCbG9vbSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgfSlcclxuICAgIHNldCBibG9vbVR5cGUodmFsdWU6IEJsb29tVHlwZSkge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmJsb29tLnR5cGUgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgZ2V0IGJsb29tVHlwZSgpOiBCbG9vbVR5cGUge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5ibG9vbS50eXBlO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdCbG9vbScsIG5hbWU6ICdCbG9vbSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IE1hdGVyaWFsLFxyXG4gICAgfSlcclxuICAgIHNldCBrYXdhc2VCbG9vbU1hdGVyaWFsKHZhbHVlOiBNYXRlcmlhbCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9zZXR0aW5ncy5ibG9vbS5rYXdhc2VGaWx0ZXJNYXRlcmlhbCA9PT0gdmFsdWUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5ibG9vbS5rYXdhc2VGaWx0ZXJNYXRlcmlhbCA9IHZhbHVlO1xyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fdHJ5RW5hYmxlRWRpdG9yUHJldmlldygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIGdldCBrYXdhc2VCbG9vbU1hdGVyaWFsKCk6IE1hdGVyaWFsIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuYmxvb20ua2F3YXNlRmlsdGVyTWF0ZXJpYWwhO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdCbG9vbScsIG5hbWU6ICdCbG9vbSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IE1hdGVyaWFsLFxyXG4gICAgfSlcclxuICAgIHNldCBtaXBtYXBCbG9vbU1hdGVyaWFsKHZhbHVlOiBNYXRlcmlhbCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9zZXR0aW5ncy5ibG9vbS5taXBtYXBGaWx0ZXJNYXRlcmlhbCA9PT0gdmFsdWUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5ibG9vbS5taXBtYXBGaWx0ZXJNYXRlcmlhbCA9IHZhbHVlO1xyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fdHJ5RW5hYmxlRWRpdG9yUHJldmlldygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIGdldCBtaXBtYXBCbG9vbU1hdGVyaWFsKCk6IE1hdGVyaWFsIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuYmxvb20ubWlwbWFwRmlsdGVyTWF0ZXJpYWwhO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ2kxOG46Ymxvb20uZW5hYmxlQWxwaGFNYXNrJyxcclxuICAgICAgICBncm91cDogeyBpZDogJ0Jsb29tJywgbmFtZTogJ0Jsb29tIChQb3N0UHJvY2Vzc2luZyknLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogQ0NCb29sZWFuLFxyXG4gICAgfSlcclxuICAgIHNldCBibG9vbUVuYWJsZUFscGhhTWFzayh2YWx1ZTogYm9vbGVhbikge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmJsb29tLmVuYWJsZUFscGhhTWFzayA9IHZhbHVlO1xyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fdHJ5RW5hYmxlRWRpdG9yUHJldmlldygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIGdldCBibG9vbUVuYWJsZUFscGhhTWFzaygpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuYmxvb20uZW5hYmxlQWxwaGFNYXNrO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ2kxOG46Ymxvb20uaXRlcmF0aW9ucycsXHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdCbG9vbScsIG5hbWU6ICdCbG9vbSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IENDSW50ZWdlcixcclxuICAgICAgICByYW5nZTogWzEsIDYsIDFdLFxyXG4gICAgICAgIHNsaWRlOiB0cnVlLFxyXG4gICAgfSlcclxuICAgIHNldCBibG9vbUl0ZXJhdGlvbnModmFsdWU6IG51bWJlcikge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmJsb29tLml0ZXJhdGlvbnMgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgYmxvb21JdGVyYXRpb25zKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzLmJsb29tLml0ZXJhdGlvbnM7XHJcbiAgICB9XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAnaTE4bjpibG9vbS50aHJlc2hvbGQnLFxyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnQmxvb20nLCBuYW1lOiAnQmxvb20gKFBvc3RQcm9jZXNzaW5nKScsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBDQ0Zsb2F0LFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBzZXQgYmxvb21UaHJlc2hvbGQodmFsdWU6IG51bWJlcikge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmJsb29tLnRocmVzaG9sZCA9IHZhbHVlO1xyXG4gICAgfVxyXG4gICAgZ2V0IGJsb29tVGhyZXNob2xkKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzLmJsb29tLnRocmVzaG9sZDtcclxuICAgIH1cclxuXHJcbiAgICBAdHlwZShDQ0Zsb2F0KVxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBncm91cDogeyBpZDogJ0Jsb29tJywgbmFtZTogJ0Jsb29tIChQb3N0UHJvY2Vzc2luZyknLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICB9KVxyXG4gICAgc2V0IGJsb29tSW50ZW5zaXR5KHZhbHVlOiBudW1iZXIpIHtcclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5ibG9vbS5pbnRlbnNpdHkgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgYmxvb21JbnRlbnNpdHkoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuYmxvb20uaW50ZW5zaXR5O1xyXG4gICAgfVxyXG5cclxuICAgIC8vIENvbG9yIEdyYWRpbmcgKExEUilcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdDb2xvciBHcmFkaW5nJywgbmFtZTogJ0NvbG9yR3JhZGluZyAoTERSKSAoUG9zdFByb2Nlc3NpbmcpJywgc3R5bGU6ICdzZWN0aW9uJyB9LFxyXG4gICAgICAgIHR5cGU6IENDQm9vbGVhbixcclxuICAgIH0pXHJcbiAgICBzZXQgY29sb3JHcmFkaW5nRW5hYmxlKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3MuY29sb3JHcmFkaW5nLmVuYWJsZWQgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgY29sb3JHcmFkaW5nRW5hYmxlKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5jb2xvckdyYWRpbmcuZW5hYmxlZDtcclxuICAgIH1cclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnQ29sb3IgR3JhZGluZycsIG5hbWU6ICdDb2xvckdyYWRpbmcgKExEUikgKFBvc3RQcm9jZXNzaW5nKScsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBNYXRlcmlhbCxcclxuICAgIH0pXHJcbiAgICBzZXQgY29sb3JHcmFkaW5nTWF0ZXJpYWwodmFsdWU6IE1hdGVyaWFsKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX3NldHRpbmdzLmNvbG9yR3JhZGluZy5tYXRlcmlhbCA9PT0gdmFsdWUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5jb2xvckdyYWRpbmcubWF0ZXJpYWwgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgY29sb3JHcmFkaW5nTWF0ZXJpYWwoKTogTWF0ZXJpYWwge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5jb2xvckdyYWRpbmcubWF0ZXJpYWwhO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ2kxOG46Y29sb3JfZ3JhZGluZy5jb250cmlidXRlJyxcclxuICAgICAgICBncm91cDogeyBpZDogJ0NvbG9yIEdyYWRpbmcnLCBuYW1lOiAnQ29sb3JHcmFkaW5nIChMRFIpIChQb3N0UHJvY2Vzc2luZyknLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogQ0NGbG9hdCxcclxuICAgICAgICByYW5nZTogWzAsIDEsIDAuMDFdLFxyXG4gICAgICAgIHNsaWRlOiB0cnVlLFxyXG4gICAgfSlcclxuICAgIHNldCBjb2xvckdyYWRpbmdDb250cmlidXRlKHZhbHVlOiBudW1iZXIpIHtcclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5jb2xvckdyYWRpbmcuY29udHJpYnV0ZSA9IHZhbHVlO1xyXG4gICAgfVxyXG4gICAgZ2V0IGNvbG9yR3JhZGluZ0NvbnRyaWJ1dGUoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuY29sb3JHcmFkaW5nLmNvbnRyaWJ1dGU7XHJcbiAgICB9XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAnaTE4bjpjb2xvcl9ncmFkaW5nLm9yaWdpbmFsTWFwJyxcclxuICAgICAgICBncm91cDogeyBpZDogJ0NvbG9yIEdyYWRpbmcnLCBuYW1lOiAnQ29sb3JHcmFkaW5nIChMRFIpIChQb3N0UHJvY2Vzc2luZyknLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogVGV4dHVyZTJELFxyXG4gICAgfSlcclxuICAgIHNldCBjb2xvckdyYWRpbmdNYXAodmFsOiBUZXh0dXJlMkQpIHtcclxuICAgICAgICB0aGlzLl9zZXR0aW5ncy5jb2xvckdyYWRpbmcuY29sb3JHcmFkaW5nTWFwID0gdmFsO1xyXG4gICAgICAgIGlmIChFRElUT1IpIHtcclxuICAgICAgICAgICAgdGhpcy5fdHJ5RW5hYmxlRWRpdG9yUHJldmlldygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIGdldCBjb2xvckdyYWRpbmdNYXAoKTogVGV4dHVyZTJEIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuY29sb3JHcmFkaW5nLmNvbG9yR3JhZGluZ01hcCE7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gRlhBQVxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBncm91cDogeyBpZDogJ0ZYQUEnLCBuYW1lOiAnRmFzdCBBcHByb3hpbWF0ZSBBbnRpLUFsaWFzaW5nIChQb3N0UHJvY2Vzc2luZyknLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogQ0NCb29sZWFuLFxyXG4gICAgfSlcclxuICAgIHNldCBmeGFhRW5hYmxlKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3MuZnhhYS5lbmFibGVkID0gdmFsdWU7XHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZ2V0IGZ4YWFFbmFibGUoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzLmZ4YWEuZW5hYmxlZDtcclxuICAgIH1cclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnRlhBQScsIG5hbWU6ICdGYXN0IEFwcHJveGltYXRlIEFudGktQWxpYXNpbmcgKFBvc3RQcm9jZXNzaW5nKScsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBNYXRlcmlhbCxcclxuICAgIH0pXHJcbiAgICBzZXQgZnhhYU1hdGVyaWFsKHZhbHVlOiBNYXRlcmlhbCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9zZXR0aW5ncy5meGFhLm1hdGVyaWFsID09PSB2YWx1ZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmZ4YWEubWF0ZXJpYWwgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgZnhhYU1hdGVyaWFsKCk6IE1hdGVyaWFsIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuZnhhYS5tYXRlcmlhbCE7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gRlNSXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnRlNSJywgbmFtZTogJ0ZpZGVsaXR5RlggU3VwZXIgUmVzb2x1dGlvbicsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBDQ0Jvb2xlYW4sXHJcbiAgICB9KVxyXG4gICAgc2V0IGZzckVuYWJsZSh2YWx1ZTogYm9vbGVhbikge1xyXG4gICAgICAgIHRoaXMuX3NldHRpbmdzLmZzci5lbmFibGVkID0gdmFsdWU7XHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZ2V0IGZzckVuYWJsZSgpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuZnNyLmVuYWJsZWQ7XHJcbiAgICB9XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBncm91cDogeyBpZDogJ0ZTUicsIG5hbWU6ICdGaWRlbGl0eUZYIFN1cGVyIFJlc29sdXRpb24nLCBzdHlsZTogJ3NlY3Rpb24nIH0sXHJcbiAgICAgICAgdHlwZTogTWF0ZXJpYWwsXHJcbiAgICB9KVxyXG4gICAgc2V0IGZzck1hdGVyaWFsKHZhbHVlOiBNYXRlcmlhbCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9zZXR0aW5ncy5mc3IubWF0ZXJpYWwgPT09IHZhbHVlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3MuZnNyLm1hdGVyaWFsID0gdmFsdWU7XHJcbiAgICAgICAgaWYgKEVESVRPUikge1xyXG4gICAgICAgICAgICB0aGlzLl90cnlFbmFibGVFZGl0b3JQcmV2aWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZ2V0IGZzck1hdGVyaWFsKCk6IE1hdGVyaWFsIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fc2V0dGluZ3MuZnNyLm1hdGVyaWFsITtcclxuICAgIH1cclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIGdyb3VwOiB7IGlkOiAnRlNSJywgbmFtZTogJ0ZpZGVsaXR5RlggU3VwZXIgUmVzb2x1dGlvbicsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBDQ0Zsb2F0LFxyXG4gICAgICAgIHJhbmdlOiBbMCwgMSwgMC4wMV0sXHJcbiAgICAgICAgc2xpZGU6IHRydWUsXHJcbiAgICB9KVxyXG4gICAgc2V0IGZzclNoYXJwbmVzcyh2YWx1ZTogbnVtYmVyKSB7XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3MuZnNyLnNoYXJwbmVzcyA9IHZhbHVlO1xyXG4gICAgfVxyXG4gICAgZ2V0IGZzclNoYXJwbmVzcygpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5ncy5mc3Iuc2hhcnBuZXNzO1xyXG4gICAgfVxyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgZ3JvdXA6IHsgaWQ6ICdUb25lTWFwcGluZycsIG5hbWU6ICdUb25lTWFwcGluZycsIHN0eWxlOiAnc2VjdGlvbicgfSxcclxuICAgICAgICB0eXBlOiBNYXRlcmlhbCxcclxuICAgIH0pXHJcbiAgICBzZXQgdG9uZU1hcHBpbmdNYXRlcmlhbCh2YWx1ZTogTWF0ZXJpYWwpIHtcclxuICAgICAgICBpZiAodGhpcy5fc2V0dGluZ3MudG9uZU1hcHBpbmcubWF0ZXJpYWwgPT09IHZhbHVlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5fc2V0dGluZ3MudG9uZU1hcHBpbmcubWF0ZXJpYWwgPSB2YWx1ZTtcclxuICAgICAgICBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3RyeUVuYWJsZUVkaXRvclByZXZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBnZXQgdG9uZU1hcHBpbmdNYXRlcmlhbCgpOiBNYXRlcmlhbCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzLnRvbmVNYXBwaW5nLm1hdGVyaWFsITtcclxuICAgIH1cclxufVxyXG4iLCIvKlxyXG4gQ29weXJpZ2h0IChjKSAyMDIxLTIwMjQgWGlhbWVuIFlhamkgU29mdHdhcmUgQ28uLCBMdGQuXHJcblxyXG4gaHR0cHM6Ly93d3cuY29jb3MuY29tXHJcblxyXG4gUGVybWlzc2lvbiBpcyBoZXJlYnkgZ3JhbnRlZCwgZnJlZSBvZiBjaGFyZ2UsIHRvIGFueSBwZXJzb24gb2J0YWluaW5nIGEgY29weVxyXG4gb2YgdGhpcyBzb2Z0d2FyZSBhbmQgYXNzb2NpYXRlZCBkb2N1bWVudGF0aW9uIGZpbGVzICh0aGUgXCJTb2Z0d2FyZVwiKSwgdG8gZGVhbFxyXG4gaW4gdGhlIFNvZnR3YXJlIHdpdGhvdXQgcmVzdHJpY3Rpb24sIGluY2x1ZGluZyB3aXRob3V0IGxpbWl0YXRpb24gdGhlIHJpZ2h0cyB0b1xyXG4gdXNlLCBjb3B5LCBtb2RpZnksIG1lcmdlLCBwdWJsaXNoLCBkaXN0cmlidXRlLCBzdWJsaWNlbnNlLCBhbmQvb3Igc2VsbCBjb3BpZXNcclxuIG9mIHRoZSBTb2Z0d2FyZSwgYW5kIHRvIHBlcm1pdCBwZXJzb25zIHRvIHdob20gdGhlIFNvZnR3YXJlIGlzIGZ1cm5pc2hlZCB0byBkbyBzbyxcclxuIHN1YmplY3QgdG8gdGhlIGZvbGxvd2luZyBjb25kaXRpb25zOlxyXG5cclxuIFRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluXHJcbiBhbGwgY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cclxuXHJcbiBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXHJcbiBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcclxuIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxyXG4gQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxyXG4gTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcclxuIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU5cclxuIFRIRSBTT0ZUV0FSRS5cclxuKi9cclxuXHJcbi8qKlxyXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09ICFETyBOT1QgQ0hBTkdFIFRIRSBGT0xMT1dJTkcgU0VDVElPTiBNQU5VQUxMWSEgPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gKiBUaGUgZm9sbG93aW5nIHNlY3Rpb24gaXMgYXV0by1nZW5lcmF0ZWQuXHJcbiAqID09PT09PT09PT09PT09PT09PT09PT09PT0gIURPIE5PVCBDSEFOR0UgVEhFIEZPTExPV0lORyBTRUNUSU9OIE1BTlVBTExZISA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAqL1xyXG4vKiBlc2xpbnQtZGlzYWJsZSBtYXgtbGVuICovXHJcbmltcG9ydCB7IE1hdGVyaWFsLCBUZXh0dXJlMkQsIGNjZW51bSwgZ2Z4IH0gZnJvbSAnY2MnO1xyXG5cclxuY29uc3QgeyBTYW1wbGVDb3VudCB9ID0gZ2Z4O1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBNU0FBIHtcclxuICAgIGVuYWJsZWQ6IGJvb2xlYW47IC8qIGZhbHNlICovXHJcbiAgICBzYW1wbGVDb3VudDogZ2Z4LlNhbXBsZUNvdW50OyAvKiBTYW1wbGVDb3VudC5YNCAqL1xyXG4gICAgW25hbWU6IHN0cmluZ106IHVua25vd247XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtYWtlTVNBQSgpOiBNU0FBIHtcclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgZW5hYmxlZDogZmFsc2UsXHJcbiAgICAgICAgc2FtcGxlQ291bnQ6IFNhbXBsZUNvdW50Llg0LFxyXG4gICAgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGZpbGxSZXF1aXJlZE1TQUEodmFsdWU6IE1TQUEpOiB2b2lkIHtcclxuICAgIGlmICh2YWx1ZS5lbmFibGVkID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5lbmFibGVkID0gZmFsc2U7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUuc2FtcGxlQ291bnQgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLnNhbXBsZUNvdW50ID0gU2FtcGxlQ291bnQuWDQ7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgRm9yd2FyZFBhc3NDb25maWdzIHtcclxuICAgIGVuYWJsZU1haW5MaWdodFNoYWRvd01hcDogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIGVuYWJsZU1haW5MaWdodFBsYW5hclNoYWRvd01hcDogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIGVuYWJsZVBsYW5hclJlZmxlY3Rpb25Qcm9iZTogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIGVuYWJsZU1TQUE6IGJvb2xlYW47IC8qIGZhbHNlICovXHJcbiAgICBlbmFibGVTaW5nbGVGb3J3YXJkUGFzczogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIFtuYW1lOiBzdHJpbmddOiB1bmtub3duO1xyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIEhCQU8ge1xyXG4gICAgZW5hYmxlZDogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIHJhZGl1c1NjYWxlOiBudW1iZXI7IC8qIDEgKi9cclxuICAgIGFuZ2xlQmlhc0RlZ3JlZTogbnVtYmVyOyAvKiAxMCAqL1xyXG4gICAgYmx1clNoYXJwbmVzczogbnVtYmVyOyAvKiAzICovXHJcbiAgICBhb1NhdHVyYXRpb246IG51bWJlcjsgLyogMSAqL1xyXG4gICAgbmVlZEJsdXI6IGJvb2xlYW47IC8qIGZhbHNlICovXHJcbiAgICBbbmFtZTogc3RyaW5nXTogdW5rbm93bjtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VIQkFPKCk6IEhCQU8ge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICBlbmFibGVkOiBmYWxzZSxcclxuICAgICAgICByYWRpdXNTY2FsZTogMSxcclxuICAgICAgICBhbmdsZUJpYXNEZWdyZWU6IDEwLFxyXG4gICAgICAgIGJsdXJTaGFycG5lc3M6IDMsXHJcbiAgICAgICAgYW9TYXR1cmF0aW9uOiAxLFxyXG4gICAgICAgIG5lZWRCbHVyOiBmYWxzZSxcclxuICAgIH07XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBmaWxsUmVxdWlyZWRIQkFPKHZhbHVlOiBIQkFPKTogdm9pZCB7XHJcbiAgICBpZiAodmFsdWUuZW5hYmxlZCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgdmFsdWUuZW5hYmxlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG4gICAgaWYgKHZhbHVlLnJhZGl1c1NjYWxlID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5yYWRpdXNTY2FsZSA9IDE7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUuYW5nbGVCaWFzRGVncmVlID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5hbmdsZUJpYXNEZWdyZWUgPSAxMDtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5ibHVyU2hhcnBuZXNzID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5ibHVyU2hhcnBuZXNzID0gMztcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5hb1NhdHVyYXRpb24gPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLmFvU2F0dXJhdGlvbiA9IDE7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUubmVlZEJsdXIgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLm5lZWRCbHVyID0gZmFsc2U7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBlbnVtIEJsb29tVHlwZSB7XHJcbiAgICBLYXdhc2VEdWFsRmlsdGVyLFxyXG4gICAgTWlwbWFwRmlsdGVyLFxyXG59XHJcbmNjZW51bShCbG9vbVR5cGUpO1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBCbG9vbSB7XHJcbiAgICBlbmFibGVkOiBib29sZWFuOyAvKiBmYWxzZSAqL1xyXG4gICAgdHlwZTogQmxvb21UeXBlOyAvKiBCbG9vbVR5cGUuS2F3YXNlRHVhbEZpbHRlciAqL1xyXG4gICAgLyogcmVmY291bnQgKi8gbWF0ZXJpYWw6IE1hdGVyaWFsIHwgbnVsbDtcclxuICAgIC8qIHJlZmNvdW50ICovIGthd2FzZUZpbHRlck1hdGVyaWFsOiBNYXRlcmlhbCB8IG51bGw7XHJcbiAgICAvKiByZWZjb3VudCAqLyBtaXBtYXBGaWx0ZXJNYXRlcmlhbDogTWF0ZXJpYWwgfCBudWxsO1xyXG4gICAgZW5hYmxlQWxwaGFNYXNrOiBib29sZWFuOyAvKiBmYWxzZSAqL1xyXG4gICAgaXRlcmF0aW9uczogbnVtYmVyOyAvKiAzICovXHJcbiAgICB0aHJlc2hvbGQ6IG51bWJlcjsgLyogMC44ICovXHJcbiAgICBpbnRlbnNpdHk6IG51bWJlcjsgLyogMSAqL1xyXG4gICAgW25hbWU6IHN0cmluZ106IHVua25vd247XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtYWtlQmxvb20oKTogQmxvb20ge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICBlbmFibGVkOiBmYWxzZSxcclxuICAgICAgICB0eXBlOiBCbG9vbVR5cGUuS2F3YXNlRHVhbEZpbHRlcixcclxuICAgICAgICBtYXRlcmlhbDogbnVsbCxcclxuICAgICAgICBrYXdhc2VGaWx0ZXJNYXRlcmlhbDogbnVsbCxcclxuICAgICAgICBtaXBtYXBGaWx0ZXJNYXRlcmlhbDogbnVsbCxcclxuICAgICAgICBlbmFibGVBbHBoYU1hc2s6IGZhbHNlLFxyXG4gICAgICAgIGl0ZXJhdGlvbnM6IDMsXHJcbiAgICAgICAgdGhyZXNob2xkOiAwLjgsXHJcbiAgICAgICAgaW50ZW5zaXR5OiAxLFxyXG4gICAgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGZpbGxSZXF1aXJlZEJsb29tKHZhbHVlOiBCbG9vbSk6IHZvaWQge1xyXG4gICAgaWYgKHZhbHVlLmVuYWJsZWQgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLmVuYWJsZWQgPSBmYWxzZTtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS50eXBlID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS50eXBlID0gQmxvb21UeXBlLkthd2FzZUR1YWxGaWx0ZXI7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUubWF0ZXJpYWwgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLm1hdGVyaWFsID0gbnVsbDtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5rYXdhc2VGaWx0ZXJNYXRlcmlhbCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgdmFsdWUua2F3YXNlRmlsdGVyTWF0ZXJpYWwgPSB2YWx1ZS5tYXRlcmlhbCB8fCBudWxsO1xyXG4gICAgfVxyXG4gICAgaWYgKHZhbHVlLm1pcG1hcEZpbHRlck1hdGVyaWFsID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5taXBtYXBGaWx0ZXJNYXRlcmlhbCA9IG51bGw7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUuZW5hYmxlQWxwaGFNYXNrID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5lbmFibGVBbHBoYU1hc2sgPSBmYWxzZTtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5pdGVyYXRpb25zID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5pdGVyYXRpb25zID0gMztcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS50aHJlc2hvbGQgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLnRocmVzaG9sZCA9IDAuODtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5pbnRlbnNpdHkgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLmludGVuc2l0eSA9IDE7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgQ29sb3JHcmFkaW5nIHtcclxuICAgIGVuYWJsZWQ6IGJvb2xlYW47IC8qIGZhbHNlICovXHJcbiAgICAvKiByZWZjb3VudCAqLyBtYXRlcmlhbDogTWF0ZXJpYWwgfCBudWxsO1xyXG4gICAgY29udHJpYnV0ZTogbnVtYmVyOyAvKiAxICovXHJcbiAgICAvKiByZWZjb3VudCAqLyBjb2xvckdyYWRpbmdNYXA6IFRleHR1cmUyRCB8IG51bGw7XHJcbiAgICBbbmFtZTogc3RyaW5nXTogdW5rbm93bjtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VDb2xvckdyYWRpbmcoKTogQ29sb3JHcmFkaW5nIHtcclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgZW5hYmxlZDogZmFsc2UsXHJcbiAgICAgICAgbWF0ZXJpYWw6IG51bGwsXHJcbiAgICAgICAgY29udHJpYnV0ZTogMSxcclxuICAgICAgICBjb2xvckdyYWRpbmdNYXA6IG51bGwsXHJcbiAgICB9O1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZmlsbFJlcXVpcmVkQ29sb3JHcmFkaW5nKHZhbHVlOiBDb2xvckdyYWRpbmcpOiB2b2lkIHtcclxuICAgIGlmICh2YWx1ZS5lbmFibGVkID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5lbmFibGVkID0gZmFsc2U7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUubWF0ZXJpYWwgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLm1hdGVyaWFsID0gbnVsbDtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5jb250cmlidXRlID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5jb250cmlidXRlID0gMTtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5jb2xvckdyYWRpbmdNYXAgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLmNvbG9yR3JhZGluZ01hcCA9IG51bGw7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgRlNSIHtcclxuICAgIGVuYWJsZWQ6IGJvb2xlYW47IC8qIGZhbHNlICovXHJcbiAgICAvKiByZWZjb3VudCAqLyBtYXRlcmlhbDogTWF0ZXJpYWwgfCBudWxsO1xyXG4gICAgc2hhcnBuZXNzOiBudW1iZXI7IC8qIDAuOCAqL1xyXG4gICAgW25hbWU6IHN0cmluZ106IHVua25vd247XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtYWtlRlNSKCk6IEZTUiB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICAgIGVuYWJsZWQ6IGZhbHNlLFxyXG4gICAgICAgIG1hdGVyaWFsOiBudWxsLFxyXG4gICAgICAgIHNoYXJwbmVzczogMC44LFxyXG4gICAgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGZpbGxSZXF1aXJlZEZTUih2YWx1ZTogRlNSKTogdm9pZCB7XHJcbiAgICBpZiAodmFsdWUuZW5hYmxlZCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgdmFsdWUuZW5hYmxlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG4gICAgaWYgKHZhbHVlLm1hdGVyaWFsID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5tYXRlcmlhbCA9IG51bGw7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUuc2hhcnBuZXNzID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5zaGFycG5lc3MgPSAwLjg7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgRlhBQSB7XHJcbiAgICBlbmFibGVkOiBib29sZWFuOyAvKiBmYWxzZSAqL1xyXG4gICAgLyogcmVmY291bnQgKi8gbWF0ZXJpYWw6IE1hdGVyaWFsIHwgbnVsbDtcclxuICAgIFtuYW1lOiBzdHJpbmddOiB1bmtub3duO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gbWFrZUZYQUEoKTogRlhBQSB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICAgIGVuYWJsZWQ6IGZhbHNlLFxyXG4gICAgICAgIG1hdGVyaWFsOiBudWxsLFxyXG4gICAgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGZpbGxSZXF1aXJlZEZYQUEodmFsdWU6IEZYQUEpOiB2b2lkIHtcclxuICAgIGlmICh2YWx1ZS5lbmFibGVkID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5lbmFibGVkID0gZmFsc2U7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUubWF0ZXJpYWwgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLm1hdGVyaWFsID0gbnVsbDtcclxuICAgIH1cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBUb25lTWFwcGluZyB7XHJcbiAgICAvKiByZWZjb3VudCAqLyBtYXRlcmlhbDogTWF0ZXJpYWwgfCBudWxsO1xyXG4gICAgW25hbWU6IHN0cmluZ106IHVua25vd247XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtYWtlVG9uZU1hcHBpbmcoKTogVG9uZU1hcHBpbmcge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICBtYXRlcmlhbDogbnVsbCxcclxuICAgIH07XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBmaWxsUmVxdWlyZWRUb25lTWFwcGluZyh2YWx1ZTogVG9uZU1hcHBpbmcpOiB2b2lkIHtcclxuICAgIGlmICh2YWx1ZS5tYXRlcmlhbCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgdmFsdWUubWF0ZXJpYWwgPSBudWxsO1xyXG4gICAgfVxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFBpcGVsaW5lU2V0dGluZ3Mge1xyXG4gICAgcmVhZG9ubHkgbXNhYTogTVNBQTtcclxuICAgIGVuYWJsZVNoYWRpbmdTY2FsZTogYm9vbGVhbjsgLyogZmFsc2UgKi9cclxuICAgIHNoYWRpbmdTY2FsZTogbnVtYmVyOyAvKiAwLjUgKi9cclxuICAgIHJlYWRvbmx5IGJsb29tOiBCbG9vbTtcclxuICAgIHJlYWRvbmx5IHRvbmVNYXBwaW5nOiBUb25lTWFwcGluZztcclxuICAgIHJlYWRvbmx5IGNvbG9yR3JhZGluZzogQ29sb3JHcmFkaW5nO1xyXG4gICAgcmVhZG9ubHkgZnNyOiBGU1I7XHJcbiAgICByZWFkb25seSBmeGFhOiBGWEFBO1xyXG4gICAgW25hbWU6IHN0cmluZ106IHVua25vd247XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBtYWtlUGlwZWxpbmVTZXR0aW5ncygpOiBQaXBlbGluZVNldHRpbmdzIHtcclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgbXNhYTogbWFrZU1TQUEoKSxcclxuICAgICAgICBlbmFibGVTaGFkaW5nU2NhbGU6IGZhbHNlLFxyXG4gICAgICAgIHNoYWRpbmdTY2FsZTogMC41LFxyXG4gICAgICAgIGJsb29tOiBtYWtlQmxvb20oKSxcclxuICAgICAgICB0b25lTWFwcGluZzogbWFrZVRvbmVNYXBwaW5nKCksXHJcbiAgICAgICAgY29sb3JHcmFkaW5nOiBtYWtlQ29sb3JHcmFkaW5nKCksXHJcbiAgICAgICAgZnNyOiBtYWtlRlNSKCksXHJcbiAgICAgICAgZnhhYTogbWFrZUZYQUEoKSxcclxuICAgIH07XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBmaWxsUmVxdWlyZWRQaXBlbGluZVNldHRpbmdzKHZhbHVlOiBQaXBlbGluZVNldHRpbmdzKTogdm9pZCB7XHJcbiAgICBpZiAoIXZhbHVlLm1zYWEpIHtcclxuICAgICAgICAodmFsdWUubXNhYSBhcyBNU0FBKSA9IG1ha2VNU0FBKCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIGZpbGxSZXF1aXJlZE1TQUEodmFsdWUubXNhYSk7XHJcbiAgICB9XHJcbiAgICBpZiAodmFsdWUuZW5hYmxlU2hhZGluZ1NjYWxlID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgICB2YWx1ZS5lbmFibGVTaGFkaW5nU2NhbGUgPSBmYWxzZTtcclxuICAgIH1cclxuICAgIGlmICh2YWx1ZS5zaGFkaW5nU2NhbGUgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgIHZhbHVlLnNoYWRpbmdTY2FsZSA9IDAuNTtcclxuICAgIH1cclxuICAgIGlmICghdmFsdWUuYmxvb20pIHtcclxuICAgICAgICAodmFsdWUuYmxvb20gYXMgQmxvb20pID0gbWFrZUJsb29tKCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIGZpbGxSZXF1aXJlZEJsb29tKHZhbHVlLmJsb29tKTtcclxuICAgIH1cclxuICAgIGlmICghdmFsdWUudG9uZU1hcHBpbmcpIHtcclxuICAgICAgICAodmFsdWUudG9uZU1hcHBpbmcgYXMgVG9uZU1hcHBpbmcpID0gbWFrZVRvbmVNYXBwaW5nKCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIGZpbGxSZXF1aXJlZFRvbmVNYXBwaW5nKHZhbHVlLnRvbmVNYXBwaW5nKTtcclxuICAgIH1cclxuICAgIGlmICghdmFsdWUuY29sb3JHcmFkaW5nKSB7XHJcbiAgICAgICAgKHZhbHVlLmNvbG9yR3JhZGluZyBhcyBDb2xvckdyYWRpbmcpID0gbWFrZUNvbG9yR3JhZGluZygpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICBmaWxsUmVxdWlyZWRDb2xvckdyYWRpbmcodmFsdWUuY29sb3JHcmFkaW5nKTtcclxuICAgIH1cclxuICAgIGlmICghdmFsdWUuZnNyKSB7XHJcbiAgICAgICAgKHZhbHVlLmZzciBhcyBGU1IpID0gbWFrZUZTUigpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICBmaWxsUmVxdWlyZWRGU1IodmFsdWUuZnNyKTtcclxuICAgIH1cclxuICAgIGlmICghdmFsdWUuZnhhYSkge1xyXG4gICAgICAgICh2YWx1ZS5meGFhIGFzIEZYQUEpID0gbWFrZUZYQUEoKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZmlsbFJlcXVpcmVkRlhBQSh2YWx1ZS5meGFhKTtcclxuICAgIH1cclxufVxyXG4iLCIvKlxyXG4gQ29weXJpZ2h0IChjKSAyMDIxLTIwMjQgWGlhbWVuIFlhamkgU29mdHdhcmUgQ28uLCBMdGQuXHJcblxyXG4gaHR0cHM6Ly93d3cuY29jb3MuY29tL1xyXG5cclxuIFBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcclxuIG9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcclxuIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHMgdG9cclxuIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGwgY29waWVzXHJcbiBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpcyBmdXJuaXNoZWQgdG8gZG8gc28sXHJcbiBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcclxuXHJcbiBUaGUgYWJvdmUgY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBzaGFsbCBiZSBpbmNsdWRlZCBpblxyXG4gYWxsIGNvcGllcyBvciBzdWJzdGFudGlhbCBwb3J0aW9ucyBvZiB0aGUgU29mdHdhcmUuXHJcblxyXG4gVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxyXG4gSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXHJcbiBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcclxuIEFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcclxuIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXHJcbiBPVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOXHJcbiBUSEUgU09GVFdBUkUuXHJcbiovXHJcblxyXG5pbXBvcnQge1xyXG4gICAgYXNzZXJ0LCBjY2xlZ2FjeSwgY2xhbXAsIGdlb21ldHJ5LCBnZngsIExheWVycywgTWF0ZXJpYWwsIHBpcGVsaW5lLFxyXG4gICAgUGlwZWxpbmVFdmVudFByb2Nlc3NvciwgUGlwZWxpbmVFdmVudFR5cGUsIFJlZmxlY3Rpb25Qcm9iZU1hbmFnZXIsIHJlbmRlcmVyLFxyXG4gICAgcmVuZGVyaW5nLCBzeXMsIFZlYzIsIFZlYzMsIFZlYzQsIHdhcm4sIG1hY3JvLFxyXG59IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IERFQlVHLCBFRElUT1IgfSBmcm9tICdjYy9lbnYnO1xyXG5cclxuaW1wb3J0IHtcclxuICAgIEJsb29tVHlwZSxcclxuICAgIG1ha2VQaXBlbGluZVNldHRpbmdzLFxyXG4gICAgUGlwZWxpbmVTZXR0aW5ncyxcclxufSBmcm9tICcuL2J1aWx0aW4tcGlwZWxpbmUtdHlwZXMnO1xyXG5cclxuY29uc3QgeyBBQUJCLCBTcGhlcmUsIGludGVyc2VjdCB9ID0gZ2VvbWV0cnk7XHJcbmNvbnN0IHsgQ2xlYXJGbGFnQml0LCBDb2xvciwgRm9ybWF0LCBGb3JtYXRGZWF0dXJlQml0LCBMb2FkT3AsIFN0b3JlT3AsIFRleHR1cmVUeXBlLCBWaWV3cG9ydCB9ID0gZ2Z4O1xyXG5jb25zdCB7IHNjZW5lIH0gPSByZW5kZXJlcjtcclxuY29uc3QgeyBDYW1lcmFVc2FnZSwgQ1NNTGV2ZWwsIExpZ2h0VHlwZSB9ID0gc2NlbmU7XHJcblxyXG5mdW5jdGlvbiBmb3J3YXJkTmVlZENsZWFyQ29sb3IoY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEpOiBib29sZWFuIHtcclxuICAgIHJldHVybiAhIShjYW1lcmEuY2xlYXJGbGFnICYgKENsZWFyRmxhZ0JpdC5DT0xPUiB8IChDbGVhckZsYWdCaXQuU1RFTkNJTCA8PCAxKSkpO1xyXG59XHJcblxyXG5mdW5jdGlvbiBnZXRDc21NYWluTGlnaHRWaWV3cG9ydChcclxuICAgIGxpZ2h0OiByZW5kZXJlci5zY2VuZS5EaXJlY3Rpb25hbExpZ2h0LFxyXG4gICAgdzogbnVtYmVyLFxyXG4gICAgaDogbnVtYmVyLFxyXG4gICAgbGV2ZWw6IG51bWJlcixcclxuICAgIHZwOiBnZnguVmlld3BvcnQsXHJcbiAgICBzY3JlZW5TcGFjZVNpZ25ZOiBudW1iZXIsXHJcbik6IHZvaWQge1xyXG4gICAgaWYgKGxpZ2h0LnNoYWRvd0ZpeGVkQXJlYSB8fCBsaWdodC5jc21MZXZlbCA9PT0gQ1NNTGV2ZWwuTEVWRUxfMSkge1xyXG4gICAgICAgIHZwLmxlZnQgPSAwO1xyXG4gICAgICAgIHZwLnRvcCA9IDA7XHJcbiAgICAgICAgdnAud2lkdGggPSBNYXRoLnRydW5jKHcpO1xyXG4gICAgICAgIHZwLmhlaWdodCA9IE1hdGgudHJ1bmMoaCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIHZwLmxlZnQgPSBNYXRoLnRydW5jKGxldmVsICUgMiAqIDAuNSAqIHcpO1xyXG4gICAgICAgIGlmIChzY3JlZW5TcGFjZVNpZ25ZID4gMCkge1xyXG4gICAgICAgICAgICB2cC50b3AgPSBNYXRoLnRydW5jKCgxIC0gTWF0aC5mbG9vcihsZXZlbCAvIDIpKSAqIDAuNSAqIGgpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHZwLnRvcCA9IE1hdGgudHJ1bmMoTWF0aC5mbG9vcihsZXZlbCAvIDIpICogMC41ICogaCk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZwLndpZHRoID0gTWF0aC50cnVuYygwLjUgKiB3KTtcclxuICAgICAgICB2cC5oZWlnaHQgPSBNYXRoLnRydW5jKDAuNSAqIGgpO1xyXG4gICAgfVxyXG4gICAgdnAubGVmdCA9IE1hdGgubWF4KDAsIHZwLmxlZnQpO1xyXG4gICAgdnAudG9wID0gTWF0aC5tYXgoMCwgdnAudG9wKTtcclxuICAgIHZwLndpZHRoID0gTWF0aC5tYXgoMSwgdnAud2lkdGgpO1xyXG4gICAgdnAuaGVpZ2h0ID0gTWF0aC5tYXgoMSwgdnAuaGVpZ2h0KTtcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIFBpcGVsaW5lQ29uZmlncyB7XHJcbiAgICBpc1dlYiA9IGZhbHNlO1xyXG4gICAgaXNXZWJHTDEgPSBmYWxzZTtcclxuICAgIGlzV2ViR0wyID0gZmFsc2U7XHJcbiAgICBpc1dlYkdQVSA9IGZhbHNlO1xyXG4gICAgaXNNb2JpbGUgPSBmYWxzZTtcclxuICAgIGlzSERSID0gZmFsc2U7XHJcbiAgICB1c2VGbG9hdE91dHB1dCA9IGZhbHNlO1xyXG4gICAgdG9uZU1hcHBpbmdUeXBlID0gMDsgLy8gMDogQUNFUywgMTogTm9uZVxyXG4gICAgc2hhZG93RW5hYmxlZCA9IGZhbHNlO1xyXG4gICAgc2hhZG93TWFwRm9ybWF0ID0gRm9ybWF0LlIzMkY7XHJcbiAgICBzaGFkb3dNYXBTaXplID0gbmV3IFZlYzIoMSwgMSk7XHJcbiAgICB1c2VQbGFuYXJTaGFkb3cgPSBmYWxzZTtcclxuICAgIHNjcmVlblNwYWNlU2lnblkgPSAxO1xyXG4gICAgc3VwcG9ydERlcHRoU2FtcGxlID0gZmFsc2U7XHJcbiAgICBtb2JpbGVNYXhTcG90TGlnaHRTaGFkb3dNYXBzID0gMTtcclxuXHJcbiAgICBwbGF0Zm9ybSA9IG5ldyBWZWM0KDAsIDAsIDAsIDApO1xyXG59XHJcblxyXG5mdW5jdGlvbiBzZXR1cFBpcGVsaW5lQ29uZmlncyhcclxuICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICBjb25maWdzOiBQaXBlbGluZUNvbmZpZ3MsXHJcbik6IHZvaWQge1xyXG4gICAgY29uc3Qgc2FtcGxlRmVhdHVyZSA9IEZvcm1hdEZlYXR1cmVCaXQuU0FNUExFRF9URVhUVVJFIHwgRm9ybWF0RmVhdHVyZUJpdC5MSU5FQVJfRklMVEVSO1xyXG4gICAgY29uc3QgZGV2aWNlID0gcHBsLmRldmljZTtcclxuICAgIC8vIFBsYXRmb3JtXHJcbiAgICBjb25maWdzLmlzV2ViID0gIXN5cy5pc05hdGl2ZTtcclxuICAgIGNvbmZpZ3MuaXNXZWJHTDEgPSBkZXZpY2UuZ2Z4QVBJID09PSBnZnguQVBJLldFQkdMO1xyXG4gICAgY29uZmlncy5pc1dlYkdMMiA9IGRldmljZS5nZnhBUEkgPT09IGdmeC5BUEkuV0VCR0wyO1xyXG4gICAgY29uZmlncy5pc1dlYkdQVSA9IGRldmljZS5nZnhBUEkgPT09IGdmeC5BUEkuV0VCR1BVO1xyXG4gICAgY29uZmlncy5pc01vYmlsZSA9IHN5cy5pc01vYmlsZTtcclxuXHJcbiAgICAvLyBSZW5kZXJpbmdcclxuICAgIGNvbmZpZ3MuaXNIRFIgPSBwcGwucGlwZWxpbmVTY2VuZURhdGEuaXNIRFI7IC8vIEhhcyB0b25lIG1hcHBpbmdcclxuICAgIGNvbmZpZ3MudXNlRmxvYXRPdXRwdXQgPSBwcGwuZ2V0TWFjcm9Cb29sKCdDQ19VU0VfRkxPQVRfT1VUUFVUJyk7XHJcbiAgICBjb25maWdzLnRvbmVNYXBwaW5nVHlwZSA9IHBwbC5waXBlbGluZVNjZW5lRGF0YS5wb3N0U2V0dGluZ3MudG9uZU1hcHBpbmdUeXBlO1xyXG4gICAgLy8gU2hhZG93XHJcbiAgICBjb25zdCBzaGFkb3dJbmZvID0gcHBsLnBpcGVsaW5lU2NlbmVEYXRhLnNoYWRvd3M7XHJcbiAgICBjb25maWdzLnNoYWRvd0VuYWJsZWQgPSBzaGFkb3dJbmZvLmVuYWJsZWQ7XHJcbiAgICBjb25maWdzLnNoYWRvd01hcEZvcm1hdCA9IHBpcGVsaW5lLnN1cHBvcnRzUjMyRmxvYXRUZXh0dXJlKHBwbC5kZXZpY2UpID8gRm9ybWF0LlIzMkYgOiBGb3JtYXQuUkdCQTg7XHJcbiAgICBjb25maWdzLnNoYWRvd01hcFNpemUuc2V0KHNoYWRvd0luZm8uc2l6ZSk7XHJcbiAgICBjb25maWdzLnVzZVBsYW5hclNoYWRvdyA9IHNoYWRvd0luZm8uZW5hYmxlZCAmJiBzaGFkb3dJbmZvLnR5cGUgPT09IHJlbmRlcmVyLnNjZW5lLlNoYWRvd1R5cGUuUGxhbmFyO1xyXG4gICAgLy8gRGV2aWNlXHJcbiAgICBjb25maWdzLnNjcmVlblNwYWNlU2lnblkgPSBwcGwuZGV2aWNlLmNhcGFiaWxpdGllcy5zY3JlZW5TcGFjZVNpZ25ZO1xyXG4gICAgY29uZmlncy5zdXBwb3J0RGVwdGhTYW1wbGUgPSAocHBsLmRldmljZS5nZXRGb3JtYXRGZWF0dXJlcyhGb3JtYXQuREVQVEhfU1RFTkNJTCkgJiBzYW1wbGVGZWF0dXJlKSA9PT0gc2FtcGxlRmVhdHVyZTtcclxuICAgIC8vIENvbnN0YW50c1xyXG4gICAgY29uc3Qgc2NyZWVuU3BhY2VTaWduWSA9IGRldmljZS5jYXBhYmlsaXRpZXMuc2NyZWVuU3BhY2VTaWduWTtcclxuICAgIGNvbmZpZ3MucGxhdGZvcm0ueCA9IGNvbmZpZ3MuaXNNb2JpbGUgPyAxLjAgOiAwLjA7XHJcbiAgICBjb25maWdzLnBsYXRmb3JtLncgPSAoc2NyZWVuU3BhY2VTaWduWSAqIDAuNSArIDAuNSkgPDwgMSB8IChkZXZpY2UuY2FwYWJpbGl0aWVzLmNsaXBTcGFjZVNpZ25ZICogMC41ICsgMC41KTtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBQaXBlbGluZVNldHRpbmdzMiBleHRlbmRzIFBpcGVsaW5lU2V0dGluZ3Mge1xyXG4gICAgX3Bhc3Nlcz86IHJlbmRlcmluZy5QaXBlbGluZVBhc3NCdWlsZGVyW107XHJcbn1cclxuXHJcbmNvbnN0IGRlZmF1bHRTZXR0aW5ncyA9IG1ha2VQaXBlbGluZVNldHRpbmdzKCk7XHJcblxyXG5leHBvcnQgY2xhc3MgQ2FtZXJhQ29uZmlncyB7XHJcbiAgICBzZXR0aW5nczogUGlwZWxpbmVTZXR0aW5ncyA9IGRlZmF1bHRTZXR0aW5ncztcclxuICAgIC8vIFdpbmRvd1xyXG4gICAgaXNNYWluR2FtZVdpbmRvdyA9IGZhbHNlO1xyXG4gICAgcmVuZGVyV2luZG93SWQgPSAwO1xyXG4gICAgLy8gQ2FtZXJhXHJcbiAgICBjb2xvck5hbWUgPSAnJztcclxuICAgIGRlcHRoU3RlbmNpbE5hbWUgPSAnJztcclxuICAgIC8vIFBpcGVsaW5lXHJcbiAgICBlbmFibGVGdWxsUGlwZWxpbmUgPSBmYWxzZTtcclxuICAgIGVuYWJsZVByb2ZpbGVyID0gZmFsc2U7XHJcbiAgICByZW1haW5pbmdQYXNzZXMgPSAwO1xyXG4gICAgLy8gU2hhZGluZyBTY2FsZVxyXG4gICAgZW5hYmxlU2hhZGluZ1NjYWxlID0gZmFsc2U7XHJcbiAgICBzaGFkaW5nU2NhbGUgPSAxLjA7XHJcbiAgICBuYXRpdmVXaWR0aCA9IDE7XHJcbiAgICBuYXRpdmVIZWlnaHQgPSAxO1xyXG4gICAgd2lkdGggPSAxOyAvLyBTY2FsZWQgd2lkdGhcclxuICAgIGhlaWdodCA9IDE7IC8vIFNjYWxlZCBoZWlnaHRcclxuICAgIC8vIFJhZGlhbmNlXHJcbiAgICBlbmFibGVIRFIgPSBmYWxzZTtcclxuICAgIHJhZGlhbmNlRm9ybWF0ID0gZ2Z4LkZvcm1hdC5SR0JBODtcclxuICAgIC8vIFRvbmUgTWFwcGluZ1xyXG4gICAgY29weUFuZFRvbmVtYXBNYXRlcmlhbDogTWF0ZXJpYWwgfCBudWxsID0gbnVsbDtcclxuICAgIC8vIERlcHRoXHJcbiAgICAvKiogQGVuIG11dGFibGUgKi9cclxuICAgIGVuYWJsZVN0b3JlU2NlbmVEZXB0aCA9IGZhbHNlO1xyXG59XHJcblxyXG5jb25zdCBzQ2xlYXJDb2xvclRyYW5zcGFyZW50QmxhY2sgPSBuZXcgQ29sb3IoMCwgMCwgMCwgMCk7XHJcblxyXG5mdW5jdGlvbiBzb3J0UGlwZWxpbmVQYXNzQnVpbGRlcnNCeUNvbmZpZ09yZGVyKHBhc3NCdWlsZGVyczogcmVuZGVyaW5nLlBpcGVsaW5lUGFzc0J1aWxkZXJbXSk6IHZvaWQge1xyXG4gICAgcGFzc0J1aWxkZXJzLnNvcnQoKGEsIGIpID0+IHtcclxuICAgICAgICByZXR1cm4gYS5nZXRDb25maWdPcmRlcigpIC0gYi5nZXRDb25maWdPcmRlcigpO1xyXG4gICAgfSk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIHNvcnRQaXBlbGluZVBhc3NCdWlsZGVyc0J5UmVuZGVyT3JkZXIocGFzc0J1aWxkZXJzOiByZW5kZXJpbmcuUGlwZWxpbmVQYXNzQnVpbGRlcltdKTogdm9pZCB7XHJcbiAgICBwYXNzQnVpbGRlcnMuc29ydCgoYSwgYikgPT4ge1xyXG4gICAgICAgIHJldHVybiBhLmdldFJlbmRlck9yZGVyKCkgLSBiLmdldFJlbmRlck9yZGVyKCk7XHJcbiAgICB9KTtcclxufVxyXG5cclxuZnVuY3Rpb24gYWRkQ29weVRvU2NyZWVuUGFzcyhcclxuICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyxcclxuICAgIGlucHV0OiBzdHJpbmcsXHJcbik6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyIHtcclxuICAgIGFzc2VydCghIWNhbWVyYUNvbmZpZ3MuY29weUFuZFRvbmVtYXBNYXRlcmlhbCk7XHJcbiAgICBjb25zdCBwYXNzID0gcHBsLmFkZFJlbmRlclBhc3MoXHJcbiAgICAgICAgY2FtZXJhQ29uZmlncy5uYXRpdmVXaWR0aCxcclxuICAgICAgICBjYW1lcmFDb25maWdzLm5hdGl2ZUhlaWdodCxcclxuICAgICAgICAnY2MtdG9uZS1tYXBwaW5nJyk7XHJcbiAgICBwYXNzLmFkZFJlbmRlclRhcmdldChcclxuICAgICAgICBjYW1lcmFDb25maWdzLmNvbG9yTmFtZSxcclxuICAgICAgICBMb2FkT3AuQ0xFQVIsIFN0b3JlT3AuU1RPUkUsXHJcbiAgICAgICAgc0NsZWFyQ29sb3JUcmFuc3BhcmVudEJsYWNrKTtcclxuICAgIHBhc3MuYWRkVGV4dHVyZShpbnB1dCwgJ2lucHV0VGV4dHVyZScpO1xyXG4gICAgcGFzcy5hZGRRdWV1ZShyZW5kZXJpbmcuUXVldWVIaW50Lk9QQVFVRSlcclxuICAgICAgICAuYWRkRnVsbHNjcmVlblF1YWQoY2FtZXJhQ29uZmlncy5jb3B5QW5kVG9uZW1hcE1hdGVyaWFsLCAxKTtcclxuICAgIHJldHVybiBwYXNzO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZ2V0UGluZ1BvbmdSZW5kZXJUYXJnZXQocHJldk5hbWU6IHN0cmluZywgcHJlZml4OiBzdHJpbmcsIGlkOiBudW1iZXIpOiBzdHJpbmcge1xyXG4gICAgaWYgKHByZXZOYW1lLnN0YXJ0c1dpdGgocHJlZml4KSkge1xyXG4gICAgICAgIHJldHVybiBgJHtwcmVmaXh9JHsxIC0gTnVtYmVyKHByZXZOYW1lLmNoYXJBdChwcmVmaXgubGVuZ3RoKSl9XyR7aWR9YDtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgcmV0dXJuIGAke3ByZWZpeH0wXyR7aWR9YDtcclxuICAgIH1cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBQaXBlbGluZUNvbnRleHQge1xyXG4gICAgY29sb3JOYW1lOiBzdHJpbmc7XHJcbiAgICBkZXB0aFN0ZW5jaWxOYW1lOiBzdHJpbmc7XHJcbn1cclxuXHJcbmNsYXNzIEZvcndhcmRMaWdodGluZyB7XHJcbiAgICAvLyBBY3RpdmUgbGlnaHRzXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IGxpZ2h0czogcmVuZGVyZXIuc2NlbmUuTGlnaHRbXSA9IFtdO1xyXG4gICAgLy8gQWN0aXZlIHNwb3QgbGlnaHRzIHdpdGggc2hhZG93cyAoTXV0dWFsbHkgZXhjbHVzaXZlIHdpdGggYGxpZ2h0c2ApXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IHNoYWRvd0VuYWJsZWRTcG90TGlnaHRzOiByZW5kZXJlci5zY2VuZS5TcG90TGlnaHRbXSA9IFtdO1xyXG5cclxuICAgIC8vIEludGVybmFsIGNhY2hlZCByZXNvdXJjZXNcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgX3NwaGVyZSA9IFNwaGVyZS5jcmVhdGUoMCwgMCwgMCwgMSk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9ib3VuZGluZ0JveCA9IG5ldyBBQUJCKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9yYW5nZWREaXJMaWdodEJvdW5kaW5nQm94ID0gbmV3IEFBQkIoMC4wLCAwLjAsIDAuMCwgMC41LCAwLjUsIDAuNSk7XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgLy8gSW50ZXJmYWNlXHJcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICBwdWJsaWMgY3VsbExpZ2h0cyhzY2VuZTogcmVuZGVyZXIuUmVuZGVyU2NlbmUsIGZydXN0dW06IGdlb21ldHJ5LkZydXN0dW0sIGNhbWVyYVBvcz86IFZlYzMpOiB2b2lkIHtcclxuICAgICAgICAvLyBUT0RPKHpob3V6aGVuZ2xvbmcpOiBNYWtlIGxpZ2h0IGN1bGxpbmcgbmF0aXZlXHJcbiAgICAgICAgdGhpcy5saWdodHMubGVuZ3RoID0gMDtcclxuICAgICAgICB0aGlzLnNoYWRvd0VuYWJsZWRTcG90TGlnaHRzLmxlbmd0aCA9IDA7XHJcbiAgICAgICAgLy8gc3BvdCBsaWdodHNcclxuICAgICAgICBmb3IgKGNvbnN0IGxpZ2h0IG9mIHNjZW5lLnNwb3RMaWdodHMpIHtcclxuICAgICAgICAgICAgaWYgKGxpZ2h0LmJha2VkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBTcGhlcmUuc2V0KHRoaXMuX3NwaGVyZSwgbGlnaHQucG9zaXRpb24ueCwgbGlnaHQucG9zaXRpb24ueSwgbGlnaHQucG9zaXRpb24ueiwgbGlnaHQucmFuZ2UpO1xyXG4gICAgICAgICAgICBpZiAoaW50ZXJzZWN0LnNwaGVyZUZydXN0dW0odGhpcy5fc3BoZXJlLCBmcnVzdHVtKSkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGxpZ2h0LnNoYWRvd0VuYWJsZWQpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnNoYWRvd0VuYWJsZWRTcG90TGlnaHRzLnB1c2gobGlnaHQpO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmxpZ2h0cy5wdXNoKGxpZ2h0KTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICAvLyBzcGhlcmUgbGlnaHRzXHJcbiAgICAgICAgZm9yIChjb25zdCBsaWdodCBvZiBzY2VuZS5zcGhlcmVMaWdodHMpIHtcclxuICAgICAgICAgICAgaWYgKGxpZ2h0LmJha2VkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBTcGhlcmUuc2V0KHRoaXMuX3NwaGVyZSwgbGlnaHQucG9zaXRpb24ueCwgbGlnaHQucG9zaXRpb24ueSwgbGlnaHQucG9zaXRpb24ueiwgbGlnaHQucmFuZ2UpO1xyXG4gICAgICAgICAgICBpZiAoaW50ZXJzZWN0LnNwaGVyZUZydXN0dW0odGhpcy5fc3BoZXJlLCBmcnVzdHVtKSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5saWdodHMucHVzaChsaWdodCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgLy8gcG9pbnQgbGlnaHRzXHJcbiAgICAgICAgZm9yIChjb25zdCBsaWdodCBvZiBzY2VuZS5wb2ludExpZ2h0cykge1xyXG4gICAgICAgICAgICBpZiAobGlnaHQuYmFrZWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIFNwaGVyZS5zZXQodGhpcy5fc3BoZXJlLCBsaWdodC5wb3NpdGlvbi54LCBsaWdodC5wb3NpdGlvbi55LCBsaWdodC5wb3NpdGlvbi56LCBsaWdodC5yYW5nZSk7XHJcbiAgICAgICAgICAgIGlmIChpbnRlcnNlY3Quc3BoZXJlRnJ1c3R1bSh0aGlzLl9zcGhlcmUsIGZydXN0dW0pKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmxpZ2h0cy5wdXNoKGxpZ2h0KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICAvLyByYW5nZWQgZGlyIGxpZ2h0c1xyXG4gICAgICAgIGZvciAoY29uc3QgbGlnaHQgb2Ygc2NlbmUucmFuZ2VkRGlyTGlnaHRzKSB7XHJcbiAgICAgICAgICAgIEFBQkIudHJhbnNmb3JtKHRoaXMuX2JvdW5kaW5nQm94LCB0aGlzLl9yYW5nZWREaXJMaWdodEJvdW5kaW5nQm94LCBsaWdodC5ub2RlIS5nZXRXb3JsZE1hdHJpeCgpKTtcclxuICAgICAgICAgICAgaWYgKGludGVyc2VjdC5hYWJiRnJ1c3R1bSh0aGlzLl9ib3VuZGluZ0JveCwgZnJ1c3R1bSkpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMubGlnaHRzLnB1c2gobGlnaHQpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoY2FtZXJhUG9zKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2hhZG93RW5hYmxlZFNwb3RMaWdodHMuc29ydChcclxuICAgICAgICAgICAgICAgIChsaHMsIHJocykgPT4gVmVjMy5zcXVhcmVkRGlzdGFuY2UoY2FtZXJhUG9zLCBsaHMucG9zaXRpb24pIC0gVmVjMy5zcXVhcmVkRGlzdGFuY2UoY2FtZXJhUG9zLCByaHMucG9zaXRpb24pLFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZExpZ2h0UXVldWVzKGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLCBwYXNzOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlcik6IHZvaWQge1xyXG4gICAgICAgIGZvciAoY29uc3QgbGlnaHQgb2YgdGhpcy5saWdodHMpIHtcclxuICAgICAgICAgICAgY29uc3QgcXVldWUgPSBwYXNzLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuQkxFTkQsICdmb3J3YXJkLWFkZCcpO1xyXG4gICAgICAgICAgICBzd2l0Y2ggKGxpZ2h0LnR5cGUpIHtcclxuICAgICAgICAgICAgICAgIGNhc2UgTGlnaHRUeXBlLlNQSEVSRTpcclxuICAgICAgICAgICAgICAgICAgICBxdWV1ZS5uYW1lID0gJ3NwaGVyZS1saWdodCc7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICBjYXNlIExpZ2h0VHlwZS5TUE9UOlxyXG4gICAgICAgICAgICAgICAgICAgIHF1ZXVlLm5hbWUgPSAnc3BvdC1saWdodCc7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICBjYXNlIExpZ2h0VHlwZS5QT0lOVDpcclxuICAgICAgICAgICAgICAgICAgICBxdWV1ZS5uYW1lID0gJ3BvaW50LWxpZ2h0JztcclxuICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgIGNhc2UgTGlnaHRUeXBlLlJBTkdFRF9ESVJFQ1RJT05BTDpcclxuICAgICAgICAgICAgICAgICAgICBxdWV1ZS5uYW1lID0gJ3JhbmdlZC1kaXJlY3Rpb25hbC1saWdodCc7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxyXG4gICAgICAgICAgICAgICAgICAgIHF1ZXVlLm5hbWUgPSAndW5rbm93bi1saWdodCc7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcXVldWUuYWRkU2NlbmUoXHJcbiAgICAgICAgICAgICAgICBjYW1lcmEsXHJcbiAgICAgICAgICAgICAgICByZW5kZXJpbmcuU2NlbmVGbGFncy5CTEVORCxcclxuICAgICAgICAgICAgICAgIGxpZ2h0LFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHB1YmxpYyBhZGRTcG90bGlnaHRTaGFkb3dQYXNzZXMoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICBtYXhOdW1TaGFkb3dNYXBzOiBudW1iZXIsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBsZXQgaSA9IDA7XHJcbiAgICAgICAgZm9yIChjb25zdCBsaWdodCBvZiB0aGlzLnNoYWRvd0VuYWJsZWRTcG90TGlnaHRzKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHNoYWRvd01hcFNpemUgPSBwcGwucGlwZWxpbmVTY2VuZURhdGEuc2hhZG93cy5zaXplO1xyXG4gICAgICAgICAgICBjb25zdCBzaGFkb3dQYXNzID0gcHBsLmFkZFJlbmRlclBhc3Moc2hhZG93TWFwU2l6ZS54LCBzaGFkb3dNYXBTaXplLnksICdkZWZhdWx0Jyk7XHJcbiAgICAgICAgICAgIHNoYWRvd1Bhc3MubmFtZSA9IGBTcG90TGlnaHRTaGFkb3dQYXNzJHtpfWA7XHJcbiAgICAgICAgICAgIHNoYWRvd1Bhc3MuYWRkUmVuZGVyVGFyZ2V0KGBTcG90U2hhZG93TWFwJHtpfWAsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5TVE9SRSwgbmV3IENvbG9yKDEsIDEsIDEsIDEpKTtcclxuICAgICAgICAgICAgc2hhZG93UGFzcy5hZGREZXB0aFN0ZW5jaWwoYFNwb3RTaGFkb3dEZXB0aCR7aX1gLCBMb2FkT3AuQ0xFQVIsIFN0b3JlT3AuRElTQ0FSRCk7XHJcbiAgICAgICAgICAgIHNoYWRvd1Bhc3MuYWRkUXVldWUocmVuZGVyaW5nLlF1ZXVlSGludC5OT05FLCAnc2hhZG93LWNhc3RlcicpXHJcbiAgICAgICAgICAgICAgICAuYWRkU2NlbmUoY2FtZXJhLCByZW5kZXJpbmcuU2NlbmVGbGFncy5PUEFRVUUgfCByZW5kZXJpbmcuU2NlbmVGbGFncy5NQVNLIHwgcmVuZGVyaW5nLlNjZW5lRmxhZ3MuU0hBRE9XX0NBU1RFUilcclxuICAgICAgICAgICAgICAgIC51c2VMaWdodEZydXN0dW0obGlnaHQpO1xyXG4gICAgICAgICAgICArK2k7XHJcbiAgICAgICAgICAgIGlmIChpID49IG1heE51bVNoYWRvd01hcHMpIHtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHVibGljIGFkZExpZ2h0UXVldWVzKHBhc3M6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLCBtYXhOdW1TaGFkb3dNYXBzOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLl9hZGRMaWdodFF1ZXVlcyhjYW1lcmEsIHBhc3MpO1xyXG4gICAgICAgIGxldCBpID0gMDtcclxuICAgICAgICBmb3IgKGNvbnN0IGxpZ2h0IG9mIHRoaXMuc2hhZG93RW5hYmxlZFNwb3RMaWdodHMpIHtcclxuICAgICAgICAgICAgLy8gQWRkIHNwb3QtbGlnaHQgcGFzc1xyXG4gICAgICAgICAgICAvLyBTYXZlIGxhc3QgUmVuZGVyUGFzcyB0byB0aGUgYHBhc3NgIHZhcmlhYmxlXHJcbiAgICAgICAgICAgIC8vIFRPRE8oemhvdXpoZW5nbG9uZyk6IEZpeCBwZXIgcXVldWUgYWRkVGV4dHVyZVxyXG4gICAgICAgICAgICBwYXNzLmFkZFRleHR1cmUoYFNwb3RTaGFkb3dNYXAke2l9YCwgJ2NjX3Nwb3RTaGFkb3dNYXAnKTtcclxuICAgICAgICAgICAgY29uc3QgcXVldWUgPSBwYXNzLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuQkxFTkQsICdmb3J3YXJkLWFkZCcpO1xyXG4gICAgICAgICAgICBxdWV1ZS5hZGRTY2VuZShjYW1lcmEsIHJlbmRlcmluZy5TY2VuZUZsYWdzLkJMRU5ELCBsaWdodCk7XHJcbiAgICAgICAgICAgICsraTtcclxuICAgICAgICAgICAgaWYgKGkgPj0gbWF4TnVtU2hhZG93TWFwcykge1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gTm90aWNlOiBGb3J3YXJkTGlnaHRpbmcgY2Fubm90IGhhbmRsZSBhIGxvdCBvZiBsaWdodHMuXHJcbiAgICAvLyBJZiB0aGVyZSBhcmUgdG9vIG1hbnkgbGlnaHRzLCB0aGUgcGVyZm9ybWFuY2Ugd2lsbCBiZSB2ZXJ5IHBvb3IuXHJcbiAgICAvLyBJZiBtYW55IGxpZ2h0cyBhcmUgbmVlZGVkLCBwbGVhc2UgaW1wbGVtZW50IGEgZm9yd2FyZCsgb3IgZGVmZXJyZWQgcmVuZGVyaW5nIHBpcGVsaW5lLlxyXG4gICAgcHVibGljIGFkZExpZ2h0UGFzc2VzKFxyXG4gICAgICAgIGNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGRlcHRoU3RlbmNpbE5hbWU6IHN0cmluZyxcclxuICAgICAgICBkZXB0aFN0ZW5jaWxTdG9yZU9wOiBnZnguU3RvcmVPcCxcclxuICAgICAgICBpZDogbnVtYmVyLCAvLyB3aW5kb3cgaWRcclxuICAgICAgICB3aWR0aDogbnVtYmVyLFxyXG4gICAgICAgIGhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgIHZpZXdwb3J0OiBnZnguVmlld3BvcnQsXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBwYXNzOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlcixcclxuICAgICk6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyIHtcclxuICAgICAgICB0aGlzLl9hZGRMaWdodFF1ZXVlcyhjYW1lcmEsIHBhc3MpO1xyXG5cclxuICAgICAgICBsZXQgY291bnQgPSAwO1xyXG4gICAgICAgIGNvbnN0IHNoYWRvd01hcFNpemUgPSBwcGwucGlwZWxpbmVTY2VuZURhdGEuc2hhZG93cy5zaXplO1xyXG4gICAgICAgIGZvciAoY29uc3QgbGlnaHQgb2YgdGhpcy5zaGFkb3dFbmFibGVkU3BvdExpZ2h0cykge1xyXG4gICAgICAgICAgICBjb25zdCBzaGFkb3dQYXNzID0gcHBsLmFkZFJlbmRlclBhc3Moc2hhZG93TWFwU2l6ZS54LCBzaGFkb3dNYXBTaXplLnksICdkZWZhdWx0Jyk7XHJcbiAgICAgICAgICAgIHNoYWRvd1Bhc3MubmFtZSA9ICdTcG90bGlnaHRTaGFkb3dQYXNzJztcclxuICAgICAgICAgICAgLy8gUmV1c2UgY3NtIHNoYWRvdyBtYXBcclxuICAgICAgICAgICAgc2hhZG93UGFzcy5hZGRSZW5kZXJUYXJnZXQoYFNoYWRvd01hcCR7aWR9YCwgTG9hZE9wLkNMRUFSLCBTdG9yZU9wLlNUT1JFLCBuZXcgQ29sb3IoMSwgMSwgMSwgMSkpO1xyXG4gICAgICAgICAgICBzaGFkb3dQYXNzLmFkZERlcHRoU3RlbmNpbChgU2hhZG93RGVwdGgke2lkfWAsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5ESVNDQVJEKTtcclxuICAgICAgICAgICAgc2hhZG93UGFzcy5hZGRRdWV1ZShyZW5kZXJpbmcuUXVldWVIaW50Lk5PTkUsICdzaGFkb3ctY2FzdGVyJylcclxuICAgICAgICAgICAgICAgIC5hZGRTY2VuZShjYW1lcmEsIHJlbmRlcmluZy5TY2VuZUZsYWdzLk9QQVFVRSB8IHJlbmRlcmluZy5TY2VuZUZsYWdzLk1BU0sgfCByZW5kZXJpbmcuU2NlbmVGbGFncy5TSEFET1dfQ0FTVEVSKVxyXG4gICAgICAgICAgICAgICAgLnVzZUxpZ2h0RnJ1c3R1bShsaWdodCk7XHJcblxyXG4gICAgICAgICAgICAvLyBBZGQgc3BvdC1saWdodCBwYXNzXHJcbiAgICAgICAgICAgIC8vIFNhdmUgbGFzdCBSZW5kZXJQYXNzIHRvIHRoZSBgcGFzc2AgdmFyaWFibGVcclxuICAgICAgICAgICAgKytjb3VudDtcclxuICAgICAgICAgICAgY29uc3Qgc3RvcmVPcCA9IGNvdW50ID09PSB0aGlzLnNoYWRvd0VuYWJsZWRTcG90TGlnaHRzLmxlbmd0aFxyXG4gICAgICAgICAgICAgICAgPyBkZXB0aFN0ZW5jaWxTdG9yZU9wXHJcbiAgICAgICAgICAgICAgICA6IFN0b3JlT3AuU1RPUkU7XHJcblxyXG4gICAgICAgICAgICBwYXNzID0gcHBsLmFkZFJlbmRlclBhc3Mod2lkdGgsIGhlaWdodCwgJ2RlZmF1bHQnKTtcclxuICAgICAgICAgICAgcGFzcy5uYW1lID0gJ1Nwb3RsaWdodFdpdGhTaGFkb3dNYXAnO1xyXG4gICAgICAgICAgICBwYXNzLnNldFZpZXdwb3J0KHZpZXdwb3J0KTtcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuTE9BRCk7XHJcbiAgICAgICAgICAgIHBhc3MuYWRkRGVwdGhTdGVuY2lsKGRlcHRoU3RlbmNpbE5hbWUsIExvYWRPcC5MT0FELCBzdG9yZU9wKTtcclxuICAgICAgICAgICAgcGFzcy5hZGRUZXh0dXJlKGBTaGFkb3dNYXAke2lkfWAsICdjY19zcG90U2hhZG93TWFwJyk7XHJcbiAgICAgICAgICAgIGNvbnN0IHF1ZXVlID0gcGFzcy5hZGRRdWV1ZShyZW5kZXJpbmcuUXVldWVIaW50LkJMRU5ELCAnZm9yd2FyZC1hZGQnKTtcclxuICAgICAgICAgICAgcXVldWUuYWRkU2NlbmUoXHJcbiAgICAgICAgICAgICAgICBjYW1lcmEsXHJcbiAgICAgICAgICAgICAgICByZW5kZXJpbmcuU2NlbmVGbGFncy5CTEVORCxcclxuICAgICAgICAgICAgICAgIGxpZ2h0LFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gcGFzcztcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgaXNNdWx0aXBsZUxpZ2h0UGFzc2VzTmVlZGVkKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLnNoYWRvd0VuYWJsZWRTcG90TGlnaHRzLmxlbmd0aCA+IDA7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgRm9yd2FyZFBhc3NDb25maWdzIHtcclxuICAgIGVuYWJsZU1haW5MaWdodFNoYWRvd01hcDogYm9vbGVhbjtcclxuICAgIGVuYWJsZU1haW5MaWdodFBsYW5hclNoYWRvd01hcDogYm9vbGVhbjtcclxuICAgIGVuYWJsZVBsYW5hclJlZmxlY3Rpb25Qcm9iZTogYm9vbGVhbjtcclxuICAgIGVuYWJsZU1TQUE6IGJvb2xlYW47XHJcbiAgICBlbmFibGVTaW5nbGVGb3J3YXJkUGFzczogYm9vbGVhbjtcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIEJ1aWx0aW5Gb3J3YXJkUGFzc0J1aWxkZXIgaW1wbGVtZW50cyByZW5kZXJpbmcuUGlwZWxpbmVQYXNzQnVpbGRlciB7XHJcbiAgICBzdGF0aWMgQ29uZmlnT3JkZXIgPSAxMDA7XHJcbiAgICBzdGF0aWMgUmVuZGVyT3JkZXIgPSAxMDA7XHJcbiAgICBnZXRDb25maWdPcmRlcigpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiBCdWlsdGluRm9yd2FyZFBhc3NCdWlsZGVyLkNvbmZpZ09yZGVyO1xyXG4gICAgfVxyXG4gICAgZ2V0UmVuZGVyT3JkZXIoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gQnVpbHRpbkZvcndhcmRQYXNzQnVpbGRlci5SZW5kZXJPcmRlcjtcclxuICAgIH1cclxuICAgIGNvbmZpZ0NhbWVyYShcclxuICAgICAgICBjYW1lcmE6IFJlYWRvbmx5PHJlbmRlcmVyLnNjZW5lLkNhbWVyYT4sXHJcbiAgICAgICAgcGlwZWxpbmVDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBGb3J3YXJkUGFzc0NvbmZpZ3MpOiB2b2lkIHtcclxuICAgICAgICAvLyBTaGFkb3dcclxuICAgICAgICBjYW1lcmFDb25maWdzLmVuYWJsZU1haW5MaWdodFNoYWRvd01hcCA9IHBpcGVsaW5lQ29uZmlncy5zaGFkb3dFbmFibGVkXHJcbiAgICAgICAgICAgICYmICFwaXBlbGluZUNvbmZpZ3MudXNlUGxhbmFyU2hhZG93XHJcbiAgICAgICAgICAgICYmICEhY2FtZXJhLnNjZW5lXHJcbiAgICAgICAgICAgICYmICEhY2FtZXJhLnNjZW5lLm1haW5MaWdodFxyXG4gICAgICAgICAgICAmJiBjYW1lcmEuc2NlbmUubWFpbkxpZ2h0LnNoYWRvd0VuYWJsZWQ7XHJcblxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlTWFpbkxpZ2h0UGxhbmFyU2hhZG93TWFwID0gcGlwZWxpbmVDb25maWdzLnNoYWRvd0VuYWJsZWRcclxuICAgICAgICAgICAgJiYgcGlwZWxpbmVDb25maWdzLnVzZVBsYW5hclNoYWRvd1xyXG4gICAgICAgICAgICAmJiAhIWNhbWVyYS5zY2VuZVxyXG4gICAgICAgICAgICAmJiAhIWNhbWVyYS5zY2VuZS5tYWluTGlnaHRcclxuICAgICAgICAgICAgJiYgY2FtZXJhLnNjZW5lLm1haW5MaWdodC5zaGFkb3dFbmFibGVkO1xyXG5cclxuICAgICAgICAvLyBSZWZsZWN0aW9uIFByb2JlXHJcbiAgICAgICAgY2FtZXJhQ29uZmlncy5lbmFibGVQbGFuYXJSZWZsZWN0aW9uUHJvYmUgPSBjYW1lcmFDb25maWdzLmlzTWFpbkdhbWVXaW5kb3dcclxuICAgICAgICAgICAgfHwgY2FtZXJhLmNhbWVyYVVzYWdlID09PSBDYW1lcmFVc2FnZS5TQ0VORV9WSUVXXHJcbiAgICAgICAgICAgIHx8IGNhbWVyYS5jYW1lcmFVc2FnZSA9PT0gQ2FtZXJhVXNhZ2UuR0FNRV9WSUVXO1xyXG5cclxuICAgICAgICAvLyBNU0FBXHJcbiAgICAgICAgY2FtZXJhQ29uZmlncy5lbmFibGVNU0FBID0gY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5tc2FhLmVuYWJsZWRcclxuICAgICAgICAgICAgJiYgKCFwaXBlbGluZUNvbmZpZ3MuaXNXZWJHTDIgfHwgKGNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzID4gMCB8fCAoIW1hY3JvLkVOQUJMRV9XRUJHTF9BTlRJQUxJQVMgJiYgbWFjcm8uRU5BQkxFX1RSQU5TUEFSRU5UX0NBTlZBUykpKVxyXG4gICAgICAgICAgICAmJiAhY2FtZXJhQ29uZmlncy5lbmFibGVTdG9yZVNjZW5lRGVwdGggLy8gQ2Fubm90IHN0b3JlIE1TIGRlcHRoLCByZXNvbHZlIGRlcHRoIGlzIGFsc28gbm90IGNyb3NzLXBsYXRmb3JtXHJcbiAgICAgICAgICAgICYmICFwaXBlbGluZUNvbmZpZ3MuaXNXZWJHTDE7XHJcblxyXG4gICAgICAgIC8vIEZvcndhcmQgcmVuZGVyaW5nIChEZXBlbmQgb24gTVNBQSBhbmQgVEJSKVxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2luZ2xlRm9yd2FyZFBhc3NcclxuICAgICAgICAgICAgPSBwaXBlbGluZUNvbmZpZ3MuaXNNb2JpbGUgfHwgY2FtZXJhQ29uZmlncy5lbmFibGVNU0FBO1xyXG5cclxuICAgICAgICArK2NhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzO1xyXG4gICAgfVxyXG4gICAgd2luZG93UmVzaXplKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgcHBsQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBSZWFkb25seTxDYW1lcmFDb25maWdzICYgRm9yd2FyZFBhc3NDb25maWdzPixcclxuICAgICAgICB3aW5kb3c6IHJlbmRlcmVyLlJlbmRlcldpbmRvdyxcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICBuYXRpdmVXaWR0aDogbnVtYmVyLFxyXG4gICAgICAgIG5hdGl2ZUhlaWdodDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgUmVzb3VyY2VGbGFncyA9IHJlbmRlcmluZy5SZXNvdXJjZUZsYWdzO1xyXG4gICAgICAgIGNvbnN0IFJlc291cmNlUmVzaWRlbmN5ID0gcmVuZGVyaW5nLlJlc291cmNlUmVzaWRlbmN5O1xyXG4gICAgICAgIGNvbnN0IGlkID0gd2luZG93LnJlbmRlcldpbmRvd0lkO1xyXG4gICAgICAgIGNvbnN0IHNldHRpbmdzID0gY2FtZXJhQ29uZmlncy5zZXR0aW5ncztcclxuXHJcbiAgICAgICAgY29uc3Qgd2lkdGggPSBjYW1lcmFDb25maWdzLmVuYWJsZVNoYWRpbmdTY2FsZVxyXG4gICAgICAgICAgICA/IE1hdGgubWF4KE1hdGguZmxvb3IobmF0aXZlV2lkdGggKiBjYW1lcmFDb25maWdzLnNoYWRpbmdTY2FsZSksIDEpXHJcbiAgICAgICAgICAgIDogbmF0aXZlV2lkdGg7XHJcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gY2FtZXJhQ29uZmlncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgPyBNYXRoLm1heChNYXRoLmZsb29yKG5hdGl2ZUhlaWdodCAqIGNhbWVyYUNvbmZpZ3Muc2hhZGluZ1NjYWxlKSwgMSlcclxuICAgICAgICAgICAgOiBuYXRpdmVIZWlnaHQ7XHJcblxyXG4gICAgICAgIC8vIE1zYWFSYWRpYW5jZVxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZU1TQUEpIHtcclxuICAgICAgICAgICAgLy8gTm90aWNlOiBXZSBuZXZlciBzdG9yZSBtdWx0aXNhbXBsZSByZXN1bHRzLlxyXG4gICAgICAgICAgICAvLyBUaGVzZSBzYW1wbGVzIGFyZSBhbHdheXMgcmVzb2x2ZWQgYW5kIGRpc2NhcmRlZCBhdCB0aGUgZW5kIG9mIHRoZSByZW5kZXIgcGFzcy5cclxuICAgICAgICAgICAgLy8gU28gdGhlIFJlc291cmNlUmVzaWRlbmN5IHNob3VsZCBiZSBNRU1PUllMRVNTLlxyXG4gICAgICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5lbmFibGVIRFIpIHtcclxuICAgICAgICAgICAgICAgIHBwbC5hZGRUZXh0dXJlKGBNc2FhUmFkaWFuY2Uke2lkfWAsIFRleHR1cmVUeXBlLlRFWDJELCBjYW1lcmFDb25maWdzLnJhZGlhbmNlRm9ybWF0LCB3aWR0aCwgaGVpZ2h0LCAxLCAxLCAxLFxyXG4gICAgICAgICAgICAgICAgICAgIHNldHRpbmdzLm1zYWEuc2FtcGxlQ291bnQsIFJlc291cmNlRmxhZ3MuQ09MT1JfQVRUQUNITUVOVCwgUmVzb3VyY2VSZXNpZGVuY3kuTUVNT1JZTEVTUyk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkVGV4dHVyZShgTXNhYVJhZGlhbmNlJHtpZH1gLCBUZXh0dXJlVHlwZS5URVgyRCwgRm9ybWF0LlJHQkE4LCB3aWR0aCwgaGVpZ2h0LCAxLCAxLCAxLFxyXG4gICAgICAgICAgICAgICAgICAgIHNldHRpbmdzLm1zYWEuc2FtcGxlQ291bnQsIFJlc291cmNlRmxhZ3MuQ09MT1JfQVRUQUNITUVOVCwgUmVzb3VyY2VSZXNpZGVuY3kuTUVNT1JZTEVTUyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcHBsLmFkZFRleHR1cmUoYE1zYWFEZXB0aFN0ZW5jaWwke2lkfWAsIFRleHR1cmVUeXBlLlRFWDJELCBGb3JtYXQuREVQVEhfU1RFTkNJTCwgd2lkdGgsIGhlaWdodCwgMSwgMSwgMSxcclxuICAgICAgICAgICAgICAgIHNldHRpbmdzLm1zYWEuc2FtcGxlQ291bnQsIFJlc291cmNlRmxhZ3MuREVQVEhfU1RFTkNJTF9BVFRBQ0hNRU5ULCBSZXNvdXJjZVJlc2lkZW5jeS5NRU1PUllMRVNTKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIE1haW5saWdodCBTaGFkb3dNYXBcclxuICAgICAgICBwcGwuYWRkUmVuZGVyVGFyZ2V0KFxyXG4gICAgICAgICAgICBgU2hhZG93TWFwJHtpZH1gLFxyXG4gICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcEZvcm1hdCxcclxuICAgICAgICAgICAgcHBsQ29uZmlncy5zaGFkb3dNYXBTaXplLngsXHJcbiAgICAgICAgICAgIHBwbENvbmZpZ3Muc2hhZG93TWFwU2l6ZS55LFxyXG4gICAgICAgICk7XHJcbiAgICAgICAgcHBsLmFkZERlcHRoU3RlbmNpbChcclxuICAgICAgICAgICAgYFNoYWRvd0RlcHRoJHtpZH1gLFxyXG4gICAgICAgICAgICBGb3JtYXQuREVQVEhfU1RFTkNJTCxcclxuICAgICAgICAgICAgcHBsQ29uZmlncy5zaGFkb3dNYXBTaXplLngsXHJcbiAgICAgICAgICAgIHBwbENvbmZpZ3Muc2hhZG93TWFwU2l6ZS55LFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vIFNwb3QtbGlnaHQgc2hhZG93IG1hcHNcclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5lbmFibGVTaW5nbGVGb3J3YXJkUGFzcykge1xyXG4gICAgICAgICAgICBjb25zdCBjb3VudCA9IHBwbENvbmZpZ3MubW9iaWxlTWF4U3BvdExpZ2h0U2hhZG93TWFwcztcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgIT09IGNvdW50OyArK2kpIHtcclxuICAgICAgICAgICAgICAgIHBwbC5hZGRSZW5kZXJUYXJnZXQoXHJcbiAgICAgICAgICAgICAgICAgICAgYFNwb3RTaGFkb3dNYXAke2l9YCxcclxuICAgICAgICAgICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcEZvcm1hdCxcclxuICAgICAgICAgICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcFNpemUueCxcclxuICAgICAgICAgICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcFNpemUueSxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkRGVwdGhTdGVuY2lsKFxyXG4gICAgICAgICAgICAgICAgICAgIGBTcG90U2hhZG93RGVwdGgke2l9YCxcclxuICAgICAgICAgICAgICAgICAgICBGb3JtYXQuREVQVEhfU1RFTkNJTCxcclxuICAgICAgICAgICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcFNpemUueCxcclxuICAgICAgICAgICAgICAgICAgICBwcGxDb25maWdzLnNoYWRvd01hcFNpemUueSxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBzZXR1cChcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIEZvcndhcmRQYXNzQ29uZmlncyxcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICBjb250ZXh0OiBQaXBlbGluZUNvbnRleHQpOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB8IHVuZGVmaW5lZCB7XHJcbiAgICAgICAgLy8gQWRkIGdsb2JhbCBjb25zdGFudHNcclxuICAgICAgICBwcGwuc2V0VmVjNCgnZ19wbGF0Zm9ybScsIHBwbENvbmZpZ3MucGxhdGZvcm0pO1xyXG5cclxuICAgICAgICBjb25zdCBpZCA9IGNhbWVyYS53aW5kb3cucmVuZGVyV2luZG93SWQ7XHJcblxyXG4gICAgICAgIGNvbnN0IHNjZW5lID0gY2FtZXJhLnNjZW5lITtcclxuICAgICAgICBjb25zdCBtYWluTGlnaHQgPSBzY2VuZS5tYWluTGlnaHQ7XHJcblxyXG4gICAgICAgIC0tY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXM7XHJcbiAgICAgICAgYXNzZXJ0KGNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzID49IDApO1xyXG5cclxuICAgICAgICAvLyBGb3J3YXJkIExpZ2h0aW5nIChMaWdodCBDdWxsaW5nKVxyXG4gICAgICAgIHRoaXMuZm9yd2FyZExpZ2h0aW5nLmN1bGxMaWdodHMoc2NlbmUsIGNhbWVyYS5mcnVzdHVtKTtcclxuXHJcbiAgICAgICAgLy8gTWFpbiBEaXJlY3Rpb25hbCBsaWdodCBDU00gU2hhZG93IE1hcFxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZU1haW5MaWdodFNoYWRvd01hcCkge1xyXG4gICAgICAgICAgICBhc3NlcnQoISFtYWluTGlnaHQpO1xyXG4gICAgICAgICAgICB0aGlzLl9hZGRDYXNjYWRlZFNoYWRvd01hcFBhc3MocHBsLCBwcGxDb25maWdzLCBpZCwgbWFpbkxpZ2h0LCBjYW1lcmEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gU3BvdCBsaWdodCBzaGFkb3cgbWFwcyAoTW9iaWxlIG9yIE1TQUEpXHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2luZ2xlRm9yd2FyZFBhc3MpIHtcclxuICAgICAgICAgICAgLy8gQ3VycmVudGx5LCBvbmx5IHN1cHBvcnQgMSBzcG90IGxpZ2h0IHdpdGggc2hhZG93IG1hcCBvbiBtb2JpbGUgcGxhdGZvcm0uXHJcbiAgICAgICAgICAgIC8vIFRPRE8oemhvdXpoZW5nbG9uZyk6IFJlbGV4IHRoaXMgbGltaXRhdGlvbi5cclxuICAgICAgICAgICAgdGhpcy5mb3J3YXJkTGlnaHRpbmcuYWRkU3BvdGxpZ2h0U2hhZG93UGFzc2VzKFxyXG4gICAgICAgICAgICAgICAgcHBsLCBjYW1lcmEsIHBwbENvbmZpZ3MubW9iaWxlTWF4U3BvdExpZ2h0U2hhZG93TWFwcyk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLl90cnlBZGRSZWZsZWN0aW9uUHJvYmVQYXNzZXMocHBsLCBjYW1lcmFDb25maWdzLCBpZCwgbWFpbkxpZ2h0LCBjYW1lcmEuc2NlbmUpO1xyXG5cclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXMgPiAwIHx8IGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlKSB7XHJcbiAgICAgICAgICAgIGNvbnRleHQuY29sb3JOYW1lID0gY2FtZXJhQ29uZmlncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgICAgID8gYFNjYWxlZFJhZGlhbmNlMF8ke2lkfWBcclxuICAgICAgICAgICAgICAgIDogYFJhZGlhbmNlMF8ke2lkfWA7XHJcbiAgICAgICAgICAgIGNvbnRleHQuZGVwdGhTdGVuY2lsTmFtZSA9IGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlXHJcbiAgICAgICAgICAgICAgICA/IGBTY2FsZWRTY2VuZURlcHRoXyR7aWR9YFxyXG4gICAgICAgICAgICAgICAgOiBgU2NlbmVEZXB0aF8ke2lkfWA7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgY29udGV4dC5jb2xvck5hbWUgPSBjYW1lcmFDb25maWdzLmNvbG9yTmFtZTtcclxuICAgICAgICAgICAgY29udGV4dC5kZXB0aFN0ZW5jaWxOYW1lID0gY2FtZXJhQ29uZmlncy5kZXB0aFN0ZW5jaWxOYW1lO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcGFzcyA9IHRoaXMuX2FkZEZvcndhcmRSYWRpYW5jZVBhc3NlcyhcclxuICAgICAgICAgICAgcHBsLCBwcGxDb25maWdzLCBjYW1lcmFDb25maWdzLCBpZCwgY2FtZXJhLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLCBjYW1lcmFDb25maWdzLmhlaWdodCwgbWFpbkxpZ2h0LFxyXG4gICAgICAgICAgICBjb250ZXh0LmNvbG9yTmFtZSwgY29udGV4dC5kZXB0aFN0ZW5jaWxOYW1lLFxyXG4gICAgICAgICAgICAhY2FtZXJhQ29uZmlncy5lbmFibGVNU0FBLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLmVuYWJsZVN0b3JlU2NlbmVEZXB0aCA/IFN0b3JlT3AuU1RPUkUgOiBTdG9yZU9wLkRJU0NBUkQpO1xyXG5cclxuICAgICAgICBpZiAoIWNhbWVyYUNvbmZpZ3MuZW5hYmxlU3RvcmVTY2VuZURlcHRoKSB7XHJcbiAgICAgICAgICAgIGNvbnRleHQuZGVwdGhTdGVuY2lsTmFtZSA9ICcnO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzID09PSAwICYmIGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBhZGRDb3B5VG9TY3JlZW5QYXNzKHBwbCwgcHBsQ29uZmlncywgY2FtZXJhQ29uZmlncywgY29udGV4dC5jb2xvck5hbWUpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHJldHVybiBwYXNzO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZENhc2NhZGVkU2hhZG93TWFwUGFzcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgaWQ6IG51bWJlcixcclxuICAgICAgICBsaWdodDogcmVuZGVyZXIuc2NlbmUuRGlyZWN0aW9uYWxMaWdodCxcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IFF1ZXVlSGludCA9IHJlbmRlcmluZy5RdWV1ZUhpbnQ7XHJcbiAgICAgICAgY29uc3QgU2NlbmVGbGFncyA9IHJlbmRlcmluZy5TY2VuZUZsYWdzO1xyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyBEeW5hbWljIHN0YXRlc1xyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICBjb25zdCBzaGFkb3dTaXplID0gcHBsLnBpcGVsaW5lU2NlbmVEYXRhLnNoYWRvd3Muc2l6ZTtcclxuICAgICAgICBjb25zdCB3aWR0aCA9IHNoYWRvd1NpemUueDtcclxuICAgICAgICBjb25zdCBoZWlnaHQgPSBzaGFkb3dTaXplLnk7XHJcblxyXG4gICAgICAgIGNvbnN0IHZpZXdwb3J0ID0gdGhpcy5fdmlld3BvcnQ7XHJcbiAgICAgICAgdmlld3BvcnQubGVmdCA9IHZpZXdwb3J0LnRvcCA9IDA7XHJcbiAgICAgICAgdmlld3BvcnQud2lkdGggPSB3aWR0aDtcclxuICAgICAgICB2aWV3cG9ydC5oZWlnaHQgPSBoZWlnaHQ7XHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyBDU00gU2hhZG93IE1hcFxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICBjb25zdCBwYXNzID0gcHBsLmFkZFJlbmRlclBhc3Mod2lkdGgsIGhlaWdodCwgJ2RlZmF1bHQnKTtcclxuICAgICAgICBwYXNzLm5hbWUgPSAnQ2FzY2FkZWRTaGFkb3dNYXAnO1xyXG4gICAgICAgIHBhc3MuYWRkUmVuZGVyVGFyZ2V0KGBTaGFkb3dNYXAke2lkfWAsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5TVE9SRSwgbmV3IENvbG9yKDEsIDEsIDEsIDEpKTtcclxuICAgICAgICBwYXNzLmFkZERlcHRoU3RlbmNpbChgU2hhZG93RGVwdGgke2lkfWAsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5ESVNDQVJEKTtcclxuICAgICAgICBjb25zdCBjc21MZXZlbCA9IHBwbC5waXBlbGluZVNjZW5lRGF0YS5jc21TdXBwb3J0ZWQgPyBsaWdodC5jc21MZXZlbCA6IDE7XHJcblxyXG4gICAgICAgIC8vIEFkZCBzaGFkb3cgbWFwIHZpZXdwb3J0c1xyXG4gICAgICAgIGZvciAobGV0IGxldmVsID0gMDsgbGV2ZWwgIT09IGNzbUxldmVsOyArK2xldmVsKSB7XHJcbiAgICAgICAgICAgIGdldENzbU1haW5MaWdodFZpZXdwb3J0KGxpZ2h0LCB3aWR0aCwgaGVpZ2h0LCBsZXZlbCwgdGhpcy5fdmlld3BvcnQsIHBwbENvbmZpZ3Muc2NyZWVuU3BhY2VTaWduWSk7XHJcbiAgICAgICAgICAgIGNvbnN0IHF1ZXVlID0gcGFzcy5hZGRRdWV1ZShRdWV1ZUhpbnQuTk9ORSwgJ3NoYWRvdy1jYXN0ZXInKTtcclxuICAgICAgICAgICAgaWYgKCFwcGxDb25maWdzLmlzV2ViR1BVKSB7IC8vIFRlbXBvcmFyeSB3b3JrYXJvdW5kIGZvciBXZWJHUFVcclxuICAgICAgICAgICAgICAgIHF1ZXVlLnNldFZpZXdwb3J0KHRoaXMuX3ZpZXdwb3J0KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBxdWV1ZVxyXG4gICAgICAgICAgICAgICAgLmFkZFNjZW5lKGNhbWVyYSwgU2NlbmVGbGFncy5PUEFRVUUgfCBTY2VuZUZsYWdzLk1BU0sgfCBTY2VuZUZsYWdzLlNIQURPV19DQVNURVIpXHJcbiAgICAgICAgICAgICAgICAudXNlTGlnaHRGcnVzdHVtKGxpZ2h0LCBsZXZlbCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfdHJ5QWRkUmVmbGVjdGlvblByb2JlUGFzc2VzKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogUmVhZG9ubHk8Q2FtZXJhQ29uZmlncyAmIEZvcndhcmRQYXNzQ29uZmlncz4sXHJcbiAgICAgICAgaWQ6IG51bWJlcixcclxuICAgICAgICBtYWluTGlnaHQ6IHJlbmRlcmVyLnNjZW5lLkRpcmVjdGlvbmFsTGlnaHQgfCBudWxsLFxyXG4gICAgICAgIHNjZW5lOiByZW5kZXJlci5SZW5kZXJTY2VuZSB8IG51bGwsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBjb25zdCByZWZsZWN0aW9uUHJvYmVNYW5hZ2VyID0gY2NsZWdhY3kuaW50ZXJuYWwucmVmbGVjdGlvblByb2JlTWFuYWdlciBhcyBSZWZsZWN0aW9uUHJvYmVNYW5hZ2VyIHwgdW5kZWZpbmVkO1xyXG4gICAgICAgIGlmICghcmVmbGVjdGlvblByb2JlTWFuYWdlcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGNvbnN0IFJlc291cmNlUmVzaWRlbmN5ID0gcmVuZGVyaW5nLlJlc291cmNlUmVzaWRlbmN5O1xyXG4gICAgICAgIGNvbnN0IHByb2JlcyA9IHJlZmxlY3Rpb25Qcm9iZU1hbmFnZXIuZ2V0UHJvYmVzKCk7XHJcbiAgICAgICAgY29uc3QgbWF4UHJvYmVDb3VudCA9IDQ7XHJcbiAgICAgICAgbGV0IHByb2JlSUQgPSAwO1xyXG4gICAgICAgIGZvciAoY29uc3QgcHJvYmUgb2YgcHJvYmVzKSB7XHJcbiAgICAgICAgICAgIGlmICghcHJvYmUubmVlZFJlbmRlcikge1xyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY29uc3QgYXJlYSA9IHByb2JlLnJlbmRlckFyZWEoKTtcclxuICAgICAgICAgICAgY29uc3Qgd2lkdGggPSBNYXRoLm1heChNYXRoLmZsb29yKGFyZWEueCksIDEpO1xyXG4gICAgICAgICAgICBjb25zdCBoZWlnaHQgPSBNYXRoLm1heChNYXRoLmZsb29yKGFyZWEueSksIDEpO1xyXG5cclxuICAgICAgICAgICAgaWYgKHByb2JlLnByb2JlVHlwZSA9PT0gcmVuZGVyZXIuc2NlbmUuUHJvYmVUeXBlLlBMQU5BUikge1xyXG4gICAgICAgICAgICAgICAgaWYgKCFjYW1lcmFDb25maWdzLmVuYWJsZVBsYW5hclJlZmxlY3Rpb25Qcm9iZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgY29uc3Qgd2luZG93OiByZW5kZXJlci5SZW5kZXJXaW5kb3cgPSBwcm9iZS5yZWFsdGltZVBsYW5hclRleHR1cmUhLndpbmRvdyE7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBjb2xvck5hbWUgPSBgUGxhbmFyUHJvYmVSVCR7cHJvYmVJRH1gO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZGVwdGhTdGVuY2lsTmFtZSA9IGBQbGFuYXJQcm9iZURTJHtwcm9iZUlEfWA7XHJcbiAgICAgICAgICAgICAgICAvLyBQcm9iZVJlc291cmNlXHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkUmVuZGVyV2luZG93KGNvbG9yTmFtZSxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLnJhZGlhbmNlRm9ybWF0LCB3aWR0aCwgaGVpZ2h0LCB3aW5kb3cpO1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZERlcHRoU3RlbmNpbChkZXB0aFN0ZW5jaWxOYW1lLFxyXG4gICAgICAgICAgICAgICAgICAgIGdmeC5Gb3JtYXQuREVQVEhfU1RFTkNJTCwgd2lkdGgsIGhlaWdodCwgUmVzb3VyY2VSZXNpZGVuY3kuTUVNT1JZTEVTUyk7XHJcblxyXG4gICAgICAgICAgICAgICAgLy8gUmVuZGVyaW5nXHJcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9iZVBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnZGVmYXVsdCcpO1xyXG4gICAgICAgICAgICAgICAgcHJvYmVQYXNzLm5hbWUgPSBgUGxhbmFyUmVmbGVjdGlvblByb2JlJHtwcm9iZUlEfWA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9idWlsZFJlZmxlY3Rpb25Qcm9iZVBhc3MocHJvYmVQYXNzLCBjYW1lcmFDb25maWdzLCBpZCwgcHJvYmUuY2FtZXJhLFxyXG4gICAgICAgICAgICAgICAgICAgIGNvbG9yTmFtZSwgZGVwdGhTdGVuY2lsTmFtZSwgbWFpbkxpZ2h0LCBzY2VuZSk7XHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoRURJVE9SKSB7XHJcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBmYWNlSWR4ID0gMDsgZmFjZUlkeCA8IHByb2JlLmJha2VkQ3ViZVRleHR1cmVzLmxlbmd0aDsgZmFjZUlkeCsrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJvYmUudXBkYXRlQ2FtZXJhRGlyKGZhY2VJZHgpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHdpbmRvdzogcmVuZGVyZXIuUmVuZGVyV2luZG93ID0gcHJvYmUuYmFrZWRDdWJlVGV4dHVyZXNbZmFjZUlkeF0ud2luZG93ITtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBjb2xvck5hbWUgPSBgQ3ViZVByb2JlUlQke3Byb2JlSUR9JHtmYWNlSWR4fWA7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZGVwdGhTdGVuY2lsTmFtZSA9IGBDdWJlUHJvYmVEUyR7cHJvYmVJRH0ke2ZhY2VJZHh9YDtcclxuICAgICAgICAgICAgICAgICAgICAvLyBQcm9iZVJlc291cmNlXHJcbiAgICAgICAgICAgICAgICAgICAgcHBsLmFkZFJlbmRlcldpbmRvdyhjb2xvck5hbWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MucmFkaWFuY2VGb3JtYXQsIHdpZHRoLCBoZWlnaHQsIHdpbmRvdyk7XHJcbiAgICAgICAgICAgICAgICAgICAgcHBsLmFkZERlcHRoU3RlbmNpbChkZXB0aFN0ZW5jaWxOYW1lLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBnZnguRm9ybWF0LkRFUFRIX1NURU5DSUwsIHdpZHRoLCBoZWlnaHQsIFJlc291cmNlUmVzaWRlbmN5Lk1FTU9SWUxFU1MpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAvLyBSZW5kZXJpbmdcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBwcm9iZVBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnZGVmYXVsdCcpO1xyXG4gICAgICAgICAgICAgICAgICAgIHByb2JlUGFzcy5uYW1lID0gYEN1YmVQcm9iZSR7cHJvYmVJRH0ke2ZhY2VJZHh9YDtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLl9idWlsZFJlZmxlY3Rpb25Qcm9iZVBhc3MocHJvYmVQYXNzLCBjYW1lcmFDb25maWdzLCBpZCwgcHJvYmUuY2FtZXJhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvck5hbWUsIGRlcHRoU3RlbmNpbE5hbWUsIG1haW5MaWdodCwgc2NlbmUpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgcHJvYmUubmVlZFJlbmRlciA9IGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICsrcHJvYmVJRDtcclxuICAgICAgICAgICAgaWYgKHByb2JlSUQgPT09IG1heFByb2JlQ291bnQpIHtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfYnVpbGRSZWZsZWN0aW9uUHJvYmVQYXNzKFxyXG4gICAgICAgIHBhc3M6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyLFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IFJlYWRvbmx5PENhbWVyYUNvbmZpZ3MgJiBGb3J3YXJkUGFzc0NvbmZpZ3M+LFxyXG4gICAgICAgIGlkOiBudW1iZXIsXHJcbiAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgY29sb3JOYW1lOiBzdHJpbmcsXHJcbiAgICAgICAgZGVwdGhTdGVuY2lsTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIG1haW5MaWdodDogcmVuZGVyZXIuc2NlbmUuRGlyZWN0aW9uYWxMaWdodCB8IG51bGwsXHJcbiAgICAgICAgc2NlbmU6IHJlbmRlcmVyLlJlbmRlclNjZW5lIHwgbnVsbCA9IG51bGwsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBRdWV1ZUhpbnQgPSByZW5kZXJpbmcuUXVldWVIaW50O1xyXG4gICAgICAgIGNvbnN0IFNjZW5lRmxhZ3MgPSByZW5kZXJpbmcuU2NlbmVGbGFncztcclxuICAgICAgICAvLyBzZXQgdmlld3BvcnRcclxuICAgICAgICBjb25zdCBjb2xvclN0b3JlT3AgPSBjYW1lcmFDb25maWdzLmVuYWJsZU1TQUEgPyBTdG9yZU9wLkRJU0NBUkQgOiBTdG9yZU9wLlNUT1JFO1xyXG5cclxuICAgICAgICAvLyBiaW5kIG91dHB1dCByZW5kZXIgdGFyZ2V0XHJcbiAgICAgICAgaWYgKGZvcndhcmROZWVkQ2xlYXJDb2xvcihjYW1lcmEpKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3JlZmxlY3Rpb25Qcm9iZUNsZWFyQ29sb3IueCA9IGNhbWVyYS5jbGVhckNvbG9yLng7XHJcbiAgICAgICAgICAgIHRoaXMuX3JlZmxlY3Rpb25Qcm9iZUNsZWFyQ29sb3IueSA9IGNhbWVyYS5jbGVhckNvbG9yLnk7XHJcbiAgICAgICAgICAgIHRoaXMuX3JlZmxlY3Rpb25Qcm9iZUNsZWFyQ29sb3IueiA9IGNhbWVyYS5jbGVhckNvbG9yLno7XHJcbiAgICAgICAgICAgIGNvbnN0IGNsZWFyQ29sb3IgPSByZW5kZXJpbmcucGFja1JHQkUodGhpcy5fcmVmbGVjdGlvblByb2JlQ2xlYXJDb2xvcik7XHJcbiAgICAgICAgICAgIHRoaXMuX2NsZWFyQ29sb3IueCA9IGNsZWFyQ29sb3IueDtcclxuICAgICAgICAgICAgdGhpcy5fY2xlYXJDb2xvci55ID0gY2xlYXJDb2xvci55O1xyXG4gICAgICAgICAgICB0aGlzLl9jbGVhckNvbG9yLnogPSBjbGVhckNvbG9yLno7XHJcbiAgICAgICAgICAgIHRoaXMuX2NsZWFyQ29sb3IudyA9IGNsZWFyQ29sb3IudztcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuQ0xFQVIsIGNvbG9yU3RvcmVPcCwgdGhpcy5fY2xlYXJDb2xvcik7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuTE9BRCwgY29sb3JTdG9yZU9wKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGJpbmQgZGVwdGggc3RlbmNpbCBidWZmZXJcclxuICAgICAgICBpZiAoY2FtZXJhLmNsZWFyRmxhZyAmIENsZWFyRmxhZ0JpdC5ERVBUSF9TVEVOQ0lMKSB7XHJcbiAgICAgICAgICAgIHBhc3MuYWRkRGVwdGhTdGVuY2lsKFxyXG4gICAgICAgICAgICAgICAgZGVwdGhTdGVuY2lsTmFtZSxcclxuICAgICAgICAgICAgICAgIExvYWRPcC5DTEVBUixcclxuICAgICAgICAgICAgICAgIFN0b3JlT3AuRElTQ0FSRCxcclxuICAgICAgICAgICAgICAgIGNhbWVyYS5jbGVhckRlcHRoLFxyXG4gICAgICAgICAgICAgICAgY2FtZXJhLmNsZWFyU3RlbmNpbCxcclxuICAgICAgICAgICAgICAgIGNhbWVyYS5jbGVhckZsYWcgJiBDbGVhckZsYWdCaXQuREVQVEhfU1RFTkNJTCxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBwYXNzLmFkZERlcHRoU3RlbmNpbChkZXB0aFN0ZW5jaWxOYW1lLCBMb2FkT3AuTE9BRCwgU3RvcmVPcC5ESVNDQVJEKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIFNldCBzaGFkb3cgbWFwIGlmIGVuYWJsZWRcclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5lbmFibGVNYWluTGlnaHRTaGFkb3dNYXApIHtcclxuICAgICAgICAgICAgcGFzcy5hZGRUZXh0dXJlKGBTaGFkb3dNYXAke2lkfWAsICdjY19zaGFkb3dNYXAnKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIFRPRE8oemhvdXpoZW5nbG9uZyk6IFNlcGFyYXRlIE9QQVFVRSBhbmQgTUFTSyBxdWV1ZVxyXG5cclxuICAgICAgICAvLyBhZGQgb3BhcXVlIGFuZCBtYXNrIHF1ZXVlXHJcbiAgICAgICAgcGFzcy5hZGRRdWV1ZShRdWV1ZUhpbnQuTk9ORSwgJ3JlZmxlY3QtbWFwJykgLy8gQ3VycmVudGx5IHdlIHB1dCBPUEFRVUUgYW5kIE1BU0sgaW50byBvbmUgcXVldWUsIHNvIFF1ZXVlSGludCBpcyBOT05FXHJcbiAgICAgICAgICAgIC5hZGRTY2VuZShjYW1lcmEsXHJcbiAgICAgICAgICAgICAgICBTY2VuZUZsYWdzLk9QQVFVRSB8IFNjZW5lRmxhZ3MuTUFTSyB8IFNjZW5lRmxhZ3MuUkVGTEVDVElPTl9QUk9CRSxcclxuICAgICAgICAgICAgICAgIG1haW5MaWdodCB8fCB1bmRlZmluZWQsXHJcbiAgICAgICAgICAgICAgICBzY2VuZSA/IHNjZW5lIDogdW5kZWZpbmVkKTtcclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZEZvcndhcmRSYWRpYW5jZVBhc3NlcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogUmVhZG9ubHk8Q2FtZXJhQ29uZmlncyAmIEZvcndhcmRQYXNzQ29uZmlncz4sXHJcbiAgICAgICAgaWQ6IG51bWJlcixcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICB3aWR0aDogbnVtYmVyLFxyXG4gICAgICAgIGhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIG1haW5MaWdodDogcmVuZGVyZXIuc2NlbmUuRGlyZWN0aW9uYWxMaWdodCB8IG51bGwsXHJcbiAgICAgICAgY29sb3JOYW1lOiBzdHJpbmcsXHJcbiAgICAgICAgZGVwdGhTdGVuY2lsTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGRpc2FibGVNU0FBOiBib29sZWFuID0gZmFsc2UsXHJcbiAgICAgICAgZGVwdGhTdGVuY2lsU3RvcmVPcDogZ2Z4LlN0b3JlT3AgPSBTdG9yZU9wLkRJU0NBUkQsXHJcbiAgICApOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB7XHJcbiAgICAgICAgY29uc3QgUXVldWVIaW50ID0gcmVuZGVyaW5nLlF1ZXVlSGludDtcclxuICAgICAgICBjb25zdCBTY2VuZUZsYWdzID0gcmVuZGVyaW5nLlNjZW5lRmxhZ3M7XHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIER5bmFtaWMgc3RhdGVzXHJcbiAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gICAgICAgIC8vIFByZXBhcmUgY2FtZXJhIGNsZWFyIGNvbG9yXHJcbiAgICAgICAgY29uc3QgY2xlYXJDb2xvciA9IGNhbWVyYS5jbGVhckNvbG9yOyAvLyBSZWR1Y2UgQysrL1RTIGludGVyb3BcclxuICAgICAgICB0aGlzLl9jbGVhckNvbG9yLnggPSBjbGVhckNvbG9yLng7XHJcbiAgICAgICAgdGhpcy5fY2xlYXJDb2xvci55ID0gY2xlYXJDb2xvci55O1xyXG4gICAgICAgIHRoaXMuX2NsZWFyQ29sb3IueiA9IGNsZWFyQ29sb3IuejtcclxuICAgICAgICB0aGlzLl9jbGVhckNvbG9yLncgPSBjbGVhckNvbG9yLnc7XHJcblxyXG4gICAgICAgIC8vIFByZXBhcmUgY2FtZXJhIHZpZXdwb3J0XHJcbiAgICAgICAgY29uc3Qgdmlld3BvcnQgPSBjYW1lcmEudmlld3BvcnQ7IC8vIFJlZHVjZSBDKysvVFMgaW50ZXJvcFxyXG4gICAgICAgIHRoaXMuX3ZpZXdwb3J0LmxlZnQgPSBNYXRoLnJvdW5kKHZpZXdwb3J0LnggKiB3aWR0aCk7XHJcbiAgICAgICAgdGhpcy5fdmlld3BvcnQudG9wID0gTWF0aC5yb3VuZCh2aWV3cG9ydC55ICogaGVpZ2h0KTtcclxuICAgICAgICAvLyBIZXJlIHdlIG11c3QgdXNlIGNhbWVyYS52aWV3cG9ydC53aWR0aCBpbnN0ZWFkIG9mIGNhbWVyYS52aWV3cG9ydC56LCB3aGljaFxyXG4gICAgICAgIC8vIGlzIHVuZGVmaW5lZCBvbiBuYXRpdmUgcGxhdGZvcm0uIFRoZSBzYW1lIGFzIGNhbWVyYS52aWV3cG9ydC5oZWlnaHQuXHJcbiAgICAgICAgdGhpcy5fdmlld3BvcnQud2lkdGggPSBNYXRoLm1heChNYXRoLnJvdW5kKHZpZXdwb3J0LndpZHRoICogd2lkdGgpLCAxKTtcclxuICAgICAgICB0aGlzLl92aWV3cG9ydC5oZWlnaHQgPSBNYXRoLm1heChNYXRoLnJvdW5kKHZpZXdwb3J0LmhlaWdodCAqIGhlaWdodCksIDEpO1xyXG5cclxuICAgICAgICAvLyBNU0FBXHJcbiAgICAgICAgY29uc3QgZW5hYmxlTVNBQSA9ICFkaXNhYmxlTVNBQSAmJiBjYW1lcmFDb25maWdzLmVuYWJsZU1TQUE7XHJcbiAgICAgICAgYXNzZXJ0KCFlbmFibGVNU0FBIHx8IGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2luZ2xlRm9yd2FyZFBhc3MpO1xyXG5cclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gRm9yd2FyZCBMaWdodGluZyAoTWFpbiBEaXJlY3Rpb25hbCBMaWdodClcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgY29uc3QgcGFzcyA9IGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2luZ2xlRm9yd2FyZFBhc3NcclxuICAgICAgICAgICAgPyB0aGlzLl9hZGRGb3J3YXJkU2luZ2xlUmFkaWFuY2VQYXNzKHBwbCwgcHBsQ29uZmlncywgY2FtZXJhQ29uZmlncyxcclxuICAgICAgICAgICAgICAgIGlkLCBjYW1lcmEsIGVuYWJsZU1TQUEsIHdpZHRoLCBoZWlnaHQsIG1haW5MaWdodCxcclxuICAgICAgICAgICAgICAgIGNvbG9yTmFtZSwgZGVwdGhTdGVuY2lsTmFtZSwgZGVwdGhTdGVuY2lsU3RvcmVPcClcclxuICAgICAgICAgICAgOiB0aGlzLl9hZGRGb3J3YXJkTXVsdGlwbGVSYWRpYW5jZVBhc3NlcyhwcGwsIGNhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICBpZCwgY2FtZXJhLCB3aWR0aCwgaGVpZ2h0LCBtYWluTGlnaHQsXHJcbiAgICAgICAgICAgICAgICBjb2xvck5hbWUsIGRlcHRoU3RlbmNpbE5hbWUsIGRlcHRoU3RlbmNpbFN0b3JlT3ApO1xyXG5cclxuICAgICAgICAvLyBQbGFuYXIgU2hhZG93XHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlTWFpbkxpZ2h0UGxhbmFyU2hhZG93TWFwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2FkZFBsYW5hclNoYWRvd1F1ZXVlKGNhbWVyYSwgbWFpbkxpZ2h0LCBwYXNzKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyBGb3J3YXJkIExpZ2h0aW5nIChCbGVuZClcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gQWRkIHRyYW5zcGFyZW50IHF1ZXVlXHJcblxyXG4gICAgICAgIGNvbnN0IHNjZW5lRmxhZ3MgPSBTY2VuZUZsYWdzLkJMRU5EIHxcclxuICAgICAgICAgICAgKGNhbWVyYS5nZW9tZXRyeVJlbmRlcmVyXHJcbiAgICAgICAgICAgICAgICA/IFNjZW5lRmxhZ3MuR0VPTUVUUllcclxuICAgICAgICAgICAgICAgIDogU2NlbmVGbGFncy5OT05FKTtcclxuXHJcbiAgICAgICAgcGFzc1xyXG4gICAgICAgICAgICAuYWRkUXVldWUoUXVldWVIaW50LkJMRU5EKVxyXG4gICAgICAgICAgICAuYWRkU2NlbmUoY2FtZXJhLCBzY2VuZUZsYWdzLCBtYWluTGlnaHQgfHwgdW5kZWZpbmVkKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHBhc3M7XHJcbiAgICB9XHJcbiAgICBwcml2YXRlIF9hZGRGb3J3YXJkU2luZ2xlUmFkaWFuY2VQYXNzKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgcHBsQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBSZWFkb25seTxDYW1lcmFDb25maWdzICYgRm9yd2FyZFBhc3NDb25maWdzPixcclxuICAgICAgICBpZDogbnVtYmVyLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgIGVuYWJsZU1TQUE6IGJvb2xlYW4sXHJcbiAgICAgICAgd2lkdGg6IG51bWJlcixcclxuICAgICAgICBoZWlnaHQ6IG51bWJlcixcclxuICAgICAgICBtYWluTGlnaHQ6IHJlbmRlcmVyLnNjZW5lLkRpcmVjdGlvbmFsTGlnaHQgfCBudWxsLFxyXG4gICAgICAgIGNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGRlcHRoU3RlbmNpbE5hbWU6IHN0cmluZyxcclxuICAgICAgICBkZXB0aFN0ZW5jaWxTdG9yZU9wOiBnZnguU3RvcmVPcFxyXG4gICAgKTogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIge1xyXG4gICAgICAgIGFzc2VydChjYW1lcmFDb25maWdzLmVuYWJsZVNpbmdsZUZvcndhcmRQYXNzKTtcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgLy8gRm9yd2FyZCBMaWdodGluZyAoTWFpbiBEaXJlY3Rpb25hbCBMaWdodClcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgbGV0IHBhc3M6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyO1xyXG4gICAgICAgIGlmIChlbmFibGVNU0FBKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IG1zYWFSYWRpYW5jZU5hbWUgPSBgTXNhYVJhZGlhbmNlJHtpZH1gO1xyXG4gICAgICAgICAgICBjb25zdCBtc2FhRGVwdGhTdGVuY2lsTmFtZSA9IGBNc2FhRGVwdGhTdGVuY2lsJHtpZH1gO1xyXG4gICAgICAgICAgICBjb25zdCBzYW1wbGVDb3VudCA9IGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MubXNhYS5zYW1wbGVDb3VudDtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IG1zUGFzcyA9IHBwbC5hZGRNdWx0aXNhbXBsZVJlbmRlclBhc3Mod2lkdGgsIGhlaWdodCwgc2FtcGxlQ291bnQsIDAsICdkZWZhdWx0Jyk7XHJcbiAgICAgICAgICAgIG1zUGFzcy5uYW1lID0gJ01zYWFGb3J3YXJkUGFzcyc7XHJcblxyXG4gICAgICAgICAgICAvLyBNU0FBIGFsd2F5cyBkaXNjYXJkcyBkZXB0aCBzdGVuY2lsXHJcbiAgICAgICAgICAgIHRoaXMuX2J1aWxkRm9yd2FyZE1haW5MaWdodFBhc3MobXNQYXNzLCBjYW1lcmFDb25maWdzLCBpZCwgY2FtZXJhLFxyXG4gICAgICAgICAgICAgICAgbXNhYVJhZGlhbmNlTmFtZSwgbXNhYURlcHRoU3RlbmNpbE5hbWUsIFN0b3JlT3AuRElTQ0FSRCwgbWFpbkxpZ2h0KTtcclxuXHJcbiAgICAgICAgICAgIG1zUGFzcy5yZXNvbHZlUmVuZGVyVGFyZ2V0KG1zYWFSYWRpYW5jZU5hbWUsIGNvbG9yTmFtZSk7XHJcblxyXG4gICAgICAgICAgICBwYXNzID0gbXNQYXNzO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnZGVmYXVsdCcpO1xyXG4gICAgICAgICAgICBwYXNzLm5hbWUgPSAnRm9yd2FyZFBhc3MnO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5fYnVpbGRGb3J3YXJkTWFpbkxpZ2h0UGFzcyhwYXNzLCBjYW1lcmFDb25maWdzLCBpZCwgY2FtZXJhLFxyXG4gICAgICAgICAgICAgICAgY29sb3JOYW1lLCBkZXB0aFN0ZW5jaWxOYW1lLCBkZXB0aFN0ZW5jaWxTdG9yZU9wLCBtYWluTGlnaHQpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBhc3NlcnQocGFzcyAhPT0gdW5kZWZpbmVkKTtcclxuXHJcbiAgICAgICAgLy8gRm9yd2FyZCBMaWdodGluZyAoQWRkaXRpdmUgTGlnaHRzKVxyXG4gICAgICAgIHRoaXMuZm9yd2FyZExpZ2h0aW5nLmFkZExpZ2h0UXVldWVzKFxyXG4gICAgICAgICAgICBwYXNzLFxyXG4gICAgICAgICAgICBjYW1lcmEsXHJcbiAgICAgICAgICAgIHBwbENvbmZpZ3MubW9iaWxlTWF4U3BvdExpZ2h0U2hhZG93TWFwcyxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICByZXR1cm4gcGFzcztcclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZEZvcndhcmRNdWx0aXBsZVJhZGlhbmNlUGFzc2VzKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogUmVhZG9ubHk8Q2FtZXJhQ29uZmlncyAmIEZvcndhcmRQYXNzQ29uZmlncz4sXHJcbiAgICAgICAgaWQ6IG51bWJlcixcclxuICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICB3aWR0aDogbnVtYmVyLFxyXG4gICAgICAgIGhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIG1haW5MaWdodDogcmVuZGVyZXIuc2NlbmUuRGlyZWN0aW9uYWxMaWdodCB8IG51bGwsXHJcbiAgICAgICAgY29sb3JOYW1lOiBzdHJpbmcsXHJcbiAgICAgICAgZGVwdGhTdGVuY2lsTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGRlcHRoU3RlbmNpbFN0b3JlT3A6IGdmeC5TdG9yZU9wXHJcbiAgICApOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB7XHJcbiAgICAgICAgYXNzZXJ0KCFjYW1lcmFDb25maWdzLmVuYWJsZVNpbmdsZUZvcndhcmRQYXNzKTtcclxuXHJcbiAgICAgICAgLy8gRm9yd2FyZCBMaWdodGluZyAoTWFpbiBEaXJlY3Rpb25hbCBMaWdodClcclxuICAgICAgICBsZXQgcGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKHdpZHRoLCBoZWlnaHQsICdkZWZhdWx0Jyk7XHJcbiAgICAgICAgcGFzcy5uYW1lID0gJ0ZvcndhcmRQYXNzJztcclxuXHJcbiAgICAgICAgY29uc3QgZmlyc3RTdG9yZU9wID0gdGhpcy5mb3J3YXJkTGlnaHRpbmcuaXNNdWx0aXBsZUxpZ2h0UGFzc2VzTmVlZGVkKClcclxuICAgICAgICAgICAgPyBTdG9yZU9wLlNUT1JFXHJcbiAgICAgICAgICAgIDogZGVwdGhTdGVuY2lsU3RvcmVPcDtcclxuXHJcbiAgICAgICAgdGhpcy5fYnVpbGRGb3J3YXJkTWFpbkxpZ2h0UGFzcyhwYXNzLCBjYW1lcmFDb25maWdzLFxyXG4gICAgICAgICAgICBpZCwgY2FtZXJhLCBjb2xvck5hbWUsIGRlcHRoU3RlbmNpbE5hbWUsIGZpcnN0U3RvcmVPcCwgbWFpbkxpZ2h0KTtcclxuXHJcbiAgICAgICAgLy8gRm9yd2FyZCBMaWdodGluZyAoQWRkaXRpdmUgTGlnaHRzKVxyXG4gICAgICAgIHBhc3MgPSB0aGlzLmZvcndhcmRMaWdodGluZ1xyXG4gICAgICAgICAgICAuYWRkTGlnaHRQYXNzZXMoY29sb3JOYW1lLCBkZXB0aFN0ZW5jaWxOYW1lLCBkZXB0aFN0ZW5jaWxTdG9yZU9wLFxyXG4gICAgICAgICAgICAgICAgaWQsIHdpZHRoLCBoZWlnaHQsIGNhbWVyYSwgdGhpcy5fdmlld3BvcnQsIHBwbCwgcGFzcyk7XHJcblxyXG4gICAgICAgIHJldHVybiBwYXNzO1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfYnVpbGRGb3J3YXJkTWFpbkxpZ2h0UGFzcyhcclxuICAgICAgICBwYXNzOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlcixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBSZWFkb25seTxDYW1lcmFDb25maWdzICYgRm9yd2FyZFBhc3NDb25maWdzPixcclxuICAgICAgICBpZDogbnVtYmVyLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgIGNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGRlcHRoU3RlbmNpbE5hbWU6IHN0cmluZyxcclxuICAgICAgICBkZXB0aFN0ZW5jaWxTdG9yZU9wOiBnZnguU3RvcmVPcCxcclxuICAgICAgICBtYWluTGlnaHQ6IHJlbmRlcmVyLnNjZW5lLkRpcmVjdGlvbmFsTGlnaHQgfCBudWxsLFxyXG4gICAgICAgIHNjZW5lOiByZW5kZXJlci5SZW5kZXJTY2VuZSB8IG51bGwgPSBudWxsLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgUXVldWVIaW50ID0gcmVuZGVyaW5nLlF1ZXVlSGludDtcclxuICAgICAgICBjb25zdCBTY2VuZUZsYWdzID0gcmVuZGVyaW5nLlNjZW5lRmxhZ3M7XHJcbiAgICAgICAgLy8gc2V0IHZpZXdwb3J0XHJcbiAgICAgICAgcGFzcy5zZXRWaWV3cG9ydCh0aGlzLl92aWV3cG9ydCk7XHJcblxyXG4gICAgICAgIGNvbnN0IGNvbG9yU3RvcmVPcCA9IGNhbWVyYUNvbmZpZ3MuZW5hYmxlTVNBQSA/IFN0b3JlT3AuRElTQ0FSRCA6IFN0b3JlT3AuU1RPUkU7XHJcblxyXG4gICAgICAgIC8vIGJpbmQgb3V0cHV0IHJlbmRlciB0YXJnZXRcclxuICAgICAgICBpZiAoZm9yd2FyZE5lZWRDbGVhckNvbG9yKGNhbWVyYSkpIHtcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuQ0xFQVIsIGNvbG9yU3RvcmVPcCwgdGhpcy5fY2xlYXJDb2xvcik7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuTE9BRCwgY29sb3JTdG9yZU9wKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGJpbmQgZGVwdGggc3RlbmNpbCBidWZmZXJcclxuICAgICAgICBpZiAoREVCVUcpIHtcclxuICAgICAgICAgICAgaWYgKGNvbG9yTmFtZSA9PT0gY2FtZXJhQ29uZmlncy5jb2xvck5hbWUgJiZcclxuICAgICAgICAgICAgICAgIGRlcHRoU3RlbmNpbE5hbWUgIT09IGNhbWVyYUNvbmZpZ3MuZGVwdGhTdGVuY2lsTmFtZSkge1xyXG4gICAgICAgICAgICAgICAgd2FybignRGVmYXVsdCBmcmFtZWJ1ZmZlciBjYW5ub3QgdXNlIGN1c3RvbSBkZXB0aCBzdGVuY2lsIGJ1ZmZlcicpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoY2FtZXJhLmNsZWFyRmxhZyAmIENsZWFyRmxhZ0JpdC5ERVBUSF9TVEVOQ0lMKSB7XHJcbiAgICAgICAgICAgIHBhc3MuYWRkRGVwdGhTdGVuY2lsKFxyXG4gICAgICAgICAgICAgICAgZGVwdGhTdGVuY2lsTmFtZSxcclxuICAgICAgICAgICAgICAgIExvYWRPcC5DTEVBUixcclxuICAgICAgICAgICAgICAgIGRlcHRoU3RlbmNpbFN0b3JlT3AsXHJcbiAgICAgICAgICAgICAgICBjYW1lcmEuY2xlYXJEZXB0aCxcclxuICAgICAgICAgICAgICAgIGNhbWVyYS5jbGVhclN0ZW5jaWwsXHJcbiAgICAgICAgICAgICAgICBjYW1lcmEuY2xlYXJGbGFnICYgQ2xlYXJGbGFnQml0LkRFUFRIX1NURU5DSUwsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcGFzcy5hZGREZXB0aFN0ZW5jaWwoZGVwdGhTdGVuY2lsTmFtZSwgTG9hZE9wLkxPQUQsIGRlcHRoU3RlbmNpbFN0b3JlT3ApO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gU2V0IHNoYWRvdyBtYXAgaWYgZW5hYmxlZFxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZU1haW5MaWdodFNoYWRvd01hcCkge1xyXG4gICAgICAgICAgICBwYXNzLmFkZFRleHR1cmUoYFNoYWRvd01hcCR7aWR9YCwgJ2NjX3NoYWRvd01hcCcpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gVE9ETyh6aG91emhlbmdsb25nKTogU2VwYXJhdGUgT1BBUVVFIGFuZCBNQVNLIHF1ZXVlXHJcblxyXG4gICAgICAgIC8vIGFkZCBvcGFxdWUgYW5kIG1hc2sgcXVldWVcclxuICAgICAgICBwYXNzLmFkZFF1ZXVlKFF1ZXVlSGludC5OT05FKSAvLyBDdXJyZW50bHkgd2UgcHV0IE9QQVFVRSBhbmQgTUFTSyBpbnRvIG9uZSBxdWV1ZSwgc28gUXVldWVIaW50IGlzIE5PTkVcclxuICAgICAgICAgICAgLmFkZFNjZW5lKGNhbWVyYSxcclxuICAgICAgICAgICAgICAgIFNjZW5lRmxhZ3MuT1BBUVVFIHwgU2NlbmVGbGFncy5NQVNLLFxyXG4gICAgICAgICAgICAgICAgbWFpbkxpZ2h0IHx8IHVuZGVmaW5lZCxcclxuICAgICAgICAgICAgICAgIHNjZW5lID8gc2NlbmUgOiB1bmRlZmluZWQpO1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfYWRkUGxhbmFyU2hhZG93UXVldWUoXHJcbiAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgbWFpbkxpZ2h0OiByZW5kZXJlci5zY2VuZS5EaXJlY3Rpb25hbExpZ2h0IHwgbnVsbCxcclxuICAgICAgICBwYXNzOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlcixcclxuICAgICkge1xyXG4gICAgICAgIGNvbnN0IFF1ZXVlSGludCA9IHJlbmRlcmluZy5RdWV1ZUhpbnQ7XHJcbiAgICAgICAgY29uc3QgU2NlbmVGbGFncyA9IHJlbmRlcmluZy5TY2VuZUZsYWdzO1xyXG4gICAgICAgIHBhc3MuYWRkUXVldWUoUXVldWVIaW50LkJMRU5ELCAncGxhbmFyLXNoYWRvdycpXHJcbiAgICAgICAgICAgIC5hZGRTY2VuZShcclxuICAgICAgICAgICAgICAgIGNhbWVyYSxcclxuICAgICAgICAgICAgICAgIFNjZW5lRmxhZ3MuU0hBRE9XX0NBU1RFUiB8IFNjZW5lRmxhZ3MuUExBTkFSX1NIQURPVyB8IFNjZW5lRmxhZ3MuQkxFTkQsXHJcbiAgICAgICAgICAgICAgICBtYWluTGlnaHQgfHwgdW5kZWZpbmVkLFxyXG4gICAgICAgICAgICApO1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSByZWFkb25seSBmb3J3YXJkTGlnaHRpbmcgPSBuZXcgRm9yd2FyZExpZ2h0aW5nKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF92aWV3cG9ydCA9IG5ldyBWaWV3cG9ydCgpO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBfY2xlYXJDb2xvciA9IG5ldyBDb2xvcigwLCAwLCAwLCAxKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgX3JlZmxlY3Rpb25Qcm9iZUNsZWFyQ29sb3IgPSBuZXcgVmVjMygwLCAwLCAwKTtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBCbG9vbVBhc3NDb25maWdzIHtcclxuICAgIGVuYWJsZUJsb29tOiBib29sZWFuO1xyXG59XHJcblxyXG5mdW5jdGlvbiBkb3duU2l6ZShzaXplOiBudW1iZXIsIHNjYWxlOiBudW1iZXIpOiBudW1iZXIge1xyXG4gICAgcmV0dXJuIE1hdGgubWF4KE1hdGguZmxvb3Ioc2l6ZSAqIHNjYWxlKSwgMSk7XHJcbn1cclxuXHJcbmludGVyZmFjZSBSZW5kZXJUZXh0dXJlRGVzYyB7XHJcbiAgICBuYW1lOiBzdHJpbmc7XHJcbiAgICB3aWR0aDogbnVtYmVyO1xyXG4gICAgaGVpZ2h0OiBudW1iZXI7XHJcbn1cclxuXHJcbmV4cG9ydCBjbGFzcyBCdWlsdGluQmxvb21QYXNzQnVpbGRlciBpbXBsZW1lbnRzIHJlbmRlcmluZy5QaXBlbGluZVBhc3NCdWlsZGVyIHtcclxuICAgIGdldENvbmZpZ09yZGVyKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIDA7XHJcbiAgICB9XHJcbiAgICBnZXRSZW5kZXJPcmRlcigpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiAyMDA7XHJcbiAgICB9XHJcbiAgICBjb25maWdDYW1lcmEoXHJcbiAgICAgICAgY2FtZXJhOiBSZWFkb25seTxyZW5kZXJlci5zY2VuZS5DYW1lcmE+LFxyXG4gICAgICAgIHBpcGVsaW5lQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBDYW1lcmFDb25maWdzICYgQmxvb21QYXNzQ29uZmlncyk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHsgYmxvb20gfSA9IGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3M7XHJcbiAgICAgICAgY29uc3QgaGFzVmFsaWRNYXRlcmlhbCA9IChcclxuICAgICAgICAgICAgYmxvb20udHlwZSA9PT0gQmxvb21UeXBlLkthd2FzZUR1YWxGaWx0ZXIgJiYgISFibG9vbS5rYXdhc2VGaWx0ZXJNYXRlcmlhbCB8fFxyXG4gICAgICAgICAgICBibG9vbS50eXBlID09PSBCbG9vbVR5cGUuTWlwbWFwRmlsdGVyICYmICEhYmxvb20ubWlwbWFwRmlsdGVyTWF0ZXJpYWxcclxuICAgICAgICApO1xyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlQmxvb20gPSBibG9vbS5lbmFibGVkICYmIGhhc1ZhbGlkTWF0ZXJpYWw7XHJcblxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZUJsb29tKSB7XHJcbiAgICAgICAgICAgICsrY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXM7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgd2luZG93UmVzaXplKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgcHBsQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBDYW1lcmFDb25maWdzICYgQmxvb21QYXNzQ29uZmlncyxcclxuICAgICAgICB3aW5kb3c6IHJlbmRlcmVyLlJlbmRlcldpbmRvdyk6IHZvaWQge1xyXG4gICAgICAgIGlmICghY2FtZXJhQ29uZmlncy5lbmFibGVCbG9vbSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQsIHNldHRpbmdzOiB7IGJsb29tIH0gfSA9IGNhbWVyYUNvbmZpZ3M7XHJcbiAgICAgICAgY29uc3QgaWQgPSB3aW5kb3cucmVuZGVyV2luZG93SWQ7XHJcbiAgICAgICAgY29uc3QgZm9ybWF0ID0gY2FtZXJhQ29uZmlncy5yYWRpYW5jZUZvcm1hdDtcclxuXHJcbiAgICAgICAgaWYgKGJsb29tLnR5cGUgPT09IEJsb29tVHlwZS5LYXdhc2VEdWFsRmlsdGVyKSB7XHJcbiAgICAgICAgICAgIGxldCBibG9vbVdpZHRoID0gY2FtZXJhQ29uZmlncy53aWR0aDtcclxuICAgICAgICAgICAgbGV0IGJsb29tSGVpZ2h0ID0gY2FtZXJhQ29uZmlncy5oZWlnaHQ7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpICE9PSBibG9vbS5pdGVyYXRpb25zICsgMTsgKytpKSB7XHJcbiAgICAgICAgICAgICAgICBibG9vbVdpZHRoID0gTWF0aC5tYXgoTWF0aC5mbG9vcihibG9vbVdpZHRoIC8gMiksIDEpO1xyXG4gICAgICAgICAgICAgICAgYmxvb21IZWlnaHQgPSBNYXRoLm1heChNYXRoLmZsb29yKGJsb29tSGVpZ2h0IC8gMiksIDEpO1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZFJlbmRlclRhcmdldChgQmxvb21UZXgke2lkfV8ke2l9YCwgZm9ybWF0LCBibG9vbVdpZHRoLCBibG9vbUhlaWdodCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2UgaWYgKGJsb29tLnR5cGUgPT09IEJsb29tVHlwZS5NaXBtYXBGaWx0ZXIpIHtcclxuICAgICAgICAgICAgY29uc3QgaXRlcmF0aW9ucyA9IGJsb29tLml0ZXJhdGlvbnM7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpICE9PSBpdGVyYXRpb25zICsgMTsgKytpKSB7XHJcbiAgICAgICAgICAgICAgICAvLyBEb3duU2FtcGxlXHJcbiAgICAgICAgICAgICAgICBpZiAoaSA8IGl0ZXJhdGlvbnMpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBzY2FsZSA9IE1hdGgucG93KDAuNSwgaSArIDIpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2Jsb29tRG93blNhbXBsZVRleERlc2NzW2ldID0gdGhpcy5jcmVhdGVUZXh0dXJlKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcGwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGBEb3duU2FtcGxlQ29sb3Ike2lkfSR7aX1gLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkb3duU2l6ZSh3aWR0aCwgc2NhbGUpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkb3duU2l6ZShoZWlnaHQsIHNjYWxlKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9ybWF0KTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIC8vIFVwU2FtcGxlXHJcbiAgICAgICAgICAgICAgICBpZiAoaSA8IGl0ZXJhdGlvbnMgLSAxKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLnBvdygwLjUsIGl0ZXJhdGlvbnMgLSBpIC0gMSk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fYmxvb21VcFNhbXBsZVRleERlc2NzW2ldID0gdGhpcy5jcmVhdGVUZXh0dXJlKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcGwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGBVcFNhbXBsZUNvbG9yJHtpZH0ke2l9YCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgZG93blNpemUod2lkdGgsIHNjYWxlKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgZG93blNpemUoaGVpZ2h0LCBzY2FsZSksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvcm1hdCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5fb3JpZ2luYWxDb2xvckRlc2MgPSB0aGlzLmNyZWF0ZVRleHR1cmUocHBsLCBgT3JpZ2luYWxDb2xvciR7aWR9YCwgd2lkdGgsIGhlaWdodCwgZm9ybWF0KTtcclxuICAgICAgICAgICAgdGhpcy5fcHJlZmlsdGVyVGV4RGVzYyA9IHRoaXMuY3JlYXRlVGV4dHVyZShwcGwsIGBQcmVmaWx0ZXJDb2xvciR7aWR9YCxcclxuICAgICAgICAgICAgICAgIGRvd25TaXplKHdpZHRoLCAwLjUpLCBkb3duU2l6ZShoZWlnaHQsIDAuNSksIGZvcm1hdCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBjcmVhdGVUZXh0dXJlKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgbmFtZTogc3RyaW5nLCB3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlciwgZm9ybWF0OiBudW1iZXIpOiBSZW5kZXJUZXh0dXJlRGVzYyB7XHJcbiAgICAgICAgY29uc3QgZGVzYyA9IHsgbmFtZSwgd2lkdGgsIGhlaWdodCB9O1xyXG4gICAgICAgIHBwbC5hZGRSZW5kZXJUYXJnZXQoZGVzYy5uYW1lLCBmb3JtYXQsIGRlc2Mud2lkdGgsIGRlc2MuaGVpZ2h0KTtcclxuICAgICAgICByZXR1cm4gZGVzYztcclxuICAgIH1cclxuXHJcbiAgICBzZXR1cChcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIEJsb29tUGFzc0NvbmZpZ3MsXHJcbiAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgY29udGV4dDogUGlwZWxpbmVDb250ZXh0LFxyXG4gICAgICAgIHByZXZSZW5kZXJQYXNzPzogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIpXHJcbiAgICAgICAgOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB8IHVuZGVmaW5lZCB7XHJcbiAgICAgICAgaWYgKCFjYW1lcmFDb25maWdzLmVuYWJsZUJsb29tKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBwcmV2UmVuZGVyUGFzcztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC0tY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXM7XHJcbiAgICAgICAgYXNzZXJ0KGNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzID49IDApO1xyXG5cclxuICAgICAgICBjb25zdCBibG9vbSA9IGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuYmxvb207XHJcbiAgICAgICAgY29uc3QgaWQgPSBjYW1lcmEud2luZG93LnJlbmRlcldpbmRvd0lkO1xyXG5cclxuICAgICAgICBzd2l0Y2ggKGJsb29tLnR5cGUpIHtcclxuICAgICAgICAgICAgY2FzZSBCbG9vbVR5cGUuS2F3YXNlRHVhbEZpbHRlcjoge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgbWF0ZXJpYWwgPSBibG9vbS5rYXdhc2VGaWx0ZXJNYXRlcmlhbDtcclxuICAgICAgICAgICAgICAgIGFzc2VydCghIW1hdGVyaWFsKTtcclxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLl9hZGRLYXdhc2VEdWFsRmlsdGVyQmxvb21QYXNzZXMoXHJcbiAgICAgICAgICAgICAgICAgICAgcHBsLCBwcGxDb25maWdzLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5zZXR0aW5ncyxcclxuICAgICAgICAgICAgICAgICAgICBtYXRlcmlhbCxcclxuICAgICAgICAgICAgICAgICAgICBpZCxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuaGVpZ2h0LFxyXG4gICAgICAgICAgICAgICAgICAgIGNvbnRleHQuY29sb3JOYW1lKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBjYXNlIEJsb29tVHlwZS5NaXBtYXBGaWx0ZXI6IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG1hdGVyaWFsID0gYmxvb20ubWlwbWFwRmlsdGVyTWF0ZXJpYWw7XHJcbiAgICAgICAgICAgICAgICBhc3NlcnQoISFtYXRlcmlhbCk7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5fYWRkTWlwbWFwRmlsdGVyQmxvb21QYXNzZXMoXHJcbiAgICAgICAgICAgICAgICAgICAgcHBsLCBwcGxDb25maWdzLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5zZXR0aW5ncyxcclxuICAgICAgICAgICAgICAgICAgICBtYXRlcmlhbCxcclxuICAgICAgICAgICAgICAgICAgICBpZCxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuaGVpZ2h0LFxyXG4gICAgICAgICAgICAgICAgICAgIGNvbnRleHQuY29sb3JOYW1lKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBkZWZhdWx0OlxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHByZXZSZW5kZXJQYXNzO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZEthd2FzZUR1YWxGaWx0ZXJCbG9vbVBhc3NlcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIFJlYWRvbmx5PEJsb29tUGFzc0NvbmZpZ3M+LFxyXG4gICAgICAgIHNldHRpbmdzOiBQaXBlbGluZVNldHRpbmdzLFxyXG4gICAgICAgIGJsb29tTWF0ZXJpYWw6IE1hdGVyaWFsLFxyXG4gICAgICAgIGlkOiBudW1iZXIsXHJcbiAgICAgICAgd2lkdGg6IG51bWJlcixcclxuICAgICAgICBoZWlnaHQ6IG51bWJlcixcclxuICAgICAgICByYWRpYW5jZU5hbWU6IHN0cmluZyxcclxuICAgICk6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyIHtcclxuICAgICAgICBjb25zdCBRdWV1ZUhpbnQgPSByZW5kZXJpbmcuUXVldWVIaW50O1xyXG4gICAgICAgIC8vIEJhc2VkIG9uIEthd2FzZSBEdWFsIEZpbHRlciBCbHVyLiBTYXZlcyBiYW5kd2lkdGggb24gbW9iaWxlIGRldmljZXMuXHJcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG1heC1sZW5cclxuICAgICAgICAvLyBodHRwczovL2NvbW11bml0eS5hcm0uY29tL2Nmcy1maWxlL19fa2V5L2NvbW11bml0eXNlcnZlci1ibG9ncy1jb21wb25lbnRzLXdlYmxvZ2ZpbGVzLzAwLTAwLTAwLTIwLTY2L3NpZ2dyYXBoMjAxNV8yRDAwX21tZ18yRDAwX21hcml1c18yRDAwX3NsaWRlcy5wZGZcclxuXHJcbiAgICAgICAgLy8gU2l6ZTogW3ByZWZpbHRlcigxLzIpLCBkb3duc2FtcGxlKDEvNCksIGRvd25zYW1wbGUoMS84KSwgZG93bnNhbXBsZSgxLzE2KSwgLi4uXVxyXG4gICAgICAgIGNvbnN0IGl0ZXJhdGlvbnMgPSBzZXR0aW5ncy5ibG9vbS5pdGVyYXRpb25zO1xyXG4gICAgICAgIGNvbnN0IHNpemVDb3VudCA9IGl0ZXJhdGlvbnMgKyAxO1xyXG4gICAgICAgIHRoaXMuX2Jsb29tV2lkdGhzLmxlbmd0aCA9IHNpemVDb3VudDtcclxuICAgICAgICB0aGlzLl9ibG9vbUhlaWdodHMubGVuZ3RoID0gc2l6ZUNvdW50O1xyXG4gICAgICAgIHRoaXMuX2Jsb29tV2lkdGhzWzBdID0gTWF0aC5tYXgoTWF0aC5mbG9vcih3aWR0aCAvIDIpLCAxKTtcclxuICAgICAgICB0aGlzLl9ibG9vbUhlaWdodHNbMF0gPSBNYXRoLm1heChNYXRoLmZsb29yKGhlaWdodCAvIDIpLCAxKTtcclxuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSAhPT0gc2l6ZUNvdW50OyArK2kpIHtcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21XaWR0aHNbaV0gPSBNYXRoLm1heChNYXRoLmZsb29yKHRoaXMuX2Jsb29tV2lkdGhzW2kgLSAxXSAvIDIpLCAxKTtcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21IZWlnaHRzW2ldID0gTWF0aC5tYXgoTWF0aC5mbG9vcih0aGlzLl9ibG9vbUhlaWdodHNbaSAtIDFdIC8gMiksIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gQmxvb20gdGV4dHVyZSBuYW1lc1xyXG4gICAgICAgIHRoaXMuX2Jsb29tVGV4TmFtZXMubGVuZ3RoID0gc2l6ZUNvdW50O1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpICE9PSBzaXplQ291bnQ7ICsraSkge1xyXG4gICAgICAgICAgICB0aGlzLl9ibG9vbVRleE5hbWVzW2ldID0gYEJsb29tVGV4JHtpZH1fJHtpfWA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBTZXR1cCBibG9vbSBwYXJhbWV0ZXJzXHJcbiAgICAgICAgdGhpcy5fYmxvb21QYXJhbXMueCA9IHBwbENvbmZpZ3MudXNlRmxvYXRPdXRwdXQgPyAxIDogMDtcclxuICAgICAgICB0aGlzLl9ibG9vbVBhcmFtcy55ID0gMDsgLy8gdW51c2VkXHJcbiAgICAgICAgdGhpcy5fYmxvb21QYXJhbXMueiA9IHNldHRpbmdzLmJsb29tLnRocmVzaG9sZDtcclxuICAgICAgICB0aGlzLl9ibG9vbVBhcmFtcy53ID0gc2V0dGluZ3MuYmxvb20uZW5hYmxlQWxwaGFNYXNrID8gMSA6IDA7XHJcblxyXG4gICAgICAgIC8vIFByZWZpbHRlciBwYXNzXHJcbiAgICAgICAgY29uc3QgcHJlZmlsdGVyUGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKHRoaXMuX2Jsb29tV2lkdGhzWzBdLCB0aGlzLl9ibG9vbUhlaWdodHNbMF0sICdjYy1ibG9vbS1wcmVmaWx0ZXInKTtcclxuICAgICAgICBwcmVmaWx0ZXJQYXNzLmFkZFJlbmRlclRhcmdldChcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21UZXhOYW1lc1swXSxcclxuICAgICAgICAgICAgTG9hZE9wLkNMRUFSLFxyXG4gICAgICAgICAgICBTdG9yZU9wLlNUT1JFLFxyXG4gICAgICAgICAgICB0aGlzLl9jbGVhckNvbG9yVHJhbnNwYXJlbnRCbGFjayxcclxuICAgICAgICApO1xyXG4gICAgICAgIHByZWZpbHRlclBhc3MuYWRkVGV4dHVyZShyYWRpYW5jZU5hbWUsICdpbnB1dFRleHR1cmUnKTtcclxuICAgICAgICBwcmVmaWx0ZXJQYXNzLnNldFZlYzQoJ2Jsb29tUGFyYW1zJywgdGhpcy5fYmxvb21QYXJhbXMpO1xyXG4gICAgICAgIHByZWZpbHRlclBhc3NcclxuICAgICAgICAgICAgLmFkZFF1ZXVlKFF1ZXVlSGludC5PUEFRVUUpXHJcbiAgICAgICAgICAgIC5hZGRGdWxsc2NyZWVuUXVhZChibG9vbU1hdGVyaWFsLCAwKTtcclxuXHJcbiAgICAgICAgLy8gRG93bnNhbXBsZSBwYXNzZXNcclxuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSAhPT0gc2l6ZUNvdW50OyArK2kpIHtcclxuICAgICAgICAgICAgY29uc3QgZG93blBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh0aGlzLl9ibG9vbVdpZHRoc1tpXSwgdGhpcy5fYmxvb21IZWlnaHRzW2ldLCAnY2MtYmxvb20tZG93bnNhbXBsZScpO1xyXG4gICAgICAgICAgICBkb3duUGFzcy5hZGRSZW5kZXJUYXJnZXQodGhpcy5fYmxvb21UZXhOYW1lc1tpXSwgTG9hZE9wLkNMRUFSLCBTdG9yZU9wLlNUT1JFLCB0aGlzLl9jbGVhckNvbG9yVHJhbnNwYXJlbnRCbGFjayk7XHJcbiAgICAgICAgICAgIGRvd25QYXNzLmFkZFRleHR1cmUodGhpcy5fYmxvb21UZXhOYW1lc1tpIC0gMV0sICdibG9vbVRleHR1cmUnKTtcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21UZXhTaXplLnggPSB0aGlzLl9ibG9vbVdpZHRoc1tpIC0gMV07XHJcbiAgICAgICAgICAgIHRoaXMuX2Jsb29tVGV4U2l6ZS55ID0gdGhpcy5fYmxvb21IZWlnaHRzW2kgLSAxXTtcclxuICAgICAgICAgICAgZG93blBhc3Muc2V0VmVjNCgnYmxvb21UZXhTaXplJywgdGhpcy5fYmxvb21UZXhTaXplKTtcclxuICAgICAgICAgICAgZG93blBhc3NcclxuICAgICAgICAgICAgICAgIC5hZGRRdWV1ZShRdWV1ZUhpbnQuT1BBUVVFKVxyXG4gICAgICAgICAgICAgICAgLmFkZEZ1bGxzY3JlZW5RdWFkKGJsb29tTWF0ZXJpYWwsIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gVXBzYW1wbGUgcGFzc2VzXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IGl0ZXJhdGlvbnM7IGktLSA+IDA7KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHVwUGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKHRoaXMuX2Jsb29tV2lkdGhzW2ldLCB0aGlzLl9ibG9vbUhlaWdodHNbaV0sICdjYy1ibG9vbS11cHNhbXBsZScpO1xyXG4gICAgICAgICAgICB1cFBhc3MuYWRkUmVuZGVyVGFyZ2V0KHRoaXMuX2Jsb29tVGV4TmFtZXNbaV0sIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5TVE9SRSwgdGhpcy5fY2xlYXJDb2xvclRyYW5zcGFyZW50QmxhY2spO1xyXG4gICAgICAgICAgICB1cFBhc3MuYWRkVGV4dHVyZSh0aGlzLl9ibG9vbVRleE5hbWVzW2kgKyAxXSwgJ2Jsb29tVGV4dHVyZScpO1xyXG4gICAgICAgICAgICB0aGlzLl9ibG9vbVRleFNpemUueCA9IHRoaXMuX2Jsb29tV2lkdGhzW2kgKyAxXTtcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21UZXhTaXplLnkgPSB0aGlzLl9ibG9vbUhlaWdodHNbaSArIDFdO1xyXG4gICAgICAgICAgICB1cFBhc3Muc2V0VmVjNCgnYmxvb21UZXhTaXplJywgdGhpcy5fYmxvb21UZXhTaXplKTtcclxuICAgICAgICAgICAgdXBQYXNzXHJcbiAgICAgICAgICAgICAgICAuYWRkUXVldWUoUXVldWVIaW50Lk9QQVFVRSlcclxuICAgICAgICAgICAgICAgIC5hZGRGdWxsc2NyZWVuUXVhZChibG9vbU1hdGVyaWFsLCAyKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIENvbWJpbmUgcGFzc1xyXG4gICAgICAgIHRoaXMuX2Jsb29tUGFyYW1zLncgPSBzZXR0aW5ncy5ibG9vbS5pbnRlbnNpdHk7XHJcbiAgICAgICAgY29uc3QgY29tYmluZVBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnY2MtYmxvb20tY29tYmluZScpO1xyXG4gICAgICAgIGNvbWJpbmVQYXNzLmFkZFJlbmRlclRhcmdldChyYWRpYW5jZU5hbWUsIExvYWRPcC5MT0FELCBTdG9yZU9wLlNUT1JFKTtcclxuICAgICAgICBjb21iaW5lUGFzcy5hZGRUZXh0dXJlKHRoaXMuX2Jsb29tVGV4TmFtZXNbMF0sICdibG9vbVRleHR1cmUnKTtcclxuICAgICAgICBjb21iaW5lUGFzcy5zZXRWZWM0KCdibG9vbVBhcmFtcycsIHRoaXMuX2Jsb29tUGFyYW1zKTtcclxuICAgICAgICBjb21iaW5lUGFzc1xyXG4gICAgICAgICAgICAuYWRkUXVldWUoUXVldWVIaW50LkJMRU5EKVxyXG4gICAgICAgICAgICAuYWRkRnVsbHNjcmVlblF1YWQoYmxvb21NYXRlcmlhbCwgMyk7XHJcblxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcyA9PT0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gYWRkQ29weVRvU2NyZWVuUGFzcyhwcGwsIHBwbENvbmZpZ3MsIGNhbWVyYUNvbmZpZ3MsIHJhZGlhbmNlTmFtZSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcmV0dXJuIGNvbWJpbmVQYXNzO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZFBhc3MoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICB3aWR0aDogbnVtYmVyLFxyXG4gICAgICAgIGhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIGxheW91dDogc3RyaW5nLFxyXG4gICAgICAgIGNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIG1hdGVyaWFsOiBNYXRlcmlhbCxcclxuICAgICAgICBwYXNzSW5kZXg6IG51bWJlcixcclxuICAgICAgICBsb2FkT3A6IGdmeC5Mb2FkT3AgPSBMb2FkT3AuQ0xFQVIsXHJcbiAgICAgICAgY2xlYXJDb2xvcjogZ2Z4LkNvbG9yID0gc0NsZWFyQ29sb3JUcmFuc3BhcmVudEJsYWNrLFxyXG4gICAgICAgIHF1ZXVlSGludDogcmVuZGVyaW5nLlF1ZXVlSGludCA9IHJlbmRlcmluZy5RdWV1ZUhpbnQuT1BBUVVFKTogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIge1xyXG4gICAgICAgIGNvbnN0IHBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCBsYXlvdXQpO1xyXG4gICAgICAgIHBhc3MuYWRkUmVuZGVyVGFyZ2V0KGNvbG9yTmFtZSwgbG9hZE9wLCBTdG9yZU9wLlNUT1JFLCBjbGVhckNvbG9yKTtcclxuICAgICAgICBwYXNzLmFkZFF1ZXVlKHF1ZXVlSGludClcclxuICAgICAgICAgICAgLmFkZEZ1bGxzY3JlZW5RdWFkKG1hdGVyaWFsLCBwYXNzSW5kZXgpO1xyXG4gICAgICAgIHJldHVybiBwYXNzO1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfYWRkTWlwbWFwRmlsdGVyQmxvb21QYXNzZXMoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBSZWFkb25seTxCbG9vbVBhc3NDb25maWdzPixcclxuICAgICAgICBzZXR0aW5nczogUGlwZWxpbmVTZXR0aW5ncyxcclxuICAgICAgICBibG9vbU1hdGVyaWFsOiBNYXRlcmlhbCxcclxuICAgICAgICBpZDogbnVtYmVyLFxyXG4gICAgICAgIHdpZHRoOiBudW1iZXIsXHJcbiAgICAgICAgaGVpZ2h0OiBudW1iZXIsXHJcbiAgICAgICAgcmFkaWFuY2VOYW1lOiBzdHJpbmcsXHJcbiAgICApOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB7XHJcbiAgICAgICAgLy8gU2V0dXAgYmxvb20gcGFyYW1ldGVyc1xyXG4gICAgICAgIHRoaXMuX2Jsb29tUGFyYW1zLnggPSBwcGxDb25maWdzLnVzZUZsb2F0T3V0cHV0ID8gMSA6IDA7XHJcbiAgICAgICAgdGhpcy5fYmxvb21QYXJhbXMueCA9IDA7IC8vIHVudXNlZFxyXG4gICAgICAgIHRoaXMuX2Jsb29tUGFyYW1zLnogPSBzZXR0aW5ncy5ibG9vbS50aHJlc2hvbGQ7XHJcbiAgICAgICAgdGhpcy5fYmxvb21QYXJhbXMudyA9IHNldHRpbmdzLmJsb29tLmludGVuc2l0eTtcclxuICAgICAgICBjb25zdCBwcmVmaWx0ZXJJbmZvID0gdGhpcy5fcHJlZmlsdGVyVGV4RGVzYztcclxuXHJcbiAgICAgICAgLy8gUHJlZmlsdGVyIHBhc3NcclxuICAgICAgICBsZXQgY3VyclNhbXBsZVBhc3MgPSB0aGlzLl9hZGRQYXNzKFxyXG4gICAgICAgICAgICBwcGwsXHJcbiAgICAgICAgICAgIHByZWZpbHRlckluZm8ud2lkdGgsXHJcbiAgICAgICAgICAgIHByZWZpbHRlckluZm8uaGVpZ2h0LFxyXG4gICAgICAgICAgICAnY2MtYmxvb20tbWlwbWFwLXByZWZpbHRlcicsXHJcbiAgICAgICAgICAgIHByZWZpbHRlckluZm8ubmFtZSxcclxuICAgICAgICAgICAgYmxvb21NYXRlcmlhbCxcclxuICAgICAgICAgICAgMCxcclxuICAgICAgICApO1xyXG4gICAgICAgIGN1cnJTYW1wbGVQYXNzLmFkZFRleHR1cmUocmFkaWFuY2VOYW1lLCAnbWFpblRleHR1cmUnKTtcclxuICAgICAgICBjdXJyU2FtcGxlUGFzcy5zZXRWZWM0KCdibG9vbVBhcmFtcycsIHRoaXMuX2Jsb29tUGFyYW1zKTtcclxuXHJcbiAgICAgICAgY29uc3QgZG93blNhbXBsZUluZm9zID0gdGhpcy5fYmxvb21Eb3duU2FtcGxlVGV4RGVzY3M7XHJcbiAgICAgICAgLy8gRG93bnNhbXBsZSBwYXNzZXNcclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRvd25TYW1wbGVJbmZvcy5sZW5ndGg7ICsraSkge1xyXG4gICAgICAgICAgICBjb25zdCBjdXJySW5mbyA9IGRvd25TYW1wbGVJbmZvc1tpXTtcclxuICAgICAgICAgICAgY29uc3Qgc2FtcGxlclNyYyA9IGkgPT09IDAgPyBwcmVmaWx0ZXJJbmZvIDogZG93blNhbXBsZUluZm9zW2kgLSAxXTtcclxuICAgICAgICAgICAgY29uc3Qgc2FtcGxlclNyY05hbWUgPSBzYW1wbGVyU3JjLm5hbWU7XHJcbiAgICAgICAgICAgIHRoaXMuX2Jsb29tVGV4U2l6ZS54ID0gMSAvIHNhbXBsZXJTcmMud2lkdGg7XHJcbiAgICAgICAgICAgIHRoaXMuX2Jsb29tVGV4U2l6ZS55ID0gMSAvIHNhbXBsZXJTcmMuaGVpZ2h0O1xyXG4gICAgICAgICAgICBjdXJyU2FtcGxlUGFzcyA9IHRoaXMuX2FkZFBhc3MoXHJcbiAgICAgICAgICAgICAgICBwcGwsXHJcbiAgICAgICAgICAgICAgICBjdXJySW5mby53aWR0aCxcclxuICAgICAgICAgICAgICAgIGN1cnJJbmZvLmhlaWdodCxcclxuICAgICAgICAgICAgICAgICdjYy1ibG9vbS1taXBtYXAtZG93bnNhbXBsZScsXHJcbiAgICAgICAgICAgICAgICBjdXJySW5mby5uYW1lLFxyXG4gICAgICAgICAgICAgICAgYmxvb21NYXRlcmlhbCxcclxuICAgICAgICAgICAgICAgIDEsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIGN1cnJTYW1wbGVQYXNzLmFkZFRleHR1cmUoc2FtcGxlclNyY05hbWUsICdtYWluVGV4dHVyZScpO1xyXG4gICAgICAgICAgICBjdXJyU2FtcGxlUGFzcy5zZXRWZWM0KCdibG9vbVBhcmFtcycsIHRoaXMuX2Jsb29tVGV4U2l6ZSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGNvbnN0IGxhc3RJbmRleCA9IGRvd25TYW1wbGVJbmZvcy5sZW5ndGggLSAxO1xyXG4gICAgICAgIGNvbnN0IHVwU2FtcGxlSW5mb3MgPSB0aGlzLl9ibG9vbVVwU2FtcGxlVGV4RGVzY3M7XHJcbiAgICAgICAgLy8gVXBzYW1wbGUgcGFzc2VzXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB1cFNhbXBsZUluZm9zLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGN1cnJJbmZvID0gdXBTYW1wbGVJbmZvc1tpXTtcclxuICAgICAgICAgICAgY29uc3Qgc2FtcGxlU3JjID0gaSA9PT0gMCA/IGRvd25TYW1wbGVJbmZvc1tsYXN0SW5kZXhdIDogdXBTYW1wbGVJbmZvc1tpIC0gMV07XHJcbiAgICAgICAgICAgIGNvbnN0IHNhbXBsZVNyY05hbWUgPSBzYW1wbGVTcmMubmFtZTtcclxuICAgICAgICAgICAgdGhpcy5fYmxvb21UZXhTaXplLnggPSAxIC8gc2FtcGxlU3JjLndpZHRoO1xyXG4gICAgICAgICAgICB0aGlzLl9ibG9vbVRleFNpemUueSA9IDEgLyBzYW1wbGVTcmMuaGVpZ2h0O1xyXG4gICAgICAgICAgICBjdXJyU2FtcGxlUGFzcyA9IHRoaXMuX2FkZFBhc3MoXHJcbiAgICAgICAgICAgICAgICBwcGwsXHJcbiAgICAgICAgICAgICAgICBjdXJySW5mby53aWR0aCxcclxuICAgICAgICAgICAgICAgIGN1cnJJbmZvLmhlaWdodCxcclxuICAgICAgICAgICAgICAgICdjYy1ibG9vbS1taXBtYXAtdXBzYW1wbGUnLFxyXG4gICAgICAgICAgICAgICAgY3VyckluZm8ubmFtZSxcclxuICAgICAgICAgICAgICAgIGJsb29tTWF0ZXJpYWwsXHJcbiAgICAgICAgICAgICAgICAyLFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgICAgICBjdXJyU2FtcGxlUGFzcy5hZGRUZXh0dXJlKHNhbXBsZVNyY05hbWUsICdtYWluVGV4dHVyZScpO1xyXG4gICAgICAgICAgICBjdXJyU2FtcGxlUGFzcy5hZGRUZXh0dXJlKGRvd25TYW1wbGVJbmZvc1tsYXN0SW5kZXggLSAxIC0gaV0ubmFtZSwgJ2Rvd25zYW1wbGVUZXh0dXJlJyk7XHJcbiAgICAgICAgICAgIGN1cnJTYW1wbGVQYXNzLnNldFZlYzQoJ2Jsb29tUGFyYW1zJywgdGhpcy5fYmxvb21UZXhTaXplKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIENvbWJpbmUgcGFzc1xyXG4gICAgICAgIGNvbnN0IGNvbWJpbmVQYXNzID0gdGhpcy5fYWRkUGFzcyhcclxuICAgICAgICAgICAgcHBsLFxyXG4gICAgICAgICAgICB3aWR0aCxcclxuICAgICAgICAgICAgaGVpZ2h0LFxyXG4gICAgICAgICAgICAnY2MtYmxvb20tbWlwbWFwLWNvbWJpbmUnLFxyXG4gICAgICAgICAgICByYWRpYW5jZU5hbWUsXHJcbiAgICAgICAgICAgIGJsb29tTWF0ZXJpYWwsXHJcbiAgICAgICAgICAgIDMsXHJcbiAgICAgICAgICAgIExvYWRPcC5MT0FELFxyXG4gICAgICAgICk7XHJcbiAgICAgICAgY29tYmluZVBhc3MuYWRkVGV4dHVyZSh1cFNhbXBsZUluZm9zW3VwU2FtcGxlSW5mb3MubGVuZ3RoIC0gMV0ubmFtZSwgJ2Jsb29tVGV4dHVyZScpO1xyXG4gICAgICAgIGNvbWJpbmVQYXNzLnNldFZlYzQoJ2Jsb29tUGFyYW1zJywgdGhpcy5fYmxvb21QYXJhbXMpO1xyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcyA9PT0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gYWRkQ29weVRvU2NyZWVuUGFzcyhwcGwsIHBwbENvbmZpZ3MsIGNhbWVyYUNvbmZpZ3MsIHJhZGlhbmNlTmFtZSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcmV0dXJuIGNvbWJpbmVQYXNzO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLyBCbG9vbVxyXG4gICAgcHJpdmF0ZSByZWFkb25seSBfY2xlYXJDb2xvclRyYW5zcGFyZW50QmxhY2sgPSBuZXcgQ29sb3IoMCwgMCwgMCwgMCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9ibG9vbVBhcmFtcyA9IG5ldyBWZWM0KDAsIDAsIDAsIDApO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBfYmxvb21UZXhTaXplID0gbmV3IFZlYzQoMCwgMCwgMCwgMCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9ibG9vbVdpZHRoczogQXJyYXk8bnVtYmVyPiA9IFtdO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBfYmxvb21IZWlnaHRzOiBBcnJheTxudW1iZXI+ID0gW107XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9ibG9vbVRleE5hbWVzOiBBcnJheTxzdHJpbmc+ID0gW107XHJcblxyXG4gICAgLy8gTWlwbWFwIEJsb29tXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9ibG9vbVVwU2FtcGxlVGV4RGVzY3M6IEFycmF5PFJlbmRlclRleHR1cmVEZXNjPiA9IFtdO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBfYmxvb21Eb3duU2FtcGxlVGV4RGVzY3M6IEFycmF5PFJlbmRlclRleHR1cmVEZXNjPiA9IFtdO1xyXG4gICAgcHJpdmF0ZSBfcHJlZmlsdGVyVGV4RGVzYzogUmVuZGVyVGV4dHVyZURlc2MgPSB7IG5hbWU6ICcnLCB3aWR0aDogMCwgaGVpZ2h0OiAwIH07XHJcbiAgICBwcml2YXRlIF9vcmlnaW5hbENvbG9yRGVzYzogUmVuZGVyVGV4dHVyZURlc2MgPSB7IG5hbWU6ICcnLCB3aWR0aDogMCwgaGVpZ2h0OiAwIH07XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgVG9uZU1hcHBpbmdQYXNzQ29uZmlncyB7XHJcbiAgICBlbmFibGVUb25lTWFwcGluZzogYm9vbGVhbjtcclxuICAgIGVuYWJsZUNvbG9yR3JhZGluZzogYm9vbGVhbjtcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIEJ1aWx0aW5Ub25lTWFwcGluZ1Bhc3NCdWlsZGVyIGltcGxlbWVudHMgcmVuZGVyaW5nLlBpcGVsaW5lUGFzc0J1aWxkZXIge1xyXG4gICAgZ2V0Q29uZmlnT3JkZXIoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gMDtcclxuICAgIH1cclxuICAgIGdldFJlbmRlck9yZGVyKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIDMwMDtcclxuICAgIH1cclxuICAgIGNvbmZpZ0NhbWVyYShcclxuICAgICAgICBjYW1lcmE6IFJlYWRvbmx5PHJlbmRlcmVyLnNjZW5lLkNhbWVyYT4sXHJcbiAgICAgICAgcHBsQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBDYW1lcmFDb25maWdzICYgVG9uZU1hcHBpbmdQYXNzQ29uZmlncyk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHNldHRpbmdzID0gY2FtZXJhQ29uZmlncy5zZXR0aW5ncztcclxuXHJcbiAgICAgICAgY2FtZXJhQ29uZmlncy5lbmFibGVDb2xvckdyYWRpbmdcclxuICAgICAgICAgICAgPSBzZXR0aW5ncy5jb2xvckdyYWRpbmcuZW5hYmxlZFxyXG4gICAgICAgICAgICAmJiAhIXNldHRpbmdzLmNvbG9yR3JhZGluZy5tYXRlcmlhbFxyXG4gICAgICAgICAgICAmJiAhIXNldHRpbmdzLmNvbG9yR3JhZGluZy5jb2xvckdyYWRpbmdNYXA7XHJcblxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlVG9uZU1hcHBpbmdcclxuICAgICAgICAgICAgPSBjYW1lcmFDb25maWdzLmVuYWJsZUhEUiAvLyBGcm9tIEhhbGYgdG8gUkdCQThcclxuICAgICAgICAgICAgfHwgY2FtZXJhQ29uZmlncy5lbmFibGVDb2xvckdyYWRpbmc7IC8vIENvbG9yIGdyYWRpbmdcclxuXHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlVG9uZU1hcHBpbmcpIHtcclxuICAgICAgICAgICAgKytjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcztcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICB3aW5kb3dSZXNpemUoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBUb25lTWFwcGluZ1Bhc3NDb25maWdzKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlQ29sb3JHcmFkaW5nKSB7XHJcbiAgICAgICAgICAgIGFzc2VydCghIWNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuY29sb3JHcmFkaW5nLm1hdGVyaWFsKTtcclxuICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5jb2xvckdyYWRpbmcubWF0ZXJpYWwuc2V0UHJvcGVydHkoXHJcbiAgICAgICAgICAgICAgICAnY29sb3JHcmFkaW5nTWFwJyxcclxuICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuY29sb3JHcmFkaW5nLmNvbG9yR3JhZGluZ01hcCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgc2V0dXAoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBUb25lTWFwcGluZ1Bhc3NDb25maWdzLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgIGNvbnRleHQ6IFBpcGVsaW5lQ29udGV4dCxcclxuICAgICAgICBwcmV2UmVuZGVyUGFzcz86IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyKVxyXG4gICAgICAgIDogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIgfCB1bmRlZmluZWQge1xyXG4gICAgICAgIGlmICghY2FtZXJhQ29uZmlncy5lbmFibGVUb25lTWFwcGluZykge1xyXG4gICAgICAgICAgICByZXR1cm4gcHJldlJlbmRlclBhc3M7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAtLWNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzO1xyXG4gICAgICAgIGFzc2VydChjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcyA+PSAwKTtcclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXMgPT09IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuX2FkZENvcHlBbmRUb25lbWFwUGFzcyhwcGwsIHBwbENvbmZpZ3MsIGNhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLCBjYW1lcmFDb25maWdzLmhlaWdodCxcclxuICAgICAgICAgICAgICAgIGNvbnRleHQuY29sb3JOYW1lLCBjYW1lcmFDb25maWdzLmNvbG9yTmFtZSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgY29uc3QgaWQgPSBjYW1lcmFDb25maWdzLnJlbmRlcldpbmRvd0lkO1xyXG4gICAgICAgICAgICBjb25zdCBsZHJDb2xvclByZWZpeCA9IGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlXHJcbiAgICAgICAgICAgICAgICA/IGBTY2FsZWRMZHJDb2xvcmBcclxuICAgICAgICAgICAgICAgIDogYExkckNvbG9yYDtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGxkckNvbG9yTmFtZSA9IGdldFBpbmdQb25nUmVuZGVyVGFyZ2V0KGNvbnRleHQuY29sb3JOYW1lLCBsZHJDb2xvclByZWZpeCwgaWQpO1xyXG4gICAgICAgICAgICBjb25zdCByYWRpYW5jZU5hbWUgPSBjb250ZXh0LmNvbG9yTmFtZTtcclxuICAgICAgICAgICAgY29udGV4dC5jb2xvck5hbWUgPSBsZHJDb2xvck5hbWU7XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gdGhpcy5fYWRkQ29weUFuZFRvbmVtYXBQYXNzKHBwbCwgcHBsQ29uZmlncywgY2FtZXJhQ29uZmlncyxcclxuICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Mud2lkdGgsIGNhbWVyYUNvbmZpZ3MuaGVpZ2h0LFxyXG4gICAgICAgICAgICAgICAgcmFkaWFuY2VOYW1lLCBsZHJDb2xvck5hbWUpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHByaXZhdGUgX2FkZENvcHlBbmRUb25lbWFwUGFzcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIFRvbmVNYXBwaW5nUGFzc0NvbmZpZ3MsXHJcbiAgICAgICAgd2lkdGg6IG51bWJlcixcclxuICAgICAgICBoZWlnaHQ6IG51bWJlcixcclxuICAgICAgICByYWRpYW5jZU5hbWU6IHN0cmluZyxcclxuICAgICAgICBjb2xvck5hbWU6IHN0cmluZyxcclxuICAgICk6IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyIHtcclxuICAgICAgICBsZXQgcGFzczogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXI7XHJcbiAgICAgICAgY29uc3Qgc2V0dGluZ3MgPSBjYW1lcmFDb25maWdzLnNldHRpbmdzO1xyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZUNvbG9yR3JhZGluZykge1xyXG4gICAgICAgICAgICBhc3NlcnQoISFzZXR0aW5ncy5jb2xvckdyYWRpbmcubWF0ZXJpYWwpO1xyXG4gICAgICAgICAgICBhc3NlcnQoISFzZXR0aW5ncy5jb2xvckdyYWRpbmcuY29sb3JHcmFkaW5nTWFwKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGx1dFRleCA9IHNldHRpbmdzLmNvbG9yR3JhZGluZy5jb2xvckdyYWRpbmdNYXA7XHJcbiAgICAgICAgICAgIHRoaXMuX2NvbG9yR3JhZGluZ1RleFNpemUueCA9IGx1dFRleC53aWR0aDtcclxuICAgICAgICAgICAgdGhpcy5fY29sb3JHcmFkaW5nVGV4U2l6ZS55ID0gbHV0VGV4LmhlaWdodDtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGlzU3F1YXJlTWFwID0gbHV0VGV4LndpZHRoID09PSBsdXRUZXguaGVpZ2h0O1xyXG4gICAgICAgICAgICBpZiAoaXNTcXVhcmVNYXApIHtcclxuICAgICAgICAgICAgICAgIHBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnY2MtY29sb3ItZ3JhZGluZy04eDgnKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnY2MtY29sb3ItZ3JhZGluZy1ueDEnKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBwYXNzLmFkZFJlbmRlclRhcmdldChjb2xvck5hbWUsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5TVE9SRSwgc0NsZWFyQ29sb3JUcmFuc3BhcmVudEJsYWNrKTtcclxuICAgICAgICAgICAgcGFzcy5hZGRUZXh0dXJlKHJhZGlhbmNlTmFtZSwgJ3NjZW5lQ29sb3JNYXAnKTtcclxuICAgICAgICAgICAgcGFzcy5zZXRWZWMyKCdsdXRUZXh0dXJlU2l6ZScsIHRoaXMuX2NvbG9yR3JhZGluZ1RleFNpemUpO1xyXG4gICAgICAgICAgICBwYXNzLnNldEZsb2F0KCdjb250cmlidXRlJywgc2V0dGluZ3MuY29sb3JHcmFkaW5nLmNvbnRyaWJ1dGUpO1xyXG4gICAgICAgICAgICBwYXNzLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuT1BBUVVFKVxyXG4gICAgICAgICAgICAgICAgLmFkZEZ1bGxzY3JlZW5RdWFkKHNldHRpbmdzLmNvbG9yR3JhZGluZy5tYXRlcmlhbCwgaXNTcXVhcmVNYXAgPyAxIDogMCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgcGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKHdpZHRoLCBoZWlnaHQsICdjYy10b25lLW1hcHBpbmcnKTtcclxuICAgICAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuQ0xFQVIsIFN0b3JlT3AuU1RPUkUsIHNDbGVhckNvbG9yVHJhbnNwYXJlbnRCbGFjayk7XHJcbiAgICAgICAgICAgIHBhc3MuYWRkVGV4dHVyZShyYWRpYW5jZU5hbWUsICdpbnB1dFRleHR1cmUnKTtcclxuICAgICAgICAgICAgaWYgKHNldHRpbmdzLnRvbmVNYXBwaW5nLm1hdGVyaWFsKSB7XHJcbiAgICAgICAgICAgICAgICBwYXNzLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuT1BBUVVFKVxyXG4gICAgICAgICAgICAgICAgICAgIC5hZGRGdWxsc2NyZWVuUXVhZChzZXR0aW5ncy50b25lTWFwcGluZy5tYXRlcmlhbCwgMCk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBhc3NlcnQoISFjYW1lcmFDb25maWdzLmNvcHlBbmRUb25lbWFwTWF0ZXJpYWwpO1xyXG4gICAgICAgICAgICAgICAgcGFzcy5hZGRRdWV1ZShyZW5kZXJpbmcuUXVldWVIaW50Lk9QQVFVRSlcclxuICAgICAgICAgICAgICAgICAgICAuYWRkRnVsbHNjcmVlblF1YWQoY2FtZXJhQ29uZmlncy5jb3B5QW5kVG9uZW1hcE1hdGVyaWFsLCAwKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gcGFzcztcclxuICAgIH1cclxuICAgIHByaXZhdGUgcmVhZG9ubHkgX2NvbG9yR3JhZGluZ1RleFNpemUgPSBuZXcgVmVjMigwLCAwKTtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBGWEFBUGFzc0NvbmZpZ3Mge1xyXG4gICAgZW5hYmxlRlhBQTogYm9vbGVhbjtcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIEJ1aWx0aW5GWEFBUGFzc0J1aWxkZXIgaW1wbGVtZW50cyByZW5kZXJpbmcuUGlwZWxpbmVQYXNzQnVpbGRlciB7XHJcbiAgICBnZXRDb25maWdPcmRlcigpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiAwO1xyXG4gICAgfVxyXG4gICAgZ2V0UmVuZGVyT3JkZXIoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gNDAwO1xyXG4gICAgfVxyXG4gICAgY29uZmlnQ2FtZXJhKFxyXG4gICAgICAgIGNhbWVyYTogUmVhZG9ubHk8cmVuZGVyZXIuc2NlbmUuQ2FtZXJhPixcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBGWEFBUGFzc0NvbmZpZ3MpOiB2b2lkIHtcclxuICAgICAgICBjYW1lcmFDb25maWdzLmVuYWJsZUZYQUFcclxuICAgICAgICAgICAgPSBjYW1lcmFDb25maWdzLnNldHRpbmdzLmZ4YWEuZW5hYmxlZFxyXG4gICAgICAgICAgICAmJiAhIWNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuZnhhYS5tYXRlcmlhbDtcclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5lbmFibGVGWEFBKSB7XHJcbiAgICAgICAgICAgICsrY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXM7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgc2V0dXAoXHJcbiAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBGWEFBUGFzc0NvbmZpZ3MsXHJcbiAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgY29udGV4dDogUGlwZWxpbmVDb250ZXh0LFxyXG4gICAgICAgIHByZXZSZW5kZXJQYXNzPzogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIpXHJcbiAgICAgICAgOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB8IHVuZGVmaW5lZCB7XHJcbiAgICAgICAgaWYgKCFjYW1lcmFDb25maWdzLmVuYWJsZUZYQUEpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHByZXZSZW5kZXJQYXNzO1xyXG4gICAgICAgIH1cclxuICAgICAgICAtLWNhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzO1xyXG4gICAgICAgIGFzc2VydChjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcyA+PSAwKTtcclxuXHJcbiAgICAgICAgY29uc3QgaWQgPSBjYW1lcmFDb25maWdzLnJlbmRlcldpbmRvd0lkO1xyXG4gICAgICAgIGNvbnN0IGxkckNvbG9yUHJlZml4ID0gY2FtZXJhQ29uZmlncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgPyBgU2NhbGVkTGRyQ29sb3JgXHJcbiAgICAgICAgICAgIDogYExkckNvbG9yYDtcclxuICAgICAgICBjb25zdCBsZHJDb2xvck5hbWUgPSBnZXRQaW5nUG9uZ1JlbmRlclRhcmdldChjb250ZXh0LmNvbG9yTmFtZSwgbGRyQ29sb3JQcmVmaXgsIGlkKTtcclxuXHJcbiAgICAgICAgYXNzZXJ0KCEhY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5meGFhLm1hdGVyaWFsKTtcclxuICAgICAgICBpZiAoY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXMgPT09IDApIHtcclxuICAgICAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9hZGRGeGFhUGFzcyhwcGwsIHBwbENvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5meGFhLm1hdGVyaWFsLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Mud2lkdGgsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5oZWlnaHQsXHJcbiAgICAgICAgICAgICAgICAgICAgY29udGV4dC5jb2xvck5hbWUsXHJcbiAgICAgICAgICAgICAgICAgICAgbGRyQ29sb3JOYW1lKTtcclxuICAgICAgICAgICAgICAgIHJldHVybiBhZGRDb3B5VG9TY3JlZW5QYXNzKHBwbCwgcHBsQ29uZmlncywgY2FtZXJhQ29uZmlncywgbGRyQ29sb3JOYW1lKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGFzc2VydChjYW1lcmFDb25maWdzLndpZHRoID09PSBjYW1lcmFDb25maWdzLm5hdGl2ZVdpZHRoKTtcclxuICAgICAgICAgICAgICAgIGFzc2VydChjYW1lcmFDb25maWdzLmhlaWdodCA9PT0gY2FtZXJhQ29uZmlncy5uYXRpdmVIZWlnaHQpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMuX2FkZEZ4YWFQYXNzKHBwbCwgcHBsQ29uZmlncyxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLnNldHRpbmdzLmZ4YWEubWF0ZXJpYWwsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy53aWR0aCxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLmhlaWdodCxcclxuICAgICAgICAgICAgICAgICAgICBjb250ZXh0LmNvbG9yTmFtZSxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLmNvbG9yTmFtZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBjb25zdCBpbnB1dENvbG9yTmFtZSA9IGNvbnRleHQuY29sb3JOYW1lO1xyXG4gICAgICAgICAgICBjb250ZXh0LmNvbG9yTmFtZSA9IGxkckNvbG9yTmFtZTtcclxuICAgICAgICAgICAgY29uc3QgbGFzdFBhc3MgPSB0aGlzLl9hZGRGeGFhUGFzcyhwcGwsIHBwbENvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLnNldHRpbmdzLmZ4YWEubWF0ZXJpYWwsXHJcbiAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLFxyXG4gICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5oZWlnaHQsXHJcbiAgICAgICAgICAgICAgICBpbnB1dENvbG9yTmFtZSxcclxuICAgICAgICAgICAgICAgIGxkckNvbG9yTmFtZSk7XHJcbiAgICAgICAgICAgIHJldHVybiBsYXN0UGFzcztcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBwcml2YXRlIF9hZGRGeGFhUGFzcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgZnhhYU1hdGVyaWFsOiBNYXRlcmlhbCxcclxuICAgICAgICB3aWR0aDogbnVtYmVyLFxyXG4gICAgICAgIGhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIGxkckNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgICAgIGNvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgKTogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIge1xyXG4gICAgICAgIHRoaXMuX2Z4YWFQYXJhbXMueCA9IHdpZHRoO1xyXG4gICAgICAgIHRoaXMuX2Z4YWFQYXJhbXMueSA9IGhlaWdodDtcclxuICAgICAgICB0aGlzLl9meGFhUGFyYW1zLnogPSAxIC8gd2lkdGg7XHJcbiAgICAgICAgdGhpcy5fZnhhYVBhcmFtcy53ID0gMSAvIGhlaWdodDtcclxuXHJcbiAgICAgICAgY29uc3QgcGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKHdpZHRoLCBoZWlnaHQsICdjYy1meGFhJyk7XHJcbiAgICAgICAgcGFzcy5hZGRSZW5kZXJUYXJnZXQoY29sb3JOYW1lLCBMb2FkT3AuQ0xFQVIsIFN0b3JlT3AuU1RPUkUsIHNDbGVhckNvbG9yVHJhbnNwYXJlbnRCbGFjayk7XHJcbiAgICAgICAgcGFzcy5hZGRUZXh0dXJlKGxkckNvbG9yTmFtZSwgJ3NjZW5lQ29sb3JNYXAnKTtcclxuICAgICAgICBwYXNzLnNldFZlYzQoJ3RleFNpemUnLCB0aGlzLl9meGFhUGFyYW1zKTtcclxuICAgICAgICBwYXNzLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuT1BBUVVFKVxyXG4gICAgICAgICAgICAuYWRkRnVsbHNjcmVlblF1YWQoZnhhYU1hdGVyaWFsLCAwKTtcclxuICAgICAgICByZXR1cm4gcGFzcztcclxuICAgIH1cclxuICAgIC8vIEZYQUFcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgX2Z4YWFQYXJhbXMgPSBuZXcgVmVjNCgwLCAwLCAwLCAwKTtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBGU1JQYXNzQ29uZmlncyB7XHJcbiAgICBlbmFibGVGU1I6IGJvb2xlYW47XHJcbn1cclxuXHJcbmV4cG9ydCBjbGFzcyBCdWlsdGluRnNyUGFzc0J1aWxkZXIgaW1wbGVtZW50cyByZW5kZXJpbmcuUGlwZWxpbmVQYXNzQnVpbGRlciB7XHJcbiAgICBnZXRDb25maWdPcmRlcigpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiAwO1xyXG4gICAgfVxyXG4gICAgZ2V0UmVuZGVyT3JkZXIoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gNTAwO1xyXG4gICAgfVxyXG4gICAgY29uZmlnQ2FtZXJhKFxyXG4gICAgICAgIGNhbWVyYTogUmVhZG9ubHk8cmVuZGVyZXIuc2NlbmUuQ2FtZXJhPixcclxuICAgICAgICBwcGxDb25maWdzOiBSZWFkb25seTxQaXBlbGluZUNvbmZpZ3M+LFxyXG4gICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3MgJiBGU1JQYXNzQ29uZmlncyk6IHZvaWQge1xyXG4gICAgICAgIC8vIEZTUiAoRGVwZW5kIG9uIFNoYWRpbmcgc2NhbGUpXHJcbiAgICAgICAgY2FtZXJhQ29uZmlncy5lbmFibGVGU1IgPSBjYW1lcmFDb25maWdzLnNldHRpbmdzLmZzci5lbmFibGVkXHJcbiAgICAgICAgICAgICYmICEhY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5mc3IubWF0ZXJpYWxcclxuICAgICAgICAgICAgJiYgY2FtZXJhQ29uZmlncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgJiYgY2FtZXJhQ29uZmlncy5zaGFkaW5nU2NhbGUgPCAxLjA7XHJcblxyXG4gICAgICAgIGlmIChjYW1lcmFDb25maWdzLmVuYWJsZUZTUikge1xyXG4gICAgICAgICAgICArK2NhbWVyYUNvbmZpZ3MucmVtYWluaW5nUGFzc2VzO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIHNldHVwKFxyXG4gICAgICAgIHBwbDogcmVuZGVyaW5nLkJhc2ljUGlwZWxpbmUsXHJcbiAgICAgICAgcHBsQ29uZmlnczogUmVhZG9ubHk8UGlwZWxpbmVDb25maWdzPixcclxuICAgICAgICBjYW1lcmFDb25maWdzOiBDYW1lcmFDb25maWdzICYgRlNSUGFzc0NvbmZpZ3MsXHJcbiAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgY29udGV4dDogUGlwZWxpbmVDb250ZXh0LFxyXG4gICAgICAgIHByZXZSZW5kZXJQYXNzPzogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIpXHJcbiAgICAgICAgOiByZW5kZXJpbmcuQmFzaWNSZW5kZXJQYXNzQnVpbGRlciB8IHVuZGVmaW5lZCB7XHJcbiAgICAgICAgaWYgKCFjYW1lcmFDb25maWdzLmVuYWJsZUZTUikge1xyXG4gICAgICAgICAgICByZXR1cm4gcHJldlJlbmRlclBhc3M7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC0tY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXM7XHJcblxyXG4gICAgICAgIGNvbnN0IGlucHV0Q29sb3JOYW1lID0gY29udGV4dC5jb2xvck5hbWU7XHJcbiAgICAgICAgY29uc3Qgb3V0cHV0Q29sb3JOYW1lXHJcbiAgICAgICAgICAgID0gY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXMgPT09IDBcclxuICAgICAgICAgICAgICAgID8gY2FtZXJhQ29uZmlncy5jb2xvck5hbWVcclxuICAgICAgICAgICAgICAgIDogZ2V0UGluZ1BvbmdSZW5kZXJUYXJnZXQoY29udGV4dC5jb2xvck5hbWUsICdVaUNvbG9yJywgY2FtZXJhQ29uZmlncy5yZW5kZXJXaW5kb3dJZCk7XHJcbiAgICAgICAgY29udGV4dC5jb2xvck5hbWUgPSBvdXRwdXRDb2xvck5hbWU7XHJcblxyXG4gICAgICAgIGFzc2VydCghIWNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuZnNyLm1hdGVyaWFsKTtcclxuICAgICAgICByZXR1cm4gdGhpcy5fYWRkRnNyUGFzcyhwcGwsIHBwbENvbmZpZ3MsIGNhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MuZnNyLm1hdGVyaWFsLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLnJlbmRlcldpbmRvd0lkLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLndpZHRoLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLmhlaWdodCxcclxuICAgICAgICAgICAgaW5wdXRDb2xvck5hbWUsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MubmF0aXZlV2lkdGgsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MubmF0aXZlSGVpZ2h0LFxyXG4gICAgICAgICAgICBvdXRwdXRDb2xvck5hbWUpO1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBfYWRkRnNyUGFzcyhcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIEZTUlBhc3NDb25maWdzLFxyXG4gICAgICAgIHNldHRpbmdzOiBQaXBlbGluZVNldHRpbmdzLFxyXG4gICAgICAgIGZzck1hdGVyaWFsOiBNYXRlcmlhbCxcclxuICAgICAgICBpZDogbnVtYmVyLFxyXG4gICAgICAgIHdpZHRoOiBudW1iZXIsXHJcbiAgICAgICAgaGVpZ2h0OiBudW1iZXIsXHJcbiAgICAgICAgaW5wdXRDb2xvck5hbWU6IHN0cmluZyxcclxuICAgICAgICBuYXRpdmVXaWR0aDogbnVtYmVyLFxyXG4gICAgICAgIG5hdGl2ZUhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgIG91dHB1dENvbG9yTmFtZTogc3RyaW5nLFxyXG4gICAgKTogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIge1xyXG4gICAgICAgIHRoaXMuX2ZzclRleFNpemUueCA9IHdpZHRoO1xyXG4gICAgICAgIHRoaXMuX2ZzclRleFNpemUueSA9IGhlaWdodDtcclxuICAgICAgICB0aGlzLl9mc3JUZXhTaXplLnogPSBuYXRpdmVXaWR0aDtcclxuICAgICAgICB0aGlzLl9mc3JUZXhTaXplLncgPSBuYXRpdmVIZWlnaHQ7XHJcbiAgICAgICAgdGhpcy5fZnNyUGFyYW1zLnggPSBjbGFtcCgxLjAgLSBzZXR0aW5ncy5mc3Iuc2hhcnBuZXNzLCAwLjAyLCAwLjk4KTtcclxuXHJcbiAgICAgICAgY29uc3QgdWlDb2xvclByZWZpeCA9ICdVaUNvbG9yJztcclxuXHJcbiAgICAgICAgY29uc3QgZnNyQ29sb3JOYW1lID0gZ2V0UGluZ1BvbmdSZW5kZXJUYXJnZXQob3V0cHV0Q29sb3JOYW1lLCB1aUNvbG9yUHJlZml4LCBpZCk7XHJcblxyXG4gICAgICAgIGNvbnN0IGVhc3VQYXNzID0gcHBsLmFkZFJlbmRlclBhc3MobmF0aXZlV2lkdGgsIG5hdGl2ZUhlaWdodCwgJ2NjLWZzci1lYXN1Jyk7XHJcbiAgICAgICAgZWFzdVBhc3MuYWRkUmVuZGVyVGFyZ2V0KGZzckNvbG9yTmFtZSwgTG9hZE9wLkNMRUFSLCBTdG9yZU9wLlNUT1JFLCBzQ2xlYXJDb2xvclRyYW5zcGFyZW50QmxhY2spO1xyXG4gICAgICAgIGVhc3VQYXNzLmFkZFRleHR1cmUoaW5wdXRDb2xvck5hbWUsICdvdXRwdXRSZXN1bHRNYXAnKTtcclxuICAgICAgICBlYXN1UGFzcy5zZXRWZWM0KCdmc3JUZXhTaXplJywgdGhpcy5fZnNyVGV4U2l6ZSk7XHJcbiAgICAgICAgZWFzdVBhc3NcclxuICAgICAgICAgICAgLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuT1BBUVVFKVxyXG4gICAgICAgICAgICAuYWRkRnVsbHNjcmVlblF1YWQoZnNyTWF0ZXJpYWwsIDApO1xyXG5cclxuICAgICAgICBjb25zdCByY2FzUGFzcyA9IHBwbC5hZGRSZW5kZXJQYXNzKG5hdGl2ZVdpZHRoLCBuYXRpdmVIZWlnaHQsICdjYy1mc3ItcmNhcycpO1xyXG4gICAgICAgIHJjYXNQYXNzLmFkZFJlbmRlclRhcmdldChvdXRwdXRDb2xvck5hbWUsIExvYWRPcC5DTEVBUiwgU3RvcmVPcC5TVE9SRSwgc0NsZWFyQ29sb3JUcmFuc3BhcmVudEJsYWNrKTtcclxuICAgICAgICByY2FzUGFzcy5hZGRUZXh0dXJlKGZzckNvbG9yTmFtZSwgJ291dHB1dFJlc3VsdE1hcCcpO1xyXG4gICAgICAgIHJjYXNQYXNzLnNldFZlYzQoJ2ZzclRleFNpemUnLCB0aGlzLl9mc3JUZXhTaXplKTtcclxuICAgICAgICByY2FzUGFzcy5zZXRWZWM0KCdmc3JQYXJhbXMnLCB0aGlzLl9mc3JQYXJhbXMpO1xyXG4gICAgICAgIHJjYXNQYXNzXHJcbiAgICAgICAgICAgIC5hZGRRdWV1ZShyZW5kZXJpbmcuUXVldWVIaW50Lk9QQVFVRSlcclxuICAgICAgICAgICAgLmFkZEZ1bGxzY3JlZW5RdWFkKGZzck1hdGVyaWFsLCAxKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHJjYXNQYXNzO1xyXG4gICAgfVxyXG4gICAgLy8gRlNSXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IF9mc3JQYXJhbXMgPSBuZXcgVmVjNCgwLCAwLCAwLCAwKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgX2ZzclRleFNpemUgPSBuZXcgVmVjNCgwLCAwLCAwLCAwKTtcclxufVxyXG5cclxuZXhwb3J0IGNsYXNzIEJ1aWx0aW5VaVBhc3NCdWlsZGVyIGltcGxlbWVudHMgcmVuZGVyaW5nLlBpcGVsaW5lUGFzc0J1aWxkZXIge1xyXG4gICAgZ2V0Q29uZmlnT3JkZXIoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gMDtcclxuICAgIH1cclxuICAgIGdldFJlbmRlck9yZGVyKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIDEwMDA7XHJcbiAgICB9XHJcbiAgICBzZXR1cChcclxuICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgIHBwbENvbmZpZ3M6IFJlYWRvbmx5PFBpcGVsaW5lQ29uZmlncz4sXHJcbiAgICAgICAgY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyAmIEZTUlBhc3NDb25maWdzLFxyXG4gICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgIGNvbnRleHQ6IFBpcGVsaW5lQ29udGV4dCxcclxuICAgICAgICBwcmV2UmVuZGVyUGFzcz86IHJlbmRlcmluZy5CYXNpY1JlbmRlclBhc3NCdWlsZGVyKVxyXG4gICAgICAgIDogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIgfCB1bmRlZmluZWQge1xyXG4gICAgICAgIGFzc2VydCghIXByZXZSZW5kZXJQYXNzKTtcclxuXHJcbiAgICAgICAgbGV0IGZsYWdzID0gcmVuZGVyaW5nLlNjZW5lRmxhZ3MuVUk7XHJcbiAgICAgICAgaWYgKGNhbWVyYUNvbmZpZ3MuZW5hYmxlUHJvZmlsZXIpIHtcclxuICAgICAgICAgICAgZmxhZ3MgfD0gcmVuZGVyaW5nLlNjZW5lRmxhZ3MuUFJPRklMRVI7XHJcbiAgICAgICAgICAgIHByZXZSZW5kZXJQYXNzLnNob3dTdGF0aXN0aWNzID0gdHJ1ZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgcHJldlJlbmRlclBhc3NcclxuICAgICAgICAgICAgLmFkZFF1ZXVlKHJlbmRlcmluZy5RdWV1ZUhpbnQuQkxFTkQsICdkZWZhdWx0JywgJ2RlZmF1bHQnKVxyXG4gICAgICAgICAgICAuYWRkU2NlbmUoY2FtZXJhLCBmbGFncyk7XHJcblxyXG4gICAgICAgIHJldHVybiBwcmV2UmVuZGVyUGFzcztcclxuICAgIH1cclxufVxyXG5cclxuaWYgKHJlbmRlcmluZykge1xyXG5cclxuICAgIGNvbnN0IHsgUXVldWVIaW50LCBTY2VuZUZsYWdzIH0gPSByZW5kZXJpbmc7XHJcblxyXG4gICAgY2xhc3MgQnVpbHRpblBpcGVsaW5lQnVpbGRlciBpbXBsZW1lbnRzIHJlbmRlcmluZy5QaXBlbGluZUJ1aWxkZXIge1xyXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgX3BpcGVsaW5lRXZlbnQ6IFBpcGVsaW5lRXZlbnRQcm9jZXNzb3IgPSBjY2xlZ2FjeS5kaXJlY3Rvci5yb290LnBpcGVsaW5lRXZlbnQgYXMgUGlwZWxpbmVFdmVudFByb2Nlc3NvcjtcclxuICAgICAgICBwcml2YXRlIHJlYWRvbmx5IF9mb3J3YXJkUGFzcyA9IG5ldyBCdWlsdGluRm9yd2FyZFBhc3NCdWlsZGVyKCk7XHJcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBfYmxvb21QYXNzID0gbmV3IEJ1aWx0aW5CbG9vbVBhc3NCdWlsZGVyKCk7XHJcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBfdG9uZU1hcHBpbmdQYXNzID0gbmV3IEJ1aWx0aW5Ub25lTWFwcGluZ1Bhc3NCdWlsZGVyKCk7XHJcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBfZnhhYVBhc3MgPSBuZXcgQnVpbHRpbkZYQUFQYXNzQnVpbGRlcigpO1xyXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgX2ZzclBhc3MgPSBuZXcgQnVpbHRpbkZzclBhc3NCdWlsZGVyKCk7XHJcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBfdWlQYXNzID0gbmV3IEJ1aWx0aW5VaVBhc3NCdWlsZGVyKCk7XHJcbiAgICAgICAgLy8gSW50ZXJuYWwgY2FjaGVkIHJlc291cmNlc1xyXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgX2NsZWFyQ29sb3IgPSBuZXcgQ29sb3IoMCwgMCwgMCwgMSk7XHJcbiAgICAgICAgcHJpdmF0ZSByZWFkb25seSBfdmlld3BvcnQgPSBuZXcgVmlld3BvcnQoKTtcclxuICAgICAgICBwcml2YXRlIHJlYWRvbmx5IF9jb25maWdzID0gbmV3IFBpcGVsaW5lQ29uZmlncygpO1xyXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgX2NhbWVyYUNvbmZpZ3MgPSBuZXcgQ2FtZXJhQ29uZmlncygpO1xyXG4gICAgICAgIC8vIE1hdGVyaWFsc1xyXG4gICAgICAgIHByaXZhdGUgcmVhZG9ubHkgX2NvcHlBbmRUb25lbWFwTWF0ZXJpYWwgPSBuZXcgTWF0ZXJpYWwoKTtcclxuXHJcbiAgICAgICAgLy8gSW50ZXJuYWwgU3RhdGVzXHJcbiAgICAgICAgcHJpdmF0ZSBfaW5pdGlhbGl6ZWQgPSBmYWxzZTsgLy8gVE9ETyh6aG91emhlbmdsb25nKTogTWFrZSBkZWZhdWx0IGVmZmVjdCBhc3NldCBsb2FkaW5nIGVhcmxpZXIgYW5kIHJlbW92ZSB0aGlzIGZsYWdcclxuICAgICAgICBwcml2YXRlIF9wYXNzQnVpbGRlcnM6IHJlbmRlcmluZy5QaXBlbGluZVBhc3NCdWlsZGVyW10gPSBbXTtcclxuXHJcbiAgICAgICAgcHJpdmF0ZSBfc2V0dXBQaXBlbGluZVByZXZpZXcoXHJcbiAgICAgICAgICAgIGNhbWVyYTogcmVuZGVyZXIuc2NlbmUuQ2FtZXJhLFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzOiBDYW1lcmFDb25maWdzKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGlzRWRpdG9yVmlldzogYm9vbGVhblxyXG4gICAgICAgICAgICAgICAgPSBjYW1lcmEuY2FtZXJhVXNhZ2UgPT09IENhbWVyYVVzYWdlLlNDRU5FX1ZJRVdcclxuICAgICAgICAgICAgICAgIHx8IGNhbWVyYS5jYW1lcmFVc2FnZSA9PT0gQ2FtZXJhVXNhZ2UuUFJFVklFVztcclxuXHJcbiAgICAgICAgICAgIGlmIChpc0VkaXRvclZpZXcpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGVkaXRvclNldHRpbmdzID0gcmVuZGVyaW5nLmdldEVkaXRvclBpcGVsaW5lU2V0dGluZ3MoKSBhcyBQaXBlbGluZVNldHRpbmdzIHwgbnVsbDtcclxuICAgICAgICAgICAgICAgIGlmIChlZGl0b3JTZXR0aW5ncykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MgPSBlZGl0b3JTZXR0aW5ncztcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5zZXR0aW5ncyA9IGRlZmF1bHRTZXR0aW5ncztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGlmIChjYW1lcmEucGlwZWxpbmVTZXR0aW5ncykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2V0dGluZ3MgPSBjYW1lcmEucGlwZWxpbmVTZXR0aW5ncyBhcyBQaXBlbGluZVNldHRpbmdzO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmFDb25maWdzLnNldHRpbmdzID0gZGVmYXVsdFNldHRpbmdzO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwcml2YXRlIF9wcmVwYXJlUGlwZWxpbmVQYXNzZXMoY2FtZXJhQ29uZmlnczogQ2FtZXJhQ29uZmlncyk6IHZvaWQge1xyXG4gICAgICAgICAgICBjb25zdCBwYXNzQnVpbGRlcnMgPSB0aGlzLl9wYXNzQnVpbGRlcnM7XHJcbiAgICAgICAgICAgIHBhc3NCdWlsZGVycy5sZW5ndGggPSAwO1xyXG5cclxuICAgICAgICAgICAgY29uc3Qgc2V0dGluZ3MgPSBjYW1lcmFDb25maWdzLnNldHRpbmdzIGFzIFBpcGVsaW5lU2V0dGluZ3MyO1xyXG4gICAgICAgICAgICBpZiAoc2V0dGluZ3MuX3Bhc3Nlcykge1xyXG4gICAgICAgICAgICAgICAgZm9yIChjb25zdCBwYXNzIG9mIHNldHRpbmdzLl9wYXNzZXMpIHtcclxuICAgICAgICAgICAgICAgICAgICBwYXNzQnVpbGRlcnMucHVzaChwYXNzKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGFzc2VydChwYXNzQnVpbGRlcnMubGVuZ3RoID09PSBzZXR0aW5ncy5fcGFzc2VzLmxlbmd0aCk7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHBhc3NCdWlsZGVycy5wdXNoKHRoaXMuX2ZvcndhcmRQYXNzKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChzZXR0aW5ncy5ibG9vbS5lbmFibGVkKSB7XHJcbiAgICAgICAgICAgICAgICBwYXNzQnVpbGRlcnMucHVzaCh0aGlzLl9ibG9vbVBhc3MpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBwYXNzQnVpbGRlcnMucHVzaCh0aGlzLl90b25lTWFwcGluZ1Bhc3MpO1xyXG5cclxuICAgICAgICAgICAgaWYgKHNldHRpbmdzLmZ4YWEuZW5hYmxlZCkge1xyXG4gICAgICAgICAgICAgICAgcGFzc0J1aWxkZXJzLnB1c2godGhpcy5fZnhhYVBhc3MpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAoc2V0dGluZ3MuZnNyLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgICAgIHBhc3NCdWlsZGVycy5wdXNoKHRoaXMuX2ZzclBhc3MpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHBhc3NCdWlsZGVycy5wdXNoKHRoaXMuX3VpUGFzcyk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwcml2YXRlIF9zZXR1cEJ1aWx0aW5DYW1lcmFDb25maWdzKFxyXG4gICAgICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICAgICAgcGlwZWxpbmVDb25maWdzOiBQaXBlbGluZUNvbmZpZ3MsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3NcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgY29uc3Qgd2luZG93ID0gY2FtZXJhLndpbmRvdztcclxuICAgICAgICAgICAgY29uc3QgaXNNYWluR2FtZVdpbmRvdzogYm9vbGVhbiA9IGNhbWVyYS5jYW1lcmFVc2FnZSA9PT0gQ2FtZXJhVXNhZ2UuR0FNRSAmJiAhIXdpbmRvdy5zd2FwY2hhaW47XHJcbiAgICAgICAgICAgIGNvbnN0IGlzR2FtZVZpZXcgPSBpc01haW5HYW1lV2luZG93IHx8IGNhbWVyYS5jYW1lcmFVc2FnZSA9PT0gQ2FtZXJhVXNhZ2UuR0FNRV9WSUVXO1xyXG5cclxuICAgICAgICAgICAgLy8gV2luZG93XHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuaXNNYWluR2FtZVdpbmRvdyA9IGlzTWFpbkdhbWVXaW5kb3c7XHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MucmVuZGVyV2luZG93SWQgPSB3aW5kb3cucmVuZGVyV2luZG93SWQ7XHJcblxyXG4gICAgICAgICAgICAvLyBDYW1lcmFcclxuICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5jb2xvck5hbWUgPSB3aW5kb3cuY29sb3JOYW1lO1xyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLmRlcHRoU3RlbmNpbE5hbWUgPSB3aW5kb3cuZGVwdGhTdGVuY2lsTmFtZTtcclxuXHJcbiAgICAgICAgICAgIC8vIFBpcGVsaW5lXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlRnVsbFBpcGVsaW5lID0gKGNhbWVyYS52aXNpYmlsaXR5ICYgKExheWVycy5FbnVtLkRFRkFVTFQpKSAhPT0gMDtcclxuICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5lbmFibGVQcm9maWxlciA9IHBwbC5wcm9maWxlciAmJiBpc0dhbWVWaWV3O1xyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLnJlbWFpbmluZ1Bhc3NlcyA9IDA7XHJcblxyXG4gICAgICAgICAgICAvLyBTaGFkaW5nIHNjYWxlXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Muc2hhZGluZ1NjYWxlID0gY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5zaGFkaW5nU2NhbGU7XHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlID0gY2FtZXJhQ29uZmlncy5zZXR0aW5ncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgICAgICYmIGNhbWVyYUNvbmZpZ3Muc2hhZGluZ1NjYWxlICE9PSAxLjA7XHJcblxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLm5hdGl2ZVdpZHRoID0gTWF0aC5tYXgoTWF0aC5mbG9vcih3aW5kb3cud2lkdGgpLCAxKTtcclxuICAgICAgICAgICAgY2FtZXJhQ29uZmlncy5uYXRpdmVIZWlnaHQgPSBNYXRoLm1heChNYXRoLmZsb29yKHdpbmRvdy5oZWlnaHQpLCAxKTtcclxuXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3Mud2lkdGggPSBjYW1lcmFDb25maWdzLmVuYWJsZVNoYWRpbmdTY2FsZVxyXG4gICAgICAgICAgICAgICAgPyBNYXRoLm1heChNYXRoLmZsb29yKGNhbWVyYUNvbmZpZ3MubmF0aXZlV2lkdGggKiBjYW1lcmFDb25maWdzLnNoYWRpbmdTY2FsZSksIDEpXHJcbiAgICAgICAgICAgICAgICA6IGNhbWVyYUNvbmZpZ3MubmF0aXZlV2lkdGg7XHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuaGVpZ2h0ID0gY2FtZXJhQ29uZmlncy5lbmFibGVTaGFkaW5nU2NhbGVcclxuICAgICAgICAgICAgICAgID8gTWF0aC5tYXgoTWF0aC5mbG9vcihjYW1lcmFDb25maWdzLm5hdGl2ZUhlaWdodCAqIGNhbWVyYUNvbmZpZ3Muc2hhZGluZ1NjYWxlKSwgMSlcclxuICAgICAgICAgICAgICAgIDogY2FtZXJhQ29uZmlncy5uYXRpdmVIZWlnaHQ7XHJcblxyXG4gICAgICAgICAgICAvLyBSYWRpYW5jZVxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLmVuYWJsZUhEUiA9IGNhbWVyYUNvbmZpZ3MuZW5hYmxlRnVsbFBpcGVsaW5lXHJcbiAgICAgICAgICAgICAgICAmJiBwaXBlbGluZUNvbmZpZ3MudXNlRmxvYXRPdXRwdXQ7XHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MucmFkaWFuY2VGb3JtYXQgPSBjYW1lcmFDb25maWdzLmVuYWJsZUhEUlxyXG4gICAgICAgICAgICAgICAgPyBnZnguRm9ybWF0LlJHQkExNkYgOiBnZnguRm9ybWF0LlJHQkE4O1xyXG5cclxuICAgICAgICAgICAgLy8gVG9uZSBNYXBwaW5nXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3MuY29weUFuZFRvbmVtYXBNYXRlcmlhbCA9IHRoaXMuX2NvcHlBbmRUb25lbWFwTWF0ZXJpYWw7XHJcblxyXG4gICAgICAgICAgICAvLyBEZXB0aFxyXG4gICAgICAgICAgICBjYW1lcmFDb25maWdzLmVuYWJsZVN0b3JlU2NlbmVEZXB0aCA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcHJpdmF0ZSBfc2V0dXBDYW1lcmFDb25maWdzKFxyXG4gICAgICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICAgICAgcGlwZWxpbmVDb25maWdzOiBQaXBlbGluZUNvbmZpZ3MsXHJcbiAgICAgICAgICAgIGNhbWVyYUNvbmZpZ3M6IENhbWVyYUNvbmZpZ3NcclxuICAgICAgICApOiB2b2lkIHtcclxuICAgICAgICAgICAgdGhpcy5fc2V0dXBQaXBlbGluZVByZXZpZXcoY2FtZXJhLCBjYW1lcmFDb25maWdzKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuX3ByZXBhcmVQaXBlbGluZVBhc3NlcyhjYW1lcmFDb25maWdzKTtcclxuXHJcbiAgICAgICAgICAgIHNvcnRQaXBlbGluZVBhc3NCdWlsZGVyc0J5Q29uZmlnT3JkZXIodGhpcy5fcGFzc0J1aWxkZXJzKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuX3NldHVwQnVpbHRpbkNhbWVyYUNvbmZpZ3MocHBsLCBjYW1lcmEsIHBpcGVsaW5lQ29uZmlncywgY2FtZXJhQ29uZmlncyk7XHJcblxyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IGJ1aWxkZXIgb2YgdGhpcy5fcGFzc0J1aWxkZXJzKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoYnVpbGRlci5jb25maWdDYW1lcmEpIHtcclxuICAgICAgICAgICAgICAgICAgICBidWlsZGVyLmNvbmZpZ0NhbWVyYShjYW1lcmEsIHBpcGVsaW5lQ29uZmlncywgY2FtZXJhQ29uZmlncyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyBJbnRlcmZhY2VcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgd2luZG93UmVzaXplKFxyXG4gICAgICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgICAgICB3aW5kb3c6IHJlbmRlcmVyLlJlbmRlcldpbmRvdyxcclxuICAgICAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgICAgIG5hdGl2ZVdpZHRoOiBudW1iZXIsXHJcbiAgICAgICAgICAgIG5hdGl2ZUhlaWdodDogbnVtYmVyLFxyXG4gICAgICAgICk6IHZvaWQge1xyXG4gICAgICAgICAgICBzZXR1cFBpcGVsaW5lQ29uZmlncyhwcGwsIHRoaXMuX2NvbmZpZ3MpO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5fc2V0dXBDYW1lcmFDb25maWdzKHBwbCwgY2FtZXJhLCB0aGlzLl9jb25maWdzLCB0aGlzLl9jYW1lcmFDb25maWdzKTtcclxuXHJcbiAgICAgICAgICAgIC8vIFJlbmRlciBXaW5kb3cgKFVJKVxyXG4gICAgICAgICAgICBjb25zdCBpZCA9IHdpbmRvdy5yZW5kZXJXaW5kb3dJZDtcclxuXHJcbiAgICAgICAgICAgIHBwbC5hZGRSZW5kZXJXaW5kb3codGhpcy5fY2FtZXJhQ29uZmlncy5jb2xvck5hbWUsXHJcbiAgICAgICAgICAgICAgICBGb3JtYXQuUkdCQTgsIG5hdGl2ZVdpZHRoLCBuYXRpdmVIZWlnaHQsIHdpbmRvdyxcclxuICAgICAgICAgICAgICAgIHRoaXMuX2NhbWVyYUNvbmZpZ3MuZGVwdGhTdGVuY2lsTmFtZSk7XHJcblxyXG4gICAgICAgICAgICBjb25zdCB3aWR0aCA9IHRoaXMuX2NhbWVyYUNvbmZpZ3Mud2lkdGg7XHJcbiAgICAgICAgICAgIGNvbnN0IGhlaWdodCA9IHRoaXMuX2NhbWVyYUNvbmZpZ3MuaGVpZ2h0O1xyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMuX2NhbWVyYUNvbmZpZ3MuZW5hYmxlU2hhZGluZ1NjYWxlKSB7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkRGVwdGhTdGVuY2lsKGBTY2FsZWRTY2VuZURlcHRoXyR7aWR9YCwgRm9ybWF0LkRFUFRIX1NURU5DSUwsIHdpZHRoLCBoZWlnaHQpO1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZFJlbmRlclRhcmdldChgU2NhbGVkUmFkaWFuY2UwXyR7aWR9YCwgdGhpcy5fY2FtZXJhQ29uZmlncy5yYWRpYW5jZUZvcm1hdCwgd2lkdGgsIGhlaWdodCk7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkUmVuZGVyVGFyZ2V0KGBTY2FsZWRSYWRpYW5jZTFfJHtpZH1gLCB0aGlzLl9jYW1lcmFDb25maWdzLnJhZGlhbmNlRm9ybWF0LCB3aWR0aCwgaGVpZ2h0KTtcclxuICAgICAgICAgICAgICAgIHBwbC5hZGRSZW5kZXJUYXJnZXQoYFNjYWxlZExkckNvbG9yMF8ke2lkfWAsIEZvcm1hdC5SR0JBOCwgd2lkdGgsIGhlaWdodCk7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkUmVuZGVyVGFyZ2V0KGBTY2FsZWRMZHJDb2xvcjFfJHtpZH1gLCBGb3JtYXQuUkdCQTgsIHdpZHRoLCBoZWlnaHQpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZERlcHRoU3RlbmNpbChgU2NlbmVEZXB0aF8ke2lkfWAsIEZvcm1hdC5ERVBUSF9TVEVOQ0lMLCB3aWR0aCwgaGVpZ2h0KTtcclxuICAgICAgICAgICAgICAgIHBwbC5hZGRSZW5kZXJUYXJnZXQoYFJhZGlhbmNlMF8ke2lkfWAsIHRoaXMuX2NhbWVyYUNvbmZpZ3MucmFkaWFuY2VGb3JtYXQsIHdpZHRoLCBoZWlnaHQpO1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZFJlbmRlclRhcmdldChgUmFkaWFuY2UxXyR7aWR9YCwgdGhpcy5fY2FtZXJhQ29uZmlncy5yYWRpYW5jZUZvcm1hdCwgd2lkdGgsIGhlaWdodCk7XHJcbiAgICAgICAgICAgICAgICBwcGwuYWRkUmVuZGVyVGFyZ2V0KGBMZHJDb2xvcjBfJHtpZH1gLCBGb3JtYXQuUkdCQTgsIHdpZHRoLCBoZWlnaHQpO1xyXG4gICAgICAgICAgICAgICAgcHBsLmFkZFJlbmRlclRhcmdldChgTGRyQ29sb3IxXyR7aWR9YCwgRm9ybWF0LlJHQkE4LCB3aWR0aCwgaGVpZ2h0KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBwcGwuYWRkUmVuZGVyVGFyZ2V0KGBVaUNvbG9yMF8ke2lkfWAsIEZvcm1hdC5SR0JBOCwgbmF0aXZlV2lkdGgsIG5hdGl2ZUhlaWdodCk7XHJcbiAgICAgICAgICAgIHBwbC5hZGRSZW5kZXJUYXJnZXQoYFVpQ29sb3IxXyR7aWR9YCwgRm9ybWF0LlJHQkE4LCBuYXRpdmVXaWR0aCwgbmF0aXZlSGVpZ2h0KTtcclxuXHJcbiAgICAgICAgICAgIGZvciAoY29uc3QgYnVpbGRlciBvZiB0aGlzLl9wYXNzQnVpbGRlcnMpIHtcclxuICAgICAgICAgICAgICAgIGlmIChidWlsZGVyLndpbmRvd1Jlc2l6ZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGJ1aWxkZXIud2luZG93UmVzaXplKHBwbCwgdGhpcy5fY29uZmlncywgdGhpcy5fY2FtZXJhQ29uZmlncywgd2luZG93LCBjYW1lcmEsIG5hdGl2ZVdpZHRoLCBuYXRpdmVIZWlnaHQpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHNldHVwKGNhbWVyYXM6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYVtdLCBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lKTogdm9pZCB7XHJcbiAgICAgICAgICAgIC8vIFRPRE8oemhvdXpoZW5nbG9uZyk6IE1ha2UgZGVmYXVsdCBlZmZlY3QgYXNzZXQgbG9hZGluZyBlYXJsaWVyIGFuZCByZW1vdmUgX2luaXRNYXRlcmlhbHNcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2luaXRNYXRlcmlhbHMocHBsKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyBSZW5kZXIgY2FtZXJhc1xyXG4gICAgICAgICAgICAvLyBsb2coYD09PT09PT09PT09PT09PT09PT09IE9uZSBGcmFtZSA9PT09PT09PT09PT09PT09PT09PWApO1xyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IGNhbWVyYSBvZiBjYW1lcmFzKSB7XHJcbiAgICAgICAgICAgICAgICAvLyBTa2lwIGludmFsaWQgY2FtZXJhXHJcbiAgICAgICAgICAgICAgICBpZiAoIWNhbWVyYS5zY2VuZSB8fCAhY2FtZXJhLndpbmRvdykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgLy8gU2V0dXAgY2FtZXJhIGNvbmZpZ3NcclxuICAgICAgICAgICAgICAgIHRoaXMuX3NldHVwQ2FtZXJhQ29uZmlncyhwcGwsIGNhbWVyYSwgdGhpcy5fY29uZmlncywgdGhpcy5fY2FtZXJhQ29uZmlncyk7XHJcbiAgICAgICAgICAgICAgICAvLyBsb2coYFNldHVwIGNhbWVyYTogJHtjYW1lcmEubm9kZSEubmFtZX0sIHdpbmRvdzogJHtjYW1lcmEud2luZG93LnJlbmRlcldpbmRvd0lkfSwgaXNGdWxsOiAke3RoaXMuX2NhbWVyYUNvbmZpZ3MuZW5hYmxlRnVsbFBpcGVsaW5lfSwgYFxyXG4gICAgICAgICAgICAgICAgLy8gICAgICsgYHNpemU6ICR7Y2FtZXJhLndpbmRvdy53aWR0aH14JHtjYW1lcmEud2luZG93LmhlaWdodH1gKTtcclxuXHJcbiAgICAgICAgICAgICAgICB0aGlzLl9waXBlbGluZUV2ZW50LmVtaXQoUGlwZWxpbmVFdmVudFR5cGUuUkVOREVSX0NBTUVSQV9CRUdJTiwgY2FtZXJhKTtcclxuXHJcbiAgICAgICAgICAgICAgICAvLyBCdWlsZCBwaXBlbGluZVxyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2NhbWVyYUNvbmZpZ3MuZW5hYmxlRnVsbFBpcGVsaW5lKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fYnVpbGRGb3J3YXJkUGlwZWxpbmUocHBsLCBjYW1lcmEsIGNhbWVyYS5zY2VuZSwgdGhpcy5fcGFzc0J1aWxkZXJzKTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fYnVpbGRTaW1wbGVQaXBlbGluZShwcGwsIGNhbWVyYSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgdGhpcy5fcGlwZWxpbmVFdmVudC5lbWl0KFBpcGVsaW5lRXZlbnRUeXBlLlJFTkRFUl9DQU1FUkFfRU5ELCBjYW1lcmEpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgICAgICAvLyBQaXBlbGluZXNcclxuICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAgICAgcHJpdmF0ZSBfYnVpbGRTaW1wbGVQaXBlbGluZShcclxuICAgICAgICAgICAgcHBsOiByZW5kZXJpbmcuQmFzaWNQaXBlbGluZSxcclxuICAgICAgICAgICAgY2FtZXJhOiByZW5kZXJlci5zY2VuZS5DYW1lcmEsXHJcbiAgICAgICAgKTogdm9pZCB7XHJcbiAgICAgICAgICAgIGNvbnN0IHdpZHRoID0gTWF0aC5tYXgoTWF0aC5mbG9vcihjYW1lcmEud2luZG93LndpZHRoKSwgMSk7XHJcbiAgICAgICAgICAgIGNvbnN0IGhlaWdodCA9IE1hdGgubWF4KE1hdGguZmxvb3IoY2FtZXJhLndpbmRvdy5oZWlnaHQpLCAxKTtcclxuICAgICAgICAgICAgY29uc3QgY29sb3JOYW1lID0gdGhpcy5fY2FtZXJhQ29uZmlncy5jb2xvck5hbWU7XHJcbiAgICAgICAgICAgIGNvbnN0IGRlcHRoU3RlbmNpbE5hbWUgPSB0aGlzLl9jYW1lcmFDb25maWdzLmRlcHRoU3RlbmNpbE5hbWU7XHJcblxyXG4gICAgICAgICAgICBjb25zdCB2aWV3cG9ydCA9IGNhbWVyYS52aWV3cG9ydDsgIC8vIFJlZHVjZSBDKysvVFMgaW50ZXJvcFxyXG4gICAgICAgICAgICB0aGlzLl92aWV3cG9ydC5sZWZ0ID0gTWF0aC5yb3VuZCh2aWV3cG9ydC54ICogd2lkdGgpO1xyXG4gICAgICAgICAgICB0aGlzLl92aWV3cG9ydC50b3AgPSBNYXRoLnJvdW5kKHZpZXdwb3J0LnkgKiBoZWlnaHQpO1xyXG4gICAgICAgICAgICAvLyBIZXJlIHdlIG11c3QgdXNlIGNhbWVyYS52aWV3cG9ydC53aWR0aCBpbnN0ZWFkIG9mIGNhbWVyYS52aWV3cG9ydC56LCB3aGljaFxyXG4gICAgICAgICAgICAvLyBpcyB1bmRlZmluZWQgb24gbmF0aXZlIHBsYXRmb3JtLiBUaGUgc2FtZSBhcyBjYW1lcmEudmlld3BvcnQuaGVpZ2h0LlxyXG4gICAgICAgICAgICB0aGlzLl92aWV3cG9ydC53aWR0aCA9IE1hdGgubWF4KE1hdGgucm91bmQodmlld3BvcnQud2lkdGggKiB3aWR0aCksIDEpO1xyXG4gICAgICAgICAgICB0aGlzLl92aWV3cG9ydC5oZWlnaHQgPSBNYXRoLm1heChNYXRoLnJvdW5kKHZpZXdwb3J0LmhlaWdodCAqIGhlaWdodCksIDEpO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgY2xlYXJDb2xvciA9IGNhbWVyYS5jbGVhckNvbG9yOyAgLy8gUmVkdWNlIEMrKy9UUyBpbnRlcm9wXHJcbiAgICAgICAgICAgIHRoaXMuX2NsZWFyQ29sb3IueCA9IGNsZWFyQ29sb3IueDtcclxuICAgICAgICAgICAgdGhpcy5fY2xlYXJDb2xvci55ID0gY2xlYXJDb2xvci55O1xyXG4gICAgICAgICAgICB0aGlzLl9jbGVhckNvbG9yLnogPSBjbGVhckNvbG9yLno7XHJcbiAgICAgICAgICAgIHRoaXMuX2NsZWFyQ29sb3IudyA9IGNsZWFyQ29sb3IudztcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHBhc3MgPSBwcGwuYWRkUmVuZGVyUGFzcyh3aWR0aCwgaGVpZ2h0LCAnZGVmYXVsdCcpO1xyXG5cclxuICAgICAgICAgICAgLy8gYmluZCBvdXRwdXQgcmVuZGVyIHRhcmdldFxyXG4gICAgICAgICAgICBpZiAoZm9yd2FyZE5lZWRDbGVhckNvbG9yKGNhbWVyYSkpIHtcclxuICAgICAgICAgICAgICAgIHBhc3MuYWRkUmVuZGVyVGFyZ2V0KGNvbG9yTmFtZSwgTG9hZE9wLkNMRUFSLCBTdG9yZU9wLlNUT1JFLCB0aGlzLl9jbGVhckNvbG9yKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHBhc3MuYWRkUmVuZGVyVGFyZ2V0KGNvbG9yTmFtZSwgTG9hZE9wLkxPQUQsIFN0b3JlT3AuU1RPUkUpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyBiaW5kIGRlcHRoIHN0ZW5jaWwgYnVmZmVyXHJcbiAgICAgICAgICAgIGlmIChjYW1lcmEuY2xlYXJGbGFnICYgQ2xlYXJGbGFnQml0LkRFUFRIX1NURU5DSUwpIHtcclxuICAgICAgICAgICAgICAgIHBhc3MuYWRkRGVwdGhTdGVuY2lsKFxyXG4gICAgICAgICAgICAgICAgICAgIGRlcHRoU3RlbmNpbE5hbWUsXHJcbiAgICAgICAgICAgICAgICAgICAgTG9hZE9wLkNMRUFSLFxyXG4gICAgICAgICAgICAgICAgICAgIFN0b3JlT3AuRElTQ0FSRCxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmEuY2xlYXJEZXB0aCxcclxuICAgICAgICAgICAgICAgICAgICBjYW1lcmEuY2xlYXJTdGVuY2lsLFxyXG4gICAgICAgICAgICAgICAgICAgIGNhbWVyYS5jbGVhckZsYWcgJiBDbGVhckZsYWdCaXQuREVQVEhfU1RFTkNJTCxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBwYXNzLmFkZERlcHRoU3RlbmNpbChkZXB0aFN0ZW5jaWxOYW1lLCBMb2FkT3AuTE9BRCwgU3RvcmVPcC5ESVNDQVJEKTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcGFzcy5zZXRWaWV3cG9ydCh0aGlzLl92aWV3cG9ydCk7XHJcblxyXG4gICAgICAgICAgICAvLyBUaGUgb3BhcXVlIHF1ZXVlIGlzIHVzZWQgZm9yIFJlZmxlY3Rpb24gcHJvYmUgcHJldmlld1xyXG4gICAgICAgICAgICBwYXNzLmFkZFF1ZXVlKFF1ZXVlSGludC5PUEFRVUUpXHJcbiAgICAgICAgICAgICAgICAuYWRkU2NlbmUoY2FtZXJhLCBTY2VuZUZsYWdzLk9QQVFVRSk7XHJcblxyXG4gICAgICAgICAgICAvLyBUaGUgYmxlbmQgcXVldWUgaXMgdXNlZCBmb3IgVUkgYW5kIEdpem1vc1xyXG4gICAgICAgICAgICBsZXQgZmxhZ3MgPSBTY2VuZUZsYWdzLkJMRU5EIHwgU2NlbmVGbGFncy5VSTtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2NhbWVyYUNvbmZpZ3MuZW5hYmxlUHJvZmlsZXIpIHtcclxuICAgICAgICAgICAgICAgIGZsYWdzIHw9IFNjZW5lRmxhZ3MuUFJPRklMRVI7XHJcbiAgICAgICAgICAgICAgICBwYXNzLnNob3dTdGF0aXN0aWNzID0gdHJ1ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBwYXNzLmFkZFF1ZXVlKFF1ZXVlSGludC5CTEVORClcclxuICAgICAgICAgICAgICAgIC5hZGRTY2VuZShjYW1lcmEsIGZsYWdzKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHByaXZhdGUgX2J1aWxkRm9yd2FyZFBpcGVsaW5lKFxyXG4gICAgICAgICAgICBwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lLFxyXG4gICAgICAgICAgICBjYW1lcmE6IHJlbmRlcmVyLnNjZW5lLkNhbWVyYSxcclxuICAgICAgICAgICAgc2NlbmU6IHJlbmRlcmVyLlJlbmRlclNjZW5lLFxyXG4gICAgICAgICAgICBwYXNzQnVpbGRlcnM6IHJlbmRlcmluZy5QaXBlbGluZVBhc3NCdWlsZGVyW10sXHJcbiAgICAgICAgKTogdm9pZCB7XHJcbiAgICAgICAgICAgIHNvcnRQaXBlbGluZVBhc3NCdWlsZGVyc0J5UmVuZGVyT3JkZXIocGFzc0J1aWxkZXJzKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGNvbnRleHQ6IFBpcGVsaW5lQ29udGV4dCA9IHtcclxuICAgICAgICAgICAgICAgIGNvbG9yTmFtZTogJycsXHJcbiAgICAgICAgICAgICAgICBkZXB0aFN0ZW5jaWxOYW1lOiAnJyxcclxuICAgICAgICAgICAgfTtcclxuXHJcbiAgICAgICAgICAgIGxldCBsYXN0UGFzczogcmVuZGVyaW5nLkJhc2ljUmVuZGVyUGFzc0J1aWxkZXIgfCB1bmRlZmluZWQgPSB1bmRlZmluZWQ7XHJcblxyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IGJ1aWxkZXIgb2YgcGFzc0J1aWxkZXJzKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoYnVpbGRlci5zZXR1cCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGxhc3RQYXNzID0gYnVpbGRlci5zZXR1cChwcGwsIHRoaXMuX2NvbmZpZ3MsIHRoaXMuX2NhbWVyYUNvbmZpZ3MsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbWVyYSwgY29udGV4dCwgbGFzdFBhc3MpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBhc3NlcnQodGhpcy5fY2FtZXJhQ29uZmlncy5yZW1haW5pbmdQYXNzZXMgPT09IDApO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcHJpdmF0ZSBfaW5pdE1hdGVyaWFscyhwcGw6IHJlbmRlcmluZy5CYXNpY1BpcGVsaW5lKTogbnVtYmVyIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2luaXRpYWxpemVkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gMDtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgc2V0dXBQaXBlbGluZUNvbmZpZ3MocHBsLCB0aGlzLl9jb25maWdzKTtcclxuXHJcbiAgICAgICAgICAgIC8vIFdoZW4gYWRkIG5ldyBlZmZlY3QgYXNzZXQsIHBsZWFzZSBhZGQgaXRzIHV1aWQgdG8gdGhlIGRlcGVuZGVudEFzc2V0cyBpbiBjYy5jb25maWcuanNvbi5cclxuICAgICAgICAgICAgdGhpcy5fY29weUFuZFRvbmVtYXBNYXRlcmlhbC5fdXVpZCA9IGBidWlsdGluLXBpcGVsaW5lLXRvbmUtbWFwcGluZy1tYXRlcmlhbGA7XHJcbiAgICAgICAgICAgIHRoaXMuX2NvcHlBbmRUb25lbWFwTWF0ZXJpYWwuaW5pdGlhbGl6ZSh7IGVmZmVjdE5hbWU6ICdwaXBlbGluZS9wb3N0LXByb2Nlc3MvdG9uZS1tYXBwaW5nJyB9KTtcclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9jb3B5QW5kVG9uZW1hcE1hdGVyaWFsLmVmZmVjdEFzc2V0KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9pbml0aWFsaXplZCA9IHRydWU7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHJldHVybiB0aGlzLl9pbml0aWFsaXplZCA/IDAgOiAxO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICByZW5kZXJpbmcuc2V0Q3VzdG9tUGlwZWxpbmUoJ0J1aWx0aW4nLCBuZXcgQnVpbHRpblBpcGVsaW5lQnVpbGRlcigpKTtcclxuXHJcbn0gLy8gaWYgKHJlbmRlcmluZylcclxuIl19