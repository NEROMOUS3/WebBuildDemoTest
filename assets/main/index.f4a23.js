System.register("chunks:///_virtual/BackpackComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BackpackStorageView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, EventTarget, Component, BackpackStorageView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EventTarget = module.EventTarget;
      Component = module.Component;
    }, function (module) {
      BackpackStorageView = module.BackpackStorageView;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _class3;
      cclegacy._RF.push({}, "0d96dLwLFZGuZ8gXkkm6Km0", "BackpackComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BackpackComponent = exports('BackpackComponent', (_dec = ccclass('BackpackComponent'), _dec2 = property({
        tooltip: 'Текущий баланс игрока',
        min: 0
      }), _dec3 = property({
        tooltip: 'Включить ограничение вместимости рюкзака'
      }), _dec4 = property({
        tooltip: 'Максимальное количество растений в рюкзаке',
        min: 1,
        visible: function visible() {
          return this.enable_max_capacity;
        }
      }), _dec5 = property({
        type: BackpackStorageView,
        tooltip: 'Визуализация содержимого рюкзака'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BackpackComponent, _Component);
        function BackpackComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "money", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "enable_max_capacity", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "max_capacity", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "storageView", _descriptor4, _assertThisInitialized(_this));
          _this.collectionPoint = null;
          _this.onMoneyChanged = null;
          _this.onPlantsChanged = null;
          _this.events = new EventTarget();
          _this.plants = new Map();
          _this.reservedCapacity = 0;
          return _this;
        }
        var _proto = BackpackComponent.prototype;
        _proto.start = function start() {
          if (!this.storageView) {
            console.error('[BackpackComponent] BackpackStorageView не назначен!');
            return;
          }
          this.collectionPoint = this.storageView.StorageTopPosition;
        }

        /**
         * Возвращает количество свободных мест с учётом резервов.
         */;
        _proto.getAvailableCapacity = function getAvailableCapacity() {
          if (!this.enable_max_capacity) {
            return Infinity;
          }
          return Math.max(0, this.max_capacity - this.getTotalCount() - this.reservedCapacity);
        }

        /**
         * Проверяет, можно ли принять указанное количество растений.
         */;
        _proto.canAcceptPlants = function canAcceptPlants(amount) {
          if (amount <= 0) {
            return false;
          }
          return this.getAvailableCapacity() >= amount;
        }

        /**
         * Резервирует места для растений, которые уже отправлены,
         * но ещё не поступили в рюкзак.
         *
         * Возвращает фактически зарезервированное количество.
         */;
        _proto.TryReserveCapacity = function TryReserveCapacity(amount) {
          var requestedAmount = Math.floor(amount);
          if (requestedAmount <= 0) {
            return 0;
          }
          var reservedAmount = Math.min(requestedAmount, this.getAvailableCapacity());
          this.reservedCapacity += reservedAmount;
          return reservedAmount;
        }

        /**
         * Освобождает ранее зарезервированные места.
         */;
        _proto.ReleaseReservedCapacity = function ReleaseReservedCapacity(amount) {
          if (amount <= 0) {
            return;
          }
          this.reservedCapacity = Math.max(0, this.reservedCapacity - Math.floor(amount));
        }

        /**
         * Принимает растения с использованием ранее зарезервированных мест.
         * Возвращает фактически добавленное количество.
         */;
        _proto.AddReservedPlant = function AddReservedPlant(plantType, amount) {
          var requestedAmount = Math.floor(amount);
          if (requestedAmount <= 0) {
            return 0;
          }
          var acceptedAmount = Math.min(requestedAmount, this.reservedCapacity);
          if (acceptedAmount <= 0) {
            return 0;
          }
          this.reservedCapacity -= acceptedAmount;
          return this.AddPlantInternal(plantType, acceptedAmount);
        }

        /**
         * Добавляет растения без предварительного резервирования.
         * Возвращает фактически добавленное количество.
         */;
        _proto.addPlant = function addPlant(plantType, amount) {
          if (amount === void 0) {
            amount = 1;
          }
          var requestedAmount = Math.floor(amount);
          if (requestedAmount <= 0) {
            return 0;
          }
          var acceptedAmount = Math.min(requestedAmount, this.getAvailableCapacity());
          if (acceptedAmount <= 0) {
            return 0;
          }
          return this.AddPlantInternal(plantType, acceptedAmount);
        };
        _proto.AddPlantInternal = function AddPlantInternal(plantType, amount) {
          var _this$plants$get, _this$onPlantsChanged;
          var currentAmount = (_this$plants$get = this.plants.get(plantType)) != null ? _this$plants$get : 0;
          var newAmount = currentAmount + amount;
          this.plants.set(plantType, newAmount);
          if (this.storageView) {
            for (var i = 0; i < amount; i++) {
              this.storageView.Add(plantType);
            }
          }
          this.events.emit(BackpackComponent.EVENT_PLANTS_CHANGED, plantType, newAmount);
          (_this$onPlantsChanged = this.onPlantsChanged) == null || _this$onPlantsChanged.call(this);
          return amount;
        };
        _proto.getPlantCount = function getPlantCount(plantType) {
          var _this$plants$get2;
          return (_this$plants$get2 = this.plants.get(plantType)) != null ? _this$plants$get2 : 0;
        }

        /**
         * Забирает не более указанного количества растений.
         * Возвращает фактически забранное количество.
         */;
        _proto.removePlant = function removePlant(plantType, amount) {
          var _this$onPlantsChanged2;
          if (amount <= 0) {
            return 0;
          }
          var currentAmount = this.getPlantCount(plantType);
          var removedAmount = Math.min(currentAmount, amount);
          if (removedAmount <= 0) {
            return 0;
          }
          var remainingAmount = currentAmount - removedAmount;
          if (remainingAmount === 0) {
            this.plants["delete"](plantType);
          } else {
            this.plants.set(plantType, remainingAmount);
          }
          if (this.storageView) {
            for (var i = 0; i < removedAmount; i++) {
              this.storageView.Remove(plantType);
            }
          }
          this.events.emit(BackpackComponent.EVENT_PLANTS_CHANGED, plantType, remainingAmount);
          (_this$onPlantsChanged2 = this.onPlantsChanged) == null || _this$onPlantsChanged2.call(this);
          return removedAmount;
        }

        /**
         * Забирает все растения указанного типа.
         * Возвращает их количество до изъятия.
         */;
        _proto.takeAllPlants = function takeAllPlants(plantType) {
          return this.removePlant(plantType, this.getPlantCount(plantType));
        };
        _proto.getTotalCount = function getTotalCount() {
          var total = 0;
          for (var _iterator = _createForOfIteratorHelperLoose(this.plants.values()), _step; !(_step = _iterator()).done;) {
            var amount = _step.value;
            total += amount;
          }
          return total;
        };
        _proto.addMoney = function addMoney(amount) {
          var _this$onMoneyChanged;
          if (amount <= 0) {
            return;
          }
          this.money += amount;
          this.events.emit(BackpackComponent.EVENT_MONEY_CHANGED, this.money);
          (_this$onMoneyChanged = this.onMoneyChanged) == null || _this$onMoneyChanged.call(this);
        }

        /**
         * Списывает деньги, только если их достаточно.
         * Возвращает true, если списание выполнено.
         */;
        _proto.spendMoney = function spendMoney(amount) {
          var _this$onMoneyChanged2;
          if (amount <= 0 || this.money < amount) {
            return false;
          }
          this.money -= amount;
          this.events.emit(BackpackComponent.EVENT_MONEY_CHANGED, this.money);
          (_this$onMoneyChanged2 = this.onMoneyChanged) == null || _this$onMoneyChanged2.call(this);
          return true;
        };
        return BackpackComponent;
      }(Component), _class3.EVENT_PLANTS_CHANGED = 'plants-changed', _class3.EVENT_MONEY_CHANGED = 'money-changed', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "money", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "enable_max_capacity", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "max_capacity", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 30;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "storageView", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BackpackStorageView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlantType.ts', './Collector.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Prefab, Node, instantiate, Component, PlantType, Collector;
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
      Prefab = module.Prefab;
      Node = module.Node;
      instantiate = module.instantiate;
      Component = module.Component;
    }, function (module) {
      PlantType = module.PlantType;
    }, function (module) {
      Collector = module.Collector;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "5472bkHulNMtpK6HtiTCFPT", "BackpackStorageView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BackpackStorageView = exports('BackpackStorageView', (_dec = ccclass('BackpackStorageView'), _dec2 = property({
        type: Prefab,
        tooltip: 'Префаб модели цветов'
      }), _dec3 = property({
        type: Prefab,
        tooltip: 'Префаб модели грибов'
      }), _dec4 = property({
        type: Prefab,
        tooltip: 'Префаб модели ягод'
      }), _dec5 = property({
        tooltip: 'Максимальное количество визуальных объектов в стопке',
        min: 0
      }), _dec6 = property({
        tooltip: 'Вертикальное расстояние между объектами стопки',
        min: 0
      }), _dec7 = property({
        type: Collector,
        tooltip: 'Коллектор, которому передаётся актуальная точка сбора'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BackpackStorageView, _Component);
        function BackpackStorageView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "flowersPrefab", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mushroomsPrefab", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "berriesPrefab", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxCapacity", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "viewOffset", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collector", _descriptor6, _assertThisInitialized(_this));
          // Все ресурсы, включая невидимые.
          _this.allPlantTypes = [];
          // Только созданные визуальные модели.
          _this.visibleItems = [];
          _this.storageTopNode = null;
          return _this;
        }
        var _proto = BackpackStorageView.prototype;
        _proto.onLoad = function onLoad() {
          this.storageTopNode = new Node('StorageTopPosition');
          this.storageTopNode.setParent(this.node);
          this.UpdateStorageTopPosition();
          if (this.collector) {
            this.collector.ChangeCollectPoint(this.storageTopNode);
          }
        };
        _proto.Add = function Add(plantType) {
          this.allPlantTypes.push(plantType);

          // Если визуальная вместимость ещё не заполнена,
          // создаём модель нового объекта.
          if (this.visibleItems.length < this.maxCapacity) {
            this.CreateVisualItem(plantType);
          }
          this.UpdateStorageTopPosition();
        };
        _proto.Remove = function Remove(plantType) {
          // Ищем последний добавленный ресурс нужного типа.
          var itemIndex = -1;
          for (var i = this.allPlantTypes.length - 1; i >= 0; i--) {
            if (this.allPlantTypes[i] === plantType) {
              itemIndex = i;
              break;
            }
          }
          if (itemIndex === -1) {
            console.warn("[BackpackStorageView] \u0420\u0435\u0441\u0443\u0440\u0441 \u0442\u0438\u043F\u0430 " + plantType + " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D!");
            return;
          }

          // Удаляем ресурс из полного списка.
          this.allPlantTypes.splice(itemIndex, 1);

          // Если ресурс находился за пределами видимой части,
          // визуализацию менять не нужно.
          if (itemIndex >= this.maxCapacity) {
            this.UpdateStorageTopPosition();
            return;
          }

          // Удаляем соответствующую визуальную модель.
          var visualItem = this.visibleItems[itemIndex];
          if (visualItem) {
            visualItem.node.destroy();
            this.visibleItems.splice(itemIndex, 1);
          }

          // Пересоздаём недостающий видимый объект,
          // если после удаления есть скрытые ресурсы.
          if (this.visibleItems.length < this.maxCapacity && this.visibleItems.length < this.allPlantTypes.length) {
            var nextPlantType = this.allPlantTypes[this.visibleItems.length];
            this.CreateVisualItem(nextPlantType);
          }

          // Обновляем позиции всех визуальных объектов.
          this.UpdateVisualPositions();
          this.UpdateStorageTopPosition();
        };
        _proto.CreateVisualItem = function CreateVisualItem(plantType) {
          var prefab = this.GetPrefab(plantType);
          if (!prefab) {
            console.error("[BackpackStorageView] \u041D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D \u043F\u0440\u0435\u0444\u0430\u0431 \u0434\u043B\u044F \u0442\u0438\u043F\u0430 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u044F: " + plantType);
            return;
          }
          var itemNode = instantiate(prefab);
          itemNode.setParent(this.node);
          this.visibleItems.push({
            node: itemNode,
            plantType: plantType
          });
          this.UpdateVisualPositions();
        };
        _proto.UpdateVisualPositions = function UpdateVisualPositions() {
          for (var i = 0; i < this.visibleItems.length; i++) {
            this.visibleItems[i].node.setPosition(0, this.viewOffset * i, 0);
          }
        };
        _proto.GetPrefab = function GetPrefab(plantType) {
          switch (plantType) {
            case PlantType.Flowers:
              return this.flowersPrefab;
            case PlantType.Mushrooms:
              return this.mushroomsPrefab;
            case PlantType.Berries:
              return this.berriesPrefab;
            default:
              return null;
          }
        };
        _proto.UpdateStorageTopPosition = function UpdateStorageTopPosition() {
          if (!this.storageTopNode) return;
          this.storageTopNode.setPosition(0, this.viewOffset * this.allPlantTypes.length, 0);
        };
        _createClass(BackpackStorageView, [{
          key: "StorageTopPosition",
          get: function get() {
            return this.storageTopNode;
          }
        }]);
        return BackpackStorageView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "flowersPrefab", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "mushroomsPrefab", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "berriesPrefab", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "maxCapacity", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "viewOffset", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.25;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "collector", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BackpackUI.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './PlantType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Component, Player, PlantType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      PlantType = module.PlantType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "d6024XT8chIz7pt3gZ0WQlG", "BackpackUI", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BackpackUI = exports('BackpackUI', (_dec = ccclass('BackpackUI'), _dec2 = property({
        type: Player
      }), _dec3 = property({
        type: Label
      }), _dec4 = property({
        type: Label
      }), _dec5 = property({
        type: Label
      }), _dec6 = property({
        type: Label
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BackpackUI, _Component);
        function BackpackUI() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flowersLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mushroomsLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "berriesLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moneyLabel", _descriptor5, _assertThisInitialized(_this));
          _this.refreshUI = function () {
            var _this$player;
            var backpack = (_this$player = _this.player) == null ? void 0 : _this$player.backpack;
            if (!backpack) {
              return;
            }
            _this.updatePlantLabel(_this.flowersLabel, 'Цветы', backpack.getPlantCount(PlantType.Flowers));
            _this.updatePlantLabel(_this.mushroomsLabel, 'Грибы', backpack.getPlantCount(PlantType.Mushrooms));
            _this.updatePlantLabel(_this.berriesLabel, 'Ягоды', backpack.getPlantCount(PlantType.Berries));
          };
          _this.refreshMoneyUI = function () {
            var _this$player2;
            var backpack = (_this$player2 = _this.player) == null ? void 0 : _this$player2.backpack;
            if (!backpack || !_this.moneyLabel) {
              return;
            }
            _this.moneyLabel.string = "x" + backpack.money;
            _this.moneyLabel.node.active = true;
          };
          return _this;
        }
        var _proto = BackpackUI.prototype;
        _proto.onLoad = function onLoad() {
          this.bindBackpack();
        };
        _proto.onDestroy = function onDestroy() {
          var _this$player3;
          var backpack = (_this$player3 = this.player) == null ? void 0 : _this$player3.backpack;
          if (backpack != null && backpack.onPlantsChanged) {
            backpack.onPlantsChanged = null;
          }
          if (backpack != null && backpack.onMoneyChanged) {
            backpack.onMoneyChanged = null;
          }
        };
        _proto.bindBackpack = function bindBackpack() {
          var _this$player4,
            _this2 = this;
          var backpack = (_this$player4 = this.player) == null ? void 0 : _this$player4.backpack;
          if (!backpack) {
            console.error('[BackpackUI] Не удалось получить рюкзак игрока!');
            return;
          }
          backpack.onPlantsChanged = function () {
            return _this2.refreshUI();
          };
          backpack.onMoneyChanged = function () {
            return _this2.refreshMoneyUI();
          };
          this.refreshUI();
          this.refreshMoneyUI();
        };
        _proto.updatePlantLabel = function updatePlantLabel(label, plantName, amount) {
          if (!label) {
            return;
          }
          var hasPlants = amount > 0;

          // Показываем Label только при наличии растений.
          label.node.parent.active = hasPlants;
          if (hasPlants) {
            label.string = "" + amount;
          }
        };
        return BackpackUI;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "flowersLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "mushroomsLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "berriesLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "moneyLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ButtonQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, Component, Node, Quest;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      Component = module.Component;
      Node = module.Node;
    }, function (module) {
      Quest = module.Quest;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "17dc2qBDJxPB4ha6erRmkAF", "ButtonQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ButtonQuest = exports('ButtonQuest', (_dec = ccclass('ButtonQuest'), _dec2 = property({
        type: Button,
        tooltip: 'Кнопка, на которую необходимо нажать'
      }), _dec3 = property({
        type: Component,
        tooltip: 'Дополнительное условие выполнения задания'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(ButtonQuest, _Quest);
        function ButtonQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "targetButton", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "additionalCondition", _descriptor2, _assertThisInitialized(_this));
          _this.isSubscribed = false;
          _this.isInitialized = false;
          return _this;
        }
        var _proto = ButtonQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          this.isInitialized = true;
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }

          // Проверяем дополнительное условие, если оно назначено.
          if (this.additionalCondition) {
            var condition = this.additionalCondition;
            if (typeof condition.Init !== 'function' || typeof condition.CheckCondition !== 'function') {
              console.error('[ButtonQuest] Additional condition does not implement IAdditionalQuestCondition!');
            } else {
              condition.Init(player);
              if (condition.CheckCondition()) {
                this.SetComplete();
                return;
              }
            }
          }
          if (!this.targetButton) {
            console.error('[ButtonQuest] Button is not assigned!');
            return;
          }
          this.SubscribeToButton();
        };
        _proto.SubscribeToButton = function SubscribeToButton() {
          if (!this.targetButton || this.isSubscribed || this.GetResult()) {
            return;
          }
          this.targetButton.node.on(Node.EventType.TOUCH_END, this.OnButtonClicked, this);
          this.isSubscribed = true;
        };
        _proto.UnsubscribeFromButton = function UnsubscribeFromButton() {
          if (!this.targetButton || !this.isSubscribed) {
            return;
          }
          this.targetButton.node.off(Node.EventType.TOUCH_END, this.OnButtonClicked, this);
          this.isSubscribed = false;
        };
        _proto.OnButtonClicked = function OnButtonClicked() {
          if (!this.targetButton || !this.targetButton.interactable) {
            return;
          }
          this.UnsubscribeFromButton();
          this.SetComplete();
          console.log('[ButtonQuest] Quest completed!');
        };
        _proto.onEnable = function onEnable() {
          if (this.isInitialized) {
            this.SubscribeToButton();
          }
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromButton();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromButton();
        };
        return ButtonQuest;
      }(Quest), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "targetButton", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "additionalCondition", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BuyerComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlantShopComponent.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Enum, Vec3, Component, PlantShopComponent, ObjectPool, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Enum = module.Enum;
      Vec3 = module.Vec3;
      Component = module.Component;
    }, function (module) {
      PlantShopComponent = module.PlantShopComponent;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _class3;
      cclegacy._RF.push({}, "ba618dnLChLf4lmO2raaW2r", "BuyerComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BuyerComponent = exports('BuyerComponent', (_dec = ccclass('BuyerComponent'), _dec2 = property({
        type: Label,
        tooltip: 'Отображение оставшегося количества товара'
      }), _dec3 = property({
        type: Node
      }), _dec4 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта для оплаты'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BuyerComponent, _Component);
        function BuyerComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "remainingGoodsLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moveSpeed", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goodsToBuy", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "purchasesPerSecond", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paymentStartPoint", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingCurrencyType", _descriptor7, _assertThisInitialized(_this));
          // Состояние перемещения.
          _this.isMoving = false;
          _this.targetPosition = new Vec3();
          _this.plantShop = null;
          _this.moveCompleteCallback = null;
          // Состояние покупок.
          _this.readyToBuy = false;
          _this.purchasedGoods = 0;
          _this.pendingPayments = 0;
          _this.purchaseAccumulator = 0;
          return _this;
        }
        var _proto = BuyerComponent.prototype;
        _proto.start = function start() {
          if (this.remainingGoodsLabel) {
            this.remainingGoodsLabel.node.active = false;
          }
        }

        // --------------------------------------------------
        // MOVEMENT
        // --------------------------------------------------

        /**
         * Перемещает покупателя в указанную позицию.
         * targetPosition задаётся в локальных координатах родителя.
         */;
        _proto.MoveTo = function MoveTo(targetPosition, onComplete) {
          if (onComplete === void 0) {
            onComplete = null;
          }
          this.targetPosition.set(targetPosition.x, targetPosition.y, targetPosition.z);
          this.moveCompleteCallback = onComplete;
          this.isMoving = true;
          var dx = this.targetPosition.x - this.node.position.x;
          var dz = this.targetPosition.z - this.node.position.z;
          if (dx * dx + dz * dz < 0.0001) {
            this.finishMovement();
          }
        };
        _proto.updateMovement = function updateMovement(deltaTime) {
          if (!this.isMoving) {
            return;
          }
          var currentPosition = this.node.position;
          var dx = this.targetPosition.x - currentPosition.x;
          var dz = this.targetPosition.z - currentPosition.z;
          var distance = Math.sqrt(dx * dx + dz * dz);
          if (distance < 0.0001) {
            this.finishMovement();
            return;
          }

          // Направление движения.
          var directionX = dx / distance;
          var directionZ = dz / distance;

          // Поворот модели в сторону движения.
          var targetAngle = Math.atan2(directionX, directionZ) * 180 / Math.PI;
          var currentAngle = this.node.eulerAngles.y;
          var difference = (targetAngle - currentAngle + 540) % 360 - 180;
          var maxRotationStep = this.rotationSpeed * deltaTime;
          var rotationStep = Math.max(-maxRotationStep, Math.min(maxRotationStep, difference));
          this.node.setRotationFromEuler(0, currentAngle + rotationStep, 0);

          // Перемещение.
          var moveDistance = this.moveSpeed * deltaTime;
          if (moveDistance >= distance) {
            this.node.setPosition(this.targetPosition);
            this.finishMovement();
            return;
          }
          this.node.setPosition(currentPosition.x + directionX * moveDistance, currentPosition.y, currentPosition.z + directionZ * moveDistance);
        };
        _proto.finishMovement = function finishMovement() {
          this.isMoving = false;
          var callback = this.moveCompleteCallback;
          this.moveCompleteCallback = null;
          if (callback) {
            callback();
          }
        }

        // --------------------------------------------------
        // BUYING
        // --------------------------------------------------

        /**
         * Запускает режим покупателя.
         */;
        _proto.StartBuying = function StartBuying(plantShop) {
          if (this.readyToBuy) {
            return;
          }
          this.plantShop = plantShop;
          this.readyToBuy = true;
          this.purchasedGoods = 0;
          this.pendingPayments = 0;
          this.purchaseAccumulator = 0;
          if (this.goodsToBuy <= 0) {
            this.checkPurchaseCompletion();
          }
          if (this.remainingGoodsLabel) {
            this.remainingGoodsLabel.node.active = true;
          }
          this.UpdateRemainingGoodsLabel();
        };
        _proto.updateBuying = function updateBuying(deltaTime) {
          if (!this.readyToBuy) {
            return;
          }
          if (this.purchasedGoods >= this.goodsToBuy) {
            return;
          }
          if (this.purchasesPerSecond <= 0) {
            return;
          }
          this.purchaseAccumulator += deltaTime;
          var interval = 1 / this.purchasesPerSecond;
          while (this.purchaseAccumulator >= interval) {
            this.purchaseAccumulator -= interval;

            // Если товара пока нет, покупатель ждёт.
            if (!this.tryBuyOne()) {
              this.purchaseAccumulator = 0;
              break;
            }
            if (this.purchasedGoods >= this.goodsToBuy) {
              this.purchaseAccumulator = 0;
              break;
            }
          }
        }

        /**
         * Покупает одну единицу товара.
         */;
        _proto.tryBuyOne = function tryBuyOne() {
          var _this2 = this;
          if (!this.plantShop) {
            return false;
          }
          var cashRegister = this.plantShop.cashRegister;
          if (!cashRegister || !cashRegister.flightStartPoint) {
            return false;
          }
          if (!this.paymentStartPoint || !this.paymentStartPoint.isValid) {
            return false;
          }
          var scene = this.node.scene;
          if (!scene) {
            return false;
          }
          var objectPool = ObjectPool.Instance;
          if (!objectPool) {
            return false;
          }

          // Получаем объект оплаты из пула.
          var flyingObject = objectPool.Dequeue(this.flyingCurrencyType);
          if (!flyingObject) {
            return false;
          }

          // Пытаемся забрать одну единицу товара.
          if (!this.plantShop.TryTakeOneForBuyer()) {
            objectPool.Enqueue(this.flyingCurrencyType, flyingObject);
            return false;
          }
          this.plantShop.node.emit(PlantShopComponent.EVENT_ITEM_SOLD);
          var flyingNode = flyingObject.node;
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(this.paymentStartPoint.worldPosition);
          flyingNode.active = true;
          this.purchasedGoods++;
          this.pendingPayments++;
          this.UpdateRemainingGoodsLabel();

          // Отправляем оплату в кассу.
          flyingObject.startFlight(this.paymentStartPoint, cashRegister.flightStartPoint, function () {
            // Начисляем кассе одну единицу валюты.
            cashRegister.addMoney(1);
            _this2.pendingPayments--;
            _this2.checkPurchaseCompletion();
          });
          return true;
        }

        /**
         * Проверяет, закончил ли покупатель покупки
         * и завершились ли все полёты оплаты.
         */;
        _proto.checkPurchaseCompletion = function checkPurchaseCompletion() {
          if (!this.readyToBuy) {
            return;
          }
          if (this.purchasedGoods < this.goodsToBuy) {
            return;
          }
          if (this.pendingPayments > 0) {
            return;
          }
          this.readyToBuy = false;
          if (this.remainingGoodsLabel) {
            this.remainingGoodsLabel.node.active = false;
          }
          this.node.emit(BuyerComponent.EVENT_PURCHASE_COMPLETED, this);
        };
        _proto.UpdateRemainingGoodsLabel = function UpdateRemainingGoodsLabel() {
          if (!this.remainingGoodsLabel) {
            return;
          }
          var remainingGoods = Math.max(0, this.goodsToBuy - this.purchasedGoods);
          this.remainingGoodsLabel.string = "" + remainingGoods;
        }

        // --------------------------------------------------
        // UPDATE
        // --------------------------------------------------
        ;

        _proto.update = function update(deltaTime) {
          this.updateMovement(deltaTime);
          this.updateBuying(deltaTime);
        };
        return BuyerComponent;
      }(Component), _class3.EVENT_PURCHASE_COMPLETED = 'purchase-completed', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "remainingGoodsLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "moveSpeed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 360;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "goodsToBuy", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "purchasesPerSecond", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "paymentStartPoint", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "flyingCurrencyType", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Money;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BuyerQueueComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BuyerComponent.ts', './PlantShopComponent.ts', './BuyZone.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Prefab, Node, instantiate, Vec3, Component, BuyerComponent, PlantShopComponent, BuyZone;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Prefab = module.Prefab;
      Node = module.Node;
      instantiate = module.instantiate;
      Vec3 = module.Vec3;
      Component = module.Component;
    }, function (module) {
      BuyerComponent = module.BuyerComponent;
    }, function (module) {
      PlantShopComponent = module.PlantShopComponent;
    }, function (module) {
      BuyZone = module.BuyZone;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "ee9d4LlizlIYKzKc3oqj+Ur", "BuyerQueueComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BuyerQueueComponent = exports('BuyerQueueComponent', (_dec = ccclass('BuyerQueueComponent'), _dec2 = property({
        type: Prefab
      }), _dec3 = property({
        type: Node
      }), _dec4 = property({
        type: [Node]
      }), _dec5 = property({
        type: Node
      }), _dec6 = property({
        type: PlantShopComponent
      }), _dec7 = property({
        tooltip: 'Ожидать открытия поля перед запуском очереди'
      }), _dec8 = property({
        type: BuyZone,
        tooltip: 'Зона покупки поля, открытия которого нужно дождаться'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BuyerQueueComponent, _Component);
        function BuyerQueueComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "buyerPrefab", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spawnPoint", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "queuePoints", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "exitPoint", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantShop", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "waitFieldUnlock", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldBuyZone", _descriptor7, _assertThisInitialized(_this));
          _this.isQueueStarted = false;
          _this.isWaitingForFieldUnlock = false;
          _this.buyers = [];
          return _this;
        }
        var _proto = BuyerQueueComponent.prototype;
        _proto.start = function start() {
          this.TryStartQueue();
        };
        _proto.TryStartQueue = function TryStartQueue() {
          if (this.isQueueStarted) {
            return;
          }

          // Обычный запуск без ожидания покупки поля.
          if (!this.waitFieldUnlock) {
            this.InitializeQueue();
            return;
          }
          if (!this.fieldBuyZone || !this.fieldBuyZone.isValid) {
            console.error('[BuyerQueue] BuyZone is not assigned!');
            return;
          }

          // Если поле уже открыто, запускаем очередь сразу.
          if (this.fieldBuyZone.IsPurchased) {
            this.InitializeQueue();
            return;
          }

          // Поле ещё не куплено — ожидаем событие.
          if (this.isWaitingForFieldUnlock) {
            return;
          }
          this.fieldBuyZone.events.on(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnFieldUnlocked, this);
          this.isWaitingForFieldUnlock = true;
          console.log('[BuyerQueue] Waiting for field unlock...');
        }

        // Первоначальное создание первого покупателя.
        ;

        _proto.InitializeQueue = function InitializeQueue() {
          if (this.isQueueStarted) {
            return;
          }
          if (!this.validateReferences()) {
            return;
          }
          if (this.buyers.length > 0) {
            return;
          }
          this.isQueueStarted = true;
          this.spawnBuyerAtQueueIndex(0);
        }

        // Создаёт следующего покупателя, если есть свободная точка.
        ;

        _proto.SpawnNextBuyer = function SpawnNextBuyer() {
          var nextIndex = this.buyers.length;
          if (nextIndex >= this.queuePoints.length) {
            return;
          }
          this.spawnBuyerAtQueueIndex(nextIndex);
        }

        // Создание покупателя и отправка на указанную точку.
        ;

        _proto.spawnBuyerAtQueueIndex = function spawnBuyerAtQueueIndex(index) {
          var _this$node$parent,
            _this2 = this;
          if (!this.buyerPrefab || !this.spawnPoint) {
            return;
          }
          var targetPoint = this.queuePoints[index];
          if (!targetPoint) {
            console.warn("BuyerQueue: Queue point " + index + " is not assigned.");
            return;
          }
          var buyerNode = instantiate(this.buyerPrefab);
          var parent = (_this$node$parent = this.node.parent) != null ? _this$node$parent : this.node.scene;
          if (!parent) {
            buyerNode.destroy();
            return;
          }
          buyerNode.setParent(parent);
          buyerNode.setWorldPosition(this.spawnPoint.worldPosition);
          var buyer = buyerNode.getComponent(BuyerComponent);
          if (!buyer) {
            console.warn('BuyerQueue: Buyer prefab has no BuyerComponent.');
            buyerNode.destroy();
            return;
          }

          // Добавляем покупателя в список до начала перемещения.
          this.buyers.push(buyer);

          // Подписываемся на завершение покупки.
          buyer.node.once(BuyerComponent.EVENT_PURCHASE_COMPLETED, function () {
            return _this2.onBuyerPurchaseCompleted(buyer);
          });
          this.moveBuyerToQueuePoint(buyer, index);
        }

        // Отправляет покупателя на указанную точку очереди.
        ;

        _proto.moveBuyerToQueuePoint = function moveBuyerToQueuePoint(buyer, index) {
          var _this3 = this;
          var targetPoint = this.queuePoints[index];
          if (!targetPoint) {
            return;
          }
          var targetPosition = this.getLocalPosition(buyer, targetPoint);
          buyer.MoveTo(targetPosition, function () {
            _this3.onBuyerReachedQueuePoint(buyer);
          });
        }

        // Вызывается, когда покупатель дошёл до своей точки.
        ;

        _proto.onBuyerReachedQueuePoint = function onBuyerReachedQueuePoint(buyer) {
          var index = this.buyers.indexOf(buyer);

          // Покупатель уже удалён из очереди.
          if (index === -1) {
            return;
          }

          // Последний покупатель пытается заполнить свободную точку.
          if (index === this.buyers.length - 1) {
            this.SpawnNextBuyer();
          }

          // Первый покупатель начинает покупать.
          if (index === 0 && this.plantShop) {
            buyer.StartBuying(this.plantShop);
          }
        }

        // Вызывается после завершения покупок.
        ;

        _proto.onBuyerPurchaseCompleted = function onBuyerPurchaseCompleted(buyer) {
          var index = this.buyers.indexOf(buyer);
          if (index === -1) {
            return;
          }

          // Удаляем покупателя из списка.
          this.buyers.splice(index, 1);

          // Отправляем его к точке ухода.
          if (this.exitPoint) {
            var exitPosition = this.getLocalPosition(buyer, this.exitPoint);
            buyer.MoveTo(exitPosition, function () {
              buyer.node.destroy();
            });
          } else {
            buyer.node.destroy();
          }

          // Если очередь опустела, создаём нового покупателя.
          if (this.buyers.length === 0) {
            this.SpawnNextBuyer();
            return;
          }

          // Сдвигаем всех оставшихся покупателей на одну точку вперёд.
          for (var i = 0; i < this.buyers.length; i++) {
            this.moveBuyerToQueuePoint(this.buyers[i], i);
          }
        }

        // Перевод мировой позиции точки в локальные координаты покупателя.
        ;

        _proto.getLocalPosition = function getLocalPosition(buyer, point) {
          var result = new Vec3();
          var parent = buyer.node.parent;
          if (!parent) {
            return result;
          }
          parent.inverseTransformPoint(result, point.worldPosition);
          return result;
        };
        _proto.validateReferences = function validateReferences() {
          if (!this.buyerPrefab) {
            console.warn('BuyerQueue: Buyer prefab is not assigned.');
            return false;
          }
          if (!this.spawnPoint || !this.exitPoint || !this.plantShop) {
            console.warn('BuyerQueue: Spawn point, exit point or plant shop is missing.');
            return false;
          }
          if (this.queuePoints.length === 0) {
            console.warn('BuyerQueue: Queue points array is empty.');
            return false;
          }
          for (var i = 0; i < this.queuePoints.length; i++) {
            if (!this.queuePoints[i]) {
              console.warn("BuyerQueue: Queue point " + i + " is not assigned.");
              return false;
            }
          }
          return true;
        };
        _proto.OnFieldUnlocked = function OnFieldUnlocked() {
          console.log('[BuyerQueue] Field unlocked! Starting queue.');
          this.UnsubscribeFromFieldUnlock();
          this.InitializeQueue();
        };
        _proto.UnsubscribeFromFieldUnlock = function UnsubscribeFromFieldUnlock() {
          if (!this.isWaitingForFieldUnlock) {
            return;
          }
          if (this.fieldBuyZone && this.fieldBuyZone.isValid) {
            this.fieldBuyZone.events.off(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnFieldUnlocked, this);
          }
          this.isWaitingForFieldUnlock = false;
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromFieldUnlock();
        };
        return BuyerQueueComponent;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "buyerPrefab", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "spawnPoint", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "queuePoints", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "exitPoint", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "plantShop", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "waitFieldUnlock", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "fieldBuyZone", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BuyZone.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Label, BoxCollider, Enum, Node, EventTarget, Component, Player, ObjectPool, PoolItemType;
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
      Label = module.Label;
      BoxCollider = module.BoxCollider;
      Enum = module.Enum;
      Node = module.Node;
      EventTarget = module.EventTarget;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _class3;
      cclegacy._RF.push({}, "6ad8elLOgxIYKRZNn5RPdrT", "BuyZone", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BuyZone = exports('BuyZone', (_dec = ccclass('BuyZone'), _dec2 = property({
        type: Label,
        tooltip: 'Отображение оставшейся стоимости покупки'
      }), _dec3 = property({
        type: BoxCollider,
        tooltip: 'Триггер зоны покупки'
      }), _dec4 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта для оплаты'
      }), _dec5 = property({
        type: Node,
        tooltip: 'Точка вылета летающих монет'
      }), _dec6 = property({
        tooltip: 'Стоимость покупки поля'
      }), _dec7 = property({
        tooltip: 'Количество списаний в секунду'
      }), _dec8 = property({
        tooltip: 'Желаемая сумма одного списания'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BuyZone, _Component);
        function BuyZone() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.events = new EventTarget();
          _initializerDefineProperty(_this, "purchaseCostLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "triggerCollider", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingObjectType", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collectionPoint", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "purchaseCost", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collectionRate", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "amountPerCollection", _descriptor7, _assertThisInitialized(_this));
          _this.collectedAmount = 0;
          _this.currentPlayer = null;
          _this.isPurchased = false;
          _this.isSubscribed = false;
          return _this;
        }
        var _proto = BuyZone.prototype;
        _proto.onEnable = function onEnable() {
          this.SubscribeOnCollision();
          this.UpdatePurchaseCostLabel();
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromCollision();
          this.StopCollection();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromCollision();
          this.StopCollection();
        };
        _proto.SubscribeOnCollision = function SubscribeOnCollision() {
          if (this.isSubscribed) {
            return;
          }
          if (!this.triggerCollider) {
            console.error('FieldBuyZone: Trigger BoxCollider не назначен');
            return;
          }
          this.triggerCollider.on('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.on('onTriggerExit', this.OnTriggerExit, this);
          this.isSubscribed = true;
        };
        _proto.UnsubscribeFromCollision = function UnsubscribeFromCollision() {
          if (!this.isSubscribed || !this.triggerCollider) {
            return;
          }
          this.triggerCollider.off('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.off('onTriggerExit', this.OnTriggerExit, this);
          this.isSubscribed = false;
        };
        _proto.OnTriggerEnter = function OnTriggerEnter(event) {
          if (this.isPurchased) {
            return;
          }
          var player = event.otherCollider.node.getComponent(Player);
          if (!player) {
            return;
          }
          this.currentPlayer = player;
          this.StartCollection();
        };
        _proto.OnTriggerExit = function OnTriggerExit(event) {
          var player = event.otherCollider.node.getComponent(Player);
          if (!player || player !== this.currentPlayer) {
            return;
          }
          this.StopCollection();
        };
        _proto.StartCollection = function StartCollection() {
          if (this.isPurchased || !this.currentPlayer || !this.currentPlayer.isValid) {
            return;
          }
          if (this.collectionRate <= 0) {
            console.error('FieldBuyZone: collectionRate должен быть больше 0');
            return;
          }
          this.unschedule(this.CollectMoney);
          this.schedule(this.CollectMoney, 1 / this.collectionRate);
        };
        _proto.StopCollection = function StopCollection() {
          this.unschedule(this.CollectMoney);
          this.currentPlayer = null;
        };
        _proto.CollectMoney = function CollectMoney() {
          if (this.isPurchased || !this.currentPlayer || !this.currentPlayer.isValid) {
            this.StopCollection();
            return;
          }
          var backpack = this.currentPlayer.backpack;
          if (!backpack) {
            return;
          }
          var remainingCost = this.purchaseCost - this.collectedAmount;
          if (remainingCost <= 0) {
            this.CompletePurchase();
            return;
          }

          // Рассчитываем сумму с учётом всех ограничений.
          var amountToSpend = Math.min(this.amountPerCollection, remainingCost, backpack.money);
          if (amountToSpend <= 0) {
            return;
          }

          // Списываем деньги.
          var success = backpack.spendMoney(amountToSpend);
          if (!success) {
            return;
          }

          // Увеличиваем прогресс покупки.
          this.collectedAmount += amountToSpend;
          this.UpdatePurchaseCostLabel();
          this.events.emit(BuyZone.EVENT_PURCHASE_PROGRESS, this.collectedAmount, this.purchaseCost);

          // Создаём летающую монету.
          this.LaunchFlyingMoney(this.currentPlayer);

          // Проверяем завершение покупки.
          if (this.collectedAmount >= this.purchaseCost) {
            this.CompletePurchase();
          }
        };
        _proto.LaunchFlyingMoney = function LaunchFlyingMoney(player) {
          var _ObjectPool$Instance;
          var backpack = player.backpack;
          if (!backpack || !backpack.collectionPoint || !backpack.collectionPoint.isValid || !this.collectionPoint || !this.collectionPoint.isValid) {
            return;
          }
          var scene = this.node.scene;
          if (!scene) {
            return;
          }
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingObjectType);
          if (!flyingObject) {
            return;
          }
          var flyingNode = flyingObject.node;
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(this.collectionPoint.worldPosition);
          flyingNode.active = true;
          flyingObject.startFlight(backpack.collectionPoint, this.collectionPoint);
        };
        _proto.CompletePurchase = function CompletePurchase() {
          if (this.isPurchased) {
            return;
          }
          this.isPurchased = true;
          this.StopCollection();
          this.UpdatePurchaseCostLabel();
          this.events.emit(BuyZone.EVENT_PURCHASE_COMPLETED);
        };
        _proto.UpdatePurchaseCostLabel = function UpdatePurchaseCostLabel() {
          if (!this.purchaseCostLabel) {
            return;
          }
          var remainingCost = Math.max(0, this.purchaseCost - this.collectedAmount);
          this.purchaseCostLabel.string = "" + remainingCost;
        };
        _createClass(BuyZone, [{
          key: "IsPurchased",
          get: function get() {
            return this.isPurchased;
          }
        }, {
          key: "CollectedAmount",
          get: function get() {
            return this.collectedAmount;
          }
        }, {
          key: "PurchaseCost",
          get: function get() {
            return this.purchaseCost;
          }
        }]);
        return BuyZone;
      }(Component), _class3.EVENT_PURCHASE_COMPLETED = 'field-purchase-completed', _class3.EVENT_PURCHASE_PROGRESS = 'field-purchase-progress', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "purchaseCostLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "triggerCollider", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "flyingObjectType", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Money;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "collectionPoint", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "purchaseCost", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 100;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "collectionRate", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "amountPerCollection", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CameraFollower.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Vec3, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Vec3 = module.Vec3;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "dcd4fTRzUdKCriyTrcOYJSG", "CameraFollower", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var CameraFollower = exports('CameraFollower', (_dec = ccclass('CameraFollower'), _dec2 = property({
        type: Node,
        tooltip: 'Объект, за которым следит камера'
      }), _dec3 = property({
        tooltip: 'Скорость сглаживания камеры. Чем выше значение, тем быстрее камера догоняет игрока.',
        min: 0
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CameraFollower, _Component);
        function CameraFollower() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "target", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "smoothSpeed", _descriptor2, _assertThisInitialized(_this));
          _this.initialOffset = new Vec3();
          _this.desiredPosition = new Vec3();
          _this.currentPosition = new Vec3();
          return _this;
        }
        var _proto = CameraFollower.prototype;
        _proto.onLoad = function onLoad() {
          if (!this.target) {
            return;
          }

          // Запоминаем смещение камеры относительно игрока.
          Vec3.subtract(this.initialOffset, this.node.worldPosition, this.target.worldPosition);
        };
        _proto.update = function update(deltaTime) {
          if (!this.target) {
            return;
          }
          var targetPosition = this.target.worldPosition;

          // Следуем за игроком по X и Z, сохраняя высоту камеры.
          this.desiredPosition.set(targetPosition.x + this.initialOffset.x, this.initialOffset.y, targetPosition.z + this.initialOffset.z);

          // Экспоненциальное сглаживание, независимое от FPS.
          var t = 1 - Math.exp(-this.smoothSpeed * deltaTime);
          Vec3.lerp(this.currentPosition, this.node.worldPosition, this.desiredPosition, t);
          this.node.setWorldPosition(this.currentPosition);
        };
        return CameraFollower;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "target", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "smoothSpeed", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CashRegisterComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './WorldStorageView.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, BoxCollider, Node, Enum, Component, Player, WorldStorageView, ObjectPool, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      BoxCollider = module.BoxCollider;
      Node = module.Node;
      Enum = module.Enum;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      WorldStorageView = module.WorldStorageView;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "7c3de6FoCdHGZnMZ4we+UBC", "CashRegisterComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var CashRegisterComponent = exports('CashRegisterComponent', (_dec = ccclass('CashRegisterComponent'), _dec2 = property({
        type: BoxCollider
      }), _dec3 = property({
        type: WorldStorageView
      }), _dec4 = property({
        type: Node
      }), _dec5 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта для передачи денег'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CashRegisterComponent, _Component);
        function CashRegisterComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "initialMoney", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "triggerCollider", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "storageView", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flightStartPoint", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingMoneyType", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "transfersPerSecond", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moneyPerTransfer", _descriptor7, _assertThisInitialized(_this));
          _this.storedMoney = 0;
          _this.currentPlayer = null;
          _this.transferAccumulator = 0;
          return _this;
        }
        var _proto = CashRegisterComponent.prototype;
        _proto.start = function start() {
          this.storedMoney = Math.max(0, Math.floor(this.initialMoney));
          this.updateStorageView();
        };
        _proto.onEnable = function onEnable() {
          if (this.triggerCollider) {
            this.triggerCollider.on('onTriggerEnter', this.onTriggerEnter, this);
            this.triggerCollider.on('onTriggerExit', this.onTriggerExit, this);
          }
        };
        _proto.onDisable = function onDisable() {
          if (this.triggerCollider) {
            this.triggerCollider.off('onTriggerEnter', this.onTriggerEnter, this);
            this.triggerCollider.off('onTriggerExit', this.onTriggerExit, this);
          }
        };
        _proto.update = function update(deltaTime) {
          if (!this.currentPlayer || this.storedMoney <= 0) {
            this.transferAccumulator = 0;
            return;
          }
          if (this.transfersPerSecond <= 0) {
            return;
          }
          this.transferAccumulator += deltaTime;
          var transferInterval = 1 / this.transfersPerSecond;
          while (this.transferAccumulator >= transferInterval) {
            this.transferAccumulator -= transferInterval;
            if (!this.transferMoneyToPlayer()) {
              this.transferAccumulator = 0;
              break;
            }
            if (this.storedMoney <= 0) {
              this.transferAccumulator = 0;
              break;
            }
          }
        }

        /**
         * Начисляет деньги в кассу.
         */;
        _proto.addMoney = function addMoney(amount) {
          if (!Number.isFinite(amount) || amount <= 0) {
            return;
          }
          this.storedMoney += Math.floor(amount);
          this.updateStorageView();
        }

        /**
         * Возвращает текущее количество денег в кассе.
         */;
        _proto.getMoney = function getMoney() {
          return this.storedMoney;
        };
        _proto.onTriggerEnter = function onTriggerEnter(event) {
          var player = event.otherCollider.node.getComponent(Player);
          if (!player) {
            return;
          }
          this.currentPlayer = player;
          this.transferAccumulator = 0;
        };
        _proto.onTriggerExit = function onTriggerExit(event) {
          var player = event.otherCollider.node.getComponent(Player);
          if (!player || this.currentPlayer !== player) {
            return;
          }
          this.currentPlayer = null;
          this.transferAccumulator = 0;
        }

        /**
         * Передаёт одну порцию денег игроку.
         */;
        _proto.transferMoneyToPlayer = function transferMoneyToPlayer() {
          var _ObjectPool$Instance;
          if (!this.currentPlayer) {
            return false;
          }
          if (!this.flightStartPoint || !this.flightStartPoint.isValid) {
            return false;
          }
          var backpack = this.currentPlayer.backpack;
          if (!backpack || !backpack.collectionPoint || !backpack.collectionPoint.isValid) {
            return false;
          }
          if (this.storedMoney < 1) {
            return false;
          }

          // Получаем летающий объект из пула.
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingMoneyType);
          if (!flyingObject) {
            return false;
          }

          // Стоимость одной единицы кассы в монетах игрока.
          var reward = Math.max(0, Math.floor(this.moneyPerTransfer));

          // Списываем ровно одну единицу из кассы.
          this.storedMoney -= 1;

          // Обновляем визуал кассы.
          this.updateStorageView();

          // Перемещаем объект из пула в сцену.
          var flyingNode = flyingObject.node;
          var scene = this.node.scene;
          if (!scene) {
            var _ObjectPool$Instance2;
            this.storedMoney += 1;
            this.updateStorageView();
            (_ObjectPool$Instance2 = ObjectPool.Instance) == null || _ObjectPool$Instance2.Enqueue(this.flyingMoneyType, flyingObject);
            return false;
          }
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(this.flightStartPoint.worldPosition);
          flyingNode.active = true;

          // Запускаем полёт.
          flyingObject.startFlight(this.flightStartPoint, backpack.collectionPoint, function () {
            // Начисляем игроку стоимость одной единицы кассы.
            if (backpack.isValid) {
              backpack.addMoney(reward);
            }
          });
          return true;
        };
        _proto.updateStorageView = function updateStorageView() {
          if (!this.storageView) {
            return;
          }
          this.storageView.SetValue(this.storedMoney);
        };
        return CashRegisterComponent;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "initialMoney", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "triggerCollider", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "storageView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "flightStartPoint", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "flyingMoneyType", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Money;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "transfersPerSecond", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "moneyPerTransfer", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CharacterSwapButton.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './PlayableAnalytics.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, Component, Player, PlayableAnalytics;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      PlayableAnalytics = module.PlayableAnalytics;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "46164ZBSWtJLLHk5O4TodgT", "CharacterSwapButton", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var CharacterSwapButton = exports('CharacterSwapButton', (_dec = ccclass('CharacterSwapButton'), _dec2 = property({
        type: Player,
        tooltip: 'Игрок, которому необходимо переключить персонажа'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CharacterSwapButton, _Component);
        function CharacterSwapButton() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _this.button = null;
          return _this;
        }
        var _proto = CharacterSwapButton.prototype;
        _proto.onLoad = function onLoad() {
          this.button = this.getComponent(Button);
          if (!this.button) {
            console.error('[CharacterSwapButton] Button component not found!');
            return;
          }
          if (!this.player) {
            console.error('[CharacterSwapButton] Player is not assigned!');
            return;
          }
          this.button.node.on(Button.EventType.CLICK, this.OnButtonClicked, this);
        };
        _proto.onDestroy = function onDestroy() {
          var _this$button;
          (_this$button = this.button) == null || (_this$button = _this$button.node) == null || _this$button.off(Button.EventType.CLICK, this.OnButtonClicked, this);
        };
        _proto.OnButtonClicked = function OnButtonClicked() {
          PlayableAnalytics.TrackEvent('character swap button clicked');
          if (!this.player || !this.player.isValid) {
            return;
          }
          this.player.SwapCharacter();
        };
        return CharacterSwapButton;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CharacterTypeCondition.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayerCharacterState.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Enum, Component, PlayerCharacterState;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
      Component = module.Component;
    }, function (module) {
      PlayerCharacterState = module.PlayerCharacterState;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "7617fUB76hFJpobBIk2Z3xI", "CharacterTypeCondition", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var CharacterTypeCondition = exports('CharacterTypeCondition', (_dec = ccclass('CharacterTypeCondition'), _dec2 = property({
        type: Enum(PlayerCharacterState),
        tooltip: 'Необходимый тип персонажа'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CharacterTypeCondition, _Component);
        function CharacterTypeCondition() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "requiredCharacterState", _descriptor, _assertThisInitialized(_this));
          _this.player = null;
          return _this;
        }
        var _proto = CharacterTypeCondition.prototype;
        _proto.Init = function Init(player) {
          this.player = player;
        };
        _proto.CheckCondition = function CheckCondition() {
          var _this$player;
          return ((_this$player = this.player) == null ? void 0 : _this$player.CharacterState) === this.requiredCharacterState;
        };
        return CharacterTypeCondition;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "requiredCharacterState", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlayerCharacterState.Character1;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Collector.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Node, EventTarget, Component;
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
      Node = module.Node;
      EventTarget = module.EventTarget;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor, _class3;
      cclegacy._RF.push({}, "fd930j/em9MTbufAlyCqvtn", "Collector", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Collector = exports('Collector', (_dec = ccclass('Collector'), _dec2 = property({
        type: Node,
        tooltip: 'Точка сбора ресурсов'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Collector, _Component);
        function Collector() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "collectionPoint", _descriptor, _assertThisInitialized(_this));
          _this.events = new EventTarget();
          _this.acceptedPlantType = null;
          _this.isProcessing = false;
          _this.processingCount = 0;
          return _this;
        }
        var _proto = Collector.prototype;
        _proto.StartProcessing = function StartProcessing() {
          this.processingCount++;
          this.isProcessing = this.processingCount > 0;
        };
        _proto.EndProcessing = function EndProcessing() {
          this.processingCount = Math.max(0, this.processingCount - 1);
          this.isProcessing = this.processingCount > 0;
        };
        _proto.Collect = function Collect(plantType, amount) {
          if (amount <= 0) {
            return;
          }
          this.events.emit(Collector.EVENT_COLLECTED, plantType, amount);
        }

        /**
         * Запрашивает резервирование мест для передачи растений.
         * Возвращает количество успешно зарезервированных мест.
         */;
        _proto.TryReserveCapacity = function TryReserveCapacity(plantType, amount) {
          if (!this.enabled || !this.node.activeInHierarchy || amount <= 0) {
            return 0;
          }
          if (this.acceptedPlantType !== null && this.acceptedPlantType !== plantType) {
            return 0;
          }
          var reservedAmount = 0;
          this.events.emit(Collector.EVENT_CAPACITY_REQUEST, plantType, amount, function (result) {
            reservedAmount = result;
          });
          return reservedAmount;
        }

        /**
         * Передаёт растения, для которых ранее был зарезервирован объём.
         */;
        _proto.CollectReserved = function CollectReserved(plantType, amount) {
          if (amount <= 0) {
            return;
          }
          this.events.emit(Collector.EVENT_COLLECTED_RESERVED, plantType, amount);
        }

        /**
         * Освобождает ранее зарезервированные места.
         */;
        _proto.ReleaseReservedCapacity = function ReleaseReservedCapacity(amount) {
          if (amount <= 0) {
            return;
          }
          this.events.emit(Collector.EVENT_RELEASE_RESERVED, amount);
        };
        _proto.TryGetFromCollector = function TryGetFromCollector(plantType, amount, onComplete) {
          if (!this.enabled || !this.node.activeInHierarchy || amount <= 0) {
            return;
          }
          if (this.acceptedPlantType !== null && this.acceptedPlantType !== plantType) {
            return;
          }
          this.events.emit(Collector.EVENT_GET_REQUEST, plantType, amount, onComplete);
        };
        _proto.ChangeCollectPoint = function ChangeCollectPoint(point) {
          this.collectionPoint = point;
        };
        _createClass(Collector, [{
          key: "IsProcessing",
          get: function get() {
            return this.isProcessing;
          }
        }]);
        return Collector;
      }(Component), _class3.EVENT_COLLECTED = 'collected', _class3.EVENT_GET_REQUEST = 'get-request', _class3.EVENT_CAPACITY_REQUEST = 'capacity-request', _class3.EVENT_COLLECTED_RESERVED = 'collected-reserved', _class3.EVENT_RELEASE_RESERVED = 'release-reserved', _class3), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "collectionPoint", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DebugAnalytics.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2e14bEdRFtCIpOZqwv/b0Bp", "DebugAnalytics", undefined);
      var DebugAnalytics = exports('DebugAnalytics', /*#__PURE__*/function () {
        function DebugAnalytics() {}
        var _proto = DebugAnalytics.prototype;
        _proto.TrackEvent = function TrackEvent(eventName, parameters) {
          console.log("[PlayableAnalytics] Event: " + eventName, parameters != null ? parameters : {});
        };
        return DebugAnalytics;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/decorator.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _extends, cclegacy;
  return {
    setters: [function (module) {
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports('paField', paField);
      cclegacy._RF.push({}, "4a1ffl8MDVLKKxvgTaXPyOD", "decorator", undefined); // AUTO-GENERATED from packages/sdk/src/ — do not edit here.
      // Source and rationale: packages/sdk/scripts/build-cocos.mjs
      /**
       * `@paField` — mark a property to be exposed on the web for tuning.
       *
       * The decorator **only records metadata** in a module-level registry. It does not
       * change values, wrap getters, or affect anything at runtime. Remove the platform
       * and the game runs exactly the same — that is a design constraint, not luck.
       */
      /**
       * Module-level registry, used by decorator tests. It is **not** the schema
       * extraction path used by the extension/CLI — see `className` above.
       */
      var registry = new Map();

      /** TypeScript class name. Not the `@ccclass` name (that decorator runs later). */
      var resolveClassName = function resolveClassName(target) {
        var _ctor$name;
        var ctor = target.constructor;
        return (_ctor$name = ctor == null ? void 0 : ctor.name) != null ? _ctor$name : 'Unknown';
      };
      function paField(options) {
        if (options === void 0) {
          options = {};
        }
        return function (target, propertyKey) {
          var _registry$get;
          var className = resolveClassName(target);
          var list = (_registry$get = registry.get(className)) != null ? _registry$get : [];
          list.push(_extends({}, options, {
            className: className,
            property: propertyKey
          }));
          registry.set(className, list);
        };
      }

      /** Every marked field, flattened across all classes. Used by the extension and CLI. */
      var getRegisteredFields = exports('getRegisteredFields', function getRegisteredFields() {
        return Array.from(registry.values()).flat();
      });
      var getFieldsOfClass = exports('getFieldsOfClass', function getFieldsOfClass(className) {
        var _registry$get2;
        return (_registry$get2 = registry.get(className)) != null ? _registry$get2 : [];
      });

      /** Test-only. The registry is module-level, so it does not reset between tests by itself. */
      var __resetRegistry = exports('__resetRegistry', function __resetRegistry() {
        return registry.clear();
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DestinationQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Vec3, Quest;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Vec3 = module.Vec3;
    }, function (module) {
      Quest = module.Quest;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "610c24yr6tBBZBaml/NjnW1", "DestinationQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var DestinationQuest = exports('DestinationQuest', (_dec = ccclass('DestinationQuest'), _dec2 = property({
        tooltip: 'Допустимая дистанция до цели для завершения квеста'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(DestinationQuest, _Quest);
        function DestinationQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "threshold", _descriptor, _assertThisInitialized(_this));
          _this.isCheckingDistance = false;
          return _this;
        }
        var _proto = DestinationQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          if (!this.targetNode || !this.targetNode.isValid) {
            console.error('[DestinationQuest] Target node is not assigned!');
            return;
          }
          this.isCheckingDistance = true;

          // Сразу проверяем дистанцию, не ожидая следующего кадра.
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }
          this.CheckDistance();
        };
        _proto.update = function update() {
          if (!this.isCheckingDistance) {
            return;
          }
          this.CheckDistance();
        };
        _proto.CheckDistance = function CheckDistance() {
          if (!this.player || !this.player.isValid || !this.targetNode || !this.targetNode.isValid) {
            return;
          }
          var playerPosition = this.player.node.worldPosition;
          var targetPosition = this.targetNode.worldPosition;
          var distance = Vec3.distance(playerPosition, targetPosition);
          if (distance <= this.threshold) {
            this.CompleteQuest();
          }
        };
        _proto.CompleteQuest = function CompleteQuest() {
          // Останавливаем проверку до завершения квеста.
          this.isCheckingDistance = false;
          this.SetComplete();
          console.log('[DestinationQuest] Quest completed!');
        };
        return DestinationQuest;
      }(Quest), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "threshold", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Field.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GardenBed.ts', './BuyZone.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _createClass, cclegacy, _decorator, Prefab, Enum, EventTarget, Component, GardenBed, BuyZone, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Prefab = module.Prefab;
      Enum = module.Enum;
      EventTarget = module.EventTarget;
      Component = module.Component;
    }, function (module) {
      GardenBed = module.GardenBed;
    }, function (module) {
      BuyZone = module.BuyZone;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _class3;
      cclegacy._RF.push({}, "7fdbfFzHvhOcoF28jG1kJ9z", "Field", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Field = exports('Field', (_dec = ccclass('Field'), _dec2 = property({
        type: [GardenBed],
        tooltip: 'Все грядки игрового поля'
      }), _dec3 = property({
        type: Prefab,
        tooltip: 'Префаб растения'
      }), _dec4 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта в пуле'
      }), _dec5 = property({
        tooltip: 'Запускать рост растений при старте'
      }), _dec6 = property({
        type: BuyZone,
        tooltip: 'Зона покупки поля'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Field, _Component);
        function Field() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.events = new EventTarget();
          _initializerDefineProperty(_this, "gardenBeds", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantPrefab", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingPlantType", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "growPlantsOnStart", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldBuyZone", _descriptor5, _assertThisInitialized(_this));
          _this.subscribedGardenBeds = [];
          // Уже расчищенные грядки.
          _this.clearedGardenBeds = new Set();
          // Общее количество грядок, которые необходимо расчистить.
          _this.bushesToClearCount = 0;
          _this.isProcessed = false;
          return _this;
        }
        var _proto = Field.prototype;
        _proto.start = function start() {
          if (!this.plantPrefab) {
            console.error('Field: не назначен префаб растения');
            return;
          }

          // Инициализируем все грядки.
          for (var _iterator = _createForOfIteratorHelperLoose(this.gardenBeds), _step; !(_step = _iterator()).done;) {
            var bed = _step.value;
            if (!bed || !bed.isValid) {
              continue;
            }
            bed.Setup(this.plantPrefab, this.flyingPlantType);

            // Если рост включён на старте, сразу создаём готовые растения.
            if (this.growPlantsOnStart) {
              bed.GrowPlant(true, true);
            }
          }
          if (this.growPlantsOnStart) {
            this.SetProcessed();
          }

          // Если рост на старте выключен, ждём покупки поля.
          if (!this.growPlantsOnStart) {
            if (!this.fieldBuyZone) {
              console.error('Field: зона покупки не назначена');
              return;
            }
            this.fieldBuyZone.events.on(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
          }
        };
        _proto.onDestroy = function onDestroy() {
          var _this$fieldBuyZone;
          if ((_this$fieldBuyZone = this.fieldBuyZone) != null && _this$fieldBuyZone.events) {
            this.fieldBuyZone.events.off(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.subscribedGardenBeds), _step2; !(_step2 = _iterator2()).done;) {
            var bed = _step2.value;
            if (bed != null && bed.events) {
              bed.events.off(GardenBed.EVENT_BUSH_REMOVED, this.OnBushRemoved, this);
            }
          }
          this.subscribedGardenBeds = [];
        };
        _proto.OnPurchaseCompleted = function OnPurchaseCompleted() {
          if (this.fieldBuyZone && this.fieldBuyZone.isValid) {
            this.fieldBuyZone.node.active = false;
          }
          this.clearedGardenBeds.clear();
          this.subscribedGardenBeds = [];
          this.bushesToClearCount = 0;
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.gardenBeds), _step3; !(_step3 = _iterator3()).done;) {
            var bed = _step3.value;
            if (!bed || !bed.isValid) {
              continue;
            }

            // Подписываемся на событие удаления зарослей.
            bed.events.on(GardenBed.EVENT_BUSH_REMOVED, this.OnBushRemoved, this);

            // Включаем заросли.
            if (bed.EnableBushLock()) {
              this.subscribedGardenBeds.push(bed);
              this.bushesToClearCount++;
            } else {
              // Если заросли не удалось включить, снимаем подписку.
              bed.events.off(GardenBed.EVENT_BUSH_REMOVED, this.OnBushRemoved, this);
            }
          }
          this.events.emit(Field.EVENT_PROGRESS_CHANGED);

          // Если расчищать нечего, сразу запускаем рост.
          if (this.bushesToClearCount === 0) {
            this.StartFieldGrowth();
          }
        };
        _proto.OnBushRemoved = function OnBushRemoved(bed) {
          // Защита от повторного учёта одной грядки.
          if (this.clearedGardenBeds.has(bed)) {
            return;
          }
          this.clearedGardenBeds.add(bed);
          this.events.emit(Field.EVENT_PROGRESS_CHANGED);

          // Проверяем, все ли грядки расчищены.
          if (this.clearedGardenBeds.size >= this.bushesToClearCount) {
            this.StartFieldGrowth();
          }
        };
        _proto.StartFieldGrowth = function StartFieldGrowth() {
          // Отписываемся от всех событий расчистки.
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.subscribedGardenBeds), _step4; !(_step4 = _iterator4()).done;) {
            var bed = _step4.value;
            bed.events.off(GardenBed.EVENT_BUSH_REMOVED, this.OnBushRemoved, this);
          }
          this.subscribedGardenBeds = [];

          // Запускаем рост всех растений.
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.gardenBeds), _step5; !(_step5 = _iterator5()).done;) {
            var _bed = _step5.value;
            if (!_bed || !_bed.isValid) {
              continue;
            }
            _bed.GrowPlant(false, true);
          }
          this.SetProcessed();
        };
        _proto.SetProcessed = function SetProcessed() {
          if (this.isProcessed) {
            return;
          }
          this.isProcessed = true;
          this.events.emit(Field.EVENT_FIELD_PROCESSED);
          console.log('[Field] Field processing completed!');
        };
        _createClass(Field, [{
          key: "IsProcessed",
          get: function get() {
            return this.isProcessed;
          }
        }, {
          key: "TotalBeds",
          get: function get() {
            return this.bushesToClearCount;
          }
        }, {
          key: "ClearedBeds",
          get: function get() {
            return this.clearedGardenBeds.size;
          }
        }]);
        return Field;
      }(Component), _class3.EVENT_PROGRESS_CHANGED = 'progress-changed', _class3.EVENT_FIELD_PROCESSED = 'field-processed', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "gardenBeds", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "plantPrefab", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "flyingPlantType", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "growPlantsOnStart", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "fieldBuyZone", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FieldProcessingQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts', './Field.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Quest, Field;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      Field = module.Field;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "de41aWZiX5CSovytMPUei7r", "FieldProcessingQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FieldProcessingQuest = exports('FieldProcessingQuest', (_dec = ccclass('FieldProcessingQuest'), _dec2 = property({
        type: Field,
        tooltip: 'Поле, которое необходимо обработать'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(FieldProcessingQuest, _Quest);
        function FieldProcessingQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "targetField", _descriptor, _assertThisInitialized(_this));
          _this.isSubscribed = false;
          _this.isInitialized = false;
          return _this;
        }
        var _proto = FieldProcessingQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          this.isInitialized = true;
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }
          if (!this.targetField) {
            console.error('[FieldProcessingQuest] Field is not assigned!');
            return;
          }
          this.CheckProcessing();
        }

        /**
         * Проверяет состояние обработки поля.
         */;
        _proto.CheckProcessing = function CheckProcessing() {
          if (!this.targetField || this.GetResult()) {
            return;
          }
          if (this.targetField.IsProcessed) {
            this.CompleteQuest();
            return;
          }
          this.SubscribeToField();
          this.UpdateProgress();
        }

        /**
         * Подписывается на события поля.
         */;
        _proto.SubscribeToField = function SubscribeToField() {
          if (!this.targetField || this.isSubscribed || this.GetResult()) {
            return;
          }
          this.targetField.events.on(Field.EVENT_PROGRESS_CHANGED, this.OnProgressChanged, this);
          this.targetField.events.on(Field.EVENT_FIELD_PROCESSED, this.OnFieldProcessed, this);
          this.isSubscribed = true;
        }

        /**
         * Отписывается от событий поля.
         */;
        _proto.UnsubscribeFromField = function UnsubscribeFromField() {
          if (!this.targetField || !this.isSubscribed) {
            return;
          }
          this.targetField.events.off(Field.EVENT_PROGRESS_CHANGED, this.OnProgressChanged, this);
          this.targetField.events.off(Field.EVENT_FIELD_PROCESSED, this.OnFieldProcessed, this);
          this.isSubscribed = false;
        }

        /**
         * Обновляет прогресс обработки поля.
         */;
        _proto.UpdateProgress = function UpdateProgress() {
          if (!this.targetField || !this.questView) {
            return;
          }
          var total = this.targetField.TotalBeds;
          var cleared = this.targetField.ClearedBeds;
          if (this.questView.progressBar) {
            this.questView.progressBar.progress = total > 0 ? cleared / total : 0;
          }
          if (this.questView.counterLabel) {
            this.questView.counterLabel.string = cleared + "/" + total;
          }
        };
        _proto.OnProgressChanged = function OnProgressChanged() {
          this.UpdateProgress();
        };
        _proto.OnFieldProcessed = function OnFieldProcessed() {
          this.UpdateProgress();
          this.CompleteQuest();
        }

        /**
         * Завершает задание.
         */;
        _proto.CompleteQuest = function CompleteQuest() {
          this.UnsubscribeFromField();
          this.SetComplete();
          console.log('[FieldProcessingQuest] Quest completed!');
        };
        _proto.onEnable = function onEnable() {
          if (this.isInitialized) {
            this.CheckProcessing();
          }
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromField();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromField();
        };
        return FieldProcessingQuest;
      }(Quest), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "targetField", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FieldStorage.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Collector.ts', './PlantType.ts', './WorldStorageView.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, BoxCollider, Label, Node, Enum, Component, Collector, PlantType, WorldStorageView, ObjectPool, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      BoxCollider = module.BoxCollider;
      Label = module.Label;
      Node = module.Node;
      Enum = module.Enum;
      Component = module.Component;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      PlantType = module.PlantType;
    }, function (module) {
      WorldStorageView = module.WorldStorageView;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "03ad5BSXKhL8qSkv+G1hs8i", "FieldStorage", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FieldStorage = exports('FieldStorage', (_dec = ccclass('FieldStorage'), _dec2 = property({
        type: BoxCollider,
        tooltip: 'Триггер передачи растений игроку'
      }), _dec3 = property({
        type: WorldStorageView,
        tooltip: 'Визуальное отображение запаса растений'
      }), _dec4 = property({
        type: Label,
        tooltip: 'Текст с количеством растений'
      }), _dec5 = property({
        type: Node,
        tooltip: 'Точка отправления летающих растений'
      }), _dec6 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта в пуле'
      }), _dec7 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растения, которое хранится на складе'
      }), _dec8 = property({
        tooltip: 'Количество передач в секунду'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FieldStorage, _Component);
        function FieldStorage() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "triggerCollider", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "storageView", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "storageLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collectionPoint", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingPlantType", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantType", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "transfersPerSecond", _descriptor7, _assertThisInitialized(_this));
          _this.storedPlants = 0;
          _this.currentCollector = null;
          _this.transferAccumulator = 0;
          return _this;
        }
        var _proto = FieldStorage.prototype;
        _proto.onEnable = function onEnable() {
          if (!this.triggerCollider) {
            return;
          }
          this.triggerCollider.on('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.on('onTriggerExit', this.OnTriggerExit, this);
          this.triggerCollider.on('onTriggerStay', this.OnTriggerStay, this);
        };
        _proto.onDisable = function onDisable() {
          if (!this.triggerCollider) {
            return;
          }
          this.triggerCollider.off('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.off('onTriggerExit', this.OnTriggerExit, this);
          this.triggerCollider.off('onTriggerStay', this.OnTriggerStay, this);
          this.currentCollector = null;
          this.transferAccumulator = 0;
        };
        _proto.OnTriggerStay = function OnTriggerStay(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector || !collector.enabled) {
            return;
          }
          if (this.currentCollector === collector) {
            return;
          }
          this.currentCollector = collector;
          this.transferAccumulator = 0;
          console.log('[FieldStorage] Collector detected!');
        };
        _proto.update = function update(deltaTime) {
          if (!this.currentCollector || this.storedPlants <= 0) {
            this.transferAccumulator = 0;
            return;
          }
          if (!this.currentCollector.enabled || !this.currentCollector.node.activeInHierarchy) {
            this.currentCollector = null;
            this.transferAccumulator = 0;
            return;
          }
          if (this.transfersPerSecond <= 0) {
            return;
          }
          var interval = 1 / this.transfersPerSecond;
          this.transferAccumulator += deltaTime;
          while (this.transferAccumulator >= interval) {
            this.transferAccumulator -= interval;
            if (!this.TransferPlantToCollector()) {
              this.transferAccumulator = 0;
              break;
            }
          }
        }

        /**
         * Добавляет растения на склад.
         */;
        _proto.Stash = function Stash(amount) {
          var plantsToAdd = Math.floor(amount);
          if (plantsToAdd <= 0) {
            return;
          }
          this.storedPlants += plantsToAdd;
          this.UpdateStorageView();
        };
        _proto.OnTriggerEnter = function OnTriggerEnter(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector || !collector.enabled) {
            return;
          }
          this.currentCollector = collector;
          this.transferAccumulator = 0;
        };
        _proto.OnTriggerExit = function OnTriggerExit(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector || collector !== this.currentCollector) {
            return;
          }
          this.currentCollector = null;
          this.transferAccumulator = 0;
        }

        /**
         * Передаёт одно растение коллектору.
         */;
        _proto.TransferPlantToCollector = function TransferPlantToCollector() {
          var _ObjectPool$Instance,
            _this2 = this;
          var collector = this.currentCollector;
          if (!collector || !collector.enabled || this.storedPlants <= 0 || !this.collectionPoint || !this.collectionPoint.isValid || !collector.collectionPoint || !collector.collectionPoint.isValid) {
            return false;
          }
          var scene = this.node.scene;
          if (!scene) {
            return false;
          }

          // Резервируем место в рюкзаке перед отправкой растения.
          var reservedAmount = collector.TryReserveCapacity(this.plantType, 1);
          if (reservedAmount < 1) {
            return false;
          }
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingPlantType);
          if (!flyingObject) {
            collector.ReleaseReservedCapacity(reservedAmount);
            return false;
          }
          var flyingNode = flyingObject.node;
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(this.collectionPoint.worldPosition);
          flyingNode.active = true;

          // Списываем растение после успешного получения объекта из пула.
          this.storedPlants--;
          this.UpdateStorageView();
          flyingObject.startFlight(this.collectionPoint, collector.collectionPoint, function () {
            if (!collector.isValid) {
              return;
            }
            if (collector.enabled) {
              collector.CollectReserved(_this2.plantType, reservedAmount);
            } else {
              collector.ReleaseReservedCapacity(reservedAmount);
            }
          });
          return true;
        };
        _proto.UpdateStorageView = function UpdateStorageView() {
          var _this$storageView;
          (_this$storageView = this.storageView) == null || _this$storageView.SetValue(this.storedPlants);
          if (this.storageLabel) {
            this.storageLabel.string = this.storedPlants.toString();
          }
        };
        return FieldStorage;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "triggerCollider", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "storageView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "storageLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "collectionPoint", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "flyingPlantType", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "transfersPerSecond", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FieldUpgrade.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BuyZone.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Component, BuyZone;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Component = module.Component;
    }, function (module) {
      BuyZone = module.BuyZone;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "2de0bULa2JOuK4XmD6HRorn", "FieldUpgrade", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FieldUpgrade = exports('FieldUpgrade', (_dec = ccclass('FieldUpgrade'), _dec2 = property(BuyZone), _dec3 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FieldUpgrade, _Component);
        function FieldUpgrade() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "fieldBuyZone", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgrade", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FieldUpgrade.prototype;
        _proto.onLoad = function onLoad() {
          // По умолчанию улучшение выключено.
          if (this.upgrade) {
            this.upgrade.active = false;
          }
        };
        _proto.onEnable = function onEnable() {
          var _this$fieldBuyZone;
          (_this$fieldBuyZone = this.fieldBuyZone) == null || _this$fieldBuyZone.events.on(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$fieldBuyZone2;
          (_this$fieldBuyZone2 = this.fieldBuyZone) == null || _this$fieldBuyZone2.events.off(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
        };
        _proto.OnPurchaseCompleted = function OnPurchaseCompleted() {
          if (this.upgrade) {
            this.upgrade.active = true;
          }
          this.fieldBuyZone.node.active = false;
        };
        return FieldUpgrade;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "fieldBuyZone", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "upgrade", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FlyingObject.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Vec3, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Vec3 = module.Vec3;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "7f7feW67exNgKZxlxJn59LD", "FlyingObject", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FlyingObject = exports('FlyingObject', (_dec = ccclass('FlyingObject'), _dec2 = property({
        tooltip: 'Длительность полёта в секундах',
        min: 0.01
      }), _dec3 = property({
        tooltip: 'Высота дуги полёта в мировых единицах',
        min: 0
      }), _dec4 = property({
        tooltip: 'Минимальное расстояние до цели для досрочного завершения полёта',
        min: 0.001
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FlyingObject, _Component);
        function FlyingObject() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "flightDuration", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "arcHeight", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "arrivalDistance", _descriptor3, _assertThisInitialized(_this));
          _this.targetPoint = null;
          _this.startPosition = new Vec3();
          _this.currentPosition = new Vec3();
          _this.elapsedTime = 0;
          _this.onFlightComplete = null;
          _this.isFlying = false;
          _this.poolReturnCallback = null;
          _this.isReleased = false;
          return _this;
        }
        var _proto = FlyingObject.prototype;
        /**
         * Назначает callback возврата объекта в пул.
         */
        _proto.SetPoolReturnCallback = function SetPoolReturnCallback(callback) {
          this.poolReturnCallback = callback;
        };
        _proto.startFlight = function startFlight(startPoint, targetPoint, onComplete) {
          if (onComplete === void 0) {
            onComplete = null;
          }
          this.isReleased = false;
          if (!startPoint.isValid || !targetPoint.isValid) {
            this.finishFlight();
            return;
          }
          this.startPosition.set(startPoint.worldPosition);
          this.currentPosition.set(this.startPosition);
          this.targetPoint = targetPoint;
          this.onFlightComplete = onComplete;
          this.elapsedTime = 0;
          this.isFlying = true;
          this.node.setWorldPosition(this.startPosition);
        };
        _proto.update = function update(deltaTime) {
          if (!this.isFlying) {
            return;
          }
          if (!this.targetPoint || !this.targetPoint.isValid) {
            this.finishFlight();
            return;
          }
          this.elapsedTime += deltaTime;
          var progress = Math.min(this.elapsedTime / Math.max(this.flightDuration, 0.01), 1);
          var targetPosition = this.targetPoint.worldPosition;
          Vec3.lerp(this.currentPosition, this.startPosition, targetPosition, progress);
          var verticalOffset = 4 * this.arcHeight * progress * (1 - progress);
          this.currentPosition.y += verticalOffset;
          this.node.setWorldPosition(this.currentPosition);
          var distance = Vec3.distance(this.currentPosition, targetPosition);
          if (progress >= 0.9 && distance <= this.arrivalDistance || progress >= 1) {
            this.node.setWorldPosition(targetPosition);
            this.finishFlight();
          }
        };
        _proto.finishFlight = function finishFlight() {
          if (this.isReleased) {
            return;
          }
          this.isReleased = true;
          this.isFlying = false;
          var callback = this.onFlightComplete;
          this.onFlightComplete = null;
          this.targetPoint = null;
          try {
            callback == null || callback();
          } finally {
            if (this.poolReturnCallback) {
              this.poolReturnCallback(this);
            } else if (this.node.isValid) {
              this.node.destroy();
            }
          }
        };
        return FlyingObject;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "flightDuration", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.45;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "arcHeight", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.5;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "arrivalDistance", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.1;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameBootstrapper.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayableAnalytics.ts', './DebugAnalytics.ts', './ObjectPool.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Component, PlayableAnalytics, DebugAnalytics, ObjectPool;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      PlayableAnalytics = module.PlayableAnalytics;
    }, function (module) {
      DebugAnalytics = module.DebugAnalytics;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "79028AT+0pOdbc1uT7P+5nY", "GameBootstrapper", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GameBootstrapper = exports('GameBootstrapper', (_dec = ccclass('GameBootstrapper'), _dec2 = property({
        type: ObjectPool,
        tooltip: 'Пул игровых объектов'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GameBootstrapper, _Component);
        function GameBootstrapper() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "objectPool", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = GameBootstrapper.prototype;
        _proto.start = function start() {
          this.InitializeGame();
        };
        _proto.InitializeGame = function InitializeGame() {
          this.InitializeAnalytics();
          this.InitializeObjectPool();
          PlayableAnalytics.StartSession();
        };
        _proto.InitializeAnalytics = function InitializeAnalytics() {
          PlayableAnalytics.Initialize(new DebugAnalytics());
        };
        _proto.InitializeObjectPool = function InitializeObjectPool() {
          if (!this.objectPool) {
            console.error('[GameBootstrapper] ObjectPool is not assigned!');
            return;
          }
          this.objectPool.Init();
        };
        return GameBootstrapper;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "objectPool", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GardenBed.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Plant.ts', './Collector.ts', './Player.ts', './PlayerCharacterState.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Node, Vec3, EventTarget, instantiate, BoxCollider, tween, Component, Plant, Collector, Player, PlayerCharacterState, ObjectPool, PoolItemType;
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
      Node = module.Node;
      Vec3 = module.Vec3;
      EventTarget = module.EventTarget;
      instantiate = module.instantiate;
      BoxCollider = module.BoxCollider;
      tween = module.tween;
      Component = module.Component;
    }, function (module) {
      Plant = module.Plant;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      PlayerCharacterState = module.PlayerCharacterState;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _class3;
      cclegacy._RF.push({}, "02affDz84BKsLUdumjDjfuq", "GardenBed", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GardenBed = exports('GardenBed', (_dec = ccclass('GardenBed'), _dec2 = property({
        type: Node,
        tooltip: 'Точка, в которой создаётся растение'
      }), _dec3 = property({
        type: Node,
        tooltip: 'Точка, из которой вылетает модель растения'
      }), _dec4 = property({
        type: Node,
        tooltip: 'Модель зарослей на грядке'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GardenBed, _Component);
        function GardenBed() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "plantSpawnPoint", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flightStartPoint", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bushModel", _descriptor3, _assertThisInitialized(_this));
          _this.hasBushes = false;
          _this.plant = null;
          _this.flyingPlantType = PoolItemType.Flowers;
          _this.hasPlant = false;
          _this.isFullyGrown = false;
          _this.initialPlantScale = new Vec3(1, 1, 1);
          _this.triggerCollider = null;
          _this.growthTween = null;
          _this.harvestTween = null;
          _this.isHarvesting = false;
          _this.reservedCollector = null;
          _this.reservedAmount = 0;
          _this.events = new EventTarget();
          _this.growthCooldownCallback = null;
          return _this;
        }
        var _proto = GardenBed.prototype;
        _proto.start = function start() {
          this.SubscribeOnCollision();
          if (this.bushModel) {
            this.bushModel.active = false;
          }
          this.hasBushes = false;
        };
        _proto.onDestroy = function onDestroy() {
          var _this$growthTween, _this$harvestTween, _this$triggerCollider;
          (_this$growthTween = this.growthTween) == null || _this$growthTween.stop();
          (_this$harvestTween = this.harvestTween) == null || _this$harvestTween.stop();
          this.ReleasePendingReservation();
          (_this$triggerCollider = this.triggerCollider) == null || _this$triggerCollider.off('onTriggerStay', this.OnTriggerStay, this);
          if (this.growthCooldownCallback) {
            this.unschedule(this.growthCooldownCallback);
          }
        };
        _proto.Setup = function Setup(plantPrefab, flyingPlantType) {
          if (!this.plantSpawnPoint || !this.plantSpawnPoint.isValid) {
            console.error('GardenBed: точка спауна растения не назначена');
            return;
          }
          this.flyingPlantType = flyingPlantType;

          // Создаём растение из префаба.
          var plantNode = instantiate(plantPrefab);
          var plant = plantNode.getComponent(Plant);
          if (!plant) {
            console.error('GardenBed: на префабе отсутствует компонент Plant');
            plantNode.destroy();
            return;
          }

          // Сохраняем исходный масштаб префаба.
          this.initialPlantScale.set(plantNode.scale);

          // Добавляем растение в иерархию грядки.
          this.node.addChild(plantNode);
          plantNode.setWorldPosition(this.plantSpawnPoint.worldPosition);

          // Изначально растение имеет нулевой масштаб.
          plantNode.setScale(0, 0, 0);
          this.plant = plant;
          this.hasPlant = false;
          this.isFullyGrown = false;
        };
        _proto.SubscribeOnCollision = function SubscribeOnCollision() {
          this.triggerCollider = this.getComponent(BoxCollider);
          if (!this.triggerCollider) {
            console.error('GardenBed: Trigger BoxCollider отсутствует');
            return;
          }
          this.triggerCollider.on('onTriggerStay', this.OnTriggerStay, this);
        };
        _proto.OnTriggerStay = function OnTriggerStay(event) {
          var otherNode = event.otherCollider.node;
          var collector = otherNode.getComponent(Collector);
          if (!collector || !collector.enabled) {
            return;
          }
          if (this.hasBushes) {
            var player = otherNode.getComponent(Player);
            console.log(otherNode.name);
            if (!player || player.CharacterState !== PlayerCharacterState.Character2) {
              return;
            }
            this.RemoveBushLock();
            return;
          }
          this.CollectPlant(collector);
        };
        _proto.CollectPlant = function CollectPlant(collector) {
          var _this$growthTween2,
            _this$harvestTween2,
            _this2 = this;
          if (!this.plant || !this.plant.isValid || !this.hasPlant || !this.isFullyGrown || this.isHarvesting) {
            return;
          }

          // Проверяем, подходит ли тип растения коллектору.
          if (collector.acceptedPlantType !== null && collector.acceptedPlantType !== this.plant.plantType) {
            return;
          }
          var plant = this.plant;
          var plantNode = plant.node;

          // Определяем, принадлежит ли Collector игроку.
          var isPlayerCollector = collector.node.getComponent(Player) !== null;
          var reservedAmount = 0;

          // Вместимость проверяем только для игрока.
          if (isPlayerCollector) {
            reservedAmount = collector.TryReserveCapacity(plant.plantType, 1);
            if (reservedAmount < 1) {
              return;
            }
          }
          this.reservedCollector = isPlayerCollector ? collector : null;
          this.reservedAmount = reservedAmount;
          this.hasPlant = false;
          this.isFullyGrown = false;
          this.isHarvesting = true;
          (_this$growthTween2 = this.growthTween) == null || _this$growthTween2.stop();
          this.growthTween = null;
          (_this$harvestTween2 = this.harvestTween) == null || _this$harvestTween2.stop();
          this.harvestTween = tween(plantNode).to(plant.harvestDuration, {
            scale: new Vec3(0, 0, 0)
          }, {
            easing: plant.harvestEasing
          }).call(function () {
            if (!plant.isValid || !_this2.isValid) {
              _this2.ReleasePendingReservation();
              return;
            }
            plantNode.active = false;
            _this2.harvestTween = null;
            _this2.isHarvesting = false;

            // Начинаем восстановление после завершения сбора.
            _this2.GrowPlant();

            // Отправляем растение коллектору.
            _this2.reservedCollector = null;
            _this2.reservedAmount = 0;
            _this2.LaunchFlyingPlant(collector, plant.plantType, isPlayerCollector ? reservedAmount : 0);
          }).start();
        };
        _proto.GrowPlant = function GrowPlant(skipAnimation, skipGrowCooldown) {
          var _this3 = this,
            _this$plant$growthCoo,
            _this$plant;
          if (skipAnimation === void 0) {
            skipAnimation = false;
          }
          if (skipGrowCooldown === void 0) {
            skipGrowCooldown = false;
          }
          var grow = function grow() {
            var _this3$growthTween;
            if (!_this3.isValid || !_this3.plant || !_this3.plant.isValid) {
              return;
            }
            var plant = _this3.plant;
            var plantNode = plant.node;
            plantNode.active = true;
            _this3.hasPlant = true;
            _this3.isFullyGrown = false;
            (_this3$growthTween = _this3.growthTween) == null || _this3$growthTween.stop();
            if (skipAnimation) {
              plantNode.setScale(_this3.initialPlantScale);
              _this3.isFullyGrown = true;
              _this3.growthTween = null;
              return;
            }
            plantNode.setScale(0, 0, 0);
            _this3.growthTween = tween(plantNode).to(plant.growthDuration, {
              scale: _this3.initialPlantScale.clone()
            }, {
              easing: plant.growthEasing
            }).call(function () {
              _this3.growthTween = null;
              _this3.isFullyGrown = true;
            }).start();
          };
          if (skipGrowCooldown) {
            if (this.growthCooldownCallback) {
              this.unschedule(this.growthCooldownCallback);
              this.growthCooldownCallback = null;
            }
            grow();
            return;
          }
          this.growthCooldownCallback = grow;
          this.scheduleOnce(grow, (_this$plant$growthCoo = (_this$plant = this.plant) == null ? void 0 : _this$plant.growthCooldown) != null ? _this$plant$growthCoo : 0);
        };
        _proto.LaunchFlyingPlant = function LaunchFlyingPlant(collector, plantType, reservedAmount) {
          var _this$plant2,
            _ObjectPool$Instance,
            _this4 = this;
          var targetPoint = collector.collectionPoint;

          // Если полёт настроен неправильно, передаём ресурс напрямую.
          if (!targetPoint || !targetPoint.isValid) {
            this.DeliverPlant(collector, plantType, reservedAmount);
            return;
          }
          var startPoint = this.flightStartPoint && this.flightStartPoint.isValid ? this.flightStartPoint : (_this$plant2 = this.plant) == null ? void 0 : _this$plant2.node;
          var scene = this.node.scene;
          if (!startPoint || !startPoint.isValid || !scene) {
            this.DeliverPlant(collector, plantType, reservedAmount);
            return;
          }

          // Получаем объект из пула.
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingPlantType);
          if (!flyingObject) {
            console.error('GardenBed: не удалось получить FlyingObject из пула');
            this.DeliverPlant(collector, plantType, reservedAmount);
            return;
          }
          var flyingNode = flyingObject.node;

          // Перемещаем объект из пула в сцену.
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(startPoint.worldPosition);
          flyingNode.active = true;
          collector.StartProcessing();
          flyingObject.startFlight(startPoint, targetPoint, function () {
            if (!collector.isValid) {
              return;
            }
            try {
              _this4.DeliverPlant(collector, plantType, reservedAmount);
            } finally {
              collector.EndProcessing();
            }
          });
        };
        _proto.DeliverPlant = function DeliverPlant(collector, plantType, reservedAmount) {
          if (!collector.isValid) {
            return;
          }
          if (!collector.enabled) {
            if (reservedAmount > 0) {
              collector.ReleaseReservedCapacity(reservedAmount);
            }
            return;
          }
          if (reservedAmount > 0) {
            collector.CollectReserved(plantType, reservedAmount);
          } else {
            collector.Collect(plantType, 1);
          }
        };
        _proto.ReleasePendingReservation = function ReleasePendingReservation() {
          var _this$reservedCollect;
          if ((_this$reservedCollect = this.reservedCollector) != null && _this$reservedCollect.isValid && this.reservedAmount > 0) {
            this.reservedCollector.ReleaseReservedCapacity(this.reservedAmount);
          }
          this.reservedCollector = null;
          this.reservedAmount = 0;
        };
        _proto.EnableBushLock = function EnableBushLock() {
          if (!this.bushModel || !this.bushModel.isValid) {
            console.error('GardenBed: модель зарослей не назначена');
            return false;
          }
          this.bushModel.active = true;
          this.hasBushes = true;
          return true;
        };
        _proto.RemoveBushLock = function RemoveBushLock() {
          if (!this.hasBushes) {
            return;
          }
          if (this.bushModel && this.bushModel.isValid) {
            this.bushModel.active = false;
          }
          this.hasBushes = false;

          // Сообщаем Field, что грядка расчищена.
          this.events.emit(GardenBed.EVENT_BUSH_REMOVED, this);
        };
        _createClass(GardenBed, [{
          key: "IsReadyForHarvest",
          get: function get() {
            return this.hasPlant && this.isFullyGrown && !this.isHarvesting;
          }
        }]);
        return GardenBed;
      }(Component), _class3.EVENT_BUSH_REMOVED = 'bush-removed', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "plantSpawnPoint", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "flightStartPoint", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "bushModel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IAdditionalQuestCondition.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1bb6fqxK9RAm74/lzXtwxdr", "IAdditionalQuestCondition", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index.ts", ['cc', './decorator.ts', './pa.ts', './version.ts', './schema.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('paField', module.paField);
    }, function (module) {
      exports('PA', module.PA);
    }, function (module) {
      exports('SDK_VERSION', module.SDK_VERSION);
    }, function (module) {
      var _setter = {};
      _setter.FieldType = module.FieldType;
      _setter.PA_SCHEMA_VERSION = module.PA_SCHEMA_VERSION;
      _setter.makeFieldId = module.makeFieldId;
      _setter.shortUuid = module.shortUuid;
      exports(_setter);
    }],
    execute: function () {
      cclegacy._RF.push({}, "19aeauCn8ZEN6aRbYigAsxU", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IPlayableAnalytics.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2ffc47GG6NDjoeUz1JaJpGy", "IPlayableAnalytics", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Joystick.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, EventTarget, Node, Enum, Vec3, Vec2, CCInteger, UITransform, Size, UIOpacity, Input, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EventTarget = module.EventTarget;
      Node = module.Node;
      Enum = module.Enum;
      Vec3 = module.Vec3;
      Vec2 = module.Vec2;
      CCInteger = module.CCInteger;
      UITransform = module.UITransform;
      Size = module.Size;
      UIOpacity = module.UIOpacity;
      Input = module.Input;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "567f6nnG+NKyakkrj1pcZnr", "Joystick", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * 全局事件监听实例
       */
      var instance = exports('instance', new EventTarget());
      var SET_JOYSTICK_TYPE = exports('SET_JOYSTICK_TYPE', 'SET_JOYSTICK_TYPE');

      /**
       * 方向类型
       */
      var DirectionType = exports('DirectionType', /*#__PURE__*/function (DirectionType) {
        DirectionType[DirectionType["FOUR"] = 0] = "FOUR";
        DirectionType[DirectionType["EIGHT"] = 1] = "EIGHT";
        DirectionType[DirectionType["ALL"] = 2] = "ALL";
        return DirectionType;
      }({}));

      /**
       * 速度类型
       */
      var SpeedType = exports('SpeedType', /*#__PURE__*/function (SpeedType) {
        SpeedType[SpeedType["STOP"] = 0] = "STOP";
        SpeedType[SpeedType["NORMAL"] = 1] = "NORMAL";
        SpeedType[SpeedType["FAST"] = 2] = "FAST";
        return SpeedType;
      }({}));

      /**
       * 摇杆类型
       */
      var JoystickType = exports('JoystickType', /*#__PURE__*/function (JoystickType) {
        JoystickType[JoystickType["FIXED"] = 0] = "FIXED";
        JoystickType[JoystickType["FOLLOW"] = 1] = "FOLLOW";
        return JoystickType;
      }({}));
      /**
       * 摇杆类
       */
      var Joystick = exports('Joystick', (_dec = ccclass('Joystick'), _dec2 = property({
        type: Node,
        displayName: 'Dot',
        tooltip: '摇杆操纵点'
      }), _dec3 = property({
        type: Node,
        displayName: 'Ring',
        tooltip: '摇杆背景节点'
      }), _dec4 = property({
        type: Node,
        displayName: 'Joystick Background',
        tooltip: '摇杆背景节点'
      }), _dec5 = property({
        type: Enum(JoystickType),
        displayName: 'Touch Type',
        tooltip: '触摸类型'
      }), _dec6 = property({
        type: Enum(DirectionType),
        displayName: 'Direction Type',
        tooltip: '方向类型'
      }), _dec7 = property({
        type: Vec3,
        tooltip: '摇杆所在位置'
      }), _dec8 = property({
        type: Vec2,
        tooltip: '触摸位置'
      }), _dec9 = property({
        type: CCInteger,
        displayName: 'Ring Radius',
        tooltip: '半径'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Joystick, _Component);
        function Joystick() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "dot", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "ring", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "background", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "joystickType", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "directionType", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_stickPos", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_touchLocation", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "radius", _descriptor8, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = Joystick.prototype;
        _proto.onLoad = function onLoad() {
          var _this$background;
          if (!this.dot) {
            console.warn('Joystick Dot is null!');
            return;
          }
          if (!this.ring) {
            console.warn('Joystick Ring is null!');
            return;
          }
          var uiTransform = this.ring.getComponent(UITransform);
          var size = this.radius * 2;
          var ringSize = new Size(size, size);
          uiTransform == null || uiTransform.setContentSize(ringSize);
          //this.ring.getChildByName('bg')!.getComponent(UITransform)?.setContentSize(ringSize);
          (_this$background = this.background) == null || (_this$background = _this$background.getComponent(UITransform)) == null || _this$background.setContentSize(ringSize);
          this._initTouchEvent();
          // hide joystick when follow
          var uiOpacity = this.node.getComponent(UIOpacity);
          if (this.joystickType === JoystickType.FOLLOW && uiOpacity) {
            uiOpacity.opacity = 0;
          }
        }

        /**
         * 启用时
         */;
        _proto.onEnable = function onEnable() {
          instance.on(SET_JOYSTICK_TYPE, this._onSetJoystickType, this);
        }

        /**
         * 禁用时
         */;
        _proto.onDisable = function onDisable() {
          instance.off(SET_JOYSTICK_TYPE, this._onSetJoystickType, this);
        }

        /**
         * 改变摇杆类型
         * @param type
         */;
        _proto._onSetJoystickType = function _onSetJoystickType(type) {
          this.joystickType = type;
          var uiOpacity = this.node.getComponent(UIOpacity);
          if (uiOpacity) {
            uiOpacity.opacity = type === JoystickType.FIXED ? 255 : 0;
          }
        }

        /**
         * 初始化触摸事件
         */;
        _proto._initTouchEvent = function _initTouchEvent() {
          // set the size of joystick node to control scale
          this.node.on(Input.EventType.TOUCH_START, this._touchStartEvent, this);
          this.node.on(Input.EventType.TOUCH_MOVE, this._touchMoveEvent, this);
          this.node.on(Input.EventType.TOUCH_END, this._touchEndEvent, this);
          this.node.on(Input.EventType.TOUCH_CANCEL, this._touchEndEvent, this);
        }

        /**
         * 触摸开始回调函数
         * @param event
         */;
        _proto._touchStartEvent = function _touchStartEvent(event) {
          if (!this.ring || !this.dot) return;
          instance.emit(Input.EventType.TOUCH_START, event);
          var touchPos = this.GetLocalTouchPosition(event);
          if (this.joystickType === JoystickType.FIXED) {
            this._stickPos = this.ring.getPosition().clone();
            var moveVec = touchPos.subtract(this.ring.getPosition());
            var distance = moveVec.length();
            if (this.radius > distance) {
              this.dot.setPosition(moveVec);
            }
          } else if (this.joystickType === JoystickType.FOLLOW) {
            this._stickPos = touchPos.clone();
            var uiOpacity = this.node.getComponent(UIOpacity);
            if (uiOpacity) {
              uiOpacity.opacity = 255;
            }
            this.ring.setPosition(touchPos);
            this.dot.setPosition(new Vec3());
          }
        }

        /**
         * 触摸移动回调函数
         * @param event
         */;
        _proto._touchMoveEvent = function _touchMoveEvent(event) {
          if (!this.dot || !this.ring) return;
          var touchPos = this.GetLocalTouchPosition(event);
          var moveVec = touchPos.subtract(this.ring.getPosition());
          var distance = moveVec.length();
          var speedType = SpeedType.NORMAL;
          if (distance <= this.radius) {
            this.dot.setPosition(moveVec);
          } else {
            this.dot.setPosition(moveVec.clone().normalize().multiplyScalar(this.radius));
            speedType = SpeedType.FAST;
          }
          instance.emit(Input.EventType.TOUCH_MOVE, event, {
            speedType: speedType,
            moveVec: moveVec.normalize()
          });
        }

        /**
         * 触摸结束回调函数
         * @param event
         */;
        _proto._touchEndEvent = function _touchEndEvent(event) {
          if (!this.dot || !this.ring) return;
          this.dot.setPosition(new Vec3());
          if (this.joystickType === JoystickType.FOLLOW) {
            this.node.getComponent(UIOpacity).opacity = 0;
          }
          instance.emit(Input.EventType.TOUCH_END, event, {
            speedType: SpeedType.STOP
          });
        };
        _proto.GetLocalTouchPosition = function GetLocalTouchPosition(event) {
          var _this$ring;
          var location = event.getUILocation();
          var parent = (_this$ring = this.ring) == null ? void 0 : _this$ring.parent;
          var uiTransform = parent == null ? void 0 : parent.getComponent(UITransform);
          if (!uiTransform) {
            return new Vec3(location.x, location.y, 0);
          }
          return uiTransform.convertToNodeSpaceAR(new Vec3(location.x, location.y, 0));
        };
        return Joystick;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "dot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "ring", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "background", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "joystickType", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return JoystickType.FIXED;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "directionType", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return DirectionType.ALL;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "_stickPos", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Vec3();
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "_touchLocation", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Vec2();
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "radius", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JoystickInput.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './Joystick.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Input, Component, Player, Joystick, instance;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Input = module.Input;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      Joystick = module.Joystick;
      instance = module.instance;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "23ea6yMwCVB/K0TZB1WIhf6", "JoystickInput", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var JoystickInput = exports('JoystickInput', (_dec = ccclass('JoystickInput'), _dec2 = property({
        type: Player,
        tooltip: 'Игрок, которым управляет джойстик'
      }), _dec3 = property({
        type: Joystick,
        tooltip: 'Используемый джойстик'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(JoystickInput, _Component);
        function JoystickInput() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "joystick", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = JoystickInput.prototype;
        _proto.onEnable = function onEnable() {
          if (!this.player || !this.joystick) {
            console.error('[JoystickInput] Player or Joystick is not assigned!');
            return;
          }
          instance.on(Input.EventType.TOUCH_MOVE, this.OnJoystickMove, this);
          instance.on(Input.EventType.TOUCH_END, this.OnJoystickEnd, this);
        };
        _proto.onDisable = function onDisable() {
          instance.off(Input.EventType.TOUCH_MOVE, this.OnJoystickMove, this);
          instance.off(Input.EventType.TOUCH_END, this.OnJoystickEnd, this);
        };
        _proto.OnJoystickMove = function OnJoystickMove(event, data) {
          if (!this.player || !this.player.isValid || !(data != null && data.moveVec)) {
            return;
          }
          this.player.movementComponent.setDirection(data.moveVec.x, data.moveVec.y);
        };
        _proto.OnJoystickEnd = function OnJoystickEnd() {
          if (!this.player || !this.player.isValid) {
            return;
          }
          this.player.movementComponent.setDirection(0, 0);
        };
        return JoystickInput;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "joystick", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/KeyboardInput.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, input, Input, KeyCode, Component, Player;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      input = module.input;
      Input = module.Input;
      KeyCode = module.KeyCode;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "3158etSv9xB/L9ZqqpE7LN2", "KeyboardInput", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var KeyboardInput = exports('KeyboardInput', (_dec = ccclass('KeyboardInput'), _dec2 = property(Player), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(KeyboardInput, _Component);
        function KeyboardInput() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _this.pressedKeys = new Set();
          return _this;
        }
        var _proto = KeyboardInput.prototype;
        _proto.onEnable = function onEnable() {
          input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
          input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
        };
        _proto.onDisable = function onDisable() {
          input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
          input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
          this.pressedKeys.clear();
          this.sendDirection();
        };
        _proto.onKeyDown = function onKeyDown(event) {
          this.pressedKeys.add(event.keyCode);
          this.sendDirection();
        };
        _proto.onKeyUp = function onKeyUp(event) {
          this.pressedKeys["delete"](event.keyCode);
          this.sendDirection();
        };
        _proto.sendDirection = function sendDirection() {
          var _this$player;
          var x = 0;
          var z = 0;
          if (this.pressedKeys.has(KeyCode.KEY_A)) x -= 1;
          if (this.pressedKeys.has(KeyCode.KEY_D)) x += 1;
          if (this.pressedKeys.has(KeyCode.KEY_W)) z += 1;
          if (this.pressedKeys.has(KeyCode.KEY_S)) z -= 1;
          (_this$player = this.player) == null || _this$player.movementComponent.setDirection(x, z);
        };
        return KeyboardInput;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./DebugAnalytics.ts', './IPlayableAnalytics.ts', './PlayableAnalytics.ts', './GameBootstrapper.ts', './Collector.ts', './Joystick.ts', './JoystickInput.ts', './KeyboardInput.ts', './BuyZone.ts', './BuyerComponent.ts', './BuyerQueueComponent.ts', './CashRegisterComponent.ts', './FlyingObject.ts', './PlantShopComponent.ts', './Field.ts', './FieldStorage.ts', './FieldUpgrade.ts', './GardenBed.ts', './Plant.ts', './PlantType.ts', './SlowZoneComponent.ts', './WorldStorageView.ts', './PlantWorker.ts', './StorageWorker.ts', './BackpackComponent.ts', './BackpackStorageView.ts', './CameraFollower.ts', './Player.ts', './PlayerAnimationComponent.ts', './PlayerCharacterState.ts', './PlayerMovementComponent.ts', './PlayerState.ts', './CharacterTypeCondition.ts', './IAdditionalQuestCondition.ts', './ButtonQuest.ts', './DestinationQuest.ts', './FieldProcessingQuest.ts', './PurchaseQuest.ts', './Quest.ts', './QuestDebug.ts', './QuestManager.ts', './QuestTargetLine.ts', './QuestView.ts', './ResourceQuest.ts', './ResourceQuestType.ts', './SellQuest.ts', './BackpackUI.ts', './CharacterSwapButton.ts', './ObjectPool.ts', './PoolItemData.ts', './PoolItemType.ts', './PhysicsDebug.ts', './TriggerTest.ts', './decorator.ts', './index.ts', './pa.ts', './schema.ts', './version.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/ObjectPool.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FlyingObject.ts', './PoolItemData.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, instantiate, Component, FlyingObject, PoolItemData, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      instantiate = module.instantiate;
      Component = module.Component;
    }, function (module) {
      FlyingObject = module.FlyingObject;
    }, function (module) {
      PoolItemData = module.PoolItemData;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor, _class3;
      cclegacy._RF.push({}, "c328eIuHkpBUpQO4nSewSfK", "ObjectPool", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ObjectPool = exports('ObjectPool', (_dec = ccclass('ObjectPool'), _dec2 = property({
        type: [PoolItemData],
        tooltip: 'Настройки объектов для пула'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ObjectPool, _Component);
        function ObjectPool() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "poolItems", _descriptor, _assertThisInitialized(_this));
          _this.pools = new Map();
          _this.poolData = new Map();
          _this.isInitialized = false;
          return _this;
        }
        var _proto = ObjectPool.prototype;
        _proto.onLoad = function onLoad() {
          if (ObjectPool.Instance && ObjectPool.Instance !== this) {
            console.warn('[ObjectPool] Another instance already exists!');
            return;
          }
          ObjectPool.Instance = this;
        }

        /**
         * Инициализирует очереди и создаёт начальное количество объектов.
         */;
        _proto.Init = function Init() {
          if (this.isInitialized) {
            console.warn('[ObjectPool] Already initialized!');
            return;
          }
          this.isInitialized = true;
          for (var _iterator = _createForOfIteratorHelperLoose(this.poolItems), _step; !(_step = _iterator()).done;) {
            var item = _step.value;
            if (!item.ObjectPrefab) {
              console.error("[ObjectPool] Prefab is not assigned for type " + PoolItemType[item.Type] + "!");
              continue;
            }
            if (this.pools.has(item.Type)) {
              console.warn("[ObjectPool] Duplicate pool type: " + PoolItemType[item.Type] + "!");
              continue;
            }
            this.pools.set(item.Type, []);
            this.poolData.set(item.Type, item);
            var amount = Math.max(0, Math.floor(item.InitializationAmount));
            for (var i = 0; i < amount; i++) {
              var flyingObject = this.CreateObject(item.Type);
              if (flyingObject) {
                this.Enqueue(item.Type, flyingObject);
              }
            }
          }
          console.log('[ObjectPool] Initialized!');
        }

        /**
         * Получает объект из очереди.
         * Если очередь пуста, создаёт новый объект.
         */;
        _proto.Dequeue = function Dequeue(type) {
          var pool = this.pools.get(type);
          if (!pool) {
            console.error("[ObjectPool] Pool for type " + PoolItemType[type] + " does not exist!");
            return null;
          }
          while (pool.length > 0) {
            var flyingObject = pool.shift();
            if (flyingObject.isValid && flyingObject.node.isValid) {
              return flyingObject;
            }
          }
          return this.CreateObject(type);
        }

        /**
         * Возвращает объект в соответствующую очередь.
         */;
        _proto.Enqueue = function Enqueue(type, flyingObject) {
          var pool = this.pools.get(type);
          if (!pool) {
            console.error("[ObjectPool] Pool for type " + PoolItemType[type] + " does not exist!");
            return;
          }
          if (!flyingObject.isValid || !flyingObject.node.isValid) {
            return;
          }
          flyingObject.node.active = false;
          flyingObject.node.setParent(this.node);
          if (pool.some(function (item) {
            return item === flyingObject;
          })) {
            return;
          }
          pool.push(flyingObject);
        }

        /**
         * Создаёт новый объект указанного типа.
         */;
        _proto.CreateObject = function CreateObject(type) {
          var _this2 = this;
          var data = this.poolData.get(type);
          if (!(data != null && data.ObjectPrefab)) {
            console.error("[ObjectPool] Cannot create object for type " + PoolItemType[type] + "!");
            return null;
          }
          var node = instantiate(data.ObjectPrefab);
          node.setParent(this.node);
          node.active = false;
          var flyingObject = node.getComponent(FlyingObject);
          if (!flyingObject) {
            console.error("[ObjectPool] Prefab for type " + PoolItemType[type] + " does not contain FlyingObject component!");
            node.destroy();
            return null;
          }
          flyingObject.SetPoolReturnCallback(function (object) {
            _this2.Enqueue(type, object);
          });
          return flyingObject;
        };
        _proto.onDestroy = function onDestroy() {
          if (ObjectPool.Instance === this) {
            ObjectPool.Instance = null;
          }
        };
        return ObjectPool;
      }(Component), _class3.Instance = null, _class3), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "poolItems", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/pa.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "33c6d3Ma15Nk5yegP6ET93z", "pa", undefined);
      // AUTO-GENERATED from packages/sdk/src/ — do not edit here.
      // Source and rationale: packages/sdk/scripts/build-cocos.mjs
      /**
       * `PA.*` — the API your game code calls.
       *
       * The real implementation lives in `runtime/pa-runtime.js`, which is embedded in
       * the playable and assigns `window.PA` before your game's entry runs. This module
       * is only a thin, typed facade: it forwards to `window.PA` when present, and
       * degrades to safe no-ops when it is not.
       *
       * Why both exist: a game running outside a playable (in the Cocos Editor, or as a
       * plain web build) has no `window.PA`. A call like `PA.ctaClick()` there must not
       * throw — otherwise a single `@paField` would make the game unplayable outside the
       * platform, which is exactly what the design promises never happens.
       *
       * Which lifecycle calls are required:
       *
       * | Call | Direction | Required? |
       * |---|---|---|
       * | `PA.gameEnd()` | game → network | Required on networks that have an "end" signal (Mintegral, Bigo, Vungle): call it when a round ends, or the network never records the end. A no-op everywhere else. |
       * | `PA.gameRetry()` | game → network | Optional: only if your game offers a replay (Mintegral). |
       * | `PA.gameStart(cb)` | network → game | Optional: register only if you react to the playable starting. |
       * | `PA.gameClose(cb)` | network → game | Optional: registers a cleanup callback. It does NOT end the ad. |
       *
       * `ready` has no API: the runtime reports it automatically after the first scene
       * launches.
       */

      /**
       * Log signature for this platform, kept in one place so every line the SDK prints
       * is identifiable in the console. Rebrand here.
       */
      var SIGNATURE = '[AdsCraft]';

      /** Print a line tagged with the platform signature. */
      var log = function log(message) {
        console.log(SIGNATURE + ' ' + message);
      };
      var w = function w() {
        var _PA;
        return (_PA = globalThis.PA) != null ? _PA : {};
      };
      var PA = exports('PA', {
        /** `'Unity' | 'Google' | …`. Outside a playable it returns `'none'`. */
        get channel() {
          var _ref;
          return (_ref = w().channel) != null ? _ref : 'none';
        },
        /** Read config directly. Outside a playable it always returns `fallback`. */get: function get(fieldId, fallback) {
          var g = w();
          return typeof g.get === 'function' ? g.get(fieldId, fallback) : fallback;
        },
        /**
         * Trigger the current network's CTA.
         *
         * Replaces the per-network `redirectStore()` that each network used to define in
         * its `injectOptions`: the game calls one function, and the SDK maps it by
         * `PA.channel`. The mapping lives in `packages/channels`.
         */
        ctaClick: function ctaClick() {
          var g = w();
          if (typeof g.ctaClick === 'function') {
            g.ctaClick();
            log('Successfully redirect to store');
          }
        },
        /**
         * Report that a round ended (win or lose).
         *
         * The runtime cannot detect this — only your game knows when a round is over —
         * so **your game must call it**. Only networks that declare an end signal react:
         * Mintegral (`window.gameEnd`), Bigo (`BGY_MRAID.gameEnd`), Vungle
         * (`parent.postMessage("complete")`). On those, skipping this call means the
         * network never records the end. On every other network it is a safe no-op.
         *
         * No arguments: the networks do not use a win/lose result.
         */
        gameEnd: function gameEnd() {
          var g = w();
          if (typeof g.gameEnd === 'function') {
            g.gameEnd();
            log('gameEnd sent: round over');
          }
        },
        /**
         * Report that the player chose to replay.
         *
         * Same mechanism as `PA.gameEnd()`: it only does something on networks that
         * declare a retry signal (Mintegral). A no-op everywhere else. Optional — only
         * call it if your game actually offers a replay.
         */
        gameRetry: function gameRetry() {
          var g = w();
          if (typeof g.gameRetry === 'function') {
            g.gameRetry();
            log('gameRetry sent: replay');
          }
        },
        /**
         * Register a callback for when the network tells the playable it has started
         * (network → game; Mintegral calls `window.gameStart`).
         *
         * This is NOT the global `window.gameStart` itself — it is where your game hooks
         * its own logic (start a timer, play music). If the network fired before you
         * registered, the callback runs immediately on registration. Outside a playable,
         * or on networks without this signal, the callback never runs — registering is
         * still safe.
         */
        gameStart: function gameStart(cb) {
          var g = w();
          if (typeof g.gameStart === 'function') {
            g.gameStart(function () {
              log('gameStart received: playable started');
              cb();
            });
          }
        },
        /**
         * Register a callback for when the network tells the playable it is closing
         * (network → game; Mintegral calls `window.gameClose`).
         *
         * This is a **cleanup hook, not a way to end the ad**: you do not call it to
         * finish a round — the network calls into the playable. Use it for things the
         * runtime does not already handle (a game-specific timer, canceling a request,
         * …). The runtime already pauses the game and mutes audio when the ad is hidden,
         * so most games register nothing here.
         *
         * Registering is entirely optional: never registering runs nothing extra and
         * breaks nothing — the network's close sequence still completes. Outside a
         * playable, or on networks without this signal, the callback never runs.
         */
        gameClose: function gameClose(cb) {
          var g = w();
          if (typeof g.gameClose === 'function') {
            g.gameClose(function () {
              log('gameClose received: playable closing');
              cb();
            });
          }
        }
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PhysicsDebug.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, PhysicsSystem, Component;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      PhysicsSystem = module.PhysicsSystem;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "8426dCcgGFC2J0RHONyaxCx", "PhysicsDebug", undefined);
      var ccclass = _decorator.ccclass;
      var PhysicsDebug = exports('PhysicsDebug', (_dec = ccclass("PhysicsDebug"), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PhysicsDebug, _Component);
        function PhysicsDebug() {
          return _Component.apply(this, arguments) || this;
        }
        var _proto = PhysicsDebug.prototype;
        _proto.start = function start() {
          console.log("3D Physics enabled:", PhysicsSystem.instance.enable);
        };
        return PhysicsDebug;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Plant.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlantType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Enum, Component, PlantType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
      Component = module.Component;
    }, function (module) {
      PlantType = module.PlantType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "44a05bkhMtOVL4UwZeiIEKg", "Plant", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Plant = exports('Plant', (_dec = ccclass('Plant'), _dec2 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растения'
      }), _dec3 = property({
        tooltip: 'Время восстановления растения в секундах',
        min: 0
      }), _dec4 = property({
        tooltip: 'Длительность анимации роста в секундах',
        min: 0.01
      }), _dec5 = property({
        tooltip: 'Easing анимации роста, например backOut или sineOut'
      }), _dec6 = property({
        tooltip: 'Длительность анимации сбора в секундах',
        min: 0.01
      }), _dec7 = property({
        tooltip: 'Easing анимации сбора, например sineIn'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Plant, _Component);
        function Plant() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "plantType", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "growthCooldown", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "growthDuration", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "growthEasing", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "harvestDuration", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "harvestEasing", _descriptor6, _assertThisInitialized(_this));
          return _this;
        }
        return Plant;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "growthCooldown", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "growthDuration", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.5;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "growthEasing", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'backOut';
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "harvestDuration", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.25;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "harvestEasing", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'sineIn';
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlantShopComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlantType.ts', './Collector.ts', './WorldStorageView.ts', './CashRegisterComponent.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Enum, BoxCollider, Node, Component, PlantType, Collector, WorldStorageView, CashRegisterComponent, ObjectPool, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
      BoxCollider = module.BoxCollider;
      Node = module.Node;
      Component = module.Component;
    }, function (module) {
      PlantType = module.PlantType;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      WorldStorageView = module.WorldStorageView;
    }, function (module) {
      CashRegisterComponent = module.CashRegisterComponent;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _class3;
      cclegacy._RF.push({}, "21b53Q8yo9H45Fc/ox+gB8t", "PlantShopComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PlantShopComponent = exports('PlantShopComponent', (_dec = ccclass('PlantShopComponent'), _dec2 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растения, которое принимает прилавок'
      }), _dec3 = property({
        type: BoxCollider,
        tooltip: 'Триггерная зона прилавка'
      }), _dec4 = property({
        tooltip: 'Скорость передачи ресурсов в секунду',
        min: 0.1
      }), _dec5 = property({
        tooltip: 'Точка, куда прилетают ресурсы над прилавком',
        type: Node
      }), _dec6 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта ресурса в пуле'
      }), _dec7 = property({
        type: WorldStorageView
      }), _dec8 = property({
        type: CashRegisterComponent
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlantShopComponent, _Component);
        function PlantShopComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "plantType", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "triggerCollider", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantsPerSecond", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flightTargetPoint", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingResourceType", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "storageView", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "cashRegister", _descriptor7, _assertThisInitialized(_this));
          _this.storedAmount = 0;
          _this.collectors = new Map();
          return _this;
        }
        var _proto = PlantShopComponent.prototype;
        _proto.onLoad = function onLoad() {
          if (!this.triggerCollider) {
            this.triggerCollider = this.getComponent(BoxCollider);
          }
          if (!this.triggerCollider) {
            console.error('PlantShopComponent: Trigger BoxCollider отсутствует');
            return;
          }
          this.triggerCollider.on('onTriggerEnter', this.onTriggerEnter, this);
          this.triggerCollider.on('onTriggerExit', this.onTriggerExit, this);
          this.triggerCollider.on('onTriggerStay', this.OnTriggerStay, this);
        };
        _proto.onDestroy = function onDestroy() {
          if (!this.triggerCollider) {
            return;
          }
          this.triggerCollider.off('onTriggerEnter', this.onTriggerEnter, this);
          this.triggerCollider.off('onTriggerExit', this.onTriggerExit, this);
          this.triggerCollider.off('onTriggerStay', this.OnTriggerStay, this);
          this.collectors.clear();
        };
        _proto.OnTriggerStay = function OnTriggerStay(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector || !collector.enabled) {
            return;
          }
          if (this.collectors.has(collector)) {
            return;
          }
          this.collectors.set(collector, {
            transferAccumulator: 0,
            requestPending: false
          });
          console.log('[PlantShop] Collector detected!');
        };
        _proto.onTriggerEnter = function onTriggerEnter(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector || !collector.enabled) {
            return;
          }
          if (this.collectors.has(collector)) {
            return;
          }
          this.collectors.set(collector, {
            transferAccumulator: 0,
            requestPending: false
          });
        };
        _proto.onTriggerExit = function onTriggerExit(event) {
          var collector = event.otherCollider.node.getComponent(Collector);
          if (!collector) {
            return;
          }
          this.collectors["delete"](collector);
        };
        _proto.update = function update(deltaTime) {
          var _this2 = this;
          var _loop = function _loop() {
              var _step$value = _step.value,
                collector = _step$value[0],
                state = _step$value[1];
              if (!collector.isValid || !collector.enabled || !collector.node.activeInHierarchy) {
                _this2.collectors["delete"](collector);
                return 0; // continue
              }

              // Не отправляем новый запрос, пока предыдущий не завершён.
              if (state.requestPending) {
                return 0; // continue
              }

              state.transferAccumulator += _this2.plantsPerSecond * deltaTime;
              var amountToTransfer = Math.floor(state.transferAccumulator);
              if (amountToTransfer <= 0) {
                return 0; // continue
              }

              state.requestPending = true;
              collector.TryGetFromCollector(_this2.plantType, amountToTransfer, function (success) {
                if (!_this2.isValid) {
                  return;
                }

                // Проверяем, что коллектор всё ещё зарегистрирован.
                if (_this2.collectors.get(collector) !== state) {
                  return;
                }
                state.requestPending = false;

                // Если ресурсов недостаточно, сбрасываем накопитель.
                if (!success) {
                  state.transferAccumulator = 0;
                  return;
                }

                // Вычитаем только успешно переданное количество.
                state.transferAccumulator = Math.max(0, state.transferAccumulator - amountToTransfer);
                for (var i = 0; i < amountToTransfer; i++) {
                  _this2.launchResource(collector.collectionPoint);
                }
              });
            },
            _ret;
          for (var _iterator = _createForOfIteratorHelperLoose(this.collectors), _step; !(_step = _iterator()).done;) {
            _ret = _loop();
            if (_ret === 0) continue;
          }
        };
        _proto.launchResource = function launchResource(startPoint) {
          var _ObjectPool$Instance,
            _this3 = this;
          // Если полёт не настроен, ресурс всё равно не теряется.
          if (!startPoint || !startPoint.isValid || !this.flightTargetPoint || !this.flightTargetPoint.isValid) {
            this.storedAmount++;
            this.updateStorageView();
            return;
          }
          var scene = this.node.scene;
          if (!scene) {
            this.storedAmount++;
            this.updateStorageView();
            return;
          }
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingResourceType);
          if (!flyingObject) {
            this.storedAmount++;
            this.updateStorageView();
            return;
          }
          var flyingNode = flyingObject.node;
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(startPoint.worldPosition);
          flyingNode.active = true;
          flyingObject.startFlight(startPoint, this.flightTargetPoint, function () {
            if (_this3.isValid) {
              _this3.storedAmount++;
              _this3.updateStorageView();
            }
          });
        };
        _proto.updateStorageView = function updateStorageView() {
          if (!this.storageView) {
            return;
          }
          this.storageView.SetValue(this.storedAmount);
        }

        /**
         * Пытается забрать одну единицу товара с прилавка.
         * Возвращает true, если товар успешно забран.
         */;
        _proto.TryTakeOneForBuyer = function TryTakeOneForBuyer() {
          if (this.storedAmount <= 0) {
            return false;
          }
          this.storedAmount--;
          this.updateStorageView();
          return true;
        };
        return PlantShopComponent;
      }(Component), _class3.EVENT_ITEM_SOLD = 'item-sold', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "triggerCollider", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "plantsPerSecond", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "flightTargetPoint", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "flyingResourceType", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "storageView", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "cashRegister", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlantType.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "562884hLQhAGaggQGmL3vTr", "PlantType", undefined);
      var PlantType = exports('PlantType', /*#__PURE__*/function (PlantType) {
        PlantType[PlantType["Flowers"] = 0] = "Flowers";
        PlantType[PlantType["Mushrooms"] = 1] = "Mushrooms";
        PlantType[PlantType["Berries"] = 2] = "Berries";
        return PlantType;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlantWorker.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Field.ts', './FieldStorage.ts', './Collector.ts', './PlantType.ts', './ObjectPool.ts', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, RigidBody, Node, Enum, Vec3, Quat, Component, Field, FieldStorage, Collector, PlantType, ObjectPool, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      RigidBody = module.RigidBody;
      Node = module.Node;
      Enum = module.Enum;
      Vec3 = module.Vec3;
      Quat = module.Quat;
      Component = module.Component;
    }, function (module) {
      Field = module.Field;
    }, function (module) {
      FieldStorage = module.FieldStorage;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      PlantType = module.PlantType;
    }, function (module) {
      ObjectPool = module.ObjectPool;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11;
      cclegacy._RF.push({}, "69352lFAPZPvbnbZE09kjms", "PlantWorker", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PlantWorker = exports('PlantWorker', (_dec = ccclass('PlantWorker'), _dec2 = property({
        type: Field,
        tooltip: 'Поле, на котором работает сотрудник'
      }), _dec3 = property({
        type: Collector,
        tooltip: 'Коллектор сотрудника'
      }), _dec4 = property({
        type: FieldStorage,
        tooltip: 'Склад для хранения растений'
      }), _dec5 = property({
        type: RigidBody,
        tooltip: 'Kinematic Rigidbody сотрудника'
      }), _dec6 = property({
        tooltip: 'Скорость передвижения'
      }), _dec7 = property({
        tooltip: 'Скорость поворота в градусах в секунду'
      }), _dec8 = property({
        tooltip: 'Максимальное количество растений'
      }), _dec9 = property({
        tooltip: 'Интервал повторного поиска готовых растений',
        min: 0.1
      }), _dec10 = property({
        type: Node,
        tooltip: 'Точка входа на поле'
      }), _dec11 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта в пуле'
      }), _dec12 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растения, которое собирает сотрудник'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlantWorker, _Component);
        function PlantWorker() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "field", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collector", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldStorage", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rigidBody", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moveSpeed", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxPlants", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "searchInterval", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldEntryPoint", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingObjectType", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantType", _descriptor11, _assertThisInitialized(_this));
          _this.storedPlants = 0;
          _this.targetPosition = null;
          _this.onMoveComplete = null;
          _this.currentGardenBed = null;
          _this.searchTimer = 0;
          _this.movementDirection = new Vec3();
          _this.currentPosition = new Vec3();
          _this.nextPosition = new Vec3();
          _this.targetRotation = new Quat();
          _this.initialWorldY = 0;
          return _this;
        }
        var _proto = PlantWorker.prototype;
        _proto.start = function start() {
          this.initialWorldY = this.node.worldPosition.y;
          if (this.collector) {
            this.collector.acceptedPlantType = this.plantType;
            this.collector.enabled = true;
          }
          if (!this.rigidBody) {
            console.error('[PlantWorker] Rigidbody is not assigned!');
            return;
          }
          if (!this.collector) {
            console.error('[PlantWorker] Collector is not assigned!');
            return;
          }
          if (!this.field) {
            console.error('[PlantWorker] Field is not assigned!');
            return;
          }
          if (!this.fieldEntryPoint) {
            console.error('[PlantWorker] Field entry point is not assigned!');
            return;
          }
          this.GoToFieldEntry();
        };
        _proto.update = function update(deltaTime) {
          if (this.currentGardenBed && !this.currentGardenBed.IsReadyForHarvest) {
            this.CancelCurrentTarget();
            this.FindNextGardenBed();
          }
          if (this.targetPosition) {
            this.UpdateMovement(deltaTime);
            return;
          }
          if (!this.currentGardenBed) {
            this.searchTimer -= deltaTime;
            if (this.searchTimer <= 0) {
              this.FindNextGardenBed();
            }
          }
        }

        /**
         * Перемещает сотрудника к указанной мировой позиции.
         */;
        _proto.MoveTo = function MoveTo(targetPosition, onComplete) {
          this.targetPosition = new Vec3(targetPosition.x, this.initialWorldY, targetPosition.z);
          this.onMoveComplete = onComplete != null ? onComplete : null;
        };
        _proto.GoToFieldEntry = function GoToFieldEntry(onComplete) {
          var _this2 = this;
          if (!this.fieldEntryPoint) {
            return;
          }
          this.currentGardenBed = null;
          this.MoveTo(this.fieldEntryPoint.worldPosition, onComplete != null ? onComplete : function () {
            return _this2.FindNextGardenBed();
          });
        }

        /**
         * Ищет ближайшую грядку с готовым растением.
         */;
        _proto.FindNearestReadyGardenBed = function FindNearestReadyGardenBed() {
          if (!this.field) {
            return null;
          }
          var nearestBed = null;
          var nearestDistance = Infinity;
          for (var _iterator = _createForOfIteratorHelperLoose(this.field.gardenBeds), _step; !(_step = _iterator()).done;) {
            var gardenBed = _step.value;
            if (!gardenBed || !gardenBed.isValid || !gardenBed.IsReadyForHarvest) {
              continue;
            }
            var distance = Vec3.distance(this.node.worldPosition, gardenBed.node.worldPosition);
            if (distance < nearestDistance) {
              nearestDistance = distance;
              nearestBed = gardenBed;
            }
          }
          return nearestBed;
        }

        /**
         * Выбирает ближайшую доступную грядку и отправляет сотрудника к ней.
         */;
        _proto.FindNextGardenBed = function FindNextGardenBed() {
          var _this3 = this;
          if (!this.field || !this.collector || !this.collector.enabled) {
            return;
          }
          var gardenBed = this.FindNearestReadyGardenBed();
          if (!gardenBed) {
            this.currentGardenBed = null;
            this.targetPosition = null;
            this.onMoveComplete = null;
            this.searchTimer = this.searchInterval;
            return;
          }
          this.currentGardenBed = gardenBed;
          this.MoveTo(gardenBed.node.worldPosition, function () {
            _this3.OnArrivedAtGardenBed(gardenBed);
          });
        }

        /**
         * Проверяет готовность грядки после прибытия сотрудника.
         */;
        _proto.OnArrivedAtGardenBed = function OnArrivedAtGardenBed(gardenBed) {
          if (!gardenBed.isValid || !gardenBed.IsReadyForHarvest || !this.collector || !this.collector.enabled) {
            this.currentGardenBed = null;
            this.searchTimer = 0;
            return;
          }

          // Запускаем сбор растения.
          gardenBed.CollectPlant(this.collector);

          // Если растение больше не готово, сбор начался.
          if (!gardenBed.IsReadyForHarvest) {
            return;
          }

          // На случай, если сбор не начался.
          this.currentGardenBed = null;
          this.searchTimer = this.searchInterval;
        }

        /**
         * Сбрасывает текущую цель, если растение было собрано другим сборщиком.
         */;
        _proto.CancelCurrentTarget = function CancelCurrentTarget() {
          this.currentGardenBed = null;
          this.targetPosition = null;
          this.onMoveComplete = null;
          this.searchTimer = 0;
        }

        /**
         * Обновляет движение и поворот сотрудника.
         */;
        _proto.UpdateMovement = function UpdateMovement(deltaTime) {
          if (!this.targetPosition) {
            return;
          }
          this.node.getWorldPosition(this.currentPosition);
          this.movementDirection.set(this.targetPosition.x - this.currentPosition.x, 0, this.targetPosition.z - this.currentPosition.z);
          var distance = this.movementDirection.length();
          if (distance <= 0.05) {
            this.FinishMovement();
            return;
          }
          this.movementDirection.normalize();

          // Поворот в направлении движения.
          var targetYaw = Math.atan2(this.movementDirection.x, this.movementDirection.z) * 180 / Math.PI;
          var currentEuler = this.node.eulerAngles;
          var angleDifference = targetYaw - currentEuler.y;
          while (angleDifference > 180) {
            angleDifference -= 360;
          }
          while (angleDifference < -180) {
            angleDifference += 360;
          }
          var rotationStep = this.rotationSpeed * deltaTime;
          var rotationDelta = Math.max(-rotationStep, Math.min(rotationStep, angleDifference));
          this.node.setRotationFromEuler(currentEuler.x, currentEuler.y + rotationDelta, currentEuler.z);

          // Перемещение по горизонтальной плоскости.
          var moveDistance = Math.min(this.moveSpeed * deltaTime, distance);
          Vec3.scaleAndAdd(this.nextPosition, this.currentPosition, this.movementDirection, moveDistance);
          this.node.setWorldPosition(this.nextPosition);
        }

        /**
         * Завершает текущее перемещение.
         */;
        _proto.FinishMovement = function FinishMovement() {
          if (!this.targetPosition) {
            return;
          }
          this.node.setWorldPosition(this.targetPosition);
          this.targetPosition = null;
          var callback = this.onMoveComplete;
          this.onMoveComplete = null;
          callback == null || callback();
        }

        /**
         * Обрабатывает получение растений от Collector.
         */;
        _proto.OnResourcesCollected = function OnResourcesCollected(plantType, amount) {
          var _this4 = this;
          if (plantType !== this.plantType) {
            return;
          }
          this.storedPlants += amount;
          if (this.storedPlants >= this.maxPlants) {
            this.collector.enabled = false;
            this.CancelCurrentTarget();
            console.log('[PlantWorker] Inventory is full! Returning to storage.');
            this.GoToFieldEntry(function () {
              _this4.GoToStorage();
            });
            return;
          }

          // После получения растения ищем следующую грядку.
          this.currentGardenBed = null;
          this.FindNextGardenBed();
        };
        _proto.GoToStorage = function GoToStorage() {
          var _this5 = this;
          if (!this.fieldStorage) {
            console.error('[PlantWorker] FieldStorage is not assigned!');
            return;
          }
          this.MoveTo(this.fieldStorage.node.worldPosition, function () {
            _this5.StashPlants();
          });
        };
        _proto.StashPlants = function StashPlants() {
          var _ObjectPool$Instance,
            _this6 = this;
          if (this.storedPlants <= 0 || !this.fieldStorage || !this.collector || !this.collector.collectionPoint || !this.fieldStorage.collectionPoint) {
            console.error('[PlantWorker] Cannot stash plants. Check references!');
            return;
          }
          var scene = this.node.scene;
          if (!scene) {
            console.error('[PlantWorker] Scene not found!');
            return;
          }
          var flyingObject = (_ObjectPool$Instance = ObjectPool.Instance) == null ? void 0 : _ObjectPool$Instance.Dequeue(this.flyingObjectType);
          if (!flyingObject) {
            console.error('[PlantWorker] Cannot get flying object from pool!');
            return;
          }
          var amount = this.storedPlants;
          var flyingNode = flyingObject.node;
          flyingNode.setParent(scene);
          flyingNode.setWorldPosition(this.collector.collectionPoint.worldPosition);
          flyingNode.active = true;
          flyingObject.startFlight(this.collector.collectionPoint, this.fieldStorage.collectionPoint, function () {
            if (!_this6.fieldStorage || !_this6.fieldStorage.isValid) {
              return;
            }
            _this6.fieldStorage.Stash(amount);
            _this6.storedPlants = 0;
            console.log('[PlantWorker] Plants successfully stashed!');
            _this6.GoToFieldEntry(function () {
              if (_this6.collector && _this6.collector.isValid) {
                _this6.collector.enabled = true;
              }
              _this6.FindNextGardenBed();
            });
          });
        };
        _proto.onEnable = function onEnable() {
          var _this$collector;
          (_this$collector = this.collector) == null || _this$collector.events.on(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$collector2;
          (_this$collector2 = this.collector) == null || _this$collector2.events.off(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
        };
        return PlantWorker;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "field", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "collector", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "fieldStorage", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "rigidBody", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "moveSpeed", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 720;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "maxPlants", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "searchInterval", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "fieldEntryPoint", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "flyingObjectType", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlayableAnalytics.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3b40dV/X4JDgoKxssWbsyXS", "PlayableAnalytics", undefined);
      var PlayableAnalytics = exports('PlayableAnalytics', /*#__PURE__*/function () {
        function PlayableAnalytics() {}
        PlayableAnalytics.Initialize = function Initialize(analytics) {
          this.instance = analytics;
        };
        PlayableAnalytics.StartSession = function StartSession() {
          this.sessionStartTime = performance.now();
          this.installButtonClicked = false;
          this.TrackEvent('game_started');
        };
        PlayableAnalytics.TrackEvent = function TrackEvent(eventName, parameters) {
          if (!this.instance) {
            console.warn('[PlayableAnalytics] Analytics is not initialized!');
            return;
          }
          this.instance.TrackEvent(eventName, parameters);
        };
        PlayableAnalytics.TrackInstallButtonClick = function TrackInstallButtonClick() {
          if (this.installButtonClicked) return;
          if (this.sessionStartTime === null) {
            console.warn('[PlayableAnalytics] Session has not been started!');
            return;
          }
          this.installButtonClicked = true;
          var duration = Math.round((performance.now() - this.sessionStartTime) / 1000);
          this.TrackEvent('install_button_clicked', {
            duration: duration
          });
        };
        return PlayableAnalytics;
      }());
      PlayableAnalytics.instance = null;
      PlayableAnalytics.sessionStartTime = null;
      PlayableAnalytics.installButtonClicked = false;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Player.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayerMovementComponent.ts', './BackpackComponent.ts', './PlayerAnimationComponent.ts', './PlayerState.ts', './Collector.ts', './PlayerCharacterState.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, ParticleSystem, Component, PlayerMovementComponent, BackpackComponent, PlayerAnimationComponent, PlayerState, Collector, PlayerCharacterState;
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
      ParticleSystem = module.ParticleSystem;
      Component = module.Component;
    }, function (module) {
      PlayerMovementComponent = module.PlayerMovementComponent;
    }, function (module) {
      BackpackComponent = module.BackpackComponent;
    }, function (module) {
      PlayerAnimationComponent = module.PlayerAnimationComponent;
    }, function (module) {
      PlayerState = module.PlayerState;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      PlayerCharacterState = module.PlayerCharacterState;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "b6b7aLeERxLq64UUoiX7Orf", "Player", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Player = exports('Player', (_dec = ccclass('Player'), _dec2 = property({
        type: PlayerAnimationComponent,
        tooltip: 'Компонент анимаций мужского персонажа'
      }), _dec3 = property({
        type: PlayerAnimationComponent,
        tooltip: 'Компонент анимаций женского персонажа'
      }), _dec4 = property({
        type: Collector,
        tooltip: 'Коллектор ресурсов игрока'
      }), _dec5 = property({
        tooltip: 'Минимальная скорость для переключения в состояние ходьбы',
        min: 0
      }), _dec6 = property({
        type: ParticleSystem,
        tooltip: 'Эффект частиц при переключении персонажа'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Player, _Component);
        function Player() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "CharacterBoyAnimationPlayer", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "CharacterGirlAnimationPlayer", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collector", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minWalkSpeed", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "characterSwapParticle", _descriptor5, _assertThisInitialized(_this));
          _this.movement = null;
          _this.backpackComponent = null;
          _this.currentCharacterAnimationPlayer = null;
          _this.currentState = PlayerState.Stay;
          _this.characterState = PlayerCharacterState.Character1;
          return _this;
        }
        var _proto = Player.prototype;
        _proto.SwapCharacter = function SwapCharacter() {
          var _this$currentCharacte;
          this.characterState = this.characterState === PlayerCharacterState.Character1 ? PlayerCharacterState.Character2 : PlayerCharacterState.Character1;
          if (this.characterState === PlayerCharacterState.Character1) {
            var _this$CharacterBoyAni, _this$CharacterGirlAn;
            this.currentCharacterAnimationPlayer = this.CharacterBoyAnimationPlayer;
            if ((_this$CharacterBoyAni = this.CharacterBoyAnimationPlayer) != null && _this$CharacterBoyAni.node.isValid) {
              this.CharacterBoyAnimationPlayer.node.active = true;
            }
            if ((_this$CharacterGirlAn = this.CharacterGirlAnimationPlayer) != null && _this$CharacterGirlAn.node.isValid) {
              this.CharacterGirlAnimationPlayer.node.active = false;
            }
          } else {
            var _this$CharacterGirlAn2, _this$CharacterBoyAni2;
            this.currentCharacterAnimationPlayer = this.CharacterGirlAnimationPlayer;
            if ((_this$CharacterGirlAn2 = this.CharacterGirlAnimationPlayer) != null && _this$CharacterGirlAn2.node.isValid) {
              this.CharacterGirlAnimationPlayer.node.active = true;
            }
            if ((_this$CharacterBoyAni2 = this.CharacterBoyAnimationPlayer) != null && _this$CharacterBoyAni2.node.isValid) {
              this.CharacterBoyAnimationPlayer.node.active = false;
            }
          }
          (_this$currentCharacte = this.currentCharacterAnimationPlayer) == null || _this$currentCharacte.SetState(this.currentState);
          if (this.characterSwapParticle && this.characterSwapParticle.isValid) {
            this.characterSwapParticle.stop();
            this.characterSwapParticle.clear();
            this.characterSwapParticle.play();
          }
          console.log("[Player] Character switched to: " + PlayerCharacterState[this.characterState]);
        };
        _proto.onLoad = function onLoad() {
          this.movement = this.getComponent(PlayerMovementComponent);
          this.backpackComponent = this.getComponent(BackpackComponent);
          if (!this.movement) {
            console.error('[Player] PlayerMovementComponent не найден!');
          }
          if (!this.backpackComponent) {
            console.error('[Player] BackpackComponent не найден!');
          }
          if (!this.CharacterBoyAnimationPlayer) {
            console.error('[Player] CharacterBoyAnimationPlayer не назначен!');
          }
          if (!this.CharacterGirlAnimationPlayer) {
            console.error('[Player] CharacterGirlAnimationPlayer не назначен!');
          }
        };
        _proto.start = function start() {
          var _this$CharacterBoyAni3, _this$CharacterGirlAn3;
          this.currentCharacterAnimationPlayer = this.CharacterBoyAnimationPlayer;
          if ((_this$CharacterBoyAni3 = this.CharacterBoyAnimationPlayer) != null && _this$CharacterBoyAni3.node.isValid) {
            this.CharacterBoyAnimationPlayer.node.active = true;
          }
          if ((_this$CharacterGirlAn3 = this.CharacterGirlAnimationPlayer) != null && _this$CharacterGirlAn3.node.isValid) {
            this.CharacterGirlAnimationPlayer.node.active = false;
          }
          this.SetState(PlayerState.Stay);
        };
        _proto.update = function update() {
          if (!this.movement) {
            return;
          }
          var newState = this.movement.currentSpeed > this.minWalkSpeed ? PlayerState.Walk : PlayerState.Stay;
          if (newState !== this.currentState) {
            this.SetState(newState);
          }
        };
        _proto.SetState = function SetState(state) {
          var _this$currentCharacte2;
          this.currentState = state;
          (_this$currentCharacte2 = this.currentCharacterAnimationPlayer) == null || _this$currentCharacte2.SetState(state);
        };
        _proto.onEnable = function onEnable() {
          var _this$collector, _this$collector2, _this$collector3, _this$collector4, _this$collector5;
          (_this$collector = this.collector) == null || _this$collector.events.on(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
          (_this$collector2 = this.collector) == null || _this$collector2.events.on(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
          (_this$collector3 = this.collector) == null || _this$collector3.events.on(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector4 = this.collector) == null || _this$collector4.events.on(Collector.EVENT_COLLECTED_RESERVED, this.OnReservedResourcesCollected, this);
          (_this$collector5 = this.collector) == null || _this$collector5.events.on(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReservedCapacity, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$collector6, _this$collector7, _this$collector8, _this$collector9, _this$collector10;
          (_this$collector6 = this.collector) == null || _this$collector6.events.off(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
          (_this$collector7 = this.collector) == null || _this$collector7.events.off(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
          (_this$collector8 = this.collector) == null || _this$collector8.events.off(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector9 = this.collector) == null || _this$collector9.events.off(Collector.EVENT_COLLECTED_RESERVED, this.OnReservedResourcesCollected, this);
          (_this$collector10 = this.collector) == null || _this$collector10.events.off(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReservedCapacity, this);
        };
        _proto.OnResourcesCollected = function OnResourcesCollected(plantType, amount) {
          var _this$backpack;
          (_this$backpack = this.backpack) == null || _this$backpack.addPlant(plantType, amount);
        };
        _proto.OnCapacityRequest = function OnCapacityRequest(plantType, amount, onComplete) {
          if (!this.backpackComponent || amount <= 0) {
            onComplete(0);
            return;
          }
          var reservedAmount = this.backpackComponent.TryReserveCapacity(amount);
          onComplete(reservedAmount);
        };
        _proto.OnReservedResourcesCollected = function OnReservedResourcesCollected(plantType, amount) {
          var _this$backpackCompone;
          (_this$backpackCompone = this.backpackComponent) == null || _this$backpackCompone.AddReservedPlant(plantType, amount);
        };
        _proto.OnReleaseReservedCapacity = function OnReleaseReservedCapacity(amount) {
          var _this$backpackCompone2;
          (_this$backpackCompone2 = this.backpackComponent) == null || _this$backpackCompone2.ReleaseReservedCapacity(amount);
        };
        _proto.OnGetRequest = function OnGetRequest(plantType, amount, onComplete) {
          if (!this.backpackComponent || amount <= 0) {
            return;
          }
          if (this.backpackComponent.getPlantCount(plantType) < amount) {
            return;
          }
          var removedAmount = this.backpackComponent.removePlant(plantType, amount);
          onComplete(removedAmount === amount);
        };
        _createClass(Player, [{
          key: "CharacterState",
          get: function get() {
            return this.characterState;
          }
        }, {
          key: "backpack",
          get: function get() {
            return this.backpackComponent;
          }
        }, {
          key: "movementComponent",
          get: function get() {
            return this.movement;
          }
        }, {
          key: "state",
          get: function get() {
            return this.currentState;
          }
        }]);
        return Player;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "CharacterBoyAnimationPlayer", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "CharacterGirlAnimationPlayer", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "collector", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "minWalkSpeed", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.1;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "characterSwapParticle", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlayerAnimationComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayerState.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, SkeletalAnimation, AnimationClip, Component, PlayerState;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      SkeletalAnimation = module.SkeletalAnimation;
      AnimationClip = module.AnimationClip;
      Component = module.Component;
    }, function (module) {
      PlayerState = module.PlayerState;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "b5352YpZLJBZZcyF3kNyy6U", "PlayerAnimationComponent", undefined);
      var ccclass = _decorator.ccclass,
        ccProperty = _decorator.property;
      var PlayerAnimationComponent = exports('PlayerAnimationComponent', (_dec = ccclass('PlayerAnimationComponent'), _dec2 = ccProperty({
        type: SkeletalAnimation,
        tooltip: 'Компонент скелетной анимации модели персонажа'
      }), _dec3 = ccProperty({
        type: AnimationClip,
        tooltip: 'Анимация состояния покоя'
      }), _dec4 = ccProperty({
        type: AnimationClip,
        tooltip: 'Анимация ходьбы'
      }), _dec5 = ccProperty({
        type: AnimationClip,
        tooltip: 'Анимация сбора ресурсов'
      }), _dec6 = ccProperty({
        tooltip: 'Длительность плавного перехода между анимациями',
        min: 0
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlayerAnimationComponent, _Component);
        function PlayerAnimationComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "skeletalAnimation", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "stayAnimation", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "walkAnimation", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "collectAnimation", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "crossFadeDuration", _descriptor5, _assertThisInitialized(_this));
          _this.currentState = null;
          return _this;
        }
        var _proto = PlayerAnimationComponent.prototype;
        _proto.start = function start() {
          if (!this.skeletalAnimation) {
            console.error('[PlayerAnimationComponent] SkeletalAnimation не назначен!');
            return;
          }

          // Добавляем клипы в SkeletalAnimation, если их там ещё нет.
          this.RegisterAnimation(this.stayAnimation);
          this.RegisterAnimation(this.walkAnimation);
          this.RegisterAnimation(this.collectAnimation);

          // Начальное состояние персонажа.
          this.SetState(PlayerState.Stay);
        };
        _proto.RegisterAnimation = function RegisterAnimation(clip) {
          if (!clip || !this.skeletalAnimation) {
            return;
          }

          // Все основные анимации персонажа должны зацикливаться.
          clip.wrapMode = AnimationClip.WrapMode.Loop;
          if (this.skeletalAnimation.clips.indexOf(clip) === -1) {
            this.skeletalAnimation.addClip(clip);
          }
        };
        _proto.SetState = function SetState(state) {
          if (!this.skeletalAnimation) {
            return;
          }

          // Не переключаем анимацию каждый кадр,
          // если состояние персонажа не изменилось.
          if (this.currentState === state) {
            return;
          }
          var targetAnimation = null;
          switch (state) {
            case PlayerState.Stay:
              targetAnimation = this.stayAnimation;
              break;
            case PlayerState.Walk:
              targetAnimation = this.walkAnimation;
              break;
            case PlayerState.Collect:
              targetAnimation = this.collectAnimation;
              break;
          }
          if (!targetAnimation) {
            console.warn("[PlayerAnimationComponent] \u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u0434\u043B\u044F \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F " + PlayerState[state] + " \u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0430!");
            return;
          }
          this.currentState = state;

          // Плавно переключаемся на нужную анимацию.
          this.skeletalAnimation.crossFade(targetAnimation.name, this.crossFadeDuration);
        };
        return PlayerAnimationComponent;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "skeletalAnimation", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "stayAnimation", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "walkAnimation", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "collectAnimation", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "crossFadeDuration", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.2;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlayerCharacterState.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c18fdIWzl9DT7RqEtOm0Ek5", "PlayerCharacterState", undefined);
      var PlayerCharacterState = exports('PlayerCharacterState', /*#__PURE__*/function (PlayerCharacterState) {
        PlayerCharacterState[PlayerCharacterState["Character1"] = 0] = "Character1";
        PlayerCharacterState[PlayerCharacterState["Character2"] = 1] = "Character2";
        return PlayerCharacterState;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlayerMovementComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './BuyZone.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Node, Vec2, Vec3, RigidBody, Component, BuyZone;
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
      Node = module.Node;
      Vec2 = module.Vec2;
      Vec3 = module.Vec3;
      RigidBody = module.RigidBody;
      Component = module.Component;
    }, function (module) {
      BuyZone = module.BuyZone;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "ca006pLawFK14CsxrAh9HYw", "PlayerMovementComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PlayerMovementComponent = exports('PlayerMovementComponent', (_dec = ccclass('PlayerMovementComponent'), _dec2 = property({
        tooltip: 'Стандартная скорость передвижения',
        min: 0
      }), _dec3 = property({
        tooltip: 'Скорость передвижения после покупки улучшения',
        min: 0
      }), _dec4 = property({
        type: BuyZone,
        tooltip: 'Зона покупки улучшения скорости'
      }), _dec5 = property({
        tooltip: 'Множитель скорости внутри зоны поля',
        min: 0,
        max: 1
      }), _dec6 = property({
        tooltip: 'Скорость изменения текущей скорости',
        min: 0
      }), _dec7 = property({
        tooltip: 'Скорость поворота модели в градусах в секунду'
      }), _dec8 = property({
        type: Node,
        tooltip: 'Дочерний объект модели персонажа'
      }), _dec9 = property({
        tooltip: 'Текущая горизонтальная скорость персонажа'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlayerMovementComponent, _Component);
        function PlayerMovementComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "standardSpeed", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgradedSpeed", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "speedUpgradeBuyZone", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "slowSpeedMultiplier", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "speedChangeRate", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "visualNode", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "currentSpeed", _descriptor8, _assertThisInitialized(_this));
          _this.direction = new Vec2(0, 0);
          _this.rigidBody = null;
          _this.currentVelocity = new Vec3();
          _this.targetVelocity = new Vec3();
          _this.baseSpeed = 5;
          _this.currentMoveSpeed = 5;
          _this.slowZoneCount = 0;
          _this.isSpeedUpgraded = false;
          _this.isSubscribed = false;
          return _this;
        }
        var _proto = PlayerMovementComponent.prototype;
        _proto.onLoad = function onLoad() {
          this.rigidBody = this.getComponent(RigidBody);
          if (!this.rigidBody) {
            console.error('[PlayerMovementController] На объекте Player отсутствует RigidBody!');
            return;
          }
          this.baseSpeed = this.standardSpeed;
          this.currentMoveSpeed = this.standardSpeed;
        };
        _proto.onEnable = function onEnable() {
          this.SubscribeToUpgrade();
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromUpgrade();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromUpgrade();
        };
        _proto.SubscribeToUpgrade = function SubscribeToUpgrade() {
          if (!this.speedUpgradeBuyZone || !this.speedUpgradeBuyZone.isValid) {
            return;
          }
          if (this.isSubscribed) {
            return;
          }
          this.speedUpgradeBuyZone.events.on(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnSpeedUpgradePurchased, this);
          this.isSubscribed = true;

          // Проверяем, не было ли улучшение куплено ранее.
          if (this.speedUpgradeBuyZone.IsPurchased) {
            this.ApplySpeedUpgrade();
          }
        };
        _proto.UnsubscribeFromUpgrade = function UnsubscribeFromUpgrade() {
          if (!this.isSubscribed) {
            return;
          }
          if (this.speedUpgradeBuyZone && this.speedUpgradeBuyZone.isValid) {
            this.speedUpgradeBuyZone.events.off(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnSpeedUpgradePurchased, this);
          }
          this.isSubscribed = false;
        };
        _proto.OnSpeedUpgradePurchased = function OnSpeedUpgradePurchased() {
          this.ApplySpeedUpgrade();
        };
        _proto.ApplySpeedUpgrade = function ApplySpeedUpgrade() {
          if (this.isSpeedUpgraded) {
            return;
          }
          this.isSpeedUpgraded = true;
          this.baseSpeed = this.upgradedSpeed;
          console.log("[PlayerMovement] Speed upgraded to " + this.upgradedSpeed);
        }

        /**
         * Вызывается при входе игрока в зону замедления.
         */;
        _proto.EnterSlowZone = function EnterSlowZone() {
          this.slowZoneCount++;
        }

        /**
         * Вызывается при выходе игрока из зоны замедления.
         */;
        _proto.ExitSlowZone = function ExitSlowZone() {
          this.slowZoneCount = Math.max(0, this.slowZoneCount - 1);
        }

        /**
         * Оставлен для совместимости с существующими вызовами из Player.
         * Состояние Collect больше не влияет на скорость передвижения.
         */;
        _proto.ChangeState = function ChangeState(_state) {
          // Замедление теперь определяется нахождением в зоне поля.
        };
        _proto.setDirection = function setDirection(x, z) {
          x = x * -1;
          this.direction.set(x, z);

          // Не допускаем ускорения при диагональном движении.
          if (this.direction.lengthSqr() > 1) {
            this.direction.normalize();
          }
        };
        _proto.update = function update(deltaTime) {
          if (!this.rigidBody) {
            return;
          }

          // Получаем текущую скорость тела.
          this.rigidBody.getLinearVelocity(this.currentVelocity);
          this.currentSpeed = Math.sqrt(this.currentVelocity.x * this.currentVelocity.x + this.currentVelocity.z * this.currentVelocity.z);

          // Определяем целевую скорость с учётом зоны замедления.
          var targetSpeed = this.baseSpeed * (this.slowZoneCount > 0 ? this.slowSpeedMultiplier : 1);

          // Плавно изменяем текущую скорость.
          this.currentMoveSpeed = this.MoveTowards(this.currentMoveSpeed, targetSpeed, this.speedChangeRate * deltaTime);

          // Управляем скоростью по X и Z.
          // Скорость по Y сохраняем, чтобы не мешать гравитации.
          this.targetVelocity.set(this.direction.x * this.currentMoveSpeed, this.currentVelocity.y, this.direction.y * this.currentMoveSpeed);
          this.rigidBody.setLinearVelocity(this.targetVelocity);

          // Поворачиваем только визуальную модель.
          if (this.visualNode && this.direction.lengthSqr() > 0.0001) {
            this.rotateModel(deltaTime);
          }
        };
        _proto.MoveTowards = function MoveTowards(current, target, maxDelta) {
          if (Math.abs(target - current) <= maxDelta) {
            return target;
          }
          return current + Math.sign(target - current) * maxDelta;
        };
        _proto.rotateModel = function rotateModel(deltaTime) {
          if (!this.visualNode) {
            return;
          }

          // Предполагается, что модель изначально смотрит вдоль +Z.
          var targetAngle = Math.atan2(this.direction.x, this.direction.y) * 180 / Math.PI;
          var currentAngle = this.visualNode.eulerAngles.y;
          var difference = ((targetAngle - currentAngle + 540) % 360 + 360) % 360 - 180;
          var maxStep = this.rotationSpeed * deltaTime;
          var step = Math.max(-maxStep, Math.min(maxStep, difference));
          this.visualNode.setRotationFromEuler(0, currentAngle + step, 0);
        };
        _createClass(PlayerMovementComponent, [{
          key: "CurrentMoveSpeed",
          get: function get() {
            return this.baseSpeed;
          }
        }]);
        return PlayerMovementComponent;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "standardSpeed", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "upgradedSpeed", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 7;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "speedUpgradeBuyZone", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "slowSpeedMultiplier", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.5;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "speedChangeRate", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 720;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "visualNode", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "currentSpeed", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlayerState.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "a37f6PYuppAqY8CKcFW8VVA", "PlayerState", undefined);
      var PlayerState = exports('PlayerState', /*#__PURE__*/function (PlayerState) {
        PlayerState[PlayerState["Stay"] = 0] = "Stay";
        PlayerState[PlayerState["Walk"] = 1] = "Walk";
        PlayerState[PlayerState["Collect"] = 2] = "Collect";
        return PlayerState;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PoolItemData.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PoolItemType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _initializerDefineProperty, cclegacy, _decorator, Enum, Prefab, PoolItemType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _initializerDefineProperty = module.initializerDefineProperty;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
      Prefab = module.Prefab;
    }, function (module) {
      PoolItemType = module.PoolItemType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "d1d1blJcXZMM59vD0S47F2b", "PoolItemData", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PoolItemData = exports('PoolItemData', (_dec = ccclass('PoolItemData'), _dec2 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип объекта'
      }), _dec3 = property({
        type: Prefab,
        tooltip: 'Префаб объекта'
      }), _dec4 = property({
        tooltip: 'Начальное количество объектов',
        min: 0,
        step: 1
      }), _dec(_class = (_class2 = function PoolItemData() {
        _initializerDefineProperty(this, "Type", _descriptor, this);
        _initializerDefineProperty(this, "ObjectPrefab", _descriptor2, this);
        _initializerDefineProperty(this, "InitializationAmount", _descriptor3, this);
      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "Type", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "ObjectPrefab", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "InitializationAmount", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PoolItemType.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ad3c4iqEj9P+buDUSxB/phX", "PoolItemType", undefined);
      var PoolItemType = exports('PoolItemType', /*#__PURE__*/function (PoolItemType) {
        PoolItemType[PoolItemType["Flowers"] = 0] = "Flowers";
        PoolItemType[PoolItemType["Mushrooms"] = 1] = "Mushrooms";
        PoolItemType[PoolItemType["Berries"] = 2] = "Berries";
        PoolItemType[PoolItemType["Money"] = 3] = "Money";
        return PoolItemType;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PurchaseQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts', './BuyZone.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Quest, BuyZone;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      BuyZone = module.BuyZone;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "4ef85lgFbxMQKPcaRG65vWs", "PurchaseQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PurchaseQuest = exports('PurchaseQuest', (_dec = ccclass('PurchaseQuest'), _dec2 = property({
        type: BuyZone,
        tooltip: 'Зона покупки, за завершением которой следит задание'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(PurchaseQuest, _Quest);
        function PurchaseQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "fieldBuyZone", _descriptor, _assertThisInitialized(_this));
          _this.isSubscribed = false;
          _this.isInitialized = false;
          return _this;
        }
        var _proto = PurchaseQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          this.isInitialized = true;
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }
          if (!this.fieldBuyZone) {
            console.error('[PurchaseQuest] BuyZone is not assigned!');
            return;
          }
          this.CheckPurchase();
        }

        /**
         * Проверяет состояние покупки.
         */;
        _proto.CheckPurchase = function CheckPurchase() {
          if (!this.fieldBuyZone || this.GetResult()) {
            return;
          }
          if (this.fieldBuyZone.IsPurchased) {
            this.CompleteQuest();
            return;
          }
          this.UpdatePurchaseProgress(this.fieldBuyZone.CollectedAmount, this.fieldBuyZone.PurchaseCost);
          this.SubscribeToPurchase();
        }

        /**
         * Подписывается на завершение покупки.
         */;
        _proto.SubscribeToPurchase = function SubscribeToPurchase() {
          if (!this.fieldBuyZone || this.isSubscribed) {
            return;
          }
          this.fieldBuyZone.events.on(BuyZone.EVENT_PURCHASE_PROGRESS, this.OnPurchaseProgress, this);
          this.fieldBuyZone.events.on(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
          this.isSubscribed = true;
        }

        /**
         * Отписывается от завершения покупки.
         */;
        _proto.UnsubscribeFromPurchase = function UnsubscribeFromPurchase() {
          if (!this.fieldBuyZone || !this.isSubscribed) {
            return;
          }
          this.fieldBuyZone.events.off(BuyZone.EVENT_PURCHASE_PROGRESS, this.OnPurchaseProgress, this);
          this.fieldBuyZone.events.off(BuyZone.EVENT_PURCHASE_COMPLETED, this.OnPurchaseCompleted, this);
          this.isSubscribed = false;
        }

        /**
         * Обработчик завершения покупки.
         */;
        _proto.OnPurchaseCompleted = function OnPurchaseCompleted() {
          this.CompleteQuest();
        }

        /**
         * Завершает задание.
         */;
        _proto.CompleteQuest = function CompleteQuest() {
          this.UnsubscribeFromPurchase();
          this.SetComplete();
          console.log('[PurchaseQuest] Quest completed!');
        };
        _proto.onEnable = function onEnable() {
          if (this.isInitialized) {
            this.CheckPurchase();
          }
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromPurchase();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromPurchase();
        };
        _proto.UpdatePurchaseProgress = function UpdatePurchaseProgress(collectedAmount, purchaseCost) {
          var _this$questView2, _this$questView3;
          var progress = purchaseCost > 0 ? Math.min(collectedAmount / purchaseCost, 1) : 1;
          if ((_this$questView2 = this.questView) != null && _this$questView2.progressBar) {
            this.questView.progressBar.progress = progress;
          }
          if ((_this$questView3 = this.questView) != null && _this$questView3.counterLabel) {
            this.questView.counterLabel.string = collectedAmount + "/" + purchaseCost;
          }
        };
        _proto.OnPurchaseProgress = function OnPurchaseProgress(collectedAmount, purchaseCost) {
          this.UpdatePurchaseProgress(collectedAmount, purchaseCost);
        };
        return PurchaseQuest;
      }(Quest), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "fieldBuyZone", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Quest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayableAnalytics.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Node, SpriteFrame, EventTarget, Component, PlayableAnalytics;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      SpriteFrame = module.SpriteFrame;
      EventTarget = module.EventTarget;
      Component = module.Component;
    }, function (module) {
      PlayableAnalytics = module.PlayableAnalytics;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _class3;
      cclegacy._RF.push({}, "0fc76+r0C9LyYedi9hLUIgO", "Quest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Quest = exports('Quest', (_dec = ccclass('Quest'), _dec2 = property({
        tooltip: 'Текст задания'
      }), _dec3 = property({
        tooltip: 'Название аналитического события при завершении задания. Оставьте пустым, чтобы не отправлять событие.'
      }), _dec4 = property({
        tooltip: 'Имеет ли задание целевой объект'
      }), _dec5 = property({
        type: Node,
        tooltip: 'Целевой объект задания',
        visible: function visible() {
          return this.hasTarget;
        }
      }), _dec6 = property({
        type: [Node],
        tooltip: 'Объекты, которые активируются при начале квеста'
      }), _dec7 = property({
        type: [Node],
        tooltip: 'Объекты, которые деактивируются при начале квеста'
      }), _dec8 = property({
        type: [Node],
        tooltip: 'Объекты, которые деактивируются при завершении квеста'
      }), _dec9 = property({
        type: [Node],
        tooltip: 'Объекты, которые активируются при завершении квеста'
      }), _dec10 = property({
        tooltip: 'Является ли задание ресурсным'
      }), _dec11 = property({
        type: SpriteFrame,
        tooltip: 'Иконка задания'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Quest, _Component);
        function Quest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "questText", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "analyticsEventName", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hasTarget", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "targetNode", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "activateOnInit", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "deactivateOnInit", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "deactivateOnComplete", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "activateOnComplete", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isResourceTypeQuest", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "questIcon", _descriptor10, _assertThisInitialized(_this));
          _this.questView = null;
          _this.player = null;
          _this._isComplete = false;
          _this.events = new EventTarget();
          return _this;
        }
        var _proto = Quest.prototype;
        /**
         * Инициализирует задание, передавая ему визуальное представление и игрока.
         */
        _proto.Init = function Init(questView, player) {
          this.questView = questView;
          this.player = player;
          this.questView.UpdateBackground(this.isResourceTypeQuest);
          this.questView.SetIcon(this.questIcon);
          this.SetNodesActive(this.deactivateOnInit, false);
          this.SetNodesActive(this.activateOnInit, true);
        }

        /**
         * Возвращает состояние выполнения задания.
         */;
        _proto.GetResult = function GetResult() {
          return this._isComplete;
        }

        /**
         * Завершает задание, отправляет аналитическое событие и уведомляет QuestManager.
         */;
        _proto.SetComplete = function SetComplete() {
          if (this._isComplete) return;
          this._isComplete = true;
          var eventName = this.analyticsEventName.trim();
          if (eventName.length > 0) {
            PlayableAnalytics.TrackEvent(eventName);
          }
          this.events.emit(Quest.EVENT_COMPLETED, this);
          this.SetNodesActive(this.deactivateOnComplete, false);
          this.SetNodesActive(this.activateOnComplete, true);
        };
        _proto.SetNodesActive = function SetNodesActive(nodes, active) {
          for (var _iterator = _createForOfIteratorHelperLoose(nodes), _step; !(_step = _iterator()).done;) {
            var node = _step.value;
            if (node && node.isValid) {
              node.active = active;
            }
          }
        };
        return Quest;
      }(Component), _class3.EVENT_COMPLETED = 'quest-completed', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "questText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "analyticsEventName", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "hasTarget", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "targetNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "activateOnInit", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "deactivateOnInit", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "deactivateOnComplete", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "activateOnComplete", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "isResourceTypeQuest", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "questIcon", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/QuestDebug.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts', './QuestView.ts', './Player.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Component, Quest, QuestView, Player;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      QuestView = module.QuestView;
    }, function (module) {
      Player = module.Player;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "28d88sjQgdBKYpmZuFrvOG0", "QuestDebug", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var QuestDebug = exports('QuestDebug', (_dec = ccclass('QuestDebug'), _dec2 = property({
        type: QuestView,
        tooltip: 'Визуальное представление задания'
      }), _dec3 = property({
        type: Quest,
        tooltip: 'Компонент задания'
      }), _dec4 = property({
        type: Player,
        tooltip: 'Игрок'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(QuestDebug, _Component);
        function QuestDebug() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "questView", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "quest", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "player", _descriptor3, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = QuestDebug.prototype;
        _proto.start = function start() {
          if (!this.questView) {
            console.error('[QuestDebug] QuestView is not assigned!');
            return;
          }
          if (!this.quest) {
            console.error('[QuestDebug] Quest is not assigned!');
            return;
          }
          if (!this.player) {
            console.error('[QuestDebug] Player is not assigned!');
            return;
          }
          this.quest.Init(this.questView, this.player);
          console.log('[QuestDebug] Quest initialized!');
        };
        return QuestDebug;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "questView", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "quest", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/QuestManager.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts', './Quest.ts', './QuestView.ts', './QuestTargetLine.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Component, Player, Quest, QuestView, QuestTargetLine;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      QuestView = module.QuestView;
    }, function (module) {
      QuestTargetLine = module.QuestTargetLine;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "643085bmWxFQ4mGzAPs0g8c", "QuestManager", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var QuestManager = exports('QuestManager', (_dec = ccclass('QuestManager'), _dec2 = property({
        type: Player,
        tooltip: 'Игрок'
      }), _dec3 = property({
        type: QuestView,
        tooltip: 'Визуальное представление текущего задания'
      }), _dec4 = property({
        type: [Quest],
        tooltip: 'Последовательность заданий'
      }), _dec5 = property({
        type: QuestTargetLine,
        tooltip: 'Компонент отображения пути к цели задания'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(QuestManager, _Component);
        function QuestManager() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "questView", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "quests", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "questTargetLine", _descriptor4, _assertThisInitialized(_this));
          _this.currentQuestIndex = 0;
          return _this;
        }
        var _proto = QuestManager.prototype;
        _proto.start = function start() {
          if (!this.player) {
            console.error('[QuestManager] Player is not assigned!');
            return;
          }
          if (!this.questView) {
            console.error('[QuestManager] QuestView is not assigned!');
            return;
          }
          if (this.quests.length === 0) {
            console.warn('[QuestManager] Quest list is empty!');
            this.HideQuestView();
            return;
          }
          this.questView.node.active = true;
          this.StartCurrentQuest();
        }

        /**
         * Запускает текущее задание.
         */;
        _proto.StartCurrentQuest = function StartCurrentQuest() {
          var _quest$events;
          var quest = this.quests[this.currentQuestIndex];
          if (!quest || !quest.isValid) {
            console.error("[QuestManager] Quest at index " + this.currentQuestIndex + " is missing or invalid!");
            this.HideQuestView();
            return;
          }
          if (this.questTargetLine) {
            var _quest$targetNode;
            if (quest.hasTarget && (_quest$targetNode = quest.targetNode) != null && _quest$targetNode.isValid) {
              this.questTargetLine.SetTarget(quest.targetNode);
            } else {
              this.questTargetLine.SetTarget(null);
            }
          }
          (_quest$events = quest.events) == null || _quest$events.on(Quest.EVENT_COMPLETED, this.MoveNext, this);
          quest.Init(this.questView, this.player);
          console.log("[QuestManager] Started quest " + (this.currentQuestIndex + 1));
        }

        /**
         * Переходит к следующему заданию.
         */;
        _proto.MoveNext = function MoveNext() {
          var currentQuest = this.quests[this.currentQuestIndex];
          this.UnsubscribeFromQuest(currentQuest);
          this.currentQuestIndex++;
          if (this.currentQuestIndex >= this.quests.length) {
            console.log('[QuestManager] All quests completed!');
            this.HideQuestView();
            return;
          }
          this.StartCurrentQuest();
        }

        /**
         * Отписывается от события завершения задания.
         */;
        _proto.UnsubscribeFromQuest = function UnsubscribeFromQuest(quest) {
          var _quest$events2;
          quest == null || (_quest$events2 = quest.events) == null || _quest$events2.off(Quest.EVENT_COMPLETED, this.MoveNext, this);
        }

        /**
         * Скрывает визуальное представление заданий.
         */;
        _proto.HideQuestView = function HideQuestView() {
          var _this$questView, _this$questTargetLine;
          if ((_this$questView = this.questView) != null && _this$questView.isValid) {
            this.questView.node.active = false;
          }
          if ((_this$questTargetLine = this.questTargetLine) != null && _this$questTargetLine.isValid) {
            this.questTargetLine.SetTarget(null);
          }
        };
        _proto.onDestroy = function onDestroy() {
          var _this$quests;
          var currentQuest = (_this$quests = this.quests) == null ? void 0 : _this$quests[this.currentQuestIndex];
          this.UnsubscribeFromQuest(currentQuest);
        };
        return QuestManager;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "questView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "quests", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "questTargetLine", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/QuestTargetLine.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Vec3, Component, Player;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Vec3 = module.Vec3;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "bb94acxBv9AOpdubv+dWgPG", "QuestTargetLine", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var QuestTargetLine = exports('QuestTargetLine', (_dec = ccclass('QuestTargetLine'), _dec2 = property({
        type: Player,
        tooltip: 'Игрок, от которого строится линия'
      }), _dec3 = property({
        type: Node,
        tooltip: 'Визуальная полоска (Plane)'
      }), _dec4 = property({
        tooltip: 'Ширина полоски'
      }), _dec5 = property({
        tooltip: 'Высота полоски над землёй'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(QuestTargetLine, _Component);
        function QuestTargetLine() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineMesh", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineWidth", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineHeight", _descriptor4, _assertThisInitialized(_this));
          _this.targetNode = null;
          _this.startPosition = new Vec3();
          _this.endPosition = new Vec3();
          _this.direction = new Vec3();
          _this.middlePosition = new Vec3();
          return _this;
        }
        var _proto = QuestTargetLine.prototype;
        /**
         * Устанавливает цель для линии.
         */
        _proto.SetTarget = function SetTarget(target) {
          this.targetNode = target;
          if (this.lineMesh) {
            this.lineMesh.active = target !== null;
          }
        };
        _proto.lateUpdate = function lateUpdate() {
          if (!this.player || !this.lineMesh || !this.targetNode) {
            return;
          }
          if (!this.player.isValid || !this.targetNode.isValid) {
            this.SetTarget(null);
            return;
          }

          // Получаем мировые координаты игрока и цели.
          this.player.node.getWorldPosition(this.startPosition);
          this.targetNode.getWorldPosition(this.endPosition);

          // Линия должна находиться на уровне земли.
          this.startPosition.y = this.lineHeight;
          this.endPosition.y = this.lineHeight;

          // Направление от игрока к цели.
          Vec3.subtract(this.direction, this.endPosition, this.startPosition);
          var distance = this.direction.length();
          if (distance <= 0.01) {
            this.lineMesh.active = false;
            return;
          }
          this.direction.normalize();

          // Вычисляем середину между игроком и целью.
          Vec3.add(this.middlePosition, this.startPosition, this.endPosition);
          this.middlePosition.multiplyScalar(0.5);

          // Перемещаем полоску.
          this.lineMesh.setWorldPosition(this.middlePosition);

          // Масштабируем по длине и ширине.
          this.lineMesh.setScale(this.lineWidth, 1, distance / 10);

          // Поворачиваем полоску по направлению к цели.
          var angle = Math.atan2(this.direction.x, this.direction.z);
          this.lineMesh.setWorldRotationFromEuler(0, angle * 180 / Math.PI, 0);
          this.lineMesh.active = true;
        };
        return QuestTargetLine;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "lineMesh", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "lineWidth", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.15;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "lineHeight", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.05;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/QuestView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, ProgressBar, Sprite, SpriteFrame, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      ProgressBar = module.ProgressBar;
      Sprite = module.Sprite;
      SpriteFrame = module.SpriteFrame;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "31c82PvlphHoKOi4NX1Yq7k", "QuestView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var QuestView = exports('QuestView', (_dec = ccclass('QuestView'), _dec2 = property({
        type: Label,
        tooltip: 'Текст задания'
      }), _dec3 = property({
        type: ProgressBar,
        tooltip: 'Прогресс выполнения задания'
      }), _dec4 = property({
        type: Label,
        tooltip: 'Текст текущего прогресса задания'
      }), _dec5 = property({
        type: Sprite,
        tooltip: 'Компонент отображения рамки задания'
      }), _dec6 = property({
        type: Sprite,
        tooltip: 'Компонент отображения иконки задания'
      }), _dec7 = property({
        type: SpriteFrame,
        tooltip: 'Рамка для ресурсного задания'
      }), _dec8 = property({
        type: SpriteFrame,
        tooltip: 'Рамка для обычного задания'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(QuestView, _Component);
        function QuestView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "questLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "progressBar", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "counterLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backgroundSprite", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "questIconSprite", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "resourceTypeBackground", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "nonResourceTypeBackground", _descriptor7, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = QuestView.prototype;
        /**
         * Обновляет рамку в зависимости от типа задания.
         */
        _proto.UpdateBackground = function UpdateBackground(resourceType) {
          if (!this.backgroundSprite) return;
          this.backgroundSprite.spriteFrame = resourceType ? this.resourceTypeBackground : this.nonResourceTypeBackground;
        }

        /**
         * Устанавливает иконку задания.
         * Если спрайт отсутствует, компонент иконки скрывается.
         */;
        _proto.SetIcon = function SetIcon(spriteFrame) {
          if (!this.questIconSprite) return;
          if (!spriteFrame) {
            this.questIconSprite.node.active = false;
            return;
          }
          this.questIconSprite.spriteFrame = spriteFrame;
          this.questIconSprite.node.active = true;
        };
        return QuestView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "questLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "progressBar", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "counterLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "backgroundSprite", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "questIconSprite", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "resourceTypeBackground", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "nonResourceTypeBackground", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ResourceQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts', './BackpackComponent.ts', './PlantType.ts', './ResourceQuestType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Enum, Quest, BackpackComponent, PlantType, ResourceQuestType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      BackpackComponent = module.BackpackComponent;
    }, function (module) {
      PlantType = module.PlantType;
    }, function (module) {
      ResourceQuestType = module.ResourceQuestType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "77d6fysVJtCeJWixrh9rFgW", "ResourceQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ResourceQuest = exports('ResourceQuest', (_dec = ccclass('ResourceQuest'), _dec2 = property({
        type: Enum(ResourceQuestType),
        tooltip: 'Тип ресурса, который необходимо накопить'
      }), _dec3 = property({
        tooltip: 'Необходимое количество ресурсов',
        min: 1
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(ResourceQuest, _Quest);
        function ResourceQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "resourceType", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "requiredAmount", _descriptor2, _assertThisInitialized(_this));
          _this.currentAmount = 0;
          _this.backpack = null;
          _this.isSubscribed = false;
          return _this;
        }
        var _proto = ResourceQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }
          if (!this.player) {
            console.error('[ResourceQuest] Player is not assigned!');
            return;
          }
          this.backpack = this.player.backpack;
          if (!this.backpack) {
            console.error('[ResourceQuest] Player Backpack is missing!');
            return;
          }
          this.SubscribeToBackpack();
          this.CheckProgress();
        }

        /**
         * Проверяет текущее количество нужного ресурса.
         */;
        _proto.CheckProgress = function CheckProgress() {
          if (!this.backpack || this.GetResult()) {
            return;
          }
          switch (this.resourceType) {
            case ResourceQuestType.Flowers:
              this.currentAmount = this.backpack.getPlantCount(PlantType.Flowers);
              break;
            case ResourceQuestType.Mushrooms:
              this.currentAmount = this.backpack.getPlantCount(PlantType.Mushrooms);
              break;
            case ResourceQuestType.Berries:
              this.currentAmount = this.backpack.getPlantCount(PlantType.Berries);
              break;
            case ResourceQuestType.Money:
              this.currentAmount = this.backpack.money;
              break;
          }
          this.UpdateProgressView();
          if (this.currentAmount >= this.requiredAmount) {
            this.SetComplete();
            this.UnsubscribeFromBackpack();
            console.log('[ResourceQuest] Quest completed!');
          }
        }

        /**
         * Обрабатывает изменения растений в рюкзаке.
         */;
        _proto.OnPlantsChanged = function OnPlantsChanged(plantType, amount) {
          var requiredPlantType = this.GetRequiredPlantType();
          if (requiredPlantType === null || plantType !== requiredPlantType) {
            return;
          }
          this.currentAmount = amount;
          this.CheckProgress();
        }

        /**
         * Обрабатывает изменения количества денег.
         */;
        _proto.OnMoneyChanged = function OnMoneyChanged(amount) {
          if (this.resourceType !== ResourceQuestType.Money) {
            return;
          }
          this.currentAmount = amount;
          this.CheckProgress();
        }

        /**
         * Возвращает PlantType, соответствующий заданию.
         */;
        _proto.GetRequiredPlantType = function GetRequiredPlantType() {
          switch (this.resourceType) {
            case ResourceQuestType.Flowers:
              return PlantType.Flowers;
            case ResourceQuestType.Mushrooms:
              return PlantType.Mushrooms;
            case ResourceQuestType.Berries:
              return PlantType.Berries;
            default:
              return null;
          }
        }

        /**
         * Обновляет визуальный прогресс задания.
         */;
        _proto.UpdateProgressView = function UpdateProgressView() {
          var _this$questView2, _this$questView3;
          var progress = this.requiredAmount > 0 ? Math.min(this.currentAmount / this.requiredAmount, 1) : 1;
          if ((_this$questView2 = this.questView) != null && _this$questView2.progressBar) {
            this.questView.progressBar.progress = progress;
          }
          if ((_this$questView3 = this.questView) != null && _this$questView3.counterLabel) {
            this.questView.counterLabel.string = this.currentAmount + "/" + this.requiredAmount;
          }
        };
        _proto.SubscribeToBackpack = function SubscribeToBackpack() {
          if (!this.backpack || this.isSubscribed || this.GetResult()) {
            return;
          }
          this.backpack.events.on(BackpackComponent.EVENT_PLANTS_CHANGED, this.OnPlantsChanged, this);
          this.backpack.events.on(BackpackComponent.EVENT_MONEY_CHANGED, this.OnMoneyChanged, this);
          this.isSubscribed = true;
        };
        _proto.UnsubscribeFromBackpack = function UnsubscribeFromBackpack() {
          if (!this.backpack || !this.isSubscribed) {
            return;
          }
          this.backpack.events.off(BackpackComponent.EVENT_PLANTS_CHANGED, this.OnPlantsChanged, this);
          this.backpack.events.off(BackpackComponent.EVENT_MONEY_CHANGED, this.OnMoneyChanged, this);
          this.isSubscribed = false;
        };
        _proto.onEnable = function onEnable() {
          this.SubscribeToBackpack();
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromBackpack();
        };
        return ResourceQuest;
      }(Quest), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "resourceType", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return ResourceQuestType.Flowers;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "requiredAmount", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ResourceQuestType.ts", ['cc', './PlantType.ts'], function (exports) {
  var cclegacy, PlantType;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      PlantType = module.PlantType;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2a724RZt9hKI5Yfcd9L7Xcj", "ResourceQuestType", undefined);
      var ResourceQuestType = exports('ResourceQuestType', function (ResourceQuestType) {
        ResourceQuestType[ResourceQuestType["Flowers"] = PlantType.Flowers] = "Flowers";
        ResourceQuestType[ResourceQuestType["Mushrooms"] = PlantType.Mushrooms] = "Mushrooms";
        ResourceQuestType[ResourceQuestType["Berries"] = PlantType.Berries] = "Berries";
        ResourceQuestType[ResourceQuestType["Money"] = 3] = "Money";
        return ResourceQuestType;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/schema.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ee1e5ZxNm9FCbyV0Gm7VWV/", "schema", undefined);
      // AUTO-GENERATED from packages/sdk/src/ — do not edit here.
      // Source and rationale: packages/sdk/scripts/build-cocos.mjs
      /**
       * The contract for `pa-schema.json` — see `docs/system-design/04-sdk.md`.
       *
       * This file ties three places together: the extension/CLI produces the schema, the
       * web app builds the form from it, and the runtime uses it to know which
       * node/component a field id points at. Changing its shape is changing a three-way
       * contract — `schemaVersion` must go up with it.
       */

      var PA_SCHEMA_VERSION = exports('PA_SCHEMA_VERSION', 2);

      /**
       * Field type — used like an enum: `FieldType.IMAGE`, `FieldType.VEC3`, …
       *
       * The **values** (plain strings) are what gets written to `pa-schema.json`: that is
       * the three-way contract (extractor ⇄ web ⇄ runtime), so renaming a member in code
       * does **not** change the string on the wire and does not need a `schemaVersion`
       * bump. The runtime (`runtime/pa-runtime.js`) is plain JS and reads this value from
       * JSON.
       *
       * The type name and the const value are both called `FieldType`: TS allows a value
       * and a type with the same name, so you get both autocomplete (`FieldType.IMAGE`)
       * in the editor and `FieldType` usable as a type.
       */
      var FieldType = exports('FieldType', {
        NUMBER: 'number',
        STRING: 'string',
        BOOLEAN: 'boolean',
        COLOR: 'color',
        SELECT: 'select',
        IMAGE: 'image',
        AUDIO: 'audio',
        VEC2: 'vec2',
        VEC3: 'vec3',
        JSON: 'json'
      });
      /** Shorten a uuid for a field id. Six characters are enough to distinguish within one scene. */
      var shortUuid = exports('shortUuid', function shortUuid(uuid) {
        return uuid.replace(/-/g, '').slice(0, 6);
      });
      var makeFieldId = exports('makeFieldId', function makeFieldId(nodeUuid, property) {
        return shortUuid(nodeUuid) + "." + property;
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SellQuest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Quest.ts', './PlantShopComponent.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Quest, PlantShopComponent;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      Quest = module.Quest;
    }, function (module) {
      PlantShopComponent = module.PlantShopComponent;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "3a92aXvGFJLN5iJoFxgEoLV", "SellQuest", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SellQuest = exports('SellQuest', (_dec = ccclass('SellQuest'), _dec2 = property({
        type: PlantShopComponent,
        tooltip: 'Прилавок, на котором необходимо продавать товары'
      }), _dec3 = property({
        min: 1,
        tooltip: 'Количество единиц товара, которое необходимо продать'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Quest) {
        _inheritsLoose(SellQuest, _Quest);
        function SellQuest() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Quest.call.apply(_Quest, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "shop", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "requiredSales", _descriptor2, _assertThisInitialized(_this));
          _this.salesCount = 0;
          _this.isSubscribed = false;
          return _this;
        }
        var _proto = SellQuest.prototype;
        _proto.Init = function Init(questView, player) {
          var _this$questView;
          _Quest.prototype.Init.call(this, questView, player);
          this.salesCount = 0;
          if (!this.shop || !this.shop.isValid) {
            console.error('[SellQuest] PlantShopComponent is not assigned!');
            return;
          }
          if ((_this$questView = this.questView) != null && _this$questView.questLabel) {
            this.questView.questLabel.string = this.questText;
          }
          this.UpdateProgress();
          this.Subscribe();
        };
        _proto.Subscribe = function Subscribe() {
          if (this.isSubscribed || !this.shop || !this.shop.isValid || this.GetResult()) {
            return;
          }
          this.shop.node.on(PlantShopComponent.EVENT_ITEM_SOLD, this.OnItemSold, this);
          this.isSubscribed = true;
        };
        _proto.Unsubscribe = function Unsubscribe() {
          if (!this.isSubscribed || !this.shop || !this.shop.isValid) {
            this.isSubscribed = false;
            return;
          }
          this.shop.node.off(PlantShopComponent.EVENT_ITEM_SOLD, this.OnItemSold, this);
          this.isSubscribed = false;
        };
        _proto.OnItemSold = function OnItemSold() {
          if (this.GetResult()) {
            return;
          }
          this.salesCount++;
          this.UpdateProgress();
          if (this.salesCount >= this.requiredSales) {
            this.SetComplete();
            this.Unsubscribe();
          }
        };
        _proto.UpdateProgress = function UpdateProgress() {
          if (!this.questView) {
            return;
          }
          if (this.questView.progressBar) {
            this.questView.progressBar.progress = Math.min(this.salesCount / this.requiredSales, 1);
          }
          if (this.questView.counterLabel) {
            this.questView.counterLabel.string = this.salesCount + "/" + this.requiredSales;
          }
        };
        _proto.onEnable = function onEnable() {
          this.Subscribe();
        };
        _proto.onDisable = function onDisable() {
          this.Unsubscribe();
        };
        _proto.onDestroy = function onDestroy() {
          this.Unsubscribe();
        };
        return SellQuest;
      }(Quest), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "shop", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "requiredSales", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlowZoneComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Player.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, BoxCollider, Component, Player;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      BoxCollider = module.BoxCollider;
      Component = module.Component;
    }, function (module) {
      Player = module.Player;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "a5a87pG66NIF55r41h0HBs0", "SlowZoneComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SlowZoneComponent = exports('SlowZoneComponent', (_dec = ccclass('SlowZoneComponent'), _dec2 = property({
        type: BoxCollider,
        tooltip: 'Триггер зоны замедления'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SlowZoneComponent, _Component);
        function SlowZoneComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "triggerCollider", _descriptor, _assertThisInitialized(_this));
          _this.isSubscribed = false;
          return _this;
        }
        var _proto = SlowZoneComponent.prototype;
        _proto.onEnable = function onEnable() {
          this.SubscribeOnCollision();
        };
        _proto.onDisable = function onDisable() {
          this.UnsubscribeFromCollision();
        };
        _proto.onDestroy = function onDestroy() {
          this.UnsubscribeFromCollision();
        };
        _proto.SubscribeOnCollision = function SubscribeOnCollision() {
          if (this.isSubscribed) {
            return;
          }
          if (!this.triggerCollider) {
            console.error('[SlowZoneComponent] Trigger BoxCollider не назначен!');
            return;
          }
          this.triggerCollider.on('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.on('onTriggerExit', this.OnTriggerExit, this);
          this.isSubscribed = true;
        };
        _proto.UnsubscribeFromCollision = function UnsubscribeFromCollision() {
          if (!this.isSubscribed || !this.triggerCollider) {
            return;
          }
          this.triggerCollider.off('onTriggerEnter', this.OnTriggerEnter, this);
          this.triggerCollider.off('onTriggerExit', this.OnTriggerExit, this);
          this.isSubscribed = false;
        };
        _proto.OnTriggerEnter = function OnTriggerEnter(event) {
          var _player$movementCompo;
          var player = event.otherCollider.node.getComponent(Player);
          if (!player) {
            return;
          }
          (_player$movementCompo = player.movementComponent) == null || _player$movementCompo.EnterSlowZone();
        };
        _proto.OnTriggerExit = function OnTriggerExit(event) {
          var _player$movementCompo2;
          var player = event.otherCollider.node.getComponent(Player);
          if (!player) {
            return;
          }
          (_player$movementCompo2 = player.movementComponent) == null || _player$movementCompo2.ExitSlowZone();
        };
        return SlowZoneComponent;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "triggerCollider", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/StorageWorker.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Collector.ts', './PlantType.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Node, Enum, Vec3, Quat, Component, Collector, PlantType;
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
      Node = module.Node;
      Enum = module.Enum;
      Vec3 = module.Vec3;
      Quat = module.Quat;
      Component = module.Component;
    }, function (module) {
      Collector = module.Collector;
    }, function (module) {
      PlantType = module.PlantType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "377f9dUnclJjY0Q6ZRBRqh7", "StorageWorker", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var StorageWorker = exports('StorageWorker', (_dec = ccclass('StorageWorker'), _dec2 = property({
        type: Collector,
        tooltip: 'Коллектор сотрудника'
      }), _dec3 = property({
        type: Node,
        tooltip: 'Точка сдачи ресурсов у прилавка'
      }), _dec4 = property({
        type: Node,
        tooltip: 'Нода склада FieldStorage'
      }), _dec5 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растений, которые перевозит сотрудник'
      }), _dec6 = property({
        tooltip: 'Максимальное количество растений во внутреннем хранилище',
        min: 1
      }), _dec7 = property({
        tooltip: 'Скорость передвижения',
        min: 0
      }), _dec8 = property({
        tooltip: 'Скорость поворота в градусах в секунду',
        min: 0
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(StorageWorker, _Component);
        function StorageWorker() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "collector", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "shopPoint", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldStorageNode", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantType", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxPlants", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moveSpeed", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor7, _assertThisInitialized(_this));
          _this.storedPlants = 0;
          _this.reservedPlants = 0;
          _this.targetPosition = null;
          _this.onMoveComplete = null;
          _this.movementDirection = new Vec3();
          _this.currentPosition = new Vec3();
          _this.nextPosition = new Vec3();
          _this.targetRotation = new Quat();
          _this.isAtStorage = false;
          _this.isAtShop = false;
          _this.initialWorldY = 0;
          return _this;
        }
        var _proto = StorageWorker.prototype;
        _proto.start = function start() {
          this.initialWorldY = this.node.worldPosition.y;
          if (!this.collector) {
            console.error('[StorageWorker] Collector is not assigned!');
            return;
          }
          if (!this.fieldStorageNode) {
            console.error('[StorageWorker] FieldStorage Node is not assigned!');
            return;
          }
          if (!this.shopPoint) {
            console.error('[StorageWorker] Shop point is not assigned!');
            return;
          }
          if (!this.collector.collectionPoint) {
            console.error('[StorageWorker] Collection point is not assigned!');
            return;
          }
          this.collector.acceptedPlantType = this.plantType;
          this.collector.enabled = false;
          this.MoveToStorage();
        };
        _proto.update = function update(deltaTime) {
          if (!this.targetPosition) {
            return;
          }
          this.UpdateMovement(deltaTime);
        }

        /**
         * Отправляет сотрудника к складу.
         */;
        _proto.MoveToStorage = function MoveToStorage() {
          var _this2 = this;
          if (!this.fieldStorageNode || !this.fieldStorageNode.isValid) {
            console.error('[StorageWorker] FieldStorage Node is invalid!');
            return;
          }
          this.isAtStorage = false;
          this.isAtShop = false;
          this.collector.enabled = false;
          this.MoveTo(this.fieldStorageNode.worldPosition, function () {
            _this2.isAtStorage = true;
            _this2.collector.enabled = true;
            console.log('[StorageWorker] Reached storage!');
          });
        }

        /**
         * Отправляет сотрудника к прилавку.
         */;
        _proto.MoveToShop = function MoveToShop() {
          var _this3 = this;
          if (!this.shopPoint || !this.shopPoint.isValid) {
            console.error('[StorageWorker] Shop point is invalid!');
            return;
          }
          this.isAtStorage = false;
          this.isAtShop = false;
          this.collector.enabled = false;
          this.MoveTo(this.shopPoint.worldPosition, function () {
            _this3.isAtShop = true;
            _this3.collector.enabled = true;
            console.log('[StorageWorker] Reached shop!');
          });
        }

        /**
         * Перемещает сотрудника к указанной мировой позиции.
         */;
        _proto.MoveTo = function MoveTo(targetPosition, onComplete) {
          this.targetPosition = new Vec3(targetPosition.x, this.initialWorldY, targetPosition.z);
          this.onMoveComplete = onComplete != null ? onComplete : null;
        }

        /**
         * Обновляет движение и поворот сотрудника.
         */;
        _proto.UpdateMovement = function UpdateMovement(deltaTime) {
          if (!this.targetPosition) {
            return;
          }
          this.node.getWorldPosition(this.currentPosition);
          this.movementDirection.set(this.targetPosition.x - this.currentPosition.x, 0, this.targetPosition.z - this.currentPosition.z);
          var distance = this.movementDirection.length();
          if (distance <= 0.05) {
            this.FinishMovement();
            return;
          }
          this.movementDirection.normalize();

          // Поворот в направлении движения.
          var targetYaw = Math.atan2(this.movementDirection.x, this.movementDirection.z) * 180 / Math.PI;
          this.targetRotation.set(this.node.worldRotation);
          var currentEuler = this.node.eulerAngles;
          var angleDifference = targetYaw - currentEuler.y;
          while (angleDifference > 180) {
            angleDifference -= 360;
          }
          while (angleDifference < -180) {
            angleDifference += 360;
          }
          var rotationStep = this.rotationSpeed * deltaTime;
          var rotationDelta = Math.max(-rotationStep, Math.min(rotationStep, angleDifference));
          this.node.setRotationFromEuler(currentEuler.x, currentEuler.y + rotationDelta, currentEuler.z);

          // Перемещение по горизонтальной плоскости.
          var moveDistance = Math.min(this.moveSpeed * deltaTime, distance);
          Vec3.scaleAndAdd(this.nextPosition, this.currentPosition, this.movementDirection, moveDistance);
          this.node.setWorldPosition(this.nextPosition);
        }

        /**
         * Обрабатывает запрос склада на резервирование места.
         */;
        _proto.OnCapacityRequest = function OnCapacityRequest(plantType, amount, onComplete) {
          if (!this.isAtStorage || plantType !== this.plantType || amount <= 0) {
            onComplete(0);
            return;
          }
          var availableSpace = this.maxPlants - this.storedPlants - this.reservedPlants;
          var reservedAmount = Math.min(Math.floor(amount), Math.max(0, availableSpace));
          this.reservedPlants += reservedAmount;
          onComplete(reservedAmount);
        }

        /**
         * Получает растения, для которых ранее было зарезервировано место.
         */;
        _proto.OnResourcesCollectedReserved = function OnResourcesCollectedReserved(plantType, amount) {
          if (plantType !== this.plantType || amount <= 0) {
            return;
          }
          var acceptedAmount = Math.min(amount, this.reservedPlants);
          if (acceptedAmount <= 0) {
            return;
          }
          this.reservedPlants -= acceptedAmount;
          this.storedPlants += acceptedAmount;
          if (this.storedPlants >= this.maxPlants) {
            console.log('[StorageWorker] Inventory is full! Going to shop.');
            this.MoveToShop();
          }
        }

        /**
         * Освобождает зарезервированные места.
         */;
        _proto.OnReleaseReserved = function OnReleaseReserved(amount) {
          if (amount <= 0) {
            return;
          }
          this.reservedPlants = Math.max(0, this.reservedPlants - amount);
        };
        _proto.OnGetRequest = function OnGetRequest(plantType, amount, onComplete) {
          if (!this.isAtShop) {
            onComplete(false);
            return;
          }

          // Проверяем тип растений.
          if (plantType !== this.plantType) {
            onComplete(false);
            return;
          }

          // Проверяем количество.
          if (amount <= 0 || this.storedPlants < amount) {
            onComplete(false);
            return;
          }

          // Списываем ресурсы.
          this.storedPlants -= amount;
          console.log("[StorageWorker] Delivered: " + amount + ". Remaining: " + this.storedPlants);
          onComplete(true);

          // Если запас закончился, возвращаемся на склад.
          if (this.storedPlants <= 0) {
            console.log('[StorageWorker] Inventory is empty! Returning to storage.');
            this.MoveToStorage();
          }
        }

        /**
         * Завершает текущее перемещение.
         */;
        _proto.FinishMovement = function FinishMovement() {
          if (!this.targetPosition) {
            return;
          }
          this.node.setWorldPosition(this.targetPosition);
          this.targetPosition = null;
          var callback = this.onMoveComplete;
          this.onMoveComplete = null;
          callback == null || callback();
        };
        _proto.onEnable = function onEnable() {
          var _this$collector, _this$collector2, _this$collector3, _this$collector4;
          (_this$collector = this.collector) == null || _this$collector.events.on(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector2 = this.collector) == null || _this$collector2.events.on(Collector.EVENT_COLLECTED_RESERVED, this.OnResourcesCollectedReserved, this);
          (_this$collector3 = this.collector) == null || _this$collector3.events.on(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReserved, this);
          (_this$collector4 = this.collector) == null || _this$collector4.events.on(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$collector5, _this$collector6, _this$collector7, _this$collector8;
          (_this$collector5 = this.collector) == null || _this$collector5.events.off(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector6 = this.collector) == null || _this$collector6.events.off(Collector.EVENT_COLLECTED_RESERVED, this.OnResourcesCollectedReserved, this);
          (_this$collector7 = this.collector) == null || _this$collector7.events.off(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReserved, this);
          (_this$collector8 = this.collector) == null || _this$collector8.events.off(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
        };
        _createClass(StorageWorker, [{
          key: "storedAmount",
          get: function get() {
            return this.storedPlants;
          }
        }]);
        return StorageWorker;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "collector", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "shopPoint", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "fieldStorageNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "maxPlants", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "moveSpeed", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 720;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/TriggerTest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, BoxCollider, Component;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      BoxCollider = module.BoxCollider;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "15c47wBZq5BQqJJHNUaP/iS", "TriggerTest", undefined);
      var ccclass = _decorator.ccclass;
      var TriggerTest = exports('TriggerTest', (_dec = ccclass("TriggerTest"), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(TriggerTest, _Component);
        function TriggerTest() {
          return _Component.apply(this, arguments) || this;
        }
        var _proto = TriggerTest.prototype;
        _proto.start = function start() {
          var collider = this.getComponent(BoxCollider);
          if (!collider) {
            console.error("BoxCollider not found");
            return;
          }
          collider.on("onTriggerEnter", function (event) {
            console.log("[TEST] ENTER:", event.otherCollider.node.name);
          });
          collider.on("onTriggerStay", function (event) {
            console.log("[TEST] STAY:", event.otherCollider.node.name);
          });
          console.log("[TEST] Listener registered:", collider.needTriggerEvent);
        };
        return TriggerTest;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/version.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "a4795naw/pL2aWm6SUEQIHs", "version", undefined);
      // AUTO-GENERATED from packages/sdk/src/ — do not edit here.
      // Source and rationale: packages/sdk/scripts/build-cocos.mjs
      /**
       * Version của `@pa/sdk` — **một** hằng để chỗ đọc version không phải hardcode.
       *
       * Server so `meta.sdkVersion` với `MIN_SDK_VERSION`, và editor ghi giá trị này vào payload khi build. Hai
       * chỗ tự khai số là hai chỗ lệch được; hằng này đi kèm `package.json` (test `version.test.mjs` khoá lại).
       */
      var SDK_VERSION = exports('SDK_VERSION', '1.1.0');
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WorldStorageView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "dc176ikt6tD258U5F4kh1AK", "WorldStorageView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var WorldStorageView = exports('WorldStorageView', (_dec = ccclass('WorldStorageView'), _dec2 = property({
        type: [Node]
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(WorldStorageView, _Component);
        function WorldStorageView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "itemNodes", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = WorldStorageView.prototype;
        _proto.onLoad = function onLoad() {
          this.SetValue(0);
        }

        /**
         * Отображает заданное количество предметов.
         * Всегда отображаются первые N элементов массива.
         */;
        _proto.SetValue = function SetValue(value) {
          var count = Number.isFinite(value) ? Math.max(0, Math.min(this.itemNodes.length, Math.floor(value))) : 0;
          for (var i = 0; i < this.itemNodes.length; i++) {
            var item = this.itemNodes[i];
            if (!item) {
              continue;
            }
            item.active = i < count;
          }
        };
        return WorldStorageView;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "itemNodes", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvQmFja3BhY2tDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL0JhY2twYWNrU3RvcmFnZVZpZXcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9VSS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9VSS9CYWNrcGFja1VJLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vQnV0dG9uUXVlc3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9CdXllckNvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL0J1eWVyUXVldWVDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9CdXlab25lLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9DYW1lcmFGb2xsb3dlci50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL0Nhc2hSZWdpc3RlckNvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1VJL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1VJL0NoYXJhY3RlclN3YXBCdXR0b24udHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9BZGRpdGlvbmFsQ29uZGl0aW9uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL0FkZGl0aW9uYWxDb25kaXRpb24vQ2hhcmFjdGVyVHlwZUNvbmRpdGlvbi50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0NvbGxlY3Rvci50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0FuYWx5dGljcy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9BbmFseXRpY3MvRGVidWdBbmFseXRpY3MudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvZGVjb3JhdG9yLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vRGVzdGluYXRpb25RdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvRmllbGQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9GaWVsZFByb2Nlc3NpbmdRdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvRmllbGRTdG9yYWdlLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9GaWVsZFVwZ3JhZGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9GbHlpbmdPYmplY3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lQm9vdHN0cmFwcGVyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9HYXJkZW5CZWQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvaW5kZXgudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9Kb3lzdGljay50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0lucHV0L2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0lucHV0L0pveXN0aWNrSW5wdXQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9LZXlib2FyZElucHV0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvT2JqZWN0UG9vbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL09iamVjdFBvb2wudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvcGEudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9QaHlzaWNzRGVidWcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL1BsYW50LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRTaG9wQ29tcG9uZW50LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9QbGFudFR5cGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9OUEMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTlBDL1BsYW50V29ya2VyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvQW5hbHl0aWNzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0FuYWx5dGljcy9QbGF5YWJsZUFuYWx5dGljcy50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvUGxheWVyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9QbGF5ZXJBbmltYXRpb25Db21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL1BsYXllckNoYXJhY3RlclN0YXRlLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9QbGF5ZXJNb3ZlbWVudENvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvUGxheWVyU3RhdGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL09iamVjdFBvb2wvUG9vbEl0ZW1EYXRhLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvT2JqZWN0UG9vbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZS50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL1B1cmNoYXNlUXVlc3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL1F1ZXN0RGVidWcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdE1hbmFnZXIudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdFRhcmdldExpbmUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdFZpZXcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9SZXNvdXJjZVF1ZXN0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vUmVzb3VyY2VRdWVzdFR5cGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvc2NoZW1hLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vU2VsbFF1ZXN0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvU2xvd1pvbmVDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9OUEMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTlBDL1N0b3JhZ2VXb3JrZXIudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9UcmlnZ2VyVGVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL3BhLXNkay92ZXJzaW9uLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvV29ybGRTdG9yYWdlVmlldy50cyJdLCJuYW1lcyI6WyJjY2NsYXNzIiwiX2RlY29yYXRvciIsInByb3BlcnR5IiwiQmFja3BhY2tDb21wb25lbnQiLCJfZGVjIiwiX2RlYzIiLCJ0b29sdGlwIiwibWluIiwiX2RlYzMiLCJfZGVjNCIsInZpc2libGUiLCJlbmFibGVfbWF4X2NhcGFjaXR5IiwiX2RlYzUiLCJ0eXBlIiwiQmFja3BhY2tTdG9yYWdlVmlldyIsIl9jbGFzcyIsIl9jbGFzczIiLCJfY2xhc3MzIiwiX0NvbXBvbmVudCIsIl9pbmhlcml0c0xvb3NlIiwiX3RoaXMiLCJfbGVuIiwiYXJndW1lbnRzIiwibGVuZ3RoIiwiYXJncyIsIkFycmF5IiwiX2tleSIsImNhbGwiLCJhcHBseSIsImNvbmNhdCIsIl9pbml0aWFsaXplckRlZmluZVByb3BlcnR5IiwiX2Rlc2NyaXB0b3IiLCJfYXNzZXJ0VGhpc0luaXRpYWxpemVkIiwiX2Rlc2NyaXB0b3IyIiwiX2Rlc2NyaXB0b3IzIiwiX2Rlc2NyaXB0b3I0IiwiY29sbGVjdGlvblBvaW50Iiwib25Nb25leUNoYW5nZWQiLCJvblBsYW50c0NoYW5nZWQiLCJldmVudHMiLCJFdmVudFRhcmdldCIsInBsYW50cyIsIk1hcCIsInJlc2VydmVkQ2FwYWNpdHkiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJzdGFydCIsInN0b3JhZ2VWaWV3IiwiY29uc29sZSIsImVycm9yIiwiU3RvcmFnZVRvcFBvc2l0aW9uIiwiZ2V0QXZhaWxhYmxlQ2FwYWNpdHkiLCJJbmZpbml0eSIsIk1hdGgiLCJtYXgiLCJtYXhfY2FwYWNpdHkiLCJnZXRUb3RhbENvdW50IiwiY2FuQWNjZXB0UGxhbnRzIiwiYW1vdW50IiwiVHJ5UmVzZXJ2ZUNhcGFjaXR5IiwicmVxdWVzdGVkQW1vdW50IiwiZmxvb3IiLCJyZXNlcnZlZEFtb3VudCIsIlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5IiwiQWRkUmVzZXJ2ZWRQbGFudCIsInBsYW50VHlwZSIsImFjY2VwdGVkQW1vdW50IiwiQWRkUGxhbnRJbnRlcm5hbCIsImFkZFBsYW50IiwiX3RoaXMkcGxhbnRzJGdldCIsIl90aGlzJG9uUGxhbnRzQ2hhbmdlZCIsImN1cnJlbnRBbW91bnQiLCJnZXQiLCJuZXdBbW91bnQiLCJzZXQiLCJpIiwiQWRkIiwiZW1pdCIsIkVWRU5UX1BMQU5UU19DSEFOR0VEIiwiZ2V0UGxhbnRDb3VudCIsIl90aGlzJHBsYW50cyRnZXQyIiwicmVtb3ZlUGxhbnQiLCJfdGhpcyRvblBsYW50c0NoYW5nZWQyIiwicmVtb3ZlZEFtb3VudCIsInJlbWFpbmluZ0Ftb3VudCIsIlJlbW92ZSIsInRha2VBbGxQbGFudHMiLCJ0b3RhbCIsIl9pdGVyYXRvciIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJ2YWx1ZXMiLCJfc3RlcCIsImRvbmUiLCJ2YWx1ZSIsImFkZE1vbmV5IiwiX3RoaXMkb25Nb25leUNoYW5nZWQiLCJtb25leSIsIkVWRU5UX01PTkVZX0NIQU5HRUQiLCJzcGVuZE1vbmV5IiwiX3RoaXMkb25Nb25leUNoYW5nZWQyIiwiQ29tcG9uZW50IiwiX2FwcGx5RGVjb3JhdGVkRGVzY3JpcHRvciIsImNvbmZpZ3VyYWJsZSIsImVudW1lcmFibGUiLCJ3cml0YWJsZSIsImluaXRpYWxpemVyIiwiX1JGIiwicG9wIiwiUHJlZmFiIiwiX2RlYzYiLCJfZGVjNyIsIkNvbGxlY3RvciIsIl9kZXNjcmlwdG9yNSIsIl9kZXNjcmlwdG9yNiIsImFsbFBsYW50VHlwZXMiLCJ2aXNpYmxlSXRlbXMiLCJzdG9yYWdlVG9wTm9kZSIsIm9uTG9hZCIsIk5vZGUiLCJzZXRQYXJlbnQiLCJub2RlIiwiVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uIiwiY29sbGVjdG9yIiwiQ2hhbmdlQ29sbGVjdFBvaW50IiwicHVzaCIsIm1heENhcGFjaXR5IiwiQ3JlYXRlVmlzdWFsSXRlbSIsIml0ZW1JbmRleCIsIndhcm4iLCJzcGxpY2UiLCJ2aXN1YWxJdGVtIiwiZGVzdHJveSIsIm5leHRQbGFudFR5cGUiLCJVcGRhdGVWaXN1YWxQb3NpdGlvbnMiLCJwcmVmYWIiLCJHZXRQcmVmYWIiLCJpdGVtTm9kZSIsImluc3RhbnRpYXRlIiwic2V0UG9zaXRpb24iLCJ2aWV3T2Zmc2V0IiwiUGxhbnRUeXBlIiwiRmxvd2VycyIsImZsb3dlcnNQcmVmYWIiLCJNdXNocm9vbXMiLCJtdXNocm9vbXNQcmVmYWIiLCJCZXJyaWVzIiwiYmVycmllc1ByZWZhYiIsIl9jcmVhdGVDbGFzcyIsImtleSIsIkJhY2twYWNrVUkiLCJQbGF5ZXIiLCJMYWJlbCIsInJlZnJlc2hVSSIsIl90aGlzJHBsYXllciIsImJhY2twYWNrIiwicGxheWVyIiwidXBkYXRlUGxhbnRMYWJlbCIsImZsb3dlcnNMYWJlbCIsIm11c2hyb29tc0xhYmVsIiwiYmVycmllc0xhYmVsIiwicmVmcmVzaE1vbmV5VUkiLCJfdGhpcyRwbGF5ZXIyIiwibW9uZXlMYWJlbCIsInN0cmluZyIsImFjdGl2ZSIsImJpbmRCYWNrcGFjayIsIm9uRGVzdHJveSIsIl90aGlzJHBsYXllcjMiLCJfdGhpcyRwbGF5ZXI0IiwiX3RoaXMyIiwibGFiZWwiLCJwbGFudE5hbWUiLCJoYXNQbGFudHMiLCJwYXJlbnQiLCJCdXR0b25RdWVzdCIsIkJ1dHRvbiIsIl9RdWVzdCIsImlzU3Vic2NyaWJlZCIsImlzSW5pdGlhbGl6ZWQiLCJJbml0IiwicXVlc3RWaWV3IiwiX3RoaXMkcXVlc3RWaWV3IiwicXVlc3RMYWJlbCIsInF1ZXN0VGV4dCIsImFkZGl0aW9uYWxDb25kaXRpb24iLCJjb25kaXRpb24iLCJDaGVja0NvbmRpdGlvbiIsIlNldENvbXBsZXRlIiwidGFyZ2V0QnV0dG9uIiwiU3Vic2NyaWJlVG9CdXR0b24iLCJHZXRSZXN1bHQiLCJvbiIsIkV2ZW50VHlwZSIsIlRPVUNIX0VORCIsIk9uQnV0dG9uQ2xpY2tlZCIsIlVuc3Vic2NyaWJlRnJvbUJ1dHRvbiIsIm9mZiIsImludGVyYWN0YWJsZSIsImxvZyIsIm9uRW5hYmxlIiwib25EaXNhYmxlIiwiUXVlc3QiLCJCdXllckNvbXBvbmVudCIsIkVudW0iLCJQb29sSXRlbVR5cGUiLCJfZGVzY3JpcHRvcjciLCJpc01vdmluZyIsInRhcmdldFBvc2l0aW9uIiwiVmVjMyIsInBsYW50U2hvcCIsIm1vdmVDb21wbGV0ZUNhbGxiYWNrIiwicmVhZHlUb0J1eSIsInB1cmNoYXNlZEdvb2RzIiwicGVuZGluZ1BheW1lbnRzIiwicHVyY2hhc2VBY2N1bXVsYXRvciIsInJlbWFpbmluZ0dvb2RzTGFiZWwiLCJNb3ZlVG8iLCJvbkNvbXBsZXRlIiwieCIsInkiLCJ6IiwiZHgiLCJwb3NpdGlvbiIsImR6IiwiZmluaXNoTW92ZW1lbnQiLCJ1cGRhdGVNb3ZlbWVudCIsImRlbHRhVGltZSIsImN1cnJlbnRQb3NpdGlvbiIsImRpc3RhbmNlIiwic3FydCIsImRpcmVjdGlvblgiLCJkaXJlY3Rpb25aIiwidGFyZ2V0QW5nbGUiLCJhdGFuMiIsIlBJIiwiY3VycmVudEFuZ2xlIiwiZXVsZXJBbmdsZXMiLCJkaWZmZXJlbmNlIiwibWF4Um90YXRpb25TdGVwIiwicm90YXRpb25TcGVlZCIsInJvdGF0aW9uU3RlcCIsInNldFJvdGF0aW9uRnJvbUV1bGVyIiwibW92ZURpc3RhbmNlIiwibW92ZVNwZWVkIiwiY2FsbGJhY2siLCJTdGFydEJ1eWluZyIsImdvb2RzVG9CdXkiLCJjaGVja1B1cmNoYXNlQ29tcGxldGlvbiIsIlVwZGF0ZVJlbWFpbmluZ0dvb2RzTGFiZWwiLCJ1cGRhdGVCdXlpbmciLCJwdXJjaGFzZXNQZXJTZWNvbmQiLCJpbnRlcnZhbCIsInRyeUJ1eU9uZSIsImNhc2hSZWdpc3RlciIsImZsaWdodFN0YXJ0UG9pbnQiLCJwYXltZW50U3RhcnRQb2ludCIsImlzVmFsaWQiLCJzY2VuZSIsIm9iamVjdFBvb2wiLCJPYmplY3RQb29sIiwiSW5zdGFuY2UiLCJmbHlpbmdPYmplY3QiLCJEZXF1ZXVlIiwiZmx5aW5nQ3VycmVuY3lUeXBlIiwiVHJ5VGFrZU9uZUZvckJ1eWVyIiwiRW5xdWV1ZSIsIlBsYW50U2hvcENvbXBvbmVudCIsIkVWRU5UX0lURU1fU09MRCIsImZseWluZ05vZGUiLCJzZXRXb3JsZFBvc2l0aW9uIiwid29ybGRQb3NpdGlvbiIsInN0YXJ0RmxpZ2h0IiwiRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEIiwicmVtYWluaW5nR29vZHMiLCJ1cGRhdGUiLCJNb25leSIsIkJ1eWVyUXVldWVDb21wb25lbnQiLCJfZGVjOCIsIkJ1eVpvbmUiLCJpc1F1ZXVlU3RhcnRlZCIsImlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrIiwiYnV5ZXJzIiwiVHJ5U3RhcnRRdWV1ZSIsIndhaXRGaWVsZFVubG9jayIsIkluaXRpYWxpemVRdWV1ZSIsImZpZWxkQnV5Wm9uZSIsIklzUHVyY2hhc2VkIiwiT25GaWVsZFVubG9ja2VkIiwidmFsaWRhdGVSZWZlcmVuY2VzIiwic3Bhd25CdXllckF0UXVldWVJbmRleCIsIlNwYXduTmV4dEJ1eWVyIiwibmV4dEluZGV4IiwicXVldWVQb2ludHMiLCJpbmRleCIsIl90aGlzJG5vZGUkcGFyZW50IiwiYnV5ZXJQcmVmYWIiLCJzcGF3blBvaW50IiwidGFyZ2V0UG9pbnQiLCJidXllck5vZGUiLCJidXllciIsImdldENvbXBvbmVudCIsIm9uY2UiLCJvbkJ1eWVyUHVyY2hhc2VDb21wbGV0ZWQiLCJtb3ZlQnV5ZXJUb1F1ZXVlUG9pbnQiLCJfdGhpczMiLCJnZXRMb2NhbFBvc2l0aW9uIiwib25CdXllclJlYWNoZWRRdWV1ZVBvaW50IiwiaW5kZXhPZiIsImV4aXRQb2ludCIsImV4aXRQb3NpdGlvbiIsInBvaW50IiwicmVzdWx0IiwiaW52ZXJzZVRyYW5zZm9ybVBvaW50IiwiVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2siLCJCb3hDb2xsaWRlciIsImNvbGxlY3RlZEFtb3VudCIsImN1cnJlbnRQbGF5ZXIiLCJpc1B1cmNoYXNlZCIsIlN1YnNjcmliZU9uQ29sbGlzaW9uIiwiVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwiLCJVbnN1YnNjcmliZUZyb21Db2xsaXNpb24iLCJTdG9wQ29sbGVjdGlvbiIsInRyaWdnZXJDb2xsaWRlciIsIk9uVHJpZ2dlckVudGVyIiwiT25UcmlnZ2VyRXhpdCIsImV2ZW50Iiwib3RoZXJDb2xsaWRlciIsIlN0YXJ0Q29sbGVjdGlvbiIsImNvbGxlY3Rpb25SYXRlIiwidW5zY2hlZHVsZSIsIkNvbGxlY3RNb25leSIsInNjaGVkdWxlIiwicmVtYWluaW5nQ29zdCIsInB1cmNoYXNlQ29zdCIsIkNvbXBsZXRlUHVyY2hhc2UiLCJhbW91bnRUb1NwZW5kIiwiYW1vdW50UGVyQ29sbGVjdGlvbiIsInN1Y2Nlc3MiLCJFVkVOVF9QVVJDSEFTRV9QUk9HUkVTUyIsIkxhdW5jaEZseWluZ01vbmV5IiwiX09iamVjdFBvb2wkSW5zdGFuY2UiLCJmbHlpbmdPYmplY3RUeXBlIiwicHVyY2hhc2VDb3N0TGFiZWwiLCJDYW1lcmFGb2xsb3dlciIsImluaXRpYWxPZmZzZXQiLCJkZXNpcmVkUG9zaXRpb24iLCJ0YXJnZXQiLCJzdWJ0cmFjdCIsInQiLCJleHAiLCJzbW9vdGhTcGVlZCIsImxlcnAiLCJDYXNoUmVnaXN0ZXJDb21wb25lbnQiLCJXb3JsZFN0b3JhZ2VWaWV3Iiwic3RvcmVkTW9uZXkiLCJ0cmFuc2ZlckFjY3VtdWxhdG9yIiwiaW5pdGlhbE1vbmV5IiwidXBkYXRlU3RvcmFnZVZpZXciLCJvblRyaWdnZXJFbnRlciIsIm9uVHJpZ2dlckV4aXQiLCJ0cmFuc2ZlcnNQZXJTZWNvbmQiLCJ0cmFuc2ZlckludGVydmFsIiwidHJhbnNmZXJNb25leVRvUGxheWVyIiwiTnVtYmVyIiwiaXNGaW5pdGUiLCJnZXRNb25leSIsImZseWluZ01vbmV5VHlwZSIsInJld2FyZCIsIm1vbmV5UGVyVHJhbnNmZXIiLCJfT2JqZWN0UG9vbCRJbnN0YW5jZTIiLCJTZXRWYWx1ZSIsIkNoYXJhY3RlclN3YXBCdXR0b24iLCJidXR0b24iLCJDTElDSyIsIl90aGlzJGJ1dHRvbiIsIlBsYXlhYmxlQW5hbHl0aWNzIiwiVHJhY2tFdmVudCIsIlN3YXBDaGFyYWN0ZXIiLCJDaGFyYWN0ZXJUeXBlQ29uZGl0aW9uIiwiUGxheWVyQ2hhcmFjdGVyU3RhdGUiLCJDaGFyYWN0ZXJTdGF0ZSIsInJlcXVpcmVkQ2hhcmFjdGVyU3RhdGUiLCJDaGFyYWN0ZXIxIiwiYWNjZXB0ZWRQbGFudFR5cGUiLCJpc1Byb2Nlc3NpbmciLCJwcm9jZXNzaW5nQ291bnQiLCJTdGFydFByb2Nlc3NpbmciLCJFbmRQcm9jZXNzaW5nIiwiQ29sbGVjdCIsIkVWRU5UX0NPTExFQ1RFRCIsImVuYWJsZWQiLCJhY3RpdmVJbkhpZXJhcmNoeSIsIkVWRU5UX0NBUEFDSVRZX1JFUVVFU1QiLCJDb2xsZWN0UmVzZXJ2ZWQiLCJFVkVOVF9DT0xMRUNURURfUkVTRVJWRUQiLCJFVkVOVF9SRUxFQVNFX1JFU0VSVkVEIiwiVHJ5R2V0RnJvbUNvbGxlY3RvciIsIkVWRU5UX0dFVF9SRVFVRVNUIiwiRGVidWdBbmFseXRpY3MiLCJldmVudE5hbWUiLCJwYXJhbWV0ZXJzIiwicmVnaXN0cnkiLCJyZXNvbHZlQ2xhc3NOYW1lIiwiX2N0b3IkbmFtZSIsImN0b3IiLCJjb25zdHJ1Y3RvciIsIm5hbWUiLCJwYUZpZWxkIiwib3B0aW9ucyIsInByb3BlcnR5S2V5IiwiX3JlZ2lzdHJ5JGdldCIsImNsYXNzTmFtZSIsImxpc3QiLCJfZXh0ZW5kcyIsImdldFJlZ2lzdGVyZWRGaWVsZHMiLCJmcm9tIiwiZmxhdCIsImdldEZpZWxkc09mQ2xhc3MiLCJfcmVnaXN0cnkkZ2V0MiIsIl9fcmVzZXRSZWdpc3RyeSIsImNsZWFyIiwiRGVzdGluYXRpb25RdWVzdCIsImlzQ2hlY2tpbmdEaXN0YW5jZSIsInRhcmdldE5vZGUiLCJDaGVja0Rpc3RhbmNlIiwicGxheWVyUG9zaXRpb24iLCJ0aHJlc2hvbGQiLCJDb21wbGV0ZVF1ZXN0IiwiRmllbGQiLCJHYXJkZW5CZWQiLCJzdWJzY3JpYmVkR2FyZGVuQmVkcyIsImNsZWFyZWRHYXJkZW5CZWRzIiwiU2V0IiwiYnVzaGVzVG9DbGVhckNvdW50IiwiaXNQcm9jZXNzZWQiLCJwbGFudFByZWZhYiIsImdhcmRlbkJlZHMiLCJiZWQiLCJTZXR1cCIsImZseWluZ1BsYW50VHlwZSIsImdyb3dQbGFudHNPblN0YXJ0IiwiR3Jvd1BsYW50IiwiU2V0UHJvY2Vzc2VkIiwiT25QdXJjaGFzZUNvbXBsZXRlZCIsIl90aGlzJGZpZWxkQnV5Wm9uZSIsIl9pdGVyYXRvcjIiLCJfc3RlcDIiLCJFVkVOVF9CVVNIX1JFTU9WRUQiLCJPbkJ1c2hSZW1vdmVkIiwiX2l0ZXJhdG9yMyIsIl9zdGVwMyIsIkVuYWJsZUJ1c2hMb2NrIiwiRVZFTlRfUFJPR1JFU1NfQ0hBTkdFRCIsIlN0YXJ0RmllbGRHcm93dGgiLCJoYXMiLCJhZGQiLCJzaXplIiwiX2l0ZXJhdG9yNCIsIl9zdGVwNCIsIl9pdGVyYXRvcjUiLCJfc3RlcDUiLCJFVkVOVF9GSUVMRF9QUk9DRVNTRUQiLCJGaWVsZFByb2Nlc3NpbmdRdWVzdCIsInRhcmdldEZpZWxkIiwiQ2hlY2tQcm9jZXNzaW5nIiwiSXNQcm9jZXNzZWQiLCJTdWJzY3JpYmVUb0ZpZWxkIiwiVXBkYXRlUHJvZ3Jlc3MiLCJPblByb2dyZXNzQ2hhbmdlZCIsIk9uRmllbGRQcm9jZXNzZWQiLCJVbnN1YnNjcmliZUZyb21GaWVsZCIsIlRvdGFsQmVkcyIsImNsZWFyZWQiLCJDbGVhcmVkQmVkcyIsInByb2dyZXNzQmFyIiwicHJvZ3Jlc3MiLCJjb3VudGVyTGFiZWwiLCJGaWVsZFN0b3JhZ2UiLCJzdG9yZWRQbGFudHMiLCJjdXJyZW50Q29sbGVjdG9yIiwiT25UcmlnZ2VyU3RheSIsIlRyYW5zZmVyUGxhbnRUb0NvbGxlY3RvciIsIlN0YXNoIiwicGxhbnRzVG9BZGQiLCJVcGRhdGVTdG9yYWdlVmlldyIsIl90aGlzJHN0b3JhZ2VWaWV3Iiwic3RvcmFnZUxhYmVsIiwidG9TdHJpbmciLCJGaWVsZFVwZ3JhZGUiLCJ1cGdyYWRlIiwiX3RoaXMkZmllbGRCdXlab25lMiIsIkZseWluZ09iamVjdCIsInN0YXJ0UG9zaXRpb24iLCJlbGFwc2VkVGltZSIsIm9uRmxpZ2h0Q29tcGxldGUiLCJpc0ZseWluZyIsInBvb2xSZXR1cm5DYWxsYmFjayIsImlzUmVsZWFzZWQiLCJTZXRQb29sUmV0dXJuQ2FsbGJhY2siLCJzdGFydFBvaW50IiwiZmluaXNoRmxpZ2h0IiwiZmxpZ2h0RHVyYXRpb24iLCJ2ZXJ0aWNhbE9mZnNldCIsImFyY0hlaWdodCIsImFycml2YWxEaXN0YW5jZSIsIkdhbWVCb290c3RyYXBwZXIiLCJJbml0aWFsaXplR2FtZSIsIkluaXRpYWxpemVBbmFseXRpY3MiLCJJbml0aWFsaXplT2JqZWN0UG9vbCIsIlN0YXJ0U2Vzc2lvbiIsIkluaXRpYWxpemUiLCJoYXNCdXNoZXMiLCJwbGFudCIsImhhc1BsYW50IiwiaXNGdWxseUdyb3duIiwiaW5pdGlhbFBsYW50U2NhbGUiLCJncm93dGhUd2VlbiIsImhhcnZlc3RUd2VlbiIsImlzSGFydmVzdGluZyIsInJlc2VydmVkQ29sbGVjdG9yIiwiZ3Jvd3RoQ29vbGRvd25DYWxsYmFjayIsImJ1c2hNb2RlbCIsIl90aGlzJGdyb3d0aFR3ZWVuIiwiX3RoaXMkaGFydmVzdFR3ZWVuIiwiX3RoaXMkdHJpZ2dlckNvbGxpZGVyIiwic3RvcCIsIlJlbGVhc2VQZW5kaW5nUmVzZXJ2YXRpb24iLCJwbGFudFNwYXduUG9pbnQiLCJwbGFudE5vZGUiLCJQbGFudCIsInNjYWxlIiwiYWRkQ2hpbGQiLCJzZXRTY2FsZSIsIm90aGVyTm9kZSIsIkNoYXJhY3RlcjIiLCJSZW1vdmVCdXNoTG9jayIsIkNvbGxlY3RQbGFudCIsIl90aGlzJGdyb3d0aFR3ZWVuMiIsIl90aGlzJGhhcnZlc3RUd2VlbjIiLCJpc1BsYXllckNvbGxlY3RvciIsInR3ZWVuIiwidG8iLCJoYXJ2ZXN0RHVyYXRpb24iLCJlYXNpbmciLCJoYXJ2ZXN0RWFzaW5nIiwiTGF1bmNoRmx5aW5nUGxhbnQiLCJza2lwQW5pbWF0aW9uIiwic2tpcEdyb3dDb29sZG93biIsIl90aGlzJHBsYW50JGdyb3d0aENvbyIsIl90aGlzJHBsYW50IiwiZ3JvdyIsIl90aGlzMyRncm93dGhUd2VlbiIsImdyb3d0aER1cmF0aW9uIiwiY2xvbmUiLCJncm93dGhFYXNpbmciLCJzY2hlZHVsZU9uY2UiLCJncm93dGhDb29sZG93biIsIl90aGlzJHBsYW50MiIsIl90aGlzNCIsIkRlbGl2ZXJQbGFudCIsIl90aGlzJHJlc2VydmVkQ29sbGVjdCIsImluc3RhbmNlIiwiU0VUX0pPWVNUSUNLX1RZUEUiLCJEaXJlY3Rpb25UeXBlIiwiU3BlZWRUeXBlIiwiSm95c3RpY2tUeXBlIiwiSm95c3RpY2siLCJkaXNwbGF5TmFtZSIsIlZlYzIiLCJfZGVjOSIsIkNDSW50ZWdlciIsIl9kZXNjcmlwdG9yOCIsIl90aGlzJGJhY2tncm91bmQiLCJkb3QiLCJyaW5nIiwidWlUcmFuc2Zvcm0iLCJVSVRyYW5zZm9ybSIsInJhZGl1cyIsInJpbmdTaXplIiwiU2l6ZSIsInNldENvbnRlbnRTaXplIiwiYmFja2dyb3VuZCIsIl9pbml0VG91Y2hFdmVudCIsInVpT3BhY2l0eSIsIlVJT3BhY2l0eSIsImpveXN0aWNrVHlwZSIsIkZPTExPVyIsIm9wYWNpdHkiLCJfb25TZXRKb3lzdGlja1R5cGUiLCJGSVhFRCIsIklucHV0IiwiVE9VQ0hfU1RBUlQiLCJfdG91Y2hTdGFydEV2ZW50IiwiVE9VQ0hfTU9WRSIsIl90b3VjaE1vdmVFdmVudCIsIl90b3VjaEVuZEV2ZW50IiwiVE9VQ0hfQ0FOQ0VMIiwidG91Y2hQb3MiLCJHZXRMb2NhbFRvdWNoUG9zaXRpb24iLCJfc3RpY2tQb3MiLCJnZXRQb3NpdGlvbiIsIm1vdmVWZWMiLCJzcGVlZFR5cGUiLCJOT1JNQUwiLCJub3JtYWxpemUiLCJtdWx0aXBseVNjYWxhciIsIkZBU1QiLCJTVE9QIiwiX3RoaXMkcmluZyIsImxvY2F0aW9uIiwiZ2V0VUlMb2NhdGlvbiIsImNvbnZlcnRUb05vZGVTcGFjZUFSIiwiQUxMIiwiSm95c3RpY2tJbnB1dCIsImpveXN0aWNrIiwiT25Kb3lzdGlja01vdmUiLCJPbkpveXN0aWNrRW5kIiwiZGF0YSIsIm1vdmVtZW50Q29tcG9uZW50Iiwic2V0RGlyZWN0aW9uIiwiS2V5Ym9hcmRJbnB1dCIsInByZXNzZWRLZXlzIiwiaW5wdXQiLCJLRVlfRE9XTiIsIm9uS2V5RG93biIsIktFWV9VUCIsIm9uS2V5VXAiLCJzZW5kRGlyZWN0aW9uIiwia2V5Q29kZSIsIktleUNvZGUiLCJLRVlfQSIsIktFWV9EIiwiS0VZX1ciLCJLRVlfUyIsIlBvb2xJdGVtRGF0YSIsInBvb2xzIiwicG9vbERhdGEiLCJwb29sSXRlbXMiLCJpdGVtIiwiT2JqZWN0UHJlZmFiIiwiVHlwZSIsIkluaXRpYWxpemF0aW9uQW1vdW50IiwiQ3JlYXRlT2JqZWN0IiwicG9vbCIsInNoaWZ0Iiwic29tZSIsIm9iamVjdCIsIlNJR05BVFVSRSIsIm1lc3NhZ2UiLCJ3IiwiX1BBIiwiZ2xvYmFsVGhpcyIsIlBBIiwiY2hhbm5lbCIsIl9yZWYiLCJmaWVsZElkIiwiZmFsbGJhY2siLCJnIiwiY3RhQ2xpY2siLCJnYW1lRW5kIiwiZ2FtZVJldHJ5IiwiZ2FtZVN0YXJ0IiwiY2IiLCJnYW1lQ2xvc2UiLCJQaHlzaWNzRGVidWciLCJQaHlzaWNzU3lzdGVtIiwiZW5hYmxlIiwic3RvcmVkQW1vdW50IiwiY29sbGVjdG9ycyIsInJlcXVlc3RQZW5kaW5nIiwiX2xvb3AiLCJfc3RlcCR2YWx1ZSIsInN0YXRlIiwicGxhbnRzUGVyU2Vjb25kIiwiYW1vdW50VG9UcmFuc2ZlciIsImxhdW5jaFJlc291cmNlIiwiX3JldCIsImZsaWdodFRhcmdldFBvaW50IiwiZmx5aW5nUmVzb3VyY2VUeXBlIiwiUGxhbnRXb3JrZXIiLCJSaWdpZEJvZHkiLCJfZGVjMTAiLCJfZGVjMTEiLCJfZGVjMTIiLCJfZGVzY3JpcHRvcjkiLCJfZGVzY3JpcHRvcjEwIiwiX2Rlc2NyaXB0b3IxMSIsIm9uTW92ZUNvbXBsZXRlIiwiY3VycmVudEdhcmRlbkJlZCIsInNlYXJjaFRpbWVyIiwibW92ZW1lbnREaXJlY3Rpb24iLCJuZXh0UG9zaXRpb24iLCJ0YXJnZXRSb3RhdGlvbiIsIlF1YXQiLCJpbml0aWFsV29ybGRZIiwicmlnaWRCb2R5IiwiZmllbGQiLCJmaWVsZEVudHJ5UG9pbnQiLCJHb1RvRmllbGRFbnRyeSIsIklzUmVhZHlGb3JIYXJ2ZXN0IiwiQ2FuY2VsQ3VycmVudFRhcmdldCIsIkZpbmROZXh0R2FyZGVuQmVkIiwiVXBkYXRlTW92ZW1lbnQiLCJGaW5kTmVhcmVzdFJlYWR5R2FyZGVuQmVkIiwibmVhcmVzdEJlZCIsIm5lYXJlc3REaXN0YW5jZSIsImdhcmRlbkJlZCIsInNlYXJjaEludGVydmFsIiwiT25BcnJpdmVkQXRHYXJkZW5CZWQiLCJnZXRXb3JsZFBvc2l0aW9uIiwiRmluaXNoTW92ZW1lbnQiLCJ0YXJnZXRZYXciLCJjdXJyZW50RXVsZXIiLCJhbmdsZURpZmZlcmVuY2UiLCJyb3RhdGlvbkRlbHRhIiwic2NhbGVBbmRBZGQiLCJPblJlc291cmNlc0NvbGxlY3RlZCIsIm1heFBsYW50cyIsIkdvVG9TdG9yYWdlIiwiX3RoaXM1IiwiZmllbGRTdG9yYWdlIiwiU3Rhc2hQbGFudHMiLCJfdGhpczYiLCJfdGhpcyRjb2xsZWN0b3IiLCJfdGhpcyRjb2xsZWN0b3IyIiwiYW5hbHl0aWNzIiwic2Vzc2lvblN0YXJ0VGltZSIsInBlcmZvcm1hbmNlIiwibm93IiwiaW5zdGFsbEJ1dHRvbkNsaWNrZWQiLCJUcmFja0luc3RhbGxCdXR0b25DbGljayIsImR1cmF0aW9uIiwicm91bmQiLCJQbGF5ZXJBbmltYXRpb25Db21wb25lbnQiLCJQYXJ0aWNsZVN5c3RlbSIsIm1vdmVtZW50IiwiYmFja3BhY2tDb21wb25lbnQiLCJjdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyIiwiY3VycmVudFN0YXRlIiwiUGxheWVyU3RhdGUiLCJTdGF5IiwiY2hhcmFjdGVyU3RhdGUiLCJfdGhpcyRjdXJyZW50Q2hhcmFjdGUiLCJfdGhpcyRDaGFyYWN0ZXJCb3lBbmkiLCJfdGhpcyRDaGFyYWN0ZXJHaXJsQW4iLCJDaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIiLCJDaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyIiwiX3RoaXMkQ2hhcmFjdGVyR2lybEFuMiIsIl90aGlzJENoYXJhY3RlckJveUFuaTIiLCJTZXRTdGF0ZSIsImNoYXJhY3RlclN3YXBQYXJ0aWNsZSIsInBsYXkiLCJQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCIsIl90aGlzJENoYXJhY3RlckJveUFuaTMiLCJfdGhpcyRDaGFyYWN0ZXJHaXJsQW4zIiwibmV3U3RhdGUiLCJjdXJyZW50U3BlZWQiLCJtaW5XYWxrU3BlZWQiLCJXYWxrIiwiX3RoaXMkY3VycmVudENoYXJhY3RlMiIsIl90aGlzJGNvbGxlY3RvcjMiLCJfdGhpcyRjb2xsZWN0b3I0IiwiX3RoaXMkY29sbGVjdG9yNSIsIk9uR2V0UmVxdWVzdCIsIk9uQ2FwYWNpdHlSZXF1ZXN0IiwiT25SZXNlcnZlZFJlc291cmNlc0NvbGxlY3RlZCIsIk9uUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHkiLCJfdGhpcyRjb2xsZWN0b3I2IiwiX3RoaXMkY29sbGVjdG9yNyIsIl90aGlzJGNvbGxlY3RvcjgiLCJfdGhpcyRjb2xsZWN0b3I5IiwiX3RoaXMkY29sbGVjdG9yMTAiLCJfdGhpcyRiYWNrcGFjayIsIl90aGlzJGJhY2twYWNrQ29tcG9uZSIsIl90aGlzJGJhY2twYWNrQ29tcG9uZTIiLCJjY1Byb3BlcnR5IiwiU2tlbGV0YWxBbmltYXRpb24iLCJBbmltYXRpb25DbGlwIiwic2tlbGV0YWxBbmltYXRpb24iLCJSZWdpc3RlckFuaW1hdGlvbiIsInN0YXlBbmltYXRpb24iLCJ3YWxrQW5pbWF0aW9uIiwiY29sbGVjdEFuaW1hdGlvbiIsImNsaXAiLCJ3cmFwTW9kZSIsIldyYXBNb2RlIiwiTG9vcCIsImNsaXBzIiwiYWRkQ2xpcCIsInRhcmdldEFuaW1hdGlvbiIsImNyb3NzRmFkZSIsImNyb3NzRmFkZUR1cmF0aW9uIiwiZGlyZWN0aW9uIiwiY3VycmVudFZlbG9jaXR5IiwidGFyZ2V0VmVsb2NpdHkiLCJiYXNlU3BlZWQiLCJjdXJyZW50TW92ZVNwZWVkIiwic2xvd1pvbmVDb3VudCIsImlzU3BlZWRVcGdyYWRlZCIsInN0YW5kYXJkU3BlZWQiLCJTdWJzY3JpYmVUb1VwZ3JhZGUiLCJVbnN1YnNjcmliZUZyb21VcGdyYWRlIiwic3BlZWRVcGdyYWRlQnV5Wm9uZSIsIk9uU3BlZWRVcGdyYWRlUHVyY2hhc2VkIiwiQXBwbHlTcGVlZFVwZ3JhZGUiLCJ1cGdyYWRlZFNwZWVkIiwiRW50ZXJTbG93Wm9uZSIsIkV4aXRTbG93Wm9uZSIsIkNoYW5nZVN0YXRlIiwiX3N0YXRlIiwibGVuZ3RoU3FyIiwiZ2V0TGluZWFyVmVsb2NpdHkiLCJ0YXJnZXRTcGVlZCIsInNsb3dTcGVlZE11bHRpcGxpZXIiLCJNb3ZlVG93YXJkcyIsInNwZWVkQ2hhbmdlUmF0ZSIsInNldExpbmVhclZlbG9jaXR5IiwidmlzdWFsTm9kZSIsInJvdGF0ZU1vZGVsIiwiY3VycmVudCIsIm1heERlbHRhIiwiYWJzIiwic2lnbiIsIm1heFN0ZXAiLCJzdGVwIiwiUHVyY2hhc2VRdWVzdCIsIkNoZWNrUHVyY2hhc2UiLCJVcGRhdGVQdXJjaGFzZVByb2dyZXNzIiwiQ29sbGVjdGVkQW1vdW50IiwiUHVyY2hhc2VDb3N0IiwiU3Vic2NyaWJlVG9QdXJjaGFzZSIsIk9uUHVyY2hhc2VQcm9ncmVzcyIsIlVuc3Vic2NyaWJlRnJvbVB1cmNoYXNlIiwiX3RoaXMkcXVlc3RWaWV3MiIsIl90aGlzJHF1ZXN0VmlldzMiLCJoYXNUYXJnZXQiLCJTcHJpdGVGcmFtZSIsIl9pc0NvbXBsZXRlIiwiVXBkYXRlQmFja2dyb3VuZCIsImlzUmVzb3VyY2VUeXBlUXVlc3QiLCJTZXRJY29uIiwicXVlc3RJY29uIiwiU2V0Tm9kZXNBY3RpdmUiLCJkZWFjdGl2YXRlT25Jbml0IiwiYWN0aXZhdGVPbkluaXQiLCJhbmFseXRpY3NFdmVudE5hbWUiLCJ0cmltIiwiRVZFTlRfQ09NUExFVEVEIiwiZGVhY3RpdmF0ZU9uQ29tcGxldGUiLCJhY3RpdmF0ZU9uQ29tcGxldGUiLCJub2RlcyIsIlF1ZXN0RGVidWciLCJRdWVzdFZpZXciLCJxdWVzdCIsIlF1ZXN0TWFuYWdlciIsIlF1ZXN0VGFyZ2V0TGluZSIsImN1cnJlbnRRdWVzdEluZGV4IiwicXVlc3RzIiwiSGlkZVF1ZXN0VmlldyIsIlN0YXJ0Q3VycmVudFF1ZXN0IiwiX3F1ZXN0JGV2ZW50cyIsInF1ZXN0VGFyZ2V0TGluZSIsIl9xdWVzdCR0YXJnZXROb2RlIiwiU2V0VGFyZ2V0IiwiTW92ZU5leHQiLCJjdXJyZW50UXVlc3QiLCJVbnN1YnNjcmliZUZyb21RdWVzdCIsIl9xdWVzdCRldmVudHMyIiwiX3RoaXMkcXVlc3RUYXJnZXRMaW5lIiwiX3RoaXMkcXVlc3RzIiwiZW5kUG9zaXRpb24iLCJtaWRkbGVQb3NpdGlvbiIsImxpbmVNZXNoIiwibGF0ZVVwZGF0ZSIsImxpbmVIZWlnaHQiLCJsaW5lV2lkdGgiLCJhbmdsZSIsInNldFdvcmxkUm90YXRpb25Gcm9tRXVsZXIiLCJQcm9ncmVzc0JhciIsIlNwcml0ZSIsInJlc291cmNlVHlwZSIsImJhY2tncm91bmRTcHJpdGUiLCJzcHJpdGVGcmFtZSIsInJlc291cmNlVHlwZUJhY2tncm91bmQiLCJub25SZXNvdXJjZVR5cGVCYWNrZ3JvdW5kIiwicXVlc3RJY29uU3ByaXRlIiwiUmVzb3VyY2VRdWVzdCIsIlJlc291cmNlUXVlc3RUeXBlIiwiU3Vic2NyaWJlVG9CYWNrcGFjayIsIkNoZWNrUHJvZ3Jlc3MiLCJVcGRhdGVQcm9ncmVzc1ZpZXciLCJyZXF1aXJlZEFtb3VudCIsIlVuc3Vic2NyaWJlRnJvbUJhY2twYWNrIiwiT25QbGFudHNDaGFuZ2VkIiwicmVxdWlyZWRQbGFudFR5cGUiLCJHZXRSZXF1aXJlZFBsYW50VHlwZSIsIk9uTW9uZXlDaGFuZ2VkIiwiUEFfU0NIRU1BX1ZFUlNJT04iLCJGaWVsZFR5cGUiLCJOVU1CRVIiLCJTVFJJTkciLCJCT09MRUFOIiwiQ09MT1IiLCJTRUxFQ1QiLCJJTUFHRSIsIkFVRElPIiwiVkVDMiIsIlZFQzMiLCJKU09OIiwic2hvcnRVdWlkIiwidXVpZCIsInJlcGxhY2UiLCJzbGljZSIsIm1ha2VGaWVsZElkIiwibm9kZVV1aWQiLCJTZWxsUXVlc3QiLCJzYWxlc0NvdW50Iiwic2hvcCIsIlN1YnNjcmliZSIsIk9uSXRlbVNvbGQiLCJVbnN1YnNjcmliZSIsInJlcXVpcmVkU2FsZXMiLCJTbG93Wm9uZUNvbXBvbmVudCIsIl9wbGF5ZXIkbW92ZW1lbnRDb21wbyIsIl9wbGF5ZXIkbW92ZW1lbnRDb21wbzIiLCJTdG9yYWdlV29ya2VyIiwicmVzZXJ2ZWRQbGFudHMiLCJpc0F0U3RvcmFnZSIsImlzQXRTaG9wIiwiZmllbGRTdG9yYWdlTm9kZSIsInNob3BQb2ludCIsIk1vdmVUb1N0b3JhZ2UiLCJNb3ZlVG9TaG9wIiwid29ybGRSb3RhdGlvbiIsImF2YWlsYWJsZVNwYWNlIiwiT25SZXNvdXJjZXNDb2xsZWN0ZWRSZXNlcnZlZCIsIk9uUmVsZWFzZVJlc2VydmVkIiwiVHJpZ2dlclRlc3QiLCJjb2xsaWRlciIsIm5lZWRUcmlnZ2VyRXZlbnQiLCJTREtfVkVSU0lPTiIsImNvdW50IiwiaXRlbU5vZGVzIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztNQUtBLElBQVFBLE9BQU8sR0FBZUMsVUFBVSxDQUFoQ0QsT0FBTztRQUFFRSxRQUFRLEdBQUtELFVBQVUsQ0FBdkJDLFFBQVE7VUFHWkMsaUJBQWlCLGlDQUFBQyxJQUFBLEdBRDdCSixPQUFPLENBQUMsbUJBQW1CLENBQUMsRUFBQUssS0FBQSxHQUV4QkgsUUFBUSxDQUFDO1FBQ05JLE9BQU8sRUFBRSx1QkFBdUI7UUFDaENDLEdBQUcsRUFBRTtNQUNULENBQUMsQ0FBQyxFQUFBQyxLQUFBLEdBR0ROLFFBQVEsQ0FBQztRQUNOSSxPQUFPLEVBQUU7TUFDYixDQUFDLENBQUMsRUFBQUcsS0FBQSxHQUdEUCxRQUFRLENBQUM7UUFDTkksT0FBTyxFQUFFLDRDQUE0QztRQUNyREMsR0FBRyxFQUFFLENBQUM7UUFDTkcsT0FBTyxXQUFBQSxVQUFHO1VBQ04sT0FBTyxJQUFJLENBQUNDLG1CQUFtQjs7TUFFdkMsQ0FBQyxDQUFDLEVBQUFDLEtBQUEsR0FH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UUFBQUMsUUFBQTtRQUFBQyxXQUFBLFdBQUFBO1VBQUEsT0FFaEIsRUFBRTs7TUFBQSxJQUFBekYsT0FBQSxNQUFBRCxNQUFBO2NBeUJoQyxDQUFBMkYsR0FBQSxDQUFBQyxHQUFBIiwiZmlsZSI6ImFsbC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgRXZlbnRUYXJnZXQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvUGxhbnRUeXBlJztcclxuaW1wb3J0IHsgQmFja3BhY2tTdG9yYWdlVmlldyB9IGZyb20gJy4vQmFja3BhY2tTdG9yYWdlVmlldyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJhY2twYWNrQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGD0YnQuNC5INCx0LDQu9Cw0L3RgSDQuNCz0YDQvtC60LAnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgbW9uZXk6IG51bWJlciA9IDA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JLQutC70Y7Rh9C40YLRjCDQvtCz0YDQsNC90LjRh9C10L3QuNC1INCy0LzQtdGB0YLQuNC80L7RgdGC0Lgg0YDRjtC60LfQsNC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBlbmFibGVfbWF4X2NhcGFjaXR5OiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LDRgdGC0LXQvdC40Lkg0LIg0YDRjtC60LfQsNC60LUnLFxyXG4gICAgICAgIG1pbjogMSxcclxuICAgICAgICB2aXNpYmxlKCkge1xyXG4gICAgICAgICAgICByZXR1cm4gdGhpcy5lbmFibGVfbWF4X2NhcGFjaXR5O1xyXG4gICAgICAgIH0sXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG1heF9jYXBhY2l0eTogbnVtYmVyID0gMzA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCYWNrcGFja1N0b3JhZ2VWaWV3LFxyXG4gICAgICAgIHRvb2x0aXA6ICfQktC40LfRg9Cw0LvQuNC30LDRhtC40Y8g0YHQvtC00LXRgNC20LjQvNC+0LPQviDRgNGO0LrQt9Cw0LrQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0b3JhZ2VWaWV3OiBCYWNrcGFja1N0b3JhZ2VWaWV3IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHVibGljIGNvbGxlY3Rpb25Qb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHB1YmxpYyBvbk1vbmV5Q2hhbmdlZDogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwdWJsaWMgb25QbGFudHNDaGFuZ2VkOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX1BMQU5UU19DSEFOR0VEID0gJ3BsYW50cy1jaGFuZ2VkJztcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfTU9ORVlfQ0hBTkdFRCA9ICdtb25leS1jaGFuZ2VkJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgcHJpdmF0ZSBwbGFudHM6IE1hcDxQbGFudFR5cGUsIG51bWJlcj4gPSBuZXcgTWFwKCk7XHJcblxyXG4gICAgcHJpdmF0ZSByZXNlcnZlZENhcGFjaXR5ID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnN0b3JhZ2VWaWV3KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCYWNrcGFja0NvbXBvbmVudF0gQmFja3BhY2tTdG9yYWdlVmlldyDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdGlvblBvaW50ID0gdGhpcy5zdG9yYWdlVmlldy5TdG9yYWdlVG9wUG9zaXRpb247XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQutC+0LvQuNGH0LXRgdGC0LLQviDRgdCy0L7QsdC+0LTQvdGL0YUg0LzQtdGB0YIg0YEg0YPRh9GR0YLQvtC8INGA0LXQt9C10YDQstC+0LIuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBnZXRBdmFpbGFibGVDYXBhY2l0eSgpOiBudW1iZXIge1xyXG4gICAgICAgIGlmICghdGhpcy5lbmFibGVfbWF4X2NhcGFjaXR5KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBNYXRoLm1heCgwLCB0aGlzLm1heF9jYXBhY2l0eSAtIHRoaXMuZ2V0VG90YWxDb3VudCgpIC0gdGhpcy5yZXNlcnZlZENhcGFjaXR5KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0YDQvtCy0LXRgNGP0LXRgiwg0LzQvtC20L3QviDQu9C4INC/0YDQuNC90Y/RgtGMINGD0LrQsNC30LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQviDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgY2FuQWNjZXB0UGxhbnRzKGFtb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiB0aGlzLmdldEF2YWlsYWJsZUNhcGFjaXR5KCkgPj0gYW1vdW50O1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KDQtdC30LXRgNCy0LjRgNGD0LXRgiDQvNC10YHRgtCwINC00LvRjyDRgNCw0YHRgtC10L3QuNC5LCDQutC+0YLQvtGA0YvQtSDRg9C20LUg0L7RgtC/0YDQsNCy0LvQtdC90YssXHJcbiAgICAgKiDQvdC+INC10YnRkSDQvdC1INC/0L7RgdGC0YPQv9C40LvQuCDQsiDRgNGO0LrQt9Cw0LouXHJcbiAgICAgKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIFRyeVJlc2VydmVDYXBhY2l0eShhbW91bnQ6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICAgICAgY29uc3QgcmVxdWVzdGVkQW1vdW50ID0gTWF0aC5mbG9vcihhbW91bnQpO1xyXG5cclxuICAgICAgICBpZiAocmVxdWVzdGVkQW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZXNlcnZlZEFtb3VudCA9IE1hdGgubWluKHJlcXVlc3RlZEFtb3VudCwgdGhpcy5nZXRBdmFpbGFibGVDYXBhY2l0eSgpKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENhcGFjaXR5ICs9IHJlc2VydmVkQW1vdW50O1xyXG5cclxuICAgICAgICByZXR1cm4gcmVzZXJ2ZWRBbW91bnQ7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGB0LLQvtCx0L7QttC00LDQtdGCINGA0LDQvdC10LUg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90YvQtSDQvNC10YHRgtCwLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENhcGFjaXR5ID0gTWF0aC5tYXgoMCwgdGhpcy5yZXNlcnZlZENhcGFjaXR5IC0gTWF0aC5mbG9vcihhbW91bnQpKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0YDQuNC90LjQvNCw0LXRgiDRgNCw0YHRgtC10L3QuNGPINGBINC40YHQv9C+0LvRjNC30L7QstCw0L3QuNC10Lwg0YDQsNC90LXQtSDQt9Cw0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90L3Ri9GFINC80LXRgdGCLlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LTQvtCx0LDQstC70LXQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEFkZFJlc2VydmVkUGxhbnQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBjb25zdCByZXF1ZXN0ZWRBbW91bnQgPSBNYXRoLmZsb29yKGFtb3VudCk7XHJcblxyXG4gICAgICAgIGlmIChyZXF1ZXN0ZWRBbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGFjY2VwdGVkQW1vdW50ID0gTWF0aC5taW4ocmVxdWVzdGVkQW1vdW50LCB0aGlzLnJlc2VydmVkQ2FwYWNpdHkpO1xyXG5cclxuICAgICAgICBpZiAoYWNjZXB0ZWRBbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVzZXJ2ZWRDYXBhY2l0eSAtPSBhY2NlcHRlZEFtb3VudDtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRoaXMuQWRkUGxhbnRJbnRlcm5hbChwbGFudFR5cGUsIGFjY2VwdGVkQW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCU0L7QsdCw0LLQu9GP0LXRgiDRgNCw0YHRgtC10L3QuNGPINCx0LXQtyDQv9GA0LXQtNCy0LDRgNC40YLQtdC70YzQvdC+0LPQviDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QuNGPLlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LTQvtCx0LDQstC70LXQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGFkZFBsYW50KHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlciA9IDEpOiBudW1iZXIge1xyXG4gICAgICAgIGNvbnN0IHJlcXVlc3RlZEFtb3VudCA9IE1hdGguZmxvb3IoYW1vdW50KTtcclxuXHJcbiAgICAgICAgaWYgKHJlcXVlc3RlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgYWNjZXB0ZWRBbW91bnQgPSBNYXRoLm1pbihyZXF1ZXN0ZWRBbW91bnQsIHRoaXMuZ2V0QXZhaWxhYmxlQ2FwYWNpdHkoKSk7XHJcblxyXG4gICAgICAgIGlmIChhY2NlcHRlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIHRoaXMuQWRkUGxhbnRJbnRlcm5hbChwbGFudFR5cGUsIGFjY2VwdGVkQW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEFkZFBsYW50SW50ZXJuYWwocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBjb25zdCBjdXJyZW50QW1vdW50ID0gdGhpcy5wbGFudHMuZ2V0KHBsYW50VHlwZSkgPz8gMDtcclxuICAgICAgICBjb25zdCBuZXdBbW91bnQgPSBjdXJyZW50QW1vdW50ICsgYW1vdW50O1xyXG5cclxuICAgICAgICB0aGlzLnBsYW50cy5zZXQocGxhbnRUeXBlLCBuZXdBbW91bnQpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yYWdlVmlldykge1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFtb3VudDsgaSsrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnN0b3JhZ2VWaWV3LkFkZChwbGFudFR5cGUpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX1BMQU5UU19DSEFOR0VELCBwbGFudFR5cGUsIG5ld0Ftb3VudCk7XHJcblxyXG4gICAgICAgIHRoaXMub25QbGFudHNDaGFuZ2VkPy4oKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGFtb3VudDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0UGxhbnRDb3VudChwbGFudFR5cGU6IFBsYW50VHlwZSk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMucGxhbnRzLmdldChwbGFudFR5cGUpID8/IDA7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0LHQuNGA0LDQtdGCINC90LUg0LHQvtC70LXQtSDRg9C60LDQt9Cw0L3QvdC+0LPQviDQutC+0LvQuNGH0LXRgdGC0LLQsCDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LfQsNCx0YDQsNC90L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgcmVtb3ZlUGxhbnQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjdXJyZW50QW1vdW50ID0gdGhpcy5nZXRQbGFudENvdW50KHBsYW50VHlwZSk7XHJcbiAgICAgICAgY29uc3QgcmVtb3ZlZEFtb3VudCA9IE1hdGgubWluKGN1cnJlbnRBbW91bnQsIGFtb3VudCk7XHJcblxyXG4gICAgICAgIGlmIChyZW1vdmVkQW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZW1haW5pbmdBbW91bnQgPSBjdXJyZW50QW1vdW50IC0gcmVtb3ZlZEFtb3VudDtcclxuXHJcbiAgICAgICAgaWYgKHJlbWFpbmluZ0Ftb3VudCA9PT0gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnBsYW50cy5kZWxldGUocGxhbnRUeXBlKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnBsYW50cy5zZXQocGxhbnRUeXBlLCByZW1haW5pbmdBbW91bnQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmFnZVZpZXcpIHtcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByZW1vdmVkQW1vdW50OyBpKyspIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc3RvcmFnZVZpZXcuUmVtb3ZlKHBsYW50VHlwZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQmFja3BhY2tDb21wb25lbnQuRVZFTlRfUExBTlRTX0NIQU5HRUQsIHBsYW50VHlwZSwgcmVtYWluaW5nQW1vdW50KTtcclxuXHJcbiAgICAgICAgdGhpcy5vblBsYW50c0NoYW5nZWQ/LigpO1xyXG5cclxuICAgICAgICByZXR1cm4gcmVtb3ZlZEFtb3VudDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQsdC40YDQsNC10YIg0LLRgdC1INGA0LDRgdGC0LXQvdC40Y8g0YPQutCw0LfQsNC90L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQuNGFINC60L7Qu9C40YfQtdGB0YLQstC+INC00L4g0LjQt9GK0Y/RgtC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyB0YWtlQWxsUGxhbnRzKHBsYW50VHlwZTogUGxhbnRUeXBlKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5yZW1vdmVQbGFudChwbGFudFR5cGUsIHRoaXMuZ2V0UGxhbnRDb3VudChwbGFudFR5cGUpKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0VG90YWxDb3VudCgpOiBudW1iZXIge1xyXG4gICAgICAgIGxldCB0b3RhbCA9IDA7XHJcblxyXG4gICAgICAgIGZvciAoY29uc3QgYW1vdW50IG9mIHRoaXMucGxhbnRzLnZhbHVlcygpKSB7XHJcbiAgICAgICAgICAgIHRvdGFsICs9IGFtb3VudDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiB0b3RhbDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgYWRkTW9uZXkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5tb25leSArPSBhbW91bnQ7XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQmFja3BhY2tDb21wb25lbnQuRVZFTlRfTU9ORVlfQ0hBTkdFRCwgdGhpcy5tb25leSk7XHJcblxyXG4gICAgICAgIHRoaXMub25Nb25leUNoYW5nZWQ/LigpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQv9C40YHRi9Cy0LDQtdGCINC00LXQvdGM0LPQuCwg0YLQvtC70YzQutC+INC10YHQu9C4INC40YUg0LTQvtGB0YLQsNGC0L7Rh9C90L4uXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiB0cnVlLCDQtdGB0LvQuCDRgdC/0LjRgdCw0L3QuNC1INCy0YvQv9C+0LvQvdC10L3Qvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIHNwZW5kTW9uZXkoYW1vdW50OiBudW1iZXIpOiBib29sZWFuIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDAgfHwgdGhpcy5tb25leSA8IGFtb3VudCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm1vbmV5IC09IGFtb3VudDtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCYWNrcGFja0NvbXBvbmVudC5FVkVOVF9NT05FWV9DSEFOR0VELCB0aGlzLm1vbmV5KTtcclxuXHJcbiAgICAgICAgdGhpcy5vbk1vbmV5Q2hhbmdlZD8uKCk7XHJcblxyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgUHJlZmFiLCBpbnN0YW50aWF0ZSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbmludGVyZmFjZSBCYWNrcGFja1N0b3JhZ2VJdGVtIHtcclxuICAgIG5vZGU6IE5vZGU7XHJcbiAgICBwbGFudFR5cGU6IFBsYW50VHlwZTtcclxufVxyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrU3RvcmFnZVZpZXcnKVxyXG5leHBvcnQgY2xhc3MgQmFja3BhY2tTdG9yYWdlVmlldyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQcmVmYWIsIHRvb2x0aXA6ICfQn9GA0LXRhNCw0LEg0LzQvtC00LXQu9C4INGG0LLQtdGC0L7QsicgfSlcclxuICAgIHB1YmxpYyBmbG93ZXJzUHJlZmFiOiBQcmVmYWIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQcmVmYWIsIHRvb2x0aXA6ICfQn9GA0LXRhNCw0LEg0LzQvtC00LXQu9C4INCz0YDQuNCx0L7QsicgfSlcclxuICAgIHB1YmxpYyBtdXNocm9vbXNQcmVmYWI6IFByZWZhYiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFByZWZhYiwgdG9vbHRpcDogJ9Cf0YDQtdGE0LDQsSDQvNC+0LTQtdC70Lgg0Y/Qs9C+0LQnIH0pXHJcbiAgICBwdWJsaWMgYmVycmllc1ByZWZhYjogUHJlZmFiIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INCy0LjQt9GD0LDQu9GM0L3Ri9GFINC+0LHRitC10LrRgtC+0LIg0LIg0YHRgtC+0L/QutC1JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG1heENhcGFjaXR5OiBudW1iZXIgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQktC10YDRgtC40LrQsNC70YzQvdC+0LUg0YDQsNGB0YHRgtC+0Y/QvdC40LUg0LzQtdC20LTRgyDQvtCx0YrQtdC60YLQsNC80Lgg0YHRgtC+0L/QutC4JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHZpZXdPZmZzZXQ6IG51bWJlciA9IDAuMjU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBDb2xsZWN0b3IsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C70LXQutGC0L7RgCwg0LrQvtGC0L7RgNC+0LzRgyDQv9C10YDQtdC00LDRkdGC0YHRjyDQsNC60YLRg9Cw0LvRjNC90LDRjyDRgtC+0YfQutCwINGB0LHQvtGA0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIC8vINCS0YHQtSDRgNC10YHRg9GA0YHRiywg0LLQutC70Y7Rh9Cw0Y8g0L3QtdCy0LjQtNC40LzRi9C1LlxyXG4gICAgcHJpdmF0ZSBhbGxQbGFudFR5cGVzOiBQbGFudFR5cGVbXSA9IFtdO1xyXG5cclxuICAgIC8vINCi0L7Qu9GM0LrQviDRgdC+0LfQtNCw0L3QvdGL0LUg0LLQuNC30YPQsNC70YzQvdGL0LUg0LzQvtC00LXQu9C4LlxyXG4gICAgcHJpdmF0ZSB2aXNpYmxlSXRlbXM6IEJhY2twYWNrU3RvcmFnZUl0ZW1bXSA9IFtdO1xyXG5cclxuICAgIHByaXZhdGUgc3RvcmFnZVRvcE5vZGU6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgZ2V0IFN0b3JhZ2VUb3BQb3NpdGlvbigpOiBOb2RlIHwgbnVsbCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RvcmFnZVRvcE5vZGU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uTG9hZCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnN0b3JhZ2VUb3BOb2RlID0gbmV3IE5vZGUoJ1N0b3JhZ2VUb3BQb3NpdGlvbicpO1xyXG4gICAgICAgIHRoaXMuc3RvcmFnZVRvcE5vZGUuc2V0UGFyZW50KHRoaXMubm9kZSk7XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yLkNoYW5nZUNvbGxlY3RQb2ludCh0aGlzLnN0b3JhZ2VUb3BOb2RlKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEFkZChwbGFudFR5cGU6IFBsYW50VHlwZSk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYWxsUGxhbnRUeXBlcy5wdXNoKHBsYW50VHlwZSk7XHJcblxyXG4gICAgICAgIC8vINCV0YHQu9C4INCy0LjQt9GD0LDQu9GM0L3QsNGPINCy0LzQtdGB0YLQuNC80L7RgdGC0Ywg0LXRidGRINC90LUg0LfQsNC/0L7Qu9C90LXQvdCwLFxyXG4gICAgICAgIC8vINGB0L7Qt9C00LDRkdC8INC80L7QtNC10LvRjCDQvdC+0LLQvtCz0L4g0L7QsdGK0LXQutGC0LAuXHJcbiAgICAgICAgaWYgKHRoaXMudmlzaWJsZUl0ZW1zLmxlbmd0aCA8IHRoaXMubWF4Q2FwYWNpdHkpIHtcclxuICAgICAgICAgICAgdGhpcy5DcmVhdGVWaXN1YWxJdGVtKHBsYW50VHlwZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVN0b3JhZ2VUb3BQb3NpdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBSZW1vdmUocGxhbnRUeXBlOiBQbGFudFR5cGUpOiB2b2lkIHtcclxuICAgICAgICAvLyDQmNGJ0LXQvCDQv9C+0YHQu9C10LTQvdC40Lkg0LTQvtCx0LDQstC70LXQvdC90YvQuSDRgNC10YHRg9GA0YEg0L3Rg9C20L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgICAgbGV0IGl0ZW1JbmRleCA9IC0xO1xyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gdGhpcy5hbGxQbGFudFR5cGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmFsbFBsYW50VHlwZXNbaV0gPT09IHBsYW50VHlwZSkge1xyXG4gICAgICAgICAgICAgICAgaXRlbUluZGV4ID0gaTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoaXRlbUluZGV4ID09PSAtMSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oYFtCYWNrcGFja1N0b3JhZ2VWaWV3XSDQoNC10YHRg9GA0YEg0YLQuNC/0LAgJHtwbGFudFR5cGV9INC90LUg0L3QsNC50LTQtdC9IWApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQo9C00LDQu9GP0LXQvCDRgNC10YHRg9GA0YEg0LjQtyDQv9C+0LvQvdC+0LPQviDRgdC/0LjRgdC60LAuXHJcbiAgICAgICAgdGhpcy5hbGxQbGFudFR5cGVzLnNwbGljZShpdGVtSW5kZXgsIDEpO1xyXG5cclxuICAgICAgICAvLyDQldGB0LvQuCDRgNC10YHRg9GA0YEg0L3QsNGF0L7QtNC40LvRgdGPINC30LAg0L/RgNC10LTQtdC70LDQvNC4INCy0LjQtNC40LzQvtC5INGH0LDRgdGC0LgsXHJcbiAgICAgICAgLy8g0LLQuNC30YPQsNC70LjQt9Cw0YbQuNGOINC80LXQvdGP0YLRjCDQvdC1INC90YPQttC90L4uXHJcbiAgICAgICAgaWYgKGl0ZW1JbmRleCA+PSB0aGlzLm1heENhcGFjaXR5KSB7XHJcbiAgICAgICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0L7QvtGC0LLQtdGC0YHRgtCy0YPRjtGJ0YPRjiDQstC40LfRg9Cw0LvRjNC90YPRjiDQvNC+0LTQtdC70YwuXHJcbiAgICAgICAgY29uc3QgdmlzdWFsSXRlbSA9IHRoaXMudmlzaWJsZUl0ZW1zW2l0ZW1JbmRleF07XHJcblxyXG4gICAgICAgIGlmICh2aXN1YWxJdGVtKSB7XHJcbiAgICAgICAgICAgIHZpc3VhbEl0ZW0ubm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIHRoaXMudmlzaWJsZUl0ZW1zLnNwbGljZShpdGVtSW5kZXgsIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXRgdC+0LfQtNCw0ZHQvCDQvdC10LTQvtGB0YLQsNGO0YnQuNC5INCy0LjQtNC40LzRi9C5INC+0LHRitC10LrRgixcclxuICAgICAgICAvLyDQtdGB0LvQuCDQv9C+0YHQu9C1INGD0LTQsNC70LXQvdC40Y8g0LXRgdGC0Ywg0YHQutGA0YvRgtGL0LUg0YDQtdGB0YPRgNGB0YsuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICB0aGlzLnZpc2libGVJdGVtcy5sZW5ndGggPCB0aGlzLm1heENhcGFjaXR5ICYmXHJcbiAgICAgICAgICAgIHRoaXMudmlzaWJsZUl0ZW1zLmxlbmd0aCA8IHRoaXMuYWxsUGxhbnRUeXBlcy5sZW5ndGhcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgY29uc3QgbmV4dFBsYW50VHlwZSA9IHRoaXMuYWxsUGxhbnRUeXBlc1t0aGlzLnZpc2libGVJdGVtcy5sZW5ndGhdO1xyXG4gICAgICAgICAgICB0aGlzLkNyZWF0ZVZpc3VhbEl0ZW0obmV4dFBsYW50VHlwZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0L/QvtC30LjRhtC40Lgg0LLRgdC10YUg0LLQuNC30YPQsNC70YzQvdGL0YUg0L7QsdGK0LXQutGC0L7Qsi5cclxuICAgICAgICB0aGlzLlVwZGF0ZVZpc3VhbFBvc2l0aW9ucygpO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBDcmVhdGVWaXN1YWxJdGVtKHBsYW50VHlwZTogUGxhbnRUeXBlKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcHJlZmFiID0gdGhpcy5HZXRQcmVmYWIocGxhbnRUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFwcmVmYWIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihcclxuICAgICAgICAgICAgICAgIGBbQmFja3BhY2tTdG9yYWdlVmlld10g0J3QtSDQvdCw0LfQvdCw0YfQtdC9INC/0YDQtdGE0LDQsSDQtNC70Y8g0YLQuNC/0LAg0YDQsNGB0YLQtdC90LjRjzogJHtwbGFudFR5cGV9YCxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgaXRlbU5vZGUgPSBpbnN0YW50aWF0ZShwcmVmYWIpO1xyXG4gICAgICAgIGl0ZW1Ob2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG5cclxuICAgICAgICB0aGlzLnZpc2libGVJdGVtcy5wdXNoKHtcclxuICAgICAgICAgICAgbm9kZTogaXRlbU5vZGUsXHJcbiAgICAgICAgICAgIHBsYW50VHlwZTogcGxhbnRUeXBlLFxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVZpc3VhbFBvc2l0aW9ucygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVXBkYXRlVmlzdWFsUG9zaXRpb25zKCk6IHZvaWQge1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy52aXNpYmxlSXRlbXMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgdGhpcy52aXNpYmxlSXRlbXNbaV0ubm9kZS5zZXRQb3NpdGlvbigwLCB0aGlzLnZpZXdPZmZzZXQgKiBpLCAwKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBHZXRQcmVmYWIocGxhbnRUeXBlOiBQbGFudFR5cGUpOiBQcmVmYWIgfCBudWxsIHtcclxuICAgICAgICBzd2l0Y2ggKHBsYW50VHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFBsYW50VHlwZS5GbG93ZXJzOlxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMuZmxvd2Vyc1ByZWZhYjtcclxuXHJcbiAgICAgICAgICAgIGNhc2UgUGxhbnRUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLm11c2hyb29tc1ByZWZhYjtcclxuXHJcbiAgICAgICAgICAgIGNhc2UgUGxhbnRUeXBlLkJlcnJpZXM6XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5iZXJyaWVzUHJlZmFiO1xyXG5cclxuICAgICAgICAgICAgZGVmYXVsdDpcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVN0b3JhZ2VUb3BQb3NpdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuc3RvcmFnZVRvcE5vZGUpIHJldHVybjtcclxuXHJcbiAgICAgICAgdGhpcy5zdG9yYWdlVG9wTm9kZS5zZXRQb3NpdGlvbigwLCB0aGlzLnZpZXdPZmZzZXQgKiB0aGlzLmFsbFBsYW50VHlwZXMubGVuZ3RoLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIExhYmVsIH0gZnJvbSAnY2MnO1xyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrVUknKVxyXG5leHBvcnQgY2xhc3MgQmFja3BhY2tVSSBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQbGF5ZXIgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IExhYmVsIH0pXHJcbiAgICBwdWJsaWMgZmxvd2Vyc0xhYmVsOiBMYWJlbCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IExhYmVsIH0pXHJcbiAgICBwdWJsaWMgbXVzaHJvb21zTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTGFiZWwgfSlcclxuICAgIHB1YmxpYyBiZXJyaWVzTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTGFiZWwgfSlcclxuICAgIHB1YmxpYyBtb25leUxhYmVsOiBMYWJlbCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5iaW5kQmFja3BhY2soKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5wbGF5ZXI/LmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoYmFja3BhY2s/Lm9uUGxhbnRzQ2hhbmdlZCkge1xyXG4gICAgICAgICAgICBiYWNrcGFjay5vblBsYW50c0NoYW5nZWQgPSBudWxsO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKGJhY2twYWNrPy5vbk1vbmV5Q2hhbmdlZCkge1xyXG4gICAgICAgICAgICBiYWNrcGFjay5vbk1vbmV5Q2hhbmdlZCA9IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgYmluZEJhY2twYWNrKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5wbGF5ZXI/LmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoIWJhY2twYWNrKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCYWNrcGFja1VJXSDQndC1INGD0LTQsNC70L7RgdGMINC/0L7Qu9GD0YfQuNGC0Ywg0YDRjtC60LfQsNC6INC40LPRgNC+0LrQsCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgYmFja3BhY2sub25QbGFudHNDaGFuZ2VkID0gKCkgPT4gdGhpcy5yZWZyZXNoVUkoKTtcclxuICAgICAgICBiYWNrcGFjay5vbk1vbmV5Q2hhbmdlZCA9ICgpID0+IHRoaXMucmVmcmVzaE1vbmV5VUkoKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZWZyZXNoVUkoKTtcclxuICAgICAgICB0aGlzLnJlZnJlc2hNb25leVVJKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByZWZyZXNoVUkgPSAoKTogdm9pZCA9PiB7XHJcbiAgICAgICAgY29uc3QgYmFja3BhY2sgPSB0aGlzLnBsYXllcj8uYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghYmFja3BhY2spIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy51cGRhdGVQbGFudExhYmVsKFxyXG4gICAgICAgICAgICB0aGlzLmZsb3dlcnNMYWJlbCxcclxuICAgICAgICAgICAgJ9Cm0LLQtdGC0YsnLFxyXG4gICAgICAgICAgICBiYWNrcGFjay5nZXRQbGFudENvdW50KFBsYW50VHlwZS5GbG93ZXJzKSxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLnVwZGF0ZVBsYW50TGFiZWwoXHJcbiAgICAgICAgICAgIHRoaXMubXVzaHJvb21zTGFiZWwsXHJcbiAgICAgICAgICAgICfQk9GA0LjQsdGLJyxcclxuICAgICAgICAgICAgYmFja3BhY2suZ2V0UGxhbnRDb3VudChQbGFudFR5cGUuTXVzaHJvb21zKSxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLnVwZGF0ZVBsYW50TGFiZWwoXHJcbiAgICAgICAgICAgIHRoaXMuYmVycmllc0xhYmVsLFxyXG4gICAgICAgICAgICAn0K/Qs9C+0LTRiycsXHJcbiAgICAgICAgICAgIGJhY2twYWNrLmdldFBsYW50Q291bnQoUGxhbnRUeXBlLkJlcnJpZXMpLFxyXG4gICAgICAgICk7XHJcbiAgICB9O1xyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlUGxhbnRMYWJlbChsYWJlbDogTGFiZWwgfCBudWxsLCBwbGFudE5hbWU6IHN0cmluZywgYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWxhYmVsKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGhhc1BsYW50cyA9IGFtb3VudCA+IDA7XHJcblxyXG4gICAgICAgIC8vINCf0L7QutCw0LfRi9Cy0LDQtdC8IExhYmVsINGC0L7Qu9GM0LrQviDQv9GA0Lgg0L3QsNC70LjRh9C40Lgg0YDQsNGB0YLQtdC90LjQuS5cclxuICAgICAgICBsYWJlbC5ub2RlLnBhcmVudC5hY3RpdmUgPSBoYXNQbGFudHM7XHJcblxyXG4gICAgICAgIGlmIChoYXNQbGFudHMpIHtcclxuICAgICAgICAgICAgbGFiZWwuc3RyaW5nID0gYCR7YW1vdW50fWA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcmVmcmVzaE1vbmV5VUkgPSAoKTogdm9pZCA9PiB7XHJcbiAgICAgICAgY29uc3QgYmFja3BhY2sgPSB0aGlzLnBsYXllcj8uYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghYmFja3BhY2sgfHwgIXRoaXMubW9uZXlMYWJlbCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm1vbmV5TGFiZWwuc3RyaW5nID0gYHgke2JhY2twYWNrLm1vbmV5fWA7XHJcbiAgICAgICAgdGhpcy5tb25leUxhYmVsLm5vZGUuYWN0aXZlID0gdHJ1ZTtcclxuICAgIH07XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQnV0dG9uLCBOb2RlLCBDb21wb25lbnQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uIH0gZnJvbSAnLi9BZGRpdGlvbmFsQ29uZGl0aW9uL0lBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24nO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdCdXR0b25RdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBCdXR0b25RdWVzdCBleHRlbmRzIFF1ZXN0IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQnV0dG9uLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC90L7Qv9C60LAsINC90LAg0LrQvtGC0L7RgNGD0Y4g0L3QtdC+0LHRhdC+0LTQuNC80L4g0L3QsNC20LDRgtGMJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdGFyZ2V0QnV0dG9uOiBCdXR0b24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IENvbXBvbmVudCxcclxuICAgICAgICB0b29sdGlwOiAn0JTQvtC/0L7Qu9C90LjRgtC10LvRjNC90L7QtSDRg9GB0LvQvtCy0LjQtSDQstGL0L/QvtC70L3QtdC90LjRjyDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFkZGl0aW9uYWxDb25kaXRpb246IENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICBwcml2YXRlIGlzSW5pdGlhbGl6ZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10Lwg0LTQvtC/0L7Qu9C90LjRgtC10LvRjNC90L7QtSDRg9GB0LvQvtCy0LjQtSwg0LXRgdC70Lgg0L7QvdC+INC90LDQt9C90LDRh9C10L3Qvi5cclxuICAgICAgICBpZiAodGhpcy5hZGRpdGlvbmFsQ29uZGl0aW9uKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGNvbmRpdGlvbiA9IHRoaXMuYWRkaXRpb25hbENvbmRpdGlvbiBhcyBDb21wb25lbnQgJlxyXG4gICAgICAgICAgICAgICAgUGFydGlhbDxJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uPjtcclxuXHJcbiAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgIHR5cGVvZiBjb25kaXRpb24uSW5pdCAhPT0gJ2Z1bmN0aW9uJyB8fFxyXG4gICAgICAgICAgICAgICAgdHlwZW9mIGNvbmRpdGlvbi5DaGVja0NvbmRpdGlvbiAhPT0gJ2Z1bmN0aW9uJ1xyXG4gICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgJ1tCdXR0b25RdWVzdF0gQWRkaXRpb25hbCBjb25kaXRpb24gZG9lcyBub3QgaW1wbGVtZW50IElBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24hJyxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBjb25kaXRpb24uSW5pdChwbGF5ZXIpO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChjb25kaXRpb24uQ2hlY2tDb25kaXRpb24oKSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuU2V0Q29tcGxldGUoKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24pIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0J1dHRvblF1ZXN0XSBCdXR0b24gaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlN1YnNjcmliZVRvQnV0dG9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVUb0J1dHRvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0QnV0dG9uIHx8IHRoaXMuaXNTdWJzY3JpYmVkIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRCdXR0b24ubm9kZS5vbihOb2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMuT25CdXR0b25DbGlja2VkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tQnV0dG9uKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24gfHwgIXRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0QnV0dG9uLm5vZGUub2ZmKE5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5PbkJ1dHRvbkNsaWNrZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25CdXR0b25DbGlja2VkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24gfHwgIXRoaXMudGFyZ2V0QnV0dG9uLmludGVyYWN0YWJsZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUJ1dHRvbigpO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbQnV0dG9uUXVlc3RdIFF1ZXN0IGNvbXBsZXRlZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNJbml0aWFsaXplZCkge1xyXG4gICAgICAgICAgICB0aGlzLlN1YnNjcmliZVRvQnV0dG9uKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21CdXR0b24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQnV0dG9uKCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMzLCBMYWJlbCwgRXZlbnRUYXJnZXQsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFNob3BDb21wb25lbnQgfSBmcm9tICcuL1BsYW50U2hvcENvbXBvbmVudCc7XHJcbmltcG9ydCB7IE9iamVjdFBvb2wgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL09iamVjdFBvb2wnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0J1eWVyQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJ1eWVyQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEID0gJ3B1cmNoYXNlLWNvbXBsZXRlZCc7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBMYWJlbCxcclxuICAgICAgICB0b29sdGlwOiAn0J7RgtC+0LHRgNCw0LbQtdC90LjQtSDQvtGB0YLQsNCy0YjQtdCz0L7RgdGPINC60L7Qu9C40YfQtdGB0YLQstCwINGC0L7QstCw0YDQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJlbWFpbmluZ0dvb2RzTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwdWJsaWMgbW92ZVNwZWVkOiBudW1iZXIgPSAzO1xyXG5cclxuICAgIEBwcm9wZXJ0eVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQ6IG51bWJlciA9IDM2MDtcclxuXHJcbiAgICBAcHJvcGVydHlcclxuICAgIHB1YmxpYyBnb29kc1RvQnV5OiBudW1iZXIgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHlcclxuICAgIHB1YmxpYyBwdXJjaGFzZXNQZXJTZWNvbmQ6IG51bWJlciA9IDE7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTm9kZSB9KVxyXG4gICAgcHVibGljIHBheW1lbnRTdGFydFBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LTQu9GPINC+0L/Qu9Cw0YLRiycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ0N1cnJlbmN5VHlwZTogUG9vbEl0ZW1UeXBlID0gUG9vbEl0ZW1UeXBlLk1vbmV5O1xyXG5cclxuICAgIC8vINCh0L7RgdGC0L7Rj9C90LjQtSDQv9C10YDQtdC80LXRidC10L3QuNGPLlxyXG4gICAgcHJpdmF0ZSBpc01vdmluZzogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHBsYW50U2hvcDogUGxhbnRTaG9wQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIG1vdmVDb21wbGV0ZUNhbGxiYWNrOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICAvLyDQodC+0YHRgtC+0Y/QvdC40LUg0L/QvtC60YPQv9C+0LouXHJcbiAgICBwcml2YXRlIHJlYWR5VG9CdXk6IGJvb2xlYW4gPSBmYWxzZTtcclxuICAgIHByaXZhdGUgcHVyY2hhc2VkR29vZHM6IG51bWJlciA9IDA7XHJcbiAgICBwcml2YXRlIHBlbmRpbmdQYXltZW50czogbnVtYmVyID0gMDtcclxuICAgIHByaXZhdGUgcHVyY2hhc2VBY2N1bXVsYXRvcjogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMucmVtYWluaW5nR29vZHNMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIE1PVkVNRU5UXHJcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQvNC10YnQsNC10YIg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0LIg0YPQutCw0LfQsNC90L3Rg9GOINC/0L7Qt9C40YbQuNGOLlxyXG4gICAgICogdGFyZ2V0UG9zaXRpb24g0LfQsNC00LDRkdGC0YHRjyDQsiDQu9C+0LrQsNC70YzQvdGL0YUg0LrQvtC+0YDQtNC40L3QsNGC0LDRhSDRgNC+0LTQuNGC0LXQu9GPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgTW92ZVRvKHRhcmdldFBvc2l0aW9uOiBWZWMzLCBvbkNvbXBsZXRlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24uc2V0KHRhcmdldFBvc2l0aW9uLngsIHRhcmdldFBvc2l0aW9uLnksIHRhcmdldFBvc2l0aW9uLnopO1xyXG5cclxuICAgICAgICB0aGlzLm1vdmVDb21wbGV0ZUNhbGxiYWNrID0gb25Db21wbGV0ZTtcclxuXHJcbiAgICAgICAgdGhpcy5pc01vdmluZyA9IHRydWU7XHJcblxyXG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy50YXJnZXRQb3NpdGlvbi54IC0gdGhpcy5ub2RlLnBvc2l0aW9uLng7XHJcbiAgICAgICAgY29uc3QgZHogPSB0aGlzLnRhcmdldFBvc2l0aW9uLnogLSB0aGlzLm5vZGUucG9zaXRpb24uejtcclxuXHJcbiAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMC4wMDAxKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoTW92ZW1lbnQoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB1cGRhdGVNb3ZlbWVudChkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc01vdmluZykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjdXJyZW50UG9zaXRpb24gPSB0aGlzLm5vZGUucG9zaXRpb247XHJcblxyXG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy50YXJnZXRQb3NpdGlvbi54IC0gY3VycmVudFBvc2l0aW9uLng7XHJcbiAgICAgICAgY29uc3QgZHogPSB0aGlzLnRhcmdldFBvc2l0aW9uLnogLSBjdXJyZW50UG9zaXRpb24uejtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPCAwLjAwMDEpIHtcclxuICAgICAgICAgICAgdGhpcy5maW5pc2hNb3ZlbWVudCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQndCw0L/RgNCw0LLQu9C10L3QuNC1INC00LLQuNC20LXQvdC40Y8uXHJcbiAgICAgICAgY29uc3QgZGlyZWN0aW9uWCA9IGR4IC8gZGlzdGFuY2U7XHJcbiAgICAgICAgY29uc3QgZGlyZWN0aW9uWiA9IGR6IC8gZGlzdGFuY2U7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQvtGCINC80L7QtNC10LvQuCDQsiDRgdGC0L7RgNC+0L3RgyDQtNCy0LjQttC10L3QuNGPLlxyXG4gICAgICAgIGNvbnN0IHRhcmdldEFuZ2xlID0gKE1hdGguYXRhbjIoZGlyZWN0aW9uWCwgZGlyZWN0aW9uWikgKiAxODApIC8gTWF0aC5QSTtcclxuXHJcbiAgICAgICAgY29uc3QgY3VycmVudEFuZ2xlID0gdGhpcy5ub2RlLmV1bGVyQW5nbGVzLnk7XHJcblxyXG4gICAgICAgIGNvbnN0IGRpZmZlcmVuY2UgPSAoKHRhcmdldEFuZ2xlIC0gY3VycmVudEFuZ2xlICsgNTQwKSAlIDM2MCkgLSAxODA7XHJcblxyXG4gICAgICAgIGNvbnN0IG1heFJvdGF0aW9uU3RlcCA9IHRoaXMucm90YXRpb25TcGVlZCAqIGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25TdGVwID0gTWF0aC5tYXgoLW1heFJvdGF0aW9uU3RlcCwgTWF0aC5taW4obWF4Um90YXRpb25TdGVwLCBkaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcigwLCBjdXJyZW50QW5nbGUgKyByb3RhdGlvblN0ZXAsIDApO1xyXG5cclxuICAgICAgICAvLyDQn9C10YDQtdC80LXRidC10L3QuNC1LlxyXG4gICAgICAgIGNvbnN0IG1vdmVEaXN0YW5jZSA9IHRoaXMubW92ZVNwZWVkICogZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICBpZiAobW92ZURpc3RhbmNlID49IGRpc3RhbmNlKSB7XHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRQb3NpdGlvbih0aGlzLnRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoTW92ZW1lbnQoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKFxyXG4gICAgICAgICAgICBjdXJyZW50UG9zaXRpb24ueCArIGRpcmVjdGlvblggKiBtb3ZlRGlzdGFuY2UsXHJcbiAgICAgICAgICAgIGN1cnJlbnRQb3NpdGlvbi55LFxyXG4gICAgICAgICAgICBjdXJyZW50UG9zaXRpb24ueiArIGRpcmVjdGlvblogKiBtb3ZlRGlzdGFuY2UsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGZpbmlzaE1vdmVtZW50KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaXNNb3ZpbmcgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB0aGlzLm1vdmVDb21wbGV0ZUNhbGxiYWNrO1xyXG4gICAgICAgIHRoaXMubW92ZUNvbXBsZXRlQ2FsbGJhY2sgPSBudWxsO1xyXG5cclxuICAgICAgICBpZiAoY2FsbGJhY2spIHtcclxuICAgICAgICAgICAgY2FsbGJhY2soKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIEJVWUlOR1xyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQv9GD0YHQutCw0LXRgiDRgNC10LbQuNC8INC/0L7QutGD0L/QsNGC0LXQu9GPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU3RhcnRCdXlpbmcocGxhbnRTaG9wOiBQbGFudFNob3BDb21wb25lbnQpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5yZWFkeVRvQnV5KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxhbnRTaG9wID0gcGxhbnRTaG9wO1xyXG5cclxuICAgICAgICB0aGlzLnJlYWR5VG9CdXkgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLnB1cmNoYXNlZEdvb2RzID0gMDtcclxuICAgICAgICB0aGlzLnBlbmRpbmdQYXltZW50cyA9IDA7XHJcbiAgICAgICAgdGhpcy5wdXJjaGFzZUFjY3VtdWxhdG9yID0gMDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZ29vZHNUb0J1eSA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY2hlY2tQdXJjaGFzZUNvbXBsZXRpb24oKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5yZW1haW5pbmdHb29kc0xhYmVsLm5vZGUuYWN0aXZlID0gdHJ1ZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUmVtYWluaW5nR29vZHNMYWJlbCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlQnV5aW5nKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnJlYWR5VG9CdXkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucHVyY2hhc2VkR29vZHMgPj0gdGhpcy5nb29kc1RvQnV5KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnB1cmNoYXNlc1BlclNlY29uZCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciArPSBkZWx0YVRpbWU7XHJcblxyXG4gICAgICAgIGNvbnN0IGludGVydmFsID0gMSAvIHRoaXMucHVyY2hhc2VzUGVyU2Vjb25kO1xyXG5cclxuICAgICAgICB3aGlsZSAodGhpcy5wdXJjaGFzZUFjY3VtdWxhdG9yID49IGludGVydmFsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciAtPSBpbnRlcnZhbDtcclxuXHJcbiAgICAgICAgICAgIC8vINCV0YHQu9C4INGC0L7QstCw0YDQsCDQv9C+0LrQsCDQvdC10YIsINC/0L7QutGD0L/QsNGC0LXQu9GMINC20LTRkdGCLlxyXG4gICAgICAgICAgICBpZiAoIXRoaXMudHJ5QnV5T25lKCkpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMucHVyY2hhc2VkR29vZHMgPj0gdGhpcy5nb29kc1RvQnV5KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnB1cmNoYXNlQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C+0LrRg9C/0LDQtdGCINC+0LTQvdGDINC10LTQuNC90LjRhtGDINGC0L7QstCw0YDQsC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSB0cnlCdXlPbmUoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjYXNoUmVnaXN0ZXIgPSB0aGlzLnBsYW50U2hvcC5jYXNoUmVnaXN0ZXI7XHJcblxyXG4gICAgICAgIGlmICghY2FzaFJlZ2lzdGVyIHx8ICFjYXNoUmVnaXN0ZXIuZmxpZ2h0U3RhcnRQb2ludCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGF5bWVudFN0YXJ0UG9pbnQgfHwgIXRoaXMucGF5bWVudFN0YXJ0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBvYmplY3RQb29sID0gT2JqZWN0UG9vbC5JbnN0YW5jZTtcclxuXHJcbiAgICAgICAgaWYgKCFvYmplY3RQb29sKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0L7Qu9GD0YfQsNC10Lwg0L7QsdGK0LXQutGCINC+0L/Qu9Cw0YLRiyDQuNC3INC/0YPQu9CwLlxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IG9iamVjdFBvb2wuRGVxdWV1ZSh0aGlzLmZseWluZ0N1cnJlbmN5VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0YvRgtCw0LXQvNGB0Y8g0LfQsNCx0YDQsNGC0Ywg0L7QtNC90YMg0LXQtNC40L3QuNGG0YMg0YLQvtCy0LDRgNCwLlxyXG4gICAgICAgIGlmICghdGhpcy5wbGFudFNob3AuVHJ5VGFrZU9uZUZvckJ1eWVyKCkpIHtcclxuICAgICAgICAgICAgb2JqZWN0UG9vbC5FbnF1ZXVlKHRoaXMuZmx5aW5nQ3VycmVuY3lUeXBlLCBmbHlpbmdPYmplY3QpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnBsYW50U2hvcC5ub2RlLmVtaXQoUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCk7XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnBheW1lbnRTdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5wdXJjaGFzZWRHb29kcysrO1xyXG4gICAgICAgIHRoaXMucGVuZGluZ1BheW1lbnRzKys7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVSZW1haW5pbmdHb29kc0xhYmVsKCk7XHJcblxyXG4gICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INC+0L/Qu9Cw0YLRgyDQsiDQutCw0YHRgdGDLlxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodCh0aGlzLnBheW1lbnRTdGFydFBvaW50LCBjYXNoUmVnaXN0ZXIuZmxpZ2h0U3RhcnRQb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICAvLyDQndCw0YfQuNGB0LvRj9C10Lwg0LrQsNGB0YHQtSDQvtC00L3RgyDQtdC00LjQvdC40YbRgyDQstCw0LvRjtGC0YsuXHJcbiAgICAgICAgICAgIGNhc2hSZWdpc3Rlci5hZGRNb25leSgxKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMucGVuZGluZ1BheW1lbnRzLS07XHJcblxyXG4gICAgICAgICAgICB0aGlzLmNoZWNrUHVyY2hhc2VDb21wbGV0aW9uKCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/RgNC+0LLQtdGA0Y/QtdGCLCDQt9Cw0LrQvtC90YfQuNC7INC70Lgg0L/QvtC60YPQv9Cw0YLQtdC70Ywg0L/QvtC60YPQv9C60LhcclxuICAgICAqINC4INC30LDQstC10YDRiNC40LvQuNGB0Ywg0LvQuCDQstGB0LUg0L/QvtC70ZHRgtGLINC+0L/Qu9Cw0YLRiy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBjaGVja1B1cmNoYXNlQ29tcGxldGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucmVhZHlUb0J1eSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5wdXJjaGFzZWRHb29kcyA8IHRoaXMuZ29vZHNUb0J1eSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5wZW5kaW5nUGF5bWVudHMgPiAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVhZHlUb0J1eSA9IGZhbHNlO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5yZW1haW5pbmdHb29kc0xhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucmVtYWluaW5nR29vZHNMYWJlbC5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLmVtaXQoQnV5ZXJDb21wb25lbnQuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVJlbWFpbmluZ0dvb2RzTGFiZWwoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcmVtYWluaW5nR29vZHMgPSBNYXRoLm1heCgwLCB0aGlzLmdvb2RzVG9CdXkgLSB0aGlzLnB1cmNoYXNlZEdvb2RzKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZW1haW5pbmdHb29kc0xhYmVsLnN0cmluZyA9IGAke3JlbWFpbmluZ0dvb2RzfWA7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIFVQREFURVxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy51cGRhdGVNb3ZlbWVudChkZWx0YVRpbWUpO1xyXG4gICAgICAgIHRoaXMudXBkYXRlQnV5aW5nKGRlbHRhVGltZSk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBpbnN0YW50aWF0ZSwgTm9kZSwgUHJlZmFiLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5pbXBvcnQgeyBCdXllckNvbXBvbmVudCB9IGZyb20gJy4vQnV5ZXJDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBQbGFudFNob3BDb21wb25lbnQgfSBmcm9tICcuL1BsYW50U2hvcENvbXBvbmVudCc7XHJcbmltcG9ydCB7IEJ1eVpvbmUgfSBmcm9tICcuL0J1eVpvbmUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdCdXllclF1ZXVlQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJ1eWVyUXVldWVDb21wb25lbnQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogUHJlZmFiIH0pXHJcbiAgICBwdWJsaWMgYnV5ZXJQcmVmYWI6IFByZWZhYiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IE5vZGUgfSlcclxuICAgIHB1YmxpYyBzcGF3blBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogW05vZGVdIH0pXHJcbiAgICBwdWJsaWMgcXVldWVQb2ludHM6IE5vZGVbXSA9IFtdO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IE5vZGUgfSlcclxuICAgIHB1YmxpYyBleGl0UG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQbGFudFNob3BDb21wb25lbnQgfSlcclxuICAgIHB1YmxpYyBwbGFudFNob3A6IFBsYW50U2hvcENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ce0LbQuNC00LDRgtGMINC+0YLQutGA0YvRgtC40Y8g0L/QvtC70Y8g0L/QtdGA0LXQtCDQt9Cw0L/Rg9GB0LrQvtC8INC+0YfQtdGA0LXQtNC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgd2FpdEZpZWxkVW5sb2NrOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCdXlab25lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQl9C+0L3QsCDQv9C+0LrRg9C/0LrQuCDQv9C+0LvRjywg0L7RgtC60YDRi9GC0LjRjyDQutC+0YLQvtGA0L7Qs9C+INC90YPQttC90L4g0LTQvtC20LTQsNGC0YzRgdGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZmllbGRCdXlab25lOiBCdXlab25lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1F1ZXVlU3RhcnRlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBpc1dhaXRpbmdGb3JGaWVsZFVubG9jazogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgYnV5ZXJzOiBCdXllckNvbXBvbmVudFtdID0gW107XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVHJ5U3RhcnRRdWV1ZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVHJ5U3RhcnRRdWV1ZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1F1ZXVlU3RhcnRlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQntCx0YvRh9C90YvQuSDQt9Cw0L/Rg9GB0Log0LHQtdC3INC+0LbQuNC00LDQvdC40Y8g0L/QvtC60YPQv9C60Lgg0L/QvtC70Y8uXHJcbiAgICAgICAgaWYgKCF0aGlzLndhaXRGaWVsZFVubG9jaykge1xyXG4gICAgICAgICAgICB0aGlzLkluaXRpYWxpemVRdWV1ZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8ICF0aGlzLmZpZWxkQnV5Wm9uZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCdXllclF1ZXVlXSBCdXlab25lIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70LUg0YPQttC1INC+0YLQutGA0YvRgtC+LCDQt9Cw0L/Rg9GB0LrQsNC10Lwg0L7Rh9C10YDQtdC00Ywg0YHRgNCw0LfRgy5cclxuICAgICAgICBpZiAodGhpcy5maWVsZEJ1eVpvbmUuSXNQdXJjaGFzZWQpIHtcclxuICAgICAgICAgICAgdGhpcy5Jbml0aWFsaXplUXVldWUoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtC70LUg0LXRidGRINC90LUg0LrRg9C/0LvQtdC90L4g4oCUINC+0LbQuNC00LDQtdC8INGB0L7QsdGL0YLQuNC1LlxyXG4gICAgICAgIGlmICh0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCwgdGhpcy5PbkZpZWxkVW5sb2NrZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tCdXllclF1ZXVlXSBXYWl0aW5nIGZvciBmaWVsZCB1bmxvY2suLi4nKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyDQn9C10YDQstC+0L3QsNGH0LDQu9GM0L3QvtC1INGB0L7Qt9C00LDQvdC40LUg0L/QtdGA0LLQvtCz0L4g0L/QvtC60YPQv9Cw0YLQtdC70Y8uXHJcbiAgICBwdWJsaWMgSW5pdGlhbGl6ZVF1ZXVlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUXVldWVTdGFydGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy52YWxpZGF0ZVJlZmVyZW5jZXMoKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5idXllcnMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzUXVldWVTdGFydGVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5zcGF3bkJ1eWVyQXRRdWV1ZUluZGV4KDApO1xyXG4gICAgfVxyXG5cclxuICAgIC8vINCh0L7Qt9C00LDRkdGCINGB0LvQtdC00YPRjtGJ0LXQs9C+INC/0L7QutGD0L/QsNGC0LXQu9GPLCDQtdGB0LvQuCDQtdGB0YLRjCDRgdCy0L7QsdC+0LTQvdCw0Y8g0YLQvtGH0LrQsC5cclxuICAgIHByaXZhdGUgU3Bhd25OZXh0QnV5ZXIoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgbmV4dEluZGV4ID0gdGhpcy5idXllcnMubGVuZ3RoO1xyXG5cclxuICAgICAgICBpZiAobmV4dEluZGV4ID49IHRoaXMucXVldWVQb2ludHMubGVuZ3RoKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3Bhd25CdXllckF0UXVldWVJbmRleChuZXh0SW5kZXgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vINCh0L7Qt9C00LDQvdC40LUg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0Lgg0L7RgtC/0YDQsNCy0LrQsCDQvdCwINGD0LrQsNC30LDQvdC90YPRjiDRgtC+0YfQutGDLlxyXG4gICAgcHJpdmF0ZSBzcGF3bkJ1eWVyQXRRdWV1ZUluZGV4KGluZGV4OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYnV5ZXJQcmVmYWIgfHwgIXRoaXMuc3Bhd25Qb2ludCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB0YXJnZXRQb2ludCA9IHRoaXMucXVldWVQb2ludHNbaW5kZXhdO1xyXG5cclxuICAgICAgICBpZiAoIXRhcmdldFBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybihgQnV5ZXJRdWV1ZTogUXVldWUgcG9pbnQgJHtpbmRleH0gaXMgbm90IGFzc2lnbmVkLmApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBidXllck5vZGUgPSBpbnN0YW50aWF0ZSh0aGlzLmJ1eWVyUHJlZmFiKTtcclxuXHJcbiAgICAgICAgY29uc3QgcGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudCA/PyB0aGlzLm5vZGUuc2NlbmU7XHJcblxyXG4gICAgICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgICAgICAgIGJ1eWVyTm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGJ1eWVyTm9kZS5zZXRQYXJlbnQocGFyZW50KTtcclxuICAgICAgICBidXllck5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnNwYXduUG9pbnQud29ybGRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIGNvbnN0IGJ1eWVyID0gYnV5ZXJOb2RlLmdldENvbXBvbmVudChCdXllckNvbXBvbmVudCk7XHJcblxyXG4gICAgICAgIGlmICghYnV5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdCdXllclF1ZXVlOiBCdXllciBwcmVmYWIgaGFzIG5vIEJ1eWVyQ29tcG9uZW50LicpO1xyXG4gICAgICAgICAgICBidXllck5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQlNC+0LHQsNCy0LvRj9C10Lwg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0LIg0YHQv9C40YHQvtC6INC00L4g0L3QsNGH0LDQu9CwINC/0LXRgNC10LzQtdGJ0LXQvdC40Y8uXHJcbiAgICAgICAgdGhpcy5idXllcnMucHVzaChidXllcik7XHJcblxyXG4gICAgICAgIC8vINCf0L7QtNC/0LjRgdGL0LLQsNC10LzRgdGPINC90LAg0LfQsNCy0LXRgNGI0LXQvdC40LUg0L/QvtC60YPQv9C60LguXHJcbiAgICAgICAgYnV5ZXIubm9kZS5vbmNlKEJ1eWVyQ29tcG9uZW50LkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCwgKCkgPT5cclxuICAgICAgICAgICAgdGhpcy5vbkJ1eWVyUHVyY2hhc2VDb21wbGV0ZWQoYnV5ZXIpLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMubW92ZUJ1eWVyVG9RdWV1ZVBvaW50KGJ1eWVyLCBpbmRleCk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8g0J7RgtC/0YDQsNCy0LvRj9C10YIg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0L3QsCDRg9C60LDQt9Cw0L3QvdGD0Y4g0YLQvtGH0LrRgyDQvtGH0LXRgNC10LTQuC5cclxuICAgIHByaXZhdGUgbW92ZUJ1eWVyVG9RdWV1ZVBvaW50KGJ1eWVyOiBCdXllckNvbXBvbmVudCwgaW5kZXg6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHRhcmdldFBvaW50ID0gdGhpcy5xdWV1ZVBvaW50c1tpbmRleF07XHJcblxyXG4gICAgICAgIGlmICghdGFyZ2V0UG9pbnQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgdGFyZ2V0UG9zaXRpb24gPSB0aGlzLmdldExvY2FsUG9zaXRpb24oYnV5ZXIsIHRhcmdldFBvaW50KTtcclxuXHJcbiAgICAgICAgYnV5ZXIuTW92ZVRvKHRhcmdldFBvc2l0aW9uLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMub25CdXllclJlYWNoZWRRdWV1ZVBvaW50KGJ1eWVyKTtcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICAvLyDQktGL0LfRi9Cy0LDQtdGC0YHRjywg0LrQvtCz0LTQsCDQv9C+0LrRg9C/0LDRgtC10LvRjCDQtNC+0YjRkdC7INC00L4g0YHQstC+0LXQuSDRgtC+0YfQutC4LlxyXG4gICAgcHJpdmF0ZSBvbkJ1eWVyUmVhY2hlZFF1ZXVlUG9pbnQoYnV5ZXI6IEJ1eWVyQ29tcG9uZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgaW5kZXggPSB0aGlzLmJ1eWVycy5pbmRleE9mKGJ1eWVyKTtcclxuXHJcbiAgICAgICAgLy8g0J/QvtC60YPQv9Cw0YLQtdC70Ywg0YPQttC1INGD0LTQsNC70ZHQvSDQuNC3INC+0YfQtdGA0LXQtNC4LlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gLTEpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtGB0LvQtdC00L3QuNC5INC/0L7QutGD0L/QsNGC0LXQu9GMINC/0YvRgtCw0LXRgtGB0Y8g0LfQsNC/0L7Qu9C90LjRgtGMINGB0LLQvtCx0L7QtNC90YPRjiDRgtC+0YfQutGDLlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gdGhpcy5idXllcnMubGVuZ3RoIC0gMSkge1xyXG4gICAgICAgICAgICB0aGlzLlNwYXduTmV4dEJ1eWVyKCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9C10YDQstGL0Lkg0L/QvtC60YPQv9Cw0YLQtdC70Ywg0L3QsNGH0LjQvdCw0LXRgiDQv9C+0LrRg9C/0LDRgtGMLlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gMCAmJiB0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICBidXllci5TdGFydEJ1eWluZyh0aGlzLnBsYW50U2hvcCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vINCS0YvQt9GL0LLQsNC10YLRgdGPINC/0L7RgdC70LUg0LfQsNCy0LXRgNGI0LXQvdC40Y8g0L/QvtC60YPQv9C+0LouXHJcbiAgICBwcml2YXRlIG9uQnV5ZXJQdXJjaGFzZUNvbXBsZXRlZChidXllcjogQnV5ZXJDb21wb25lbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBpbmRleCA9IHRoaXMuYnV5ZXJzLmluZGV4T2YoYnV5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoaW5kZXggPT09IC0xKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LTQsNC70Y/QtdC8INC/0L7QutGD0L/QsNGC0LXQu9GPINC40Lcg0YHQv9C40YHQutCwLlxyXG4gICAgICAgIHRoaXMuYnV5ZXJzLnNwbGljZShpbmRleCwgMSk7XHJcblxyXG4gICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INC10LPQviDQuiDRgtC+0YfQutC1INGD0YXQvtC00LAuXHJcbiAgICAgICAgaWYgKHRoaXMuZXhpdFBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGV4aXRQb3NpdGlvbiA9IHRoaXMuZ2V0TG9jYWxQb3NpdGlvbihidXllciwgdGhpcy5leGl0UG9pbnQpO1xyXG5cclxuICAgICAgICAgICAgYnV5ZXIuTW92ZVRvKGV4aXRQb3NpdGlvbiwgKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgYnV5ZXIubm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGJ1eWVyLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L7Rh9C10YDQtdC00Ywg0L7Qv9GD0YHRgtC10LvQsCwg0YHQvtC30LTQsNGR0Lwg0L3QvtCy0L7Qs9C+INC/0L7QutGD0L/QsNGC0LXQu9GPLlxyXG4gICAgICAgIGlmICh0aGlzLmJ1eWVycy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgdGhpcy5TcGF3bk5leHRCdXllcigpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQodC00LLQuNCz0LDQtdC8INCy0YHQtdGFINC+0YHRgtCw0LLRiNC40YXRgdGPINC/0L7QutGD0L/QsNGC0LXQu9C10Lkg0L3QsCDQvtC00L3RgyDRgtC+0YfQutGDINCy0L/QtdGA0ZHQtC5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuYnV5ZXJzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIHRoaXMubW92ZUJ1eWVyVG9RdWV1ZVBvaW50KHRoaXMuYnV5ZXJzW2ldLCBpKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8g0J/QtdGA0LXQstC+0LQg0LzQuNGA0L7QstC+0Lkg0L/QvtC30LjRhtC40Lgg0YLQvtGH0LrQuCDQsiDQu9C+0LrQsNC70YzQvdGL0LUg0LrQvtC+0YDQtNC40L3QsNGC0Ysg0L/QvtC60YPQv9Cw0YLQtdC70Y8uXHJcbiAgICBwcml2YXRlIGdldExvY2FsUG9zaXRpb24oYnV5ZXI6IEJ1eWVyQ29tcG9uZW50LCBwb2ludDogTm9kZSk6IFZlYzMge1xyXG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IG5ldyBWZWMzKCk7XHJcbiAgICAgICAgY29uc3QgcGFyZW50ID0gYnV5ZXIubm9kZS5wYXJlbnQ7XHJcblxyXG4gICAgICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwYXJlbnQuaW52ZXJzZVRyYW5zZm9ybVBvaW50KHJlc3VsdCwgcG9pbnQud29ybGRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIHJldHVybiByZXN1bHQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB2YWxpZGF0ZVJlZmVyZW5jZXMoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJ1eWVyUHJlZmFiKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignQnV5ZXJRdWV1ZTogQnV5ZXIgcHJlZmFiIGlzIG5vdCBhc3NpZ25lZC4nKTtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnNwYXduUG9pbnQgfHwgIXRoaXMuZXhpdFBvaW50IHx8ICF0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ0J1eWVyUXVldWU6IFNwYXduIHBvaW50LCBleGl0IHBvaW50IG9yIHBsYW50IHNob3AgaXMgbWlzc2luZy4nKTtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVldWVQb2ludHMubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignQnV5ZXJRdWV1ZTogUXVldWUgcG9pbnRzIGFycmF5IGlzIGVtcHR5LicpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucXVldWVQb2ludHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgaWYgKCF0aGlzLnF1ZXVlUG9pbnRzW2ldKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYEJ1eWVyUXVldWU6IFF1ZXVlIHBvaW50ICR7aX0gaXMgbm90IGFzc2lnbmVkLmApO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uRmllbGRVbmxvY2tlZCgpOiB2b2lkIHtcclxuICAgICAgICBjb25zb2xlLmxvZygnW0J1eWVyUXVldWVdIEZpZWxkIHVubG9ja2VkISBTdGFydGluZyBxdWV1ZS4nKTtcclxuXHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21GaWVsZFVubG9jaygpO1xyXG5cclxuICAgICAgICB0aGlzLkluaXRpYWxpemVRdWV1ZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2soKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmZpZWxkQnV5Wm9uZSAmJiB0aGlzLmZpZWxkQnV5Wm9uZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgICAgIHRoaXMuT25GaWVsZFVubG9ja2VkLFxyXG4gICAgICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNXYWl0aW5nRm9yRmllbGRVbmxvY2sgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2soKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQge1xyXG4gICAgX2RlY29yYXRvcixcclxuICAgIENvbXBvbmVudCxcclxuICAgIElUcmlnZ2VyRXZlbnQsXHJcbiAgICBCb3hDb2xsaWRlcixcclxuICAgIE5vZGUsXHJcbiAgICBFdmVudFRhcmdldCxcclxuICAgIExhYmVsLFxyXG4gICAgRW51bSxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgT2JqZWN0UG9vbCB9IGZyb20gJy4uLy4uL09iamVjdFBvb2wvT2JqZWN0UG9vbCc7XHJcbmltcG9ydCB7IFBvb2xJdGVtVHlwZSB9IGZyb20gJy4uLy4uL09iamVjdFBvb2wvUG9vbEl0ZW1UeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnQnV5Wm9uZScpXHJcbmV4cG9ydCBjbGFzcyBCdXlab25lIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEID0gJ2ZpZWxkLXB1cmNoYXNlLWNvbXBsZXRlZCc7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX1BVUkNIQVNFX1BST0dSRVNTID0gJ2ZpZWxkLXB1cmNoYXNlLXByb2dyZXNzJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzOiBFdmVudFRhcmdldCA9IG5ldyBFdmVudFRhcmdldCgpO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTGFiZWwsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ce0YLQvtCx0YDQsNC20LXQvdC40LUg0L7RgdGC0LDQstGI0LXQudGB0Y8g0YHRgtC+0LjQvNC+0YHRgtC4INC/0L7QutGD0L/QutC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcHVyY2hhc2VDb3N0TGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCb3hDb2xsaWRlcixcclxuICAgICAgICB0b29sdGlwOiAn0KLRgNC40LPQs9C10YAg0LfQvtC90Ysg0L/QvtC60YPQv9C60LgnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LTQu9GPINC+0L/Qu9Cw0YLRiycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ09iamVjdFR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5Nb25leTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAg0LLRi9C70LXRgtCwINC70LXRgtCw0Y7RidC40YUg0LzQvtC90LXRgicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNvbGxlY3Rpb25Qb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0YLQvtC40LzQvtGB0YLRjCDQv9C+0LrRg9C/0LrQuCDQv9C+0LvRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHB1cmNoYXNlQ29zdDogbnVtYmVyID0gMTAwO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C40YfQtdGB0YLQstC+INGB0L/QuNGB0LDQvdC40Lkg0LIg0YHQtdC60YPQvdC00YMnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0aW9uUmF0ZTogbnVtYmVyID0gNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQltC10LvQsNC10LzQsNGPINGB0YPQvNC80LAg0L7QtNC90L7Qs9C+INGB0L/QuNGB0LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBhbW91bnRQZXJDb2xsZWN0aW9uOiBudW1iZXIgPSAxO1xyXG5cclxuICAgIHByaXZhdGUgY29sbGVjdGVkQW1vdW50OiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgY3VycmVudFBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1B1cmNoYXNlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBpc1N1YnNjcmliZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgZ2V0IElzUHVyY2hhc2VkKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmlzUHVyY2hhc2VkO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgQ29sbGVjdGVkQW1vdW50KCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuY29sbGVjdGVkQW1vdW50O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgUHVyY2hhc2VDb3N0KCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMucHVyY2hhc2VDb3N0O1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkVuYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlN1YnNjcmliZU9uQ29sbGlzaW9uKCk7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVQdXJjaGFzZUNvc3RMYWJlbCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTtcclxuICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUNvbGxpc2lvbigpO1xyXG4gICAgICAgIHRoaXMuU3RvcENvbGxlY3Rpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN1YnNjcmliZU9uQ29sbGlzaW9uKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzU3Vic2NyaWJlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMudHJpZ2dlckNvbGxpZGVyKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0ZpZWxkQnV5Wm9uZTogVHJpZ2dlciBCb3hDb2xsaWRlciDQvdC1INC90LDQt9C90LDRh9C10L0nKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLk9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMuT25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUHVyY2hhc2VkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UGxheWVyID0gcGxheWVyO1xyXG4gICAgICAgIHRoaXMuU3RhcnRDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFeGl0KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIgIT09IHRoaXMuY3VycmVudFBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdGFydENvbGxlY3Rpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNQdXJjaGFzZWQgfHwgIXRoaXMuY3VycmVudFBsYXllciB8fCAhdGhpcy5jdXJyZW50UGxheWVyLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdGlvblJhdGUgPD0gMCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdGaWVsZEJ1eVpvbmU6IGNvbGxlY3Rpb25SYXRlINC00L7Qu9C20LXQvSDQsdGL0YLRjCDQsdC+0LvRjNGI0LUgMCcpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5Db2xsZWN0TW9uZXkpO1xyXG4gICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5Db2xsZWN0TW9uZXksIDEgLyB0aGlzLmNvbGxlY3Rpb25SYXRlKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN0b3BDb2xsZWN0aW9uKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudW5zY2hlZHVsZSh0aGlzLkNvbGxlY3RNb25leSk7XHJcbiAgICAgICAgdGhpcy5jdXJyZW50UGxheWVyID0gbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIENvbGxlY3RNb25leSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1B1cmNoYXNlZCB8fCAhdGhpcy5jdXJyZW50UGxheWVyIHx8ICF0aGlzLmN1cnJlbnRQbGF5ZXIuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5jdXJyZW50UGxheWVyLmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoIWJhY2twYWNrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlbWFpbmluZ0Nvc3QgPSB0aGlzLnB1cmNoYXNlQ29zdCAtIHRoaXMuY29sbGVjdGVkQW1vdW50O1xyXG5cclxuICAgICAgICBpZiAocmVtYWluaW5nQ29zdCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ29tcGxldGVQdXJjaGFzZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQoNCw0YHRgdGH0LjRgtGL0LLQsNC10Lwg0YHRg9C80LzRgyDRgSDRg9GH0ZHRgtC+0Lwg0LLRgdC10YUg0L7Qs9GA0LDQvdC40YfQtdC90LjQuS5cclxuICAgICAgICBjb25zdCBhbW91bnRUb1NwZW5kID0gTWF0aC5taW4odGhpcy5hbW91bnRQZXJDb2xsZWN0aW9uLCByZW1haW5pbmdDb3N0LCBiYWNrcGFjay5tb25leSk7XHJcblxyXG4gICAgICAgIGlmIChhbW91bnRUb1NwZW5kIDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0KHQv9C40YHRi9Cy0LDQtdC8INC00LXQvdGM0LPQuC5cclxuICAgICAgICBjb25zdCBzdWNjZXNzID0gYmFja3BhY2suc3BlbmRNb25leShhbW91bnRUb1NwZW5kKTtcclxuXHJcbiAgICAgICAgaWYgKCFzdWNjZXNzKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LLQtdC70LjRh9C40LLQsNC10Lwg0L/RgNC+0LPRgNC10YHRgSDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAgICB0aGlzLmNvbGxlY3RlZEFtb3VudCArPSBhbW91bnRUb1NwZW5kO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwoKTtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLCB0aGlzLmNvbGxlY3RlZEFtb3VudCwgdGhpcy5wdXJjaGFzZUNvc3QpO1xyXG5cclxuICAgICAgICAvLyDQodC+0LfQtNCw0ZHQvCDQu9C10YLQsNGO0YnRg9GOINC80L7QvdC10YLRgy5cclxuICAgICAgICB0aGlzLkxhdW5jaEZseWluZ01vbmV5KHRoaXMuY3VycmVudFBsYXllcik7XHJcblxyXG4gICAgICAgIC8vINCf0YDQvtCy0LXRgNGP0LXQvCDQt9Cw0LLQtdGA0YjQtdC90LjQtSDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAgICBpZiAodGhpcy5jb2xsZWN0ZWRBbW91bnQgPj0gdGhpcy5wdXJjaGFzZUNvc3QpIHtcclxuICAgICAgICAgICAgdGhpcy5Db21wbGV0ZVB1cmNoYXNlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgTGF1bmNoRmx5aW5nTW9uZXkocGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBiYWNrcGFjayA9IHBsYXllci5iYWNrcGFjaztcclxuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAhYmFja3BhY2sgfHxcclxuICAgICAgICAgICAgIWJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludCB8fFxyXG4gICAgICAgICAgICAhYmFja3BhY2suY29sbGVjdGlvblBvaW50LmlzVmFsaWQgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdGlvblBvaW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rpb25Qb2ludC5pc1ZhbGlkXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHNjZW5lID0gdGhpcy5ub2RlLnNjZW5lO1xyXG5cclxuICAgICAgICBpZiAoIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdPYmplY3RUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFmbHlpbmdPYmplY3QpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nTm9kZSA9IGZseWluZ09iamVjdC5ub2RlO1xyXG5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuY29sbGVjdGlvblBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KGJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludCwgdGhpcy5jb2xsZWN0aW9uUG9pbnQpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQ29tcGxldGVQdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1B1cmNoYXNlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzUHVyY2hhc2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5TdG9wQ29sbGVjdGlvbigpO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwoKTtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVcGRhdGVQdXJjaGFzZUNvc3RMYWJlbCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucHVyY2hhc2VDb3N0TGFiZWwpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcmVtYWluaW5nQ29zdCA9IE1hdGgubWF4KDAsIHRoaXMucHVyY2hhc2VDb3N0IC0gdGhpcy5jb2xsZWN0ZWRBbW91bnQpO1xyXG5cclxuICAgICAgICB0aGlzLnB1cmNoYXNlQ29zdExhYmVsLnN0cmluZyA9IGAke3JlbWFpbmluZ0Nvc3R9YDtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIFZlYzIsIFZlYzMgfSBmcm9tICdjYyc7XHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnQ2FtZXJhRm9sbG93ZXInKVxyXG5leHBvcnQgY2xhc3MgQ2FtZXJhRm9sbG93ZXIgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTm9kZSwgdG9vbHRpcDogJ9Ce0LHRitC10LrRgiwg0LfQsCDQutC+0YLQvtGA0YvQvCDRgdC70LXQtNC40YIg0LrQsNC80LXRgNCwJyB9KVxyXG4gICAgcHVibGljIHRhcmdldDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDpcclxuICAgICAgICAgICAgJ9Ch0LrQvtGA0L7RgdGC0Ywg0YHQs9C70LDQttC40LLQsNC90LjRjyDQutCw0LzQtdGA0YsuINCn0LXQvCDQstGL0YjQtSDQt9C90LDRh9C10L3QuNC1LCDRgtC10Lwg0LHRi9GB0YLRgNC10LUg0LrQsNC80LXRgNCwINC00L7Qs9C+0L3Rj9C10YIg0LjQs9GA0L7QutCwLicsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBzbW9vdGhTcGVlZDogbnVtYmVyID0gNTtcclxuXHJcbiAgICBwcml2YXRlIGluaXRpYWxPZmZzZXQ6IFZlYzMgPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSBkZXNpcmVkUG9zaXRpb246IFZlYzMgPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSBjdXJyZW50UG9zaXRpb246IFZlYzMgPSBuZXcgVmVjMygpO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQl9Cw0L/QvtC80LjQvdCw0LXQvCDRgdC80LXRidC10L3QuNC1INC60LDQvNC10YDRiyDQvtGC0L3QvtGB0LjRgtC10LvRjNC90L4g0LjQs9GA0L7QutCwLlxyXG4gICAgICAgIFZlYzMuc3VidHJhY3QodGhpcy5pbml0aWFsT2Zmc2V0LCB0aGlzLm5vZGUud29ybGRQb3NpdGlvbiwgdGhpcy50YXJnZXQud29ybGRQb3NpdGlvbik7XHJcbiAgICB9XHJcblxyXG4gICAgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB0YXJnZXRQb3NpdGlvbiA9IHRoaXMudGFyZ2V0LndvcmxkUG9zaXRpb247XHJcblxyXG4gICAgICAgIC8vINCh0LvQtdC00YPQtdC8INC30LAg0LjQs9GA0L7QutC+0Lwg0L/QviBYINC4IFosINGB0L7RhdGA0LDQvdGP0Y8g0LLRi9GB0L7RgtGDINC60LDQvNC10YDRiy5cclxuICAgICAgICB0aGlzLmRlc2lyZWRQb3NpdGlvbi5zZXQoXHJcbiAgICAgICAgICAgIHRhcmdldFBvc2l0aW9uLnggKyB0aGlzLmluaXRpYWxPZmZzZXQueCxcclxuICAgICAgICAgICAgdGhpcy5pbml0aWFsT2Zmc2V0LnksXHJcbiAgICAgICAgICAgIHRhcmdldFBvc2l0aW9uLnogKyB0aGlzLmluaXRpYWxPZmZzZXQueixcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICAvLyDQrdC60YHQv9C+0L3QtdC90YbQuNCw0LvRjNC90L7QtSDRgdCz0LvQsNC20LjQstCw0L3QuNC1LCDQvdC10LfQsNCy0LjRgdC40LzQvtC1INC+0YIgRlBTLlxyXG4gICAgICAgIGNvbnN0IHQgPSAxIC0gTWF0aC5leHAoLXRoaXMuc21vb3RoU3BlZWQgKiBkZWx0YVRpbWUpO1xyXG5cclxuICAgICAgICBWZWMzLmxlcnAodGhpcy5jdXJyZW50UG9zaXRpb24sIHRoaXMubm9kZS53b3JsZFBvc2l0aW9uLCB0aGlzLmRlc2lyZWRQb3NpdGlvbiwgdCk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuY3VycmVudFBvc2l0aW9uKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIEJveENvbGxpZGVyLCBJVHJpZ2dlckV2ZW50LCBFbnVtIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEJhY2twYWNrQ29tcG9uZW50IH0gZnJvbSAnLi4vUGxheWVyL0JhY2twYWNrQ29tcG9uZW50JztcclxuaW1wb3J0IHsgV29ybGRTdG9yYWdlVmlldyB9IGZyb20gJy4vV29ybGRTdG9yYWdlVmlldyc7XHJcbmltcG9ydCB7IE9iamVjdFBvb2wgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL09iamVjdFBvb2wnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0Nhc2hSZWdpc3RlckNvbXBvbmVudCcpXHJcbmV4cG9ydCBjbGFzcyBDYXNoUmVnaXN0ZXJDb21wb25lbnQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwdWJsaWMgaW5pdGlhbE1vbmV5OiBudW1iZXIgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBCb3hDb2xsaWRlciB9KVxyXG4gICAgcHVibGljIHRyaWdnZXJDb2xsaWRlcjogQm94Q29sbGlkZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBXb3JsZFN0b3JhZ2VWaWV3IH0pXHJcbiAgICBwdWJsaWMgc3RvcmFnZVZpZXc6IFdvcmxkU3RvcmFnZVZpZXcgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBOb2RlIH0pXHJcbiAgICBwdWJsaWMgZmxpZ2h0U3RhcnRQb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQb29sSXRlbVR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0LvQtdGC0LDRjtGJ0LXQs9C+INC+0LHRitC10LrRgtCwINC00LvRjyDQv9C10YDQtdC00LDRh9C4INC00LXQvdC10LMnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdNb25leVR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5Nb25leTtcclxuXHJcbiAgICBAcHJvcGVydHlcclxuICAgIHB1YmxpYyB0cmFuc2ZlcnNQZXJTZWNvbmQ6IG51bWJlciA9IDI7XHJcblxyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwdWJsaWMgbW9uZXlQZXJUcmFuc2ZlcjogbnVtYmVyID0gMTtcclxuXHJcbiAgICBwcml2YXRlIHN0b3JlZE1vbmV5OiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgY3VycmVudFBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSB0cmFuc2ZlckFjY3VtdWxhdG9yOiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnN0b3JlZE1vbmV5ID0gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcih0aGlzLmluaXRpYWxNb25leSkpO1xyXG4gICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMudHJpZ2dlckNvbGxpZGVyKSB7XHJcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9uKCdvblRyaWdnZXJFbnRlcicsIHRoaXMub25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vbignb25UcmlnZ2VyRXhpdCcsIHRoaXMub25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMudHJpZ2dlckNvbGxpZGVyKSB7XHJcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRW50ZXInLCB0aGlzLm9uVHJpZ2dlckVudGVyLCB0aGlzKTtcclxuICAgICAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFeGl0JywgdGhpcy5vblRyaWdnZXJFeGl0LCB0aGlzKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5jdXJyZW50UGxheWVyIHx8IHRoaXMuc3RvcmVkTW9uZXkgPD0gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy50cmFuc2ZlcnNQZXJTZWNvbmQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgKz0gZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICBjb25zdCB0cmFuc2ZlckludGVydmFsID0gMSAvIHRoaXMudHJhbnNmZXJzUGVyU2Vjb25kO1xyXG5cclxuICAgICAgICB3aGlsZSAodGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID49IHRyYW5zZmVySW50ZXJ2YWwpIHtcclxuICAgICAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yIC09IHRyYW5zZmVySW50ZXJ2YWw7XHJcblxyXG4gICAgICAgICAgICBpZiAoIXRoaXMudHJhbnNmZXJNb25leVRvUGxheWVyKCkpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMuc3RvcmVkTW9uZXkgPD0gMCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J3QsNGH0LjRgdC70Y/QtdGCINC00LXQvdGM0LPQuCDQsiDQutCw0YHRgdGDLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgYWRkTW9uZXkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShhbW91bnQpIHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkTW9uZXkgKz0gTWF0aC5mbG9vcihhbW91bnQpO1xyXG5cclxuICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDRgtC10LrRg9GJ0LXQtSDQutC+0LvQuNGH0LXRgdGC0LLQviDQtNC10L3QtdCzINCyINC60LDRgdGB0LUuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBnZXRNb25leSgpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiB0aGlzLnN0b3JlZE1vbmV5O1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25UcmlnZ2VyRW50ZXIoZXZlbnQ6IElUcmlnZ2VyRXZlbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUuZ2V0Q29tcG9uZW50KFBsYXllcik7XHJcblxyXG4gICAgICAgIGlmICghcGxheWVyKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudFBsYXllciA9IHBsYXllcjtcclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25UcmlnZ2VyRXhpdChldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgdGhpcy5jdXJyZW50UGxheWVyICE9PSBwbGF5ZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UGxheWVyID0gbnVsbDtcclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQtNCw0ZHRgiDQvtC00L3RgyDQv9C+0YDRhtC40Y4g0LTQtdC90LXQsyDQuNCz0YDQvtC60YMuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgdHJhbnNmZXJNb25leVRvUGxheWVyKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICghdGhpcy5jdXJyZW50UGxheWVyKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5mbGlnaHRTdGFydFBvaW50IHx8ICF0aGlzLmZsaWdodFN0YXJ0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBiYWNrcGFjazogQmFja3BhY2tDb21wb25lbnQgfCBudWxsID0gdGhpcy5jdXJyZW50UGxheWVyLmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoIWJhY2twYWNrIHx8ICFiYWNrcGFjay5jb2xsZWN0aW9uUG9pbnQgfHwgIWJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnN0b3JlZE1vbmV5IDwgMSkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9C+0LvRg9GH0LDQtdC8INC70LXRgtCw0Y7RidC40Lkg0L7QsdGK0LXQutGCINC40Lcg0L/Rg9C70LAuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gT2JqZWN0UG9vbC5JbnN0YW5jZT8uRGVxdWV1ZSh0aGlzLmZseWluZ01vbmV5VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCh0YLQvtC40LzQvtGB0YLRjCDQvtC00L3QvtC5INC10LTQuNC90LjRhtGLINC60LDRgdGB0Ysg0LIg0LzQvtC90LXRgtCw0YUg0LjQs9GA0L7QutCwLlxyXG4gICAgICAgIGNvbnN0IHJld2FyZCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IodGhpcy5tb25leVBlclRyYW5zZmVyKSk7XHJcblxyXG4gICAgICAgIC8vINCh0L/QuNGB0YvQstCw0LXQvCDRgNC+0LLQvdC+INC+0LTQvdGDINC10LTQuNC90LjRhtGDINC40Lcg0LrQsNGB0YHRiy5cclxuICAgICAgICB0aGlzLnN0b3JlZE1vbmV5IC09IDE7XHJcblxyXG4gICAgICAgIC8vINCe0LHQvdC+0LLQu9GP0LXQvCDQstC40LfRg9Cw0Lsg0LrQsNGB0YHRiy5cclxuICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcblxyXG4gICAgICAgIC8vINCf0LXRgNC10LzQtdGJ0LDQtdC8INC+0LHRitC10LrRgiDQuNC3INC/0YPQu9CwINCyINGB0YbQtdC90YMuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nTm9kZSA9IGZseWluZ09iamVjdC5ub2RlO1xyXG4gICAgICAgIGNvbnN0IHNjZW5lID0gdGhpcy5ub2RlLnNjZW5lO1xyXG5cclxuICAgICAgICBpZiAoIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc3RvcmVkTW9uZXkgKz0gMTtcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVTdG9yYWdlVmlldygpO1xyXG5cclxuICAgICAgICAgICAgT2JqZWN0UG9vbC5JbnN0YW5jZT8uRW5xdWV1ZSh0aGlzLmZseWluZ01vbmV5VHlwZSwgZmx5aW5nT2JqZWN0KTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZseWluZ05vZGUuc2V0UGFyZW50KHNjZW5lKTtcclxuICAgICAgICBmbHlpbmdOb2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy5mbGlnaHRTdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgLy8g0JfQsNC/0YPRgdC60LDQtdC8INC/0L7Qu9GR0YIuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KHRoaXMuZmxpZ2h0U3RhcnRQb2ludCwgYmFja3BhY2suY29sbGVjdGlvblBvaW50LCAoKSA9PiB7XHJcbiAgICAgICAgICAgIC8vINCd0LDRh9C40YHQu9GP0LXQvCDQuNCz0YDQvtC60YMg0YHRgtC+0LjQvNC+0YHRgtGMINC+0LTQvdC+0Lkg0LXQtNC40L3QuNGG0Ysg0LrQsNGB0YHRiy5cclxuICAgICAgICAgICAgaWYgKGJhY2twYWNrLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIGJhY2twYWNrLmFkZE1vbmV5KHJld2FyZCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB1cGRhdGVTdG9yYWdlVmlldygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuc3RvcmFnZVZpZXcpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdG9yYWdlVmlldy5TZXRWYWx1ZSh0aGlzLnN0b3JlZE1vbmV5KTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIEJ1dHRvbiB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBQbGF5YWJsZUFuYWx5dGljcyB9IGZyb20gJy4uLy4uL0FuYWx5dGljcy9QbGF5YWJsZUFuYWx5dGljcyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0NoYXJhY3RlclN3YXBCdXR0b24nKVxyXG5leHBvcnQgY2xhc3MgQ2hhcmFjdGVyU3dhcEJ1dHRvbiBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllcixcclxuICAgICAgICB0b29sdGlwOiAn0JjQs9GA0L7Quiwg0LrQvtGC0L7RgNC+0LzRgyDQvdC10L7QsdGF0L7QtNC40LzQviDQv9C10YDQtdC60LvRjtGH0LjRgtGMINC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBidXR0b246IEJ1dHRvbiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5idXR0b24gPSB0aGlzLmdldENvbXBvbmVudChCdXR0b24pO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMuYnV0dG9uKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tDaGFyYWN0ZXJTd2FwQnV0dG9uXSBCdXR0b24gY29tcG9uZW50IG5vdCBmb3VuZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYXllcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbQ2hhcmFjdGVyU3dhcEJ1dHRvbl0gUGxheWVyIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5idXR0b24ubm9kZS5vbihCdXR0b24uRXZlbnRUeXBlLkNMSUNLLCB0aGlzLk9uQnV0dG9uQ2xpY2tlZCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmJ1dHRvbj8ubm9kZT8ub2ZmKEJ1dHRvbi5FdmVudFR5cGUuQ0xJQ0ssIHRoaXMuT25CdXR0b25DbGlja2VkLCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uQnV0dG9uQ2xpY2tlZCgpOiB2b2lkIHtcclxuICAgICAgICBQbGF5YWJsZUFuYWx5dGljcy5UcmFja0V2ZW50KCdjaGFyYWN0ZXIgc3dhcCBidXR0b24gY2xpY2tlZCcpO1xyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIgfHwgIXRoaXMucGxheWVyLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5wbGF5ZXIuU3dhcENoYXJhY3RlcigpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgRW51bSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uLy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZSB9IGZyb20gJy4uLy4uL1BsYXllci9QbGF5ZXJDaGFyYWN0ZXJTdGF0ZSc7XHJcbmltcG9ydCB7IElBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24gfSBmcm9tICcuL0lBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24nO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdDaGFyYWN0ZXJUeXBlQ29uZGl0aW9uJylcclxuZXhwb3J0IGNsYXNzIENoYXJhY3RlclR5cGVDb25kaXRpb24gZXh0ZW5kcyBDb21wb25lbnQgaW1wbGVtZW50cyBJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uIHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQbGF5ZXJDaGFyYWN0ZXJTdGF0ZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cd0LXQvtCx0YXQvtC00LjQvNGL0Lkg0YLQuNC/INC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJlcXVpcmVkQ2hhcmFjdGVyU3RhdGUgPSBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZS5DaGFyYWN0ZXIxO1xyXG5cclxuICAgIHByaXZhdGUgcGxheWVyOiBQbGF5ZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChwbGF5ZXI6IFBsYXllcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucGxheWVyID0gcGxheWVyO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBDaGVja0NvbmRpdGlvbigpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5wbGF5ZXI/LkNoYXJhY3RlclN0YXRlID09PSB0aGlzLnJlcXVpcmVkQ2hhcmFjdGVyU3RhdGU7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBFdmVudFRhcmdldCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0NvbGxlY3RvcicpXHJcbmV4cG9ydCBjbGFzcyBDb2xsZWN0b3IgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBOb2RlLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC+0YfQutCwINGB0LHQvtGA0LAg0YDQtdGB0YPRgNGB0L7QsicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNvbGxlY3Rpb25Qb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfQ09MTEVDVEVEID0gJ2NvbGxlY3RlZCc7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0dFVF9SRVFVRVNUID0gJ2dldC1yZXF1ZXN0JztcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0NBUEFDSVRZX1JFUVVFU1QgPSAnY2FwYWNpdHktcmVxdWVzdCc7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0NPTExFQ1RFRF9SRVNFUlZFRCA9ICdjb2xsZWN0ZWQtcmVzZXJ2ZWQnO1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9SRUxFQVNFX1JFU0VSVkVEID0gJ3JlbGVhc2UtcmVzZXJ2ZWQnO1xyXG5cclxuICAgIHB1YmxpYyByZWFkb25seSBldmVudHM6IEV2ZW50VGFyZ2V0ID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgcHVibGljIGFjY2VwdGVkUGxhbnRUeXBlOiBQbGFudFR5cGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGlzUHJvY2Vzc2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBwcm9jZXNzaW5nQ291bnQgPSAwO1xyXG5cclxuICAgIHB1YmxpYyBnZXQgSXNQcm9jZXNzaW5nKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmlzUHJvY2Vzc2luZztcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgU3RhcnRQcm9jZXNzaW5nKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJvY2Vzc2luZ0NvdW50Kys7XHJcbiAgICAgICAgdGhpcy5pc1Byb2Nlc3NpbmcgPSB0aGlzLnByb2Nlc3NpbmdDb3VudCA+IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEVuZFByb2Nlc3NpbmcoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5wcm9jZXNzaW5nQ291bnQgPSBNYXRoLm1heCgwLCB0aGlzLnByb2Nlc3NpbmdDb3VudCAtIDEpO1xyXG4gICAgICAgIHRoaXMuaXNQcm9jZXNzaW5nID0gdGhpcy5wcm9jZXNzaW5nQ291bnQgPiAwO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBDb2xsZWN0KHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9DT0xMRUNURUQsIHBsYW50VHlwZSwgYW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQv9GA0LDRiNC40LLQsNC10YIg0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90LjQtSDQvNC10YHRgiDQtNC70Y8g0L/QtdGA0LXQtNCw0YfQuCDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0LrQvtC70LjRh9C10YHRgtCy0L4g0YPRgdC/0LXRiNC90L4g0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90YvRhSDQvNC10YHRgi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIFRyeVJlc2VydmVDYXBhY2l0eShwbGFudFR5cGU6IFBsYW50VHlwZSwgYW1vdW50OiBudW1iZXIpOiBudW1iZXIge1xyXG4gICAgICAgIGlmICghdGhpcy5lbmFibGVkIHx8ICF0aGlzLm5vZGUuYWN0aXZlSW5IaWVyYXJjaHkgfHwgYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5hY2NlcHRlZFBsYW50VHlwZSAhPT0gbnVsbCAmJiB0aGlzLmFjY2VwdGVkUGxhbnRUeXBlICE9PSBwbGFudFR5cGUpIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBsZXQgcmVzZXJ2ZWRBbW91bnQgPSAwO1xyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9DQVBBQ0lUWV9SRVFVRVNULCBwbGFudFR5cGUsIGFtb3VudCwgKHJlc3VsdDogbnVtYmVyKSA9PiB7XHJcbiAgICAgICAgICAgIHJlc2VydmVkQW1vdW50ID0gcmVzdWx0O1xyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICByZXR1cm4gcmVzZXJ2ZWRBbW91bnQ7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C10YDQtdC00LDRkdGCINGA0LDRgdGC0LXQvdC40Y8sINC00LvRjyDQutC+0YLQvtGA0YvRhSDRgNCw0L3QtdC1INCx0YvQuyDQt9Cw0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC9INC+0LHRitGR0LwuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBDb2xsZWN0UmVzZXJ2ZWQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQ29sbGVjdG9yLkVWRU5UX0NPTExFQ1RFRF9SRVNFUlZFRCwgcGxhbnRUeXBlLCBhbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7RgdCy0L7QsdC+0LbQtNCw0LXRgiDRgNCw0L3QtdC1INC30LDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QvdGL0LUg0LzQtdGB0YLQsC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIFJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQ29sbGVjdG9yLkVWRU5UX1JFTEVBU0VfUkVTRVJWRUQsIGFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIFRyeUdldEZyb21Db2xsZWN0b3IoXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFR5cGUsXHJcbiAgICAgICAgYW1vdW50OiBudW1iZXIsXHJcbiAgICAgICAgb25Db21wbGV0ZTogKHN1Y2Nlc3M6IGJvb2xlYW4pID0+IHZvaWQsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZW5hYmxlZCB8fCAhdGhpcy5ub2RlLmFjdGl2ZUluSGllcmFyY2h5IHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmFjY2VwdGVkUGxhbnRUeXBlICE9PSBudWxsICYmIHRoaXMuYWNjZXB0ZWRQbGFudFR5cGUgIT09IHBsYW50VHlwZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9HRVRfUkVRVUVTVCwgcGxhbnRUeXBlLCBhbW91bnQsIG9uQ29tcGxldGUpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBDaGFuZ2VDb2xsZWN0UG9pbnQocG9pbnQ6IE5vZGUgfCBudWxsKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jb2xsZWN0aW9uUG9pbnQgPSBwb2ludDtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBJUGxheWFibGVBbmFseXRpY3MgfSBmcm9tICcuL0lQbGF5YWJsZUFuYWx5dGljcyc7XHJcblxyXG5leHBvcnQgY2xhc3MgRGVidWdBbmFseXRpY3MgaW1wbGVtZW50cyBJUGxheWFibGVBbmFseXRpY3Mge1xyXG4gICAgcHVibGljIFRyYWNrRXZlbnQoXHJcbiAgICAgICAgZXZlbnROYW1lOiBzdHJpbmcsXHJcbiAgICAgICAgcGFyYW1ldGVycz86IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bWJlciB8IGJvb2xlYW4+LFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgY29uc29sZS5sb2coYFtQbGF5YWJsZUFuYWx5dGljc10gRXZlbnQ6ICR7ZXZlbnROYW1lfWAsIHBhcmFtZXRlcnMgPz8ge30pO1xyXG4gICAgfVxyXG59XHJcbiIsIi8vIEFVVE8tR0VORVJBVEVEIGZyb20gcGFja2FnZXMvc2RrL3NyYy8g4oCUIGRvIG5vdCBlZGl0IGhlcmUuXG4vLyBTb3VyY2UgYW5kIHJhdGlvbmFsZTogcGFja2FnZXMvc2RrL3NjcmlwdHMvYnVpbGQtY29jb3MubWpzXG5pbXBvcnQgdHlwZSB7IEZpZWxkVHlwZSB9IGZyb20gJy4vc2NoZW1hJ1xuXG4vKipcbiAqIGBAcGFGaWVsZGAg4oCUIG1hcmsgYSBwcm9wZXJ0eSB0byBiZSBleHBvc2VkIG9uIHRoZSB3ZWIgZm9yIHR1bmluZy5cbiAqXG4gKiBUaGUgZGVjb3JhdG9yICoqb25seSByZWNvcmRzIG1ldGFkYXRhKiogaW4gYSBtb2R1bGUtbGV2ZWwgcmVnaXN0cnkuIEl0IGRvZXMgbm90XG4gKiBjaGFuZ2UgdmFsdWVzLCB3cmFwIGdldHRlcnMsIG9yIGFmZmVjdCBhbnl0aGluZyBhdCBydW50aW1lLiBSZW1vdmUgdGhlIHBsYXRmb3JtXG4gKiBhbmQgdGhlIGdhbWUgcnVucyBleGFjdGx5IHRoZSBzYW1lIOKAlCB0aGF0IGlzIGEgZGVzaWduIGNvbnN0cmFpbnQsIG5vdCBsdWNrLlxuICovXG5cbmV4cG9ydCBpbnRlcmZhY2UgUGFGaWVsZE9wdGlvbnMge1xuICAvKiogRmllbGQgZ3JvdXAgb24gdGhlIGZvcm0uIERlZmF1bHRzIHRvIGAnRGVmYXVsdCdgLiAqL1xuICBzZWN0aW9uPzogc3RyaW5nXG4gIC8qKiBMYWJlbCBzaG93biBvbiB0aGUgZm9ybS4gRGVmYXVsdHMgdG8gdGhlIHByb3BlcnR5IG5hbWUuICovXG4gIGxhYmVsPzogc3RyaW5nXG4gIG9yZGVyPzogbnVtYmVyXG4gIG1pbj86IG51bWJlclxuICBtYXg/OiBudW1iZXJcbiAgc3RlcD86IG51bWJlclxuICAvKiogUHJvdmlkaW5nIGBvcHRpb25zYCB0dXJucyB0aGUgZmllbGQgaW50byBhIHNlbGVjdC4gKi9cbiAgb3B0aW9ucz86IHN0cmluZ1tdXG4gIC8qKlxuICAgKiBOYW1lIG9mIHRoZSBDb2NvcyBlbnVtIHR5cGUgZm9yIHRoaXMgcHJvcGVydHkgKGUuZy4gYCdHYW1lU3RhdGUnYCkuIE9wdGlvbmFsOiB0aGVcbiAgICogZXh0cmFjdG9yIGFsc28gYXV0by1kZXRlY3RzIGl0IGZyb20gYEBwcm9wZXJ0eSh7IHR5cGU6IEVudW0oR2FtZVN0YXRlKSB9KWAsIHNvIHNldFxuICAgKiB0aGlzIG9ubHkgd2hlbiB0aGUgcHJvcGVydHkgaGFzIG5vIGBAcHJvcGVydHlgIGVudW0gZGVjbGFyYXRpb24gdG8gcmVhZC4gT25seVxuICAgKiBudW1lcmljIGVudW1zIGFyZSBzdXBwb3J0ZWQuXG4gICAqL1xuICBlbnVtPzogc3RyaW5nXG4gIC8qKiBTaXplIGNhcCBmb3IgaW1hZ2UvYXVkaW8gZmllbGRzLiAqL1xuICBtYXhCeXRlcz86IG51bWJlclxuICBoZWxwPzogc3RyaW5nXG4gIC8qKiBGb3JjZSB0aGUgdHlwZSB3aGVuIGluZmVyZW5jZSBnZXRzIGl0IHdyb25nIOKAlCByYXJlbHkgbmVlZGVkLiAqL1xuICB0eXBlPzogRmllbGRUeXBlXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVnaXN0ZXJlZEZpZWxkIGV4dGVuZHMgUGFGaWVsZE9wdGlvbnMge1xuICAvKipcbiAgICogKipUeXBlU2NyaXB0IGNsYXNzIG5hbWUqKiAoYGN0b3IubmFtZWApLCBub3QgdGhlIG5hbWUgaW4gYEBjY2NsYXNzKCfigKYnKWAuXG4gICAqXG4gICAqIGBAcGFGaWVsZGAgaXMgYSBwcm9wZXJ0eSBkZWNvcmF0b3IgYW5kIHJ1bnMgKipiZWZvcmUqKiB0aGUgYEBjY2NsYXNzYCBjbGFzc1xuICAgKiBkZWNvcmF0b3IsIHNvIHRoZSBjY2NsYXNzIG5hbWUgaXMgbm90IGtub3duIHlldC4gVGhpcyByZWdpc3RyeSB0aGVyZWZvcmUgb25seVxuICAgKiBleGlzdHMgZm9yIGRlY29yYXRvciB0ZXN0czsgcmVhbCBzY2hlbWEgZXh0cmFjdGlvbiAoYGV4dHJhY3RTY2hlbWFgKSByZWFkcyB0aGVcbiAgICogY2NjbGFzcyBuYW1lIGZyb20gdGhlIHNjZW5lIGZpbGUgdmlhIGBzY2FuLXNjcmlwdHMudHNgIOKAlCB0aGF0IGlzIHRoZSBzb3VyY2UgdGhlXG4gICAqIGV4dGVuc2lvbi9DTEkgdXNlcy5cbiAgICovXG4gIGNsYXNzTmFtZTogc3RyaW5nXG4gIHByb3BlcnR5OiBzdHJpbmdcbn1cblxuLyoqXG4gKiBNb2R1bGUtbGV2ZWwgcmVnaXN0cnksIHVzZWQgYnkgZGVjb3JhdG9yIHRlc3RzLiBJdCBpcyAqKm5vdCoqIHRoZSBzY2hlbWFcbiAqIGV4dHJhY3Rpb24gcGF0aCB1c2VkIGJ5IHRoZSBleHRlbnNpb24vQ0xJIOKAlCBzZWUgYGNsYXNzTmFtZWAgYWJvdmUuXG4gKi9cbmNvbnN0IHJlZ2lzdHJ5ID0gbmV3IE1hcDxzdHJpbmcsIFJlZ2lzdGVyZWRGaWVsZFtdPigpXG5cbi8qKiBUeXBlU2NyaXB0IGNsYXNzIG5hbWUuIE5vdCB0aGUgYEBjY2NsYXNzYCBuYW1lICh0aGF0IGRlY29yYXRvciBydW5zIGxhdGVyKS4gKi9cbmNvbnN0IHJlc29sdmVDbGFzc05hbWUgPSAodGFyZ2V0OiBvYmplY3QpOiBzdHJpbmcgPT4ge1xuICBjb25zdCBjdG9yID0gKHRhcmdldCBhcyB7IGNvbnN0cnVjdG9yPzogeyBuYW1lPzogc3RyaW5nIH0gfSkuY29uc3RydWN0b3JcbiAgcmV0dXJuIGN0b3I/Lm5hbWUgPz8gJ1Vua25vd24nXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwYUZpZWxkKG9wdGlvbnM6IFBhRmllbGRPcHRpb25zID0ge30pIHtcbiAgcmV0dXJuIGZ1bmN0aW9uICh0YXJnZXQ6IG9iamVjdCwgcHJvcGVydHlLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNsYXNzTmFtZSA9IHJlc29sdmVDbGFzc05hbWUodGFyZ2V0KVxuICAgIGNvbnN0IGxpc3QgPSByZWdpc3RyeS5nZXQoY2xhc3NOYW1lKSA/PyBbXVxuICAgIGxpc3QucHVzaCh7IC4uLm9wdGlvbnMsIGNsYXNzTmFtZSwgcHJvcGVydHk6IHByb3BlcnR5S2V5IH0pXG4gICAgcmVnaXN0cnkuc2V0KGNsYXNzTmFtZSwgbGlzdClcbiAgfVxufVxuXG4vKiogRXZlcnkgbWFya2VkIGZpZWxkLCBmbGF0dGVuZWQgYWNyb3NzIGFsbCBjbGFzc2VzLiBVc2VkIGJ5IHRoZSBleHRlbnNpb24gYW5kIENMSS4gKi9cbmV4cG9ydCBjb25zdCBnZXRSZWdpc3RlcmVkRmllbGRzID0gKCk6IFJlZ2lzdGVyZWRGaWVsZFtdID0+XG4gIEFycmF5LmZyb20ocmVnaXN0cnkudmFsdWVzKCkpLmZsYXQoKVxuXG5leHBvcnQgY29uc3QgZ2V0RmllbGRzT2ZDbGFzcyA9IChjbGFzc05hbWU6IHN0cmluZyk6IFJlZ2lzdGVyZWRGaWVsZFtdID0+XG4gIHJlZ2lzdHJ5LmdldChjbGFzc05hbWUpID8/IFtdXG5cbi8qKiBUZXN0LW9ubHkuIFRoZSByZWdpc3RyeSBpcyBtb2R1bGUtbGV2ZWwsIHNvIGl0IGRvZXMgbm90IHJlc2V0IGJldHdlZW4gdGVzdHMgYnkgaXRzZWxmLiAqL1xuZXhwb3J0IGNvbnN0IF9fcmVzZXRSZWdpc3RyeSA9ICgpOiB2b2lkID0+IHJlZ2lzdHJ5LmNsZWFyKClcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIFZlYzMgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdEZXN0aW5hdGlvblF1ZXN0JylcclxuZXhwb3J0IGNsYXNzIERlc3RpbmF0aW9uUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQlNC+0L/Rg9GB0YLQuNC80LDRjyDQtNC40YHRgtCw0L3RhtC40Y8g0LTQviDRhtC10LvQuCDQtNC70Y8g0LfQsNCy0LXRgNGI0LXQvdC40Y8g0LrQstC10YHRgtCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdGhyZXNob2xkOiBudW1iZXIgPSAyO1xyXG5cclxuICAgIHByaXZhdGUgaXNDaGVja2luZ0Rpc3RhbmNlOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIEluaXQocXVlc3RWaWV3OiBRdWVzdFZpZXcsIHBsYXllcjogUGxheWVyKTogdm9pZCB7XHJcbiAgICAgICAgc3VwZXIuSW5pdChxdWVzdFZpZXcsIHBsYXllcik7XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXROb2RlIHx8ICF0aGlzLnRhcmdldE5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbRGVzdGluYXRpb25RdWVzdF0gVGFyZ2V0IG5vZGUgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzQ2hlY2tpbmdEaXN0YW5jZSA9IHRydWU7XHJcblxyXG4gICAgICAgIC8vINCh0YDQsNC30YMg0L/RgNC+0LLQtdGA0Y/QtdC8INC00LjRgdGC0LDQvdGG0LjRjiwg0L3QtSDQvtC20LjQtNCw0Y8g0YHQu9C10LTRg9GO0YnQtdCz0L4g0LrQsNC00YDQsC5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LnF1ZXN0TGFiZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucXVlc3RMYWJlbC5zdHJpbmcgPSB0aGlzLnF1ZXN0VGV4dDtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5DaGVja0Rpc3RhbmNlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIHVwZGF0ZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuaXNDaGVja2luZ0Rpc3RhbmNlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuQ2hlY2tEaXN0YW5jZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQ2hlY2tEaXN0YW5jZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkIHx8ICF0aGlzLnRhcmdldE5vZGUgfHwgIXRoaXMudGFyZ2V0Tm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHBsYXllclBvc2l0aW9uID0gdGhpcy5wbGF5ZXIubm9kZS53b3JsZFBvc2l0aW9uO1xyXG4gICAgICAgIGNvbnN0IHRhcmdldFBvc2l0aW9uID0gdGhpcy50YXJnZXROb2RlLndvcmxkUG9zaXRpb247XHJcblxyXG4gICAgICAgIGNvbnN0IGRpc3RhbmNlID0gVmVjMy5kaXN0YW5jZShwbGF5ZXJQb3NpdGlvbiwgdGFyZ2V0UG9zaXRpb24pO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gdGhpcy50aHJlc2hvbGQpIHtcclxuICAgICAgICAgICAgdGhpcy5Db21wbGV0ZVF1ZXN0KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQ29tcGxldGVRdWVzdCgpOiB2b2lkIHtcclxuICAgICAgICAvLyDQntGB0YLQsNC90LDQstC70LjQstCw0LXQvCDQv9GA0L7QstC10YDQutGDINC00L4g0LfQsNCy0LXRgNGI0LXQvdC40Y8g0LrQstC10YHRgtCwLlxyXG4gICAgICAgIHRoaXMuaXNDaGVja2luZ0Rpc3RhbmNlID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuU2V0Q29tcGxldGUoKTtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tEZXN0aW5hdGlvblF1ZXN0XSBRdWVzdCBjb21wbGV0ZWQhJyk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBQcmVmYWIsIEV2ZW50VGFyZ2V0LCBFbnVtIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgR2FyZGVuQmVkIH0gZnJvbSAnLi9HYXJkZW5CZWQnO1xyXG5pbXBvcnQgeyBCdXlab25lIH0gZnJvbSAnLi4vQnV5Wm9uZSc7XHJcbmltcG9ydCB7IFBvb2xJdGVtVHlwZSB9IGZyb20gJy4uLy4uLy4uL09iamVjdFBvb2wvUG9vbEl0ZW1UeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnRmllbGQnKVxyXG5leHBvcnQgY2xhc3MgRmllbGQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9QUk9HUkVTU19DSEFOR0VEID0gJ3Byb2dyZXNzLWNoYW5nZWQnO1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9GSUVMRF9QUk9DRVNTRUQgPSAnZmllbGQtcHJvY2Vzc2VkJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzOiBFdmVudFRhcmdldCA9IG5ldyBFdmVudFRhcmdldCgpO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogW0dhcmRlbkJlZF0sXHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0YHQtSDQs9GA0Y/QtNC60Lgg0LjQs9GA0L7QstC+0LPQviDQv9C+0LvRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGdhcmRlbkJlZHM6IEdhcmRlbkJlZFtdID0gW107XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQcmVmYWIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cf0YDQtdGE0LDQsSDRgNCw0YHRgtC10L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRQcmVmYWI6IFByZWZhYiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQb29sSXRlbVR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0LvQtdGC0LDRjtGJ0LXQs9C+INC+0LHRitC10LrRgtCwINCyINC/0YPQu9C1JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZmx5aW5nUGxhbnRUeXBlOiBQb29sSXRlbVR5cGUgPSBQb29sSXRlbVR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQl9Cw0L/Rg9GB0LrQsNGC0Ywg0YDQvtGB0YIg0YDQsNGB0YLQtdC90LjQuSDQv9GA0Lgg0YHRgtCw0YDRgtC1JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZ3Jvd1BsYW50c09uU3RhcnQ6IGJvb2xlYW4gPSB0cnVlO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQnV5Wm9uZSxcclxuICAgICAgICB0b29sdGlwOiAn0JfQvtC90LAg0L/QvtC60YPQv9C60Lgg0L/QvtC70Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmaWVsZEJ1eVpvbmU6IEJ1eVpvbmUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHN1YnNjcmliZWRHYXJkZW5CZWRzOiBHYXJkZW5CZWRbXSA9IFtdO1xyXG5cclxuICAgIC8vINCj0LbQtSDRgNCw0YHRh9C40YnQtdC90L3Ri9C1INCz0YDRj9C00LrQuC5cclxuICAgIHByaXZhdGUgY2xlYXJlZEdhcmRlbkJlZHM6IFNldDxHYXJkZW5CZWQ+ID0gbmV3IFNldCgpO1xyXG5cclxuICAgIC8vINCe0LHRidC10LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0LPRgNGP0LTQvtC6LCDQutC+0YLQvtGA0YvQtSDQvdC10L7QsdGF0L7QtNC40LzQviDRgNCw0YHRh9C40YHRgtC40YLRjC5cclxuICAgIHByaXZhdGUgYnVzaGVzVG9DbGVhckNvdW50OiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgaXNQcm9jZXNzZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgZ2V0IElzUHJvY2Vzc2VkKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmlzUHJvY2Vzc2VkO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgVG90YWxCZWRzKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuYnVzaGVzVG9DbGVhckNvdW50O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgQ2xlYXJlZEJlZHMoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5jbGVhcmVkR2FyZGVuQmVkcy5zaXplO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxhbnRQcmVmYWIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignRmllbGQ6INC90LUg0L3QsNC30L3QsNGH0LXQvSDQv9GA0LXRhNCw0LEg0YDQsNGB0YLQtdC90LjRjycpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQmNC90LjRhtC40LDQu9C40LfQuNGA0YPQtdC8INCy0YHQtSDQs9GA0Y/QtNC60LguXHJcbiAgICAgICAgZm9yIChjb25zdCBiZWQgb2YgdGhpcy5nYXJkZW5CZWRzKSB7XHJcbiAgICAgICAgICAgIGlmICghYmVkIHx8ICFiZWQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGJlZC5TZXR1cCh0aGlzLnBsYW50UHJlZmFiLCB0aGlzLmZseWluZ1BsYW50VHlwZSk7XHJcblxyXG4gICAgICAgICAgICAvLyDQldGB0LvQuCDRgNC+0YHRgiDQstC60LvRjtGH0ZHQvSDQvdCwINGB0YLQsNGA0YLQtSwg0YHRgNCw0LfRgyDRgdC+0LfQtNCw0ZHQvCDQs9C+0YLQvtCy0YvQtSDRgNCw0YHRgtC10L3QuNGPLlxyXG4gICAgICAgICAgICBpZiAodGhpcy5ncm93UGxhbnRzT25TdGFydCkge1xyXG4gICAgICAgICAgICAgICAgYmVkLkdyb3dQbGFudCh0cnVlLCB0cnVlKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZ3Jvd1BsYW50c09uU3RhcnQpIHtcclxuICAgICAgICAgICAgdGhpcy5TZXRQcm9jZXNzZWQoKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCV0YHQu9C4INGA0L7RgdGCINC90LAg0YHRgtCw0YDRgtC1INCy0YvQutC70Y7Rh9C10L0sINC20LTRkdC8INC/0L7QutGD0L/QutC4INC/0L7Qu9GPLlxyXG4gICAgICAgIGlmICghdGhpcy5ncm93UGxhbnRzT25TdGFydCkge1xyXG4gICAgICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCdGaWVsZDog0LfQvtC90LAg0L/QvtC60YPQv9C60Lgg0L3QtSDQvdCw0LfQvdCw0YfQtdC90LAnKTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdGhpcy5maWVsZEJ1eVpvbmUuZXZlbnRzLm9uKFxyXG4gICAgICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VDb21wbGV0ZWQsXHJcbiAgICAgICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmZpZWxkQnV5Wm9uZT8uZXZlbnRzKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgICAgIHRoaXMuT25QdXJjaGFzZUNvbXBsZXRlZCxcclxuICAgICAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGNvbnN0IGJlZCBvZiB0aGlzLnN1YnNjcmliZWRHYXJkZW5CZWRzKSB7XHJcbiAgICAgICAgICAgIGlmIChiZWQ/LmV2ZW50cykge1xyXG4gICAgICAgICAgICAgICAgYmVkLmV2ZW50cy5vZmYoR2FyZGVuQmVkLkVWRU5UX0JVU0hfUkVNT1ZFRCwgdGhpcy5PbkJ1c2hSZW1vdmVkLCB0aGlzKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdWJzY3JpYmVkR2FyZGVuQmVkcyA9IFtdO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25QdXJjaGFzZUNvbXBsZXRlZCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5maWVsZEJ1eVpvbmUgJiYgdGhpcy5maWVsZEJ1eVpvbmUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jbGVhcmVkR2FyZGVuQmVkcy5jbGVhcigpO1xyXG4gICAgICAgIHRoaXMuc3Vic2NyaWJlZEdhcmRlbkJlZHMgPSBbXTtcclxuICAgICAgICB0aGlzLmJ1c2hlc1RvQ2xlYXJDb3VudCA9IDA7XHJcblxyXG4gICAgICAgIGZvciAoY29uc3QgYmVkIG9mIHRoaXMuZ2FyZGVuQmVkcykge1xyXG4gICAgICAgICAgICBpZiAoIWJlZCB8fCAhYmVkLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyDQn9C+0LTQv9C40YHRi9Cy0LDQtdC80YHRjyDQvdCwINGB0L7QsdGL0YLQuNC1INGD0LTQsNC70LXQvdC40Y8g0LfQsNGA0L7RgdC70LXQuS5cclxuICAgICAgICAgICAgYmVkLmV2ZW50cy5vbihHYXJkZW5CZWQuRVZFTlRfQlVTSF9SRU1PVkVELCB0aGlzLk9uQnVzaFJlbW92ZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICAgICAgLy8g0JLQutC70Y7Rh9Cw0LXQvCDQt9Cw0YDQvtGB0LvQuC5cclxuICAgICAgICAgICAgaWYgKGJlZC5FbmFibGVCdXNoTG9jaygpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnN1YnNjcmliZWRHYXJkZW5CZWRzLnB1c2goYmVkKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYnVzaGVzVG9DbGVhckNvdW50Kys7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAvLyDQldGB0LvQuCDQt9Cw0YDQvtGB0LvQuCDQvdC1INGD0LTQsNC70L7RgdGMINCy0LrQu9GO0YfQuNGC0YwsINGB0L3QuNC80LDQtdC8INC/0L7QtNC/0LjRgdC60YMuXHJcbiAgICAgICAgICAgICAgICBiZWQuZXZlbnRzLm9mZihHYXJkZW5CZWQuRVZFTlRfQlVTSF9SRU1PVkVELCB0aGlzLk9uQnVzaFJlbW92ZWQsIHRoaXMpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KEZpZWxkLkVWRU5UX1BST0dSRVNTX0NIQU5HRUQpO1xyXG5cclxuICAgICAgICAvLyDQldGB0LvQuCDRgNCw0YHRh9C40YnQsNGC0Ywg0L3QtdGH0LXQs9C+LCDRgdGA0LDQt9GDINC30LDQv9GD0YHQutCw0LXQvCDRgNC+0YHRgi5cclxuICAgICAgICBpZiAodGhpcy5idXNoZXNUb0NsZWFyQ291bnQgPT09IDApIHtcclxuICAgICAgICAgICAgdGhpcy5TdGFydEZpZWxkR3Jvd3RoKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25CdXNoUmVtb3ZlZChiZWQ6IEdhcmRlbkJlZCk6IHZvaWQge1xyXG4gICAgICAgIC8vINCX0LDRidC40YLQsCDQvtGCINC/0L7QstGC0L7RgNC90L7Qs9C+INGD0YfRkdGC0LAg0L7QtNC90L7QuSDQs9GA0Y/QtNC60LguXHJcbiAgICAgICAgaWYgKHRoaXMuY2xlYXJlZEdhcmRlbkJlZHMuaGFzKGJlZCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jbGVhcmVkR2FyZGVuQmVkcy5hZGQoYmVkKTtcclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KEZpZWxkLkVWRU5UX1BST0dSRVNTX0NIQU5HRUQpO1xyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10LwsINCy0YHQtSDQu9C4INCz0YDRj9C00LrQuCDRgNCw0YHRh9C40YnQtdC90YsuXHJcbiAgICAgICAgaWYgKHRoaXMuY2xlYXJlZEdhcmRlbkJlZHMuc2l6ZSA+PSB0aGlzLmJ1c2hlc1RvQ2xlYXJDb3VudCkge1xyXG4gICAgICAgICAgICB0aGlzLlN0YXJ0RmllbGRHcm93dGgoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdGFydEZpZWxkR3Jvd3RoKCk6IHZvaWQge1xyXG4gICAgICAgIC8vINCe0YLQv9C40YHRi9Cy0LDQtdC80YHRjyDQvtGCINCy0YHQtdGFINGB0L7QsdGL0YLQuNC5INGA0LDRgdGH0LjRgdGC0LrQuC5cclxuICAgICAgICBmb3IgKGNvbnN0IGJlZCBvZiB0aGlzLnN1YnNjcmliZWRHYXJkZW5CZWRzKSB7XHJcbiAgICAgICAgICAgIGJlZC5ldmVudHMub2ZmKEdhcmRlbkJlZC5FVkVOVF9CVVNIX1JFTU9WRUQsIHRoaXMuT25CdXNoUmVtb3ZlZCwgdGhpcyk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnN1YnNjcmliZWRHYXJkZW5CZWRzID0gW107XHJcblxyXG4gICAgICAgIC8vINCX0LDQv9GD0YHQutCw0LXQvCDRgNC+0YHRgiDQstGB0LXRhSDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICAgIGZvciAoY29uc3QgYmVkIG9mIHRoaXMuZ2FyZGVuQmVkcykge1xyXG4gICAgICAgICAgICBpZiAoIWJlZCB8fCAhYmVkLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBiZWQuR3Jvd1BsYW50KGZhbHNlLCB0cnVlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuU2V0UHJvY2Vzc2VkKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTZXRQcm9jZXNzZWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNQcm9jZXNzZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc1Byb2Nlc3NlZCA9IHRydWU7XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoRmllbGQuRVZFTlRfRklFTERfUFJPQ0VTU0VEKTtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tGaWVsZF0gRmllbGQgcHJvY2Vzc2luZyBjb21wbGV0ZWQhJyk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEZpZWxkIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL0ZpZWxkJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnRmllbGRQcm9jZXNzaW5nUXVlc3QnKVxyXG5leHBvcnQgY2xhc3MgRmllbGRQcm9jZXNzaW5nUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEZpZWxkLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQn9C+0LvQtSwg0LrQvtGC0L7RgNC+0LUg0L3QtdC+0LHRhdC+0LTQuNC80L4g0L7QsdGA0LDQsdC+0YLQsNGC0YwnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB0YXJnZXRGaWVsZDogRmllbGQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBpc0luaXRpYWxpemVkID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIEluaXQocXVlc3RWaWV3OiBRdWVzdFZpZXcsIHBsYXllcjogUGxheWVyKTogdm9pZCB7XHJcbiAgICAgICAgc3VwZXIuSW5pdChxdWVzdFZpZXcsIHBsYXllcik7XHJcblxyXG4gICAgICAgIHRoaXMuaXNJbml0aWFsaXplZCA9IHRydWU7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8ucXVlc3RMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5xdWVzdExhYmVsLnN0cmluZyA9IHRoaXMucXVlc3RUZXh0O1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldEZpZWxkKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tGaWVsZFByb2Nlc3NpbmdRdWVzdF0gRmllbGQgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLkNoZWNrUHJvY2Vzc2luZygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/RgNC+0LLQtdGA0Y/QtdGCINGB0L7RgdGC0L7Rj9C90LjQtSDQvtCx0YDQsNCx0L7RgtC60Lgg0L/QvtC70Y8uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgQ2hlY2tQcm9jZXNzaW5nKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRGaWVsZCB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnRhcmdldEZpZWxkLklzUHJvY2Vzc2VkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ29tcGxldGVRdWVzdCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlN1YnNjcmliZVRvRmllbGQoKTtcclxuICAgICAgICB0aGlzLlVwZGF0ZVByb2dyZXNzKCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C+0LTQv9C40YHRi9Cy0LDQtdGC0YHRjyDQvdCwINGB0L7QsdGL0YLQuNGPINC/0L7Qu9GPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFN1YnNjcmliZVRvRmllbGQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldEZpZWxkIHx8IHRoaXMuaXNTdWJzY3JpYmVkIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRGaWVsZC5ldmVudHMub24oRmllbGQuRVZFTlRfUFJPR1JFU1NfQ0hBTkdFRCwgdGhpcy5PblByb2dyZXNzQ2hhbmdlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0RmllbGQuZXZlbnRzLm9uKEZpZWxkLkVWRU5UX0ZJRUxEX1BST0NFU1NFRCwgdGhpcy5PbkZpZWxkUHJvY2Vzc2VkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7RgtC/0LjRgdGL0LLQsNC10YLRgdGPINC+0YIg0YHQvtCx0YvRgtC40Lkg0L/QvtC70Y8uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tRmllbGQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldEZpZWxkIHx8ICF0aGlzLmlzU3Vic2NyaWJlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnRhcmdldEZpZWxkLmV2ZW50cy5vZmYoRmllbGQuRVZFTlRfUFJPR1JFU1NfQ0hBTkdFRCwgdGhpcy5PblByb2dyZXNzQ2hhbmdlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0RmllbGQuZXZlbnRzLm9mZihGaWVsZC5FVkVOVF9GSUVMRF9QUk9DRVNTRUQsIHRoaXMuT25GaWVsZFByb2Nlc3NlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0L3QvtCy0LvRj9C10YIg0L/RgNC+0LPRgNC10YHRgSDQvtCx0YDQsNCx0L7RgtC60Lgg0L/QvtC70Y8uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgVXBkYXRlUHJvZ3Jlc3MoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldEZpZWxkIHx8ICF0aGlzLnF1ZXN0Vmlldykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB0b3RhbCA9IHRoaXMudGFyZ2V0RmllbGQuVG90YWxCZWRzO1xyXG4gICAgICAgIGNvbnN0IGNsZWFyZWQgPSB0aGlzLnRhcmdldEZpZWxkLkNsZWFyZWRCZWRzO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIucHJvZ3Jlc3MgPSB0b3RhbCA+IDAgPyBjbGVhcmVkIC8gdG90YWwgOiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3LmNvdW50ZXJMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwuc3RyaW5nID0gYCR7Y2xlYXJlZH0vJHt0b3RhbH1gO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uUHJvZ3Jlc3NDaGFuZ2VkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3MoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uRmllbGRQcm9jZXNzZWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVQcm9ncmVzcygpO1xyXG4gICAgICAgIHRoaXMuQ29tcGxldGVRdWVzdCgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINC30LDQtNCw0L3QuNC1LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENvbXBsZXRlUXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21GaWVsZCgpO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbRmllbGRQcm9jZXNzaW5nUXVlc3RdIFF1ZXN0IGNvbXBsZXRlZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNJbml0aWFsaXplZCkge1xyXG4gICAgICAgICAgICB0aGlzLkNoZWNrUHJvY2Vzc2luZygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tRmllbGQoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tRmllbGQoKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIEJveENvbGxpZGVyLCBMYWJlbCwgSVRyaWdnZXJFdmVudCwgRW51bSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IENvbGxlY3RvciB9IGZyb20gJy4uLy4uL0NvbGxlY3Rvcic7XHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4vUGxhbnRUeXBlJztcclxuaW1wb3J0IHsgV29ybGRTdG9yYWdlVmlldyB9IGZyb20gJy4uL1dvcmxkU3RvcmFnZVZpZXcnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdGaWVsZFN0b3JhZ2UnKVxyXG5leHBvcnQgY2xhc3MgRmllbGRTdG9yYWdlIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IEJveENvbGxpZGVyLCB0b29sdGlwOiAn0KLRgNC40LPQs9C10YAg0L/QtdGA0LXQtNCw0YfQuCDRgNCw0YHRgtC10L3QuNC5INC40LPRgNC+0LrRgycgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogV29ybGRTdG9yYWdlVmlldywgdG9vbHRpcDogJ9CS0LjQt9GD0LDQu9GM0L3QvtC1INC+0YLQvtCx0YDQsNC20LXQvdC40LUg0LfQsNC/0LDRgdCwINGA0LDRgdGC0LXQvdC40LknIH0pXHJcbiAgICBwdWJsaWMgc3RvcmFnZVZpZXc6IFdvcmxkU3RvcmFnZVZpZXcgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBMYWJlbCwgdG9vbHRpcDogJ9Ci0LXQutGB0YIg0YEg0LrQvtC70LjRh9C10YHRgtCy0L7QvCDRgNCw0YHRgtC10L3QuNC5JyB9KVxyXG4gICAgcHVibGljIHN0b3JhZ2VMYWJlbDogTGFiZWwgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBOb2RlLCB0b29sdGlwOiAn0KLQvtGH0LrQsCDQvtGC0L/RgNCw0LLQu9C10L3QuNGPINC70LXRgtCw0Y7RidC40YUg0YDQsNGB0YLQtdC90LjQuScgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0aW9uUG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUG9vbEl0ZW1UeXBlKSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQuNC/INC70LXRgtCw0Y7RidC10LPQviDQvtCx0YrQtdC60YLQsCDQsiDQv9GD0LvQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ1BsYW50VHlwZTogUG9vbEl0ZW1UeXBlID0gUG9vbEl0ZW1UeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogRW51bShQbGFudFR5cGUpLCB0b29sdGlwOiAn0KLQuNC/INGA0LDRgdGC0LXQvdC40Y8sINC60L7RgtC+0YDQvtC1INGF0YDQsNC90LjRgtGB0Y8g0L3QsCDRgdC60LvQsNC00LUnIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRUeXBlOiBQbGFudFR5cGUgPSBQbGFudFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0JrQvtC70LjRh9C10YHRgtCy0L4g0L/QtdGA0LXQtNCw0Ycg0LIg0YHQtdC60YPQvdC00YMnIH0pXHJcbiAgICBwdWJsaWMgdHJhbnNmZXJzUGVyU2Vjb25kID0gMjtcclxuXHJcbiAgICBwcml2YXRlIHN0b3JlZFBsYW50cyA9IDA7XHJcbiAgICBwcml2YXRlIGN1cnJlbnRDb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSB0cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vbignb25UcmlnZ2VyRW50ZXInLCB0aGlzLk9uVHJpZ2dlckVudGVyLCB0aGlzKTtcclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vbignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlclN0YXknLCB0aGlzLk9uVHJpZ2dlclN0YXksIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vZmYoJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFeGl0JywgdGhpcy5PblRyaWdnZXJFeGl0LCB0aGlzKTtcclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vZmYoJ29uVHJpZ2dlclN0YXknLCB0aGlzLk9uVHJpZ2dlclN0YXksIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPSBudWxsO1xyXG4gICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJTdGF5KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChDb2xsZWN0b3IpO1xyXG5cclxuICAgICAgICBpZiAoIWNvbGxlY3RvciB8fCAhY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudENvbGxlY3RvciA9PT0gY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudENvbGxlY3RvciA9IGNvbGxlY3RvcjtcclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG5cclxuICAgICAgICBjb25zb2xlLmxvZygnW0ZpZWxkU3RvcmFnZV0gQ29sbGVjdG9yIGRldGVjdGVkIScpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoZGVsdGFUaW1lOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudENvbGxlY3RvciB8fCB0aGlzLnN0b3JlZFBsYW50cyA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5jdXJyZW50Q29sbGVjdG9yLmVuYWJsZWQgfHwgIXRoaXMuY3VycmVudENvbGxlY3Rvci5ub2RlLmFjdGl2ZUluSGllcmFyY2h5KSB7XHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudENvbGxlY3RvciA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnRyYW5zZmVyc1BlclNlY29uZCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGludGVydmFsID0gMSAvIHRoaXMudHJhbnNmZXJzUGVyU2Vjb25kO1xyXG5cclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgKz0gZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICB3aGlsZSAodGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID49IGludGVydmFsKSB7XHJcbiAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciAtPSBpbnRlcnZhbDtcclxuXHJcbiAgICAgICAgICAgIGlmICghdGhpcy5UcmFuc2ZlclBsYW50VG9Db2xsZWN0b3IoKSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JTQvtCx0LDQstC70Y/QtdGCINGA0LDRgdGC0LXQvdC40Y8g0L3QsCDRgdC60LvQsNC0LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU3Rhc2goYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBwbGFudHNUb0FkZCA9IE1hdGguZmxvb3IoYW1vdW50KTtcclxuXHJcbiAgICAgICAgaWYgKHBsYW50c1RvQWRkIDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgKz0gcGxhbnRzVG9BZGQ7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVTdG9yYWdlVmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25UcmlnZ2VyRW50ZXIoZXZlbnQ6IElUcmlnZ2VyRXZlbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjb2xsZWN0b3IgPSBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUuZ2V0Q29tcG9uZW50KENvbGxlY3Rvcik7XHJcblxyXG4gICAgICAgIGlmICghY29sbGVjdG9yIHx8ICFjb2xsZWN0b3IuZW5hYmxlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPSBjb2xsZWN0b3I7XHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uVHJpZ2dlckV4aXQoZXZlbnQ6IElUcmlnZ2VyRXZlbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjb2xsZWN0b3IgPSBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUuZ2V0Q29tcG9uZW50KENvbGxlY3Rvcik7XHJcblxyXG4gICAgICAgIGlmICghY29sbGVjdG9yIHx8IGNvbGxlY3RvciAhPT0gdGhpcy5jdXJyZW50Q29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudENvbGxlY3RvciA9IG51bGw7XHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0LXRgNC10LTQsNGR0YIg0L7QtNC90L4g0YDQsNGB0YLQtdC90LjQtSDQutC+0LvQu9C10LrRgtC+0YDRgy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBUcmFuc2ZlclBsYW50VG9Db2xsZWN0b3IoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gdGhpcy5jdXJyZW50Q29sbGVjdG9yO1xyXG5cclxuICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICFjb2xsZWN0b3IgfHxcclxuICAgICAgICAgICAgIWNvbGxlY3Rvci5lbmFibGVkIHx8XHJcbiAgICAgICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzIDw9IDAgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdGlvblBvaW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rpb25Qb2ludC5pc1ZhbGlkIHx8XHJcbiAgICAgICAgICAgICFjb2xsZWN0b3IuY29sbGVjdGlvblBvaW50IHx8XHJcbiAgICAgICAgICAgICFjb2xsZWN0b3IuY29sbGVjdGlvblBvaW50LmlzVmFsaWRcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3Qgc2NlbmUgPSB0aGlzLm5vZGUuc2NlbmU7XHJcblxyXG4gICAgICAgIGlmICghc2NlbmUpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0KDQtdC30LXRgNCy0LjRgNGD0LXQvCDQvNC10YHRgtC+INCyINGA0Y7QutC30LDQutC1INC/0LXRgNC10LQg0L7RgtC/0YDQsNCy0LrQvtC5INGA0LDRgdGC0LXQvdC40Y8uXHJcbiAgICAgICAgY29uc3QgcmVzZXJ2ZWRBbW91bnQgPSBjb2xsZWN0b3IuVHJ5UmVzZXJ2ZUNhcGFjaXR5KHRoaXMucGxhbnRUeXBlLCAxKTtcclxuXHJcbiAgICAgICAgaWYgKHJlc2VydmVkQW1vdW50IDwgMSkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBmbHlpbmdPYmplY3QgPSBPYmplY3RQb29sLkluc3RhbmNlPy5EZXF1ZXVlKHRoaXMuZmx5aW5nUGxhbnRUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFmbHlpbmdPYmplY3QpIHtcclxuICAgICAgICAgICAgY29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHJlc2VydmVkQW1vdW50KTtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nTm9kZSA9IGZseWluZ09iamVjdC5ub2RlO1xyXG5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuY29sbGVjdGlvblBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgLy8g0KHQv9C40YHRi9Cy0LDQtdC8INGA0LDRgdGC0LXQvdC40LUg0L/QvtGB0LvQtSDRg9GB0L/QtdGI0L3QvtCz0L4g0L/QvtC70YPRh9C10L3QuNGPINC+0LHRitC10LrRgtCwINC40Lcg0L/Rg9C70LAuXHJcbiAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMtLTtcclxuICAgICAgICB0aGlzLlVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodCh0aGlzLmNvbGxlY3Rpb25Qb2ludCwgY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoIWNvbGxlY3Rvci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmIChjb2xsZWN0b3IuZW5hYmxlZCkge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLkNvbGxlY3RSZXNlcnZlZCh0aGlzLnBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHJlc2VydmVkQW1vdW50KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVN0b3JhZ2VWaWV3KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuc3RvcmFnZVZpZXc/LlNldFZhbHVlKHRoaXMuc3RvcmVkUGxhbnRzKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmFnZUxhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc3RvcmFnZUxhYmVsLnN0cmluZyA9IHRoaXMuc3RvcmVkUGxhbnRzLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSB9IGZyb20gJ2NjJztcclxuaW1wb3J0IHsgQnV5Wm9uZSB9IGZyb20gJy4uL0J1eVpvbmUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdGaWVsZFVwZ3JhZGUnKVxyXG5leHBvcnQgY2xhc3MgRmllbGRVcGdyYWRlIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eShCdXlab25lKVxyXG4gICAgZmllbGRCdXlab25lOiBCdXlab25lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KE5vZGUpXHJcbiAgICB1cGdyYWRlOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgb25Mb2FkKCkge1xyXG4gICAgICAgIC8vINCf0L4g0YPQvNC+0LvRh9Cw0L3QuNGOINGD0LvRg9GH0YjQtdC90LjQtSDQstGL0LrQu9GO0YfQtdC90L4uXHJcbiAgICAgICAgaWYgKHRoaXMudXBncmFkZSkge1xyXG4gICAgICAgICAgICB0aGlzLnVwZ3JhZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIG9uRW5hYmxlKCkge1xyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lPy5ldmVudHMub24oXHJcbiAgICAgICAgICAgIEJ1eVpvbmUuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VDb21wbGV0ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBvbkRpc2FibGUoKSB7XHJcbiAgICAgICAgdGhpcy5maWVsZEJ1eVpvbmU/LmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgIEJ1eVpvbmUuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VDb21wbGV0ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uUHVyY2hhc2VDb21wbGV0ZWQoKSB7XHJcbiAgICAgICAgaWYgKHRoaXMudXBncmFkZSkge1xyXG4gICAgICAgICAgICB0aGlzLnVwZ3JhZGUuYWN0aXZlID0gdHJ1ZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5maWVsZEJ1eVpvbmUubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIFZlYzMgfSBmcm9tICdjYyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0ZseWluZ09iamVjdCcpXHJcbmV4cG9ydCBjbGFzcyBGbHlpbmdPYmplY3QgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINC/0L7Qu9GR0YLQsCDQsiDRgdC10LrRg9C90LTQsNGFJyxcclxuICAgICAgICBtaW46IDAuMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZsaWdodER1cmF0aW9uOiBudW1iZXIgPSAwLjQ1O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0YvRgdC+0YLQsCDQtNGD0LPQuCDQv9C+0LvRkdGC0LAg0LIg0LzQuNGA0L7QstGL0YUg0LXQtNC40L3QuNGG0LDRhScsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBhcmNIZWlnaHQ6IG51bWJlciA9IDEuNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQnNC40L3QuNC80LDQu9GM0L3QvtC1INGA0LDRgdGB0YLQvtGP0L3QuNC1INC00L4g0YbQtdC70Lgg0LTQu9GPINC00L7RgdGA0L7Rh9C90L7Qs9C+INC30LDQstC10YDRiNC10L3QuNGPINC/0L7Qu9GR0YLQsCcsXHJcbiAgICAgICAgbWluOiAwLjAwMSxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgYXJyaXZhbERpc3RhbmNlOiBudW1iZXIgPSAwLjE7XHJcblxyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgc3RhcnRQb3NpdGlvbjogVmVjMyA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIGN1cnJlbnRQb3NpdGlvbjogVmVjMyA9IG5ldyBWZWMzKCk7XHJcblxyXG4gICAgcHJpdmF0ZSBlbGFwc2VkVGltZTogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIG9uRmxpZ2h0Q29tcGxldGU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBpc0ZseWluZzogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgcG9vbFJldHVybkNhbGxiYWNrOiAoKG9iamVjdDogRmx5aW5nT2JqZWN0KSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBpc1JlbGVhc2VkID0gZmFsc2U7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQndCw0LfQvdCw0YfQsNC10YIgY2FsbGJhY2sg0LLQvtC30LLRgNCw0YLQsCDQvtCx0YrQtdC60YLQsCDQsiDQv9GD0LsuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBTZXRQb29sUmV0dXJuQ2FsbGJhY2soY2FsbGJhY2s6IChvYmplY3Q6IEZseWluZ09iamVjdCkgPT4gdm9pZCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucG9vbFJldHVybkNhbGxiYWNrID0gY2FsbGJhY2s7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIHN0YXJ0RmxpZ2h0KFxyXG4gICAgICAgIHN0YXJ0UG9pbnQ6IE5vZGUsXHJcbiAgICAgICAgdGFyZ2V0UG9pbnQ6IE5vZGUsXHJcbiAgICAgICAgb25Db21wbGV0ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGwsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmlzUmVsZWFzZWQgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgaWYgKCFzdGFydFBvaW50LmlzVmFsaWQgfHwgIXRhcmdldFBvaW50LmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgdGhpcy5maW5pc2hGbGlnaHQoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdGFydFBvc2l0aW9uLnNldChzdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIHRoaXMuY3VycmVudFBvc2l0aW9uLnNldCh0aGlzLnN0YXJ0UG9zaXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldFBvaW50ID0gdGFyZ2V0UG9pbnQ7XHJcbiAgICAgICAgdGhpcy5vbkZsaWdodENvbXBsZXRlID0gb25Db21wbGV0ZTtcclxuXHJcbiAgICAgICAgdGhpcy5lbGFwc2VkVGltZSA9IDA7XHJcbiAgICAgICAgdGhpcy5pc0ZseWluZyA9IHRydWU7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuc3RhcnRQb3NpdGlvbik7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc0ZseWluZykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0UG9pbnQgfHwgIXRoaXMudGFyZ2V0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLmZpbmlzaEZsaWdodCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmVsYXBzZWRUaW1lICs9IGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBNYXRoLm1pbih0aGlzLmVsYXBzZWRUaW1lIC8gTWF0aC5tYXgodGhpcy5mbGlnaHREdXJhdGlvbiwgMC4wMSksIDEpO1xyXG5cclxuICAgICAgICBjb25zdCB0YXJnZXRQb3NpdGlvbiA9IHRoaXMudGFyZ2V0UG9pbnQud29ybGRQb3NpdGlvbjtcclxuXHJcbiAgICAgICAgVmVjMy5sZXJwKHRoaXMuY3VycmVudFBvc2l0aW9uLCB0aGlzLnN0YXJ0UG9zaXRpb24sIHRhcmdldFBvc2l0aW9uLCBwcm9ncmVzcyk7XHJcblxyXG4gICAgICAgIGNvbnN0IHZlcnRpY2FsT2Zmc2V0ID0gNCAqIHRoaXMuYXJjSGVpZ2h0ICogcHJvZ3Jlc3MgKiAoMSAtIHByb2dyZXNzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UG9zaXRpb24ueSArPSB2ZXJ0aWNhbE9mZnNldDtcclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy5jdXJyZW50UG9zaXRpb24pO1xyXG5cclxuICAgICAgICBjb25zdCBkaXN0YW5jZSA9IFZlYzMuZGlzdGFuY2UodGhpcy5jdXJyZW50UG9zaXRpb24sIHRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgaWYgKChwcm9ncmVzcyA+PSAwLjkgJiYgZGlzdGFuY2UgPD0gdGhpcy5hcnJpdmFsRGlzdGFuY2UpIHx8IHByb2dyZXNzID49IDEpIHtcclxuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFdvcmxkUG9zaXRpb24odGFyZ2V0UG9zaXRpb24pO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5maW5pc2hGbGlnaHQoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBmaW5pc2hGbGlnaHQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNSZWxlYXNlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzUmVsZWFzZWQgPSB0cnVlO1xyXG4gICAgICAgIHRoaXMuaXNGbHlpbmcgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB0aGlzLm9uRmxpZ2h0Q29tcGxldGU7XHJcblxyXG4gICAgICAgIHRoaXMub25GbGlnaHRDb21wbGV0ZSA9IG51bGw7XHJcbiAgICAgICAgdGhpcy50YXJnZXRQb2ludCA9IG51bGw7XHJcblxyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIGNhbGxiYWNrPy4oKTtcclxuICAgICAgICB9IGZpbmFsbHkge1xyXG4gICAgICAgICAgICBpZiAodGhpcy5wb29sUmV0dXJuQ2FsbGJhY2spIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucG9vbFJldHVybkNhbGxiYWNrKHRoaXMpO1xyXG4gICAgICAgICAgICB9IGVsc2UgaWYgKHRoaXMubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXlhYmxlQW5hbHl0aWNzIH0gZnJvbSAnLi9BbmFseXRpY3MvUGxheWFibGVBbmFseXRpY3MnO1xyXG5pbXBvcnQgeyBEZWJ1Z0FuYWx5dGljcyB9IGZyb20gJy4vQW5hbHl0aWNzL0RlYnVnQW5hbHl0aWNzJztcclxuaW1wb3J0IHsgT2JqZWN0UG9vbCB9IGZyb20gJy4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnR2FtZUJvb3RzdHJhcHBlcicpXHJcbmV4cG9ydCBjbGFzcyBHYW1lQm9vdHN0cmFwcGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogT2JqZWN0UG9vbCxcclxuICAgICAgICB0b29sdGlwOiAn0J/Rg9C7INC40LPRgNC+0LLRi9GFINC+0LHRitC10LrRgtC+0LInLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBvYmplY3RQb29sOiBPYmplY3RQb29sIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuSW5pdGlhbGl6ZUdhbWUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEluaXRpYWxpemVHYW1lKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuSW5pdGlhbGl6ZUFuYWx5dGljcygpO1xyXG4gICAgICAgIHRoaXMuSW5pdGlhbGl6ZU9iamVjdFBvb2woKTtcclxuXHJcbiAgICAgICAgUGxheWFibGVBbmFseXRpY3MuU3RhcnRTZXNzaW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBJbml0aWFsaXplQW5hbHl0aWNzKCk6IHZvaWQge1xyXG4gICAgICAgIFBsYXlhYmxlQW5hbHl0aWNzLkluaXRpYWxpemUobmV3IERlYnVnQW5hbHl0aWNzKCkpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgSW5pdGlhbGl6ZU9iamVjdFBvb2woKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLm9iamVjdFBvb2wpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0dhbWVCb290c3RyYXBwZXJdIE9iamVjdFBvb2wgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm9iamVjdFBvb2wuSW5pdCgpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7XHJcbiAgICBfZGVjb3JhdG9yLFxyXG4gICAgQ29tcG9uZW50LFxyXG4gICAgSVRyaWdnZXJFdmVudCxcclxuICAgIFZlYzMsXHJcbiAgICBCb3hDb2xsaWRlcixcclxuICAgIFByZWZhYixcclxuICAgIE5vZGUsXHJcbiAgICB0d2VlbixcclxuICAgIFR3ZWVuLFxyXG4gICAgRXZlbnRUYXJnZXQsXHJcbiAgICBpbnN0YW50aWF0ZSxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudCB9IGZyb20gJy4vUGxhbnQnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi8uLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi8uLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgUGxheWVyQ2hhcmFjdGVyU3RhdGUgfSBmcm9tICcuLi8uLi9QbGF5ZXIvUGxheWVyQ2hhcmFjdGVyU3RhdGUnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdHYXJkZW5CZWQnKVxyXG5leHBvcnQgY2xhc3MgR2FyZGVuQmVkIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTm9kZSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQvtGH0LrQsCwg0LIg0LrQvtGC0L7RgNC+0Lkg0YHQvtC30LTQsNGR0YLRgdGPINGA0LDRgdGC0LXQvdC40LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudFNwYXduUG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAsINC40Lcg0LrQvtGC0L7RgNC+0Lkg0LLRi9C70LXRgtCw0LXRgiDQvNC+0LTQtdC70Ywg0YDQsNGB0YLQtdC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZsaWdodFN0YXJ0UG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cc0L7QtNC10LvRjCDQt9Cw0YDQvtGB0LvQtdC5INC90LAg0LPRgNGP0LTQutC1JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgYnVzaE1vZGVsOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBoYXNCdXNoZXM6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgICBwcml2YXRlIHBsYW50OiBQbGFudCB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBmbHlpbmdQbGFudFR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIHB1YmxpYyBoYXNQbGFudDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgaXNGdWxseUdyb3duOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSBpbml0aWFsUGxhbnRTY2FsZTogVmVjMyA9IG5ldyBWZWMzKDEsIDEsIDEpO1xyXG4gICAgcHJpdmF0ZSB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBncm93dGhUd2VlbjogVHdlZW48Tm9kZT4gfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgaGFydmVzdFR3ZWVuOiBUd2VlbjxOb2RlPiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNIYXJ2ZXN0aW5nOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSByZXNlcnZlZENvbGxlY3RvcjogQ29sbGVjdG9yIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIHJlc2VydmVkQW1vdW50OiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfQlVTSF9SRU1PVkVEID0gJ2J1c2gtcmVtb3ZlZCc7XHJcblxyXG4gICAgcHVibGljIHJlYWRvbmx5IGV2ZW50czogRXZlbnRUYXJnZXQgPSBuZXcgRXZlbnRUYXJnZXQoKTtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmVPbkNvbGxpc2lvbigpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5idXNoTW9kZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5idXNoTW9kZWwuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmhhc0J1c2hlcyA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5ncm93dGhUd2Vlbj8uc3RvcCgpO1xyXG4gICAgICAgIHRoaXMuaGFydmVzdFR3ZWVuPy5zdG9wKCk7XHJcblxyXG4gICAgICAgIHRoaXMuUmVsZWFzZVBlbmRpbmdSZXNlcnZhdGlvbigpO1xyXG5cclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlcj8ub2ZmKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZ3Jvd3RoQ29vbGRvd25DYWxsYmFjaykge1xyXG4gICAgICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGdldCBJc1JlYWR5Rm9ySGFydmVzdCgpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5oYXNQbGFudCAmJiB0aGlzLmlzRnVsbHlHcm93biAmJiAhdGhpcy5pc0hhcnZlc3Rpbmc7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIFNldHVwKHBsYW50UHJlZmFiOiBQcmVmYWIsIGZseWluZ1BsYW50VHlwZTogUG9vbEl0ZW1UeXBlKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYW50U3Bhd25Qb2ludCB8fCAhdGhpcy5wbGFudFNwYXduUG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdHYXJkZW5CZWQ6INGC0L7Rh9C60LAg0YHQv9Cw0YPQvdCwINGA0LDRgdGC0LXQvdC40Y8g0L3QtSDQvdCw0LfQvdCw0YfQtdC90LAnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5mbHlpbmdQbGFudFR5cGUgPSBmbHlpbmdQbGFudFR5cGU7XHJcblxyXG4gICAgICAgIC8vINCh0L7Qt9C00LDRkdC8INGA0LDRgdGC0LXQvdC40LUg0LjQtyDQv9GA0LXRhNCw0LHQsC5cclxuICAgICAgICBjb25zdCBwbGFudE5vZGUgPSBpbnN0YW50aWF0ZShwbGFudFByZWZhYik7XHJcbiAgICAgICAgY29uc3QgcGxhbnQgPSBwbGFudE5vZGUuZ2V0Q29tcG9uZW50KFBsYW50KTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGFudCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdHYXJkZW5CZWQ6INC90LAg0L/RgNC10YTQsNCx0LUg0L7RgtGB0YPRgtGB0YLQstGD0LXRgiDQutC+0LzQv9C+0L3QtdC90YIgUGxhbnQnKTtcclxuICAgICAgICAgICAgcGxhbnROb2RlLmRlc3Ryb3koKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0KHQvtGF0YDQsNC90Y/QtdC8INC40YHRhdC+0LTQvdGL0Lkg0LzQsNGB0YjRgtCw0LEg0L/RgNC10YTQsNCx0LAuXHJcbiAgICAgICAgdGhpcy5pbml0aWFsUGxhbnRTY2FsZS5zZXQocGxhbnROb2RlLnNjYWxlKTtcclxuXHJcbiAgICAgICAgLy8g0JTQvtCx0LDQstC70Y/QtdC8INGA0LDRgdGC0LXQvdC40LUg0LIg0LjQtdGA0LDRgNGF0LjRjiDQs9GA0Y/QtNC60LguXHJcbiAgICAgICAgdGhpcy5ub2RlLmFkZENoaWxkKHBsYW50Tm9kZSk7XHJcbiAgICAgICAgcGxhbnROb2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy5wbGFudFNwYXduUG9pbnQud29ybGRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIC8vINCY0LfQvdCw0YfQsNC70YzQvdC+INGA0LDRgdGC0LXQvdC40LUg0LjQvNC10LXRgiDQvdGD0LvQtdCy0L7QuSDQvNCw0YHRiNGC0LDQsS5cclxuICAgICAgICBwbGFudE5vZGUuc2V0U2NhbGUoMCwgMCwgMCk7XHJcblxyXG4gICAgICAgIHRoaXMucGxhbnQgPSBwbGFudDtcclxuICAgICAgICB0aGlzLmhhc1BsYW50ID0gZmFsc2U7XHJcbiAgICAgICAgdGhpcy5pc0Z1bGx5R3Jvd24gPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN1YnNjcmliZU9uQ29sbGlzaW9uKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyID0gdGhpcy5nZXRDb21wb25lbnQoQm94Q29sbGlkZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMudHJpZ2dlckNvbGxpZGVyKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dhcmRlbkJlZDogVHJpZ2dlciBCb3hDb2xsaWRlciDQvtGC0YHRg9GC0YHRgtCy0YPQtdGCJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9uKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uVHJpZ2dlclN0YXkoZXZlbnQ6IElUcmlnZ2VyRXZlbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBvdGhlck5vZGUgPSBldmVudC5vdGhlckNvbGxpZGVyLm5vZGU7XHJcblxyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IG90aGVyTm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IgfHwgIWNvbGxlY3Rvci5lbmFibGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmhhc0J1c2hlcykge1xyXG4gICAgICAgICAgICBjb25zdCBwbGF5ZXIgPSBvdGhlck5vZGUuZ2V0Q29tcG9uZW50KFBsYXllcik7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKG90aGVyTm9kZS5uYW1lKTtcclxuXHJcbiAgICAgICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci5DaGFyYWN0ZXJTdGF0ZSAhPT0gUGxheWVyQ2hhcmFjdGVyU3RhdGUuQ2hhcmFjdGVyMikge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLlJlbW92ZUJ1c2hMb2NrKCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuQ29sbGVjdFBsYW50KGNvbGxlY3Rvcik7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIENvbGxlY3RQbGFudChjb2xsZWN0b3I6IENvbGxlY3Rvcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgIXRoaXMucGxhbnQgfHxcclxuICAgICAgICAgICAgIXRoaXMucGxhbnQuaXNWYWxpZCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5oYXNQbGFudCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5pc0Z1bGx5R3Jvd24gfHxcclxuICAgICAgICAgICAgdGhpcy5pc0hhcnZlc3RpbmdcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/RgNC+0LLQtdGA0Y/QtdC8LCDQv9C+0LTRhdC+0LTQuNGCINC70Lgg0YLQuNC/INGA0LDRgdGC0LXQvdC40Y8g0LrQvtC70LvQtdC60YLQvtGA0YMuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICBjb2xsZWN0b3IuYWNjZXB0ZWRQbGFudFR5cGUgIT09IG51bGwgJiZcclxuICAgICAgICAgICAgY29sbGVjdG9yLmFjY2VwdGVkUGxhbnRUeXBlICE9PSB0aGlzLnBsYW50LnBsYW50VHlwZVxyXG4gICAgICAgICkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBwbGFudCA9IHRoaXMucGxhbnQ7XHJcbiAgICAgICAgY29uc3QgcGxhbnROb2RlID0gcGxhbnQubm9kZTtcclxuXHJcbiAgICAgICAgLy8g0J7Qv9GA0LXQtNC10LvRj9C10LwsINC/0YDQuNC90LDQtNC70LXQttC40YIg0LvQuCBDb2xsZWN0b3Ig0LjQs9GA0L7QutGDLlxyXG4gICAgICAgIGNvbnN0IGlzUGxheWVyQ29sbGVjdG9yID0gY29sbGVjdG9yLm5vZGUuZ2V0Q29tcG9uZW50KFBsYXllcikgIT09IG51bGw7XHJcblxyXG4gICAgICAgIGxldCByZXNlcnZlZEFtb3VudCA9IDA7XHJcblxyXG4gICAgICAgIC8vINCS0LzQtdGB0YLQuNC80L7RgdGC0Ywg0L/RgNC+0LLQtdGA0Y/QtdC8INGC0L7Qu9GM0LrQviDQtNC70Y8g0LjQs9GA0L7QutCwLlxyXG4gICAgICAgIGlmIChpc1BsYXllckNvbGxlY3Rvcikge1xyXG4gICAgICAgICAgICByZXNlcnZlZEFtb3VudCA9IGNvbGxlY3Rvci5UcnlSZXNlcnZlQ2FwYWNpdHkocGxhbnQucGxhbnRUeXBlLCAxKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChyZXNlcnZlZEFtb3VudCA8IDEpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENvbGxlY3RvciA9IGlzUGxheWVyQ29sbGVjdG9yID8gY29sbGVjdG9yIDogbnVsbDtcclxuICAgICAgICB0aGlzLnJlc2VydmVkQW1vdW50ID0gcmVzZXJ2ZWRBbW91bnQ7XHJcblxyXG4gICAgICAgIHRoaXMuaGFzUGxhbnQgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmlzRnVsbHlHcm93biA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuaXNIYXJ2ZXN0aW5nID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5ncm93dGhUd2Vlbj8uc3RvcCgpO1xyXG4gICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4gPSBudWxsO1xyXG5cclxuICAgICAgICB0aGlzLmhhcnZlc3RUd2Vlbj8uc3RvcCgpO1xyXG5cclxuICAgICAgICB0aGlzLmhhcnZlc3RUd2VlbiA9IHR3ZWVuKHBsYW50Tm9kZSlcclxuICAgICAgICAgICAgLnRvKFxyXG4gICAgICAgICAgICAgICAgcGxhbnQuaGFydmVzdER1cmF0aW9uLFxyXG4gICAgICAgICAgICAgICAgeyBzY2FsZTogbmV3IFZlYzMoMCwgMCwgMCkgfSxcclxuICAgICAgICAgICAgICAgIHsgZWFzaW5nOiBwbGFudC5oYXJ2ZXN0RWFzaW5nIGFzIGFueSB9LFxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcclxuICAgICAgICAgICAgICAgIGlmICghcGxhbnQuaXNWYWxpZCB8fCAhdGhpcy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5SZWxlYXNlUGVuZGluZ1Jlc2VydmF0aW9uKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHBsYW50Tm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgICAgICAgICB0aGlzLmhhcnZlc3RUd2VlbiA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmlzSGFydmVzdGluZyA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCd0LDRh9C40L3QsNC10Lwg0LLQvtGB0YHRgtCw0L3QvtCy0LvQtdC90LjQtSDQv9C+0YHQu9C1INC30LDQstC10YDRiNC10L3QuNGPINGB0LHQvtGA0LAuXHJcbiAgICAgICAgICAgICAgICB0aGlzLkdyb3dQbGFudCgpO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INGA0LDRgdGC0LXQvdC40LUg0LrQvtC70LvQtdC60YLQvtGA0YMuXHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlc2VydmVkQ29sbGVjdG9yID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHRoaXMucmVzZXJ2ZWRBbW91bnQgPSAwO1xyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuTGF1bmNoRmx5aW5nUGxhbnQoXHJcbiAgICAgICAgICAgICAgICAgICAgY29sbGVjdG9yLFxyXG4gICAgICAgICAgICAgICAgICAgIHBsYW50LnBsYW50VHlwZSxcclxuICAgICAgICAgICAgICAgICAgICBpc1BsYXllckNvbGxlY3RvciA/IHJlc2VydmVkQW1vdW50IDogMCxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIC5zdGFydCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBHcm93UGxhbnQoc2tpcEFuaW1hdGlvbjogYm9vbGVhbiA9IGZhbHNlLCBza2lwR3Jvd0Nvb2xkb3duOiBib29sZWFuID0gZmFsc2UpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBncm93ID0gKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNWYWxpZCB8fCAhdGhpcy5wbGFudCB8fCAhdGhpcy5wbGFudC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHBsYW50ID0gdGhpcy5wbGFudDtcclxuICAgICAgICAgICAgY29uc3QgcGxhbnROb2RlID0gcGxhbnQubm9kZTtcclxuXHJcbiAgICAgICAgICAgIHBsYW50Tm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmhhc1BsYW50ID0gdHJ1ZTtcclxuICAgICAgICAgICAgdGhpcy5pc0Z1bGx5R3Jvd24gPSBmYWxzZTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4/LnN0b3AoKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChza2lwQW5pbWF0aW9uKSB7XHJcbiAgICAgICAgICAgICAgICBwbGFudE5vZGUuc2V0U2NhbGUodGhpcy5pbml0aWFsUGxhbnRTY2FsZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmlzRnVsbHlHcm93biA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmdyb3d0aFR3ZWVuID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcGxhbnROb2RlLnNldFNjYWxlKDAsIDAsIDApO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5ncm93dGhUd2VlbiA9IHR3ZWVuKHBsYW50Tm9kZSlcclxuICAgICAgICAgICAgICAgIC50byhcclxuICAgICAgICAgICAgICAgICAgICBwbGFudC5ncm93dGhEdXJhdGlvbixcclxuICAgICAgICAgICAgICAgICAgICB7IHNjYWxlOiB0aGlzLmluaXRpYWxQbGFudFNjYWxlLmNsb25lKCkgfSxcclxuICAgICAgICAgICAgICAgICAgICB7IGVhc2luZzogcGxhbnQuZ3Jvd3RoRWFzaW5nIGFzIGFueSB9LFxyXG4gICAgICAgICAgICAgICAgKVxyXG4gICAgICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4gPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaXNGdWxseUdyb3duID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICAuc3RhcnQoKTtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBpZiAoc2tpcEdyb3dDb29sZG93bikge1xyXG4gICAgICAgICAgICBpZiAodGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZ3Jvd3RoQ29vbGRvd25DYWxsYmFjayA9IG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGdyb3coKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrID0gZ3JvdztcclxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZShncm93LCB0aGlzLnBsYW50Py5ncm93dGhDb29sZG93biA/PyAwKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGdyb3d0aENvb2xkb3duQ2FsbGJhY2s6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgTGF1bmNoRmx5aW5nUGxhbnQoXHJcbiAgICAgICAgY29sbGVjdG9yOiBDb2xsZWN0b3IsXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFsncGxhbnRUeXBlJ10sXHJcbiAgICAgICAgcmVzZXJ2ZWRBbW91bnQ6IG51bWJlcixcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHRhcmdldFBvaW50ID0gY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludDtcclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70ZHRgiDQvdCw0YHRgtGA0L7QtdC9INC90LXQv9GA0LDQstC40LvRjNC90L4sINC/0LXRgNC10LTQsNGR0Lwg0YDQtdGB0YPRgNGBINC90LDQv9GA0Y/QvNGD0Y4uXHJcbiAgICAgICAgaWYgKCF0YXJnZXRQb2ludCB8fCAhdGFyZ2V0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLkRlbGl2ZXJQbGFudChjb2xsZWN0b3IsIHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzdGFydFBvaW50ID1cclxuICAgICAgICAgICAgdGhpcy5mbGlnaHRTdGFydFBvaW50ICYmIHRoaXMuZmxpZ2h0U3RhcnRQb2ludC5pc1ZhbGlkXHJcbiAgICAgICAgICAgICAgICA/IHRoaXMuZmxpZ2h0U3RhcnRQb2ludFxyXG4gICAgICAgICAgICAgICAgOiB0aGlzLnBsYW50Py5ub2RlO1xyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzdGFydFBvaW50IHx8ICFzdGFydFBvaW50LmlzVmFsaWQgfHwgIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHRoaXMuRGVsaXZlclBsYW50KGNvbGxlY3RvciwgcGxhbnRUeXBlLCByZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0L7Qu9GD0YfQsNC10Lwg0L7QsdGK0LXQutGCINC40Lcg0L/Rg9C70LAuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gT2JqZWN0UG9vbC5JbnN0YW5jZT8uRGVxdWV1ZSh0aGlzLmZseWluZ1BsYW50VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dhcmRlbkJlZDog0L3QtSDRg9C00LDQu9C+0YHRjCDQv9C+0LvRg9GH0LjRgtGMIEZseWluZ09iamVjdCDQuNC3INC/0YPQu9CwJyk7XHJcbiAgICAgICAgICAgIHRoaXMuRGVsaXZlclBsYW50KGNvbGxlY3RvciwgcGxhbnRUeXBlLCByZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXQvNC10YnQsNC10Lwg0L7QsdGK0LXQutGCINC40Lcg0L/Rg9C70LAg0LIg0YHRhtC10L3Rgy5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHN0YXJ0UG9pbnQud29ybGRQb3NpdGlvbik7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5hY3RpdmUgPSB0cnVlO1xyXG5cclxuICAgICAgICBjb2xsZWN0b3IuU3RhcnRQcm9jZXNzaW5nKCk7XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodChzdGFydFBvaW50LCB0YXJnZXRQb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoIWNvbGxlY3Rvci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkRlbGl2ZXJQbGFudChjb2xsZWN0b3IsIHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgICAgICB9IGZpbmFsbHkge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLkVuZFByb2Nlc3NpbmcoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgRGVsaXZlclBsYW50KFxyXG4gICAgICAgIGNvbGxlY3RvcjogQ29sbGVjdG9yLFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRbJ3BsYW50VHlwZSddLFxyXG4gICAgICAgIHJlc2VydmVkQW1vdW50OiBudW1iZXIsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWNvbGxlY3Rvci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgaWYgKHJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHJlc2VydmVkQW1vdW50KTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICBjb2xsZWN0b3IuQ29sbGVjdFJlc2VydmVkKHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGNvbGxlY3Rvci5Db2xsZWN0KHBsYW50VHlwZSwgMSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgUmVsZWFzZVBlbmRpbmdSZXNlcnZhdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5yZXNlcnZlZENvbGxlY3Rvcj8uaXNWYWxpZCAmJiB0aGlzLnJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnJlc2VydmVkQ29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHRoaXMucmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENvbGxlY3RvciA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZEFtb3VudCA9IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEVuYWJsZUJ1c2hMb2NrKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICghdGhpcy5idXNoTW9kZWwgfHwgIXRoaXMuYnVzaE1vZGVsLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignR2FyZGVuQmVkOiDQvNC+0LTQtdC70Ywg0LfQsNGA0L7RgdC70LXQuSDQvdC1INC90LDQt9C90LDRh9C10L3QsCcpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJ1c2hNb2RlbC5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgIHRoaXMuaGFzQnVzaGVzID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBSZW1vdmVCdXNoTG9jaygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuaGFzQnVzaGVzKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmJ1c2hNb2RlbCAmJiB0aGlzLmJ1c2hNb2RlbC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuYnVzaE1vZGVsLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5oYXNCdXNoZXMgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgLy8g0KHQvtC+0LHRidCw0LXQvCBGaWVsZCwg0YfRgtC+INCz0YDRj9C00LrQsCDRgNCw0YHRh9C40YnQtdC90LAuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChHYXJkZW5CZWQuRVZFTlRfQlVTSF9SRU1PVkVELCB0aGlzKTtcclxuICAgIH1cclxufVxyXG4iLCIvLyBBVVRPLUdFTkVSQVRFRCBmcm9tIHBhY2thZ2VzL3Nkay9zcmMvIOKAlCBkbyBub3QgZWRpdCBoZXJlLlxuLy8gU291cmNlIGFuZCByYXRpb25hbGU6IHBhY2thZ2VzL3Nkay9zY3JpcHRzL2J1aWxkLWNvY29zLm1qc1xuLyoqXG4gKiBgQHBhL3Nka2Ag4oCUIHdoYXQgKipnYW1lIGNvZGUqKiBpbXBvcnRzLlxuICpcbiAqIEdhbWUgZGV2cyBkbyBub3QgaW5zdGFsbCB0aGlzIGZyb20gbnBtOiB0aGUgQ29jb3MgZXh0ZW5zaW9uIHN5bmNzIHRoaXMgcGFja2FnZVxuICogaW50byB0aGUgcHJvamVjdCdzIGBhc3NldHMvcGEtc2RrL2AsIGFuZCB0aGUgZ2FtZSBpbXBvcnRzIGl0IHdpdGggQ29jb3MncyBuYXRpdmVcbiAqIHNjaGVtZTpcbiAqXG4gKiAgICAgaW1wb3J0IHsgcGFGaWVsZCwgUEEgfSBmcm9tICdkYjovL2Fzc2V0cy9wYS1zZGsnXG4gKlxuICogU2VlIGBkb2NzL3N5c3RlbS1kZXNpZ24vMDUtZXh0ZW5zaW9uLm1kYC5cbiAqXG4gKiBUaGlzIGVudHJ5IGRvZXMgTk9UIGltcG9ydCBgbm9kZTpmc2Ag4oCUIGl0IG11c3QgYnVuZGxlIGludG8gdGhlIHdlYiBidWlsZC4gVGhlXG4gKiBOb2RlIHNpZGUgKHJlYWRpbmcgdGhlIHJ1bnRpbWUsIGdlbmVyYXRpbmcgdGhlIHNjaGVtYSkgbGl2ZXMgaW4gYEBwYS9zZGsvbm9kZWAuXG4gKi9cblxuZXhwb3J0IHsgcGFGaWVsZCB9IGZyb20gJy4vZGVjb3JhdG9yJ1xuZXhwb3J0IHR5cGUgeyBQYUZpZWxkT3B0aW9ucyB9IGZyb20gJy4vZGVjb3JhdG9yJ1xuXG5leHBvcnQgeyBQQSB9IGZyb20gJy4vcGEnXG5cbi8qKiBWZXJzaW9uIHBhY2thZ2Ug4oCUIGNo4buXIGR1eSBuaOG6pXQga2hhaSBz4buRLCDEkeG7gyBgbWV0YS5qc29uc2RrVmVyc2lvbmAga2jDtG5nIGLhu4sgaGFyZGNvZGUg4bufIGNsaWVudC4gKi9cbmV4cG9ydCB7IFNES19WRVJTSU9OIH0gZnJvbSAnLi92ZXJzaW9uJ1xuXG5leHBvcnQgeyBGaWVsZFR5cGUsIFBBX1NDSEVNQV9WRVJTSU9OLCBtYWtlRmllbGRJZCwgc2hvcnRVdWlkIH0gZnJvbSAnLi9zY2hlbWEnXG5leHBvcnQgdHlwZSB7XG4gIFBhU2NoZW1hLFxuICBQYUZpZWxkLFxuICBQYVNlY3Rpb24sXG4gIEZpZWxkVGFyZ2V0LFxufSBmcm9tICcuL3NjaGVtYSdcbiIsImltcG9ydCB7XG4gICAgX2RlY29yYXRvcixcbiAgICBFdmVudFRhcmdldCxcbiAgICBDb21wb25lbnQsXG4gICAgTm9kZSxcbiAgICBFbnVtLFxuICAgIFVJT3BhY2l0eSxcbiAgICBVSVRyYW5zZm9ybSxcbiAgICBFdmVudFRvdWNoLFxuICAgIFZlYzMsXG4gICAgVmVjMixcbiAgICBTaXplLFxuICAgIENDSW50ZWdlcixcbiAgICBJbnB1dCxcbn0gZnJvbSAnY2MnO1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcblxuLyoqXG4gKiDlhajlsYDkuovku7bnm5HlkKzlrp7kvotcbiAqL1xuZXhwb3J0IGNvbnN0IGluc3RhbmNlID0gbmV3IEV2ZW50VGFyZ2V0KCk7XG5cbmV4cG9ydCBjb25zdCBTRVRfSk9ZU1RJQ0tfVFlQRSA9ICdTRVRfSk9ZU1RJQ0tfVFlQRSc7XG5cbi8qKlxuICog5pa55ZCR57G75Z6LXG4gKi9cbmV4cG9ydCBlbnVtIERpcmVjdGlvblR5cGUge1xuICAgIEZPVVIsXG4gICAgRUlHSFQsXG4gICAgQUxMLFxufVxuXG4vKipcbiAqIOmAn+W6puexu+Wei1xuICovXG5leHBvcnQgZW51bSBTcGVlZFR5cGUge1xuICAgIFNUT1AsXG4gICAgTk9STUFMLFxuICAgIEZBU1QsXG59XG5cbi8qKlxuICog5pGH5p2G57G75Z6LXG4gKi9cbmV4cG9ydCBlbnVtIEpveXN0aWNrVHlwZSB7XG4gICAgRklYRUQsXG4gICAgRk9MTE9XLFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIEpveXN0aWNrRGF0YVR5cGUge1xuICAgIHNwZWVkVHlwZTogU3BlZWRUeXBlO1xuICAgIC8qKlxuICAgICAqIOenu+WKqOWQkemHj1xuICAgICAqL1xuICAgIG1vdmVWZWM6IFZlYzM7XG59XG5cbi8qKlxuICog5pGH5p2G57G7XG4gKi9cbkBjY2NsYXNzKCdKb3lzdGljaycpXG5leHBvcnQgY2xhc3MgSm95c3RpY2sgZXh0ZW5kcyBDb21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIHR5cGU6IE5vZGUsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnRG90JyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuaTjee6teeCuScsXG4gICAgfSlcbiAgICBkb3Q6IE5vZGUgfCBudWxsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIHR5cGU6IE5vZGUsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnUmluZycsXG4gICAgICAgIHRvb2x0aXA6ICfmkYfmnYbog4zmma/oioLngrknLFxuICAgIH0pXG4gICAgcmluZzogTm9kZSB8IG51bGwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogTm9kZSxcbiAgICAgICAgZGlzcGxheU5hbWU6ICdKb3lzdGljayBCYWNrZ3JvdW5kJyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuiDjOaZr+iKgueCuScsXG4gICAgfSlcbiAgICBiYWNrZ3JvdW5kOiBOb2RlIHwgbnVsbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBFbnVtKEpveXN0aWNrVHlwZSksXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnVG91Y2ggVHlwZScsXG4gICAgICAgIHRvb2x0aXA6ICfop6bmkbjnsbvlnosnLFxuICAgIH0pXG4gICAgam95c3RpY2tUeXBlID0gSm95c3RpY2tUeXBlLkZJWEVEO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogRW51bShEaXJlY3Rpb25UeXBlKSxcbiAgICAgICAgZGlzcGxheU5hbWU6ICdEaXJlY3Rpb24gVHlwZScsXG4gICAgICAgIHRvb2x0aXA6ICfmlrnlkJHnsbvlnosnLFxuICAgIH0pXG4gICAgZGlyZWN0aW9uVHlwZSA9IERpcmVjdGlvblR5cGUuQUxMO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogVmVjMyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuaJgOWcqOS9jee9ricsXG4gICAgfSlcbiAgICBfc3RpY2tQb3MgPSBuZXcgVmVjMygpO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogVmVjMixcbiAgICAgICAgdG9vbHRpcDogJ+inpuaRuOS9jee9ricsXG4gICAgfSlcbiAgICBfdG91Y2hMb2NhdGlvbiA9IG5ldyBWZWMyKCk7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBDQ0ludGVnZXIsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnUmluZyBSYWRpdXMnLFxuICAgICAgICB0b29sdGlwOiAn5Y2K5b6EJyxcbiAgICB9KVxuICAgIHJhZGl1cyA9IDUwO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICBpZiAoIXRoaXMuZG90KSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ0pveXN0aWNrIERvdCBpcyBudWxsIScpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLnJpbmcpIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignSm95c3RpY2sgUmluZyBpcyBudWxsIScpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdWlUcmFuc2Zvcm0gPSB0aGlzLnJpbmcuZ2V0Q29tcG9uZW50KFVJVHJhbnNmb3JtKTtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHRoaXMucmFkaXVzICogMjtcbiAgICAgICAgY29uc3QgcmluZ1NpemUgPSBuZXcgU2l6ZShzaXplLCBzaXplKTtcbiAgICAgICAgdWlUcmFuc2Zvcm0/LnNldENvbnRlbnRTaXplKHJpbmdTaXplKTtcbiAgICAgICAgLy90aGlzLnJpbmcuZ2V0Q2hpbGRCeU5hbWUoJ2JnJykhLmdldENvbXBvbmVudChVSVRyYW5zZm9ybSk/LnNldENvbnRlbnRTaXplKHJpbmdTaXplKTtcbiAgICAgICAgdGhpcy5iYWNrZ3JvdW5kPy5nZXRDb21wb25lbnQoVUlUcmFuc2Zvcm0pPy5zZXRDb250ZW50U2l6ZShyaW5nU2l6ZSk7XG5cbiAgICAgICAgdGhpcy5faW5pdFRvdWNoRXZlbnQoKTtcbiAgICAgICAgLy8gaGlkZSBqb3lzdGljayB3aGVuIGZvbGxvd1xuICAgICAgICBjb25zdCB1aU9wYWNpdHkgPSB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KFVJT3BhY2l0eSk7XG4gICAgICAgIGlmICh0aGlzLmpveXN0aWNrVHlwZSA9PT0gSm95c3RpY2tUeXBlLkZPTExPVyAmJiB1aU9wYWNpdHkpIHtcbiAgICAgICAgICAgIHVpT3BhY2l0eS5vcGFjaXR5ID0gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWQr+eUqOaXtlxuICAgICAqL1xuICAgIG9uRW5hYmxlKCkge1xuICAgICAgICBpbnN0YW5jZS5vbihTRVRfSk9ZU1RJQ0tfVFlQRSwgdGhpcy5fb25TZXRKb3lzdGlja1R5cGUsIHRoaXMpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOemgeeUqOaXtlxuICAgICAqL1xuICAgIG9uRGlzYWJsZSgpIHtcbiAgICAgICAgaW5zdGFuY2Uub2ZmKFNFVF9KT1lTVElDS19UWVBFLCB0aGlzLl9vblNldEpveXN0aWNrVHlwZSwgdGhpcyk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5pS55Y+Y5pGH5p2G57G75Z6LXG4gICAgICogQHBhcmFtIHR5cGVcbiAgICAgKi9cbiAgICBfb25TZXRKb3lzdGlja1R5cGUodHlwZTogSm95c3RpY2tUeXBlKSB7XG4gICAgICAgIHRoaXMuam95c3RpY2tUeXBlID0gdHlwZTtcbiAgICAgICAgY29uc3QgdWlPcGFjaXR5ID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChVSU9wYWNpdHkpO1xuICAgICAgICBpZiAodWlPcGFjaXR5KSB7XG4gICAgICAgICAgICB1aU9wYWNpdHkub3BhY2l0eSA9IHR5cGUgPT09IEpveXN0aWNrVHlwZS5GSVhFRCA/IDI1NSA6IDA7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDliJ3lp4vljJbop6bmkbjkuovku7ZcbiAgICAgKi9cbiAgICBfaW5pdFRvdWNoRXZlbnQoKSB7XG4gICAgICAgIC8vIHNldCB0aGUgc2l6ZSBvZiBqb3lzdGljayBub2RlIHRvIGNvbnRyb2wgc2NhbGVcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy5fdG91Y2hTdGFydEV2ZW50LCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9NT1ZFLCB0aGlzLl90b3VjaE1vdmVFdmVudCwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLl90b3VjaEVuZEV2ZW50LCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9DQU5DRUwsIHRoaXMuX3RvdWNoRW5kRXZlbnQsIHRoaXMpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOinpuaRuOW8gOWni+Wbnuiwg+WHveaVsFxuICAgICAqIEBwYXJhbSBldmVudFxuICAgICAqL1xuICAgIF90b3VjaFN0YXJ0RXZlbnQoZXZlbnQ6IEV2ZW50VG91Y2gpIHtcbiAgICAgICAgaWYgKCF0aGlzLnJpbmcgfHwgIXRoaXMuZG90KSByZXR1cm47XG5cbiAgICAgICAgaW5zdGFuY2UuZW1pdChJbnB1dC5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIGV2ZW50KTtcblxuICAgICAgICBjb25zdCB0b3VjaFBvcyA9IHRoaXMuR2V0TG9jYWxUb3VjaFBvc2l0aW9uKGV2ZW50KTtcblxuICAgICAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrVHlwZS5GSVhFRCkge1xuICAgICAgICAgICAgdGhpcy5fc3RpY2tQb3MgPSB0aGlzLnJpbmcuZ2V0UG9zaXRpb24oKS5jbG9uZSgpO1xuXG4gICAgICAgICAgICBjb25zdCBtb3ZlVmVjID0gdG91Y2hQb3Muc3VidHJhY3QodGhpcy5yaW5nLmdldFBvc2l0aW9uKCkpO1xuICAgICAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBtb3ZlVmVjLmxlbmd0aCgpO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5yYWRpdXMgPiBkaXN0YW5jZSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG1vdmVWZWMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuam95c3RpY2tUeXBlID09PSBKb3lzdGlja1R5cGUuRk9MTE9XKSB7XG4gICAgICAgICAgICB0aGlzLl9zdGlja1BvcyA9IHRvdWNoUG9zLmNsb25lKCk7XG5cbiAgICAgICAgICAgIGNvbnN0IHVpT3BhY2l0eSA9IHRoaXMubm9kZS5nZXRDb21wb25lbnQoVUlPcGFjaXR5KTtcbiAgICAgICAgICAgIGlmICh1aU9wYWNpdHkpIHtcbiAgICAgICAgICAgICAgICB1aU9wYWNpdHkub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy5yaW5nLnNldFBvc2l0aW9uKHRvdWNoUG9zKTtcbiAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG5ldyBWZWMzKCkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6Kem5pG456e75Yqo5Zue6LCD5Ye95pWwXG4gICAgICogQHBhcmFtIGV2ZW50XG4gICAgICovXG4gICAgX3RvdWNoTW92ZUV2ZW50KGV2ZW50OiBFdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICghdGhpcy5kb3QgfHwgIXRoaXMucmluZykgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHRvdWNoUG9zID0gdGhpcy5HZXRMb2NhbFRvdWNoUG9zaXRpb24oZXZlbnQpO1xuXG4gICAgICAgIGNvbnN0IG1vdmVWZWMgPSB0b3VjaFBvcy5zdWJ0cmFjdCh0aGlzLnJpbmcuZ2V0UG9zaXRpb24oKSk7XG4gICAgICAgIGNvbnN0IGRpc3RhbmNlID0gbW92ZVZlYy5sZW5ndGgoKTtcblxuICAgICAgICBsZXQgc3BlZWRUeXBlID0gU3BlZWRUeXBlLk5PUk1BTDtcblxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gdGhpcy5yYWRpdXMpIHtcbiAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG1vdmVWZWMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5kb3Quc2V0UG9zaXRpb24obW92ZVZlYy5jbG9uZSgpLm5vcm1hbGl6ZSgpLm11bHRpcGx5U2NhbGFyKHRoaXMucmFkaXVzKSk7XG5cbiAgICAgICAgICAgIHNwZWVkVHlwZSA9IFNwZWVkVHlwZS5GQVNUO1xuICAgICAgICB9XG5cbiAgICAgICAgaW5zdGFuY2UuZW1pdChJbnB1dC5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgZXZlbnQsIHtcbiAgICAgICAgICAgIHNwZWVkVHlwZSxcbiAgICAgICAgICAgIG1vdmVWZWM6IG1vdmVWZWMubm9ybWFsaXplKCksXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOinpuaRuOe7k+adn+Wbnuiwg+WHveaVsFxuICAgICAqIEBwYXJhbSBldmVudFxuICAgICAqL1xuICAgIF90b3VjaEVuZEV2ZW50KGV2ZW50OiBFdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICghdGhpcy5kb3QgfHwgIXRoaXMucmluZykgcmV0dXJuO1xuXG4gICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG5ldyBWZWMzKCkpO1xuICAgICAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrVHlwZS5GT0xMT1cpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5nZXRDb21wb25lbnQoVUlPcGFjaXR5KSEub3BhY2l0eSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpbnN0YW5jZS5lbWl0KElucHV0LkV2ZW50VHlwZS5UT1VDSF9FTkQsIGV2ZW50LCB7XG4gICAgICAgICAgICBzcGVlZFR5cGU6IFNwZWVkVHlwZS5TVE9QLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIEdldExvY2FsVG91Y2hQb3NpdGlvbihldmVudDogRXZlbnRUb3VjaCk6IFZlYzMge1xuICAgICAgICBjb25zdCBsb2NhdGlvbiA9IGV2ZW50LmdldFVJTG9jYXRpb24oKTtcblxuICAgICAgICBjb25zdCBwYXJlbnQgPSB0aGlzLnJpbmc/LnBhcmVudDtcbiAgICAgICAgY29uc3QgdWlUcmFuc2Zvcm0gPSBwYXJlbnQ/LmdldENvbXBvbmVudChVSVRyYW5zZm9ybSk7XG5cbiAgICAgICAgaWYgKCF1aVRyYW5zZm9ybSkge1xuICAgICAgICAgICAgcmV0dXJuIG5ldyBWZWMzKGxvY2F0aW9uLngsIGxvY2F0aW9uLnksIDApO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHVpVHJhbnNmb3JtLmNvbnZlcnRUb05vZGVTcGFjZUFSKG5ldyBWZWMzKGxvY2F0aW9uLngsIGxvY2F0aW9uLnksIDApKTtcbiAgICB9XG59XG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIElucHV0LCBFdmVudFRvdWNoIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEpveXN0aWNrLCBKb3lzdGlja0RhdGFUeXBlLCBTcGVlZFR5cGUsIGluc3RhbmNlIH0gZnJvbSAnLi9Kb3lzdGljayc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0pveXN0aWNrSW5wdXQnKVxyXG5leHBvcnQgY2xhc3MgSm95c3RpY2tJbnB1dCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllcixcclxuICAgICAgICB0b29sdGlwOiAn0JjQs9GA0L7Quiwg0LrQvtGC0L7RgNGL0Lwg0YPQv9GA0LDQstC70Y/QtdGCINC00LbQvtC50YHRgtC40LonLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogSm95c3RpY2ssXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0YHQv9C+0LvRjNC30YPQtdC80YvQuSDQtNC20L7QudGB0YLQuNC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgam95c3RpY2s6IEpveXN0aWNrIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIgfHwgIXRoaXMuam95c3RpY2spIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0pveXN0aWNrSW5wdXRdIFBsYXllciBvciBKb3lzdGljayBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGluc3RhbmNlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9NT1ZFLCB0aGlzLk9uSm95c3RpY2tNb3ZlLCB0aGlzKTtcclxuXHJcbiAgICAgICAgaW5zdGFuY2Uub24oSW5wdXQuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5PbkpveXN0aWNrRW5kLCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGluc3RhbmNlLm9mZihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgdGhpcy5PbkpveXN0aWNrTW92ZSwgdGhpcyk7XHJcblxyXG4gICAgICAgIGluc3RhbmNlLm9mZihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLk9uSm95c3RpY2tFbmQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25Kb3lzdGlja01vdmUoZXZlbnQ6IEV2ZW50VG91Y2gsIGRhdGE6IEpveXN0aWNrRGF0YVR5cGUpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkIHx8ICFkYXRhPy5tb3ZlVmVjKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxheWVyLm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbihkYXRhLm1vdmVWZWMueCwgZGF0YS5tb3ZlVmVjLnkpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25Kb3lzdGlja0VuZCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxheWVyLm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbigwLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIGlucHV0LCBJbnB1dCwgRXZlbnRLZXlib2FyZCwgS2V5Q29kZSB9IGZyb20gJ2NjJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuXHJcbkBjY2NsYXNzKCdLZXlib2FyZElucHV0JylcclxuZXhwb3J0IGNsYXNzIEtleWJvYXJkSW5wdXQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KFBsYXllcilcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgcHJlc3NlZEtleXMgPSBuZXcgU2V0PEtleUNvZGU+KCk7XHJcblxyXG4gICAgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaW5wdXQub24oSW5wdXQuRXZlbnRUeXBlLktFWV9ET1dOLCB0aGlzLm9uS2V5RG93biwgdGhpcyk7XHJcblxyXG4gICAgICAgIGlucHV0Lm9uKElucHV0LkV2ZW50VHlwZS5LRVlfVVAsIHRoaXMub25LZXlVcCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlucHV0Lm9mZihJbnB1dC5FdmVudFR5cGUuS0VZX0RPV04sIHRoaXMub25LZXlEb3duLCB0aGlzKTtcclxuXHJcbiAgICAgICAgaW5wdXQub2ZmKElucHV0LkV2ZW50VHlwZS5LRVlfVVAsIHRoaXMub25LZXlVcCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuY2xlYXIoKTtcclxuICAgICAgICB0aGlzLnNlbmREaXJlY3Rpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uS2V5RG93bihldmVudDogRXZlbnRLZXlib2FyZCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuYWRkKGV2ZW50LmtleUNvZGUpO1xyXG4gICAgICAgIHRoaXMuc2VuZERpcmVjdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25LZXlVcChldmVudDogRXZlbnRLZXlib2FyZCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuZGVsZXRlKGV2ZW50LmtleUNvZGUpO1xyXG4gICAgICAgIHRoaXMuc2VuZERpcmVjdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgc2VuZERpcmVjdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBsZXQgeCA9IDA7XHJcbiAgICAgICAgbGV0IHogPSAwO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfQSkpIHggLT0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfRCkpIHggKz0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfVykpIHogKz0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfUykpIHogLT0gMTtcclxuXHJcbiAgICAgICAgdGhpcy5wbGF5ZXI/Lm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbih4LCB6KTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIGluc3RhbnRpYXRlLCBOb2RlIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgRmx5aW5nT2JqZWN0IH0gZnJvbSAnLi4vR2FtZXBsYXkvTGV2ZWwvRmx5aW5nT2JqZWN0JztcclxuaW1wb3J0IHsgUG9vbEl0ZW1EYXRhIH0gZnJvbSAnLi9Qb29sSXRlbURhdGEnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ09iamVjdFBvb2wnKVxyXG5leHBvcnQgY2xhc3MgT2JqZWN0UG9vbCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBwdWJsaWMgc3RhdGljIEluc3RhbmNlOiBPYmplY3RQb29sIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBbUG9vbEl0ZW1EYXRhXSxcclxuICAgICAgICB0b29sdGlwOiAn0J3QsNGB0YLRgNC+0LnQutC4INC+0LHRitC10LrRgtC+0LIg0LTQu9GPINC/0YPQu9CwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcG9vbEl0ZW1zOiBQb29sSXRlbURhdGFbXSA9IFtdO1xyXG5cclxuICAgIHByaXZhdGUgcG9vbHM6IE1hcDxQb29sSXRlbVR5cGUsIEZseWluZ09iamVjdFtdPiA9IG5ldyBNYXAoKTtcclxuXHJcbiAgICBwcml2YXRlIHBvb2xEYXRhOiBNYXA8UG9vbEl0ZW1UeXBlLCBQb29sSXRlbURhdGE+ID0gbmV3IE1hcCgpO1xyXG5cclxuICAgIHByaXZhdGUgaXNJbml0aWFsaXplZCA9IGZhbHNlO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKE9iamVjdFBvb2wuSW5zdGFuY2UgJiYgT2JqZWN0UG9vbC5JbnN0YW5jZSAhPT0gdGhpcykge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ1tPYmplY3RQb29sXSBBbm90aGVyIGluc3RhbmNlIGFscmVhZHkgZXhpc3RzIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBPYmplY3RQb29sLkluc3RhbmNlID0gdGhpcztcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCY0L3QuNGG0LjQsNC70LjQt9C40YDRg9C10YIg0L7Rh9C10YDQtdC00Lgg0Lgg0YHQvtC30LTQsNGR0YIg0L3QsNGH0LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC+0LHRitC10LrRgtC+0LIuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBJbml0KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzSW5pdGlhbGl6ZWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdbT2JqZWN0UG9vbF0gQWxyZWFkeSBpbml0aWFsaXplZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBpdGVtIG9mIHRoaXMucG9vbEl0ZW1zKSB7XHJcbiAgICAgICAgICAgIGlmICghaXRlbS5PYmplY3RQcmVmYWIpIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgYFtPYmplY3RQb29sXSBQcmVmYWIgaXMgbm90IGFzc2lnbmVkIGZvciB0eXBlICR7UG9vbEl0ZW1UeXBlW2l0ZW0uVHlwZV19IWAsXHJcbiAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLnBvb2xzLmhhcyhpdGVtLlR5cGUpKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYFtPYmplY3RQb29sXSBEdXBsaWNhdGUgcG9vbCB0eXBlOiAke1Bvb2xJdGVtVHlwZVtpdGVtLlR5cGVdfSFgKTtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLnBvb2xzLnNldChpdGVtLlR5cGUsIFtdKTtcclxuICAgICAgICAgICAgdGhpcy5wb29sRGF0YS5zZXQoaXRlbS5UeXBlLCBpdGVtKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGFtb3VudCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoaXRlbS5Jbml0aWFsaXphdGlvbkFtb3VudCkpO1xyXG5cclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbW91bnQ7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gdGhpcy5DcmVhdGVPYmplY3QoaXRlbS5UeXBlKTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5FbnF1ZXVlKGl0ZW0uVHlwZSwgZmx5aW5nT2JqZWN0KTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tPYmplY3RQb29sXSBJbml0aWFsaXplZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0L7Qu9GD0YfQsNC10YIg0L7QsdGK0LXQutGCINC40Lcg0L7Rh9C10YDQtdC00LguXHJcbiAgICAgKiDQldGB0LvQuCDQvtGH0LXRgNC10LTRjCDQv9GD0YHRgtCwLCDRgdC+0LfQtNCw0ZHRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIERlcXVldWUodHlwZTogUG9vbEl0ZW1UeXBlKTogRmx5aW5nT2JqZWN0IHwgbnVsbCB7XHJcbiAgICAgICAgY29uc3QgcG9vbCA9IHRoaXMucG9vbHMuZ2V0KHR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIXBvb2wpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIFBvb2wgZm9yIHR5cGUgJHtQb29sSXRlbVR5cGVbdHlwZV19IGRvZXMgbm90IGV4aXN0IWApO1xyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHdoaWxlIChwb29sLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gcG9vbC5zaGlmdCgpITtcclxuXHJcbiAgICAgICAgICAgIGlmIChmbHlpbmdPYmplY3QuaXNWYWxpZCAmJiBmbHlpbmdPYmplY3Qubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gZmx5aW5nT2JqZWN0O1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gdGhpcy5DcmVhdGVPYmplY3QodHlwZSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQvtCx0YrQtdC60YIg0LIg0YHQvtC+0YLQstC10YLRgdGC0LLRg9GO0YnRg9GOINC+0YfQtdGA0LXQtNGMLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgRW5xdWV1ZSh0eXBlOiBQb29sSXRlbVR5cGUsIGZseWluZ09iamVjdDogRmx5aW5nT2JqZWN0KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcG9vbCA9IHRoaXMucG9vbHMuZ2V0KHR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIXBvb2wpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIFBvb2wgZm9yIHR5cGUgJHtQb29sSXRlbVR5cGVbdHlwZV19IGRvZXMgbm90IGV4aXN0IWApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdC5pc1ZhbGlkIHx8ICFmbHlpbmdPYmplY3Qubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIGZseWluZ09iamVjdC5ub2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG5cclxuICAgICAgICBpZiAocG9vbC5zb21lKChpdGVtKSA9PiBpdGVtID09PSBmbHlpbmdPYmplY3QpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHBvb2wucHVzaChmbHlpbmdPYmplY3QpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQvtC30LTQsNGR0YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YPQutCw0LfQsNC90L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgQ3JlYXRlT2JqZWN0KHR5cGU6IFBvb2xJdGVtVHlwZSk6IEZseWluZ09iamVjdCB8IG51bGwge1xyXG4gICAgICAgIGNvbnN0IGRhdGEgPSB0aGlzLnBvb2xEYXRhLmdldCh0eXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFkYXRhPy5PYmplY3RQcmVmYWIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIENhbm5vdCBjcmVhdGUgb2JqZWN0IGZvciB0eXBlICR7UG9vbEl0ZW1UeXBlW3R5cGVdfSFgKTtcclxuICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBub2RlID0gaW5zdGFudGlhdGUoZGF0YS5PYmplY3RQcmVmYWIpO1xyXG5cclxuICAgICAgICBub2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG4gICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IG5vZGUuZ2V0Q29tcG9uZW50KEZseWluZ09iamVjdCk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICBgW09iamVjdFBvb2xdIFByZWZhYiBmb3IgdHlwZSAke1Bvb2xJdGVtVHlwZVt0eXBlXX0gZG9lcyBub3QgY29udGFpbiBGbHlpbmdPYmplY3QgY29tcG9uZW50IWAsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5TZXRQb29sUmV0dXJuQ2FsbGJhY2soKG9iamVjdCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLkVucXVldWUodHlwZSwgb2JqZWN0KTtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGZseWluZ09iamVjdDtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChPYmplY3RQb29sLkluc3RhbmNlID09PSB0aGlzKSB7XHJcbiAgICAgICAgICAgIE9iamVjdFBvb2wuSW5zdGFuY2UgPSBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG4iLCIvLyBBVVRPLUdFTkVSQVRFRCBmcm9tIHBhY2thZ2VzL3Nkay9zcmMvIOKAlCBkbyBub3QgZWRpdCBoZXJlLlxuLy8gU291cmNlIGFuZCByYXRpb25hbGU6IHBhY2thZ2VzL3Nkay9zY3JpcHRzL2J1aWxkLWNvY29zLm1qc1xuLyoqXG4gKiBgUEEuKmAg4oCUIHRoZSBBUEkgeW91ciBnYW1lIGNvZGUgY2FsbHMuXG4gKlxuICogVGhlIHJlYWwgaW1wbGVtZW50YXRpb24gbGl2ZXMgaW4gYHJ1bnRpbWUvcGEtcnVudGltZS5qc2AsIHdoaWNoIGlzIGVtYmVkZGVkIGluXG4gKiB0aGUgcGxheWFibGUgYW5kIGFzc2lnbnMgYHdpbmRvdy5QQWAgYmVmb3JlIHlvdXIgZ2FtZSdzIGVudHJ5IHJ1bnMuIFRoaXMgbW9kdWxlXG4gKiBpcyBvbmx5IGEgdGhpbiwgdHlwZWQgZmFjYWRlOiBpdCBmb3J3YXJkcyB0byBgd2luZG93LlBBYCB3aGVuIHByZXNlbnQsIGFuZFxuICogZGVncmFkZXMgdG8gc2FmZSBuby1vcHMgd2hlbiBpdCBpcyBub3QuXG4gKlxuICogV2h5IGJvdGggZXhpc3Q6IGEgZ2FtZSBydW5uaW5nIG91dHNpZGUgYSBwbGF5YWJsZSAoaW4gdGhlIENvY29zIEVkaXRvciwgb3IgYXMgYVxuICogcGxhaW4gd2ViIGJ1aWxkKSBoYXMgbm8gYHdpbmRvdy5QQWAuIEEgY2FsbCBsaWtlIGBQQS5jdGFDbGljaygpYCB0aGVyZSBtdXN0IG5vdFxuICogdGhyb3cg4oCUIG90aGVyd2lzZSBhIHNpbmdsZSBgQHBhRmllbGRgIHdvdWxkIG1ha2UgdGhlIGdhbWUgdW5wbGF5YWJsZSBvdXRzaWRlIHRoZVxuICogcGxhdGZvcm0sIHdoaWNoIGlzIGV4YWN0bHkgd2hhdCB0aGUgZGVzaWduIHByb21pc2VzIG5ldmVyIGhhcHBlbnMuXG4gKlxuICogV2hpY2ggbGlmZWN5Y2xlIGNhbGxzIGFyZSByZXF1aXJlZDpcbiAqXG4gKiB8IENhbGwgfCBEaXJlY3Rpb24gfCBSZXF1aXJlZD8gfFxuICogfC0tLXwtLS18LS0tfFxuICogfCBgUEEuZ2FtZUVuZCgpYCB8IGdhbWUg4oaSIG5ldHdvcmsgfCBSZXF1aXJlZCBvbiBuZXR3b3JrcyB0aGF0IGhhdmUgYW4gXCJlbmRcIiBzaWduYWwgKE1pbnRlZ3JhbCwgQmlnbywgVnVuZ2xlKTogY2FsbCBpdCB3aGVuIGEgcm91bmQgZW5kcywgb3IgdGhlIG5ldHdvcmsgbmV2ZXIgcmVjb3JkcyB0aGUgZW5kLiBBIG5vLW9wIGV2ZXJ5d2hlcmUgZWxzZS4gfFxuICogfCBgUEEuZ2FtZVJldHJ5KClgIHwgZ2FtZSDihpIgbmV0d29yayB8IE9wdGlvbmFsOiBvbmx5IGlmIHlvdXIgZ2FtZSBvZmZlcnMgYSByZXBsYXkgKE1pbnRlZ3JhbCkuIHxcbiAqIHwgYFBBLmdhbWVTdGFydChjYilgIHwgbmV0d29yayDihpIgZ2FtZSB8IE9wdGlvbmFsOiByZWdpc3RlciBvbmx5IGlmIHlvdSByZWFjdCB0byB0aGUgcGxheWFibGUgc3RhcnRpbmcuIHxcbiAqIHwgYFBBLmdhbWVDbG9zZShjYilgIHwgbmV0d29yayDihpIgZ2FtZSB8IE9wdGlvbmFsOiByZWdpc3RlcnMgYSBjbGVhbnVwIGNhbGxiYWNrLiBJdCBkb2VzIE5PVCBlbmQgdGhlIGFkLiB8XG4gKlxuICogYHJlYWR5YCBoYXMgbm8gQVBJOiB0aGUgcnVudGltZSByZXBvcnRzIGl0IGF1dG9tYXRpY2FsbHkgYWZ0ZXIgdGhlIGZpcnN0IHNjZW5lXG4gKiBsYXVuY2hlcy5cbiAqL1xuXG4vKipcbiAqIExvZyBzaWduYXR1cmUgZm9yIHRoaXMgcGxhdGZvcm0sIGtlcHQgaW4gb25lIHBsYWNlIHNvIGV2ZXJ5IGxpbmUgdGhlIFNESyBwcmludHNcbiAqIGlzIGlkZW50aWZpYWJsZSBpbiB0aGUgY29uc29sZS4gUmVicmFuZCBoZXJlLlxuICovXG5jb25zdCBTSUdOQVRVUkUgPSAnW0Fkc0NyYWZ0XSdcblxuLyoqIFByaW50IGEgbGluZSB0YWdnZWQgd2l0aCB0aGUgcGxhdGZvcm0gc2lnbmF0dXJlLiAqL1xuY29uc3QgbG9nID0gKG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQgPT4ge1xuICBjb25zb2xlLmxvZyhTSUdOQVRVUkUgKyAnICcgKyBtZXNzYWdlKVxufVxuXG50eXBlIENoYW5uZWxJZCA9IHN0cmluZ1xuXG5pbnRlcmZhY2UgUGFHbG9iYWwge1xuICBjaGFubmVsOiBDaGFubmVsSWRcbiAgZ2V0PFQ+KGZpZWxkSWQ6IHN0cmluZywgZmFsbGJhY2s6IFQpOiBUXG4gIGN0YUNsaWNrKCk6IHZvaWRcbiAgZ2FtZUVuZCgpOiB2b2lkXG4gIGdhbWVSZXRyeSgpOiB2b2lkXG4gIGdhbWVTdGFydChjYjogKCkgPT4gdm9pZCk6IHZvaWRcbiAgZ2FtZUNsb3NlKGNiOiAoKSA9PiB2b2lkKTogdm9pZFxufVxuXG5jb25zdCB3ID0gKCk6IFBhcnRpYWw8UGFHbG9iYWw+ICYgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPT5cbiAgKGdsb2JhbFRoaXMgYXMgeyBQQT86IFBhcnRpYWw8UGFHbG9iYWw+IH0pLlBBID8/IHt9XG5cbmV4cG9ydCBjb25zdCBQQSA9IHtcbiAgLyoqIGAnVW5pdHknIHwgJ0dvb2dsZScgfCDigKZgLiBPdXRzaWRlIGEgcGxheWFibGUgaXQgcmV0dXJucyBgJ25vbmUnYC4gKi9cbiAgZ2V0IGNoYW5uZWwoKTogQ2hhbm5lbElkIHtcbiAgICByZXR1cm4gKHcoKS5jaGFubmVsIGFzIENoYW5uZWxJZCkgPz8gJ25vbmUnXG4gIH0sXG5cbiAgLyoqIFJlYWQgY29uZmlnIGRpcmVjdGx5LiBPdXRzaWRlIGEgcGxheWFibGUgaXQgYWx3YXlzIHJldHVybnMgYGZhbGxiYWNrYC4gKi9cbiAgZ2V0PFQ+KGZpZWxkSWQ6IHN0cmluZywgZmFsbGJhY2s6IFQpOiBUIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgcmV0dXJuIHR5cGVvZiBnLmdldCA9PT0gJ2Z1bmN0aW9uJyA/IGcuZ2V0KGZpZWxkSWQsIGZhbGxiYWNrKSA6IGZhbGxiYWNrXG4gIH0sXG5cbiAgLyoqXG4gICAqIFRyaWdnZXIgdGhlIGN1cnJlbnQgbmV0d29yaydzIENUQS5cbiAgICpcbiAgICogUmVwbGFjZXMgdGhlIHBlci1uZXR3b3JrIGByZWRpcmVjdFN0b3JlKClgIHRoYXQgZWFjaCBuZXR3b3JrIHVzZWQgdG8gZGVmaW5lIGluXG4gICAqIGl0cyBgaW5qZWN0T3B0aW9uc2A6IHRoZSBnYW1lIGNhbGxzIG9uZSBmdW5jdGlvbiwgYW5kIHRoZSBTREsgbWFwcyBpdCBieVxuICAgKiBgUEEuY2hhbm5lbGAuIFRoZSBtYXBwaW5nIGxpdmVzIGluIGBwYWNrYWdlcy9jaGFubmVsc2AuXG4gICAqL1xuICBjdGFDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgaWYgKHR5cGVvZiBnLmN0YUNsaWNrID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBnLmN0YUNsaWNrKClcbiAgICAgIGxvZygnU3VjY2Vzc2Z1bGx5IHJlZGlyZWN0IHRvIHN0b3JlJylcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlcG9ydCB0aGF0IGEgcm91bmQgZW5kZWQgKHdpbiBvciBsb3NlKS5cbiAgICpcbiAgICogVGhlIHJ1bnRpbWUgY2Fubm90IGRldGVjdCB0aGlzIOKAlCBvbmx5IHlvdXIgZ2FtZSBrbm93cyB3aGVuIGEgcm91bmQgaXMgb3ZlciDigJRcbiAgICogc28gKip5b3VyIGdhbWUgbXVzdCBjYWxsIGl0KiouIE9ubHkgbmV0d29ya3MgdGhhdCBkZWNsYXJlIGFuIGVuZCBzaWduYWwgcmVhY3Q6XG4gICAqIE1pbnRlZ3JhbCAoYHdpbmRvdy5nYW1lRW5kYCksIEJpZ28gKGBCR1lfTVJBSUQuZ2FtZUVuZGApLCBWdW5nbGVcbiAgICogKGBwYXJlbnQucG9zdE1lc3NhZ2UoXCJjb21wbGV0ZVwiKWApLiBPbiB0aG9zZSwgc2tpcHBpbmcgdGhpcyBjYWxsIG1lYW5zIHRoZVxuICAgKiBuZXR3b3JrIG5ldmVyIHJlY29yZHMgdGhlIGVuZC4gT24gZXZlcnkgb3RoZXIgbmV0d29yayBpdCBpcyBhIHNhZmUgbm8tb3AuXG4gICAqXG4gICAqIE5vIGFyZ3VtZW50czogdGhlIG5ldHdvcmtzIGRvIG5vdCB1c2UgYSB3aW4vbG9zZSByZXN1bHQuXG4gICAqL1xuICBnYW1lRW5kKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB3KClcbiAgICBpZiAodHlwZW9mIGcuZ2FtZUVuZCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZy5nYW1lRW5kKClcbiAgICAgIGxvZygnZ2FtZUVuZCBzZW50OiByb3VuZCBvdmVyJylcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlcG9ydCB0aGF0IHRoZSBwbGF5ZXIgY2hvc2UgdG8gcmVwbGF5LlxuICAgKlxuICAgKiBTYW1lIG1lY2hhbmlzbSBhcyBgUEEuZ2FtZUVuZCgpYDogaXQgb25seSBkb2VzIHNvbWV0aGluZyBvbiBuZXR3b3JrcyB0aGF0XG4gICAqIGRlY2xhcmUgYSByZXRyeSBzaWduYWwgKE1pbnRlZ3JhbCkuIEEgbm8tb3AgZXZlcnl3aGVyZSBlbHNlLiBPcHRpb25hbCDigJQgb25seVxuICAgKiBjYWxsIGl0IGlmIHlvdXIgZ2FtZSBhY3R1YWxseSBvZmZlcnMgYSByZXBsYXkuXG4gICAqL1xuICBnYW1lUmV0cnkoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHcoKVxuICAgIGlmICh0eXBlb2YgZy5nYW1lUmV0cnkgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGcuZ2FtZVJldHJ5KClcbiAgICAgIGxvZygnZ2FtZVJldHJ5IHNlbnQ6IHJlcGxheScpXG4gICAgfVxuICB9LFxuXG4gIC8qKlxuICAgKiBSZWdpc3RlciBhIGNhbGxiYWNrIGZvciB3aGVuIHRoZSBuZXR3b3JrIHRlbGxzIHRoZSBwbGF5YWJsZSBpdCBoYXMgc3RhcnRlZFxuICAgKiAobmV0d29yayDihpIgZ2FtZTsgTWludGVncmFsIGNhbGxzIGB3aW5kb3cuZ2FtZVN0YXJ0YCkuXG4gICAqXG4gICAqIFRoaXMgaXMgTk9UIHRoZSBnbG9iYWwgYHdpbmRvdy5nYW1lU3RhcnRgIGl0c2VsZiDigJQgaXQgaXMgd2hlcmUgeW91ciBnYW1lIGhvb2tzXG4gICAqIGl0cyBvd24gbG9naWMgKHN0YXJ0IGEgdGltZXIsIHBsYXkgbXVzaWMpLiBJZiB0aGUgbmV0d29yayBmaXJlZCBiZWZvcmUgeW91XG4gICAqIHJlZ2lzdGVyZWQsIHRoZSBjYWxsYmFjayBydW5zIGltbWVkaWF0ZWx5IG9uIHJlZ2lzdHJhdGlvbi4gT3V0c2lkZSBhIHBsYXlhYmxlLFxuICAgKiBvciBvbiBuZXR3b3JrcyB3aXRob3V0IHRoaXMgc2lnbmFsLCB0aGUgY2FsbGJhY2sgbmV2ZXIgcnVucyDigJQgcmVnaXN0ZXJpbmcgaXNcbiAgICogc3RpbGwgc2FmZS5cbiAgICovXG4gIGdhbWVTdGFydChjYjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB3KClcbiAgICBpZiAodHlwZW9mIGcuZ2FtZVN0YXJ0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBnLmdhbWVTdGFydCgoKSA9PiB7XG4gICAgICAgIGxvZygnZ2FtZVN0YXJ0IHJlY2VpdmVkOiBwbGF5YWJsZSBzdGFydGVkJylcbiAgICAgICAgY2IoKVxuICAgICAgfSlcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlZ2lzdGVyIGEgY2FsbGJhY2sgZm9yIHdoZW4gdGhlIG5ldHdvcmsgdGVsbHMgdGhlIHBsYXlhYmxlIGl0IGlzIGNsb3NpbmdcbiAgICogKG5ldHdvcmsg4oaSIGdhbWU7IE1pbnRlZ3JhbCBjYWxscyBgd2luZG93LmdhbWVDbG9zZWApLlxuICAgKlxuICAgKiBUaGlzIGlzIGEgKipjbGVhbnVwIGhvb2ssIG5vdCBhIHdheSB0byBlbmQgdGhlIGFkKio6IHlvdSBkbyBub3QgY2FsbCBpdCB0b1xuICAgKiBmaW5pc2ggYSByb3VuZCDigJQgdGhlIG5ldHdvcmsgY2FsbHMgaW50byB0aGUgcGxheWFibGUuIFVzZSBpdCBmb3IgdGhpbmdzIHRoZVxuICAgKiBydW50aW1lIGRvZXMgbm90IGFscmVhZHkgaGFuZGxlIChhIGdhbWUtc3BlY2lmaWMgdGltZXIsIGNhbmNlbGluZyBhIHJlcXVlc3QsXG4gICAqIOKApikuIFRoZSBydW50aW1lIGFscmVhZHkgcGF1c2VzIHRoZSBnYW1lIGFuZCBtdXRlcyBhdWRpbyB3aGVuIHRoZSBhZCBpcyBoaWRkZW4sXG4gICAqIHNvIG1vc3QgZ2FtZXMgcmVnaXN0ZXIgbm90aGluZyBoZXJlLlxuICAgKlxuICAgKiBSZWdpc3RlcmluZyBpcyBlbnRpcmVseSBvcHRpb25hbDogbmV2ZXIgcmVnaXN0ZXJpbmcgcnVucyBub3RoaW5nIGV4dHJhIGFuZFxuICAgKiBicmVha3Mgbm90aGluZyDigJQgdGhlIG5ldHdvcmsncyBjbG9zZSBzZXF1ZW5jZSBzdGlsbCBjb21wbGV0ZXMuIE91dHNpZGUgYVxuICAgKiBwbGF5YWJsZSwgb3Igb24gbmV0d29ya3Mgd2l0aG91dCB0aGlzIHNpZ25hbCwgdGhlIGNhbGxiYWNrIG5ldmVyIHJ1bnMuXG4gICAqL1xuICBnYW1lQ2xvc2UoY2I6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgaWYgKHR5cGVvZiBnLmdhbWVDbG9zZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZy5nYW1lQ2xvc2UoKCkgPT4ge1xuICAgICAgICBsb2coJ2dhbWVDbG9zZSByZWNlaXZlZDogcGxheWFibGUgY2xvc2luZycpXG4gICAgICAgIGNiKClcbiAgICAgIH0pXG4gICAgfVxuICB9LFxufVxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBQaHlzaWNzU3lzdGVtIH0gZnJvbSBcImNjXCI7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcyhcIlBoeXNpY3NEZWJ1Z1wiKVxyXG5leHBvcnQgY2xhc3MgUGh5c2ljc0RlYnVnIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICBzdGFydCgpIHtcclxuICAgIGNvbnNvbGUubG9nKFwiM0QgUGh5c2ljcyBlbmFibGVkOlwiLCBQaHlzaWNzU3lzdGVtLmluc3RhbmNlLmVuYWJsZSk7XHJcbiAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgRW51bSB9IGZyb20gJ2NjJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi9QbGFudFR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGFudCcpXHJcbmV4cG9ydCBjbGFzcyBQbGFudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUGxhbnRUeXBlKSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQuNC/INGA0LDRgdGC0LXQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudFR5cGU6IFBsYW50VHlwZSA9IFBsYW50VHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0YDQtdC80Y8g0LLQvtGB0YHRgtCw0L3QvtCy0LvQtdC90LjRjyDRgNCw0YHRgtC10L3QuNGPINCyINGB0LXQutGD0L3QtNCw0YUnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZ3Jvd3RoQ29vbGRvd246IG51bWJlciA9IDU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINCw0L3QuNC80LDRhtC40Lgg0YDQvtGB0YLQsCDQsiDRgdC10LrRg9C90LTQsNGFJyxcclxuICAgICAgICBtaW46IDAuMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGdyb3d0aER1cmF0aW9uOiBudW1iZXIgPSAwLjU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAnRWFzaW5nINCw0L3QuNC80LDRhtC40Lgg0YDQvtGB0YLQsCwg0L3QsNC/0YDQuNC80LXRgCBiYWNrT3V0INC40LvQuCBzaW5lT3V0JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZ3Jvd3RoRWFzaW5nOiBzdHJpbmcgPSAnYmFja091dCc7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINCw0L3QuNC80LDRhtC40Lgg0YHQsdC+0YDQsCDQsiDRgdC10LrRg9C90LTQsNGFJyxcclxuICAgICAgICBtaW46IDAuMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGhhcnZlc3REdXJhdGlvbjogbnVtYmVyID0gMC4yNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICdFYXNpbmcg0LDQvdC40LzQsNGG0LjQuCDRgdCx0L7RgNCwLCDQvdCw0L/RgNC40LzQtdGAIHNpbmVJbicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGhhcnZlc3RFYXNpbmc6IHN0cmluZyA9ICdzaW5lSW4nO1xyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgSVRyaWdnZXJFdmVudCwgQm94Q29sbGlkZXIsIE5vZGUsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBXb3JsZFN0b3JhZ2VWaWV3IH0gZnJvbSAnLi9Xb3JsZFN0b3JhZ2VWaWV3JztcclxuaW1wb3J0IHsgQ2FzaFJlZ2lzdGVyQ29tcG9uZW50IH0gZnJvbSAnLi9DYXNoUmVnaXN0ZXJDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbmludGVyZmFjZSBDb2xsZWN0b3JUcmFuc2ZlclN0YXRlIHtcclxuICAgIHRyYW5zZmVyQWNjdW11bGF0b3I6IG51bWJlcjtcclxuICAgIHJlcXVlc3RQZW5kaW5nOiBib29sZWFuO1xyXG59XHJcblxyXG5AY2NjbGFzcygnUGxhbnRTaG9wQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIFBsYW50U2hvcENvbXBvbmVudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0lURU1fU09MRCA9ICdpdGVtLXNvbGQnO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQbGFudFR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0YDQsNGB0YLQtdC90LjRjywg0LrQvtGC0L7RgNC+0LUg0L/RgNC40L3QuNC80LDQtdGCINC/0YDQuNC70LDQstC+0LonLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudFR5cGU6IFBsYW50VHlwZSA9IFBsYW50VHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQm94Q29sbGlkZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0YDQuNCz0LPQtdGA0L3QsNGPINC30L7QvdCwINC/0YDQuNC70LDQstC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LDRh9C4INGA0LXRgdGD0YDRgdC+0LIg0LIg0YHQtdC60YPQvdC00YMnLFxyXG4gICAgICAgIG1pbjogMC4xLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudHNQZXJTZWNvbmQ6IG51bWJlciA9IDI7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KLQvtGH0LrQsCwg0LrRg9C00LAg0L/RgNC40LvQtdGC0LDRjtGCINGA0LXRgdGD0YDRgdGLINC90LDQtCDQv9GA0LjQu9Cw0LLQutC+0LwnLFxyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZsaWdodFRhcmdldFBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0YDQtdGB0YPRgNGB0LAg0LIg0L/Rg9C70LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdSZXNvdXJjZVR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFdvcmxkU3RvcmFnZVZpZXcgfSlcclxuICAgIHB1YmxpYyBzdG9yYWdlVmlldzogV29ybGRTdG9yYWdlVmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IENhc2hSZWdpc3RlckNvbXBvbmVudCB9KVxyXG4gICAgcHVibGljIGNhc2hSZWdpc3RlcjogQ2FzaFJlZ2lzdGVyQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHVibGljIHN0b3JlZEFtb3VudDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGNvbGxlY3RvcnM6IE1hcDxDb2xsZWN0b3IsIENvbGxlY3RvclRyYW5zZmVyU3RhdGU+ID0gbmV3IE1hcCgpO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlciA9IHRoaXMuZ2V0Q29tcG9uZW50KEJveENvbGxpZGVyKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignUGxhbnRTaG9wQ29tcG9uZW50OiBUcmlnZ2VyIEJveENvbGxpZGVyINC+0YLRgdGD0YLRgdGC0LLRg9C10YInKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5vblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLm9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9uKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMub25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMub25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLmNsZWFyKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJTdGF5KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChDb2xsZWN0b3IpO1xyXG5cclxuICAgICAgICBpZiAoIWNvbGxlY3RvciB8fCAhY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9ycy5oYXMoY29sbGVjdG9yKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3RvcnMuc2V0KGNvbGxlY3Rvciwge1xyXG4gICAgICAgICAgICB0cmFuc2ZlckFjY3VtdWxhdG9yOiAwLFxyXG4gICAgICAgICAgICByZXF1ZXN0UGVuZGluZzogZmFsc2UsXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbUGxhbnRTaG9wXSBDb2xsZWN0b3IgZGV0ZWN0ZWQhJyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBvblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IgfHwgIWNvbGxlY3Rvci5lbmFibGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmNvbGxlY3RvcnMuaGFzKGNvbGxlY3RvcikpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLnNldChjb2xsZWN0b3IsIHtcclxuICAgICAgICAgICAgdHJhbnNmZXJBY2N1bXVsYXRvcjogMCxcclxuICAgICAgICAgICAgcmVxdWVzdFBlbmRpbmc6IGZhbHNlLFxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25UcmlnZ2VyRXhpdChldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLmRlbGV0ZShjb2xsZWN0b3IpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoZGVsdGFUaW1lOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBmb3IgKGNvbnN0IFtjb2xsZWN0b3IsIHN0YXRlXSBvZiB0aGlzLmNvbGxlY3RvcnMpIHtcclxuICAgICAgICAgICAgaWYgKCFjb2xsZWN0b3IuaXNWYWxpZCB8fCAhY29sbGVjdG9yLmVuYWJsZWQgfHwgIWNvbGxlY3Rvci5ub2RlLmFjdGl2ZUluSGllcmFyY2h5KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmNvbGxlY3RvcnMuZGVsZXRlKGNvbGxlY3Rvcik7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8g0J3QtSDQvtGC0L/RgNCw0LLQu9GP0LXQvCDQvdC+0LLRi9C5INC30LDQv9GA0L7RgSwg0L/QvtC60LAg0L/RgNC10LTRi9C00YPRidC40Lkg0L3QtSDQt9Cw0LLQtdGA0YjRkdC9LlxyXG4gICAgICAgICAgICBpZiAoc3RhdGUucmVxdWVzdFBlbmRpbmcpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBzdGF0ZS50cmFuc2ZlckFjY3VtdWxhdG9yICs9IHRoaXMucGxhbnRzUGVyU2Vjb25kICogZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgYW1vdW50VG9UcmFuc2ZlciA9IE1hdGguZmxvb3Ioc3RhdGUudHJhbnNmZXJBY2N1bXVsYXRvcik7XHJcblxyXG4gICAgICAgICAgICBpZiAoYW1vdW50VG9UcmFuc2ZlciA8PSAwKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgc3RhdGUucmVxdWVzdFBlbmRpbmcgPSB0cnVlO1xyXG5cclxuICAgICAgICAgICAgY29sbGVjdG9yLlRyeUdldEZyb21Db2xsZWN0b3IodGhpcy5wbGFudFR5cGUsIGFtb3VudFRvVHJhbnNmZXIsIChzdWNjZXNzOiBib29sZWFuKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10LwsINGH0YLQviDQutC+0LvQu9C10LrRgtC+0YAg0LLRgdGRINC10YnRkSDQt9Cw0YDQtdCz0LjRgdGC0YDQuNGA0L7QstCw0L0uXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5jb2xsZWN0b3JzLmdldChjb2xsZWN0b3IpICE9PSBzdGF0ZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBzdGF0ZS5yZXF1ZXN0UGVuZGluZyA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCV0YHQu9C4INGA0LXRgdGD0YDRgdC+0LIg0L3QtdC00L7RgdGC0LDRgtC+0YfQvdC+LCDRgdCx0YDQsNGB0YvQstCw0LXQvCDQvdCw0LrQvtC/0LjRgtC10LvRjC5cclxuICAgICAgICAgICAgICAgIGlmICghc3VjY2Vzcykge1xyXG4gICAgICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAvLyDQktGL0YfQuNGC0LDQtdC8INGC0L7Qu9GM0LrQviDRg9GB0L/QtdGI0L3QviDQv9C10YDQtdC00LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgPSBNYXRoLm1heChcclxuICAgICAgICAgICAgICAgICAgICAwLFxyXG4gICAgICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgLSBhbW91bnRUb1RyYW5zZmVyLFxyXG4gICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFtb3VudFRvVHJhbnNmZXI7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGF1bmNoUmVzb3VyY2UoY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGxhdW5jaFJlc291cmNlKHN0YXJ0UG9pbnQ6IE5vZGUgfCBudWxsKTogdm9pZCB7XHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70ZHRgiDQvdC1INC90LDRgdGC0YDQvtC10L0sINGA0LXRgdGD0YDRgSDQstGB0ZEg0YDQsNCy0L3QviDQvdC1INGC0LXRgNGP0LXRgtGB0Y8uXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAhc3RhcnRQb2ludCB8fFxyXG4gICAgICAgICAgICAhc3RhcnRQb2ludC5pc1ZhbGlkIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmZsaWdodFRhcmdldFBvaW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLmZsaWdodFRhcmdldFBvaW50LmlzVmFsaWRcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgdGhpcy5zdG9yZWRBbW91bnQrKztcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVTdG9yYWdlVmlldygpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZEFtb3VudCsrO1xyXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdSZXNvdXJjZVR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdCkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZEFtb3VudCsrO1xyXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbihzdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KHN0YXJ0UG9pbnQsIHRoaXMuZmxpZ2h0VGFyZ2V0UG9pbnQsICgpID0+IHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zdG9yZWRBbW91bnQrKztcclxuICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlU3RvcmFnZVZpZXcoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnN0b3JhZ2VWaWV3KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmFnZVZpZXcuU2V0VmFsdWUodGhpcy5zdG9yZWRBbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/Ri9GC0LDQtdGC0YHRjyDQt9Cw0LHRgNCw0YLRjCDQvtC00L3RgyDQtdC00LjQvdC40YbRgyDRgtC+0LLQsNGA0LAg0YEg0L/RgNC40LvQsNCy0LrQsC5cclxuICAgICAqINCS0L7Qt9Cy0YDQsNGJ0LDQtdGCIHRydWUsINC10YHQu9C4INGC0L7QstCw0YAg0YPRgdC/0LXRiNC90L4g0LfQsNCx0YDQsNC9LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgVHJ5VGFrZU9uZUZvckJ1eWVyKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICh0aGlzLnN0b3JlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkQW1vdW50LS07XHJcblxyXG4gICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcbn1cclxuIiwiZXhwb3J0IGVudW0gUGxhbnRUeXBlIHtcclxuICBGbG93ZXJzLFxyXG4gIE11c2hyb29tcyxcclxuICBCZXJyaWVzLFxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgVmVjMywgUXVhdCwgUmlnaWRCb2R5LCBFbnVtIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgRmllbGQgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvRmllbGQnO1xyXG5pbXBvcnQgeyBHYXJkZW5CZWQgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvR2FyZGVuQmVkJztcclxuaW1wb3J0IHsgRmllbGRTdG9yYWdlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL0ZpZWxkU3RvcmFnZSc7XHJcbmltcG9ydCB7IENvbGxlY3RvciB9IGZyb20gJy4uL0NvbGxlY3Rvcic7XHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGFudFdvcmtlcicpXHJcbmV4cG9ydCBjbGFzcyBQbGFudFdvcmtlciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBGaWVsZCwgdG9vbHRpcDogJ9Cf0L7Qu9C1LCDQvdCwINC60L7RgtC+0YDQvtC8INGA0LDQsdC+0YLQsNC10YIg0YHQvtGC0YDRg9C00L3QuNC6JyB9KVxyXG4gICAgcHVibGljIGZpZWxkOiBGaWVsZCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IENvbGxlY3RvciwgdG9vbHRpcDogJ9Ca0L7Qu9C70LXQutGC0L7RgCDRgdC+0YLRgNGD0LTQvdC40LrQsCcgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IEZpZWxkU3RvcmFnZSwgdG9vbHRpcDogJ9Ch0LrQu9Cw0LQg0LTQu9GPINGF0YDQsNC90LXQvdC40Y8g0YDQsNGB0YLQtdC90LjQuScgfSlcclxuICAgIHB1YmxpYyBmaWVsZFN0b3JhZ2U6IEZpZWxkU3RvcmFnZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFJpZ2lkQm9keSwgdG9vbHRpcDogJ0tpbmVtYXRpYyBSaWdpZGJvZHkg0YHQvtGC0YDRg9C00L3QuNC60LAnIH0pXHJcbiAgICBwdWJsaWMgcmlnaWRCb2R5OiBSaWdpZEJvZHkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LLQuNC20LXQvdC40Y8nIH0pXHJcbiAgICBwdWJsaWMgbW92ZVNwZWVkID0gNTtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C+0LLQvtGA0L7RgtCwINCyINCz0YDQsNC00YPRgdCw0YUg0LIg0YHQtdC60YPQvdC00YMnIH0pXHJcbiAgICBwdWJsaWMgcm90YXRpb25TcGVlZCA9IDcyMDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LDRgdGC0LXQvdC40LknIH0pXHJcbiAgICBwdWJsaWMgbWF4UGxhbnRzID0gMTA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JjQvdGC0LXRgNCy0LDQuyDQv9C+0LLRgtC+0YDQvdC+0LPQviDQv9C+0LjRgdC60LAg0LPQvtGC0L7QstGL0YUg0YDQsNGB0YLQtdC90LjQuScsXHJcbiAgICAgICAgbWluOiAwLjEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHNlYXJjaEludGVydmFsID0gMTtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBOb2RlLCB0b29sdGlwOiAn0KLQvtGH0LrQsCDQstGF0L7QtNCwINC90LAg0L/QvtC70LUnIH0pXHJcbiAgICBwdWJsaWMgZmllbGRFbnRyeVBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LIg0L/Rg9C70LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdPYmplY3RUeXBlOiBQb29sSXRlbVR5cGUgPSBQb29sSXRlbVR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBFbnVtKFBsYW50VHlwZSksIHRvb2x0aXA6ICfQotC40L8g0YDQsNGB0YLQtdC90LjRjywg0LrQvtGC0L7RgNC+0LUg0YHQvtCx0LjRgNCw0LXRgiDRgdC+0YLRgNGD0LTQvdC40LonIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRUeXBlOiBQbGFudFR5cGUgPSBQbGFudFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBwcml2YXRlIHN0b3JlZFBsYW50cyA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBvbk1vdmVDb21wbGV0ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50R2FyZGVuQmVkOiBHYXJkZW5CZWQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHNlYXJjaFRpbWVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IG1vdmVtZW50RGlyZWN0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgY3VycmVudFBvc2l0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgbmV4dFBvc2l0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgdGFyZ2V0Um90YXRpb24gPSBuZXcgUXVhdCgpO1xyXG5cclxuICAgIHByaXZhdGUgaW5pdGlhbFdvcmxkWSA9IDA7XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaW5pdGlhbFdvcmxkWSA9IHRoaXMubm9kZS53b3JsZFBvc2l0aW9uLnk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmNvbGxlY3Rvcikge1xyXG4gICAgICAgICAgICB0aGlzLmNvbGxlY3Rvci5hY2NlcHRlZFBsYW50VHlwZSA9IHRoaXMucGxhbnRUeXBlO1xyXG4gICAgICAgICAgICB0aGlzLmNvbGxlY3Rvci5lbmFibGVkID0gdHJ1ZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5yaWdpZEJvZHkpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBSaWdpZGJvZHkgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGFudFdvcmtlcl0gQ29sbGVjdG9yIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLmZpZWxkKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGFudFdvcmtlcl0gRmllbGQgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRFbnRyeVBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGFudFdvcmtlcl0gRmllbGQgZW50cnkgcG9pbnQgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLkdvVG9GaWVsZEVudHJ5KCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRHYXJkZW5CZWQgJiYgIXRoaXMuY3VycmVudEdhcmRlbkJlZC5Jc1JlYWR5Rm9ySGFydmVzdCkge1xyXG4gICAgICAgICAgICB0aGlzLkNhbmNlbEN1cnJlbnRUYXJnZXQoKTtcclxuICAgICAgICAgICAgdGhpcy5GaW5kTmV4dEdhcmRlbkJlZCgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMudGFyZ2V0UG9zaXRpb24pIHtcclxuICAgICAgICAgICAgdGhpcy5VcGRhdGVNb3ZlbWVudChkZWx0YVRpbWUpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudEdhcmRlbkJlZCkge1xyXG4gICAgICAgICAgICB0aGlzLnNlYXJjaFRpbWVyIC09IGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLnNlYXJjaFRpbWVyIDw9IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuRmluZE5leHRHYXJkZW5CZWQoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0LXRgNC10LzQtdGJ0LDQtdGCINGB0L7RgtGA0YPQtNC90LjQutCwINC6INGD0LrQsNC30LDQvdC90L7QuSDQvNC40YDQvtCy0L7QuSDQv9C+0LfQuNGG0LjQuC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBNb3ZlVG8odGFyZ2V0UG9zaXRpb246IFZlYzMsIG9uQ29tcGxldGU/OiAoKSA9PiB2b2lkKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy50YXJnZXRQb3NpdGlvbiA9IG5ldyBWZWMzKHRhcmdldFBvc2l0aW9uLngsIHRoaXMuaW5pdGlhbFdvcmxkWSwgdGFyZ2V0UG9zaXRpb24ueik7XHJcblxyXG4gICAgICAgIHRoaXMub25Nb3ZlQ29tcGxldGUgPSBvbkNvbXBsZXRlID8/IG51bGw7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBHb1RvRmllbGRFbnRyeShvbkNvbXBsZXRlPzogKCkgPT4gdm9pZCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZEVudHJ5UG9pbnQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8oXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRFbnRyeVBvaW50LndvcmxkUG9zaXRpb24sXHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUgPz8gKCgpID0+IHRoaXMuRmluZE5leHRHYXJkZW5CZWQoKSksXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCY0YnQtdGCINCx0LvQuNC20LDQudGI0YPRjiDQs9GA0Y/QtNC60YMg0YEg0LPQvtGC0L7QstGL0Lwg0YDQsNGB0YLQtdC90LjQtdC8LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIEZpbmROZWFyZXN0UmVhZHlHYXJkZW5CZWQoKTogR2FyZGVuQmVkIHwgbnVsbCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmZpZWxkKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IG5lYXJlc3RCZWQ6IEdhcmRlbkJlZCB8IG51bGwgPSBudWxsO1xyXG4gICAgICAgIGxldCBuZWFyZXN0RGlzdGFuY2UgPSBJbmZpbml0eTtcclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBnYXJkZW5CZWQgb2YgdGhpcy5maWVsZC5nYXJkZW5CZWRzKSB7XHJcbiAgICAgICAgICAgIGlmICghZ2FyZGVuQmVkIHx8ICFnYXJkZW5CZWQuaXNWYWxpZCB8fCAhZ2FyZGVuQmVkLklzUmVhZHlGb3JIYXJ2ZXN0KSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBWZWMzLmRpc3RhbmNlKHRoaXMubm9kZS53b3JsZFBvc2l0aW9uLCBnYXJkZW5CZWQubm9kZS53b3JsZFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChkaXN0YW5jZSA8IG5lYXJlc3REaXN0YW5jZSkge1xyXG4gICAgICAgICAgICAgICAgbmVhcmVzdERpc3RhbmNlID0gZGlzdGFuY2U7XHJcbiAgICAgICAgICAgICAgICBuZWFyZXN0QmVkID0gZ2FyZGVuQmVkO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gbmVhcmVzdEJlZDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCS0YvQsdC40YDQsNC10YIg0LHQu9C40LbQsNC50YjRg9GOINC00L7RgdGC0YPQv9C90YPRjiDQs9GA0Y/QtNC60YMg0Lgg0L7RgtC/0YDQsNCy0LvRj9C10YIg0YHQvtGC0YDRg9C00L3QuNC60LAg0Log0L3QtdC5LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIEZpbmROZXh0R2FyZGVuQmVkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZCB8fCAhdGhpcy5jb2xsZWN0b3IgfHwgIXRoaXMuY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZ2FyZGVuQmVkID0gdGhpcy5GaW5kTmVhcmVzdFJlYWR5R2FyZGVuQmVkKCk7XHJcblxyXG4gICAgICAgIGlmICghZ2FyZGVuQmVkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24gPSBudWxsO1xyXG4gICAgICAgICAgICB0aGlzLm9uTW92ZUNvbXBsZXRlID0gbnVsbDtcclxuICAgICAgICAgICAgdGhpcy5zZWFyY2hUaW1lciA9IHRoaXMuc2VhcmNoSW50ZXJ2YWw7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IGdhcmRlbkJlZDtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8oZ2FyZGVuQmVkLm5vZGUud29ybGRQb3NpdGlvbiwgKCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLk9uQXJyaXZlZEF0R2FyZGVuQmVkKGdhcmRlbkJlZCk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9GA0L7QstC10YDRj9C10YIg0LPQvtGC0L7QstC90L7RgdGC0Ywg0LPRgNGP0LTQutC4INC/0L7RgdC70LUg0L/RgNC40LHRi9GC0LjRjyDRgdC+0YLRgNGD0LTQvdC40LrQsC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPbkFycml2ZWRBdEdhcmRlbkJlZChnYXJkZW5CZWQ6IEdhcmRlbkJlZCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgIWdhcmRlbkJlZC5pc1ZhbGlkIHx8XHJcbiAgICAgICAgICAgICFnYXJkZW5CZWQuSXNSZWFkeUZvckhhcnZlc3QgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdG9yIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rvci5lbmFibGVkXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMuc2VhcmNoVGltZXIgPSAwO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQl9Cw0L/Rg9GB0LrQsNC10Lwg0YHQsdC+0YAg0YDQsNGB0YLQtdC90LjRjy5cclxuICAgICAgICBnYXJkZW5CZWQuQ29sbGVjdFBsYW50KHRoaXMuY29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0YDQsNGB0YLQtdC90LjQtSDQsdC+0LvRjNGI0LUg0L3QtSDQs9C+0YLQvtCy0L4sINGB0LHQvtGAINC90LDRh9Cw0LvRgdGPLlxyXG4gICAgICAgIGlmICghZ2FyZGVuQmVkLklzUmVhZHlGb3JIYXJ2ZXN0KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCd0LAg0YHQu9GD0YfQsNC5LCDQtdGB0LvQuCDRgdCx0L7RgCDQvdC1INC90LDRh9Cw0LvRgdGPLlxyXG4gICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5zZWFyY2hUaW1lciA9IHRoaXMuc2VhcmNoSW50ZXJ2YWw7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQodCx0YDQsNGB0YvQstCw0LXRgiDRgtC10LrRg9GJ0YPRjiDRhtC10LvRjCwg0LXRgdC70Lgg0YDQsNGB0YLQtdC90LjQtSDQsdGL0LvQviDRgdC+0LHRgNCw0L3QviDQtNGA0YPQs9C40Lwg0YHQsdC+0YDRidC40LrQvtC8LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENhbmNlbEN1cnJlbnRUYXJnZXQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbnVsbDtcclxuICAgICAgICB0aGlzLm9uTW92ZUNvbXBsZXRlID0gbnVsbDtcclxuICAgICAgICB0aGlzLnNlYXJjaFRpbWVyID0gMDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHQvdC+0LLQu9GP0LXRgiDQtNCy0LjQttC10L3QuNC1INC4INC/0L7QstC+0YDQvtGCINGB0L7RgtGA0YPQtNC90LjQutCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5nZXRXb3JsZFBvc2l0aW9uKHRoaXMuY3VycmVudFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgdGhpcy5tb3ZlbWVudERpcmVjdGlvbi5zZXQoXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueCAtIHRoaXMuY3VycmVudFBvc2l0aW9uLngsXHJcbiAgICAgICAgICAgIDAsXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueiAtIHRoaXMuY3VycmVudFBvc2l0aW9uLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSB0aGlzLm1vdmVtZW50RGlyZWN0aW9uLmxlbmd0aCgpO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gMC4wNSkge1xyXG4gICAgICAgICAgICB0aGlzLkZpbmlzaE1vdmVtZW50KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQvtGCINCyINC90LDQv9GA0LDQstC70LXQvdC40Lgg0LTQstC40LbQtdC90LjRjy5cclxuICAgICAgICBjb25zdCB0YXJnZXRZYXcgPVxyXG4gICAgICAgICAgICAoTWF0aC5hdGFuMih0aGlzLm1vdmVtZW50RGlyZWN0aW9uLngsIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ueikgKiAxODApIC8gTWF0aC5QSTtcclxuXHJcbiAgICAgICAgY29uc3QgY3VycmVudEV1bGVyID0gdGhpcy5ub2RlLmV1bGVyQW5nbGVzO1xyXG5cclxuICAgICAgICBsZXQgYW5nbGVEaWZmZXJlbmNlID0gdGFyZ2V0WWF3IC0gY3VycmVudEV1bGVyLnk7XHJcblxyXG4gICAgICAgIHdoaWxlIChhbmdsZURpZmZlcmVuY2UgPiAxODApIHtcclxuICAgICAgICAgICAgYW5nbGVEaWZmZXJlbmNlIC09IDM2MDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHdoaWxlIChhbmdsZURpZmZlcmVuY2UgPCAtMTgwKSB7XHJcbiAgICAgICAgICAgIGFuZ2xlRGlmZmVyZW5jZSArPSAzNjA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByb3RhdGlvblN0ZXAgPSB0aGlzLnJvdGF0aW9uU3BlZWQgKiBkZWx0YVRpbWU7XHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25EZWx0YSA9IE1hdGgubWF4KC1yb3RhdGlvblN0ZXAsIE1hdGgubWluKHJvdGF0aW9uU3RlcCwgYW5nbGVEaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcihcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLngsXHJcbiAgICAgICAgICAgIGN1cnJlbnRFdWxlci55ICsgcm90YXRpb25EZWx0YSxcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXQvNC10YnQtdC90LjQtSDQv9C+INCz0L7RgNC40LfQvtC90YLQsNC70YzQvdC+0Lkg0L/Qu9C+0YHQutC+0YHRgtC4LlxyXG4gICAgICAgIGNvbnN0IG1vdmVEaXN0YW5jZSA9IE1hdGgubWluKHRoaXMubW92ZVNwZWVkICogZGVsdGFUaW1lLCBkaXN0YW5jZSk7XHJcblxyXG4gICAgICAgIFZlYzMuc2NhbGVBbmRBZGQoXHJcbiAgICAgICAgICAgIHRoaXMubmV4dFBvc2l0aW9uLFxyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRQb3NpdGlvbixcclxuICAgICAgICAgICAgdGhpcy5tb3ZlbWVudERpcmVjdGlvbixcclxuICAgICAgICAgICAgbW92ZURpc3RhbmNlLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMubmV4dFBvc2l0aW9uKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQstC10YDRiNCw0LXRgiDRgtC10LrRg9GJ0LXQtSDQv9C10YDQtdC80LXRidC10L3QuNC1LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIEZpbmlzaE1vdmVtZW50KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRQb3NpdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRQb3NpdGlvbiA9IG51bGw7XHJcblxyXG4gICAgICAgIGNvbnN0IGNhbGxiYWNrID0gdGhpcy5vbk1vdmVDb21wbGV0ZTtcclxuICAgICAgICB0aGlzLm9uTW92ZUNvbXBsZXRlID0gbnVsbDtcclxuXHJcbiAgICAgICAgY2FsbGJhY2s/LigpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7QsdGA0LDQsdCw0YLRi9Cy0LDQtdGCINC/0L7Qu9GD0YfQtdC90LjQtSDRgNCw0YHRgtC10L3QuNC5INC+0YIgQ29sbGVjdG9yLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE9uUmVzb3VyY2VzQ29sbGVjdGVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChwbGFudFR5cGUgIT09IHRoaXMucGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzICs9IGFtb3VudDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmVkUGxhbnRzID49IHRoaXMubWF4UGxhbnRzKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yIS5lbmFibGVkID0gZmFsc2U7XHJcblxyXG4gICAgICAgICAgICB0aGlzLkNhbmNlbEN1cnJlbnRUYXJnZXQoKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbUGxhbnRXb3JrZXJdIEludmVudG9yeSBpcyBmdWxsISBSZXR1cm5pbmcgdG8gc3RvcmFnZS4nKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuR29Ub0ZpZWxkRW50cnkoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5Hb1RvU3RvcmFnZSgpO1xyXG4gICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0L7RgdC70LUg0L/QvtC70YPRh9C10L3QuNGPINGA0LDRgdGC0LXQvdC40Y8g0LjRidC10Lwg0YHQu9C10LTRg9GO0YnRg9GOINCz0YDRj9C00LrRgy5cclxuICAgICAgICB0aGlzLmN1cnJlbnRHYXJkZW5CZWQgPSBudWxsO1xyXG4gICAgICAgIHRoaXMuRmluZE5leHRHYXJkZW5CZWQoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEdvVG9TdG9yYWdlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZFN0b3JhZ2UpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBGaWVsZFN0b3JhZ2UgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLk1vdmVUbyh0aGlzLmZpZWxkU3RvcmFnZS5ub2RlLndvcmxkUG9zaXRpb24sICgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5TdGFzaFBsYW50cygpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3Rhc2hQbGFudHMoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZFBsYW50cyA8PSAwIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmZpZWxkU3RvcmFnZSB8fFxyXG4gICAgICAgICAgICAhdGhpcy5jb2xsZWN0b3IgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5maWVsZFN0b3JhZ2UuY29sbGVjdGlvblBvaW50XHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGFudFdvcmtlcl0gQ2Fubm90IHN0YXNoIHBsYW50cy4gQ2hlY2sgcmVmZXJlbmNlcyEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3Qgc2NlbmUgPSB0aGlzLm5vZGUuc2NlbmU7XHJcblxyXG4gICAgICAgIGlmICghc2NlbmUpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBTY2VuZSBub3QgZm91bmQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdPYmplY3RUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFmbHlpbmdPYmplY3QpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBDYW5ub3QgZ2V0IGZseWluZyBvYmplY3QgZnJvbSBwb29sIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBhbW91bnQgPSB0aGlzLnN0b3JlZFBsYW50cztcclxuICAgICAgICBjb25zdCBmbHlpbmdOb2RlID0gZmx5aW5nT2JqZWN0Lm5vZGU7XHJcblxyXG4gICAgICAgIGZseWluZ05vZGUuc2V0UGFyZW50KHNjZW5lKTtcclxuICAgICAgICBmbHlpbmdOb2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy5jb2xsZWN0b3IuY29sbGVjdGlvblBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KFxyXG4gICAgICAgICAgICB0aGlzLmNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQsXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRTdG9yYWdlLmNvbGxlY3Rpb25Qb2ludCxcclxuICAgICAgICAgICAgKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLmZpZWxkU3RvcmFnZSB8fCAhdGhpcy5maWVsZFN0b3JhZ2UuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICB0aGlzLmZpZWxkU3RvcmFnZS5TdGFzaChhbW91bnQpO1xyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzID0gMDtcclxuXHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnW1BsYW50V29ya2VyXSBQbGFudHMgc3VjY2Vzc2Z1bGx5IHN0YXNoZWQhJyk7XHJcblxyXG4gICAgICAgICAgICAgICAgdGhpcy5Hb1RvRmllbGRFbnRyeSgoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9yICYmIHRoaXMuY29sbGVjdG9yLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jb2xsZWN0b3IuZW5hYmxlZCA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICB0aGlzLkZpbmROZXh0R2FyZGVuQmVkKCk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICApO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkVuYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9DT0xMRUNURUQsIHRoaXMuT25SZXNvdXJjZXNDb2xsZWN0ZWQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoQ29sbGVjdG9yLkVWRU5UX0NPTExFQ1RFRCwgdGhpcy5PblJlc291cmNlc0NvbGxlY3RlZCwgdGhpcyk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgSVBsYXlhYmxlQW5hbHl0aWNzIH0gZnJvbSAnLi9JUGxheWFibGVBbmFseXRpY3MnO1xyXG5cclxuZXhwb3J0IGNsYXNzIFBsYXlhYmxlQW5hbHl0aWNzIHtcclxuICAgIHByaXZhdGUgc3RhdGljIGluc3RhbmNlOiBJUGxheWFibGVBbmFseXRpY3MgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHN0YXRpYyBzZXNzaW9uU3RhcnRUaW1lOiBudW1iZXIgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgc3RhdGljIGluc3RhbGxCdXR0b25DbGlja2VkID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyBJbml0aWFsaXplKGFuYWx5dGljczogSVBsYXlhYmxlQW5hbHl0aWNzKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5pbnN0YW5jZSA9IGFuYWx5dGljcztcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIFN0YXJ0U2Vzc2lvbigpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnNlc3Npb25TdGFydFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcclxuICAgICAgICB0aGlzLmluc3RhbGxCdXR0b25DbGlja2VkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuVHJhY2tFdmVudCgnZ2FtZV9zdGFydGVkJyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyBUcmFja0V2ZW50KFxyXG4gICAgICAgIGV2ZW50TmFtZTogc3RyaW5nLFxyXG4gICAgICAgIHBhcmFtZXRlcnM/OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBudW1iZXIgfCBib29sZWFuPixcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pbnN0YW5jZSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ1tQbGF5YWJsZUFuYWx5dGljc10gQW5hbHl0aWNzIGlzIG5vdCBpbml0aWFsaXplZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pbnN0YW5jZS5UcmFja0V2ZW50KGV2ZW50TmFtZSwgcGFyYW1ldGVycyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyBUcmFja0luc3RhbGxCdXR0b25DbGljaygpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pbnN0YWxsQnV0dG9uQ2xpY2tlZCkgcmV0dXJuO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zZXNzaW9uU3RhcnRUaW1lID09PSBudWxsKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignW1BsYXlhYmxlQW5hbHl0aWNzXSBTZXNzaW9uIGhhcyBub3QgYmVlbiBzdGFydGVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmluc3RhbGxCdXR0b25DbGlja2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc3QgZHVyYXRpb24gPSBNYXRoLnJvdW5kKChwZXJmb3JtYW5jZS5ub3coKSAtIHRoaXMuc2Vzc2lvblN0YXJ0VGltZSkgLyAxMDAwKTtcclxuXHJcbiAgICAgICAgdGhpcy5UcmFja0V2ZW50KCdpbnN0YWxsX2J1dHRvbl9jbGlja2VkJywge1xyXG4gICAgICAgICAgICBkdXJhdGlvbixcclxuICAgICAgICB9KTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIFBhcnRpY2xlU3lzdGVtIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyTW92ZW1lbnRDb21wb25lbnQgfSBmcm9tICcuL1BsYXllck1vdmVtZW50Q29tcG9uZW50JztcclxuaW1wb3J0IHsgQmFja3BhY2tDb21wb25lbnQgfSBmcm9tICcuL0JhY2twYWNrQ29tcG9uZW50JztcclxuaW1wb3J0IHsgUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IH0gZnJvbSAnLi9QbGF5ZXJBbmltYXRpb25Db21wb25lbnQnO1xyXG5pbXBvcnQgeyBQbGF5ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyU3RhdGUnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvUGxhbnRUeXBlJztcclxuaW1wb3J0IHsgUGxheWVyQ2hhcmFjdGVyU3RhdGUgfSBmcm9tICcuL1BsYXllckNoYXJhY3RlclN0YXRlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnUGxheWVyJylcclxuZXhwb3J0IGNsYXNzIFBsYXllciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllckFuaW1hdGlvbkNvbXBvbmVudCxcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC80L/QvtC90LXQvdGCINCw0L3QuNC80LDRhtC40Lkg0LzRg9C20YHQutC+0LPQviDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBDaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI6IFBsYXllckFuaW1hdGlvbkNvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50LFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC+0LzQv9C+0L3QtdC90YIg0LDQvdC40LzQsNGG0LjQuSDQttC10L3RgdC60L7Qs9C+INC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIENoYXJhY3RlckdpcmxBbmltYXRpb25QbGF5ZXI6IFBsYXllckFuaW1hdGlvbkNvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQ29sbGVjdG9yLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC+0LvQu9C10LrRgtC+0YAg0YDQtdGB0YPRgNGB0L7QsiDQuNCz0YDQvtC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Cc0LjQvdC40LzQsNC70YzQvdCw0Y8g0YHQutC+0YDQvtGB0YLRjCDQtNC70Y8g0L/QtdGA0LXQutC70Y7Rh9C10L3QuNGPINCyINGB0L7RgdGC0L7Rj9C90LjQtSDRhdC+0LTRjNCx0YsnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgbWluV2Fsa1NwZWVkOiBudW1iZXIgPSAwLjE7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQYXJ0aWNsZVN5c3RlbSxcclxuICAgICAgICB0b29sdGlwOiAn0K3RhNGE0LXQutGCINGH0LDRgdGC0LjRhiDQv9GA0Lgg0L/QtdGA0LXQutC70Y7Rh9C10L3QuNC4INC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNoYXJhY3RlclN3YXBQYXJ0aWNsZTogUGFydGljbGVTeXN0ZW0gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIG1vdmVtZW50OiBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBiYWNrcGFja0NvbXBvbmVudDogQmFja3BhY2tDb21wb25lbnQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRDaGFyYWN0ZXJBbmltYXRpb25QbGF5ZXI6IFBsYXllckFuaW1hdGlvbkNvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgY3VycmVudFN0YXRlOiBQbGF5ZXJTdGF0ZSA9IFBsYXllclN0YXRlLlN0YXk7XHJcblxyXG4gICAgcHJpdmF0ZSBjaGFyYWN0ZXJTdGF0ZTogUGxheWVyQ2hhcmFjdGVyU3RhdGUgPSBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZS5DaGFyYWN0ZXIxO1xyXG5cclxuICAgIHB1YmxpYyBnZXQgQ2hhcmFjdGVyU3RhdGUoKTogUGxheWVyQ2hhcmFjdGVyU3RhdGUge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmNoYXJhY3RlclN0YXRlO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBTd2FwQ2hhcmFjdGVyKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY2hhcmFjdGVyU3RhdGUgPVxyXG4gICAgICAgICAgICB0aGlzLmNoYXJhY3RlclN0YXRlID09PSBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZS5DaGFyYWN0ZXIxXHJcbiAgICAgICAgICAgICAgICA/IFBsYXllckNoYXJhY3RlclN0YXRlLkNoYXJhY3RlcjJcclxuICAgICAgICAgICAgICAgIDogUGxheWVyQ2hhcmFjdGVyU3RhdGUuQ2hhcmFjdGVyMTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY2hhcmFjdGVyU3RhdGUgPT09IFBsYXllckNoYXJhY3RlclN0YXRlLkNoYXJhY3RlcjEpIHtcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyID0gdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI7XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI/Lm5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyPy5ub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyID0gdGhpcy5DaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyO1xyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllcj8ubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkNoYXJhY3RlckdpcmxBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI/Lm5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyPy5TZXRTdGF0ZSh0aGlzLmN1cnJlbnRTdGF0ZSk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmNoYXJhY3RlclN3YXBQYXJ0aWNsZSAmJiB0aGlzLmNoYXJhY3RlclN3YXBQYXJ0aWNsZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY2hhcmFjdGVyU3dhcFBhcnRpY2xlLnN0b3AoKTtcclxuICAgICAgICAgICAgdGhpcy5jaGFyYWN0ZXJTd2FwUGFydGljbGUuY2xlYXIoKTtcclxuICAgICAgICAgICAgdGhpcy5jaGFyYWN0ZXJTd2FwUGFydGljbGUucGxheSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coYFtQbGF5ZXJdIENoYXJhY3RlciBzd2l0Y2hlZCB0bzogJHtQbGF5ZXJDaGFyYWN0ZXJTdGF0ZVt0aGlzLmNoYXJhY3RlclN0YXRlXX1gKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMubW92ZW1lbnQgPSB0aGlzLmdldENvbXBvbmVudChQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCk7XHJcbiAgICAgICAgdGhpcy5iYWNrcGFja0NvbXBvbmVudCA9IHRoaXMuZ2V0Q29tcG9uZW50KEJhY2twYWNrQ29tcG9uZW50KTtcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLm1vdmVtZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJdIFBsYXllck1vdmVtZW50Q29tcG9uZW50INC90LUg0L3QsNC50LTQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrQ29tcG9uZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJdIEJhY2twYWNrQ29tcG9uZW50INC90LUg0L3QsNC50LTQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLkNoYXJhY3RlckJveUFuaW1hdGlvblBsYXllcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxheWVyXSBDaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIg0L3QtSDQvdCw0LfQvdCw0YfQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLkNoYXJhY3RlckdpcmxBbmltYXRpb25QbGF5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYXllcl0gQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllciDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmN1cnJlbnRDaGFyYWN0ZXJBbmltYXRpb25QbGF5ZXIgPSB0aGlzLkNoYXJhY3RlckJveUFuaW1hdGlvblBsYXllcjtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyQm95QW5pbWF0aW9uUGxheWVyPy5ub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllcj8ubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5TZXRTdGF0ZShQbGF5ZXJTdGF0ZS5TdGF5KTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5tb3ZlbWVudCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBuZXdTdGF0ZSA9XHJcbiAgICAgICAgICAgIHRoaXMubW92ZW1lbnQuY3VycmVudFNwZWVkID4gdGhpcy5taW5XYWxrU3BlZWQgPyBQbGF5ZXJTdGF0ZS5XYWxrIDogUGxheWVyU3RhdGUuU3RheTtcclxuXHJcbiAgICAgICAgaWYgKG5ld1N0YXRlICE9PSB0aGlzLmN1cnJlbnRTdGF0ZSkge1xyXG4gICAgICAgICAgICB0aGlzLlNldFN0YXRlKG5ld1N0YXRlKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTZXRTdGF0ZShzdGF0ZTogUGxheWVyU3RhdGUpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmN1cnJlbnRTdGF0ZSA9IHN0YXRlO1xyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRDaGFyYWN0ZXJBbmltYXRpb25QbGF5ZXI/LlNldFN0YXRlKHN0YXRlKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0IGJhY2twYWNrKCk6IEJhY2twYWNrQ29tcG9uZW50IHwgbnVsbCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuYmFja3BhY2tDb21wb25lbnQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGdldCBtb3ZlbWVudENvbXBvbmVudCgpOiBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCB8IG51bGwge1xyXG4gICAgICAgIHJldHVybiB0aGlzLm1vdmVtZW50O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgc3RhdGUoKTogUGxheWVyU3RhdGUge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmN1cnJlbnRTdGF0ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVELCB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkLCB0aGlzKTtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9HRVRfUkVRVUVTVCwgdGhpcy5PbkdldFJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9DQVBBQ0lUWV9SRVFVRVNULCB0aGlzLk9uQ2FwYWNpdHlSZXF1ZXN0LCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQ29sbGVjdG9yLkVWRU5UX0NPTExFQ1RFRF9SRVNFUlZFRCxcclxuICAgICAgICAgICAgdGhpcy5PblJlc2VydmVkUmVzb3VyY2VzQ29sbGVjdGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oXHJcbiAgICAgICAgICAgIENvbGxlY3Rvci5FVkVOVF9SRUxFQVNFX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHksXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKENvbGxlY3Rvci5FVkVOVF9DT0xMRUNURUQsIHRoaXMuT25SZXNvdXJjZXNDb2xsZWN0ZWQsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKENvbGxlY3Rvci5FVkVOVF9HRVRfUkVRVUVTVCwgdGhpcy5PbkdldFJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCwgdGhpcy5PbkNhcGFjaXR5UmVxdWVzdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzZXJ2ZWRSZXNvdXJjZXNDb2xsZWN0ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgIENvbGxlY3Rvci5FVkVOVF9SRUxFQVNFX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHksXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uUmVzb3VyY2VzQ29sbGVjdGVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2s/LmFkZFBsYW50KHBsYW50VHlwZSwgYW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uQ2FwYWNpdHlSZXF1ZXN0KFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRUeXBlLFxyXG4gICAgICAgIGFtb3VudDogbnVtYmVyLFxyXG4gICAgICAgIG9uQ29tcGxldGU6IChyZXNlcnZlZEFtb3VudDogbnVtYmVyKSA9PiB2b2lkLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrQ29tcG9uZW50IHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoMCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlc2VydmVkQW1vdW50ID0gdGhpcy5iYWNrcGFja0NvbXBvbmVudC5UcnlSZXNlcnZlQ2FwYWNpdHkoYW1vdW50KTtcclxuXHJcbiAgICAgICAgb25Db21wbGV0ZShyZXNlcnZlZEFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblJlc2VydmVkUmVzb3VyY2VzQ29sbGVjdGVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2tDb21wb25lbnQ/LkFkZFJlc2VydmVkUGxhbnQocGxhbnRUeXBlLCBhbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25SZWxlYXNlUmVzZXJ2ZWRDYXBhY2l0eShhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2tDb21wb25lbnQ/LlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KGFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkdldFJlcXVlc3QoXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFR5cGUsXHJcbiAgICAgICAgYW1vdW50OiBudW1iZXIsXHJcbiAgICAgICAgb25Db21wbGV0ZTogKHN1Y2Nlc3M6IGJvb2xlYW4pID0+IHZvaWQsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYmFja3BhY2tDb21wb25lbnQgfHwgYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuYmFja3BhY2tDb21wb25lbnQuZ2V0UGxhbnRDb3VudChwbGFudFR5cGUpIDwgYW1vdW50KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlbW92ZWRBbW91bnQgPSB0aGlzLmJhY2twYWNrQ29tcG9uZW50LnJlbW92ZVBsYW50KHBsYW50VHlwZSwgYW1vdW50KTtcclxuXHJcbiAgICAgICAgb25Db21wbGV0ZShyZW1vdmVkQW1vdW50ID09PSBhbW91bnQpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgU2tlbGV0YWxBbmltYXRpb24sIEFuaW1hdGlvbkNsaXAgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyU3RhdGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eTogY2NQcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGF5ZXJBbmltYXRpb25Db21wb25lbnQnKVxyXG5leHBvcnQgY2xhc3MgUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBjY1Byb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTa2VsZXRhbEFuaW1hdGlvbixcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC80L/QvtC90LXQvdGCINGB0LrQtdC70LXRgtC90L7QuSDQsNC90LjQvNCw0YbQuNC4INC80L7QtNC10LvQuCDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBza2VsZXRhbEFuaW1hdGlvbjogU2tlbGV0YWxBbmltYXRpb24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAY2NQcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQW5pbWF0aW9uQ2xpcCxcclxuICAgICAgICB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDRgdC+0YHRgtC+0Y/QvdC40Y8g0L/QvtC60L7RjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0YXlBbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAY2NQcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQW5pbWF0aW9uQ2xpcCxcclxuICAgICAgICB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDRhdC+0LTRjNCx0YsnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB3YWxrQW5pbWF0aW9uOiBBbmltYXRpb25DbGlwIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQGNjUHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEFuaW1hdGlvbkNsaXAsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CQ0L3QuNC80LDRhtC40Y8g0YHQsdC+0YDQsCDRgNC10YHRg9GA0YHQvtCyJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgY29sbGVjdEFuaW1hdGlvbjogQW5pbWF0aW9uQ2xpcCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBjY1Byb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINC/0LvQsNCy0L3QvtCz0L4g0L/QtdGA0LXRhdC+0LTQsCDQvNC10LbQtNGDINCw0L3QuNC80LDRhtC40Y/QvNC4JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNyb3NzRmFkZUR1cmF0aW9uOiBudW1iZXIgPSAwLjI7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50U3RhdGU6IFBsYXllclN0YXRlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50XSBTa2VsZXRhbEFuaW1hdGlvbiDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCU0L7QsdCw0LLQu9GP0LXQvCDQutC70LjQv9GLINCyIFNrZWxldGFsQW5pbWF0aW9uLCDQtdGB0LvQuCDQuNGFINGC0LDQvCDQtdGJ0ZEg0L3QtdGCLlxyXG4gICAgICAgIHRoaXMuUmVnaXN0ZXJBbmltYXRpb24odGhpcy5zdGF5QW5pbWF0aW9uKTtcclxuICAgICAgICB0aGlzLlJlZ2lzdGVyQW5pbWF0aW9uKHRoaXMud2Fsa0FuaW1hdGlvbik7XHJcbiAgICAgICAgdGhpcy5SZWdpc3RlckFuaW1hdGlvbih0aGlzLmNvbGxlY3RBbmltYXRpb24pO1xyXG5cclxuICAgICAgICAvLyDQndCw0YfQsNC70YzQvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC/0LXRgNGB0L7QvdCw0LbQsC5cclxuICAgICAgICB0aGlzLlNldFN0YXRlKFBsYXllclN0YXRlLlN0YXkpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgUmVnaXN0ZXJBbmltYXRpb24oY2xpcDogQW5pbWF0aW9uQ2xpcCB8IG51bGwpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWNsaXAgfHwgIXRoaXMuc2tlbGV0YWxBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JLRgdC1INC+0YHQvdC+0LLQvdGL0LUg0LDQvdC40LzQsNGG0LjQuCDQv9C10YDRgdC+0L3QsNC20LAg0LTQvtC70LbQvdGLINC30LDRhtC40LrQu9C40LLQsNGC0YzRgdGPLlxyXG4gICAgICAgIGNsaXAud3JhcE1vZGUgPSBBbmltYXRpb25DbGlwLldyYXBNb2RlLkxvb3A7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnNrZWxldGFsQW5pbWF0aW9uLmNsaXBzLmluZGV4T2YoY2xpcCkgPT09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2tlbGV0YWxBbmltYXRpb24uYWRkQ2xpcChjbGlwKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIFNldFN0YXRlKHN0YXRlOiBQbGF5ZXJTdGF0ZSk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQndC1INC/0LXRgNC10LrQu9GO0YfQsNC10Lwg0LDQvdC40LzQsNGG0LjRjiDQutCw0LbQtNGL0Lkg0LrQsNC00YAsXHJcbiAgICAgICAgLy8g0LXRgdC70Lgg0YHQvtGB0YLQvtGP0L3QuNC1INC/0LXRgNGB0L7QvdCw0LbQsCDQvdC1INC40LfQvNC10L3QuNC70L7RgdGMLlxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZSA9PT0gc3RhdGUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHRhcmdldEFuaW1hdGlvbjogQW5pbWF0aW9uQ2xpcCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgICAgICBzd2l0Y2ggKHN0YXRlKSB7XHJcbiAgICAgICAgICAgIGNhc2UgUGxheWVyU3RhdGUuU3RheTpcclxuICAgICAgICAgICAgICAgIHRhcmdldEFuaW1hdGlvbiA9IHRoaXMuc3RheUFuaW1hdGlvbjtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBQbGF5ZXJTdGF0ZS5XYWxrOlxyXG4gICAgICAgICAgICAgICAgdGFyZ2V0QW5pbWF0aW9uID0gdGhpcy53YWxrQW5pbWF0aW9uO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGNhc2UgUGxheWVyU3RhdGUuQ29sbGVjdDpcclxuICAgICAgICAgICAgICAgIHRhcmdldEFuaW1hdGlvbiA9IHRoaXMuY29sbGVjdEFuaW1hdGlvbjtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0YXJnZXRBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKFxyXG4gICAgICAgICAgICAgICAgYFtQbGF5ZXJBbmltYXRpb25Db21wb25lbnRdINCQ0L3QuNC80LDRhtC40Y8g0LTQu9GPINGB0L7RgdGC0L7Rj9C90LjRjyAke1BsYXllclN0YXRlW3N0YXRlXX0g0L3QtSDQvdCw0LfQvdCw0YfQtdC90LAhYCxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50U3RhdGUgPSBzdGF0ZTtcclxuXHJcbiAgICAgICAgLy8g0J/Qu9Cw0LLQvdC+INC/0LXRgNC10LrQu9GO0YfQsNC10LzRgdGPINC90LAg0L3Rg9C20L3Rg9GOINCw0L3QuNC80LDRhtC40Y4uXHJcbiAgICAgICAgdGhpcy5za2VsZXRhbEFuaW1hdGlvbi5jcm9zc0ZhZGUodGFyZ2V0QW5pbWF0aW9uLm5hbWUsIHRoaXMuY3Jvc3NGYWRlRHVyYXRpb24pO1xyXG4gICAgfVxyXG59XHJcbiIsImV4cG9ydCBlbnVtIFBsYXllckNoYXJhY3RlclN0YXRlIHtcclxuICAgIENoYXJhY3RlcjEsXHJcbiAgICBDaGFyYWN0ZXIyLFxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgVmVjMiwgVmVjMywgTm9kZSwgUmlnaWRCb2R5IH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgQnV5Wm9uZSB9IGZyb20gJy4uL0xldmVsL0J1eVpvbmUnO1xyXG5pbXBvcnQgeyBQbGF5ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyU3RhdGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCcpXHJcbmV4cG9ydCBjbGFzcyBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQodGC0LDQvdC00LDRgNGC0L3QsNGPINGB0LrQvtGA0L7RgdGC0Ywg0L/QtdGA0LXQtNCy0LjQttC10L3QuNGPJyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0YW5kYXJkU3BlZWQ6IG51bWJlciA9IDU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LLQuNC20LXQvdC40Y8g0L/QvtGB0LvQtSDQv9C+0LrRg9C/0LrQuCDRg9C70YPRh9GI0LXQvdC40Y8nLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdXBncmFkZWRTcGVlZDogbnVtYmVyID0gNztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEJ1eVpvbmUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CX0L7QvdCwINC/0L7QutGD0L/QutC4INGD0LvRg9GH0YjQtdC90LjRjyDRgdC60L7RgNC+0YHRgtC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc3BlZWRVcGdyYWRlQnV5Wm9uZTogQnV5Wm9uZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Cc0L3QvtC20LjRgtC10LvRjCDRgdC60L7RgNC+0YHRgtC4INCy0L3Rg9GC0YDQuCDQt9C+0L3RiyDQv9C+0LvRjycsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgICAgIG1heDogMSxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc2xvd1NwZWVkTXVsdGlwbGllcjogbnVtYmVyID0gMC41O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0LjQt9C80LXQvdC10L3QuNGPINGC0LXQutGD0YnQtdC5INGB0LrQvtGA0L7RgdGC0LgnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc3BlZWRDaGFuZ2VSYXRlOiBudW1iZXIgPSA1O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0L/QvtCy0L7RgNC+0YLQsCDQvNC+0LTQtdC70Lgg0LIg0LPRgNCw0LTRg9GB0LDRhSDQsiDRgdC10LrRg9C90LTRgycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQ6IG51bWJlciA9IDcyMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CU0L7Rh9C10YDQvdC40Lkg0L7QsdGK0LXQutGCINC80L7QtNC10LvQuCDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB2aXN1YWxOb2RlOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KLQtdC60YPRidCw0Y8g0LPQvtGA0LjQt9C+0L3RgtCw0LvRjNC90LDRjyDRgdC60L7RgNC+0YHRgtGMINC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGN1cnJlbnRTcGVlZDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGRpcmVjdGlvbjogVmVjMiA9IG5ldyBWZWMyKDAsIDApO1xyXG5cclxuICAgIHByaXZhdGUgcmlnaWRCb2R5OiBSaWdpZEJvZHkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRWZWxvY2l0eTogVmVjMyA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHRhcmdldFZlbG9jaXR5OiBWZWMzID0gbmV3IFZlYzMoKTtcclxuXHJcbiAgICBwcml2YXRlIGJhc2VTcGVlZDogbnVtYmVyID0gNTtcclxuICAgIHByaXZhdGUgY3VycmVudE1vdmVTcGVlZDogbnVtYmVyID0gNTtcclxuXHJcbiAgICBwcml2YXRlIHNsb3dab25lQ291bnQ6IG51bWJlciA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1NwZWVkVXBncmFkZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIGdldCBDdXJyZW50TW92ZVNwZWVkKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuYmFzZVNwZWVkO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5yaWdpZEJvZHkgPSB0aGlzLmdldENvbXBvbmVudChSaWdpZEJvZHkpO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMucmlnaWRCb2R5KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJNb3ZlbWVudENvbnRyb2xsZXJdINCd0LAg0L7QsdGK0LXQutGC0LUgUGxheWVyINC+0YLRgdGD0YLRgdGC0LLRg9C10YIgUmlnaWRCb2R5IScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJhc2VTcGVlZCA9IHRoaXMuc3RhbmRhcmRTcGVlZDtcclxuICAgICAgICB0aGlzLmN1cnJlbnRNb3ZlU3BlZWQgPSB0aGlzLnN0YW5kYXJkU3BlZWQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlVG9VcGdyYWRlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbVVwZ3JhZGUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tVXBncmFkZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlVG9VcGdyYWRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lIHx8ICF0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5pc1N1YnNjcmliZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lLmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25TcGVlZFVwZ3JhZGVQdXJjaGFzZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10LwsINC90LUg0LHRi9C70L4g0LvQuCDRg9C70YPRh9GI0LXQvdC40LUg0LrRg9C/0LvQtdC90L4g0YDQsNC90LXQtS5cclxuICAgICAgICBpZiAodGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lLklzUHVyY2hhc2VkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQXBwbHlTcGVlZFVwZ3JhZGUoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21VcGdyYWRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc1N1YnNjcmliZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3BlZWRVcGdyYWRlQnV5Wm9uZSAmJiB0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuZXZlbnRzLm9mZihcclxuICAgICAgICAgICAgICAgIEJ1eVpvbmUuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELFxyXG4gICAgICAgICAgICAgICAgdGhpcy5PblNwZWVkVXBncmFkZVB1cmNoYXNlZCxcclxuICAgICAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25TcGVlZFVwZ3JhZGVQdXJjaGFzZWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5BcHBseVNwZWVkVXBncmFkZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQXBwbHlTcGVlZFVwZ3JhZGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTcGVlZFVwZ3JhZGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNTcGVlZFVwZ3JhZGVkID0gdHJ1ZTtcclxuICAgICAgICB0aGlzLmJhc2VTcGVlZCA9IHRoaXMudXBncmFkZWRTcGVlZDtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coYFtQbGF5ZXJNb3ZlbWVudF0gU3BlZWQgdXBncmFkZWQgdG8gJHt0aGlzLnVwZ3JhZGVkU3BlZWR9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktGL0LfRi9Cy0LDQtdGC0YHRjyDQv9GA0Lgg0LLRhdC+0LTQtSDQuNCz0YDQvtC60LAg0LIg0LfQvtC90YMg0LfQsNC80LXQtNC70LXQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBFbnRlclNsb3dab25lKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuc2xvd1pvbmVDb3VudCsrO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLRi9C30YvQstCw0LXRgtGB0Y8g0L/RgNC4INCy0YvRhdC+0LTQtSDQuNCz0YDQvtC60LAg0LjQtyDQt9C+0L3RiyDQt9Cw0LzQtdC00LvQtdC90LjRjy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEV4aXRTbG93Wm9uZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnNsb3dab25lQ291bnQgPSBNYXRoLm1heCgwLCB0aGlzLnNsb3dab25lQ291bnQgLSAxKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YHRgtCw0LLQu9C10L0g0LTQu9GPINGB0L7QstC80LXRgdGC0LjQvNC+0YHRgtC4INGBINGB0YPRidC10YHRgtCy0YPRjtGJ0LjQvNC4INCy0YvQt9C+0LLQsNC80Lgg0LjQtyBQbGF5ZXIuXHJcbiAgICAgKiDQodC+0YHRgtC+0Y/QvdC40LUgQ29sbGVjdCDQsdC+0LvRjNGI0LUg0L3QtSDQstC70LjRj9C10YIg0L3QsCDRgdC60L7RgNC+0YHRgtGMINC/0LXRgNC10LTQstC40LbQtdC90LjRjy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIENoYW5nZVN0YXRlKF9zdGF0ZTogUGxheWVyU3RhdGUpOiB2b2lkIHtcclxuICAgICAgICAvLyDQl9Cw0LzQtdC00LvQtdC90LjQtSDRgtC10L/QtdGA0Ywg0L7Qv9GA0LXQtNC10LvRj9C10YLRgdGPINC90LDRhdC+0LbQtNC10L3QuNC10Lwg0LIg0LfQvtC90LUg0L/QvtC70Y8uXHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIHNldERpcmVjdGlvbih4OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHggPSB4ICogLTE7XHJcbiAgICAgICAgdGhpcy5kaXJlY3Rpb24uc2V0KHgsIHopO1xyXG5cclxuICAgICAgICAvLyDQndC1INC00L7Qv9GD0YHQutCw0LXQvCDRg9GB0LrQvtGA0LXQvdC40Y8g0L/RgNC4INC00LjQsNCz0L7QvdCw0LvRjNC90L7QvCDQtNCy0LjQttC10L3QuNC4LlxyXG4gICAgICAgIGlmICh0aGlzLmRpcmVjdGlvbi5sZW5ndGhTcXIoKSA+IDEpIHtcclxuICAgICAgICAgICAgdGhpcy5kaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5yaWdpZEJvZHkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtC70YPRh9Cw0LXQvCDRgtC10LrRg9GJ0YPRjiDRgdC60L7RgNC+0YHRgtGMINGC0LXQu9CwLlxyXG4gICAgICAgIHRoaXMucmlnaWRCb2R5LmdldExpbmVhclZlbG9jaXR5KHRoaXMuY3VycmVudFZlbG9jaXR5KTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50U3BlZWQgPSBNYXRoLnNxcnQoXHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudFZlbG9jaXR5LnggKiB0aGlzLmN1cnJlbnRWZWxvY2l0eS54ICtcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFZlbG9jaXR5LnogKiB0aGlzLmN1cnJlbnRWZWxvY2l0eS56LFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vINCe0L/RgNC10LTQtdC70Y/QtdC8INGG0LXQu9C10LLRg9GOINGB0LrQvtGA0L7RgdGC0Ywg0YEg0YPRh9GR0YLQvtC8INC30L7QvdGLINC30LDQvNC10LTQu9C10L3QuNGPLlxyXG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID1cclxuICAgICAgICAgICAgdGhpcy5iYXNlU3BlZWQgKiAodGhpcy5zbG93Wm9uZUNvdW50ID4gMCA/IHRoaXMuc2xvd1NwZWVkTXVsdGlwbGllciA6IDEpO1xyXG5cclxuICAgICAgICAvLyDQn9C70LDQstC90L4g0LjQt9C80LXQvdGP0LXQvCDRgtC10LrRg9GJ0YPRjiDRgdC60L7RgNC+0YHRgtGMLlxyXG4gICAgICAgIHRoaXMuY3VycmVudE1vdmVTcGVlZCA9IHRoaXMuTW92ZVRvd2FyZHMoXHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudE1vdmVTcGVlZCxcclxuICAgICAgICAgICAgdGFyZ2V0U3BlZWQsXHJcbiAgICAgICAgICAgIHRoaXMuc3BlZWRDaGFuZ2VSYXRlICogZGVsdGFUaW1lLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vINCj0L/RgNCw0LLQu9GP0LXQvCDRgdC60L7RgNC+0YHRgtGM0Y4g0L/QviBYINC4IFouXHJcbiAgICAgICAgLy8g0KHQutC+0YDQvtGB0YLRjCDQv9C+IFkg0YHQvtGF0YDQsNC90Y/QtdC8LCDRh9GC0L7QsdGLINC90LUg0LzQtdGI0LDRgtGMINCz0YDQsNCy0LjRgtCw0YbQuNC4LlxyXG4gICAgICAgIHRoaXMudGFyZ2V0VmVsb2NpdHkuc2V0KFxyXG4gICAgICAgICAgICB0aGlzLmRpcmVjdGlvbi54ICogdGhpcy5jdXJyZW50TW92ZVNwZWVkLFxyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRWZWxvY2l0eS55LFxyXG4gICAgICAgICAgICB0aGlzLmRpcmVjdGlvbi55ICogdGhpcy5jdXJyZW50TW92ZVNwZWVkLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMucmlnaWRCb2R5LnNldExpbmVhclZlbG9jaXR5KHRoaXMudGFyZ2V0VmVsb2NpdHkpO1xyXG5cclxuICAgICAgICAvLyDQn9C+0LLQvtGA0LDRh9C40LLQsNC10Lwg0YLQvtC70YzQutC+INCy0LjQt9GD0LDQu9GM0L3Rg9GOINC80L7QtNC10LvRjC5cclxuICAgICAgICBpZiAodGhpcy52aXN1YWxOb2RlICYmIHRoaXMuZGlyZWN0aW9uLmxlbmd0aFNxcigpID4gMC4wMDAxKSB7XHJcbiAgICAgICAgICAgIHRoaXMucm90YXRlTW9kZWwoZGVsdGFUaW1lKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBNb3ZlVG93YXJkcyhjdXJyZW50OiBudW1iZXIsIHRhcmdldDogbnVtYmVyLCBtYXhEZWx0YTogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAoTWF0aC5hYnModGFyZ2V0IC0gY3VycmVudCkgPD0gbWF4RGVsdGEpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHRhcmdldDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBjdXJyZW50ICsgTWF0aC5zaWduKHRhcmdldCAtIGN1cnJlbnQpICogbWF4RGVsdGE7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByb3RhdGVNb2RlbChkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy52aXN1YWxOb2RlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0YDQtdC00L/QvtC70LDQs9Cw0LXRgtGB0Y8sINGH0YLQviDQvNC+0LTQtdC70Ywg0LjQt9C90LDRh9Cw0LvRjNC90L4g0YHQvNC+0YLRgNC40YIg0LLQtNC+0LvRjCArWi5cclxuICAgICAgICBjb25zdCB0YXJnZXRBbmdsZSA9IChNYXRoLmF0YW4yKHRoaXMuZGlyZWN0aW9uLngsIHRoaXMuZGlyZWN0aW9uLnkpICogMTgwKSAvIE1hdGguUEk7XHJcblxyXG4gICAgICAgIGNvbnN0IGN1cnJlbnRBbmdsZSA9IHRoaXMudmlzdWFsTm9kZS5ldWxlckFuZ2xlcy55O1xyXG5cclxuICAgICAgICBjb25zdCBkaWZmZXJlbmNlID0gKCgoKHRhcmdldEFuZ2xlIC0gY3VycmVudEFuZ2xlICsgNTQwKSAlIDM2MCkgKyAzNjApICUgMzYwKSAtIDE4MDtcclxuXHJcbiAgICAgICAgY29uc3QgbWF4U3RlcCA9IHRoaXMucm90YXRpb25TcGVlZCAqIGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3Qgc3RlcCA9IE1hdGgubWF4KC1tYXhTdGVwLCBNYXRoLm1pbihtYXhTdGVwLCBkaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMudmlzdWFsTm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcigwLCBjdXJyZW50QW5nbGUgKyBzdGVwLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJleHBvcnQgZW51bSBQbGF5ZXJTdGF0ZSB7XHJcbiAgICBTdGF5LFxyXG4gICAgV2FsayxcclxuICAgIENvbGxlY3QsXHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgRW51bSwgUHJlZmFiIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQb29sSXRlbURhdGEnKVxyXG5leHBvcnQgY2xhc3MgUG9vbEl0ZW1EYXRhIHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQb29sSXRlbVR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0L7QsdGK0LXQutGC0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBUeXBlID0gUG9vbEl0ZW1UeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQcmVmYWIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cf0YDQtdGE0LDQsSDQvtCx0YrQtdC60YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIE9iamVjdFByZWZhYjogUHJlZmFiIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0J3QsNGH0LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC+0LHRitC10LrRgtC+0LInLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgICAgICBzdGVwOiAxLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBJbml0aWFsaXphdGlvbkFtb3VudCA9IDU7XHJcbn1cclxuIiwiZXhwb3J0IGVudW0gUG9vbEl0ZW1UeXBlIHtcclxuICAgIEZsb3dlcnMsXHJcbiAgICBNdXNocm9vbXMsXHJcbiAgICBCZXJyaWVzLFxyXG4gICAgTW9uZXksXHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEJ1eVpvbmUgfSBmcm9tICcuLi9MZXZlbC9CdXlab25lJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnUHVyY2hhc2VRdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBQdXJjaGFzZVF1ZXN0IGV4dGVuZHMgUXVlc3Qge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCdXlab25lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQl9C+0L3QsCDQv9C+0LrRg9C/0LrQuCwg0LfQsCDQt9Cw0LLQtdGA0YjQtdC90LjQtdC8INC60L7RgtC+0YDQvtC5INGB0LvQtdC00LjRgiDQt9Cw0LTQsNC90LjQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZpZWxkQnV5Wm9uZTogQnV5Wm9uZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICBwcml2YXRlIGlzSW5pdGlhbGl6ZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQdXJjaGFzZVF1ZXN0XSBCdXlab25lIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5DaGVja1B1cmNoYXNlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9GA0L7QstC10YDRj9C10YIg0YHQvtGB0YLQvtGP0L3QuNC1INC/0L7QutGD0L/QutC4LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENoZWNrUHVyY2hhc2UoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmZpZWxkQnV5Wm9uZSB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmZpZWxkQnV5Wm9uZS5Jc1B1cmNoYXNlZCkge1xyXG4gICAgICAgICAgICB0aGlzLkNvbXBsZXRlUXVlc3QoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5VcGRhdGVQdXJjaGFzZVByb2dyZXNzKFxyXG4gICAgICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5Db2xsZWN0ZWRBbW91bnQsXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLlB1cmNoYXNlQ29zdCxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLlN1YnNjcmliZVRvUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0L7QtNC/0LjRgdGL0LLQsNC10YLRgdGPINC90LAg0LfQsNCy0LXRgNGI0LXQvdC40LUg0L/QvtC60YPQv9C60LguXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlVG9QdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8IHRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLCB0aGlzLk9uUHVyY2hhc2VQcm9ncmVzcywgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25QdXJjaGFzZUNvbXBsZXRlZCxcclxuICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGC0L/QuNGB0YvQstCw0LXRgtGB0Y8g0L7RgiDQt9Cw0LLQtdGA0YjQtdC90LjRjyDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21QdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8ICF0aGlzLmlzU3Vic2NyaWJlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLFxyXG4gICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VQcm9ncmVzcyxcclxuICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgdGhpcy5PblB1cmNoYXNlQ29tcGxldGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0YDQsNCx0L7RgtGH0LjQuiDQt9Cw0LLQtdGA0YjQtdC90LjRjyDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblB1cmNoYXNlQ29tcGxldGVkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuQ29tcGxldGVRdWVzdCgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINC30LDQtNCw0L3QuNC1LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENvbXBsZXRlUXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21QdXJjaGFzZSgpO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbUHVyY2hhc2VRdWVzdF0gUXVlc3QgY29tcGxldGVkIScpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkVuYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc0luaXRpYWxpemVkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ2hlY2tQdXJjaGFzZSgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVB1cmNoYXNlUHJvZ3Jlc3MoY29sbGVjdGVkQW1vdW50OiBudW1iZXIsIHB1cmNoYXNlQ29zdDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBwdXJjaGFzZUNvc3QgPiAwID8gTWF0aC5taW4oY29sbGVjdGVkQW1vdW50IC8gcHVyY2hhc2VDb3N0LCAxKSA6IDE7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8ucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIucHJvZ3Jlc3MgPSBwcm9ncmVzcztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8uY291bnRlckxhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LmNvdW50ZXJMYWJlbC5zdHJpbmcgPSBgJHtjb2xsZWN0ZWRBbW91bnR9LyR7cHVyY2hhc2VDb3N0fWA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25QdXJjaGFzZVByb2dyZXNzKGNvbGxlY3RlZEFtb3VudDogbnVtYmVyLCBwdXJjaGFzZUNvc3Q6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VQcm9ncmVzcyhjb2xsZWN0ZWRBbW91bnQsIHB1cmNoYXNlQ29zdCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBFdmVudFRhcmdldCwgU3ByaXRlRnJhbWUgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBQbGF5YWJsZUFuYWx5dGljcyB9IGZyb20gJy4uLy4uL0FuYWx5dGljcy9QbGF5YWJsZUFuYWx5dGljcyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0JylcclxuZXhwb3J0IGNsYXNzIFF1ZXN0IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGB0YIg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFRleHQgPSAnJztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6XHJcbiAgICAgICAgICAgICfQndCw0LfQstCw0L3QuNC1INCw0L3QsNC70LjRgtC40YfQtdGB0LrQvtCz0L4g0YHQvtCx0YvRgtC40Y8g0L/RgNC4INC30LDQstC10YDRiNC10L3QuNC4INC30LDQtNCw0L3QuNGPLiDQntGB0YLQsNCy0YzRgtC1INC/0YPRgdGC0YvQvCwg0YfRgtC+0LHRiyDQvdC1INC+0YLQv9GA0LDQstC70Y/RgtGMINGB0L7QsdGL0YLQuNC1LicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFuYWx5dGljc0V2ZW50TmFtZSA9ICcnO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LzQtdC10YIg0LvQuCDQt9Cw0LTQsNC90LjQtSDRhtC10LvQtdCy0L7QuSDQvtCx0YrQtdC60YInLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBoYXNUYXJnZXQgPSBmYWxzZTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cm0LXQu9C10LLQvtC5INC+0LHRitC10LrRgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICAgICAgdmlzaWJsZSgpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuaGFzVGFyZ2V0O1xyXG4gICAgICAgIH0sXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHRhcmdldE5vZGU6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INCw0LrRgtC40LLQuNGA0YPRjtGC0YHRjyDQv9GA0Lgg0L3QsNGH0LDQu9C1INC60LLQtdGB0YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFjdGl2YXRlT25Jbml0OiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INC00LXQsNC60YLQuNCy0LjRgNGD0Y7RgtGB0Y8g0L/RgNC4INC90LDRh9Cw0LvQtSDQutCy0LXRgdGC0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBkZWFjdGl2YXRlT25Jbml0OiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INC00LXQsNC60YLQuNCy0LjRgNGD0Y7RgtGB0Y8g0L/RgNC4INC30LDQstC10YDRiNC10L3QuNC4INC60LLQtdGB0YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGRlYWN0aXZhdGVPbkNvbXBsZXRlOiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INCw0LrRgtC40LLQuNGA0YPRjtGC0YHRjyDQv9GA0Lgg0LfQsNCy0LXRgNGI0LXQvdC40Lgg0LrQstC10YHRgtCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgYWN0aXZhdGVPbkNvbXBsZXRlOiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQr9Cy0LvRj9C10YLRgdGPINC70Lgg0LfQsNC00LDQvdC40LUg0YDQtdGB0YPRgNGB0L3Ri9C8JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgaXNSZXNvdXJjZVR5cGVRdWVzdCA9IGZhbHNlO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogU3ByaXRlRnJhbWUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LrQvtC90LrQsCDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0SWNvbjogU3ByaXRlRnJhbWUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgcXVlc3RWaWV3OiBRdWVzdFZpZXcgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgcGxheWVyOiBQbGF5ZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIF9pc0NvbXBsZXRlID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9DT01QTEVURUQgPSAncXVlc3QtY29tcGxldGVkJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQmNC90LjRhtC40LDQu9C40LfQuNGA0YPQtdGCINC30LDQtNCw0L3QuNC1LCDQv9C10YDQtdC00LDQstCw0Y8g0LXQvNGDINCy0LjQt9GD0LDQu9GM0L3QvtC1INC/0YDQtdC00YHRgtCw0LLQu9C10L3QuNC1INC4INC40LPRgNC+0LrQsC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEluaXQocXVlc3RWaWV3OiBRdWVzdFZpZXcsIHBsYXllcjogUGxheWVyKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5xdWVzdFZpZXcgPSBxdWVzdFZpZXc7XHJcbiAgICAgICAgdGhpcy5wbGF5ZXIgPSBwbGF5ZXI7XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3RWaWV3LlVwZGF0ZUJhY2tncm91bmQodGhpcy5pc1Jlc291cmNlVHlwZVF1ZXN0KTtcclxuICAgICAgICB0aGlzLnF1ZXN0Vmlldy5TZXRJY29uKHRoaXMucXVlc3RJY29uKTtcclxuXHJcbiAgICAgICAgdGhpcy5TZXROb2Rlc0FjdGl2ZSh0aGlzLmRlYWN0aXZhdGVPbkluaXQsIGZhbHNlKTtcclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuYWN0aXZhdGVPbkluaXQsIHRydWUpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQvtGB0YLQvtGP0L3QuNC1INCy0YvQv9C+0LvQvdC10L3QuNGPINC30LDQtNCw0L3QuNGPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgR2V0UmVzdWx0KCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9pc0NvbXBsZXRlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINC30LDQtNCw0L3QuNC1LCDQvtGC0L/RgNCw0LLQu9GP0LXRgiDQsNC90LDQu9C40YLQuNGH0LXRgdC60L7QtSDRgdC+0LHRi9GC0LjQtSDQuCDRg9Cy0LXQtNC+0LzQu9GP0LXRgiBRdWVzdE1hbmFnZXIuXHJcbiAgICAgKi9cclxuICAgIHByb3RlY3RlZCBTZXRDb21wbGV0ZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5faXNDb21wbGV0ZSkgcmV0dXJuO1xyXG5cclxuICAgICAgICB0aGlzLl9pc0NvbXBsZXRlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc3QgZXZlbnROYW1lID0gdGhpcy5hbmFseXRpY3NFdmVudE5hbWUudHJpbSgpO1xyXG5cclxuICAgICAgICBpZiAoZXZlbnROYW1lLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgUGxheWFibGVBbmFseXRpY3MuVHJhY2tFdmVudChldmVudE5hbWUpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChRdWVzdC5FVkVOVF9DT01QTEVURUQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuZGVhY3RpdmF0ZU9uQ29tcGxldGUsIGZhbHNlKTtcclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuYWN0aXZhdGVPbkNvbXBsZXRlLCB0cnVlKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFNldE5vZGVzQWN0aXZlKG5vZGVzOiBOb2RlW10sIGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgICAgIGZvciAoY29uc3Qgbm9kZSBvZiBub2Rlcykge1xyXG4gICAgICAgICAgICBpZiAobm9kZSAmJiBub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gYWN0aXZlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0RGVidWcnKVxyXG5leHBvcnQgY2xhc3MgUXVlc3REZWJ1ZyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFF1ZXN0VmlldyxcclxuICAgICAgICB0b29sdGlwOiAn0JLQuNC30YPQsNC70YzQvdC+0LUg0L/RgNC10LTRgdGC0LDQstC70LXQvdC40LUg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFZpZXc6IFF1ZXN0VmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUXVlc3QsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0OiBRdWVzdCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUGxheWVyLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmNCz0YDQvtC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxheWVyOiBQbGF5ZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0Vmlldykge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUXVlc3REZWJ1Z10gUXVlc3RWaWV3IGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tRdWVzdERlYnVnXSBRdWVzdCBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1F1ZXN0RGVidWddIFBsYXllciBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3QuSW5pdCh0aGlzLnF1ZXN0VmlldywgdGhpcy5wbGF5ZXIpO1xyXG5cclxuICAgICAgICBjb25zb2xlLmxvZygnW1F1ZXN0RGVidWddIFF1ZXN0IGluaXRpYWxpemVkIScpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFF1ZXN0VGFyZ2V0TGluZSB9IGZyb20gJy4vUXVlc3RUYXJnZXRMaW5lJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnUXVlc3RNYW5hZ2VyJylcclxuZXhwb3J0IGNsYXNzIFF1ZXN0TWFuYWdlciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllcixcclxuICAgICAgICB0b29sdGlwOiAn0JjQs9GA0L7QuicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBRdWVzdFZpZXcsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0LjQt9GD0LDQu9GM0L3QvtC1INC/0YDQtdC00YHRgtCw0LLQu9C10L3QuNC1INGC0LXQutGD0YnQtdCz0L4g0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFZpZXc6IFF1ZXN0VmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogW1F1ZXN0XSxcclxuICAgICAgICB0b29sdGlwOiAn0J/QvtGB0LvQtdC00L7QstCw0YLQtdC70YzQvdC+0YHRgtGMINC30LDQtNCw0L3QuNC5JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RzOiBRdWVzdFtdID0gW107XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBRdWVzdFRhcmdldExpbmUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQvtGC0L7QsdGA0LDQttC10L3QuNGPINC/0YPRgtC4INC6INGG0LXQu9C4INC30LDQtNCw0L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RUYXJnZXRMaW5lOiBRdWVzdFRhcmdldExpbmUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRRdWVzdEluZGV4ID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYXllcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUXVlc3RNYW5hZ2VyXSBQbGF5ZXIgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucXVlc3RWaWV3KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tRdWVzdE1hbmFnZXJdIFF1ZXN0VmlldyBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0cy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdbUXVlc3RNYW5hZ2VyXSBRdWVzdCBsaXN0IGlzIGVtcHR5IScpO1xyXG4gICAgICAgICAgICB0aGlzLkhpZGVRdWVzdFZpZXcoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5xdWVzdFZpZXcubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLlN0YXJ0Q3VycmVudFF1ZXN0KCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0L/Rg9GB0LrQsNC10YIg0YLQtdC60YPRidC10LUg0LfQsNC00LDQvdC40LUuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgU3RhcnRDdXJyZW50UXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcXVlc3QgPSB0aGlzLnF1ZXN0c1t0aGlzLmN1cnJlbnRRdWVzdEluZGV4XTtcclxuXHJcbiAgICAgICAgaWYgKCFxdWVzdCB8fCAhcXVlc3QuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKFxyXG4gICAgICAgICAgICAgICAgYFtRdWVzdE1hbmFnZXJdIFF1ZXN0IGF0IGluZGV4ICR7dGhpcy5jdXJyZW50UXVlc3RJbmRleH0gaXMgbWlzc2luZyBvciBpbnZhbGlkIWAsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIHRoaXMuSGlkZVF1ZXN0VmlldygpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFRhcmdldExpbmUpIHtcclxuICAgICAgICAgICAgaWYgKHF1ZXN0Lmhhc1RhcmdldCAmJiBxdWVzdC50YXJnZXROb2RlPy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnF1ZXN0VGFyZ2V0TGluZS5TZXRUYXJnZXQocXVlc3QudGFyZ2V0Tm9kZSk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnF1ZXN0VGFyZ2V0TGluZS5TZXRUYXJnZXQobnVsbCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHF1ZXN0LmV2ZW50cz8ub24oUXVlc3QuRVZFTlRfQ09NUExFVEVELCB0aGlzLk1vdmVOZXh0LCB0aGlzKTtcclxuXHJcbiAgICAgICAgcXVlc3QuSW5pdCh0aGlzLnF1ZXN0VmlldyEsIHRoaXMucGxheWVyISk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKGBbUXVlc3RNYW5hZ2VyXSBTdGFydGVkIHF1ZXN0ICR7dGhpcy5jdXJyZW50UXVlc3RJbmRleCArIDF9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C10YDQtdGF0L7QtNC40YIg0Log0YHQu9C10LTRg9GO0YnQtdC80YMg0LfQsNC00LDQvdC40Y4uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgTW92ZU5leHQoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY3VycmVudFF1ZXN0ID0gdGhpcy5xdWVzdHNbdGhpcy5jdXJyZW50UXVlc3RJbmRleF07XHJcblxyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUXVlc3QoY3VycmVudFF1ZXN0KTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UXVlc3RJbmRleCsrO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5jdXJyZW50UXVlc3RJbmRleCA+PSB0aGlzLnF1ZXN0cy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tRdWVzdE1hbmFnZXJdIEFsbCBxdWVzdHMgY29tcGxldGVkIScpO1xyXG4gICAgICAgICAgICB0aGlzLkhpZGVRdWVzdFZpZXcoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5TdGFydEN1cnJlbnRRdWVzdCgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7RgtC/0LjRgdGL0LLQsNC10YLRgdGPINC+0YIg0YHQvtCx0YvRgtC40Y8g0LfQsNCy0LXRgNGI0LXQvdC40Y8g0LfQsNC00LDQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tUXVlc3QocXVlc3Q6IFF1ZXN0IHwgbnVsbCB8IHVuZGVmaW5lZCk6IHZvaWQge1xyXG4gICAgICAgIHF1ZXN0Py5ldmVudHM/Lm9mZihRdWVzdC5FVkVOVF9DT01QTEVURUQsIHRoaXMuTW92ZU5leHQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQutGA0YvQstCw0LXRgiDQstC40LfRg9Cw0LvRjNC90L7QtSDQv9GA0LXQtNGB0YLQsNCy0LvQtdC90LjQtSDQt9Cw0LTQsNC90LjQuS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBIaWRlUXVlc3RWaWV3KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8uaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RUYXJnZXRMaW5lPy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RUYXJnZXRMaW5lLlNldFRhcmdldChudWxsKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjdXJyZW50UXVlc3QgPSB0aGlzLnF1ZXN0cz8uW3RoaXMuY3VycmVudFF1ZXN0SW5kZXhdO1xyXG5cclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbVF1ZXN0KGN1cnJlbnRRdWVzdCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0VGFyZ2V0TGluZScpXHJcbmV4cG9ydCBjbGFzcyBRdWVzdFRhcmdldExpbmUgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQbGF5ZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LPRgNC+0LosINC+0YIg0LrQvtGC0L7RgNC+0LPQviDRgdGC0YDQvtC40YLRgdGPINC70LjQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTm9kZSxcclxuICAgICAgICB0b29sdGlwOiAn0JLQuNC30YPQsNC70YzQvdCw0Y8g0L/QvtC70L7RgdC60LAgKFBsYW5lKScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGxpbmVNZXNoOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KjQuNGA0LjQvdCwINC/0L7Qu9C+0YHQutC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgbGluZVdpZHRoID0gMC4xNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQktGL0YHQvtGC0LAg0L/QvtC70L7RgdC60Lgg0L3QsNC0INC30LXQvNC70ZHQuScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGxpbmVIZWlnaHQgPSAwLjA1O1xyXG5cclxuICAgIHByaXZhdGUgdGFyZ2V0Tm9kZTogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgcmVhZG9ubHkgc3RhcnRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IGVuZFBvc2l0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgZGlyZWN0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgbWlkZGxlUG9zaXRpb24gPSBuZXcgVmVjMygpO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KPRgdGC0LDQvdCw0LLQu9C40LLQsNC10YIg0YbQtdC70Ywg0LTQu9GPINC70LjQvdC40LguXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBTZXRUYXJnZXQodGFyZ2V0OiBOb2RlIHwgbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudGFyZ2V0Tm9kZSA9IHRhcmdldDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMubGluZU1lc2gpIHtcclxuICAgICAgICAgICAgdGhpcy5saW5lTWVzaC5hY3RpdmUgPSB0YXJnZXQgIT09IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBsYXRlVXBkYXRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIgfHwgIXRoaXMubGluZU1lc2ggfHwgIXRoaXMudGFyZ2V0Tm9kZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyLmlzVmFsaWQgfHwgIXRoaXMudGFyZ2V0Tm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuU2V0VGFyZ2V0KG51bGwpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9C+0LvRg9GH0LDQtdC8INC80LjRgNC+0LLRi9C1INC60L7QvtGA0LTQuNC90LDRgtGLINC40LPRgNC+0LrQsCDQuCDRhtC10LvQuC5cclxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmdldFdvcmxkUG9zaXRpb24odGhpcy5zdGFydFBvc2l0aW9uKTtcclxuICAgICAgICB0aGlzLnRhcmdldE5vZGUuZ2V0V29ybGRQb3NpdGlvbih0aGlzLmVuZFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgLy8g0JvQuNC90LjRjyDQtNC+0LvQttC90LAg0L3QsNGF0L7QtNC40YLRjNGB0Y8g0L3QsCDRg9GA0L7QstC90LUg0LfQtdC80LvQuC5cclxuICAgICAgICB0aGlzLnN0YXJ0UG9zaXRpb24ueSA9IHRoaXMubGluZUhlaWdodDtcclxuICAgICAgICB0aGlzLmVuZFBvc2l0aW9uLnkgPSB0aGlzLmxpbmVIZWlnaHQ7XHJcblxyXG4gICAgICAgIC8vINCd0LDQv9GA0LDQstC70LXQvdC40LUg0L7RgiDQuNCz0YDQvtC60LAg0Log0YbQtdC70LguXHJcbiAgICAgICAgVmVjMy5zdWJ0cmFjdCh0aGlzLmRpcmVjdGlvbiwgdGhpcy5lbmRQb3NpdGlvbiwgdGhpcy5zdGFydFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSB0aGlzLmRpcmVjdGlvbi5sZW5ndGgoKTtcclxuXHJcbiAgICAgICAgaWYgKGRpc3RhbmNlIDw9IDAuMDEpIHtcclxuICAgICAgICAgICAgdGhpcy5saW5lTWVzaC5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5kaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcblxyXG4gICAgICAgIC8vINCS0YvRh9C40YHQu9GP0LXQvCDRgdC10YDQtdC00LjQvdGDINC80LXQttC00YMg0LjQs9GA0L7QutC+0Lwg0Lgg0YbQtdC70YzRji5cclxuICAgICAgICBWZWMzLmFkZCh0aGlzLm1pZGRsZVBvc2l0aW9uLCB0aGlzLnN0YXJ0UG9zaXRpb24sIHRoaXMuZW5kUG9zaXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLm1pZGRsZVBvc2l0aW9uLm11bHRpcGx5U2NhbGFyKDAuNSk7XHJcblxyXG4gICAgICAgIC8vINCf0LXRgNC10LzQtdGJ0LDQtdC8INC/0L7Qu9C+0YHQutGDLlxyXG4gICAgICAgIHRoaXMubGluZU1lc2guc2V0V29ybGRQb3NpdGlvbih0aGlzLm1pZGRsZVBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgLy8g0JzQsNGB0YjRgtCw0LHQuNGA0YPQtdC8INC/0L4g0LTQu9C40L3QtSDQuCDRiNC40YDQuNC90LUuXHJcbiAgICAgICAgdGhpcy5saW5lTWVzaC5zZXRTY2FsZSh0aGlzLmxpbmVXaWR0aCwgMSwgZGlzdGFuY2UgLyAxMCk7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQsNGH0LjQstCw0LXQvCDQv9C+0LvQvtGB0LrRgyDQv9C+INC90LDQv9GA0LDQstC70LXQvdC40Y4g0Log0YbQtdC70LguXHJcbiAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRoaXMuZGlyZWN0aW9uLngsIHRoaXMuZGlyZWN0aW9uLnopO1xyXG5cclxuICAgICAgICB0aGlzLmxpbmVNZXNoLnNldFdvcmxkUm90YXRpb25Gcm9tRXVsZXIoMCwgKGFuZ2xlICogMTgwKSAvIE1hdGguUEksIDApO1xyXG5cclxuICAgICAgICB0aGlzLmxpbmVNZXNoLmFjdGl2ZSA9IHRydWU7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBMYWJlbCwgUHJvZ3Jlc3NCYXIsIFNwcml0ZSwgU3ByaXRlRnJhbWUgfSBmcm9tICdjYyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0VmlldycpXHJcbmV4cG9ydCBjbGFzcyBRdWVzdFZpZXcgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBMYWJlbCxcclxuICAgICAgICB0b29sdGlwOiAn0KLQtdC60YHRgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0TGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQcm9ncmVzc0JhcixcclxuICAgICAgICB0b29sdGlwOiAn0J/RgNC+0LPRgNC10YHRgSDQstGL0L/QvtC70L3QtdC90LjRjyDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHByb2dyZXNzQmFyOiBQcm9ncmVzc0JhciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTGFiZWwsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGB0YIg0YLQtdC60YPRidC10LPQviDQv9GA0L7Qs9GA0LXRgdGB0LAg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb3VudGVyTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTcHJpdGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQvtGC0L7QsdGA0LDQttC10L3QuNGPINGA0LDQvNC60Lgg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBiYWNrZ3JvdW5kU3ByaXRlOiBTcHJpdGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFNwcml0ZSxcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC80L/QvtC90LXQvdGCINC+0YLQvtCx0YDQsNC20LXQvdC40Y8g0LjQutC+0L3QutC4INC30LDQtNCw0L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RJY29uU3ByaXRlOiBTcHJpdGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFNwcml0ZUZyYW1lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQoNCw0LzQutCwINC00LvRjyDRgNC10YHRg9GA0YHQvdC+0LPQviDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJlc291cmNlVHlwZUJhY2tncm91bmQ6IFNwcml0ZUZyYW1lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTcHJpdGVGcmFtZSxcclxuICAgICAgICB0b29sdGlwOiAn0KDQsNC80LrQsCDQtNC70Y8g0L7QsdGL0YfQvdC+0LPQviDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG5vblJlc291cmNlVHlwZUJhY2tncm91bmQ6IFNwcml0ZUZyYW1lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0L3QvtCy0LvRj9C10YIg0YDQsNC80LrRgyDQsiDQt9Cw0LLQuNGB0LjQvNC+0YHRgtC4INC+0YIg0YLQuNC/0LAg0LfQsNC00LDQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBVcGRhdGVCYWNrZ3JvdW5kKHJlc291cmNlVHlwZTogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5iYWNrZ3JvdW5kU3ByaXRlKSByZXR1cm47XHJcblxyXG4gICAgICAgIHRoaXMuYmFja2dyb3VuZFNwcml0ZS5zcHJpdGVGcmFtZSA9IHJlc291cmNlVHlwZVxyXG4gICAgICAgICAgICA/IHRoaXMucmVzb3VyY2VUeXBlQmFja2dyb3VuZFxyXG4gICAgICAgICAgICA6IHRoaXMubm9uUmVzb3VyY2VUeXBlQmFja2dyb3VuZDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCj0YHRgtCw0L3QsNCy0LvQuNCy0LDQtdGCINC40LrQvtC90LrRgyDQt9Cw0LTQsNC90LjRjy5cclxuICAgICAqINCV0YHQu9C4INGB0L/RgNCw0LnRgiDQvtGC0YHRg9GC0YHRgtCy0YPQtdGCLCDQutC+0LzQv9C+0L3QtdC90YIg0LjQutC+0L3QutC4INGB0LrRgNGL0LLQsNC10YLRgdGPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU2V0SWNvbihzcHJpdGVGcmFtZTogU3ByaXRlRnJhbWUgfCBudWxsKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0SWNvblNwcml0ZSkgcmV0dXJuO1xyXG5cclxuICAgICAgICBpZiAoIXNwcml0ZUZyYW1lKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RJY29uU3ByaXRlLm5vZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3RJY29uU3ByaXRlLnNwcml0ZUZyYW1lID0gc3ByaXRlRnJhbWU7XHJcbiAgICAgICAgdGhpcy5xdWVzdEljb25TcHJpdGUubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBCYWNrcGFja0NvbXBvbmVudCB9IGZyb20gJy4uL1BsYXllci9CYWNrcGFja0NvbXBvbmVudCc7XHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBSZXNvdXJjZVF1ZXN0VHlwZSB9IGZyb20gJy4vUmVzb3VyY2VRdWVzdFR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdSZXNvdXJjZVF1ZXN0JylcclxuZXhwb3J0IGNsYXNzIFJlc291cmNlUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUmVzb3VyY2VRdWVzdFR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0YDQtdGB0YPRgNGB0LAsINC60L7RgtC+0YDRi9C5INC90LXQvtCx0YXQvtC00LjQvNC+INC90LDQutC+0L/QuNGC0YwnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyByZXNvdXJjZVR5cGU6IFJlc291cmNlUXVlc3RUeXBlID0gUmVzb3VyY2VRdWVzdFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQndC10L7QsdGF0L7QtNC40LzQvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LXRgdGD0YDRgdC+0LInLFxyXG4gICAgICAgIG1pbjogMSxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcmVxdWlyZWRBbW91bnQgPSAxMDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRBbW91bnQgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgYmFja3BhY2s6IEJhY2twYWNrQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tSZXNvdXJjZVF1ZXN0XSBQbGF5ZXIgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJhY2twYWNrID0gdGhpcy5wbGF5ZXIuYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5iYWNrcGFjaykge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUmVzb3VyY2VRdWVzdF0gUGxheWVyIEJhY2twYWNrIGlzIG1pc3NpbmchJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlVG9CYWNrcGFjaygpO1xyXG4gICAgICAgIHRoaXMuQ2hlY2tQcm9ncmVzcygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/RgNC+0LLQtdGA0Y/QtdGCINGC0LXQutGD0YnQtdC1INC60L7Qu9C40YfQtdGB0YLQstC+INC90YPQttC90L7Qs9C+INGA0LXRgdGD0YDRgdCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENoZWNrUHJvZ3Jlc3MoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgc3dpdGNoICh0aGlzLnJlc291cmNlVHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLkZsb3dlcnM6XHJcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRBbW91bnQgPSB0aGlzLmJhY2twYWNrLmdldFBsYW50Q291bnQoUGxhbnRUeXBlLkZsb3dlcnMpO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcblxyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IHRoaXMuYmFja3BhY2suZ2V0UGxhbnRDb3VudChQbGFudFR5cGUuTXVzaHJvb21zKTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5CZXJyaWVzOlxyXG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50QW1vdW50ID0gdGhpcy5iYWNrcGFjay5nZXRQbGFudENvdW50KFBsYW50VHlwZS5CZXJyaWVzKTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5Nb25leTpcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IHRoaXMuYmFja3BhY2subW9uZXk7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3NWaWV3KCk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRBbW91bnQgPj0gdGhpcy5yZXF1aXJlZEFtb3VudCkge1xyXG4gICAgICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcbiAgICAgICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQmFja3BhY2soKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbUmVzb3VyY2VRdWVzdF0gUXVlc3QgY29tcGxldGVkIScpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHRgNCw0LHQsNGC0YvQstCw0LXRgiDQuNC30LzQtdC90LXQvdC40Y8g0YDQsNGB0YLQtdC90LjQuSDQsiDRgNGO0LrQt9Cw0LrQtS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblBsYW50c0NoYW5nZWQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcmVxdWlyZWRQbGFudFR5cGUgPSB0aGlzLkdldFJlcXVpcmVkUGxhbnRUeXBlKCk7XHJcblxyXG4gICAgICAgIGlmIChyZXF1aXJlZFBsYW50VHlwZSA9PT0gbnVsbCB8fCBwbGFudFR5cGUgIT09IHJlcXVpcmVkUGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IGFtb3VudDtcclxuICAgICAgICB0aGlzLkNoZWNrUHJvZ3Jlc3MoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHRgNCw0LHQsNGC0YvQstCw0LXRgiDQuNC30LzQtdC90LXQvdC40Y8g0LrQvtC70LjRh9C10YHRgtCy0LAg0LTQtdC90LXQsy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPbk1vbmV5Q2hhbmdlZChhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnJlc291cmNlVHlwZSAhPT0gUmVzb3VyY2VRdWVzdFR5cGUuTW9uZXkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50QW1vdW50ID0gYW1vdW50O1xyXG4gICAgICAgIHRoaXMuQ2hlY2tQcm9ncmVzcygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIgUGxhbnRUeXBlLCDRgdC+0L7RgtCy0LXRgtGB0YLQstGD0Y7RidC40Lkg0LfQsNC00LDQvdC40Y4uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgR2V0UmVxdWlyZWRQbGFudFR5cGUoKTogUGxhbnRUeXBlIHwgbnVsbCB7XHJcbiAgICAgICAgc3dpdGNoICh0aGlzLnJlc291cmNlVHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLkZsb3dlcnM6XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gUGxhbnRUeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHJldHVybiBQbGFudFR5cGUuTXVzaHJvb21zO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5CZXJyaWVzOlxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFBsYW50VHlwZS5CZXJyaWVzO1xyXG5cclxuICAgICAgICAgICAgZGVmYXVsdDpcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHQvdC+0LLQu9GP0LXRgiDQstC40LfRg9Cw0LvRjNC90YvQuSDQv9GA0L7Qs9GA0LXRgdGBINC30LDQtNCw0L3QuNGPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZVByb2dyZXNzVmlldygpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBwcm9ncmVzcyA9XHJcbiAgICAgICAgICAgIHRoaXMucmVxdWlyZWRBbW91bnQgPiAwID8gTWF0aC5taW4odGhpcy5jdXJyZW50QW1vdW50IC8gdGhpcy5yZXF1aXJlZEFtb3VudCwgMSkgOiAxO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LnByb2dyZXNzQmFyKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnByb2dyZXNzQmFyLnByb2dyZXNzID0gcHJvZ3Jlc3M7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LmNvdW50ZXJMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwuc3RyaW5nID0gYCR7dGhpcy5jdXJyZW50QW1vdW50fS8ke3RoaXMucmVxdWlyZWRBbW91bnR9YDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVUb0JhY2twYWNrKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5iYWNrcGFjayB8fCB0aGlzLmlzU3Vic2NyaWJlZCB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9uKEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX1BMQU5UU19DSEFOR0VELCB0aGlzLk9uUGxhbnRzQ2hhbmdlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9uKEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX01PTkVZX0NIQU5HRUQsIHRoaXMuT25Nb25leUNoYW5nZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21CYWNrcGFjaygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYmFja3BhY2sgfHwgIXRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9mZihcclxuICAgICAgICAgICAgQmFja3BhY2tDb21wb25lbnQuRVZFTlRfUExBTlRTX0NIQU5HRUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25QbGFudHNDaGFuZ2VkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9mZihCYWNrcGFja0NvbXBvbmVudC5FVkVOVF9NT05FWV9DSEFOR0VELCB0aGlzLk9uTW9uZXlDaGFuZ2VkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmVUb0JhY2twYWNrKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUJhY2twYWNrKCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5leHBvcnQgZW51bSBSZXNvdXJjZVF1ZXN0VHlwZSB7XHJcbiAgICBGbG93ZXJzID0gUGxhbnRUeXBlLkZsb3dlcnMsXHJcbiAgICBNdXNocm9vbXMgPSBQbGFudFR5cGUuTXVzaHJvb21zLFxyXG4gICAgQmVycmllcyA9IFBsYW50VHlwZS5CZXJyaWVzLFxyXG4gICAgTW9uZXkgPSAzLFxyXG59XHJcbiIsIi8vIEFVVE8tR0VORVJBVEVEIGZyb20gcGFja2FnZXMvc2RrL3NyYy8g4oCUIGRvIG5vdCBlZGl0IGhlcmUuXG4vLyBTb3VyY2UgYW5kIHJhdGlvbmFsZTogcGFja2FnZXMvc2RrL3NjcmlwdHMvYnVpbGQtY29jb3MubWpzXG4vKipcbiAqIFRoZSBjb250cmFjdCBmb3IgYHBhLXNjaGVtYS5qc29uYCDigJQgc2VlIGBkb2NzL3N5c3RlbS1kZXNpZ24vMDQtc2RrLm1kYC5cbiAqXG4gKiBUaGlzIGZpbGUgdGllcyB0aHJlZSBwbGFjZXMgdG9nZXRoZXI6IHRoZSBleHRlbnNpb24vQ0xJIHByb2R1Y2VzIHRoZSBzY2hlbWEsIHRoZVxuICogd2ViIGFwcCBidWlsZHMgdGhlIGZvcm0gZnJvbSBpdCwgYW5kIHRoZSBydW50aW1lIHVzZXMgaXQgdG8ga25vdyB3aGljaFxuICogbm9kZS9jb21wb25lbnQgYSBmaWVsZCBpZCBwb2ludHMgYXQuIENoYW5naW5nIGl0cyBzaGFwZSBpcyBjaGFuZ2luZyBhIHRocmVlLXdheVxuICogY29udHJhY3Qg4oCUIGBzY2hlbWFWZXJzaW9uYCBtdXN0IGdvIHVwIHdpdGggaXQuXG4gKi9cblxuZXhwb3J0IGNvbnN0IFBBX1NDSEVNQV9WRVJTSU9OID0gMlxuXG4vKipcbiAqIEZpZWxkIHR5cGUg4oCUIHVzZWQgbGlrZSBhbiBlbnVtOiBgRmllbGRUeXBlLklNQUdFYCwgYEZpZWxkVHlwZS5WRUMzYCwg4oCmXG4gKlxuICogVGhlICoqdmFsdWVzKiogKHBsYWluIHN0cmluZ3MpIGFyZSB3aGF0IGdldHMgd3JpdHRlbiB0byBgcGEtc2NoZW1hLmpzb25gOiB0aGF0IGlzXG4gKiB0aGUgdGhyZWUtd2F5IGNvbnRyYWN0IChleHRyYWN0b3Ig4oeEIHdlYiDih4QgcnVudGltZSksIHNvIHJlbmFtaW5nIGEgbWVtYmVyIGluIGNvZGVcbiAqIGRvZXMgKipub3QqKiBjaGFuZ2UgdGhlIHN0cmluZyBvbiB0aGUgd2lyZSBhbmQgZG9lcyBub3QgbmVlZCBhIGBzY2hlbWFWZXJzaW9uYFxuICogYnVtcC4gVGhlIHJ1bnRpbWUgKGBydW50aW1lL3BhLXJ1bnRpbWUuanNgKSBpcyBwbGFpbiBKUyBhbmQgcmVhZHMgdGhpcyB2YWx1ZSBmcm9tXG4gKiBKU09OLlxuICpcbiAqIFRoZSB0eXBlIG5hbWUgYW5kIHRoZSBjb25zdCB2YWx1ZSBhcmUgYm90aCBjYWxsZWQgYEZpZWxkVHlwZWA6IFRTIGFsbG93cyBhIHZhbHVlXG4gKiBhbmQgYSB0eXBlIHdpdGggdGhlIHNhbWUgbmFtZSwgc28geW91IGdldCBib3RoIGF1dG9jb21wbGV0ZSAoYEZpZWxkVHlwZS5JTUFHRWApXG4gKiBpbiB0aGUgZWRpdG9yIGFuZCBgRmllbGRUeXBlYCB1c2FibGUgYXMgYSB0eXBlLlxuICovXG5leHBvcnQgY29uc3QgRmllbGRUeXBlID0ge1xuICBOVU1CRVI6ICdudW1iZXInLFxuICBTVFJJTkc6ICdzdHJpbmcnLFxuICBCT09MRUFOOiAnYm9vbGVhbicsXG4gIENPTE9SOiAnY29sb3InLFxuICBTRUxFQ1Q6ICdzZWxlY3QnLFxuICBJTUFHRTogJ2ltYWdlJyxcbiAgQVVESU86ICdhdWRpbycsXG4gIFZFQzI6ICd2ZWMyJyxcbiAgVkVDMzogJ3ZlYzMnLFxuICBKU09OOiAnanNvbicsXG59IGFzIGNvbnN0XG5cbmV4cG9ydCB0eXBlIEZpZWxkVHlwZSA9ICh0eXBlb2YgRmllbGRUeXBlKVtrZXlvZiB0eXBlb2YgRmllbGRUeXBlXVxuXG5leHBvcnQgaW50ZXJmYWNlIEZpZWxkVGFyZ2V0IHtcbiAga2luZDogJ3NjZW5lJ1xuICAvKipcbiAgICogRnVsbCBub2RlIHV1aWQuIFRoZSBydW50aW1lICoqdHJpZXMgaXQgZmlyc3QgYnV0IGRvZXMgbm90IHJlbHkgb24gaXQqKjogbWVhc3VyZWRcbiAgICogb24gYSByZWFsIGdhbWUgKDA4LjA5KSwgb25seSAzIG9mIDM2NTcgbm9kZXMga2VwdCB0aGVpciB1dWlkIGFmdGVyIGEgQ29jb3NcbiAgICogYnVpbGQ7IHRoZSByZXN0IGdldCBhIHJ1bnRpbWUgaWQgKGBOb2RlLjYwN2ApIHRoYXQgY2hhbmdlcyBiZXR3ZWVuIHR3byBsb2Fkcy5cbiAgICogV2hlbiB0aGUgdXVpZCBkb2VzIHN1cnZpdmUgaXQgaXMgbW9yZSByZWxpYWJsZSB0aGFuIHRoZSBwYXRoIOKAlCByZW5hbWluZyBhIG5vZGVcbiAgICogZG9lcyBub3QgYWZmZWN0IGl0IOKAlCBzbyBpdCBpcyBzdGlsbCB0cmllZCBmaXJzdC5cbiAgICovXG4gIG5vZGVVdWlkOiBzdHJpbmdcbiAgLyoqXG4gICAqIFRoZSAqKnJlYWwgbWF0Y2hpbmcga2V5KiosIG5vdCBhIGZhbGxiYWNrLiBUaGlzIGlzIHdoYXQgZmluZHMgdGhlIHRhcmdldCBmb3JcbiAgICogYWxtb3N0IGV2ZXJ5IGZpZWxkLiBTY2hlbWEtY29tcGF0aWJpbGl0eSBjaGVja3MgYmV0d2VlbiB0d28gYnVpbGRzIChgUzYtMDVgKVxuICAgKiBtdXN0IHRoZXJlZm9yZSBjb21wYXJlIGBub2RlUGF0aGAsIG5vdCBqdXN0IHRoZSBmaWVsZCBsaXN0LlxuICAgKlxuICAgKiBTZWUgYGRvY3Mvc3lzdGVtLWRlc2lnbi8wNC1zZGsubWRgIGFuZCBgcnVudGltZS9wYS1ydW50aW1lLmpzYCAoYGZpbmRUYXJnZXRzYCkuXG4gICAqL1xuICBub2RlUGF0aDogc3RyaW5nXG4gIC8qKiBOYW1lIGRlY2xhcmVkIGluIGBAY2NjbGFzcygnLi4uJylgIOKAlCBOT1QgYGNvbnN0cnVjdG9yLm5hbWVgLiAqL1xuICBjb21wb25lbnQ6IHN0cmluZ1xuICBwcm9wZXJ0eTogc3RyaW5nXG4gIC8qKlxuICAgKiBgYWxsYDogdGhlIGZpZWxkIG1lcmdlcyAqKm11bHRpcGxlIGluc3RhbmNlcyB0aGF0IHNoYXJlIHRoZSBzYW1lIGBub2RlUGF0aGAqKiDigJRcbiAgICogYSBnYW1lIG9iamVjdCB3aXRoIGEgc2NyaXB0IHRoYXQgZ290IGR1cGxpY2F0ZWQuIFRoZSBydW50aW1lIGFwcGxpZXMgdGhlIHZhbHVlXG4gICAqIHRvICoqZXZlcnkqKiBtYXRjaGluZyBub2RlLCBub3QganVzdCB0aGUgZmlyc3Qgb25lOyBldmVyeSBjb3B5IGdldHMgdGhlIHNhbWVcbiAgICogdmFsdWUuXG4gICAqXG4gICAqIEFic2VudCA9IGFwcGx5IG9ubHkgdG8gdGhlIGZpcnN0IG1hdGNoaW5nIG5vZGUgKHRoZSBzY2hlbWEgdjEgYmVoYXZpb3IpLlxuICAgKi9cbiAgbWF0Y2g/OiAnYWxsJ1xuICAvKiogTnVtYmVyIG9mIHNjZW5lIGluc3RhbmNlcyBtZXJnZWQgaW50byB0aGlzIGZpZWxkOyBwcmVzZW50IG9ubHkgd2l0aCBgbWF0Y2g6ICdhbGwnYC4gSW5mb3JtYXRpb25hbCBmb3IgdGhlIFVJLiAqL1xuICBpbnN0YW5jZXM/OiBudW1iZXJcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQYUZpZWxkIHtcbiAgLyoqXG4gICAqIFNob3J0IGBub2RlVXVpZGAgKyBgLmAgKyBwcm9wZXJ0eSBuYW1lLlxuICAgKlxuICAgKiBTdGFibGUgYWNyb3NzIG5vZGUgcmVuYW1lcywgYW5kIGRpZmZlcmVudCBmb3IgdHdvIGNvbXBvbmVudHMgb2YgdGhlIHNhbWUgdHlwZVxuICAgKiBvbiBkaWZmZXJlbnQgbm9kZXMg4oCUIHdoaWNoIGEgYmFyZSBwcm9wZXJ0eSBuYW1lIGNhbm5vdCBnaXZlIHlvdS5cbiAgICovXG4gIGlkOiBzdHJpbmdcbiAgdGFyZ2V0OiBGaWVsZFRhcmdldFxuICB0eXBlOiBGaWVsZFR5cGVcbiAgZGVmYXVsdDogdW5rbm93blxuICBzZWN0aW9uOiBzdHJpbmdcbiAgbGFiZWw6IHN0cmluZ1xuICBvcmRlcj86IG51bWJlclxuICBtaW4/OiBudW1iZXJcbiAgbWF4PzogbnVtYmVyXG4gIHN0ZXA/OiBudW1iZXJcbiAgb3B0aW9ucz86IHN0cmluZ1tdXG4gIC8qKlxuICAgKiBDaG9pY2VzIGZvciBhICoqbnVtZXJpYyBlbnVtKiogZmllbGQuIGB0eXBlYCBzdGF5cyBgbnVtYmVyYCAodGhlIHNjZW5lIHN0b3JlcyB0aGVcbiAgICogZW51bSBhcyBhIG51bWJlcik7IHRoaXMgb25seSB0ZWxscyB0aGUgd2ViIGZvcm0gdG8gcmVuZGVyIGEgZHJvcGRvd24gaW5zdGVhZCBvZiBhXG4gICAqIG51bWJlciBib3guIEFkZGl0aXZlOiBhIHJlYWRlciB0aGF0IGRvZXMgbm90IGtub3cgdGhpcyBrZXkgc3RpbGwgc2VlcyBgbnVtYmVyYC5cbiAgICovXG4gIGVudW1WYWx1ZXM/OiBBcnJheTx7IHZhbHVlOiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfT5cbiAgLyoqIFNpemUgY2FwIGZvciBpbWFnZS9hdWRpbyBmaWVsZHMgdGhlIHVzZXIgcmVwbGFjZXMgb24gdGhlIHdlYi4gKi9cbiAgbWF4Qnl0ZXM/OiBudW1iZXJcbiAgaGVscD86IHN0cmluZ1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBhU2VjdGlvbiB7XG4gIG5hbWU6IHN0cmluZ1xuICBvcmRlcjogbnVtYmVyXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGFTY2hlbWEge1xuICBzY2hlbWFWZXJzaW9uOiBudW1iZXJcbiAgLyoqXG4gICAqIFRoZSBleHRyYWN0b3IgKGBleHRyYWN0U2NoZW1hYCkgKiphbHdheXMqKiB3cml0ZXMgYCdleHBsaWNpdCdgOiBvbmx5IGZpZWxkc1xuICAgKiBtYXJrZWQgd2l0aCBgQHBhRmllbGRgIGFyZSBleHBvcnRlZC4gVGhlcmUgaXMgbm8gYXV0by1kZXRlY3QtZXZlcnktcHJvcGVydHkgbW9kZVxuICAgKiBhbnltb3JlIOKAlCBtYXJrIG5vdGhpbmcgYW5kIHRoZSBzY2hlbWEgaXMgZW1wdHksIHJhdGhlciB0aGFuIGV4cG9zaW5nIGV2ZXJ5IHNjYWxhclxuICAgKiBwcm9wZXJ0eSBvZiB0aGUgY29tcG9uZW50LlxuICAgKlxuICAgKiBUaGUgdW5pb24gc3RpbGwgaW5jbHVkZXMgYCdhdXRvJ2Agb25seSB0byAqKnJlYWQqKiBvbGQgdXBsb2FkZWQgc2NoZW1hcyAodGhlIHdlYlxuICAgKiBhbmQgcnVudGltZSBtdXN0IHRvbGVyYXRlIGl0KS4gVGhlIGV4dHJhY3RvciBuZXZlciB3cml0ZXMgdGhpcyB2YWx1ZSBhbnltb3JlLlxuICAgKi9cbiAgbW9kZTogJ2V4cGxpY2l0JyB8ICdhdXRvJ1xuICBzZWN0aW9uczogUGFTZWN0aW9uW11cbiAgZmllbGRzOiBQYUZpZWxkW11cbn1cblxuLyoqIFNob3J0ZW4gYSB1dWlkIGZvciBhIGZpZWxkIGlkLiBTaXggY2hhcmFjdGVycyBhcmUgZW5vdWdoIHRvIGRpc3Rpbmd1aXNoIHdpdGhpbiBvbmUgc2NlbmUuICovXG5leHBvcnQgY29uc3Qgc2hvcnRVdWlkID0gKHV1aWQ6IHN0cmluZyk6IHN0cmluZyA9PiB1dWlkLnJlcGxhY2UoLy0vZywgJycpLnNsaWNlKDAsIDYpXG5cbmV4cG9ydCBjb25zdCBtYWtlRmllbGRJZCA9IChub2RlVXVpZDogc3RyaW5nLCBwcm9wZXJ0eTogc3RyaW5nKTogc3RyaW5nID0+XG4gIGAke3Nob3J0VXVpZChub2RlVXVpZCl9LiR7cHJvcGVydHl9YFxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IFBsYW50U2hvcENvbXBvbmVudCB9IGZyb20gJy4uL0xldmVsL1BsYW50U2hvcENvbXBvbmVudCc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1NlbGxRdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBTZWxsUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYW50U2hvcENvbXBvbmVudCxcclxuICAgICAgICB0b29sdGlwOiAn0J/RgNC40LvQsNCy0L7Quiwg0L3QsCDQutC+0YLQvtGA0L7QvCDQvdC10L7QsdGF0L7QtNC40LzQviDQv9GA0L7QtNCw0LLQsNGC0Ywg0YLQvtCy0LDRgNGLJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc2hvcDogUGxhbnRTaG9wQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBtaW46IDEsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C40YfQtdGB0YLQstC+INC10LTQuNC90LjRhiDRgtC+0LLQsNGA0LAsINC60L7RgtC+0YDQvtC1INC90LXQvtCx0YXQvtC00LjQvNC+INC/0YDQvtC00LDRgtGMJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcmVxdWlyZWRTYWxlczogbnVtYmVyID0gNTtcclxuXHJcbiAgICBwcml2YXRlIHNhbGVzQ291bnQ6IG51bWJlciA9IDA7XHJcbiAgICBwcml2YXRlIGlzU3Vic2NyaWJlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHB1YmxpYyBvdmVycmlkZSBJbml0KHF1ZXN0VmlldzogUXVlc3RWaWV3LCBwbGF5ZXI6IFBsYXllcik6IHZvaWQge1xyXG4gICAgICAgIHN1cGVyLkluaXQocXVlc3RWaWV3LCBwbGF5ZXIpO1xyXG5cclxuICAgICAgICB0aGlzLnNhbGVzQ291bnQgPSAwO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMuc2hvcCB8fCAhdGhpcy5zaG9wLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1NlbGxRdWVzdF0gUGxhbnRTaG9wQ29tcG9uZW50IGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVByb2dyZXNzKCk7XHJcblxyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTdWJzY3JpYmVkIHx8ICF0aGlzLnNob3AgfHwgIXRoaXMuc2hvcC5pc1ZhbGlkIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zaG9wLm5vZGUub24oUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCwgdGhpcy5Pbkl0ZW1Tb2xkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy5zaG9wIHx8ICF0aGlzLnNob3AuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnNob3Aubm9kZS5vZmYoUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCwgdGhpcy5Pbkl0ZW1Tb2xkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uSXRlbVNvbGQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zYWxlc0NvdW50Kys7XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3MoKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc2FsZXNDb3VudCA+PSB0aGlzLnJlcXVpcmVkU2FsZXMpIHtcclxuICAgICAgICAgICAgdGhpcy5TZXRDb21wbGV0ZSgpO1xyXG4gICAgICAgICAgICB0aGlzLlVuc3Vic2NyaWJlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVXBkYXRlUHJvZ3Jlc3MoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0Vmlldykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIucHJvZ3Jlc3MgPSBNYXRoLm1pbih0aGlzLnNhbGVzQ291bnQgLyB0aGlzLnJlcXVpcmVkU2FsZXMsIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3LmNvdW50ZXJMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwuc3RyaW5nID0gYCR7dGhpcy5zYWxlc0NvdW50fS8ke3RoaXMucmVxdWlyZWRTYWxlc31gO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmUoKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIElUcmlnZ2VyRXZlbnQsIEJveENvbGxpZGVyIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vLi4vR2FtZXBsYXkvUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1Nsb3dab25lQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIFNsb3dab25lQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQm94Q29sbGlkZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0YDQuNCz0LPQtdGAINC30L7QvdGLINC30LDQvNC10LTQu9C10L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdHJpZ2dlckNvbGxpZGVyOiBCb3hDb2xsaWRlciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlT25Db2xsaXNpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQ29sbGlzaW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUNvbGxpc2lvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlT25Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1Nsb3dab25lQ29tcG9uZW50XSBUcmlnZ2VyIEJveENvbGxpZGVyINC90LUg0L3QsNC30L3QsNGH0LXQvSEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLk9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMuT25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcGxheWVyLm1vdmVtZW50Q29tcG9uZW50Py5FbnRlclNsb3dab25lKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFeGl0KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwbGF5ZXIubW92ZW1lbnRDb21wb25lbnQ/LkV4aXRTbG93Wm9uZSgpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgVmVjMywgUXVhdCwgUmlnaWRCb2R5LCBFbnVtIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgQ29sbGVjdG9yIH0gZnJvbSAnLi4vQ29sbGVjdG9yJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1N0b3JhZ2VXb3JrZXInKVxyXG5leHBvcnQgY2xhc3MgU3RvcmFnZVdvcmtlciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IENvbGxlY3RvcixcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC70LvQtdC60YLQvtGAINGB0L7RgtGA0YPQtNC90LjQutCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgY29sbGVjdG9yOiBDb2xsZWN0b3IgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAg0YHQtNCw0YfQuCDRgNC10YHRg9GA0YHQvtCyINGDINC/0YDQuNC70LDQstC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBzaG9wUG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cd0L7QtNCwINGB0LrQu9Cw0LTQsCBGaWVsZFN0b3JhZ2UnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmaWVsZFN0b3JhZ2VOb2RlOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBsYW50VHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDRgNCw0YHRgtC10L3QuNC5LCDQutC+0YLQvtGA0YvQtSDQv9C10YDQtdCy0L7Qt9C40YIg0YHQvtGC0YDRg9C00L3QuNC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRUeXBlOiBQbGFudFR5cGUgPSBQbGFudFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQnNCw0LrRgdC40LzQsNC70YzQvdC+0LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0YDQsNGB0YLQtdC90LjQuSDQstC+INCy0L3Rg9GC0YDQtdC90L3QtdC8INGF0YDQsNC90LjQu9C40YnQtScsXHJcbiAgICAgICAgbWluOiAxLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBtYXhQbGFudHMgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQodC60L7RgNC+0YHRgtGMINC/0LXRgNC10LTQstC40LbQtdC90LjRjycsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBtb3ZlU3BlZWQgPSA1O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0L/QvtCy0L7RgNC+0YLQsCDQsiDQs9GA0LDQtNGD0YHQsNGFINCyINGB0LXQutGD0L3QtNGDJyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQgPSA3MjA7XHJcblxyXG4gICAgcHJpdmF0ZSBzdG9yZWRQbGFudHMgPSAwO1xyXG4gICAgcHJpdmF0ZSByZXNlcnZlZFBsYW50cyA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBvbk1vdmVDb21wbGV0ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSByZWFkb25seSBtb3ZlbWVudERpcmVjdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IGN1cnJlbnRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IG5leHRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IHRhcmdldFJvdGF0aW9uID0gbmV3IFF1YXQoKTtcclxuICAgIHByaXZhdGUgaXNBdFN0b3JhZ2UgPSBmYWxzZTtcclxuICAgIHByaXZhdGUgaXNBdFNob3AgPSBmYWxzZTtcclxuXHJcbiAgICBwcml2YXRlIGluaXRpYWxXb3JsZFkgPSAwO1xyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmluaXRpYWxXb3JsZFkgPSB0aGlzLm5vZGUud29ybGRQb3NpdGlvbi55O1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMuY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tTdG9yYWdlV29ya2VyXSBDb2xsZWN0b3IgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRTdG9yYWdlTm9kZSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbU3RvcmFnZVdvcmtlcl0gRmllbGRTdG9yYWdlIE5vZGUgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuc2hvcFBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tTdG9yYWdlV29ya2VyXSBTaG9wIHBvaW50IGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLmNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1N0b3JhZ2VXb3JrZXJdIENvbGxlY3Rpb24gcG9pbnQgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvci5hY2NlcHRlZFBsYW50VHlwZSA9IHRoaXMucGxhbnRUeXBlO1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yLmVuYWJsZWQgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG9TdG9yYWdlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRQb3NpdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGC0L/RgNCw0LLQu9GP0LXRgiDRgdC+0YLRgNGD0LTQvdC40LrQsCDQuiDRgdC60LvQsNC00YMuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgTW92ZVRvU3RvcmFnZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRTdG9yYWdlTm9kZSB8fCAhdGhpcy5maWVsZFN0b3JhZ2VOb2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1N0b3JhZ2VXb3JrZXJdIEZpZWxkU3RvcmFnZSBOb2RlIGlzIGludmFsaWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNBdFN0b3JhZ2UgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmlzQXRTaG9wID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yIS5lbmFibGVkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuTW92ZVRvKHRoaXMuZmllbGRTdG9yYWdlTm9kZS53b3JsZFBvc2l0aW9uLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuaXNBdFN0b3JhZ2UgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmNvbGxlY3RvciEuZW5hYmxlZCA9IHRydWU7XHJcblxyXG4gICAgICAgICAgICBjb25zb2xlLmxvZygnW1N0b3JhZ2VXb3JrZXJdIFJlYWNoZWQgc3RvcmFnZSEnKTtcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YLQv9GA0LDQstC70Y/QtdGCINGB0L7RgtGA0YPQtNC90LjQutCwINC6INC/0YDQuNC70LDQstC60YMuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgTW92ZVRvU2hvcCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuc2hvcFBvaW50IHx8ICF0aGlzLnNob3BQb2ludC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tTdG9yYWdlV29ya2VyXSBTaG9wIHBvaW50IGlzIGludmFsaWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNBdFN0b3JhZ2UgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmlzQXRTaG9wID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yIS5lbmFibGVkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuTW92ZVRvKHRoaXMuc2hvcFBvaW50LndvcmxkUG9zaXRpb24sICgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5pc0F0U2hvcCA9IHRydWU7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yIS5lbmFibGVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbU3RvcmFnZVdvcmtlcl0gUmVhY2hlZCBzaG9wIScpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQvNC10YnQsNC10YIg0YHQvtGC0YDRg9C00L3QuNC60LAg0Log0YPQutCw0LfQsNC90L3QvtC5INC80LjRgNC+0LLQvtC5INC/0L7Qt9C40YbQuNC4LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE1vdmVUbyh0YXJnZXRQb3NpdGlvbjogVmVjMywgb25Db21wbGV0ZT86ICgpID0+IHZvaWQpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbmV3IFZlYzModGFyZ2V0UG9zaXRpb24ueCwgdGhpcy5pbml0aWFsV29ybGRZLCB0YXJnZXRQb3NpdGlvbi56KTtcclxuXHJcbiAgICAgICAgdGhpcy5vbk1vdmVDb21wbGV0ZSA9IG9uQ29tcGxldGUgPz8gbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHQvdC+0LLQu9GP0LXRgiDQtNCy0LjQttC10L3QuNC1INC4INC/0L7QstC+0YDQvtGCINGB0L7RgtGA0YPQtNC90LjQutCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5nZXRXb3JsZFBvc2l0aW9uKHRoaXMuY3VycmVudFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgdGhpcy5tb3ZlbWVudERpcmVjdGlvbi5zZXQoXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueCAtIHRoaXMuY3VycmVudFBvc2l0aW9uLngsXHJcbiAgICAgICAgICAgIDAsXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueiAtIHRoaXMuY3VycmVudFBvc2l0aW9uLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSB0aGlzLm1vdmVtZW50RGlyZWN0aW9uLmxlbmd0aCgpO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gMC4wNSkge1xyXG4gICAgICAgICAgICB0aGlzLkZpbmlzaE1vdmVtZW50KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQvtGCINCyINC90LDQv9GA0LDQstC70LXQvdC40Lgg0LTQstC40LbQtdC90LjRjy5cclxuICAgICAgICBjb25zdCB0YXJnZXRZYXcgPVxyXG4gICAgICAgICAgICAoTWF0aC5hdGFuMih0aGlzLm1vdmVtZW50RGlyZWN0aW9uLngsIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ueikgKiAxODApIC8gTWF0aC5QSTtcclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRSb3RhdGlvbi5zZXQodGhpcy5ub2RlLndvcmxkUm90YXRpb24pO1xyXG5cclxuICAgICAgICBjb25zdCBjdXJyZW50RXVsZXIgPSB0aGlzLm5vZGUuZXVsZXJBbmdsZXM7XHJcblxyXG4gICAgICAgIGxldCBhbmdsZURpZmZlcmVuY2UgPSB0YXJnZXRZYXcgLSBjdXJyZW50RXVsZXIueTtcclxuXHJcbiAgICAgICAgd2hpbGUgKGFuZ2xlRGlmZmVyZW5jZSA+IDE4MCkge1xyXG4gICAgICAgICAgICBhbmdsZURpZmZlcmVuY2UgLT0gMzYwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgd2hpbGUgKGFuZ2xlRGlmZmVyZW5jZSA8IC0xODApIHtcclxuICAgICAgICAgICAgYW5nbGVEaWZmZXJlbmNlICs9IDM2MDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJvdGF0aW9uU3RlcCA9IHRoaXMucm90YXRpb25TcGVlZCAqIGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25EZWx0YSA9IE1hdGgubWF4KC1yb3RhdGlvblN0ZXAsIE1hdGgubWluKHJvdGF0aW9uU3RlcCwgYW5nbGVEaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcihcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLngsXHJcbiAgICAgICAgICAgIGN1cnJlbnRFdWxlci55ICsgcm90YXRpb25EZWx0YSxcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXQvNC10YnQtdC90LjQtSDQv9C+INCz0L7RgNC40LfQvtC90YLQsNC70YzQvdC+0Lkg0L/Qu9C+0YHQutC+0YHRgtC4LlxyXG4gICAgICAgIGNvbnN0IG1vdmVEaXN0YW5jZSA9IE1hdGgubWluKHRoaXMubW92ZVNwZWVkICogZGVsdGFUaW1lLCBkaXN0YW5jZSk7XHJcblxyXG4gICAgICAgIFZlYzMuc2NhbGVBbmRBZGQoXHJcbiAgICAgICAgICAgIHRoaXMubmV4dFBvc2l0aW9uLFxyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRQb3NpdGlvbixcclxuICAgICAgICAgICAgdGhpcy5tb3ZlbWVudERpcmVjdGlvbixcclxuICAgICAgICAgICAgbW92ZURpc3RhbmNlLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMubmV4dFBvc2l0aW9uKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHRgNCw0LHQsNGC0YvQstCw0LXRgiDQt9Cw0L/RgNC+0YEg0YHQutC70LDQtNCwINC90LAg0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90LjQtSDQvNC10YHRgtCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE9uQ2FwYWNpdHlSZXF1ZXN0KFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRUeXBlLFxyXG4gICAgICAgIGFtb3VudDogbnVtYmVyLFxyXG4gICAgICAgIG9uQ29tcGxldGU6IChyZXNlcnZlZEFtb3VudDogbnVtYmVyKSA9PiB2b2lkLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzQXRTdG9yYWdlIHx8IHBsYW50VHlwZSAhPT0gdGhpcy5wbGFudFR5cGUgfHwgYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgb25Db21wbGV0ZSgwKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgYXZhaWxhYmxlU3BhY2UgPSB0aGlzLm1heFBsYW50cyAtIHRoaXMuc3RvcmVkUGxhbnRzIC0gdGhpcy5yZXNlcnZlZFBsYW50cztcclxuICAgICAgICBjb25zdCByZXNlcnZlZEFtb3VudCA9IE1hdGgubWluKE1hdGguZmxvb3IoYW1vdW50KSwgTWF0aC5tYXgoMCwgYXZhaWxhYmxlU3BhY2UpKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZFBsYW50cyArPSByZXNlcnZlZEFtb3VudDtcclxuXHJcbiAgICAgICAgb25Db21wbGV0ZShyZXNlcnZlZEFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C+0LvRg9GH0LDQtdGCINGA0LDRgdGC0LXQvdC40Y8sINC00LvRjyDQutC+0YLQvtGA0YvRhSDRgNCw0L3QtdC1INCx0YvQu9C+INC30LDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QviDQvNC10YHRgtC+LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE9uUmVzb3VyY2VzQ29sbGVjdGVkUmVzZXJ2ZWQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHBsYW50VHlwZSAhPT0gdGhpcy5wbGFudFR5cGUgfHwgYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgYWNjZXB0ZWRBbW91bnQgPSBNYXRoLm1pbihhbW91bnQsIHRoaXMucmVzZXJ2ZWRQbGFudHMpO1xyXG5cclxuICAgICAgICBpZiAoYWNjZXB0ZWRBbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnJlc2VydmVkUGxhbnRzIC09IGFjY2VwdGVkQW1vdW50O1xyXG4gICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzICs9IGFjY2VwdGVkQW1vdW50O1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yZWRQbGFudHMgPj0gdGhpcy5tYXhQbGFudHMpIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tTdG9yYWdlV29ya2VyXSBJbnZlbnRvcnkgaXMgZnVsbCEgR29pbmcgdG8gc2hvcC4nKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuTW92ZVRvU2hvcCgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YHQstC+0LHQvtC20LTQsNC10YIg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90YvQtSDQvNC10YHRgtCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE9uUmVsZWFzZVJlc2VydmVkKGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVzZXJ2ZWRQbGFudHMgPSBNYXRoLm1heCgwLCB0aGlzLnJlc2VydmVkUGxhbnRzIC0gYW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uR2V0UmVxdWVzdChcclxuICAgICAgICBwbGFudFR5cGU6IFBsYW50VHlwZSxcclxuICAgICAgICBhbW91bnQ6IG51bWJlcixcclxuICAgICAgICBvbkNvbXBsZXRlOiAoc3VjY2VzczogYm9vbGVhbikgPT4gdm9pZCxcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc0F0U2hvcCkge1xyXG4gICAgICAgICAgICBvbkNvbXBsZXRlKGZhbHNlKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/RgNC+0LLQtdGA0Y/QtdC8INGC0LjQvyDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICAgIGlmIChwbGFudFR5cGUgIT09IHRoaXMucGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoZmFsc2UpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10Lwg0LrQvtC70LjRh9C10YHRgtCy0L4uXHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwIHx8IHRoaXMuc3RvcmVkUGxhbnRzIDwgYW1vdW50KSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoZmFsc2UpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQodC/0LjRgdGL0LLQsNC10Lwg0YDQtdGB0YPRgNGB0YsuXHJcbiAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgLT0gYW1vdW50O1xyXG5cclxuICAgICAgICBjb25zb2xlLmxvZyhgW1N0b3JhZ2VXb3JrZXJdIERlbGl2ZXJlZDogJHthbW91bnR9LiBSZW1haW5pbmc6ICR7dGhpcy5zdG9yZWRQbGFudHN9YCk7XHJcblxyXG4gICAgICAgIG9uQ29tcGxldGUodHJ1ZSk7XHJcblxyXG4gICAgICAgIC8vINCV0YHQu9C4INC30LDQv9Cw0YEg0LfQsNC60L7QvdGH0LjQu9GB0Y8sINCy0L7Qt9Cy0YDQsNGJ0LDQtdC80YHRjyDQvdCwINGB0LrQu9Cw0LQuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmVkUGxhbnRzIDw9IDApIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tTdG9yYWdlV29ya2VyXSBJbnZlbnRvcnkgaXMgZW1wdHkhIFJldHVybmluZyB0byBzdG9yYWdlLicpO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5Nb3ZlVG9TdG9yYWdlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINGC0LXQutGD0YnQtdC1INC/0LXRgNC10LzQtdGJ0LXQvdC40LUuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgRmluaXNoTW92ZW1lbnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMudGFyZ2V0UG9zaXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbnVsbDtcclxuXHJcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB0aGlzLm9uTW92ZUNvbXBsZXRlO1xyXG4gICAgICAgIHRoaXMub25Nb3ZlQ29tcGxldGUgPSBudWxsO1xyXG5cclxuICAgICAgICBjYWxsYmFjaz8uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGdldCBzdG9yZWRBbW91bnQoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5zdG9yZWRQbGFudHM7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oQ29sbGVjdG9yLkVWRU5UX0NBUEFDSVRZX1JFUVVFU1QsIHRoaXMuT25DYXBhY2l0eVJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkUmVzZXJ2ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihDb2xsZWN0b3IuRVZFTlRfUkVMRUFTRV9SRVNFUlZFRCwgdGhpcy5PblJlbGVhc2VSZXNlcnZlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oQ29sbGVjdG9yLkVWRU5UX0dFVF9SRVFVRVNULCB0aGlzLk9uR2V0UmVxdWVzdCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCwgdGhpcy5PbkNhcGFjaXR5UmVxdWVzdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkUmVzZXJ2ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoQ29sbGVjdG9yLkVWRU5UX1JFTEVBU0VfUkVTRVJWRUQsIHRoaXMuT25SZWxlYXNlUmVzZXJ2ZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfR0VUX1JFUVVFU1QsIHRoaXMuT25HZXRSZXF1ZXN0LCB0aGlzKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIEJveENvbGxpZGVyLCBJVHJpZ2dlckV2ZW50IH0gZnJvbSBcImNjXCI7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcyhcIlRyaWdnZXJUZXN0XCIpXHJcbmV4cG9ydCBjbGFzcyBUcmlnZ2VyVGVzdCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgc3RhcnQoKSB7XHJcbiAgICBjb25zdCBjb2xsaWRlciA9IHRoaXMuZ2V0Q29tcG9uZW50KEJveENvbGxpZGVyKTtcclxuXHJcbiAgICBpZiAoIWNvbGxpZGVyKSB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJCb3hDb2xsaWRlciBub3QgZm91bmRcIik7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb2xsaWRlci5vbihcIm9uVHJpZ2dlckVudGVyXCIsIChldmVudDogSVRyaWdnZXJFdmVudCkgPT4ge1xyXG4gICAgICBjb25zb2xlLmxvZyhcIltURVNUXSBFTlRFUjpcIiwgZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLm5hbWUpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29sbGlkZXIub24oXCJvblRyaWdnZXJTdGF5XCIsIChldmVudDogSVRyaWdnZXJFdmVudCkgPT4ge1xyXG4gICAgICBjb25zb2xlLmxvZyhcIltURVNUXSBTVEFZOlwiLCBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUubmFtZSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zb2xlLmxvZyhcIltURVNUXSBMaXN0ZW5lciByZWdpc3RlcmVkOlwiLCBjb2xsaWRlci5uZWVkVHJpZ2dlckV2ZW50KTtcclxuICB9XHJcbn1cclxuIiwiLy8gQVVUTy1HRU5FUkFURUQgZnJvbSBwYWNrYWdlcy9zZGsvc3JjLyDigJQgZG8gbm90IGVkaXQgaGVyZS5cbi8vIFNvdXJjZSBhbmQgcmF0aW9uYWxlOiBwYWNrYWdlcy9zZGsvc2NyaXB0cy9idWlsZC1jb2Nvcy5tanNcbi8qKlxuICogVmVyc2lvbiBj4bunYSBgQHBhL3Nka2Ag4oCUICoqbeG7mXQqKiBo4bqxbmcgxJHhu4MgY2jhu5cgxJHhu41jIHZlcnNpb24ga2jDtG5nIHBo4bqjaSBoYXJkY29kZS5cbiAqXG4gKiBTZXJ2ZXIgc28gYG1ldGEuc2RrVmVyc2lvbmAgduG7m2kgYE1JTl9TREtfVkVSU0lPTmAsIHbDoCBlZGl0b3IgZ2hpIGdpw6EgdHLhu4sgbsOgeSB2w6BvIHBheWxvYWQga2hpIGJ1aWxkLiBIYWlcbiAqIGNo4buXIHThu7Ega2hhaSBz4buRIGzDoCBoYWkgY2jhu5cgbOG7h2NoIMSRxrDhu6NjOyBo4bqxbmcgbsOgeSDEkWkga8OobSBgcGFja2FnZS5qc29uYCAodGVzdCBgdmVyc2lvbi50ZXN0Lm1qc2Aga2hvw6EgbOG6oWkpLlxuICovXG5leHBvcnQgY29uc3QgU0RLX1ZFUlNJT04gPSAnMS4xLjAnXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUgfSBmcm9tICdjYyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1dvcmxkU3RvcmFnZVZpZXcnKVxyXG5leHBvcnQgY2xhc3MgV29ybGRTdG9yYWdlVmlldyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBbTm9kZV0gfSlcclxuICAgIHB1YmxpYyBpdGVtTm9kZXM6IE5vZGVbXSA9IFtdO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TZXRWYWx1ZSgwKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YLQvtCx0YDQsNC20LDQtdGCINC30LDQtNCw0L3QvdC+0LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0L/RgNC10LTQvNC10YLQvtCyLlxyXG4gICAgICog0JLRgdC10LPQtNCwINC+0YLQvtCx0YDQsNC20LDRjtGC0YHRjyDQv9C10YDQstGL0LUgTiDRjdC70LXQvNC10L3RgtC+0LIg0LzQsNGB0YHQuNCy0LAuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBTZXRWYWx1ZSh2YWx1ZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY291bnQgPSBOdW1iZXIuaXNGaW5pdGUodmFsdWUpXHJcbiAgICAgICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5taW4odGhpcy5pdGVtTm9kZXMubGVuZ3RoLCBNYXRoLmZsb29yKHZhbHVlKSkpXHJcbiAgICAgICAgICAgIDogMDtcclxuXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLml0ZW1Ob2Rlcy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtTm9kZXNbaV07XHJcblxyXG4gICAgICAgICAgICBpZiAoIWl0ZW0pIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpdGVtLmFjdGl2ZSA9IGkgPCBjb3VudDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbn1cclxuIl19