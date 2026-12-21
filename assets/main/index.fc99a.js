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
          this.purchaseCostLabel.string = "x" + remainingCost;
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
        _proto.StartHarvest = function StartHarvest() {
          this.events.emit(Collector.EVENT_HARVEST_STARTED);
        };
        _proto.EndHarvest = function EndHarvest() {
          this.events.emit(Collector.EVENT_HARVEST_FINISHED);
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
      }(Component), _class3.EVENT_COLLECTED = 'collected', _class3.EVENT_GET_REQUEST = 'get-request', _class3.EVENT_CAPACITY_REQUEST = 'capacity-request', _class3.EVENT_COLLECTED_RESERVED = 'collected-reserved', _class3.EVENT_RELEASE_RESERVED = 'release-reserved', _class3.EVENT_HARVEST_STARTED = 'harvest-started', _class3.EVENT_HARVEST_FINISHED = 'harvest-finished', _class3), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "collectionPoint", [_dec2], {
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
          _this.activeHarvestCollector = null;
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
          this.FinishPlayerHarvest();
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
          var _this$activeHarvestCo,
            _this$growthTween2,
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
          this.activeHarvestCollector = isPlayerCollector ? collector : null;
          this.hasPlant = false;
          this.isFullyGrown = false;
          this.isHarvesting = true;
          (_this$activeHarvestCo = this.activeHarvestCollector) == null || _this$activeHarvestCo.StartHarvest();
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
              _this2.FinishPlayerHarvest();
              return;
            }
            plantNode.active = false;
            _this2.harvestTween = null;
            _this2.isHarvesting = false;
            _this2.FinishPlayerHarvest();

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
        _proto.FinishPlayerHarvest = function FinishPlayerHarvest() {
          var _this$activeHarvestCo2;
          if ((_this$activeHarvestCo2 = this.activeHarvestCollector) != null && _this$activeHarvestCo2.isValid) {
            this.activeHarvestCollector.EndHarvest();
          }
          this.activeHarvestCollector = null;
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
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, RigidBody, SkeletalAnimation, AnimationClip, Node, Enum, Vec3, Quat, Component, Field, FieldStorage, Collector, PlantType, ObjectPool, PoolItemType;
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
      SkeletalAnimation = module.SkeletalAnimation;
      AnimationClip = module.AnimationClip;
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
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15;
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
        type: SkeletalAnimation,
        tooltip: 'Анимации сотрудника'
      }), _dec7 = property({
        type: AnimationClip,
        tooltip: 'Анимация ожидания'
      }), _dec8 = property({
        type: AnimationClip,
        tooltip: 'Анимация бега'
      }), _dec9 = property({
        type: AnimationClip,
        tooltip: 'Анимация передачи ресурсов'
      }), _dec10 = property({
        tooltip: 'Скорость передвижения'
      }), _dec11 = property({
        tooltip: 'Скорость поворота в градусах в секунду'
      }), _dec12 = property({
        tooltip: 'Максимальное количество растений'
      }), _dec13 = property({
        tooltip: 'Интервал повторного поиска готовых растений',
        min: 0.1
      }), _dec14 = property({
        type: Node,
        tooltip: 'Точка входа на поле'
      }), _dec15 = property({
        type: Enum(PoolItemType),
        tooltip: 'Тип летающего объекта в пуле'
      }), _dec16 = property({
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
          _initializerDefineProperty(_this, "skeletalAnimation", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "idleAnimation", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "runAnimation", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "stashAnimation", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moveSpeed", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxPlants", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "searchInterval", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldEntryPoint", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flyingObjectType", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantType", _descriptor15, _assertThisInitialized(_this));
          _this.storedPlants = 0;
          _this.targetPosition = null;
          _this.onMoveComplete = null;
          _this.currentGardenBed = null;
          _this.searchTimer = 0;
          _this.isWaitingForStashAnimation = false;
          _this.currentAnimationName = '';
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
          this.PlayAnimation(this.idleAnimation);
          this.GoToFieldEntry();
        };
        _proto.update = function update(deltaTime) {
          // Во время передачи ресурсов ждём окончания Stash.
          if (this.isWaitingForStashAnimation) {
            if (this.isWaitingForStashAnimation) {
              return;
            }
            return;
          }
          if (this.currentGardenBed && !this.currentGardenBed.IsReadyForHarvest) {
            this.CancelCurrentTarget();
            this.FindNextGardenBed();
          }
          if (this.targetPosition) {
            this.UpdateMovement(deltaTime);
            return;
          }
          if (!this.currentGardenBed) {
            this.PlayAnimation(this.idleAnimation);
            this.searchTimer -= deltaTime;
            if (this.searchTimer <= 0) {
              this.FindNextGardenBed();
            }
          }
        };
        _proto.PlayAnimation = function PlayAnimation(animation) {
          if (!this.skeletalAnimation || !animation) {
            return;
          }
          if (this.currentAnimationName === animation.name) {
            return;
          }
          this.currentAnimationName = animation.name;
          this.skeletalAnimation.play(animation.name);
        };
        _proto.MoveTo = function MoveTo(targetPosition, onComplete) {
          this.targetPosition = new Vec3(targetPosition.x, this.initialWorldY, targetPosition.z);
          this.onMoveComplete = onComplete != null ? onComplete : null;
          this.PlayAnimation(this.runAnimation);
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
        };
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
        };
        _proto.FindNextGardenBed = function FindNextGardenBed() {
          var _this3 = this;
          if (!this.field || !this.collector || !this.collector.enabled) {
            this.PlayAnimation(this.idleAnimation);
            return;
          }
          var gardenBed = this.FindNearestReadyGardenBed();
          if (!gardenBed) {
            this.currentGardenBed = null;
            this.targetPosition = null;
            this.onMoveComplete = null;
            this.searchTimer = this.searchInterval;
            this.PlayAnimation(this.idleAnimation);
            return;
          }
          this.currentGardenBed = gardenBed;
          this.MoveTo(gardenBed.node.worldPosition, function () {
            _this3.OnArrivedAtGardenBed(gardenBed);
          });
        };
        _proto.OnArrivedAtGardenBed = function OnArrivedAtGardenBed(gardenBed) {
          if (!gardenBed.isValid || !gardenBed.IsReadyForHarvest || !this.collector || !this.collector.enabled) {
            this.currentGardenBed = null;
            this.searchTimer = 0;
            return;
          }
          gardenBed.CollectPlant(this.collector);
          if (!gardenBed.IsReadyForHarvest) {
            return;
          }
          this.currentGardenBed = null;
          this.searchTimer = this.searchInterval;
        };
        _proto.CancelCurrentTarget = function CancelCurrentTarget() {
          this.currentGardenBed = null;
          this.targetPosition = null;
          this.onMoveComplete = null;
          this.searchTimer = 0;
          this.PlayAnimation(this.idleAnimation);
        };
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
          this.PlayAnimation(this.runAnimation);
          this.movementDirection.normalize();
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
          var moveDistance = Math.min(this.moveSpeed * deltaTime, distance);
          Vec3.scaleAndAdd(this.nextPosition, this.currentPosition, this.movementDirection, moveDistance);
          this.node.setWorldPosition(this.nextPosition);
        };
        _proto.FinishMovement = function FinishMovement() {
          if (!this.targetPosition) {
            return;
          }
          this.node.setWorldPosition(this.targetPosition);
          this.targetPosition = null;
          this.PlayAnimation(this.idleAnimation);
          var callback = this.onMoveComplete;
          this.onMoveComplete = null;
          callback == null || callback();
        };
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
          if (this.storedPlants <= 0 || !this.fieldStorage || !this.collector || !this.collector.collectionPoint || !this.fieldStorage.collectionPoint) {
            console.error('[PlantWorker] Cannot stash plants. Check references!');
            return;
          }
          this.StartStashAnimation();
        };
        _proto.StartStashAnimation = function StartStashAnimation() {
          this.isWaitingForStashAnimation = true;
          this.currentAnimationName = '';
          if (!this.skeletalAnimation || !this.stashAnimation) {
            console.warn('[PlantWorker] Stash animation is not assigned. Skipping animation.');
            this.isWaitingForStashAnimation = false;
            this.SendPlantsToStorage();
            return;
          }
          this.skeletalAnimation.once(SkeletalAnimation.EventType.FINISHED, this.OnStashAnimationFinished, this);
          this.skeletalAnimation.play(this.stashAnimation.name);
        };
        _proto.OnStashAnimationFinished = function OnStashAnimationFinished() {
          this.isWaitingForStashAnimation = false;
          this.currentAnimationName = '';
          this.SendPlantsToStorage();
        };
        _proto.SendPlantsToStorage = function SendPlantsToStorage() {
          var _ObjectPool$Instance,
            _this6 = this;
          if (this.storedPlants <= 0 || !this.fieldStorage || !this.collector || !this.collector.collectionPoint || !this.fieldStorage.collectionPoint) {
            console.error('[PlantWorker] Cannot send plants to storage. Check references!');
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
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "skeletalAnimation", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "idleAnimation", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "runAnimation", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "stashAnimation", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "moveSpeed", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 720;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "maxPlants", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "searchInterval", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "fieldEntryPoint", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "flyingObjectType", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PoolItemType.Flowers;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec16], {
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
          _this.isHarvesting = false;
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
          var newState = this.isHarvesting ? PlayerState.Collect : this.movement.currentSpeed > this.minWalkSpeed ? PlayerState.Walk : PlayerState.Stay;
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
          var _this$collector, _this$collector2, _this$collector3, _this$collector4, _this$collector5, _this$collector6, _this$collector7;
          (_this$collector = this.collector) == null || _this$collector.events.on(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
          (_this$collector2 = this.collector) == null || _this$collector2.events.on(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
          (_this$collector3 = this.collector) == null || _this$collector3.events.on(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector4 = this.collector) == null || _this$collector4.events.on(Collector.EVENT_COLLECTED_RESERVED, this.OnReservedResourcesCollected, this);
          (_this$collector5 = this.collector) == null || _this$collector5.events.on(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReservedCapacity, this);
          (_this$collector6 = this.collector) == null || _this$collector6.events.on(Collector.EVENT_HARVEST_STARTED, this.OnHarvestStarted, this);
          (_this$collector7 = this.collector) == null || _this$collector7.events.on(Collector.EVENT_HARVEST_FINISHED, this.OnHarvestFinished, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$collector8, _this$collector9, _this$collector10, _this$collector11, _this$collector12, _this$collector13, _this$collector14;
          (_this$collector8 = this.collector) == null || _this$collector8.events.off(Collector.EVENT_COLLECTED, this.OnResourcesCollected, this);
          (_this$collector9 = this.collector) == null || _this$collector9.events.off(Collector.EVENT_GET_REQUEST, this.OnGetRequest, this);
          (_this$collector10 = this.collector) == null || _this$collector10.events.off(Collector.EVENT_CAPACITY_REQUEST, this.OnCapacityRequest, this);
          (_this$collector11 = this.collector) == null || _this$collector11.events.off(Collector.EVENT_COLLECTED_RESERVED, this.OnReservedResourcesCollected, this);
          (_this$collector12 = this.collector) == null || _this$collector12.events.off(Collector.EVENT_RELEASE_RESERVED, this.OnReleaseReservedCapacity, this);
          (_this$collector13 = this.collector) == null || _this$collector13.events.off(Collector.EVENT_HARVEST_STARTED, this.OnHarvestStarted, this);
          (_this$collector14 = this.collector) == null || _this$collector14.events.off(Collector.EVENT_HARVEST_FINISHED, this.OnHarvestFinished, this);
        };
        _proto.OnHarvestStarted = function OnHarvestStarted() {
          this.isHarvesting = true;
          this.SetState(PlayerState.Collect);
        };
        _proto.OnHarvestFinished = function OnHarvestFinished() {
          this.isHarvesting = false;
          if (this.movement) {
            var nextState = this.movement.currentSpeed > this.minWalkSpeed ? PlayerState.Walk : PlayerState.Stay;
            this.SetState(nextState);
          }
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
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, SkeletalAnimation, AnimationClip, Node, Enum, Vec3, Quat, Component, Collector, PlantType;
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
      SkeletalAnimation = module.SkeletalAnimation;
      AnimationClip = module.AnimationClip;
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
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10;
      cclegacy._RF.push({}, "377f9dUnclJjY0Q6ZRBRqh7", "StorageWorker", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var StorageWorker = exports('StorageWorker', (_dec = ccclass('StorageWorker'), _dec2 = property({
        type: Collector,
        tooltip: 'Коллектор сотрудника'
      }), _dec3 = property({
        type: SkeletalAnimation,
        tooltip: 'Анимации сотрудника'
      }), _dec4 = property({
        type: AnimationClip,
        tooltip: 'Анимация ожидания'
      }), _dec5 = property({
        type: AnimationClip,
        tooltip: 'Анимация бега'
      }), _dec6 = property({
        type: Node,
        tooltip: 'Точка сдачи ресурсов у прилавка'
      }), _dec7 = property({
        type: Node,
        tooltip: 'Нода склада FieldStorage'
      }), _dec8 = property({
        type: Enum(PlantType),
        tooltip: 'Тип растений, которые перевозит сотрудник'
      }), _dec9 = property({
        tooltip: 'Максимальное количество растений во внутреннем хранилище',
        min: 1
      }), _dec10 = property({
        tooltip: 'Скорость передвижения',
        min: 0
      }), _dec11 = property({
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
          _initializerDefineProperty(_this, "skeletalAnimation", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "idleAnimation", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "runAnimation", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "shopPoint", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fieldStorageNode", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantType", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxPlants", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "moveSpeed", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rotationSpeed", _descriptor10, _assertThisInitialized(_this));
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
          _this.currentAnimationName = '';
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
          this.PlayAnimation(this.idleAnimation);
          this.MoveToStorage();
        };
        _proto.update = function update(deltaTime) {
          if (!this.targetPosition) {
            this.PlayAnimation(this.idleAnimation);
            return;
          }
          this.UpdateMovement(deltaTime);
        }

        /**
         * Переключает анимацию, если она отличается от текущей.
         */;
        _proto.PlayAnimation = function PlayAnimation(animation) {
          if (!this.skeletalAnimation || !animation) {
            return;
          }
          if (this.currentAnimationName === animation.name) {
            return;
          }
          this.currentAnimationName = animation.name;
          this.skeletalAnimation.play(animation.name);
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
            _this2.PlayAnimation(_this2.idleAnimation);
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
            _this3.PlayAnimation(_this3.idleAnimation);
            console.log('[StorageWorker] Reached shop!');
          });
        }

        /**
         * Перемещает сотрудника к указанной мировой позиции.
         */;
        _proto.MoveTo = function MoveTo(targetPosition, onComplete) {
          this.targetPosition = new Vec3(targetPosition.x, this.initialWorldY, targetPosition.z);
          this.onMoveComplete = onComplete != null ? onComplete : null;
          this.PlayAnimation(this.runAnimation);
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
          if (plantType !== this.plantType) {
            onComplete(false);
            return;
          }
          if (amount <= 0 || this.storedPlants < amount) {
            onComplete(false);
            return;
          }
          this.storedPlants -= amount;
          console.log("[StorageWorker] Delivered: " + amount + ". Remaining: " + this.storedPlants);
          onComplete(true);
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
          this.PlayAnimation(this.idleAnimation);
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
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "skeletalAnimation", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "idleAnimation", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "runAnimation", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "shopPoint", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "fieldStorageNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "plantType", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return PlantType.Flowers;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "maxPlants", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "moveSpeed", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "rotationSpeed", [_dec11], {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvQmFja3BhY2tDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL0JhY2twYWNrU3RvcmFnZVZpZXcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9VSS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9VSS9CYWNrcGFja1VJLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vQnV0dG9uUXVlc3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9CdXllckNvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL0J1eWVyUXVldWVDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9CdXlab25lLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9DYW1lcmFGb2xsb3dlci50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL0Nhc2hSZWdpc3RlckNvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1VJL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1VJL0NoYXJhY3RlclN3YXBCdXR0b24udHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9BZGRpdGlvbmFsQ29uZGl0aW9uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL0FkZGl0aW9uYWxDb25kaXRpb24vQ2hhcmFjdGVyVHlwZUNvbmRpdGlvbi50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0NvbGxlY3Rvci50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0FuYWx5dGljcy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9BbmFseXRpY3MvRGVidWdBbmFseXRpY3MudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvZGVjb3JhdG9yLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vRGVzdGluYXRpb25RdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvRmllbGQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9GaWVsZFByb2Nlc3NpbmdRdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvRmllbGRTdG9yYWdlLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9GaWVsZFVwZ3JhZGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9GbHlpbmdPYmplY3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lQm9vdHN0cmFwcGVyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9HYXJkZW5CZWQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvaW5kZXgudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9Kb3lzdGljay50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0lucHV0L2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0lucHV0L0pveXN0aWNrSW5wdXQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9JbnB1dC9LZXlib2FyZElucHV0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvT2JqZWN0UG9vbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL09iamVjdFBvb2wudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvcGEudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9QaHlzaWNzRGVidWcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9MZXZlbC9QbGFudHMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL1BsYW50LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRTaG9wQ29tcG9uZW50LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvUGxhbnRzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L0xldmVsL1BsYW50cy9QbGFudFR5cGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9OUEMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTlBDL1BsYW50V29ya2VyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvQW5hbHl0aWNzL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0FuYWx5dGljcy9QbGF5YWJsZUFuYWx5dGljcy50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvUGxheWVyLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9QbGF5ZXJBbmltYXRpb25Db21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL1BsYXllckNoYXJhY3RlclN0YXRlLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUGxheWVyL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9QbGF5ZXJNb3ZlbWVudENvbXBvbmVudC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1BsYXllci9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9QbGF5ZXIvUGxheWVyU3RhdGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL09iamVjdFBvb2wvUG9vbEl0ZW1EYXRhLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvT2JqZWN0UG9vbC9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZS50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL1B1cmNoYXNlUXVlc3QudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9TY3JpcHRzL0dhbWVwbGF5L1F1ZXN0U3lzdGVtL1F1ZXN0RGVidWcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdE1hbmFnZXIudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdFRhcmdldExpbmUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9RdWVzdFZpZXcudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9RdWVzdFN5c3RlbS9SZXNvdXJjZVF1ZXN0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vUmVzb3VyY2VRdWVzdFR5cGUudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvcGEtc2RrL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvc2NoZW1hLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvUXVlc3RTeXN0ZW0vU2VsbFF1ZXN0LnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvU2xvd1pvbmVDb21wb25lbnQudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9HYW1lcGxheS9OUEMvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTlBDL1N0b3JhZ2VXb3JrZXIudHMiLCIuLi9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9maWxlOi9EOi9Qcm9qZWN0cy9Db2Nvcy9NYWdpY0Zhcm1JZGxlUGxheWFibGVBZC9hc3NldHMvU2NyaXB0cy9UcmlnZ2VyVGVzdC50cyIsIi4uL2ZpbGU6L0Q6L1Byb2plY3RzL0NvY29zL01hZ2ljRmFybUlkbGVQbGF5YWJsZUFkL2Fzc2V0cy9wYS1zZGsvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL3BhLXNkay92ZXJzaW9uLnRzIiwiLi4vZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvZmlsZTovRDovUHJvamVjdHMvQ29jb3MvTWFnaWNGYXJtSWRsZVBsYXlhYmxlQWQvYXNzZXRzL1NjcmlwdHMvR2FtZXBsYXkvTGV2ZWwvV29ybGRTdG9yYWdlVmlldy50cyJdLCJuYW1lcyI6WyJjY2NsYXNzIiwiX2RlY29yYXRvciIsInByb3BlcnR5IiwiQmFja3BhY2tDb21wb25lbnQiLCJfZGVjIiwiX2RlYzIiLCJ0b29sdGlwIiwibWluIiwiX2RlYzMiLCJfZGVjNCIsInZpc2libGUiLCJlbmFibGVfbWF4X2NhcGFjaXR5IiwiX2RlYzUiLCJ0eXBlIiwiQmFja3BhY2tTdG9yYWdlVmlldyIsIl9jbGFzcyIsIl9jbGFzczIiLCJfY2xhc3MzIiwiX0NvbXBvbmVudCIsIl9pbmhlcml0c0xvb3NlIiwiX3RoaXMiLCJfbGVuIiwiYXJndW1lbnRzIiwibGVuZ3RoIiwiYXJncyIsIkFycmF5IiwiX2tleSIsImNhbGwiLCJhcHBseSIsImNvbmNhdCIsIl9pbml0aWFsaXplckRlZmluZVByb3BlcnR5IiwiX2Rlc2NyaXB0b3IiLCJfYXNzZXJ0VGhpc0luaXRpYWxpemVkIiwiX2Rlc2NyaXB0b3IyIiwiX2Rlc2NyaXB0b3IzIiwiX2Rlc2NyaXB0b3I0IiwiY29sbGVjdGlvblBvaW50Iiwib25Nb25leUNoYW5nZWQiLCJvblBsYW50c0NoYW5nZWQiLCJldmVudHMiLCJFdmVudFRhcmdldCIsInBsYW50cyIsIk1hcCIsInJlc2VydmVkQ2FwYWNpdHkiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJzdGFydCIsInN0b3JhZ2VWaWV3IiwiY29uc29sZSIsImVycm9yIiwiU3RvcmFnZVRvcFBvc2l0aW9uIiwiZ2V0QXZhaWxhYmxlQ2FwYWNpdHkiLCJJbmZpbml0eSIsIk1hdGgiLCJtYXgiLCJtYXhfY2FwYWNpdHkiLCJnZXRUb3RhbENvdW50IiwiY2FuQWNjZXB0UGxhbnRzIiwiYW1vdW50IiwiVHJ5UmVzZXJ2ZUNhcGFjaXR5IiwicmVxdWVzdGVkQW1vdW50IiwiZmxvb3IiLCJyZXNlcnZlZEFtb3VudCIsIlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5IiwiQWRkUmVzZXJ2ZWRQbGFudCIsInBsYW50VHlwZSIsImFjY2VwdGVkQW1vdW50IiwiQWRkUGxhbnRJbnRlcm5hbCIsImFkZFBsYW50IiwiX3RoaXMkcGxhbnRzJGdldCIsIl90aGlzJG9uUGxhbnRzQ2hhbmdlZCIsImN1cnJlbnRBbW91bnQiLCJnZXQiLCJuZXdBbW91bnQiLCJzZXQiLCJpIiwiQWRkIiwiZW1pdCIsIkVWRU5UX1BMQU5UU19DSEFOR0VEIiwiZ2V0UGxhbnRDb3VudCIsIl90aGlzJHBsYW50cyRnZXQyIiwicmVtb3ZlUGxhbnQiLCJfdGhpcyRvblBsYW50c0NoYW5nZWQyIiwicmVtb3ZlZEFtb3VudCIsInJlbWFpbmluZ0Ftb3VudCIsIlJlbW92ZSIsInRha2VBbGxQbGFudHMiLCJ0b3RhbCIsIl9pdGVyYXRvciIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJ2YWx1ZXMiLCJfc3RlcCIsImRvbmUiLCJ2YWx1ZSIsImFkZE1vbmV5IiwiX3RoaXMkb25Nb25leUNoYW5nZWQiLCJtb25leSIsIkVWRU5UX01PTkVZX0NIQU5HRUQiLCJzcGVuZE1vbmV5IiwiX3RoaXMkb25Nb25leUNoYW5nZWQyIiwiQ29tcG9uZW50IiwiX2FwcGx5RGVjb3JhdGVkRGVzY3JpcHRvciIsImNvbmZpZ3VyYWJsZSIsImVudW1lcmFibGUiLCJ3cml0YWJsZSIsImluaXRpYWxpemVyIiwiX1JGIiwicG9wIiwiUHJlZmFiIiwiX2RlYzYiLCJfZGVjNyIsIkNvbGxlY3RvciIsIl9kZXNjcmlwdG9yNSIsIl9kZXNjcmlwdG9yNiIsImFsbFBsYW50VHlwZXMiLCJ2aXNpYmxlSXRlbXMiLCJzdG9yYWdlVG9wTm9kZSIsIm9uTG9hZCIsIk5vZGUiLCJzZXRQYXJlbnQiLCJub2RlIiwiVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uIiwiY29sbGVjdG9yIiwiQ2hhbmdlQ29sbGVjdFBvaW50IiwicHVzaCIsIm1heENhcGFjaXR5IiwiQ3JlYXRlVmlzdWFsSXRlbSIsIml0ZW1JbmRleCIsIndhcm4iLCJzcGxpY2UiLCJ2aXN1YWxJdGVtIiwiZGVzdHJveSIsIm5leHRQbGFudFR5cGUiLCJVcGRhdGVWaXN1YWxQb3NpdGlvbnMiLCJwcmVmYWIiLCJHZXRQcmVmYWIiLCJpdGVtTm9kZSIsImluc3RhbnRpYXRlIiwic2V0UG9zaXRpb24iLCJ2aWV3T2Zmc2V0IiwiUGxhbnRUeXBlIiwiRmxvd2VycyIsImZsb3dlcnNQcmVmYWIiLCJNdXNocm9vbXMiLCJtdXNocm9vbXNQcmVmYWIiLCJCZXJyaWVzIiwiYmVycmllc1ByZWZhYiIsIl9jcmVhdGVDbGFzcyIsImtleSIsIkJhY2twYWNrVUkiLCJQbGF5ZXIiLCJMYWJlbCIsInJlZnJlc2hVSSIsIl90aGlzJHBsYXllciIsImJhY2twYWNrIiwicGxheWVyIiwidXBkYXRlUGxhbnRMYWJlbCIsImZsb3dlcnNMYWJlbCIsIm11c2hyb29tc0xhYmVsIiwiYmVycmllc0xhYmVsIiwicmVmcmVzaE1vbmV5VUkiLCJfdGhpcyRwbGF5ZXIyIiwibW9uZXlMYWJlbCIsInN0cmluZyIsImFjdGl2ZSIsImJpbmRCYWNrcGFjayIsIm9uRGVzdHJveSIsIl90aGlzJHBsYXllcjMiLCJfdGhpcyRwbGF5ZXI0IiwiX3RoaXMyIiwibGFiZWwiLCJwbGFudE5hbWUiLCJoYXNQbGFudHMiLCJwYXJlbnQiLCJCdXR0b25RdWVzdCIsIkJ1dHRvbiIsIl9RdWVzdCIsImlzU3Vic2NyaWJlZCIsImlzSW5pdGlhbGl6ZWQiLCJJbml0IiwicXVlc3RWaWV3IiwiX3RoaXMkcXVlc3RWaWV3IiwicXVlc3RMYWJlbCIsInF1ZXN0VGV4dCIsImFkZGl0aW9uYWxDb25kaXRpb24iLCJjb25kaXRpb24iLCJDaGVja0NvbmRpdGlvbiIsIlNldENvbXBsZXRlIiwidGFyZ2V0QnV0dG9uIiwiU3Vic2NyaWJlVG9CdXR0b24iLCJHZXRSZXN1bHQiLCJvbiIsIkV2ZW50VHlwZSIsIlRPVUNIX0VORCIsIk9uQnV0dG9uQ2xpY2tlZCIsIlVuc3Vic2NyaWJlRnJvbUJ1dHRvbiIsIm9mZiIsImludGVyYWN0YWJsZSIsImxvZyIsIm9uRW5hYmxlIiwib25EaXNhYmxlIiwiUXVlc3QiLCJCdXllckNvbXBvbmVudCIsIkVudW0iLCJQb29sSXRlbVR5cGUiLCJfZGVzY3JpcHRvcjciLCJpc01vdmluZyIsInRhcmdldFBvc2l0aW9uIiwiVmVjMyIsInBsYW50U2hvcCIsIm1vdmVDb21wbGV0ZUNhbGxiYWNrIiwicmVhZHlUb0J1eSIsInB1cmNoYXNlZEdvb2RzIiwicGVuZGluZ1BheW1lbnRzIiwicHVyY2hhc2VBY2N1bXVsYXRvciIsInJlbWFpbmluZ0dvb2RzTGFiZWwiLCJNb3ZlVG8iLCJvbkNvbXBsZXRlIiwieCIsInkiLCJ6IiwiZHgiLCJwb3NpdGlvbiIsImR6IiwiZmluaXNoTW92ZW1lbnQiLCJ1cGRhdGVNb3ZlbWVudCIsImRlbHRhVGltZSIsImN1cnJlbnRQb3NpdGlvbiIsImRpc3RhbmNlIiwic3FydCIsImRpcmVjdGlvblgiLCJkaXJlY3Rpb25aIiwidGFyZ2V0QW5nbGUiLCJhdGFuMiIsIlBJIiwiY3VycmVudEFuZ2xlIiwiZXVsZXJBbmdsZXMiLCJkaWZmZXJlbmNlIiwibWF4Um90YXRpb25TdGVwIiwicm90YXRpb25TcGVlZCIsInJvdGF0aW9uU3RlcCIsInNldFJvdGF0aW9uRnJvbUV1bGVyIiwibW92ZURpc3RhbmNlIiwibW92ZVNwZWVkIiwiY2FsbGJhY2siLCJTdGFydEJ1eWluZyIsImdvb2RzVG9CdXkiLCJjaGVja1B1cmNoYXNlQ29tcGxldGlvbiIsIlVwZGF0ZVJlbWFpbmluZ0dvb2RzTGFiZWwiLCJ1cGRhdGVCdXlpbmciLCJwdXJjaGFzZXNQZXJTZWNvbmQiLCJpbnRlcnZhbCIsInRyeUJ1eU9uZSIsImNhc2hSZWdpc3RlciIsImZsaWdodFN0YXJ0UG9pbnQiLCJwYXltZW50U3RhcnRQb2ludCIsImlzVmFsaWQiLCJzY2VuZSIsIm9iamVjdFBvb2wiLCJPYmplY3RQb29sIiwiSW5zdGFuY2UiLCJmbHlpbmdPYmplY3QiLCJEZXF1ZXVlIiwiZmx5aW5nQ3VycmVuY3lUeXBlIiwiVHJ5VGFrZU9uZUZvckJ1eWVyIiwiRW5xdWV1ZSIsIlBsYW50U2hvcENvbXBvbmVudCIsIkVWRU5UX0lURU1fU09MRCIsImZseWluZ05vZGUiLCJzZXRXb3JsZFBvc2l0aW9uIiwid29ybGRQb3NpdGlvbiIsInN0YXJ0RmxpZ2h0IiwiRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEIiwicmVtYWluaW5nR29vZHMiLCJ1cGRhdGUiLCJNb25leSIsIkJ1eWVyUXVldWVDb21wb25lbnQiLCJfZGVjOCIsIkJ1eVpvbmUiLCJpc1F1ZXVlU3RhcnRlZCIsImlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrIiwiYnV5ZXJzIiwiVHJ5U3RhcnRRdWV1ZSIsIndhaXRGaWVsZFVubG9jayIsIkluaXRpYWxpemVRdWV1ZSIsImZpZWxkQnV5Wm9uZSIsIklzUHVyY2hhc2VkIiwiT25GaWVsZFVubG9ja2VkIiwidmFsaWRhdGVSZWZlcmVuY2VzIiwic3Bhd25CdXllckF0UXVldWVJbmRleCIsIlNwYXduTmV4dEJ1eWVyIiwibmV4dEluZGV4IiwicXVldWVQb2ludHMiLCJpbmRleCIsIl90aGlzJG5vZGUkcGFyZW50IiwiYnV5ZXJQcmVmYWIiLCJzcGF3blBvaW50IiwidGFyZ2V0UG9pbnQiLCJidXllck5vZGUiLCJidXllciIsImdldENvbXBvbmVudCIsIm9uY2UiLCJvbkJ1eWVyUHVyY2hhc2VDb21wbGV0ZWQiLCJtb3ZlQnV5ZXJUb1F1ZXVlUG9pbnQiLCJfdGhpczMiLCJnZXRMb2NhbFBvc2l0aW9uIiwib25CdXllclJlYWNoZWRRdWV1ZVBvaW50IiwiaW5kZXhPZiIsImV4aXRQb2ludCIsImV4aXRQb3NpdGlvbiIsInBvaW50IiwicmVzdWx0IiwiaW52ZXJzZVRyYW5zZm9ybVBvaW50IiwiVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2siLCJCb3hDb2xsaWRlciIsImNvbGxlY3RlZEFtb3VudCIsImN1cnJlbnRQbGF5ZXIiLCJpc1B1cmNoYXNlZCIsIlN1YnNjcmliZU9uQ29sbGlzaW9uIiwiVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwiLCJVbnN1YnNjcmliZUZyb21Db2xsaXNpb24iLCJTdG9wQ29sbGVjdGlvbiIsInRyaWdnZXJDb2xsaWRlciIsIk9uVHJpZ2dlckVudGVyIiwiT25UcmlnZ2VyRXhpdCIsImV2ZW50Iiwib3RoZXJDb2xsaWRlciIsIlN0YXJ0Q29sbGVjdGlvbiIsImNvbGxlY3Rpb25SYXRlIiwidW5zY2hlZHVsZSIsIkNvbGxlY3RNb25leSIsInNjaGVkdWxlIiwicmVtYWluaW5nQ29zdCIsInB1cmNoYXNlQ29zdCIsIkNvbXBsZXRlUHVyY2hhc2UiLCJhbW91bnRUb1NwZW5kIiwiYW1vdW50UGVyQ29sbGVjdGlvbiIsInN1Y2Nlc3MiLCJFVkVOVF9QVVJDSEFTRV9QUk9HUkVTUyIsIkxhdW5jaEZseWluZ01vbmV5IiwiX09iamVjdFBvb2wkSW5zdGFuY2UiLCJmbHlpbmdPYmplY3RUeXBlIiwicHVyY2hhc2VDb3N0TGFiZWwiLCJDYW1lcmFGb2xsb3dlciIsImluaXRpYWxPZmZzZXQiLCJkZXNpcmVkUG9zaXRpb24iLCJ0YXJnZXQiLCJzdWJ0cmFjdCIsInQiLCJleHAiLCJzbW9vdGhTcGVlZCIsImxlcnAiLCJDYXNoUmVnaXN0ZXJDb21wb25lbnQiLCJXb3JsZFN0b3JhZ2VWaWV3Iiwic3RvcmVkTW9uZXkiLCJ0cmFuc2ZlckFjY3VtdWxhdG9yIiwiaW5pdGlhbE1vbmV5IiwidXBkYXRlU3RvcmFnZVZpZXciLCJvblRyaWdnZXJFbnRlciIsIm9uVHJpZ2dlckV4aXQiLCJ0cmFuc2ZlcnNQZXJTZWNvbmQiLCJ0cmFuc2ZlckludGVydmFsIiwidHJhbnNmZXJNb25leVRvUGxheWVyIiwiTnVtYmVyIiwiaXNGaW5pdGUiLCJnZXRNb25leSIsImZseWluZ01vbmV5VHlwZSIsInJld2FyZCIsIm1vbmV5UGVyVHJhbnNmZXIiLCJfT2JqZWN0UG9vbCRJbnN0YW5jZTIiLCJTZXRWYWx1ZSIsIkNoYXJhY3RlclN3YXBCdXR0b24iLCJidXR0b24iLCJDTElDSyIsIl90aGlzJGJ1dHRvbiIsIlBsYXlhYmxlQW5hbHl0aWNzIiwiVHJhY2tFdmVudCIsIlN3YXBDaGFyYWN0ZXIiLCJDaGFyYWN0ZXJUeXBlQ29uZGl0aW9uIiwiUGxheWVyQ2hhcmFjdGVyU3RhdGUiLCJDaGFyYWN0ZXJTdGF0ZSIsInJlcXVpcmVkQ2hhcmFjdGVyU3RhdGUiLCJDaGFyYWN0ZXIxIiwiYWNjZXB0ZWRQbGFudFR5cGUiLCJpc1Byb2Nlc3NpbmciLCJwcm9jZXNzaW5nQ291bnQiLCJTdGFydFByb2Nlc3NpbmciLCJFbmRQcm9jZXNzaW5nIiwiU3RhcnRIYXJ2ZXN0IiwiRVZFTlRfSEFSVkVTVF9TVEFSVEVEIiwiRW5kSGFydmVzdCIsIkVWRU5UX0hBUlZFU1RfRklOSVNIRUQiLCJDb2xsZWN0IiwiRVZFTlRfQ09MTEVDVEVEIiwiZW5hYmxlZCIsImFjdGl2ZUluSGllcmFyY2h5IiwiRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCIsIkNvbGxlY3RSZXNlcnZlZCIsIkVWRU5UX0NPTExFQ1RFRF9SRVNFUlZFRCIsIkVWRU5UX1JFTEVBU0VfUkVTRVJWRUQiLCJUcnlHZXRGcm9tQ29sbGVjdG9yIiwiRVZFTlRfR0VUX1JFUVVFU1QiLCJEZWJ1Z0FuYWx5dGljcyIsImV2ZW50TmFtZSIsInBhcmFtZXRlcnMiLCJyZWdpc3RyeSIsInJlc29sdmVDbGFzc05hbWUiLCJfY3RvciRuYW1lIiwiY3RvciIsImNvbnN0cnVjdG9yIiwibmFtZSIsInBhRmllbGQiLCJvcHRpb25zIiwicHJvcGVydHlLZXkiLCJfcmVnaXN0cnkkZ2V0IiwiY2xhc3NOYW1lIiwibGlzdCIsIl9leHRlbmRzIiwiZ2V0UmVnaXN0ZXJlZEZpZWxkcyIsImZyb20iLCJmbGF0IiwiZ2V0RmllbGRzT2ZDbGFzcyIsIl9yZWdpc3RyeSRnZXQyIiwiX19yZXNldFJlZ2lzdHJ5IiwiY2xlYXIiLCJEZXN0aW5hdGlvblF1ZXN0IiwiaXNDaGVja2luZ0Rpc3RhbmNlIiwidGFyZ2V0Tm9kZSIsIkNoZWNrRGlzdGFuY2UiLCJwbGF5ZXJQb3NpdGlvbiIsInRocmVzaG9sZCIsIkNvbXBsZXRlUXVlc3QiLCJGaWVsZCIsIkdhcmRlbkJlZCIsInN1YnNjcmliZWRHYXJkZW5CZWRzIiwiY2xlYXJlZEdhcmRlbkJlZHMiLCJTZXQiLCJidXNoZXNUb0NsZWFyQ291bnQiLCJpc1Byb2Nlc3NlZCIsInBsYW50UHJlZmFiIiwiZ2FyZGVuQmVkcyIsImJlZCIsIlNldHVwIiwiZmx5aW5nUGxhbnRUeXBlIiwiZ3Jvd1BsYW50c09uU3RhcnQiLCJHcm93UGxhbnQiLCJTZXRQcm9jZXNzZWQiLCJPblB1cmNoYXNlQ29tcGxldGVkIiwiX3RoaXMkZmllbGRCdXlab25lIiwiX2l0ZXJhdG9yMiIsIl9zdGVwMiIsIkVWRU5UX0JVU0hfUkVNT1ZFRCIsIk9uQnVzaFJlbW92ZWQiLCJfaXRlcmF0b3IzIiwiX3N0ZXAzIiwiRW5hYmxlQnVzaExvY2siLCJFVkVOVF9QUk9HUkVTU19DSEFOR0VEIiwiU3RhcnRGaWVsZEdyb3d0aCIsImhhcyIsImFkZCIsInNpemUiLCJfaXRlcmF0b3I0IiwiX3N0ZXA0IiwiX2l0ZXJhdG9yNSIsIl9zdGVwNSIsIkVWRU5UX0ZJRUxEX1BST0NFU1NFRCIsIkZpZWxkUHJvY2Vzc2luZ1F1ZXN0IiwidGFyZ2V0RmllbGQiLCJDaGVja1Byb2Nlc3NpbmciLCJJc1Byb2Nlc3NlZCIsIlN1YnNjcmliZVRvRmllbGQiLCJVcGRhdGVQcm9ncmVzcyIsIk9uUHJvZ3Jlc3NDaGFuZ2VkIiwiT25GaWVsZFByb2Nlc3NlZCIsIlVuc3Vic2NyaWJlRnJvbUZpZWxkIiwiVG90YWxCZWRzIiwiY2xlYXJlZCIsIkNsZWFyZWRCZWRzIiwicHJvZ3Jlc3NCYXIiLCJwcm9ncmVzcyIsImNvdW50ZXJMYWJlbCIsIkZpZWxkU3RvcmFnZSIsInN0b3JlZFBsYW50cyIsImN1cnJlbnRDb2xsZWN0b3IiLCJPblRyaWdnZXJTdGF5IiwiVHJhbnNmZXJQbGFudFRvQ29sbGVjdG9yIiwiU3Rhc2giLCJwbGFudHNUb0FkZCIsIlVwZGF0ZVN0b3JhZ2VWaWV3IiwiX3RoaXMkc3RvcmFnZVZpZXciLCJzdG9yYWdlTGFiZWwiLCJ0b1N0cmluZyIsIkZpZWxkVXBncmFkZSIsInVwZ3JhZGUiLCJfdGhpcyRmaWVsZEJ1eVpvbmUyIiwiRmx5aW5nT2JqZWN0Iiwic3RhcnRQb3NpdGlvbiIsImVsYXBzZWRUaW1lIiwib25GbGlnaHRDb21wbGV0ZSIsImlzRmx5aW5nIiwicG9vbFJldHVybkNhbGxiYWNrIiwiaXNSZWxlYXNlZCIsIlNldFBvb2xSZXR1cm5DYWxsYmFjayIsInN0YXJ0UG9pbnQiLCJmaW5pc2hGbGlnaHQiLCJmbGlnaHREdXJhdGlvbiIsInZlcnRpY2FsT2Zmc2V0IiwiYXJjSGVpZ2h0IiwiYXJyaXZhbERpc3RhbmNlIiwiR2FtZUJvb3RzdHJhcHBlciIsIkluaXRpYWxpemVHYW1lIiwiSW5pdGlhbGl6ZUFuYWx5dGljcyIsIkluaXRpYWxpemVPYmplY3RQb29sIiwiU3RhcnRTZXNzaW9uIiwiSW5pdGlhbGl6ZSIsImhhc0J1c2hlcyIsInBsYW50IiwiaGFzUGxhbnQiLCJpc0Z1bGx5R3Jvd24iLCJpbml0aWFsUGxhbnRTY2FsZSIsImdyb3d0aFR3ZWVuIiwiaGFydmVzdFR3ZWVuIiwiaXNIYXJ2ZXN0aW5nIiwicmVzZXJ2ZWRDb2xsZWN0b3IiLCJhY3RpdmVIYXJ2ZXN0Q29sbGVjdG9yIiwiZ3Jvd3RoQ29vbGRvd25DYWxsYmFjayIsImJ1c2hNb2RlbCIsIl90aGlzJGdyb3d0aFR3ZWVuIiwiX3RoaXMkaGFydmVzdFR3ZWVuIiwiX3RoaXMkdHJpZ2dlckNvbGxpZGVyIiwic3RvcCIsIkZpbmlzaFBsYXllckhhcnZlc3QiLCJSZWxlYXNlUGVuZGluZ1Jlc2VydmF0aW9uIiwicGxhbnRTcGF3blBvaW50IiwicGxhbnROb2RlIiwiUGxhbnQiLCJzY2FsZSIsImFkZENoaWxkIiwic2V0U2NhbGUiLCJvdGhlck5vZGUiLCJDaGFyYWN0ZXIyIiwiUmVtb3ZlQnVzaExvY2siLCJDb2xsZWN0UGxhbnQiLCJfdGhpcyRhY3RpdmVIYXJ2ZXN0Q28iLCJfdGhpcyRncm93dGhUd2VlbjIiLCJfdGhpcyRoYXJ2ZXN0VHdlZW4yIiwiaXNQbGF5ZXJDb2xsZWN0b3IiLCJ0d2VlbiIsInRvIiwiaGFydmVzdER1cmF0aW9uIiwiZWFzaW5nIiwiaGFydmVzdEVhc2luZyIsIkxhdW5jaEZseWluZ1BsYW50Iiwic2tpcEFuaW1hdGlvbiIsInNraXBHcm93Q29vbGRvd24iLCJfdGhpcyRwbGFudCRncm93dGhDb28iLCJfdGhpcyRwbGFudCIsImdyb3ciLCJfdGhpczMkZ3Jvd3RoVHdlZW4iLCJncm93dGhEdXJhdGlvbiIsImNsb25lIiwiZ3Jvd3RoRWFzaW5nIiwic2NoZWR1bGVPbmNlIiwiZ3Jvd3RoQ29vbGRvd24iLCJfdGhpcyRhY3RpdmVIYXJ2ZXN0Q28yIiwiX3RoaXMkcGxhbnQyIiwiX3RoaXM0IiwiRGVsaXZlclBsYW50IiwiX3RoaXMkcmVzZXJ2ZWRDb2xsZWN0IiwiaW5zdGFuY2UiLCJTRVRfSk9ZU1RJQ0tfVFlQRSIsIkRpcmVjdGlvblR5cGUiLCJTcGVlZFR5cGUiLCJKb3lzdGlja1R5cGUiLCJKb3lzdGljayIsImRpc3BsYXlOYW1lIiwiVmVjMiIsIl9kZWM5IiwiQ0NJbnRlZ2VyIiwiX2Rlc2NyaXB0b3I4IiwiX3RoaXMkYmFja2dyb3VuZCIsImRvdCIsInJpbmciLCJ1aVRyYW5zZm9ybSIsIlVJVHJhbnNmb3JtIiwicmFkaXVzIiwicmluZ1NpemUiLCJTaXplIiwic2V0Q29udGVudFNpemUiLCJiYWNrZ3JvdW5kIiwiX2luaXRUb3VjaEV2ZW50IiwidWlPcGFjaXR5IiwiVUlPcGFjaXR5Iiwiam95c3RpY2tUeXBlIiwiRk9MTE9XIiwib3BhY2l0eSIsIl9vblNldEpveXN0aWNrVHlwZSIsIkZJWEVEIiwiSW5wdXQiLCJUT1VDSF9TVEFSVCIsIl90b3VjaFN0YXJ0RXZlbnQiLCJUT1VDSF9NT1ZFIiwiX3RvdWNoTW92ZUV2ZW50IiwiX3RvdWNoRW5kRXZlbnQiLCJUT1VDSF9DQU5DRUwiLCJ0b3VjaFBvcyIsIkdldExvY2FsVG91Y2hQb3NpdGlvbiIsIl9zdGlja1BvcyIsImdldFBvc2l0aW9uIiwibW92ZVZlYyIsInNwZWVkVHlwZSIsIk5PUk1BTCIsIm5vcm1hbGl6ZSIsIm11bHRpcGx5U2NhbGFyIiwiRkFTVCIsIlNUT1AiLCJfdGhpcyRyaW5nIiwibG9jYXRpb24iLCJnZXRVSUxvY2F0aW9uIiwiY29udmVydFRvTm9kZVNwYWNlQVIiLCJBTEwiLCJKb3lzdGlja0lucHV0Iiwiam95c3RpY2siLCJPbkpveXN0aWNrTW92ZSIsIk9uSm95c3RpY2tFbmQiLCJkYXRhIiwibW92ZW1lbnRDb21wb25lbnQiLCJzZXREaXJlY3Rpb24iLCJLZXlib2FyZElucHV0IiwicHJlc3NlZEtleXMiLCJpbnB1dCIsIktFWV9ET1dOIiwib25LZXlEb3duIiwiS0VZX1VQIiwib25LZXlVcCIsInNlbmREaXJlY3Rpb24iLCJrZXlDb2RlIiwiS2V5Q29kZSIsIktFWV9BIiwiS0VZX0QiLCJLRVlfVyIsIktFWV9TIiwiUG9vbEl0ZW1EYXRhIiwicG9vbHMiLCJwb29sRGF0YSIsInBvb2xJdGVtcyIsIml0ZW0iLCJPYmplY3RQcmVmYWIiLCJUeXBlIiwiSW5pdGlhbGl6YXRpb25BbW91bnQiLCJDcmVhdGVPYmplY3QiLCJwb29sIiwic2hpZnQiLCJzb21lIiwib2JqZWN0IiwiU0lHTkFUVVJFIiwibWVzc2FnZSIsInciLCJfUEEiLCJnbG9iYWxUaGlzIiwiUEEiLCJjaGFubmVsIiwiX3JlZiIsImZpZWxkSWQiLCJmYWxsYmFjayIsImciLCJjdGFDbGljayIsImdhbWVFbmQiLCJnYW1lUmV0cnkiLCJnYW1lU3RhcnQiLCJjYiIsImdhbWVDbG9zZSIsIlBoeXNpY3NEZWJ1ZyIsIlBoeXNpY3NTeXN0ZW0iLCJlbmFibGUiLCJzdG9yZWRBbW91bnQiLCJjb2xsZWN0b3JzIiwicmVxdWVzdFBlbmRpbmciLCJfbG9vcCIsIl9zdGVwJHZhbHVlIiwic3RhdGUiLCJwbGFudHNQZXJTZWNvbmQiLCJhbW91bnRUb1RyYW5zZmVyIiwibGF1bmNoUmVzb3VyY2UiLCJfcmV0IiwiZmxpZ2h0VGFyZ2V0UG9pbnQiLCJmbHlpbmdSZXNvdXJjZVR5cGUiLCJQbGFudFdvcmtlciIsIlJpZ2lkQm9keSIsIlNrZWxldGFsQW5pbWF0aW9uIiwiQW5pbWF0aW9uQ2xpcCIsIl9kZWMxMCIsIl9kZWMxMSIsIl9kZWMxMiIsIl9kZWMxMyIsIl9kZWMxNCIsIl9kZWMxNSIsIl9kZWMxNiIsIl9kZXNjcmlwdG9yOSIsIl9kZXNjcmlwdG9yMTAiLCJfZGVzY3JpcHRvcjExIiwiX2Rlc2NyaXB0b3IxMiIsIl9kZXNjcmlwdG9yMTMiLCJfZGVzY3JpcHRvcjE0IiwiX2Rlc2NyaXB0b3IxNSIsIm9uTW92ZUNvbXBsZXRlIiwiY3VycmVudEdhcmRlbkJlZCIsInNlYXJjaFRpbWVyIiwiaXNXYWl0aW5nRm9yU3Rhc2hBbmltYXRpb24iLCJjdXJyZW50QW5pbWF0aW9uTmFtZSIsIm1vdmVtZW50RGlyZWN0aW9uIiwibmV4dFBvc2l0aW9uIiwidGFyZ2V0Um90YXRpb24iLCJRdWF0IiwiaW5pdGlhbFdvcmxkWSIsInJpZ2lkQm9keSIsImZpZWxkIiwiZmllbGRFbnRyeVBvaW50IiwiUGxheUFuaW1hdGlvbiIsImlkbGVBbmltYXRpb24iLCJHb1RvRmllbGRFbnRyeSIsIklzUmVhZHlGb3JIYXJ2ZXN0IiwiQ2FuY2VsQ3VycmVudFRhcmdldCIsIkZpbmROZXh0R2FyZGVuQmVkIiwiVXBkYXRlTW92ZW1lbnQiLCJhbmltYXRpb24iLCJza2VsZXRhbEFuaW1hdGlvbiIsInBsYXkiLCJydW5BbmltYXRpb24iLCJGaW5kTmVhcmVzdFJlYWR5R2FyZGVuQmVkIiwibmVhcmVzdEJlZCIsIm5lYXJlc3REaXN0YW5jZSIsImdhcmRlbkJlZCIsInNlYXJjaEludGVydmFsIiwiT25BcnJpdmVkQXRHYXJkZW5CZWQiLCJnZXRXb3JsZFBvc2l0aW9uIiwiRmluaXNoTW92ZW1lbnQiLCJ0YXJnZXRZYXciLCJjdXJyZW50RXVsZXIiLCJhbmdsZURpZmZlcmVuY2UiLCJyb3RhdGlvbkRlbHRhIiwic2NhbGVBbmRBZGQiLCJPblJlc291cmNlc0NvbGxlY3RlZCIsIm1heFBsYW50cyIsIkdvVG9TdG9yYWdlIiwiX3RoaXM1IiwiZmllbGRTdG9yYWdlIiwiU3Rhc2hQbGFudHMiLCJTdGFydFN0YXNoQW5pbWF0aW9uIiwic3Rhc2hBbmltYXRpb24iLCJTZW5kUGxhbnRzVG9TdG9yYWdlIiwiRklOSVNIRUQiLCJPblN0YXNoQW5pbWF0aW9uRmluaXNoZWQiLCJfdGhpczYiLCJfdGhpcyRjb2xsZWN0b3IiLCJfdGhpcyRjb2xsZWN0b3IyIiwiYW5hbHl0aWNzIiwic2Vzc2lvblN0YXJ0VGltZSIsInBlcmZvcm1hbmNlIiwibm93IiwiaW5zdGFsbEJ1dHRvbkNsaWNrZWQiLCJUcmFja0luc3RhbGxCdXR0b25DbGljayIsImR1cmF0aW9uIiwicm91bmQiLCJQbGF5ZXJBbmltYXRpb25Db21wb25lbnQiLCJQYXJ0aWNsZVN5c3RlbSIsIm1vdmVtZW50IiwiYmFja3BhY2tDb21wb25lbnQiLCJjdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyIiwiY3VycmVudFN0YXRlIiwiUGxheWVyU3RhdGUiLCJTdGF5IiwiY2hhcmFjdGVyU3RhdGUiLCJfdGhpcyRjdXJyZW50Q2hhcmFjdGUiLCJfdGhpcyRDaGFyYWN0ZXJCb3lBbmkiLCJfdGhpcyRDaGFyYWN0ZXJHaXJsQW4iLCJDaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIiLCJDaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyIiwiX3RoaXMkQ2hhcmFjdGVyR2lybEFuMiIsIl90aGlzJENoYXJhY3RlckJveUFuaTIiLCJTZXRTdGF0ZSIsImNoYXJhY3RlclN3YXBQYXJ0aWNsZSIsIlBsYXllck1vdmVtZW50Q29tcG9uZW50IiwiX3RoaXMkQ2hhcmFjdGVyQm95QW5pMyIsIl90aGlzJENoYXJhY3RlckdpcmxBbjMiLCJuZXdTdGF0ZSIsImN1cnJlbnRTcGVlZCIsIm1pbldhbGtTcGVlZCIsIldhbGsiLCJfdGhpcyRjdXJyZW50Q2hhcmFjdGUyIiwiX3RoaXMkY29sbGVjdG9yMyIsIl90aGlzJGNvbGxlY3RvcjQiLCJfdGhpcyRjb2xsZWN0b3I1IiwiX3RoaXMkY29sbGVjdG9yNiIsIl90aGlzJGNvbGxlY3RvcjciLCJPbkdldFJlcXVlc3QiLCJPbkNhcGFjaXR5UmVxdWVzdCIsIk9uUmVzZXJ2ZWRSZXNvdXJjZXNDb2xsZWN0ZWQiLCJPblJlbGVhc2VSZXNlcnZlZENhcGFjaXR5IiwiT25IYXJ2ZXN0U3RhcnRlZCIsIk9uSGFydmVzdEZpbmlzaGVkIiwiX3RoaXMkY29sbGVjdG9yOCIsIl90aGlzJGNvbGxlY3RvcjkiLCJfdGhpcyRjb2xsZWN0b3IxMCIsIl90aGlzJGNvbGxlY3RvcjExIiwiX3RoaXMkY29sbGVjdG9yMTIiLCJfdGhpcyRjb2xsZWN0b3IxMyIsIl90aGlzJGNvbGxlY3RvcjE0IiwibmV4dFN0YXRlIiwiX3RoaXMkYmFja3BhY2siLCJfdGhpcyRiYWNrcGFja0NvbXBvbmUiLCJfdGhpcyRiYWNrcGFja0NvbXBvbmUyIiwiY2NQcm9wZXJ0eSIsIlJlZ2lzdGVyQW5pbWF0aW9uIiwic3RheUFuaW1hdGlvbiIsIndhbGtBbmltYXRpb24iLCJjb2xsZWN0QW5pbWF0aW9uIiwiY2xpcCIsIndyYXBNb2RlIiwiV3JhcE1vZGUiLCJMb29wIiwiY2xpcHMiLCJhZGRDbGlwIiwidGFyZ2V0QW5pbWF0aW9uIiwiY3Jvc3NGYWRlIiwiY3Jvc3NGYWRlRHVyYXRpb24iLCJkaXJlY3Rpb24iLCJjdXJyZW50VmVsb2NpdHkiLCJ0YXJnZXRWZWxvY2l0eSIsImJhc2VTcGVlZCIsImN1cnJlbnRNb3ZlU3BlZWQiLCJzbG93Wm9uZUNvdW50IiwiaXNTcGVlZFVwZ3JhZGVkIiwic3RhbmRhcmRTcGVlZCIsIlN1YnNjcmliZVRvVXBncmFkZSIsIlVuc3Vic2NyaWJlRnJvbVVwZ3JhZGUiLCJzcGVlZFVwZ3JhZGVCdXlab25lIiwiT25TcGVlZFVwZ3JhZGVQdXJjaGFzZWQiLCJBcHBseVNwZWVkVXBncmFkZSIsInVwZ3JhZGVkU3BlZWQiLCJFbnRlclNsb3dab25lIiwiRXhpdFNsb3dab25lIiwiQ2hhbmdlU3RhdGUiLCJfc3RhdGUiLCJsZW5ndGhTcXIiLCJnZXRMaW5lYXJWZWxvY2l0eSIsInRhcmdldFNwZWVkIiwic2xvd1NwZWVkTXVsdGlwbGllciIsIk1vdmVUb3dhcmRzIiwic3BlZWRDaGFuZ2VSYXRlIiwic2V0TGluZWFyVmVsb2NpdHkiLCJ2aXN1YWxOb2RlIiwicm90YXRlTW9kZWwiLCJjdXJyZW50IiwibWF4RGVsdGEiLCJhYnMiLCJzaWduIiwibWF4U3RlcCIsInN0ZXAiLCJQdXJjaGFzZVF1ZXN0IiwiQ2hlY2tQdXJjaGFzZSIsIlVwZGF0ZVB1cmNoYXNlUHJvZ3Jlc3MiLCJDb2xsZWN0ZWRBbW91bnQiLCJQdXJjaGFzZUNvc3QiLCJTdWJzY3JpYmVUb1B1cmNoYXNlIiwiT25QdXJjaGFzZVByb2dyZXNzIiwiVW5zdWJzY3JpYmVGcm9tUHVyY2hhc2UiLCJfdGhpcyRxdWVzdFZpZXcyIiwiX3RoaXMkcXVlc3RWaWV3MyIsImhhc1RhcmdldCIsIlNwcml0ZUZyYW1lIiwiX2lzQ29tcGxldGUiLCJVcGRhdGVCYWNrZ3JvdW5kIiwiaXNSZXNvdXJjZVR5cGVRdWVzdCIsIlNldEljb24iLCJxdWVzdEljb24iLCJTZXROb2Rlc0FjdGl2ZSIsImRlYWN0aXZhdGVPbkluaXQiLCJhY3RpdmF0ZU9uSW5pdCIsImFuYWx5dGljc0V2ZW50TmFtZSIsInRyaW0iLCJFVkVOVF9DT01QTEVURUQiLCJkZWFjdGl2YXRlT25Db21wbGV0ZSIsImFjdGl2YXRlT25Db21wbGV0ZSIsIm5vZGVzIiwiUXVlc3REZWJ1ZyIsIlF1ZXN0VmlldyIsInF1ZXN0IiwiUXVlc3RNYW5hZ2VyIiwiUXVlc3RUYXJnZXRMaW5lIiwiY3VycmVudFF1ZXN0SW5kZXgiLCJxdWVzdHMiLCJIaWRlUXVlc3RWaWV3IiwiU3RhcnRDdXJyZW50UXVlc3QiLCJfcXVlc3QkZXZlbnRzIiwicXVlc3RUYXJnZXRMaW5lIiwiX3F1ZXN0JHRhcmdldE5vZGUiLCJTZXRUYXJnZXQiLCJNb3ZlTmV4dCIsImN1cnJlbnRRdWVzdCIsIlVuc3Vic2NyaWJlRnJvbVF1ZXN0IiwiX3F1ZXN0JGV2ZW50czIiLCJfdGhpcyRxdWVzdFRhcmdldExpbmUiLCJfdGhpcyRxdWVzdHMiLCJlbmRQb3NpdGlvbiIsIm1pZGRsZVBvc2l0aW9uIiwibGluZU1lc2giLCJsYXRlVXBkYXRlIiwibGluZUhlaWdodCIsImxpbmVXaWR0aCIsImFuZ2xlIiwic2V0V29ybGRSb3RhdGlvbkZyb21FdWxlciIsIlByb2dyZXNzQmFyIiwiU3ByaXRlIiwicmVzb3VyY2VUeXBlIiwiYmFja2dyb3VuZFNwcml0ZSIsInNwcml0ZUZyYW1lIiwicmVzb3VyY2VUeXBlQmFja2dyb3VuZCIsIm5vblJlc291cmNlVHlwZUJhY2tncm91bmQiLCJxdWVzdEljb25TcHJpdGUiLCJSZXNvdXJjZVF1ZXN0IiwiUmVzb3VyY2VRdWVzdFR5cGUiLCJTdWJzY3JpYmVUb0JhY2twYWNrIiwiQ2hlY2tQcm9ncmVzcyIsIlVwZGF0ZVByb2dyZXNzVmlldyIsInJlcXVpcmVkQW1vdW50IiwiVW5zdWJzY3JpYmVGcm9tQmFja3BhY2siLCJPblBsYW50c0NoYW5nZWQiLCJyZXF1aXJlZFBsYW50VHlwZSIsIkdldFJlcXVpcmVkUGxhbnRUeXBlIiwiT25Nb25leUNoYW5nZWQiLCJQQV9TQ0hFTUFfVkVSU0lPTiIsIkZpZWxkVHlwZSIsIk5VTUJFUiIsIlNUUklORyIsIkJPT0xFQU4iLCJDT0xPUiIsIlNFTEVDVCIsIklNQUdFIiwiQVVESU8iLCJWRUMyIiwiVkVDMyIsIkpTT04iLCJzaG9ydFV1aWQiLCJ1dWlkIiwicmVwbGFjZSIsInNsaWNlIiwibWFrZUZpZWxkSWQiLCJub2RlVXVpZCIsIlNlbGxRdWVzdCIsInNhbGVzQ291bnQiLCJzaG9wIiwiU3Vic2NyaWJlIiwiT25JdGVtU29sZCIsIlVuc3Vic2NyaWJlIiwicmVxdWlyZWRTYWxlcyIsIlNsb3dab25lQ29tcG9uZW50IiwiX3BsYXllciRtb3ZlbWVudENvbXBvIiwiX3BsYXllciRtb3ZlbWVudENvbXBvMiIsIlN0b3JhZ2VXb3JrZXIiLCJyZXNlcnZlZFBsYW50cyIsImlzQXRTdG9yYWdlIiwiaXNBdFNob3AiLCJmaWVsZFN0b3JhZ2VOb2RlIiwic2hvcFBvaW50IiwiTW92ZVRvU3RvcmFnZSIsIk1vdmVUb1Nob3AiLCJ3b3JsZFJvdGF0aW9uIiwiYXZhaWxhYmxlU3BhY2UiLCJPblJlc291cmNlc0NvbGxlY3RlZFJlc2VydmVkIiwiT25SZWxlYXNlUmVzZXJ2ZWQiLCJUcmlnZ2VyVGVzdCIsImNvbGxpZGVyIiwibmVlZFRyaWdnZXJFdmVudCIsIlNES19WRVJTSU9OIiwiY291bnQiLCJpdGVtTm9kZXMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O01BS0EsSUFBUUEsT0FBTyxHQUFlQyxVQUFVLENBQWhDRCxPQUFPO1FBQUVFLFFBQVEsR0FBS0QsVUFBVSxDQUF2QkMsUUFBUTtVQUdaQyxpQkFBaUIsaUNBQUFDLElBQUEsR0FEN0JKLE9BQU8sQ0FBQyxtQkFBbUIsQ0FBQyxFQUFBSyxLQUFBLEdBRXhCSCxRQUFRLENBQUM7UUFDTkksT0FBTyxFQUFFLHVCQUF1QjtRQUNoQ0MsR0FBRyxFQUFFO01BQ1QsQ0FBQyxDQUFDLEVBQUFDLEtBQUEsR0FHRE4sUUFBUSxDQUFDO1FBQ05JLE9BQU8sRUFBRTtNQUNiLENBQUMsQ0FBQyxFQUFBRyxLQUFBLEdBR0RQLFFBQVEsQ0FBQztRQUNOSSxPQUFPLEVBQUUsNENBQTRDO1FBQ3JEQyxHQUFHLEVBQUUsQ0FBQztRQUNORyxPQUFPLFdBQUFBLFVBQUc7VUFDTixPQUFPLElBQUksQ0FBQ0MsbUJBQW1COztNQUV2QyxDQUFDLENBQUMsRUFBQUMsS0FBQSxHQUdEVixRQUFRLENBQUM7UUFDTlcsSUFBSSxFQUFFQyxtQkFBbUI7UUFDekJSLE9BQU8sRUFBRTtNQUNiLENBQUMsQ0FBQyxFQUFBRixJQUFBLENBQUFXLE1BQUEsSUFBQUMsT0FBQSxJQUFBQyxPQUFBLDBCQUFBQyxVQUFBO1FBQUFDLGNBQUEsQ0FBQWhCLGlCQUFBLEVBQUFlLFVBQUE7UUFBQSxTQUFBZjtVQUFBLElBQUFpQixLQUFBO1VBQUEsU0FBQUMsSUFBQSxHQUFBQyxTQUFBLENBQUFDLE1BQUEsRUFBQUMsSUFBQSxPQUFBQyxLQUFBLENBQUFKLElBQUEsR0FBQUssSUFBQSxNQUFBQSxJQUFBLEdBQUFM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cmF0b3IsIENvbXBvbmVudCwgTm9kZSwgRXZlbnRUYXJnZXQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvUGxhbnRUeXBlJztcclxuaW1wb3J0IHsgQmFja3BhY2tTdG9yYWdlVmlldyB9IGZyb20gJy4vQmFja3BhY2tTdG9yYWdlVmlldyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJhY2twYWNrQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGD0YnQuNC5INCx0LDQu9Cw0L3RgSDQuNCz0YDQvtC60LAnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgbW9uZXk6IG51bWJlciA9IDA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JLQutC70Y7Rh9C40YLRjCDQvtCz0YDQsNC90LjRh9C10L3QuNC1INCy0LzQtdGB0YLQuNC80L7RgdGC0Lgg0YDRjtC60LfQsNC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBlbmFibGVfbWF4X2NhcGFjaXR5OiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LDRgdGC0LXQvdC40Lkg0LIg0YDRjtC60LfQsNC60LUnLFxyXG4gICAgICAgIG1pbjogMSxcclxuICAgICAgICB2aXNpYmxlKCkge1xyXG4gICAgICAgICAgICByZXR1cm4gdGhpcy5lbmFibGVfbWF4X2NhcGFjaXR5O1xyXG4gICAgICAgIH0sXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG1heF9jYXBhY2l0eTogbnVtYmVyID0gMzA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCYWNrcGFja1N0b3JhZ2VWaWV3LFxyXG4gICAgICAgIHRvb2x0aXA6ICfQktC40LfRg9Cw0LvQuNC30LDRhtC40Y8g0YHQvtC00LXRgNC20LjQvNC+0LPQviDRgNGO0LrQt9Cw0LrQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0b3JhZ2VWaWV3OiBCYWNrcGFja1N0b3JhZ2VWaWV3IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHVibGljIGNvbGxlY3Rpb25Qb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHB1YmxpYyBvbk1vbmV5Q2hhbmdlZDogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwdWJsaWMgb25QbGFudHNDaGFuZ2VkOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX1BMQU5UU19DSEFOR0VEID0gJ3BsYW50cy1jaGFuZ2VkJztcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfTU9ORVlfQ0hBTkdFRCA9ICdtb25leS1jaGFuZ2VkJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgcHJpdmF0ZSBwbGFudHM6IE1hcDxQbGFudFR5cGUsIG51bWJlcj4gPSBuZXcgTWFwKCk7XHJcblxyXG4gICAgcHJpdmF0ZSByZXNlcnZlZENhcGFjaXR5ID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnN0b3JhZ2VWaWV3KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCYWNrcGFja0NvbXBvbmVudF0gQmFja3BhY2tTdG9yYWdlVmlldyDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdGlvblBvaW50ID0gdGhpcy5zdG9yYWdlVmlldy5TdG9yYWdlVG9wUG9zaXRpb247XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQutC+0LvQuNGH0LXRgdGC0LLQviDRgdCy0L7QsdC+0LTQvdGL0YUg0LzQtdGB0YIg0YEg0YPRh9GR0YLQvtC8INGA0LXQt9C10YDQstC+0LIuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBnZXRBdmFpbGFibGVDYXBhY2l0eSgpOiBudW1iZXIge1xyXG4gICAgICAgIGlmICghdGhpcy5lbmFibGVfbWF4X2NhcGFjaXR5KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBNYXRoLm1heCgwLCB0aGlzLm1heF9jYXBhY2l0eSAtIHRoaXMuZ2V0VG90YWxDb3VudCgpIC0gdGhpcy5yZXNlcnZlZENhcGFjaXR5KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0YDQvtCy0LXRgNGP0LXRgiwg0LzQvtC20L3QviDQu9C4INC/0YDQuNC90Y/RgtGMINGD0LrQsNC30LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQviDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgY2FuQWNjZXB0UGxhbnRzKGFtb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiB0aGlzLmdldEF2YWlsYWJsZUNhcGFjaXR5KCkgPj0gYW1vdW50O1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KDQtdC30LXRgNCy0LjRgNGD0LXRgiDQvNC10YHRgtCwINC00LvRjyDRgNCw0YHRgtC10L3QuNC5LCDQutC+0YLQvtGA0YvQtSDRg9C20LUg0L7RgtC/0YDQsNCy0LvQtdC90YssXHJcbiAgICAgKiDQvdC+INC10YnRkSDQvdC1INC/0L7RgdGC0YPQv9C40LvQuCDQsiDRgNGO0LrQt9Cw0LouXHJcbiAgICAgKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIFRyeVJlc2VydmVDYXBhY2l0eShhbW91bnQ6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICAgICAgY29uc3QgcmVxdWVzdGVkQW1vdW50ID0gTWF0aC5mbG9vcihhbW91bnQpO1xyXG5cclxuICAgICAgICBpZiAocmVxdWVzdGVkQW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZXNlcnZlZEFtb3VudCA9IE1hdGgubWluKHJlcXVlc3RlZEFtb3VudCwgdGhpcy5nZXRBdmFpbGFibGVDYXBhY2l0eSgpKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENhcGFjaXR5ICs9IHJlc2VydmVkQW1vdW50O1xyXG5cclxuICAgICAgICByZXR1cm4gcmVzZXJ2ZWRBbW91bnQ7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGB0LLQvtCx0L7QttC00LDQtdGCINGA0LDQvdC10LUg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC90YvQtSDQvNC10YHRgtCwLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENhcGFjaXR5ID0gTWF0aC5tYXgoMCwgdGhpcy5yZXNlcnZlZENhcGFjaXR5IC0gTWF0aC5mbG9vcihhbW91bnQpKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0YDQuNC90LjQvNCw0LXRgiDRgNCw0YHRgtC10L3QuNGPINGBINC40YHQv9C+0LvRjNC30L7QstCw0L3QuNC10Lwg0YDQsNC90LXQtSDQt9Cw0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90L3Ri9GFINC80LXRgdGCLlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LTQvtCx0LDQstC70LXQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEFkZFJlc2VydmVkUGxhbnQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBjb25zdCByZXF1ZXN0ZWRBbW91bnQgPSBNYXRoLmZsb29yKGFtb3VudCk7XHJcblxyXG4gICAgICAgIGlmIChyZXF1ZXN0ZWRBbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGFjY2VwdGVkQW1vdW50ID0gTWF0aC5taW4ocmVxdWVzdGVkQW1vdW50LCB0aGlzLnJlc2VydmVkQ2FwYWNpdHkpO1xyXG5cclxuICAgICAgICBpZiAoYWNjZXB0ZWRBbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVzZXJ2ZWRDYXBhY2l0eSAtPSBhY2NlcHRlZEFtb3VudDtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRoaXMuQWRkUGxhbnRJbnRlcm5hbChwbGFudFR5cGUsIGFjY2VwdGVkQW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCU0L7QsdCw0LLQu9GP0LXRgiDRgNCw0YHRgtC10L3QuNGPINCx0LXQtyDQv9GA0LXQtNCy0LDRgNC40YLQtdC70YzQvdC+0LPQviDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QuNGPLlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LTQvtCx0LDQstC70LXQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGFkZFBsYW50KHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlciA9IDEpOiBudW1iZXIge1xyXG4gICAgICAgIGNvbnN0IHJlcXVlc3RlZEFtb3VudCA9IE1hdGguZmxvb3IoYW1vdW50KTtcclxuXHJcbiAgICAgICAgaWYgKHJlcXVlc3RlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgYWNjZXB0ZWRBbW91bnQgPSBNYXRoLm1pbihyZXF1ZXN0ZWRBbW91bnQsIHRoaXMuZ2V0QXZhaWxhYmxlQ2FwYWNpdHkoKSk7XHJcblxyXG4gICAgICAgIGlmIChhY2NlcHRlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIHRoaXMuQWRkUGxhbnRJbnRlcm5hbChwbGFudFR5cGUsIGFjY2VwdGVkQW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEFkZFBsYW50SW50ZXJuYWwocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBjb25zdCBjdXJyZW50QW1vdW50ID0gdGhpcy5wbGFudHMuZ2V0KHBsYW50VHlwZSkgPz8gMDtcclxuICAgICAgICBjb25zdCBuZXdBbW91bnQgPSBjdXJyZW50QW1vdW50ICsgYW1vdW50O1xyXG5cclxuICAgICAgICB0aGlzLnBsYW50cy5zZXQocGxhbnRUeXBlLCBuZXdBbW91bnQpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yYWdlVmlldykge1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFtb3VudDsgaSsrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnN0b3JhZ2VWaWV3LkFkZChwbGFudFR5cGUpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX1BMQU5UU19DSEFOR0VELCBwbGFudFR5cGUsIG5ld0Ftb3VudCk7XHJcblxyXG4gICAgICAgIHRoaXMub25QbGFudHNDaGFuZ2VkPy4oKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGFtb3VudDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0UGxhbnRDb3VudChwbGFudFR5cGU6IFBsYW50VHlwZSk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMucGxhbnRzLmdldChwbGFudFR5cGUpID8/IDA7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0LHQuNGA0LDQtdGCINC90LUg0LHQvtC70LXQtSDRg9C60LDQt9Cw0L3QvdC+0LPQviDQutC+0LvQuNGH0LXRgdGC0LLQsCDRgNCw0YHRgtC10L3QuNC5LlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YTQsNC60YLQuNGH0LXRgdC60Lgg0LfQsNCx0YDQsNC90L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgcmVtb3ZlUGxhbnQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjdXJyZW50QW1vdW50ID0gdGhpcy5nZXRQbGFudENvdW50KHBsYW50VHlwZSk7XHJcbiAgICAgICAgY29uc3QgcmVtb3ZlZEFtb3VudCA9IE1hdGgubWluKGN1cnJlbnRBbW91bnQsIGFtb3VudCk7XHJcblxyXG4gICAgICAgIGlmIChyZW1vdmVkQW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuIDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZW1haW5pbmdBbW91bnQgPSBjdXJyZW50QW1vdW50IC0gcmVtb3ZlZEFtb3VudDtcclxuXHJcbiAgICAgICAgaWYgKHJlbWFpbmluZ0Ftb3VudCA9PT0gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnBsYW50cy5kZWxldGUocGxhbnRUeXBlKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnBsYW50cy5zZXQocGxhbnRUeXBlLCByZW1haW5pbmdBbW91bnQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmFnZVZpZXcpIHtcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByZW1vdmVkQW1vdW50OyBpKyspIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc3RvcmFnZVZpZXcuUmVtb3ZlKHBsYW50VHlwZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQmFja3BhY2tDb21wb25lbnQuRVZFTlRfUExBTlRTX0NIQU5HRUQsIHBsYW50VHlwZSwgcmVtYWluaW5nQW1vdW50KTtcclxuXHJcbiAgICAgICAgdGhpcy5vblBsYW50c0NoYW5nZWQ/LigpO1xyXG5cclxuICAgICAgICByZXR1cm4gcmVtb3ZlZEFtb3VudDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQsdC40YDQsNC10YIg0LLRgdC1INGA0LDRgdGC0LXQvdC40Y8g0YPQutCw0LfQsNC90L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQuNGFINC60L7Qu9C40YfQtdGB0YLQstC+INC00L4g0LjQt9GK0Y/RgtC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyB0YWtlQWxsUGxhbnRzKHBsYW50VHlwZTogUGxhbnRUeXBlKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5yZW1vdmVQbGFudChwbGFudFR5cGUsIHRoaXMuZ2V0UGxhbnRDb3VudChwbGFudFR5cGUpKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0VG90YWxDb3VudCgpOiBudW1iZXIge1xyXG4gICAgICAgIGxldCB0b3RhbCA9IDA7XHJcblxyXG4gICAgICAgIGZvciAoY29uc3QgYW1vdW50IG9mIHRoaXMucGxhbnRzLnZhbHVlcygpKSB7XHJcbiAgICAgICAgICAgIHRvdGFsICs9IGFtb3VudDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiB0b3RhbDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgYWRkTW9uZXkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5tb25leSArPSBhbW91bnQ7XHJcblxyXG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoQmFja3BhY2tDb21wb25lbnQuRVZFTlRfTU9ORVlfQ0hBTkdFRCwgdGhpcy5tb25leSk7XHJcblxyXG4gICAgICAgIHRoaXMub25Nb25leUNoYW5nZWQ/LigpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQv9C40YHRi9Cy0LDQtdGCINC00LXQvdGM0LPQuCwg0YLQvtC70YzQutC+INC10YHQu9C4INC40YUg0LTQvtGB0YLQsNGC0L7Rh9C90L4uXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiB0cnVlLCDQtdGB0LvQuCDRgdC/0LjRgdCw0L3QuNC1INCy0YvQv9C+0LvQvdC10L3Qvi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIHNwZW5kTW9uZXkoYW1vdW50OiBudW1iZXIpOiBib29sZWFuIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDAgfHwgdGhpcy5tb25leSA8IGFtb3VudCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm1vbmV5IC09IGFtb3VudDtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCYWNrcGFja0NvbXBvbmVudC5FVkVOVF9NT05FWV9DSEFOR0VELCB0aGlzLm1vbmV5KTtcclxuXHJcbiAgICAgICAgdGhpcy5vbk1vbmV5Q2hhbmdlZD8uKCk7XHJcblxyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgUHJlZmFiLCBpbnN0YW50aWF0ZSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbmludGVyZmFjZSBCYWNrcGFja1N0b3JhZ2VJdGVtIHtcclxuICAgIG5vZGU6IE5vZGU7XHJcbiAgICBwbGFudFR5cGU6IFBsYW50VHlwZTtcclxufVxyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrU3RvcmFnZVZpZXcnKVxyXG5leHBvcnQgY2xhc3MgQmFja3BhY2tTdG9yYWdlVmlldyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQcmVmYWIsIHRvb2x0aXA6ICfQn9GA0LXRhNCw0LEg0LzQvtC00LXQu9C4INGG0LLQtdGC0L7QsicgfSlcclxuICAgIHB1YmxpYyBmbG93ZXJzUHJlZmFiOiBQcmVmYWIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQcmVmYWIsIHRvb2x0aXA6ICfQn9GA0LXRhNCw0LEg0LzQvtC00LXQu9C4INCz0YDQuNCx0L7QsicgfSlcclxuICAgIHB1YmxpYyBtdXNocm9vbXNQcmVmYWI6IFByZWZhYiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFByZWZhYiwgdG9vbHRpcDogJ9Cf0YDQtdGE0LDQsSDQvNC+0LTQtdC70Lgg0Y/Qs9C+0LQnIH0pXHJcbiAgICBwdWJsaWMgYmVycmllc1ByZWZhYjogUHJlZmFiIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INCy0LjQt9GD0LDQu9GM0L3Ri9GFINC+0LHRitC10LrRgtC+0LIg0LIg0YHRgtC+0L/QutC1JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG1heENhcGFjaXR5OiBudW1iZXIgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQktC10YDRgtC40LrQsNC70YzQvdC+0LUg0YDQsNGB0YHRgtC+0Y/QvdC40LUg0LzQtdC20LTRgyDQvtCx0YrQtdC60YLQsNC80Lgg0YHRgtC+0L/QutC4JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHZpZXdPZmZzZXQ6IG51bWJlciA9IDAuMjU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBDb2xsZWN0b3IsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C70LXQutGC0L7RgCwg0LrQvtGC0L7RgNC+0LzRgyDQv9C10YDQtdC00LDRkdGC0YHRjyDQsNC60YLRg9Cw0LvRjNC90LDRjyDRgtC+0YfQutCwINGB0LHQvtGA0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIC8vINCS0YHQtSDRgNC10YHRg9GA0YHRiywg0LLQutC70Y7Rh9Cw0Y8g0L3QtdCy0LjQtNC40LzRi9C1LlxyXG4gICAgcHJpdmF0ZSBhbGxQbGFudFR5cGVzOiBQbGFudFR5cGVbXSA9IFtdO1xyXG5cclxuICAgIC8vINCi0L7Qu9GM0LrQviDRgdC+0LfQtNCw0L3QvdGL0LUg0LLQuNC30YPQsNC70YzQvdGL0LUg0LzQvtC00LXQu9C4LlxyXG4gICAgcHJpdmF0ZSB2aXNpYmxlSXRlbXM6IEJhY2twYWNrU3RvcmFnZUl0ZW1bXSA9IFtdO1xyXG5cclxuICAgIHByaXZhdGUgc3RvcmFnZVRvcE5vZGU6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgZ2V0IFN0b3JhZ2VUb3BQb3NpdGlvbigpOiBOb2RlIHwgbnVsbCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RvcmFnZVRvcE5vZGU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uTG9hZCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnN0b3JhZ2VUb3BOb2RlID0gbmV3IE5vZGUoJ1N0b3JhZ2VUb3BQb3NpdGlvbicpO1xyXG4gICAgICAgIHRoaXMuc3RvcmFnZVRvcE5vZGUuc2V0UGFyZW50KHRoaXMubm9kZSk7XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yLkNoYW5nZUNvbGxlY3RQb2ludCh0aGlzLnN0b3JhZ2VUb3BOb2RlKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEFkZChwbGFudFR5cGU6IFBsYW50VHlwZSk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYWxsUGxhbnRUeXBlcy5wdXNoKHBsYW50VHlwZSk7XHJcblxyXG4gICAgICAgIC8vINCV0YHQu9C4INCy0LjQt9GD0LDQu9GM0L3QsNGPINCy0LzQtdGB0YLQuNC80L7RgdGC0Ywg0LXRidGRINC90LUg0LfQsNC/0L7Qu9C90LXQvdCwLFxyXG4gICAgICAgIC8vINGB0L7Qt9C00LDRkdC8INC80L7QtNC10LvRjCDQvdC+0LLQvtCz0L4g0L7QsdGK0LXQutGC0LAuXHJcbiAgICAgICAgaWYgKHRoaXMudmlzaWJsZUl0ZW1zLmxlbmd0aCA8IHRoaXMubWF4Q2FwYWNpdHkpIHtcclxuICAgICAgICAgICAgdGhpcy5DcmVhdGVWaXN1YWxJdGVtKHBsYW50VHlwZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVN0b3JhZ2VUb3BQb3NpdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBSZW1vdmUocGxhbnRUeXBlOiBQbGFudFR5cGUpOiB2b2lkIHtcclxuICAgICAgICAvLyDQmNGJ0LXQvCDQv9C+0YHQu9C10LTQvdC40Lkg0LTQvtCx0LDQstC70LXQvdC90YvQuSDRgNC10YHRg9GA0YEg0L3Rg9C20L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgICAgbGV0IGl0ZW1JbmRleCA9IC0xO1xyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gdGhpcy5hbGxQbGFudFR5cGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmFsbFBsYW50VHlwZXNbaV0gPT09IHBsYW50VHlwZSkge1xyXG4gICAgICAgICAgICAgICAgaXRlbUluZGV4ID0gaTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoaXRlbUluZGV4ID09PSAtMSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oYFtCYWNrcGFja1N0b3JhZ2VWaWV3XSDQoNC10YHRg9GA0YEg0YLQuNC/0LAgJHtwbGFudFR5cGV9INC90LUg0L3QsNC50LTQtdC9IWApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQo9C00LDQu9GP0LXQvCDRgNC10YHRg9GA0YEg0LjQtyDQv9C+0LvQvdC+0LPQviDRgdC/0LjRgdC60LAuXHJcbiAgICAgICAgdGhpcy5hbGxQbGFudFR5cGVzLnNwbGljZShpdGVtSW5kZXgsIDEpO1xyXG5cclxuICAgICAgICAvLyDQldGB0LvQuCDRgNC10YHRg9GA0YEg0L3QsNGF0L7QtNC40LvRgdGPINC30LAg0L/RgNC10LTQtdC70LDQvNC4INCy0LjQtNC40LzQvtC5INGH0LDRgdGC0LgsXHJcbiAgICAgICAgLy8g0LLQuNC30YPQsNC70LjQt9Cw0YbQuNGOINC80LXQvdGP0YLRjCDQvdC1INC90YPQttC90L4uXHJcbiAgICAgICAgaWYgKGl0ZW1JbmRleCA+PSB0aGlzLm1heENhcGFjaXR5KSB7XHJcbiAgICAgICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0L7QvtGC0LLQtdGC0YHRgtCy0YPRjtGJ0YPRjiDQstC40LfRg9Cw0LvRjNC90YPRjiDQvNC+0LTQtdC70YwuXHJcbiAgICAgICAgY29uc3QgdmlzdWFsSXRlbSA9IHRoaXMudmlzaWJsZUl0ZW1zW2l0ZW1JbmRleF07XHJcblxyXG4gICAgICAgIGlmICh2aXN1YWxJdGVtKSB7XHJcbiAgICAgICAgICAgIHZpc3VhbEl0ZW0ubm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIHRoaXMudmlzaWJsZUl0ZW1zLnNwbGljZShpdGVtSW5kZXgsIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXRgdC+0LfQtNCw0ZHQvCDQvdC10LTQvtGB0YLQsNGO0YnQuNC5INCy0LjQtNC40LzRi9C5INC+0LHRitC10LrRgixcclxuICAgICAgICAvLyDQtdGB0LvQuCDQv9C+0YHQu9C1INGD0LTQsNC70LXQvdC40Y8g0LXRgdGC0Ywg0YHQutGA0YvRgtGL0LUg0YDQtdGB0YPRgNGB0YsuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICB0aGlzLnZpc2libGVJdGVtcy5sZW5ndGggPCB0aGlzLm1heENhcGFjaXR5ICYmXHJcbiAgICAgICAgICAgIHRoaXMudmlzaWJsZUl0ZW1zLmxlbmd0aCA8IHRoaXMuYWxsUGxhbnRUeXBlcy5sZW5ndGhcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgY29uc3QgbmV4dFBsYW50VHlwZSA9IHRoaXMuYWxsUGxhbnRUeXBlc1t0aGlzLnZpc2libGVJdGVtcy5sZW5ndGhdO1xyXG4gICAgICAgICAgICB0aGlzLkNyZWF0ZVZpc3VhbEl0ZW0obmV4dFBsYW50VHlwZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0L/QvtC30LjRhtC40Lgg0LLRgdC10YUg0LLQuNC30YPQsNC70YzQvdGL0YUg0L7QsdGK0LXQutGC0L7Qsi5cclxuICAgICAgICB0aGlzLlVwZGF0ZVZpc3VhbFBvc2l0aW9ucygpO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVRvcFBvc2l0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBDcmVhdGVWaXN1YWxJdGVtKHBsYW50VHlwZTogUGxhbnRUeXBlKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcHJlZmFiID0gdGhpcy5HZXRQcmVmYWIocGxhbnRUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFwcmVmYWIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihcclxuICAgICAgICAgICAgICAgIGBbQmFja3BhY2tTdG9yYWdlVmlld10g0J3QtSDQvdCw0LfQvdCw0YfQtdC9INC/0YDQtdGE0LDQsSDQtNC70Y8g0YLQuNC/0LAg0YDQsNGB0YLQtdC90LjRjzogJHtwbGFudFR5cGV9YCxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgaXRlbU5vZGUgPSBpbnN0YW50aWF0ZShwcmVmYWIpO1xyXG4gICAgICAgIGl0ZW1Ob2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG5cclxuICAgICAgICB0aGlzLnZpc2libGVJdGVtcy5wdXNoKHtcclxuICAgICAgICAgICAgbm9kZTogaXRlbU5vZGUsXHJcbiAgICAgICAgICAgIHBsYW50VHlwZTogcGxhbnRUeXBlLFxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVZpc3VhbFBvc2l0aW9ucygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVXBkYXRlVmlzdWFsUG9zaXRpb25zKCk6IHZvaWQge1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy52aXNpYmxlSXRlbXMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgdGhpcy52aXNpYmxlSXRlbXNbaV0ubm9kZS5zZXRQb3NpdGlvbigwLCB0aGlzLnZpZXdPZmZzZXQgKiBpLCAwKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBHZXRQcmVmYWIocGxhbnRUeXBlOiBQbGFudFR5cGUpOiBQcmVmYWIgfCBudWxsIHtcclxuICAgICAgICBzd2l0Y2ggKHBsYW50VHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFBsYW50VHlwZS5GbG93ZXJzOlxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMuZmxvd2Vyc1ByZWZhYjtcclxuXHJcbiAgICAgICAgICAgIGNhc2UgUGxhbnRUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLm11c2hyb29tc1ByZWZhYjtcclxuXHJcbiAgICAgICAgICAgIGNhc2UgUGxhbnRUeXBlLkJlcnJpZXM6XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5iZXJyaWVzUHJlZmFiO1xyXG5cclxuICAgICAgICAgICAgZGVmYXVsdDpcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVN0b3JhZ2VUb3BQb3NpdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuc3RvcmFnZVRvcE5vZGUpIHJldHVybjtcclxuXHJcbiAgICAgICAgdGhpcy5zdG9yYWdlVG9wTm9kZS5zZXRQb3NpdGlvbigwLCB0aGlzLnZpZXdPZmZzZXQgKiB0aGlzLmFsbFBsYW50VHlwZXMubGVuZ3RoLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUsIExhYmVsIH0gZnJvbSAnY2MnO1xyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0JhY2twYWNrVUknKVxyXG5leHBvcnQgY2xhc3MgQmFja3BhY2tVSSBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQbGF5ZXIgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IExhYmVsIH0pXHJcbiAgICBwdWJsaWMgZmxvd2Vyc0xhYmVsOiBMYWJlbCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IExhYmVsIH0pXHJcbiAgICBwdWJsaWMgbXVzaHJvb21zTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTGFiZWwgfSlcclxuICAgIHB1YmxpYyBiZXJyaWVzTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTGFiZWwgfSlcclxuICAgIHB1YmxpYyBtb25leUxhYmVsOiBMYWJlbCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5iaW5kQmFja3BhY2soKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5wbGF5ZXI/LmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoYmFja3BhY2s/Lm9uUGxhbnRzQ2hhbmdlZCkge1xyXG4gICAgICAgICAgICBiYWNrcGFjay5vblBsYW50c0NoYW5nZWQgPSBudWxsO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKGJhY2twYWNrPy5vbk1vbmV5Q2hhbmdlZCkge1xyXG4gICAgICAgICAgICBiYWNrcGFjay5vbk1vbmV5Q2hhbmdlZCA9IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgYmluZEJhY2twYWNrKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5wbGF5ZXI/LmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoIWJhY2twYWNrKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCYWNrcGFja1VJXSDQndC1INGD0LTQsNC70L7RgdGMINC/0L7Qu9GD0YfQuNGC0Ywg0YDRjtC60LfQsNC6INC40LPRgNC+0LrQsCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgYmFja3BhY2sub25QbGFudHNDaGFuZ2VkID0gKCkgPT4gdGhpcy5yZWZyZXNoVUkoKTtcclxuICAgICAgICBiYWNrcGFjay5vbk1vbmV5Q2hhbmdlZCA9ICgpID0+IHRoaXMucmVmcmVzaE1vbmV5VUkoKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZWZyZXNoVUkoKTtcclxuICAgICAgICB0aGlzLnJlZnJlc2hNb25leVVJKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByZWZyZXNoVUkgPSAoKTogdm9pZCA9PiB7XHJcbiAgICAgICAgY29uc3QgYmFja3BhY2sgPSB0aGlzLnBsYXllcj8uYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghYmFja3BhY2spIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy51cGRhdGVQbGFudExhYmVsKFxyXG4gICAgICAgICAgICB0aGlzLmZsb3dlcnNMYWJlbCxcclxuICAgICAgICAgICAgJ9Cm0LLQtdGC0YsnLFxyXG4gICAgICAgICAgICBiYWNrcGFjay5nZXRQbGFudENvdW50KFBsYW50VHlwZS5GbG93ZXJzKSxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLnVwZGF0ZVBsYW50TGFiZWwoXHJcbiAgICAgICAgICAgIHRoaXMubXVzaHJvb21zTGFiZWwsXHJcbiAgICAgICAgICAgICfQk9GA0LjQsdGLJyxcclxuICAgICAgICAgICAgYmFja3BhY2suZ2V0UGxhbnRDb3VudChQbGFudFR5cGUuTXVzaHJvb21zKSxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLnVwZGF0ZVBsYW50TGFiZWwoXHJcbiAgICAgICAgICAgIHRoaXMuYmVycmllc0xhYmVsLFxyXG4gICAgICAgICAgICAn0K/Qs9C+0LTRiycsXHJcbiAgICAgICAgICAgIGJhY2twYWNrLmdldFBsYW50Q291bnQoUGxhbnRUeXBlLkJlcnJpZXMpLFxyXG4gICAgICAgICk7XHJcbiAgICB9O1xyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlUGxhbnRMYWJlbChsYWJlbDogTGFiZWwgfCBudWxsLCBwbGFudE5hbWU6IHN0cmluZywgYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWxhYmVsKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGhhc1BsYW50cyA9IGFtb3VudCA+IDA7XHJcblxyXG4gICAgICAgIC8vINCf0L7QutCw0LfRi9Cy0LDQtdC8IExhYmVsINGC0L7Qu9GM0LrQviDQv9GA0Lgg0L3QsNC70LjRh9C40Lgg0YDQsNGB0YLQtdC90LjQuS5cclxuICAgICAgICBsYWJlbC5ub2RlLnBhcmVudC5hY3RpdmUgPSBoYXNQbGFudHM7XHJcblxyXG4gICAgICAgIGlmIChoYXNQbGFudHMpIHtcclxuICAgICAgICAgICAgbGFiZWwuc3RyaW5nID0gYCR7YW1vdW50fWA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcmVmcmVzaE1vbmV5VUkgPSAoKTogdm9pZCA9PiB7XHJcbiAgICAgICAgY29uc3QgYmFja3BhY2sgPSB0aGlzLnBsYXllcj8uYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghYmFja3BhY2sgfHwgIXRoaXMubW9uZXlMYWJlbCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm1vbmV5TGFiZWwuc3RyaW5nID0gYHgke2JhY2twYWNrLm1vbmV5fWA7XHJcbiAgICAgICAgdGhpcy5tb25leUxhYmVsLm5vZGUuYWN0aXZlID0gdHJ1ZTtcclxuICAgIH07XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQnV0dG9uLCBOb2RlLCBDb21wb25lbnQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uIH0gZnJvbSAnLi9BZGRpdGlvbmFsQ29uZGl0aW9uL0lBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24nO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdCdXR0b25RdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBCdXR0b25RdWVzdCBleHRlbmRzIFF1ZXN0IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQnV0dG9uLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC90L7Qv9C60LAsINC90LAg0LrQvtGC0L7RgNGD0Y4g0L3QtdC+0LHRhdC+0LTQuNC80L4g0L3QsNC20LDRgtGMJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdGFyZ2V0QnV0dG9uOiBCdXR0b24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IENvbXBvbmVudCxcclxuICAgICAgICB0b29sdGlwOiAn0JTQvtC/0L7Qu9C90LjRgtC10LvRjNC90L7QtSDRg9GB0LvQvtCy0LjQtSDQstGL0L/QvtC70L3QtdC90LjRjyDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFkZGl0aW9uYWxDb25kaXRpb246IENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICBwcml2YXRlIGlzSW5pdGlhbGl6ZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10Lwg0LTQvtC/0L7Qu9C90LjRgtC10LvRjNC90L7QtSDRg9GB0LvQvtCy0LjQtSwg0LXRgdC70Lgg0L7QvdC+INC90LDQt9C90LDRh9C10L3Qvi5cclxuICAgICAgICBpZiAodGhpcy5hZGRpdGlvbmFsQ29uZGl0aW9uKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGNvbmRpdGlvbiA9IHRoaXMuYWRkaXRpb25hbENvbmRpdGlvbiBhcyBDb21wb25lbnQgJlxyXG4gICAgICAgICAgICAgICAgUGFydGlhbDxJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uPjtcclxuXHJcbiAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgIHR5cGVvZiBjb25kaXRpb24uSW5pdCAhPT0gJ2Z1bmN0aW9uJyB8fFxyXG4gICAgICAgICAgICAgICAgdHlwZW9mIGNvbmRpdGlvbi5DaGVja0NvbmRpdGlvbiAhPT0gJ2Z1bmN0aW9uJ1xyXG4gICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgJ1tCdXR0b25RdWVzdF0gQWRkaXRpb25hbCBjb25kaXRpb24gZG9lcyBub3QgaW1wbGVtZW50IElBZGRpdGlvbmFsUXVlc3RDb25kaXRpb24hJyxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBjb25kaXRpb24uSW5pdChwbGF5ZXIpO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChjb25kaXRpb24uQ2hlY2tDb25kaXRpb24oKSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuU2V0Q29tcGxldGUoKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24pIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0J1dHRvblF1ZXN0XSBCdXR0b24gaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlN1YnNjcmliZVRvQnV0dG9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVUb0J1dHRvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0QnV0dG9uIHx8IHRoaXMuaXNTdWJzY3JpYmVkIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRCdXR0b24ubm9kZS5vbihOb2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMuT25CdXR0b25DbGlja2VkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tQnV0dG9uKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24gfHwgIXRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0QnV0dG9uLm5vZGUub2ZmKE5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5PbkJ1dHRvbkNsaWNrZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25CdXR0b25DbGlja2VkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRCdXR0b24gfHwgIXRoaXMudGFyZ2V0QnV0dG9uLmludGVyYWN0YWJsZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUJ1dHRvbigpO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbQnV0dG9uUXVlc3RdIFF1ZXN0IGNvbXBsZXRlZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNJbml0aWFsaXplZCkge1xyXG4gICAgICAgICAgICB0aGlzLlN1YnNjcmliZVRvQnV0dG9uKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21CdXR0b24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQnV0dG9uKCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMzLCBMYWJlbCwgRXZlbnRUYXJnZXQsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFNob3BDb21wb25lbnQgfSBmcm9tICcuL1BsYW50U2hvcENvbXBvbmVudCc7XHJcbmltcG9ydCB7IE9iamVjdFBvb2wgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL09iamVjdFBvb2wnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0J1eWVyQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJ1eWVyQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEID0gJ3B1cmNoYXNlLWNvbXBsZXRlZCc7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBMYWJlbCxcclxuICAgICAgICB0b29sdGlwOiAn0J7RgtC+0LHRgNCw0LbQtdC90LjQtSDQvtGB0YLQsNCy0YjQtdCz0L7RgdGPINC60L7Qu9C40YfQtdGB0YLQstCwINGC0L7QstCw0YDQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJlbWFpbmluZ0dvb2RzTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwdWJsaWMgbW92ZVNwZWVkOiBudW1iZXIgPSAzO1xyXG5cclxuICAgIEBwcm9wZXJ0eVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQ6IG51bWJlciA9IDM2MDtcclxuXHJcbiAgICBAcHJvcGVydHlcclxuICAgIHB1YmxpYyBnb29kc1RvQnV5OiBudW1iZXIgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHlcclxuICAgIHB1YmxpYyBwdXJjaGFzZXNQZXJTZWNvbmQ6IG51bWJlciA9IDE7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTm9kZSB9KVxyXG4gICAgcHVibGljIHBheW1lbnRTdGFydFBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LTQu9GPINC+0L/Qu9Cw0YLRiycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ0N1cnJlbmN5VHlwZTogUG9vbEl0ZW1UeXBlID0gUG9vbEl0ZW1UeXBlLk1vbmV5O1xyXG5cclxuICAgIC8vINCh0L7RgdGC0L7Rj9C90LjQtSDQv9C10YDQtdC80LXRidC10L3QuNGPLlxyXG4gICAgcHJpdmF0ZSBpc01vdmluZzogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHBsYW50U2hvcDogUGxhbnRTaG9wQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIG1vdmVDb21wbGV0ZUNhbGxiYWNrOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICAvLyDQodC+0YHRgtC+0Y/QvdC40LUg0L/QvtC60YPQv9C+0LouXHJcbiAgICBwcml2YXRlIHJlYWR5VG9CdXk6IGJvb2xlYW4gPSBmYWxzZTtcclxuICAgIHByaXZhdGUgcHVyY2hhc2VkR29vZHM6IG51bWJlciA9IDA7XHJcbiAgICBwcml2YXRlIHBlbmRpbmdQYXltZW50czogbnVtYmVyID0gMDtcclxuICAgIHByaXZhdGUgcHVyY2hhc2VBY2N1bXVsYXRvcjogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMucmVtYWluaW5nR29vZHNMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIE1PVkVNRU5UXHJcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQvNC10YnQsNC10YIg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0LIg0YPQutCw0LfQsNC90L3Rg9GOINC/0L7Qt9C40YbQuNGOLlxyXG4gICAgICogdGFyZ2V0UG9zaXRpb24g0LfQsNC00LDRkdGC0YHRjyDQsiDQu9C+0LrQsNC70YzQvdGL0YUg0LrQvtC+0YDQtNC40L3QsNGC0LDRhSDRgNC+0LTQuNGC0LXQu9GPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgTW92ZVRvKHRhcmdldFBvc2l0aW9uOiBWZWMzLCBvbkNvbXBsZXRlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24uc2V0KHRhcmdldFBvc2l0aW9uLngsIHRhcmdldFBvc2l0aW9uLnksIHRhcmdldFBvc2l0aW9uLnopO1xyXG5cclxuICAgICAgICB0aGlzLm1vdmVDb21wbGV0ZUNhbGxiYWNrID0gb25Db21wbGV0ZTtcclxuXHJcbiAgICAgICAgdGhpcy5pc01vdmluZyA9IHRydWU7XHJcblxyXG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy50YXJnZXRQb3NpdGlvbi54IC0gdGhpcy5ub2RlLnBvc2l0aW9uLng7XHJcbiAgICAgICAgY29uc3QgZHogPSB0aGlzLnRhcmdldFBvc2l0aW9uLnogLSB0aGlzLm5vZGUucG9zaXRpb24uejtcclxuXHJcbiAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMC4wMDAxKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoTW92ZW1lbnQoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB1cGRhdGVNb3ZlbWVudChkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc01vdmluZykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjdXJyZW50UG9zaXRpb24gPSB0aGlzLm5vZGUucG9zaXRpb247XHJcblxyXG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy50YXJnZXRQb3NpdGlvbi54IC0gY3VycmVudFBvc2l0aW9uLng7XHJcbiAgICAgICAgY29uc3QgZHogPSB0aGlzLnRhcmdldFBvc2l0aW9uLnogLSBjdXJyZW50UG9zaXRpb24uejtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPCAwLjAwMDEpIHtcclxuICAgICAgICAgICAgdGhpcy5maW5pc2hNb3ZlbWVudCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQndCw0L/RgNCw0LLQu9C10L3QuNC1INC00LLQuNC20LXQvdC40Y8uXHJcbiAgICAgICAgY29uc3QgZGlyZWN0aW9uWCA9IGR4IC8gZGlzdGFuY2U7XHJcbiAgICAgICAgY29uc3QgZGlyZWN0aW9uWiA9IGR6IC8gZGlzdGFuY2U7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQvtGCINC80L7QtNC10LvQuCDQsiDRgdGC0L7RgNC+0L3RgyDQtNCy0LjQttC10L3QuNGPLlxyXG4gICAgICAgIGNvbnN0IHRhcmdldEFuZ2xlID0gKE1hdGguYXRhbjIoZGlyZWN0aW9uWCwgZGlyZWN0aW9uWikgKiAxODApIC8gTWF0aC5QSTtcclxuXHJcbiAgICAgICAgY29uc3QgY3VycmVudEFuZ2xlID0gdGhpcy5ub2RlLmV1bGVyQW5nbGVzLnk7XHJcblxyXG4gICAgICAgIGNvbnN0IGRpZmZlcmVuY2UgPSAoKHRhcmdldEFuZ2xlIC0gY3VycmVudEFuZ2xlICsgNTQwKSAlIDM2MCkgLSAxODA7XHJcblxyXG4gICAgICAgIGNvbnN0IG1heFJvdGF0aW9uU3RlcCA9IHRoaXMucm90YXRpb25TcGVlZCAqIGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25TdGVwID0gTWF0aC5tYXgoLW1heFJvdGF0aW9uU3RlcCwgTWF0aC5taW4obWF4Um90YXRpb25TdGVwLCBkaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcigwLCBjdXJyZW50QW5nbGUgKyByb3RhdGlvblN0ZXAsIDApO1xyXG5cclxuICAgICAgICAvLyDQn9C10YDQtdC80LXRidC10L3QuNC1LlxyXG4gICAgICAgIGNvbnN0IG1vdmVEaXN0YW5jZSA9IHRoaXMubW92ZVNwZWVkICogZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICBpZiAobW92ZURpc3RhbmNlID49IGRpc3RhbmNlKSB7XHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRQb3NpdGlvbih0aGlzLnRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoTW92ZW1lbnQoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKFxyXG4gICAgICAgICAgICBjdXJyZW50UG9zaXRpb24ueCArIGRpcmVjdGlvblggKiBtb3ZlRGlzdGFuY2UsXHJcbiAgICAgICAgICAgIGN1cnJlbnRQb3NpdGlvbi55LFxyXG4gICAgICAgICAgICBjdXJyZW50UG9zaXRpb24ueiArIGRpcmVjdGlvblogKiBtb3ZlRGlzdGFuY2UsXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGZpbmlzaE1vdmVtZW50KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaXNNb3ZpbmcgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB0aGlzLm1vdmVDb21wbGV0ZUNhbGxiYWNrO1xyXG4gICAgICAgIHRoaXMubW92ZUNvbXBsZXRlQ2FsbGJhY2sgPSBudWxsO1xyXG5cclxuICAgICAgICBpZiAoY2FsbGJhY2spIHtcclxuICAgICAgICAgICAgY2FsbGJhY2soKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIEJVWUlOR1xyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQv9GD0YHQutCw0LXRgiDRgNC10LbQuNC8INC/0L7QutGD0L/QsNGC0LXQu9GPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU3RhcnRCdXlpbmcocGxhbnRTaG9wOiBQbGFudFNob3BDb21wb25lbnQpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5yZWFkeVRvQnV5KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxhbnRTaG9wID0gcGxhbnRTaG9wO1xyXG5cclxuICAgICAgICB0aGlzLnJlYWR5VG9CdXkgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLnB1cmNoYXNlZEdvb2RzID0gMDtcclxuICAgICAgICB0aGlzLnBlbmRpbmdQYXltZW50cyA9IDA7XHJcbiAgICAgICAgdGhpcy5wdXJjaGFzZUFjY3VtdWxhdG9yID0gMDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZ29vZHNUb0J1eSA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY2hlY2tQdXJjaGFzZUNvbXBsZXRpb24oKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5yZW1haW5pbmdHb29kc0xhYmVsLm5vZGUuYWN0aXZlID0gdHJ1ZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUmVtYWluaW5nR29vZHNMYWJlbCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlQnV5aW5nKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnJlYWR5VG9CdXkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucHVyY2hhc2VkR29vZHMgPj0gdGhpcy5nb29kc1RvQnV5KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnB1cmNoYXNlc1BlclNlY29uZCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciArPSBkZWx0YVRpbWU7XHJcblxyXG4gICAgICAgIGNvbnN0IGludGVydmFsID0gMSAvIHRoaXMucHVyY2hhc2VzUGVyU2Vjb25kO1xyXG5cclxuICAgICAgICB3aGlsZSAodGhpcy5wdXJjaGFzZUFjY3VtdWxhdG9yID49IGludGVydmFsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciAtPSBpbnRlcnZhbDtcclxuXHJcbiAgICAgICAgICAgIC8vINCV0YHQu9C4INGC0L7QstCw0YDQsCDQv9C+0LrQsCDQvdC10YIsINC/0L7QutGD0L/QsNGC0LXQu9GMINC20LTRkdGCLlxyXG4gICAgICAgICAgICBpZiAoIXRoaXMudHJ5QnV5T25lKCkpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucHVyY2hhc2VBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMucHVyY2hhc2VkR29vZHMgPj0gdGhpcy5nb29kc1RvQnV5KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnB1cmNoYXNlQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C+0LrRg9C/0LDQtdGCINC+0LTQvdGDINC10LTQuNC90LjRhtGDINGC0L7QstCw0YDQsC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSB0cnlCdXlPbmUoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBjYXNoUmVnaXN0ZXIgPSB0aGlzLnBsYW50U2hvcC5jYXNoUmVnaXN0ZXI7XHJcblxyXG4gICAgICAgIGlmICghY2FzaFJlZ2lzdGVyIHx8ICFjYXNoUmVnaXN0ZXIuZmxpZ2h0U3RhcnRQb2ludCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGF5bWVudFN0YXJ0UG9pbnQgfHwgIXRoaXMucGF5bWVudFN0YXJ0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBvYmplY3RQb29sID0gT2JqZWN0UG9vbC5JbnN0YW5jZTtcclxuXHJcbiAgICAgICAgaWYgKCFvYmplY3RQb29sKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0L7Qu9GD0YfQsNC10Lwg0L7QsdGK0LXQutGCINC+0L/Qu9Cw0YLRiyDQuNC3INC/0YPQu9CwLlxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IG9iamVjdFBvb2wuRGVxdWV1ZSh0aGlzLmZseWluZ0N1cnJlbmN5VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0YvRgtCw0LXQvNGB0Y8g0LfQsNCx0YDQsNGC0Ywg0L7QtNC90YMg0LXQtNC40L3QuNGG0YMg0YLQvtCy0LDRgNCwLlxyXG4gICAgICAgIGlmICghdGhpcy5wbGFudFNob3AuVHJ5VGFrZU9uZUZvckJ1eWVyKCkpIHtcclxuICAgICAgICAgICAgb2JqZWN0UG9vbC5FbnF1ZXVlKHRoaXMuZmx5aW5nQ3VycmVuY3lUeXBlLCBmbHlpbmdPYmplY3QpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnBsYW50U2hvcC5ub2RlLmVtaXQoUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCk7XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnBheW1lbnRTdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5wdXJjaGFzZWRHb29kcysrO1xyXG4gICAgICAgIHRoaXMucGVuZGluZ1BheW1lbnRzKys7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVSZW1haW5pbmdHb29kc0xhYmVsKCk7XHJcblxyXG4gICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INC+0L/Qu9Cw0YLRgyDQsiDQutCw0YHRgdGDLlxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodCh0aGlzLnBheW1lbnRTdGFydFBvaW50LCBjYXNoUmVnaXN0ZXIuZmxpZ2h0U3RhcnRQb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICAvLyDQndCw0YfQuNGB0LvRj9C10Lwg0LrQsNGB0YHQtSDQvtC00L3RgyDQtdC00LjQvdC40YbRgyDQstCw0LvRjtGC0YsuXHJcbiAgICAgICAgICAgIGNhc2hSZWdpc3Rlci5hZGRNb25leSgxKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMucGVuZGluZ1BheW1lbnRzLS07XHJcblxyXG4gICAgICAgICAgICB0aGlzLmNoZWNrUHVyY2hhc2VDb21wbGV0aW9uKCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/RgNC+0LLQtdGA0Y/QtdGCLCDQt9Cw0LrQvtC90YfQuNC7INC70Lgg0L/QvtC60YPQv9Cw0YLQtdC70Ywg0L/QvtC60YPQv9C60LhcclxuICAgICAqINC4INC30LDQstC10YDRiNC40LvQuNGB0Ywg0LvQuCDQstGB0LUg0L/QvtC70ZHRgtGLINC+0L/Qu9Cw0YLRiy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBjaGVja1B1cmNoYXNlQ29tcGxldGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucmVhZHlUb0J1eSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5wdXJjaGFzZWRHb29kcyA8IHRoaXMuZ29vZHNUb0J1eSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5wZW5kaW5nUGF5bWVudHMgPiAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVhZHlUb0J1eSA9IGZhbHNlO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5yZW1haW5pbmdHb29kc0xhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucmVtYWluaW5nR29vZHNMYWJlbC5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLmVtaXQoQnV5ZXJDb21wb25lbnQuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVJlbWFpbmluZ0dvb2RzTGFiZWwoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnJlbWFpbmluZ0dvb2RzTGFiZWwpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcmVtYWluaW5nR29vZHMgPSBNYXRoLm1heCgwLCB0aGlzLmdvb2RzVG9CdXkgLSB0aGlzLnB1cmNoYXNlZEdvb2RzKTtcclxuXHJcbiAgICAgICAgdGhpcy5yZW1haW5pbmdHb29kc0xhYmVsLnN0cmluZyA9IGAke3JlbWFpbmluZ0dvb2RzfWA7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuICAgIC8vIFVQREFURVxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy51cGRhdGVNb3ZlbWVudChkZWx0YVRpbWUpO1xyXG4gICAgICAgIHRoaXMudXBkYXRlQnV5aW5nKGRlbHRhVGltZSk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBpbnN0YW50aWF0ZSwgTm9kZSwgUHJlZmFiLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5pbXBvcnQgeyBCdXllckNvbXBvbmVudCB9IGZyb20gJy4vQnV5ZXJDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBQbGFudFNob3BDb21wb25lbnQgfSBmcm9tICcuL1BsYW50U2hvcENvbXBvbmVudCc7XHJcbmltcG9ydCB7IEJ1eVpvbmUgfSBmcm9tICcuL0J1eVpvbmUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdCdXllclF1ZXVlQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIEJ1eWVyUXVldWVDb21wb25lbnQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogUHJlZmFiIH0pXHJcbiAgICBwdWJsaWMgYnV5ZXJQcmVmYWI6IFByZWZhYiB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IE5vZGUgfSlcclxuICAgIHB1YmxpYyBzcGF3blBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogW05vZGVdIH0pXHJcbiAgICBwdWJsaWMgcXVldWVQb2ludHM6IE5vZGVbXSA9IFtdO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IE5vZGUgfSlcclxuICAgIHB1YmxpYyBleGl0UG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBQbGFudFNob3BDb21wb25lbnQgfSlcclxuICAgIHB1YmxpYyBwbGFudFNob3A6IFBsYW50U2hvcENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ce0LbQuNC00LDRgtGMINC+0YLQutGA0YvRgtC40Y8g0L/QvtC70Y8g0L/QtdGA0LXQtCDQt9Cw0L/Rg9GB0LrQvtC8INC+0YfQtdGA0LXQtNC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgd2FpdEZpZWxkVW5sb2NrOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCdXlab25lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQl9C+0L3QsCDQv9C+0LrRg9C/0LrQuCDQv9C+0LvRjywg0L7RgtC60YDRi9GC0LjRjyDQutC+0YLQvtGA0L7Qs9C+INC90YPQttC90L4g0LTQvtC20LTQsNGC0YzRgdGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZmllbGRCdXlab25lOiBCdXlab25lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1F1ZXVlU3RhcnRlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBpc1dhaXRpbmdGb3JGaWVsZFVubG9jazogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgYnV5ZXJzOiBCdXllckNvbXBvbmVudFtdID0gW107XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVHJ5U3RhcnRRdWV1ZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVHJ5U3RhcnRRdWV1ZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1F1ZXVlU3RhcnRlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQntCx0YvRh9C90YvQuSDQt9Cw0L/Rg9GB0Log0LHQtdC3INC+0LbQuNC00LDQvdC40Y8g0L/QvtC60YPQv9C60Lgg0L/QvtC70Y8uXHJcbiAgICAgICAgaWYgKCF0aGlzLndhaXRGaWVsZFVubG9jaykge1xyXG4gICAgICAgICAgICB0aGlzLkluaXRpYWxpemVRdWV1ZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8ICF0aGlzLmZpZWxkQnV5Wm9uZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tCdXllclF1ZXVlXSBCdXlab25lIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70LUg0YPQttC1INC+0YLQutGA0YvRgtC+LCDQt9Cw0L/Rg9GB0LrQsNC10Lwg0L7Rh9C10YDQtdC00Ywg0YHRgNCw0LfRgy5cclxuICAgICAgICBpZiAodGhpcy5maWVsZEJ1eVpvbmUuSXNQdXJjaGFzZWQpIHtcclxuICAgICAgICAgICAgdGhpcy5Jbml0aWFsaXplUXVldWUoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtC70LUg0LXRidGRINC90LUg0LrRg9C/0LvQtdC90L4g4oCUINC+0LbQuNC00LDQtdC8INGB0L7QsdGL0YLQuNC1LlxyXG4gICAgICAgIGlmICh0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCwgdGhpcy5PbkZpZWxkVW5sb2NrZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tCdXllclF1ZXVlXSBXYWl0aW5nIGZvciBmaWVsZCB1bmxvY2suLi4nKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyDQn9C10YDQstC+0L3QsNGH0LDQu9GM0L3QvtC1INGB0L7Qt9C00LDQvdC40LUg0L/QtdGA0LLQvtCz0L4g0L/QvtC60YPQv9Cw0YLQtdC70Y8uXHJcbiAgICBwdWJsaWMgSW5pdGlhbGl6ZVF1ZXVlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUXVldWVTdGFydGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy52YWxpZGF0ZVJlZmVyZW5jZXMoKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5idXllcnMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzUXVldWVTdGFydGVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5zcGF3bkJ1eWVyQXRRdWV1ZUluZGV4KDApO1xyXG4gICAgfVxyXG5cclxuICAgIC8vINCh0L7Qt9C00LDRkdGCINGB0LvQtdC00YPRjtGJ0LXQs9C+INC/0L7QutGD0L/QsNGC0LXQu9GPLCDQtdGB0LvQuCDQtdGB0YLRjCDRgdCy0L7QsdC+0LTQvdCw0Y8g0YLQvtGH0LrQsC5cclxuICAgIHByaXZhdGUgU3Bhd25OZXh0QnV5ZXIoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgbmV4dEluZGV4ID0gdGhpcy5idXllcnMubGVuZ3RoO1xyXG5cclxuICAgICAgICBpZiAobmV4dEluZGV4ID49IHRoaXMucXVldWVQb2ludHMubGVuZ3RoKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3Bhd25CdXllckF0UXVldWVJbmRleChuZXh0SW5kZXgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vINCh0L7Qt9C00LDQvdC40LUg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0Lgg0L7RgtC/0YDQsNCy0LrQsCDQvdCwINGD0LrQsNC30LDQvdC90YPRjiDRgtC+0YfQutGDLlxyXG4gICAgcHJpdmF0ZSBzcGF3bkJ1eWVyQXRRdWV1ZUluZGV4KGluZGV4OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYnV5ZXJQcmVmYWIgfHwgIXRoaXMuc3Bhd25Qb2ludCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB0YXJnZXRQb2ludCA9IHRoaXMucXVldWVQb2ludHNbaW5kZXhdO1xyXG5cclxuICAgICAgICBpZiAoIXRhcmdldFBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybihgQnV5ZXJRdWV1ZTogUXVldWUgcG9pbnQgJHtpbmRleH0gaXMgbm90IGFzc2lnbmVkLmApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBidXllck5vZGUgPSBpbnN0YW50aWF0ZSh0aGlzLmJ1eWVyUHJlZmFiKTtcclxuXHJcbiAgICAgICAgY29uc3QgcGFyZW50ID0gdGhpcy5ub2RlLnBhcmVudCA/PyB0aGlzLm5vZGUuc2NlbmU7XHJcblxyXG4gICAgICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgICAgICAgIGJ1eWVyTm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGJ1eWVyTm9kZS5zZXRQYXJlbnQocGFyZW50KTtcclxuICAgICAgICBidXllck5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnNwYXduUG9pbnQud29ybGRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIGNvbnN0IGJ1eWVyID0gYnV5ZXJOb2RlLmdldENvbXBvbmVudChCdXllckNvbXBvbmVudCk7XHJcblxyXG4gICAgICAgIGlmICghYnV5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdCdXllclF1ZXVlOiBCdXllciBwcmVmYWIgaGFzIG5vIEJ1eWVyQ29tcG9uZW50LicpO1xyXG4gICAgICAgICAgICBidXllck5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQlNC+0LHQsNCy0LvRj9C10Lwg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0LIg0YHQv9C40YHQvtC6INC00L4g0L3QsNGH0LDQu9CwINC/0LXRgNC10LzQtdGJ0LXQvdC40Y8uXHJcbiAgICAgICAgdGhpcy5idXllcnMucHVzaChidXllcik7XHJcblxyXG4gICAgICAgIC8vINCf0L7QtNC/0LjRgdGL0LLQsNC10LzRgdGPINC90LAg0LfQsNCy0LXRgNGI0LXQvdC40LUg0L/QvtC60YPQv9C60LguXHJcbiAgICAgICAgYnV5ZXIubm9kZS5vbmNlKEJ1eWVyQ29tcG9uZW50LkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCwgKCkgPT5cclxuICAgICAgICAgICAgdGhpcy5vbkJ1eWVyUHVyY2hhc2VDb21wbGV0ZWQoYnV5ZXIpLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMubW92ZUJ1eWVyVG9RdWV1ZVBvaW50KGJ1eWVyLCBpbmRleCk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8g0J7RgtC/0YDQsNCy0LvRj9C10YIg0L/QvtC60YPQv9Cw0YLQtdC70Y8g0L3QsCDRg9C60LDQt9Cw0L3QvdGD0Y4g0YLQvtGH0LrRgyDQvtGH0LXRgNC10LTQuC5cclxuICAgIHByaXZhdGUgbW92ZUJ1eWVyVG9RdWV1ZVBvaW50KGJ1eWVyOiBCdXllckNvbXBvbmVudCwgaW5kZXg6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHRhcmdldFBvaW50ID0gdGhpcy5xdWV1ZVBvaW50c1tpbmRleF07XHJcblxyXG4gICAgICAgIGlmICghdGFyZ2V0UG9pbnQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgdGFyZ2V0UG9zaXRpb24gPSB0aGlzLmdldExvY2FsUG9zaXRpb24oYnV5ZXIsIHRhcmdldFBvaW50KTtcclxuXHJcbiAgICAgICAgYnV5ZXIuTW92ZVRvKHRhcmdldFBvc2l0aW9uLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMub25CdXllclJlYWNoZWRRdWV1ZVBvaW50KGJ1eWVyKTtcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICAvLyDQktGL0LfRi9Cy0LDQtdGC0YHRjywg0LrQvtCz0LTQsCDQv9C+0LrRg9C/0LDRgtC10LvRjCDQtNC+0YjRkdC7INC00L4g0YHQstC+0LXQuSDRgtC+0YfQutC4LlxyXG4gICAgcHJpdmF0ZSBvbkJ1eWVyUmVhY2hlZFF1ZXVlUG9pbnQoYnV5ZXI6IEJ1eWVyQ29tcG9uZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgaW5kZXggPSB0aGlzLmJ1eWVycy5pbmRleE9mKGJ1eWVyKTtcclxuXHJcbiAgICAgICAgLy8g0J/QvtC60YPQv9Cw0YLQtdC70Ywg0YPQttC1INGD0LTQsNC70ZHQvSDQuNC3INC+0YfQtdGA0LXQtNC4LlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gLTEpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtGB0LvQtdC00L3QuNC5INC/0L7QutGD0L/QsNGC0LXQu9GMINC/0YvRgtCw0LXRgtGB0Y8g0LfQsNC/0L7Qu9C90LjRgtGMINGB0LLQvtCx0L7QtNC90YPRjiDRgtC+0YfQutGDLlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gdGhpcy5idXllcnMubGVuZ3RoIC0gMSkge1xyXG4gICAgICAgICAgICB0aGlzLlNwYXduTmV4dEJ1eWVyKCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9C10YDQstGL0Lkg0L/QvtC60YPQv9Cw0YLQtdC70Ywg0L3QsNGH0LjQvdCw0LXRgiDQv9C+0LrRg9C/0LDRgtGMLlxyXG4gICAgICAgIGlmIChpbmRleCA9PT0gMCAmJiB0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICBidXllci5TdGFydEJ1eWluZyh0aGlzLnBsYW50U2hvcCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vINCS0YvQt9GL0LLQsNC10YLRgdGPINC/0L7RgdC70LUg0LfQsNCy0LXRgNGI0LXQvdC40Y8g0L/QvtC60YPQv9C+0LouXHJcbiAgICBwcml2YXRlIG9uQnV5ZXJQdXJjaGFzZUNvbXBsZXRlZChidXllcjogQnV5ZXJDb21wb25lbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBpbmRleCA9IHRoaXMuYnV5ZXJzLmluZGV4T2YoYnV5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoaW5kZXggPT09IC0xKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LTQsNC70Y/QtdC8INC/0L7QutGD0L/QsNGC0LXQu9GPINC40Lcg0YHQv9C40YHQutCwLlxyXG4gICAgICAgIHRoaXMuYnV5ZXJzLnNwbGljZShpbmRleCwgMSk7XHJcblxyXG4gICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INC10LPQviDQuiDRgtC+0YfQutC1INGD0YXQvtC00LAuXHJcbiAgICAgICAgaWYgKHRoaXMuZXhpdFBvaW50KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGV4aXRQb3NpdGlvbiA9IHRoaXMuZ2V0TG9jYWxQb3NpdGlvbihidXllciwgdGhpcy5leGl0UG9pbnQpO1xyXG5cclxuICAgICAgICAgICAgYnV5ZXIuTW92ZVRvKGV4aXRQb3NpdGlvbiwgKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgYnV5ZXIubm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGJ1eWVyLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L7Rh9C10YDQtdC00Ywg0L7Qv9GD0YHRgtC10LvQsCwg0YHQvtC30LTQsNGR0Lwg0L3QvtCy0L7Qs9C+INC/0L7QutGD0L/QsNGC0LXQu9GPLlxyXG4gICAgICAgIGlmICh0aGlzLmJ1eWVycy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgdGhpcy5TcGF3bk5leHRCdXllcigpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQodC00LLQuNCz0LDQtdC8INCy0YHQtdGFINC+0YHRgtCw0LLRiNC40YXRgdGPINC/0L7QutGD0L/QsNGC0LXQu9C10Lkg0L3QsCDQvtC00L3RgyDRgtC+0YfQutGDINCy0L/QtdGA0ZHQtC5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuYnV5ZXJzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIHRoaXMubW92ZUJ1eWVyVG9RdWV1ZVBvaW50KHRoaXMuYnV5ZXJzW2ldLCBpKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8g0J/QtdGA0LXQstC+0LQg0LzQuNGA0L7QstC+0Lkg0L/QvtC30LjRhtC40Lgg0YLQvtGH0LrQuCDQsiDQu9C+0LrQsNC70YzQvdGL0LUg0LrQvtC+0YDQtNC40L3QsNGC0Ysg0L/QvtC60YPQv9Cw0YLQtdC70Y8uXHJcbiAgICBwcml2YXRlIGdldExvY2FsUG9zaXRpb24oYnV5ZXI6IEJ1eWVyQ29tcG9uZW50LCBwb2ludDogTm9kZSk6IFZlYzMge1xyXG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IG5ldyBWZWMzKCk7XHJcbiAgICAgICAgY29uc3QgcGFyZW50ID0gYnV5ZXIubm9kZS5wYXJlbnQ7XHJcblxyXG4gICAgICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwYXJlbnQuaW52ZXJzZVRyYW5zZm9ybVBvaW50KHJlc3VsdCwgcG9pbnQud29ybGRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIHJldHVybiByZXN1bHQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB2YWxpZGF0ZVJlZmVyZW5jZXMoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJ1eWVyUHJlZmFiKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignQnV5ZXJRdWV1ZTogQnV5ZXIgcHJlZmFiIGlzIG5vdCBhc3NpZ25lZC4nKTtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnNwYXduUG9pbnQgfHwgIXRoaXMuZXhpdFBvaW50IHx8ICF0aGlzLnBsYW50U2hvcCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ0J1eWVyUXVldWU6IFNwYXduIHBvaW50LCBleGl0IHBvaW50IG9yIHBsYW50IHNob3AgaXMgbWlzc2luZy4nKTtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVldWVQb2ludHMubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignQnV5ZXJRdWV1ZTogUXVldWUgcG9pbnRzIGFycmF5IGlzIGVtcHR5LicpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucXVldWVQb2ludHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgaWYgKCF0aGlzLnF1ZXVlUG9pbnRzW2ldKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYEJ1eWVyUXVldWU6IFF1ZXVlIHBvaW50ICR7aX0gaXMgbm90IGFzc2lnbmVkLmApO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uRmllbGRVbmxvY2tlZCgpOiB2b2lkIHtcclxuICAgICAgICBjb25zb2xlLmxvZygnW0J1eWVyUXVldWVdIEZpZWxkIHVubG9ja2VkISBTdGFydGluZyBxdWV1ZS4nKTtcclxuXHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21GaWVsZFVubG9jaygpO1xyXG5cclxuICAgICAgICB0aGlzLkluaXRpYWxpemVRdWV1ZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2soKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzV2FpdGluZ0ZvckZpZWxkVW5sb2NrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmZpZWxkQnV5Wm9uZSAmJiB0aGlzLmZpZWxkQnV5Wm9uZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgICAgIHRoaXMuT25GaWVsZFVubG9ja2VkLFxyXG4gICAgICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNXYWl0aW5nRm9yRmllbGRVbmxvY2sgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tRmllbGRVbmxvY2soKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQge1xyXG4gICAgX2RlY29yYXRvcixcclxuICAgIENvbXBvbmVudCxcclxuICAgIElUcmlnZ2VyRXZlbnQsXHJcbiAgICBCb3hDb2xsaWRlcixcclxuICAgIE5vZGUsXHJcbiAgICBFdmVudFRhcmdldCxcclxuICAgIExhYmVsLFxyXG4gICAgRW51bSxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgT2JqZWN0UG9vbCB9IGZyb20gJy4uLy4uL09iamVjdFBvb2wvT2JqZWN0UG9vbCc7XHJcbmltcG9ydCB7IFBvb2xJdGVtVHlwZSB9IGZyb20gJy4uLy4uL09iamVjdFBvb2wvUG9vbEl0ZW1UeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnQnV5Wm9uZScpXHJcbmV4cG9ydCBjbGFzcyBCdXlab25lIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVEID0gJ2ZpZWxkLXB1cmNoYXNlLWNvbXBsZXRlZCc7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX1BVUkNIQVNFX1BST0dSRVNTID0gJ2ZpZWxkLXB1cmNoYXNlLXByb2dyZXNzJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzOiBFdmVudFRhcmdldCA9IG5ldyBFdmVudFRhcmdldCgpO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTGFiZWwsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ce0YLQvtCx0YDQsNC20LXQvdC40LUg0L7RgdGC0LDQstGI0LXQudGB0Y8g0YHRgtC+0LjQvNC+0YHRgtC4INC/0L7QutGD0L/QutC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcHVyY2hhc2VDb3N0TGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCb3hDb2xsaWRlcixcclxuICAgICAgICB0b29sdGlwOiAn0KLRgNC40LPQs9C10YAg0LfQvtC90Ysg0L/QvtC60YPQv9C60LgnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LTQu9GPINC+0L/Qu9Cw0YLRiycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ09iamVjdFR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5Nb25leTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAg0LLRi9C70LXRgtCwINC70LXRgtCw0Y7RidC40YUg0LzQvtC90LXRgicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNvbGxlY3Rpb25Qb2ludDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0YLQvtC40LzQvtGB0YLRjCDQv9C+0LrRg9C/0LrQuCDQv9C+0LvRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHB1cmNoYXNlQ29zdDogbnVtYmVyID0gMTAwO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C40YfQtdGB0YLQstC+INGB0L/QuNGB0LDQvdC40Lkg0LIg0YHQtdC60YPQvdC00YMnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0aW9uUmF0ZTogbnVtYmVyID0gNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQltC10LvQsNC10LzQsNGPINGB0YPQvNC80LAg0L7QtNC90L7Qs9C+INGB0L/QuNGB0LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBhbW91bnRQZXJDb2xsZWN0aW9uOiBudW1iZXIgPSAxO1xyXG5cclxuICAgIHByaXZhdGUgY29sbGVjdGVkQW1vdW50OiBudW1iZXIgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgY3VycmVudFBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1B1cmNoYXNlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBpc1N1YnNjcmliZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgZ2V0IElzUHVyY2hhc2VkKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmlzUHVyY2hhc2VkO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgQ29sbGVjdGVkQW1vdW50KCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuY29sbGVjdGVkQW1vdW50O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgUHVyY2hhc2VDb3N0KCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMucHVyY2hhc2VDb3N0O1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkVuYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlN1YnNjcmliZU9uQ29sbGlzaW9uKCk7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVQdXJjaGFzZUNvc3RMYWJlbCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTtcclxuICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUNvbGxpc2lvbigpO1xyXG4gICAgICAgIHRoaXMuU3RvcENvbGxlY3Rpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN1YnNjcmliZU9uQ29sbGlzaW9uKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzU3Vic2NyaWJlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMudHJpZ2dlckNvbGxpZGVyKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0ZpZWxkQnV5Wm9uZTogVHJpZ2dlciBCb3hDb2xsaWRlciDQvdC1INC90LDQt9C90LDRh9C10L0nKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLk9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMuT25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUHVyY2hhc2VkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UGxheWVyID0gcGxheWVyO1xyXG4gICAgICAgIHRoaXMuU3RhcnRDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFeGl0KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIgIT09IHRoaXMuY3VycmVudFBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdGFydENvbGxlY3Rpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNQdXJjaGFzZWQgfHwgIXRoaXMuY3VycmVudFBsYXllciB8fCAhdGhpcy5jdXJyZW50UGxheWVyLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdGlvblJhdGUgPD0gMCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdGaWVsZEJ1eVpvbmU6IGNvbGxlY3Rpb25SYXRlINC00L7Qu9C20LXQvSDQsdGL0YLRjCDQsdC+0LvRjNGI0LUgMCcpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5Db2xsZWN0TW9uZXkpO1xyXG4gICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5Db2xsZWN0TW9uZXksIDEgLyB0aGlzLmNvbGxlY3Rpb25SYXRlKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN0b3BDb2xsZWN0aW9uKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudW5zY2hlZHVsZSh0aGlzLkNvbGxlY3RNb25leSk7XHJcbiAgICAgICAgdGhpcy5jdXJyZW50UGxheWVyID0gbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIENvbGxlY3RNb25leSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1B1cmNoYXNlZCB8fCAhdGhpcy5jdXJyZW50UGxheWVyIHx8ICF0aGlzLmN1cnJlbnRQbGF5ZXIuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLlN0b3BDb2xsZWN0aW9uKCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGJhY2twYWNrID0gdGhpcy5jdXJyZW50UGxheWVyLmJhY2twYWNrO1xyXG5cclxuICAgICAgICBpZiAoIWJhY2twYWNrKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlbWFpbmluZ0Nvc3QgPSB0aGlzLnB1cmNoYXNlQ29zdCAtIHRoaXMuY29sbGVjdGVkQW1vdW50O1xyXG5cclxuICAgICAgICBpZiAocmVtYWluaW5nQ29zdCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ29tcGxldGVQdXJjaGFzZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQoNCw0YHRgdGH0LjRgtGL0LLQsNC10Lwg0YHRg9C80LzRgyDRgSDRg9GH0ZHRgtC+0Lwg0LLRgdC10YUg0L7Qs9GA0LDQvdC40YfQtdC90LjQuS5cclxuICAgICAgICBjb25zdCBhbW91bnRUb1NwZW5kID0gTWF0aC5taW4odGhpcy5hbW91bnRQZXJDb2xsZWN0aW9uLCByZW1haW5pbmdDb3N0LCBiYWNrcGFjay5tb25leSk7XHJcblxyXG4gICAgICAgIGlmIChhbW91bnRUb1NwZW5kIDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0KHQv9C40YHRi9Cy0LDQtdC8INC00LXQvdGM0LPQuC5cclxuICAgICAgICBjb25zdCBzdWNjZXNzID0gYmFja3BhY2suc3BlbmRNb25leShhbW91bnRUb1NwZW5kKTtcclxuXHJcbiAgICAgICAgaWYgKCFzdWNjZXNzKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCj0LLQtdC70LjRh9C40LLQsNC10Lwg0L/RgNC+0LPRgNC10YHRgSDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAgICB0aGlzLmNvbGxlY3RlZEFtb3VudCArPSBhbW91bnRUb1NwZW5kO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwoKTtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLCB0aGlzLmNvbGxlY3RlZEFtb3VudCwgdGhpcy5wdXJjaGFzZUNvc3QpO1xyXG5cclxuICAgICAgICAvLyDQodC+0LfQtNCw0ZHQvCDQu9C10YLQsNGO0YnRg9GOINC80L7QvdC10YLRgy5cclxuICAgICAgICB0aGlzLkxhdW5jaEZseWluZ01vbmV5KHRoaXMuY3VycmVudFBsYXllcik7XHJcblxyXG4gICAgICAgIC8vINCf0YDQvtCy0LXRgNGP0LXQvCDQt9Cw0LLQtdGA0YjQtdC90LjQtSDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAgICBpZiAodGhpcy5jb2xsZWN0ZWRBbW91bnQgPj0gdGhpcy5wdXJjaGFzZUNvc3QpIHtcclxuICAgICAgICAgICAgdGhpcy5Db21wbGV0ZVB1cmNoYXNlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgTGF1bmNoRmx5aW5nTW9uZXkocGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBiYWNrcGFjayA9IHBsYXllci5iYWNrcGFjaztcclxuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAhYmFja3BhY2sgfHxcclxuICAgICAgICAgICAgIWJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludCB8fFxyXG4gICAgICAgICAgICAhYmFja3BhY2suY29sbGVjdGlvblBvaW50LmlzVmFsaWQgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdGlvblBvaW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rpb25Qb2ludC5pc1ZhbGlkXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHNjZW5lID0gdGhpcy5ub2RlLnNjZW5lO1xyXG5cclxuICAgICAgICBpZiAoIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdPYmplY3RUeXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFmbHlpbmdPYmplY3QpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nTm9kZSA9IGZseWluZ09iamVjdC5ub2RlO1xyXG5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuY29sbGVjdGlvblBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KGJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludCwgdGhpcy5jb2xsZWN0aW9uUG9pbnQpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQ29tcGxldGVQdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc1B1cmNoYXNlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzUHVyY2hhc2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5TdG9wQ29sbGVjdGlvbigpO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VDb3N0TGFiZWwoKTtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVcGRhdGVQdXJjaGFzZUNvc3RMYWJlbCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucHVyY2hhc2VDb3N0TGFiZWwpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcmVtYWluaW5nQ29zdCA9IE1hdGgubWF4KDAsIHRoaXMucHVyY2hhc2VDb3N0IC0gdGhpcy5jb2xsZWN0ZWRBbW91bnQpO1xyXG5cclxuICAgICAgICB0aGlzLnB1cmNoYXNlQ29zdExhYmVsLnN0cmluZyA9IGB4JHtyZW1haW5pbmdDb3N0fWA7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMyLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0NhbWVyYUZvbGxvd2VyJylcclxuZXhwb3J0IGNsYXNzIENhbWVyYUZvbGxvd2VyIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IE5vZGUsIHRvb2x0aXA6ICfQntCx0YrQtdC60YIsINC30LAg0LrQvtGC0L7RgNGL0Lwg0YHQu9C10LTQuNGCINC60LDQvNC10YDQsCcgfSlcclxuICAgIHB1YmxpYyB0YXJnZXQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6XHJcbiAgICAgICAgICAgICfQodC60L7RgNC+0YHRgtGMINGB0LPQu9Cw0LbQuNCy0LDQvdC40Y8g0LrQsNC80LXRgNGLLiDQp9C10Lwg0LLRi9GI0LUg0LfQvdCw0YfQtdC90LjQtSwg0YLQtdC8INCx0YvRgdGC0YDQtdC1INC60LDQvNC10YDQsCDQtNC+0LPQvtC90Y/QtdGCINC40LPRgNC+0LrQsC4nLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc21vb3RoU3BlZWQ6IG51bWJlciA9IDU7XHJcblxyXG4gICAgcHJpdmF0ZSBpbml0aWFsT2Zmc2V0OiBWZWMzID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgZGVzaXJlZFBvc2l0aW9uOiBWZWMzID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgY3VycmVudFBvc2l0aW9uOiBWZWMzID0gbmV3IFZlYzMoKTtcclxuXHJcbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JfQsNC/0L7QvNC40L3QsNC10Lwg0YHQvNC10YnQtdC90LjQtSDQutCw0LzQtdGA0Ysg0L7RgtC90L7RgdC40YLQtdC70YzQvdC+INC40LPRgNC+0LrQsC5cclxuICAgICAgICBWZWMzLnN1YnRyYWN0KHRoaXMuaW5pdGlhbE9mZnNldCwgdGhpcy5ub2RlLndvcmxkUG9zaXRpb24sIHRoaXMudGFyZ2V0LndvcmxkUG9zaXRpb24pO1xyXG4gICAgfVxyXG5cclxuICAgIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgdGFyZ2V0UG9zaXRpb24gPSB0aGlzLnRhcmdldC53b3JsZFBvc2l0aW9uO1xyXG5cclxuICAgICAgICAvLyDQodC70LXQtNGD0LXQvCDQt9CwINC40LPRgNC+0LrQvtC8INC/0L4gWCDQuCBaLCDRgdC+0YXRgNCw0L3Rj9GPINCy0YvRgdC+0YLRgyDQutCw0LzQtdGA0YsuXHJcbiAgICAgICAgdGhpcy5kZXNpcmVkUG9zaXRpb24uc2V0KFxyXG4gICAgICAgICAgICB0YXJnZXRQb3NpdGlvbi54ICsgdGhpcy5pbml0aWFsT2Zmc2V0LngsXHJcbiAgICAgICAgICAgIHRoaXMuaW5pdGlhbE9mZnNldC55LFxyXG4gICAgICAgICAgICB0YXJnZXRQb3NpdGlvbi56ICsgdGhpcy5pbml0aWFsT2Zmc2V0LnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgLy8g0K3QutGB0L/QvtC90LXQvdGG0LjQsNC70YzQvdC+0LUg0YHQs9C70LDQttC40LLQsNC90LjQtSwg0L3QtdC30LDQstC40YHQuNC80L7QtSDQvtGCIEZQUy5cclxuICAgICAgICBjb25zdCB0ID0gMSAtIE1hdGguZXhwKC10aGlzLnNtb290aFNwZWVkICogZGVsdGFUaW1lKTtcclxuXHJcbiAgICAgICAgVmVjMy5sZXJwKHRoaXMuY3VycmVudFBvc2l0aW9uLCB0aGlzLm5vZGUud29ybGRQb3NpdGlvbiwgdGhpcy5kZXNpcmVkUG9zaXRpb24sIHQpO1xyXG5cclxuICAgICAgICB0aGlzLm5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLmN1cnJlbnRQb3NpdGlvbik7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBCb3hDb2xsaWRlciwgSVRyaWdnZXJFdmVudCwgRW51bSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBCYWNrcGFja0NvbXBvbmVudCB9IGZyb20gJy4uL1BsYXllci9CYWNrcGFja0NvbXBvbmVudCc7XHJcbmltcG9ydCB7IFdvcmxkU3RvcmFnZVZpZXcgfSBmcm9tICcuL1dvcmxkU3RvcmFnZVZpZXcnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdDYXNoUmVnaXN0ZXJDb21wb25lbnQnKVxyXG5leHBvcnQgY2xhc3MgQ2FzaFJlZ2lzdGVyQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eVxyXG4gICAgcHVibGljIGluaXRpYWxNb25leTogbnVtYmVyID0gMTA7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogQm94Q29sbGlkZXIgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogV29ybGRTdG9yYWdlVmlldyB9KVxyXG4gICAgcHVibGljIHN0b3JhZ2VWaWV3OiBXb3JsZFN0b3JhZ2VWaWV3IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTm9kZSB9KVxyXG4gICAgcHVibGljIGZsaWdodFN0YXJ0UG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUG9vbEl0ZW1UeXBlKSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQuNC/INC70LXRgtCw0Y7RidC10LPQviDQvtCx0YrQtdC60YLQsCDQtNC70Y8g0L/QtdGA0LXQtNCw0YfQuCDQtNC10L3QtdCzJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZmx5aW5nTW9uZXlUeXBlOiBQb29sSXRlbVR5cGUgPSBQb29sSXRlbVR5cGUuTW9uZXk7XHJcblxyXG4gICAgQHByb3BlcnR5XHJcbiAgICBwdWJsaWMgdHJhbnNmZXJzUGVyU2Vjb25kOiBudW1iZXIgPSAyO1xyXG5cclxuICAgIEBwcm9wZXJ0eVxyXG4gICAgcHVibGljIG1vbmV5UGVyVHJhbnNmZXI6IG51bWJlciA9IDE7XHJcblxyXG4gICAgcHJpdmF0ZSBzdG9yZWRNb25leTogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRQbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgdHJhbnNmZXJBY2N1bXVsYXRvcjogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5zdG9yZWRNb25leSA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IodGhpcy5pbml0aWFsTW9uZXkpKTtcclxuICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vbignb25UcmlnZ2VyRW50ZXInLCB0aGlzLm9uVHJpZ2dlckVudGVyLCB0aGlzKTtcclxuICAgICAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLm9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vZmYoJ29uVHJpZ2dlckVudGVyJywgdGhpcy5vblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMub25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoZGVsdGFUaW1lOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudFBsYXllciB8fCB0aGlzLnN0b3JlZE1vbmV5IDw9IDApIHtcclxuICAgICAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMudHJhbnNmZXJzUGVyU2Vjb25kIDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yICs9IGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3QgdHJhbnNmZXJJbnRlcnZhbCA9IDEgLyB0aGlzLnRyYW5zZmVyc1BlclNlY29uZDtcclxuXHJcbiAgICAgICAgd2hpbGUgKHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA+PSB0cmFuc2ZlckludGVydmFsKSB7XHJcbiAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciAtPSB0cmFuc2ZlckludGVydmFsO1xyXG5cclxuICAgICAgICAgICAgaWYgKCF0aGlzLnRyYW5zZmVyTW9uZXlUb1BsYXllcigpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLnN0b3JlZE1vbmV5IDw9IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCd0LDRh9C40YHQu9GP0LXRgiDQtNC10L3RjNCz0Lgg0LIg0LrQsNGB0YHRgy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIGFkZE1vbmV5KGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoYW1vdW50KSB8fCBhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnN0b3JlZE1vbmV5ICs9IE1hdGguZmxvb3IoYW1vdW50KTtcclxuXHJcbiAgICAgICAgdGhpcy51cGRhdGVTdG9yYWdlVmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YLQtdC60YPRidC10LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0LTQtdC90LXQsyDQsiDQutCw0YHRgdC1LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgZ2V0TW9uZXkoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5zdG9yZWRNb25leTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uVHJpZ2dlckVudGVyKGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRQbGF5ZXIgPSBwbGF5ZXI7XHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uVHJpZ2dlckV4aXQoZXZlbnQ6IElUcmlnZ2VyRXZlbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUuZ2V0Q29tcG9uZW50KFBsYXllcik7XHJcblxyXG4gICAgICAgIGlmICghcGxheWVyIHx8IHRoaXMuY3VycmVudFBsYXllciAhPT0gcGxheWVyKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudFBsYXllciA9IG51bGw7XHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0LXRgNC10LTQsNGR0YIg0L7QtNC90YMg0L/QvtGA0YbQuNGOINC00LXQvdC10LMg0LjQs9GA0L7QutGDLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIHRyYW5zZmVyTW9uZXlUb1BsYXllcigpOiBib29sZWFuIHtcclxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudFBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmxpZ2h0U3RhcnRQb2ludCB8fCAhdGhpcy5mbGlnaHRTdGFydFBvaW50LmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgYmFja3BhY2s6IEJhY2twYWNrQ29tcG9uZW50IHwgbnVsbCA9IHRoaXMuY3VycmVudFBsYXllci5iYWNrcGFjaztcclxuXHJcbiAgICAgICAgaWYgKCFiYWNrcGFjayB8fCAhYmFja3BhY2suY29sbGVjdGlvblBvaW50IHx8ICFiYWNrcGFjay5jb2xsZWN0aW9uUG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yZWRNb25leSA8IDEpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtC70YPRh9Cw0LXQvCDQu9C10YLQsNGO0YnQuNC5INC+0LHRitC10LrRgiDQuNC3INC/0YPQu9CwLlxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdNb25leVR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQodGC0L7QuNC80L7RgdGC0Ywg0L7QtNC90L7QuSDQtdC00LjQvdC40YbRiyDQutCw0YHRgdGLINCyINC80L7QvdC10YLQsNGFINC40LPRgNC+0LrQsC5cclxuICAgICAgICBjb25zdCByZXdhcmQgPSBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHRoaXMubW9uZXlQZXJUcmFuc2ZlcikpO1xyXG5cclxuICAgICAgICAvLyDQodC/0LjRgdGL0LLQsNC10Lwg0YDQvtCy0L3QviDQvtC00L3RgyDQtdC00LjQvdC40YbRgyDQuNC3INC60LDRgdGB0YsuXHJcbiAgICAgICAgdGhpcy5zdG9yZWRNb25leSAtPSAxO1xyXG5cclxuICAgICAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0LLQuNC30YPQsNC7INC60LDRgdGB0YsuXHJcbiAgICAgICAgdGhpcy51cGRhdGVTdG9yYWdlVmlldygpO1xyXG5cclxuICAgICAgICAvLyDQn9C10YDQtdC80LXRidCw0LXQvCDQvtCx0YrQtdC60YIg0LjQtyDQv9GD0LvQsCDQsiDRgdGG0LXQvdGDLlxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZE1vbmV5ICs9IDE7XHJcbiAgICAgICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuXHJcbiAgICAgICAgICAgIE9iamVjdFBvb2wuSW5zdGFuY2U/LkVucXVldWUodGhpcy5mbHlpbmdNb25leVR5cGUsIGZseWluZ09iamVjdCk7XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuZmxpZ2h0U3RhcnRQb2ludC53b3JsZFBvc2l0aW9uKTtcclxuICAgICAgICBmbHlpbmdOb2RlLmFjdGl2ZSA9IHRydWU7XHJcblxyXG4gICAgICAgIC8vINCX0LDQv9GD0YHQutCw0LXQvCDQv9C+0LvRkdGCLlxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodCh0aGlzLmZsaWdodFN0YXJ0UG9pbnQsIGJhY2twYWNrLmNvbGxlY3Rpb25Qb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICAvLyDQndCw0YfQuNGB0LvRj9C10Lwg0LjQs9GA0L7QutGDINGB0YLQvtC40LzQvtGB0YLRjCDQvtC00L3QvtC5INC10LTQuNC90LjRhtGLINC60LDRgdGB0YsuXHJcbiAgICAgICAgICAgIGlmIChiYWNrcGFjay5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICBiYWNrcGFjay5hZGRNb25leShyZXdhcmQpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlU3RvcmFnZVZpZXcoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnN0b3JhZ2VWaWV3KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmFnZVZpZXcuU2V0VmFsdWUodGhpcy5zdG9yZWRNb25leSk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBCdXR0b24gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgUGxheWFibGVBbmFseXRpY3MgfSBmcm9tICcuLi8uLi9BbmFseXRpY3MvUGxheWFibGVBbmFseXRpY3MnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdDaGFyYWN0ZXJTd2FwQnV0dG9uJylcclxuZXhwb3J0IGNsYXNzIENoYXJhY3RlclN3YXBCdXR0b24gZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQbGF5ZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LPRgNC+0LosINC60L7RgtC+0YDQvtC80YMg0L3QtdC+0LHRhdC+0LTQuNC80L4g0L/QtdGA0LXQutC70Y7Rh9C40YLRjCDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgYnV0dG9uOiBCdXR0b24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYnV0dG9uID0gdGhpcy5nZXRDb21wb25lbnQoQnV0dG9uKTtcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLmJ1dHRvbikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbQ2hhcmFjdGVyU3dhcEJ1dHRvbl0gQnV0dG9uIGNvbXBvbmVudCBub3QgZm91bmQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0NoYXJhY3RlclN3YXBCdXR0b25dIFBsYXllciBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuYnV0dG9uLm5vZGUub24oQnV0dG9uLkV2ZW50VHlwZS5DTElDSywgdGhpcy5PbkJ1dHRvbkNsaWNrZWQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5idXR0b24/Lm5vZGU/Lm9mZihCdXR0b24uRXZlbnRUeXBlLkNMSUNLLCB0aGlzLk9uQnV0dG9uQ2xpY2tlZCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkJ1dHRvbkNsaWNrZWQoKTogdm9pZCB7XHJcbiAgICAgICAgUGxheWFibGVBbmFseXRpY3MuVHJhY2tFdmVudCgnY2hhcmFjdGVyIHN3YXAgYnV0dG9uIGNsaWNrZWQnKTtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxheWVyLlN3YXBDaGFyYWN0ZXIoKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi8uLi9QbGF5ZXIvUGxheWVyJztcclxuaW1wb3J0IHsgUGxheWVyQ2hhcmFjdGVyU3RhdGUgfSBmcm9tICcuLi8uLi9QbGF5ZXIvUGxheWVyQ2hhcmFjdGVyU3RhdGUnO1xyXG5pbXBvcnQgeyBJQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uIH0gZnJvbSAnLi9JQWRkaXRpb25hbFF1ZXN0Q29uZGl0aW9uJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnQ2hhcmFjdGVyVHlwZUNvbmRpdGlvbicpXHJcbmV4cG9ydCBjbGFzcyBDaGFyYWN0ZXJUeXBlQ29uZGl0aW9uIGV4dGVuZHMgQ29tcG9uZW50IGltcGxlbWVudHMgSUFkZGl0aW9uYWxRdWVzdENvbmRpdGlvbiB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUGxheWVyQ2hhcmFjdGVyU3RhdGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQndC10L7QsdGF0L7QtNC40LzRi9C5INGC0LjQvyDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyByZXF1aXJlZENoYXJhY3RlclN0YXRlID0gUGxheWVyQ2hhcmFjdGVyU3RhdGUuQ2hhcmFjdGVyMTtcclxuXHJcbiAgICBwcml2YXRlIHBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHVibGljIEluaXQocGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnBsYXllciA9IHBsYXllcjtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgQ2hlY2tDb25kaXRpb24oKTogYm9vbGVhbiB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMucGxheWVyPy5DaGFyYWN0ZXJTdGF0ZSA9PT0gdGhpcy5yZXF1aXJlZENoYXJhY3RlclN0YXRlO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgTm9kZSwgRXZlbnRUYXJnZXQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdDb2xsZWN0b3InKVxyXG5leHBvcnQgY2xhc3MgQ29sbGVjdG9yIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTm9kZSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQvtGH0LrQsCDRgdCx0L7RgNCwINGA0LXRgdGD0YDRgdC+0LInLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0aW9uUG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0NPTExFQ1RFRCA9ICdjb2xsZWN0ZWQnO1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9HRVRfUkVRVUVTVCA9ICdnZXQtcmVxdWVzdCc7XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9DQVBBQ0lUWV9SRVFVRVNUID0gJ2NhcGFjaXR5LXJlcXVlc3QnO1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9DT0xMRUNURURfUkVTRVJWRUQgPSAnY29sbGVjdGVkLXJlc2VydmVkJztcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUkVMRUFTRV9SRVNFUlZFRCA9ICdyZWxlYXNlLXJlc2VydmVkJztcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0hBUlZFU1RfU1RBUlRFRCA9ICdoYXJ2ZXN0LXN0YXJ0ZWQnO1xyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9IQVJWRVNUX0ZJTklTSEVEID0gJ2hhcnZlc3QtZmluaXNoZWQnO1xyXG5cclxuICAgIHB1YmxpYyByZWFkb25seSBldmVudHM6IEV2ZW50VGFyZ2V0ID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgcHVibGljIGFjY2VwdGVkUGxhbnRUeXBlOiBQbGFudFR5cGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGlzUHJvY2Vzc2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBwcm9jZXNzaW5nQ291bnQgPSAwO1xyXG5cclxuICAgIHB1YmxpYyBnZXQgSXNQcm9jZXNzaW5nKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmlzUHJvY2Vzc2luZztcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgU3RhcnRQcm9jZXNzaW5nKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJvY2Vzc2luZ0NvdW50Kys7XHJcbiAgICAgICAgdGhpcy5pc1Byb2Nlc3NpbmcgPSB0aGlzLnByb2Nlc3NpbmdDb3VudCA+IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEVuZFByb2Nlc3NpbmcoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5wcm9jZXNzaW5nQ291bnQgPSBNYXRoLm1heCgwLCB0aGlzLnByb2Nlc3NpbmdDb3VudCAtIDEpO1xyXG4gICAgICAgIHRoaXMuaXNQcm9jZXNzaW5nID0gdGhpcy5wcm9jZXNzaW5nQ291bnQgPiAwO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBTdGFydEhhcnZlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChDb2xsZWN0b3IuRVZFTlRfSEFSVkVTVF9TVEFSVEVEKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgRW5kSGFydmVzdCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9IQVJWRVNUX0ZJTklTSEVEKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgQ29sbGVjdChwbGFudFR5cGU6IFBsYW50VHlwZSwgYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVELCBwbGFudFR5cGUsIGFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0L/RgNCw0YjQuNCy0LDQtdGCINGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC40LUg0LzQtdGB0YIg0LTQu9GPINC/0LXRgNC10LTQsNGH0Lgg0YDQsNGB0YLQtdC90LjQuS5cclxuICAgICAqINCS0L7Qt9Cy0YDQsNGJ0LDQtdGCINC60L7Qu9C40YfQtdGB0YLQstC+INGD0YHQv9C10YjQvdC+INC30LDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QvdGL0YUg0LzQtdGB0YIuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBUcnlSZXNlcnZlQ2FwYWNpdHkocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAoIXRoaXMuZW5hYmxlZCB8fCAhdGhpcy5ub2RlLmFjdGl2ZUluSGllcmFyY2h5IHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuYWNjZXB0ZWRQbGFudFR5cGUgIT09IG51bGwgJiYgdGhpcy5hY2NlcHRlZFBsYW50VHlwZSAhPT0gcGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIHJldHVybiAwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHJlc2VydmVkQW1vdW50ID0gMDtcclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChDb2xsZWN0b3IuRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCwgcGxhbnRUeXBlLCBhbW91bnQsIChyZXN1bHQ6IG51bWJlcikgPT4ge1xyXG4gICAgICAgICAgICByZXNlcnZlZEFtb3VudCA9IHJlc3VsdDtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHJlc2VydmVkQW1vdW50O1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQtNCw0ZHRgiDRgNCw0YHRgtC10L3QuNGPLCDQtNC70Y8g0LrQvtGC0L7RgNGL0YUg0YDQsNC90LXQtSDQsdGL0Lsg0LfQsNGA0LXQt9C10YDQstC40YDQvtCy0LDQvSDQvtCx0YrRkdC8LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgQ29sbGVjdFJlc2VydmVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9DT0xMRUNURURfUkVTRVJWRUQsIHBsYW50VHlwZSwgYW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YHQstC+0LHQvtC20LTQsNC10YIg0YDQsNC90LXQtSDQt9Cw0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90L3Ri9C1INC80LXRgdGC0LAuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBSZWxlYXNlUmVzZXJ2ZWRDYXBhY2l0eShhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KENvbGxlY3Rvci5FVkVOVF9SRUxFQVNFX1JFU0VSVkVELCBhbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBUcnlHZXRGcm9tQ29sbGVjdG9yKFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRUeXBlLFxyXG4gICAgICAgIGFtb3VudDogbnVtYmVyLFxyXG4gICAgICAgIG9uQ29tcGxldGU6IChzdWNjZXNzOiBib29sZWFuKSA9PiB2b2lkLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmVuYWJsZWQgfHwgIXRoaXMubm9kZS5hY3RpdmVJbkhpZXJhcmNoeSB8fCBhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5hY2NlcHRlZFBsYW50VHlwZSAhPT0gbnVsbCAmJiB0aGlzLmFjY2VwdGVkUGxhbnRUeXBlICE9PSBwbGFudFR5cGUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChDb2xsZWN0b3IuRVZFTlRfR0VUX1JFUVVFU1QsIHBsYW50VHlwZSwgYW1vdW50LCBvbkNvbXBsZXRlKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgQ2hhbmdlQ29sbGVjdFBvaW50KHBvaW50OiBOb2RlIHwgbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdGlvblBvaW50ID0gcG9pbnQ7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgSVBsYXlhYmxlQW5hbHl0aWNzIH0gZnJvbSAnLi9JUGxheWFibGVBbmFseXRpY3MnO1xyXG5cclxuZXhwb3J0IGNsYXNzIERlYnVnQW5hbHl0aWNzIGltcGxlbWVudHMgSVBsYXlhYmxlQW5hbHl0aWNzIHtcclxuICAgIHB1YmxpYyBUcmFja0V2ZW50KFxyXG4gICAgICAgIGV2ZW50TmFtZTogc3RyaW5nLFxyXG4gICAgICAgIHBhcmFtZXRlcnM/OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBudW1iZXIgfCBib29sZWFuPixcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKGBbUGxheWFibGVBbmFseXRpY3NdIEV2ZW50OiAke2V2ZW50TmFtZX1gLCBwYXJhbWV0ZXJzID8/IHt9KTtcclxuICAgIH1cclxufVxyXG4iLCIvLyBBVVRPLUdFTkVSQVRFRCBmcm9tIHBhY2thZ2VzL3Nkay9zcmMvIOKAlCBkbyBub3QgZWRpdCBoZXJlLlxuLy8gU291cmNlIGFuZCByYXRpb25hbGU6IHBhY2thZ2VzL3Nkay9zY3JpcHRzL2J1aWxkLWNvY29zLm1qc1xuaW1wb3J0IHR5cGUgeyBGaWVsZFR5cGUgfSBmcm9tICcuL3NjaGVtYSdcblxuLyoqXG4gKiBgQHBhRmllbGRgIOKAlCBtYXJrIGEgcHJvcGVydHkgdG8gYmUgZXhwb3NlZCBvbiB0aGUgd2ViIGZvciB0dW5pbmcuXG4gKlxuICogVGhlIGRlY29yYXRvciAqKm9ubHkgcmVjb3JkcyBtZXRhZGF0YSoqIGluIGEgbW9kdWxlLWxldmVsIHJlZ2lzdHJ5LiBJdCBkb2VzIG5vdFxuICogY2hhbmdlIHZhbHVlcywgd3JhcCBnZXR0ZXJzLCBvciBhZmZlY3QgYW55dGhpbmcgYXQgcnVudGltZS4gUmVtb3ZlIHRoZSBwbGF0Zm9ybVxuICogYW5kIHRoZSBnYW1lIHJ1bnMgZXhhY3RseSB0aGUgc2FtZSDigJQgdGhhdCBpcyBhIGRlc2lnbiBjb25zdHJhaW50LCBub3QgbHVjay5cbiAqL1xuXG5leHBvcnQgaW50ZXJmYWNlIFBhRmllbGRPcHRpb25zIHtcbiAgLyoqIEZpZWxkIGdyb3VwIG9uIHRoZSBmb3JtLiBEZWZhdWx0cyB0byBgJ0RlZmF1bHQnYC4gKi9cbiAgc2VjdGlvbj86IHN0cmluZ1xuICAvKiogTGFiZWwgc2hvd24gb24gdGhlIGZvcm0uIERlZmF1bHRzIHRvIHRoZSBwcm9wZXJ0eSBuYW1lLiAqL1xuICBsYWJlbD86IHN0cmluZ1xuICBvcmRlcj86IG51bWJlclxuICBtaW4/OiBudW1iZXJcbiAgbWF4PzogbnVtYmVyXG4gIHN0ZXA/OiBudW1iZXJcbiAgLyoqIFByb3ZpZGluZyBgb3B0aW9uc2AgdHVybnMgdGhlIGZpZWxkIGludG8gYSBzZWxlY3QuICovXG4gIG9wdGlvbnM/OiBzdHJpbmdbXVxuICAvKipcbiAgICogTmFtZSBvZiB0aGUgQ29jb3MgZW51bSB0eXBlIGZvciB0aGlzIHByb3BlcnR5IChlLmcuIGAnR2FtZVN0YXRlJ2ApLiBPcHRpb25hbDogdGhlXG4gICAqIGV4dHJhY3RvciBhbHNvIGF1dG8tZGV0ZWN0cyBpdCBmcm9tIGBAcHJvcGVydHkoeyB0eXBlOiBFbnVtKEdhbWVTdGF0ZSkgfSlgLCBzbyBzZXRcbiAgICogdGhpcyBvbmx5IHdoZW4gdGhlIHByb3BlcnR5IGhhcyBubyBgQHByb3BlcnR5YCBlbnVtIGRlY2xhcmF0aW9uIHRvIHJlYWQuIE9ubHlcbiAgICogbnVtZXJpYyBlbnVtcyBhcmUgc3VwcG9ydGVkLlxuICAgKi9cbiAgZW51bT86IHN0cmluZ1xuICAvKiogU2l6ZSBjYXAgZm9yIGltYWdlL2F1ZGlvIGZpZWxkcy4gKi9cbiAgbWF4Qnl0ZXM/OiBudW1iZXJcbiAgaGVscD86IHN0cmluZ1xuICAvKiogRm9yY2UgdGhlIHR5cGUgd2hlbiBpbmZlcmVuY2UgZ2V0cyBpdCB3cm9uZyDigJQgcmFyZWx5IG5lZWRlZC4gKi9cbiAgdHlwZT86IEZpZWxkVHlwZVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlZ2lzdGVyZWRGaWVsZCBleHRlbmRzIFBhRmllbGRPcHRpb25zIHtcbiAgLyoqXG4gICAqICoqVHlwZVNjcmlwdCBjbGFzcyBuYW1lKiogKGBjdG9yLm5hbWVgKSwgbm90IHRoZSBuYW1lIGluIGBAY2NjbGFzcygn4oCmJylgLlxuICAgKlxuICAgKiBgQHBhRmllbGRgIGlzIGEgcHJvcGVydHkgZGVjb3JhdG9yIGFuZCBydW5zICoqYmVmb3JlKiogdGhlIGBAY2NjbGFzc2AgY2xhc3NcbiAgICogZGVjb3JhdG9yLCBzbyB0aGUgY2NjbGFzcyBuYW1lIGlzIG5vdCBrbm93biB5ZXQuIFRoaXMgcmVnaXN0cnkgdGhlcmVmb3JlIG9ubHlcbiAgICogZXhpc3RzIGZvciBkZWNvcmF0b3IgdGVzdHM7IHJlYWwgc2NoZW1hIGV4dHJhY3Rpb24gKGBleHRyYWN0U2NoZW1hYCkgcmVhZHMgdGhlXG4gICAqIGNjY2xhc3MgbmFtZSBmcm9tIHRoZSBzY2VuZSBmaWxlIHZpYSBgc2Nhbi1zY3JpcHRzLnRzYCDigJQgdGhhdCBpcyB0aGUgc291cmNlIHRoZVxuICAgKiBleHRlbnNpb24vQ0xJIHVzZXMuXG4gICAqL1xuICBjbGFzc05hbWU6IHN0cmluZ1xuICBwcm9wZXJ0eTogc3RyaW5nXG59XG5cbi8qKlxuICogTW9kdWxlLWxldmVsIHJlZ2lzdHJ5LCB1c2VkIGJ5IGRlY29yYXRvciB0ZXN0cy4gSXQgaXMgKipub3QqKiB0aGUgc2NoZW1hXG4gKiBleHRyYWN0aW9uIHBhdGggdXNlZCBieSB0aGUgZXh0ZW5zaW9uL0NMSSDigJQgc2VlIGBjbGFzc05hbWVgIGFib3ZlLlxuICovXG5jb25zdCByZWdpc3RyeSA9IG5ldyBNYXA8c3RyaW5nLCBSZWdpc3RlcmVkRmllbGRbXT4oKVxuXG4vKiogVHlwZVNjcmlwdCBjbGFzcyBuYW1lLiBOb3QgdGhlIGBAY2NjbGFzc2AgbmFtZSAodGhhdCBkZWNvcmF0b3IgcnVucyBsYXRlcikuICovXG5jb25zdCByZXNvbHZlQ2xhc3NOYW1lID0gKHRhcmdldDogb2JqZWN0KTogc3RyaW5nID0+IHtcbiAgY29uc3QgY3RvciA9ICh0YXJnZXQgYXMgeyBjb25zdHJ1Y3Rvcj86IHsgbmFtZT86IHN0cmluZyB9IH0pLmNvbnN0cnVjdG9yXG4gIHJldHVybiBjdG9yPy5uYW1lID8/ICdVbmtub3duJ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFGaWVsZChvcHRpb25zOiBQYUZpZWxkT3B0aW9ucyA9IHt9KSB7XG4gIHJldHVybiBmdW5jdGlvbiAodGFyZ2V0OiBvYmplY3QsIHByb3BlcnR5S2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjbGFzc05hbWUgPSByZXNvbHZlQ2xhc3NOYW1lKHRhcmdldClcbiAgICBjb25zdCBsaXN0ID0gcmVnaXN0cnkuZ2V0KGNsYXNzTmFtZSkgPz8gW11cbiAgICBsaXN0LnB1c2goeyAuLi5vcHRpb25zLCBjbGFzc05hbWUsIHByb3BlcnR5OiBwcm9wZXJ0eUtleSB9KVxuICAgIHJlZ2lzdHJ5LnNldChjbGFzc05hbWUsIGxpc3QpXG4gIH1cbn1cblxuLyoqIEV2ZXJ5IG1hcmtlZCBmaWVsZCwgZmxhdHRlbmVkIGFjcm9zcyBhbGwgY2xhc3Nlcy4gVXNlZCBieSB0aGUgZXh0ZW5zaW9uIGFuZCBDTEkuICovXG5leHBvcnQgY29uc3QgZ2V0UmVnaXN0ZXJlZEZpZWxkcyA9ICgpOiBSZWdpc3RlcmVkRmllbGRbXSA9PlxuICBBcnJheS5mcm9tKHJlZ2lzdHJ5LnZhbHVlcygpKS5mbGF0KClcblxuZXhwb3J0IGNvbnN0IGdldEZpZWxkc09mQ2xhc3MgPSAoY2xhc3NOYW1lOiBzdHJpbmcpOiBSZWdpc3RlcmVkRmllbGRbXSA9PlxuICByZWdpc3RyeS5nZXQoY2xhc3NOYW1lKSA/PyBbXVxuXG4vKiogVGVzdC1vbmx5LiBUaGUgcmVnaXN0cnkgaXMgbW9kdWxlLWxldmVsLCBzbyBpdCBkb2VzIG5vdCByZXNldCBiZXR3ZWVuIHRlc3RzIGJ5IGl0c2VsZi4gKi9cbmV4cG9ydCBjb25zdCBfX3Jlc2V0UmVnaXN0cnkgPSAoKTogdm9pZCA9PiByZWdpc3RyeS5jbGVhcigpXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUXVlc3QgfSBmcm9tICcuL1F1ZXN0JztcclxuaW1wb3J0IHsgUXVlc3RWaWV3IH0gZnJvbSAnLi9RdWVzdFZpZXcnO1xyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnRGVzdGluYXRpb25RdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBEZXN0aW5hdGlvblF1ZXN0IGV4dGVuZHMgUXVlc3Qge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQvtC/0YPRgdGC0LjQvNCw0Y8g0LTQuNGB0YLQsNC90YbQuNGPINC00L4g0YbQtdC70Lgg0LTQu9GPINC30LDQstC10YDRiNC10L3QuNGPINC60LLQtdGB0YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHRocmVzaG9sZDogbnVtYmVyID0gMjtcclxuXHJcbiAgICBwcml2YXRlIGlzQ2hlY2tpbmdEaXN0YW5jZTogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHB1YmxpYyBJbml0KHF1ZXN0VmlldzogUXVlc3RWaWV3LCBwbGF5ZXI6IFBsYXllcik6IHZvaWQge1xyXG4gICAgICAgIHN1cGVyLkluaXQocXVlc3RWaWV3LCBwbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0Tm9kZSB8fCAhdGhpcy50YXJnZXROb2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0Rlc3RpbmF0aW9uUXVlc3RdIFRhcmdldCBub2RlIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc0NoZWNraW5nRGlzdGFuY2UgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyDQodGA0LDQt9GDINC/0YDQvtCy0LXRgNGP0LXQvCDQtNC40YHRgtCw0L3RhtC40Y4sINC90LUg0L7QttC40LTQsNGPINGB0LvQtdC00YPRjtGJ0LXQs9C+INC60LDQtNGA0LAuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuQ2hlY2tEaXN0YW5jZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzQ2hlY2tpbmdEaXN0YW5jZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLkNoZWNrRGlzdGFuY2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIENoZWNrRGlzdGFuY2UoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYXllciB8fCAhdGhpcy5wbGF5ZXIuaXNWYWxpZCB8fCAhdGhpcy50YXJnZXROb2RlIHx8ICF0aGlzLnRhcmdldE5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBwbGF5ZXJQb3NpdGlvbiA9IHRoaXMucGxheWVyLm5vZGUud29ybGRQb3NpdGlvbjtcclxuICAgICAgICBjb25zdCB0YXJnZXRQb3NpdGlvbiA9IHRoaXMudGFyZ2V0Tm9kZS53b3JsZFBvc2l0aW9uO1xyXG5cclxuICAgICAgICBjb25zdCBkaXN0YW5jZSA9IFZlYzMuZGlzdGFuY2UocGxheWVyUG9zaXRpb24sIHRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgaWYgKGRpc3RhbmNlIDw9IHRoaXMudGhyZXNob2xkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ29tcGxldGVRdWVzdCgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIENvbXBsZXRlUXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgLy8g0J7RgdGC0LDQvdCw0LLQu9C40LLQsNC10Lwg0L/RgNC+0LLQtdGA0LrRgyDQtNC+INC30LDQstC10YDRiNC10L3QuNGPINC60LLQtdGB0YLQsC5cclxuICAgICAgICB0aGlzLmlzQ2hlY2tpbmdEaXN0YW5jZSA9IGZhbHNlO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbRGVzdGluYXRpb25RdWVzdF0gUXVlc3QgY29tcGxldGVkIScpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgUHJlZmFiLCBFdmVudFRhcmdldCwgRW51bSB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IEdhcmRlbkJlZCB9IGZyb20gJy4vR2FyZGVuQmVkJztcclxuaW1wb3J0IHsgQnV5Wm9uZSB9IGZyb20gJy4uL0J1eVpvbmUnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuLi8uLi8uLi9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0ZpZWxkJylcclxuZXhwb3J0IGNsYXNzIEZpZWxkIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfUFJPR1JFU1NfQ0hBTkdFRCA9ICdwcm9ncmVzcy1jaGFuZ2VkJztcclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfRklFTERfUFJPQ0VTU0VEID0gJ2ZpZWxkLXByb2Nlc3NlZCc7XHJcblxyXG4gICAgcHVibGljIHJlYWRvbmx5IGV2ZW50czogRXZlbnRUYXJnZXQgPSBuZXcgRXZlbnRUYXJnZXQoKTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtHYXJkZW5CZWRdLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQktGB0LUg0LPRgNGP0LTQutC4INC40LPRgNC+0LLQvtCz0L4g0L/QvtC70Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBnYXJkZW5CZWRzOiBHYXJkZW5CZWRbXSA9IFtdO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUHJlZmFiLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQn9GA0LXRhNCw0LEg0YDQsNGB0YLQtdC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHBsYW50UHJlZmFiOiBQcmVmYWIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUG9vbEl0ZW1UeXBlKSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQuNC/INC70LXRgtCw0Y7RidC10LPQviDQvtCx0YrQtdC60YLQsCDQsiDQv9GD0LvQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZseWluZ1BsYW50VHlwZTogUG9vbEl0ZW1UeXBlID0gUG9vbEl0ZW1UeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JfQsNC/0YPRgdC60LDRgtGMINGA0L7RgdGCINGA0LDRgdGC0LXQvdC40Lkg0L/RgNC4INGB0YLQsNGA0YLQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGdyb3dQbGFudHNPblN0YXJ0OiBib29sZWFuID0gdHJ1ZTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEJ1eVpvbmUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CX0L7QvdCwINC/0L7QutGD0L/QutC4INC/0L7Qu9GPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZmllbGRCdXlab25lOiBCdXlab25lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBzdWJzY3JpYmVkR2FyZGVuQmVkczogR2FyZGVuQmVkW10gPSBbXTtcclxuXHJcbiAgICAvLyDQo9C20LUg0YDQsNGB0YfQuNGJ0LXQvdC90YvQtSDQs9GA0Y/QtNC60LguXHJcbiAgICBwcml2YXRlIGNsZWFyZWRHYXJkZW5CZWRzOiBTZXQ8R2FyZGVuQmVkPiA9IG5ldyBTZXQoKTtcclxuXHJcbiAgICAvLyDQntCx0YnQtdC1INC60L7Qu9C40YfQtdGB0YLQstC+INCz0YDRj9C00L7Quiwg0LrQvtGC0L7RgNGL0LUg0L3QtdC+0LHRhdC+0LTQuNC80L4g0YDQsNGB0YfQuNGB0YLQuNGC0YwuXHJcbiAgICBwcml2YXRlIGJ1c2hlc1RvQ2xlYXJDb3VudDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGlzUHJvY2Vzc2VkID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIGdldCBJc1Byb2Nlc3NlZCgpOiBib29sZWFuIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5pc1Byb2Nlc3NlZDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0IFRvdGFsQmVkcygpOiBudW1iZXIge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmJ1c2hlc1RvQ2xlYXJDb3VudDtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0IENsZWFyZWRCZWRzKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuY2xlYXJlZEdhcmRlbkJlZHMuc2l6ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYW50UHJlZmFiKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0ZpZWxkOiDQvdC1INC90LDQt9C90LDRh9C10L0g0L/RgNC10YTQsNCxINGA0LDRgdGC0LXQvdC40Y8nKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JjQvdC40YbQuNCw0LvQuNC30LjRgNGD0LXQvCDQstGB0LUg0LPRgNGP0LTQutC4LlxyXG4gICAgICAgIGZvciAoY29uc3QgYmVkIG9mIHRoaXMuZ2FyZGVuQmVkcykge1xyXG4gICAgICAgICAgICBpZiAoIWJlZCB8fCAhYmVkLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBiZWQuU2V0dXAodGhpcy5wbGFudFByZWZhYiwgdGhpcy5mbHlpbmdQbGFudFR5cGUpO1xyXG5cclxuICAgICAgICAgICAgLy8g0JXRgdC70Lgg0YDQvtGB0YIg0LLQutC70Y7Rh9GR0L0g0L3QsCDRgdGC0LDRgNGC0LUsINGB0YDQsNC30YMg0YHQvtC30LTQsNGR0Lwg0LPQvtGC0L7QstGL0LUg0YDQsNGB0YLQtdC90LjRjy5cclxuICAgICAgICAgICAgaWYgKHRoaXMuZ3Jvd1BsYW50c09uU3RhcnQpIHtcclxuICAgICAgICAgICAgICAgIGJlZC5Hcm93UGxhbnQodHJ1ZSwgdHJ1ZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmdyb3dQbGFudHNPblN0YXJ0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuU2V0UHJvY2Vzc2VkKCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQldGB0LvQuCDRgNC+0YHRgiDQvdCwINGB0YLQsNGA0YLQtSDQstGL0LrQu9GO0YfQtdC9LCDQttC00ZHQvCDQv9C+0LrRg9C/0LrQuCDQv9C+0LvRjy5cclxuICAgICAgICBpZiAoIXRoaXMuZ3Jvd1BsYW50c09uU3RhcnQpIHtcclxuICAgICAgICAgICAgaWYgKCF0aGlzLmZpZWxkQnV5Wm9uZSkge1xyXG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignRmllbGQ6INC30L7QvdCwINC/0L7QutGD0L/QutC4INC90LUg0L3QsNC30L3QsNGH0LXQvdCwJyk7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihcclxuICAgICAgICAgICAgICAgIEJ1eVpvbmUuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELFxyXG4gICAgICAgICAgICAgICAgdGhpcy5PblB1cmNoYXNlQ29tcGxldGVkLFxyXG4gICAgICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5maWVsZEJ1eVpvbmU/LmV2ZW50cykge1xyXG4gICAgICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VDb21wbGV0ZWQsXHJcbiAgICAgICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICAgICApO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBiZWQgb2YgdGhpcy5zdWJzY3JpYmVkR2FyZGVuQmVkcykge1xyXG4gICAgICAgICAgICBpZiAoYmVkPy5ldmVudHMpIHtcclxuICAgICAgICAgICAgICAgIGJlZC5ldmVudHMub2ZmKEdhcmRlbkJlZC5FVkVOVF9CVVNIX1JFTU9WRUQsIHRoaXMuT25CdXNoUmVtb3ZlZCwgdGhpcyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3Vic2NyaWJlZEdhcmRlbkJlZHMgPSBbXTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uUHVyY2hhc2VDb21wbGV0ZWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuZmllbGRCdXlab25lICYmIHRoaXMuZmllbGRCdXlab25lLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgdGhpcy5maWVsZEJ1eVpvbmUubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY2xlYXJlZEdhcmRlbkJlZHMuY2xlYXIoKTtcclxuICAgICAgICB0aGlzLnN1YnNjcmliZWRHYXJkZW5CZWRzID0gW107XHJcbiAgICAgICAgdGhpcy5idXNoZXNUb0NsZWFyQ291bnQgPSAwO1xyXG5cclxuICAgICAgICBmb3IgKGNvbnN0IGJlZCBvZiB0aGlzLmdhcmRlbkJlZHMpIHtcclxuICAgICAgICAgICAgaWYgKCFiZWQgfHwgIWJlZC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8g0J/QvtC00L/QuNGB0YvQstCw0LXQvNGB0Y8g0L3QsCDRgdC+0LHRi9GC0LjQtSDRg9C00LDQu9C10L3QuNGPINC30LDRgNC+0YHQu9C10LkuXHJcbiAgICAgICAgICAgIGJlZC5ldmVudHMub24oR2FyZGVuQmVkLkVWRU5UX0JVU0hfUkVNT1ZFRCwgdGhpcy5PbkJ1c2hSZW1vdmVkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgICAgIC8vINCS0LrQu9GO0YfQsNC10Lwg0LfQsNGA0L7RgdC70LguXHJcbiAgICAgICAgICAgIGlmIChiZWQuRW5hYmxlQnVzaExvY2soKSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zdWJzY3JpYmVkR2FyZGVuQmVkcy5wdXNoKGJlZCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJ1c2hlc1RvQ2xlYXJDb3VudCsrO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgLy8g0JXRgdC70Lgg0LfQsNGA0L7RgdC70Lgg0L3QtSDRg9C00LDQu9C+0YHRjCDQstC60LvRjtGH0LjRgtGMLCDRgdC90LjQvNCw0LXQvCDQv9C+0LTQv9C40YHQutGDLlxyXG4gICAgICAgICAgICAgICAgYmVkLmV2ZW50cy5vZmYoR2FyZGVuQmVkLkVWRU5UX0JVU0hfUkVNT1ZFRCwgdGhpcy5PbkJ1c2hSZW1vdmVkLCB0aGlzKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChGaWVsZC5FVkVOVF9QUk9HUkVTU19DSEFOR0VEKTtcclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0YDQsNGB0YfQuNGJ0LDRgtGMINC90LXRh9C10LPQviwg0YHRgNCw0LfRgyDQt9Cw0L/Rg9GB0LrQsNC10Lwg0YDQvtGB0YIuXHJcbiAgICAgICAgaWYgKHRoaXMuYnVzaGVzVG9DbGVhckNvdW50ID09PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuU3RhcnRGaWVsZEdyb3d0aCgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uQnVzaFJlbW92ZWQoYmVkOiBHYXJkZW5CZWQpOiB2b2lkIHtcclxuICAgICAgICAvLyDQl9Cw0YnQuNGC0LAg0L7RgiDQv9C+0LLRgtC+0YDQvdC+0LPQviDRg9GH0ZHRgtCwINC+0LTQvdC+0Lkg0LPRgNGP0LTQutC4LlxyXG4gICAgICAgIGlmICh0aGlzLmNsZWFyZWRHYXJkZW5CZWRzLmhhcyhiZWQpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY2xlYXJlZEdhcmRlbkJlZHMuYWRkKGJlZCk7XHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChGaWVsZC5FVkVOVF9QUk9HUkVTU19DSEFOR0VEKTtcclxuXHJcbiAgICAgICAgLy8g0J/RgNC+0LLQtdGA0Y/QtdC8LCDQstGB0LUg0LvQuCDQs9GA0Y/QtNC60Lgg0YDQsNGB0YfQuNGJ0LXQvdGLLlxyXG4gICAgICAgIGlmICh0aGlzLmNsZWFyZWRHYXJkZW5CZWRzLnNpemUgPj0gdGhpcy5idXNoZXNUb0NsZWFyQ291bnQpIHtcclxuICAgICAgICAgICAgdGhpcy5TdGFydEZpZWxkR3Jvd3RoKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3RhcnRGaWVsZEdyb3d0aCgpOiB2b2lkIHtcclxuICAgICAgICAvLyDQntGC0L/QuNGB0YvQstCw0LXQvNGB0Y8g0L7RgiDQstGB0LXRhSDRgdC+0LHRi9GC0LjQuSDRgNCw0YHRh9C40YHRgtC60LguXHJcbiAgICAgICAgZm9yIChjb25zdCBiZWQgb2YgdGhpcy5zdWJzY3JpYmVkR2FyZGVuQmVkcykge1xyXG4gICAgICAgICAgICBiZWQuZXZlbnRzLm9mZihHYXJkZW5CZWQuRVZFTlRfQlVTSF9SRU1PVkVELCB0aGlzLk9uQnVzaFJlbW92ZWQsIHRoaXMpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdWJzY3JpYmVkR2FyZGVuQmVkcyA9IFtdO1xyXG5cclxuICAgICAgICAvLyDQl9Cw0L/Rg9GB0LrQsNC10Lwg0YDQvtGB0YIg0LLRgdC10YUg0YDQsNGB0YLQtdC90LjQuS5cclxuICAgICAgICBmb3IgKGNvbnN0IGJlZCBvZiB0aGlzLmdhcmRlbkJlZHMpIHtcclxuICAgICAgICAgICAgaWYgKCFiZWQgfHwgIWJlZC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgYmVkLkdyb3dQbGFudChmYWxzZSwgdHJ1ZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlNldFByb2Nlc3NlZCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU2V0UHJvY2Vzc2VkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUHJvY2Vzc2VkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNQcm9jZXNzZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KEZpZWxkLkVWRU5UX0ZJRUxEX1BST0NFU1NFRCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbRmllbGRdIEZpZWxkIHByb2Nlc3NpbmcgY29tcGxldGVkIScpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBGaWVsZCB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9GaWVsZCc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0ZpZWxkUHJvY2Vzc2luZ1F1ZXN0JylcclxuZXhwb3J0IGNsYXNzIEZpZWxkUHJvY2Vzc2luZ1F1ZXN0IGV4dGVuZHMgUXVlc3Qge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBGaWVsZCxcclxuICAgICAgICB0b29sdGlwOiAn0J/QvtC70LUsINC60L7RgtC+0YDQvtC1INC90LXQvtCx0YXQvtC00LjQvNC+INC+0LHRgNCw0LHQvtGC0LDRgtGMJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdGFyZ2V0RmllbGQ6IEZpZWxkIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuICAgIHByaXZhdGUgaXNJbml0aWFsaXplZCA9IGZhbHNlO1xyXG5cclxuICAgIHB1YmxpYyBJbml0KHF1ZXN0VmlldzogUXVlc3RWaWV3LCBwbGF5ZXI6IFBsYXllcik6IHZvaWQge1xyXG4gICAgICAgIHN1cGVyLkluaXQocXVlc3RWaWV3LCBwbGF5ZXIpO1xyXG5cclxuICAgICAgICB0aGlzLmlzSW5pdGlhbGl6ZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LnF1ZXN0TGFiZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucXVlc3RMYWJlbC5zdHJpbmcgPSB0aGlzLnF1ZXN0VGV4dDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRGaWVsZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbRmllbGRQcm9jZXNzaW5nUXVlc3RdIEZpZWxkIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5DaGVja1Byb2Nlc3NpbmcoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0YDQvtCy0LXRgNGP0LXRgiDRgdC+0YHRgtC+0Y/QvdC40LUg0L7QsdGA0LDQsdC+0YLQutC4INC/0L7Qu9GPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENoZWNrUHJvY2Vzc2luZygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0RmllbGQgfHwgdGhpcy5HZXRSZXN1bHQoKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy50YXJnZXRGaWVsZC5Jc1Byb2Nlc3NlZCkge1xyXG4gICAgICAgICAgICB0aGlzLkNvbXBsZXRlUXVlc3QoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmVUb0ZpZWxkKCk7XHJcbiAgICAgICAgdGhpcy5VcGRhdGVQcm9ncmVzcygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QvtC00L/QuNGB0YvQstCw0LXRgtGB0Y8g0L3QsCDRgdC+0LHRi9GC0LjRjyDQv9C+0LvRjy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVUb0ZpZWxkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRGaWVsZCB8fCB0aGlzLmlzU3Vic2NyaWJlZCB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0RmllbGQuZXZlbnRzLm9uKEZpZWxkLkVWRU5UX1BST0dSRVNTX0NIQU5HRUQsIHRoaXMuT25Qcm9ncmVzc0NoYW5nZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldEZpZWxkLmV2ZW50cy5vbihGaWVsZC5FVkVOVF9GSUVMRF9QUk9DRVNTRUQsIHRoaXMuT25GaWVsZFByb2Nlc3NlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YLQv9C40YHRi9Cy0LDQtdGC0YHRjyDQvtGCINGB0L7QsdGL0YLQuNC5INC/0L7Qu9GPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVuc3Vic2NyaWJlRnJvbUZpZWxkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRGaWVsZCB8fCAhdGhpcy5pc1N1YnNjcmliZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRGaWVsZC5ldmVudHMub2ZmKEZpZWxkLkVWRU5UX1BST0dSRVNTX0NIQU5HRUQsIHRoaXMuT25Qcm9ncmVzc0NoYW5nZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldEZpZWxkLmV2ZW50cy5vZmYoRmllbGQuRVZFTlRfRklFTERfUFJPQ0VTU0VELCB0aGlzLk9uRmllbGRQcm9jZXNzZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7QsdC90L7QstC70Y/QtdGCINC/0YDQvtCz0YDQtdGB0YEg0L7QsdGA0LDQsdC+0YLQutC4INC/0L7Qu9GPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZVByb2dyZXNzKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRGaWVsZCB8fCAhdGhpcy5xdWVzdFZpZXcpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgdG90YWwgPSB0aGlzLnRhcmdldEZpZWxkLlRvdGFsQmVkcztcclxuICAgICAgICBjb25zdCBjbGVhcmVkID0gdGhpcy50YXJnZXRGaWVsZC5DbGVhcmVkQmVkcztcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3LnByb2dyZXNzQmFyKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnByb2dyZXNzQmFyLnByb2dyZXNzID0gdG90YWwgPiAwID8gY2xlYXJlZCAvIHRvdGFsIDogMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcuY291bnRlckxhYmVsLnN0cmluZyA9IGAke2NsZWFyZWR9LyR7dG90YWx9YDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblByb2dyZXNzQ2hhbmdlZCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVwZGF0ZVByb2dyZXNzKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkZpZWxkUHJvY2Vzc2VkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3MoKTtcclxuICAgICAgICB0aGlzLkNvbXBsZXRlUXVlc3QoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCX0LDQstC10YDRiNCw0LXRgiDQt9Cw0LTQsNC90LjQtS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBDb21wbGV0ZVF1ZXN0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tRmllbGQoKTtcclxuXHJcbiAgICAgICAgdGhpcy5TZXRDb21wbGV0ZSgpO1xyXG5cclxuICAgICAgICBjb25zb2xlLmxvZygnW0ZpZWxkUHJvY2Vzc2luZ1F1ZXN0XSBRdWVzdCBjb21wbGV0ZWQhJyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzSW5pdGlhbGl6ZWQpIHtcclxuICAgICAgICAgICAgdGhpcy5DaGVja1Byb2Nlc3NpbmcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUZpZWxkKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUZpZWxkKCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBCb3hDb2xsaWRlciwgTGFiZWwsIElUcmlnZ2VyRXZlbnQsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi8uLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuL1BsYW50VHlwZSc7XHJcbmltcG9ydCB7IFdvcmxkU3RvcmFnZVZpZXcgfSBmcm9tICcuLi9Xb3JsZFN0b3JhZ2VWaWV3JztcclxuaW1wb3J0IHsgT2JqZWN0UG9vbCB9IGZyb20gJy4uLy4uLy4uL09iamVjdFBvb2wvT2JqZWN0UG9vbCc7XHJcbmltcG9ydCB7IFBvb2xJdGVtVHlwZSB9IGZyb20gJy4uLy4uLy4uL09iamVjdFBvb2wvUG9vbEl0ZW1UeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnRmllbGRTdG9yYWdlJylcclxuZXhwb3J0IGNsYXNzIEZpZWxkU3RvcmFnZSBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBCb3hDb2xsaWRlciwgdG9vbHRpcDogJ9Ci0YDQuNCz0LPQtdGAINC/0LXRgNC10LTQsNGH0Lgg0YDQsNGB0YLQtdC90LjQuSDQuNCz0YDQvtC60YMnIH0pXHJcbiAgICBwdWJsaWMgdHJpZ2dlckNvbGxpZGVyOiBCb3hDb2xsaWRlciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFdvcmxkU3RvcmFnZVZpZXcsIHRvb2x0aXA6ICfQktC40LfRg9Cw0LvRjNC90L7QtSDQvtGC0L7QsdGA0LDQttC10L3QuNC1INC30LDQv9Cw0YHQsCDRgNCw0YHRgtC10L3QuNC5JyB9KVxyXG4gICAgcHVibGljIHN0b3JhZ2VWaWV3OiBXb3JsZFN0b3JhZ2VWaWV3IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTGFiZWwsIHRvb2x0aXA6ICfQotC10LrRgdGCINGBINC60L7Qu9C40YfQtdGB0YLQstC+0Lwg0YDQsNGB0YLQtdC90LjQuScgfSlcclxuICAgIHB1YmxpYyBzdG9yYWdlTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogTm9kZSwgdG9vbHRpcDogJ9Ci0L7Rh9C60LAg0L7RgtC/0YDQsNCy0LvQtdC90LjRjyDQu9C10YLQsNGO0YnQuNGFINGA0LDRgdGC0LXQvdC40LknIH0pXHJcbiAgICBwdWJsaWMgY29sbGVjdGlvblBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LIg0L/Rg9C70LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdQbGFudFR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IEVudW0oUGxhbnRUeXBlKSwgdG9vbHRpcDogJ9Ci0LjQvyDRgNCw0YHRgtC10L3QuNGPLCDQutC+0YLQvtGA0L7QtSDRhdGA0LDQvdC40YLRgdGPINC90LAg0YHQutC70LDQtNC1JyB9KVxyXG4gICAgcHVibGljIHBsYW50VHlwZTogUGxhbnRUeXBlID0gUGxhbnRUeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdG9vbHRpcDogJ9Ca0L7Qu9C40YfQtdGB0YLQstC+INC/0LXRgNC10LTQsNGHINCyINGB0LXQutGD0L3QtNGDJyB9KVxyXG4gICAgcHVibGljIHRyYW5zZmVyc1BlclNlY29uZCA9IDI7XHJcblxyXG4gICAgcHJpdmF0ZSBzdG9yZWRQbGFudHMgPSAwO1xyXG4gICAgcHJpdmF0ZSBjdXJyZW50Q29sbGVjdG9yOiBDb2xsZWN0b3IgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgdHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLk9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9uKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMuT25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50Q29sbGVjdG9yID0gbnVsbDtcclxuICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25UcmlnZ2VyU3RheShldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IgfHwgIWNvbGxlY3Rvci5lbmFibGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPT09IGNvbGxlY3Rvcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPSBjb2xsZWN0b3I7XHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yID0gMDtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tGaWVsZFN0b3JhZ2VdIENvbGxlY3RvciBkZXRlY3RlZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmN1cnJlbnRDb2xsZWN0b3IgfHwgdGhpcy5zdG9yZWRQbGFudHMgPD0gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudENvbGxlY3Rvci5lbmFibGVkIHx8ICF0aGlzLmN1cnJlbnRDb2xsZWN0b3Iubm9kZS5hY3RpdmVJbkhpZXJhcmNoeSkge1xyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPSBudWxsO1xyXG4gICAgICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy50cmFuc2ZlcnNQZXJTZWNvbmQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBpbnRlcnZhbCA9IDEgLyB0aGlzLnRyYW5zZmVyc1BlclNlY29uZDtcclxuXHJcbiAgICAgICAgdGhpcy50cmFuc2ZlckFjY3VtdWxhdG9yICs9IGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgd2hpbGUgKHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA+PSBpbnRlcnZhbCkge1xyXG4gICAgICAgICAgICB0aGlzLnRyYW5zZmVyQWNjdW11bGF0b3IgLT0gaW50ZXJ2YWw7XHJcblxyXG4gICAgICAgICAgICBpZiAoIXRoaXMuVHJhbnNmZXJQbGFudFRvQ29sbGVjdG9yKCkpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCU0L7QsdCw0LLQu9GP0LXRgiDRgNCw0YHRgtC10L3QuNGPINC90LAg0YHQutC70LDQtC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIFN0YXNoKGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxhbnRzVG9BZGQgPSBNYXRoLmZsb29yKGFtb3VudCk7XHJcblxyXG4gICAgICAgIGlmIChwbGFudHNUb0FkZCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzICs9IHBsYW50c1RvQWRkO1xyXG4gICAgICAgIHRoaXMuVXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uVHJpZ2dlckVudGVyKGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChDb2xsZWN0b3IpO1xyXG5cclxuICAgICAgICBpZiAoIWNvbGxlY3RvciB8fCAhY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50Q29sbGVjdG9yID0gY29sbGVjdG9yO1xyXG4gICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFeGl0KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChDb2xsZWN0b3IpO1xyXG5cclxuICAgICAgICBpZiAoIWNvbGxlY3RvciB8fCBjb2xsZWN0b3IgIT09IHRoaXMuY3VycmVudENvbGxlY3Rvcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRDb2xsZWN0b3IgPSBudWxsO1xyXG4gICAgICAgIHRoaXMudHJhbnNmZXJBY2N1bXVsYXRvciA9IDA7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C10YDQtdC00LDRkdGCINC+0LTQvdC+INGA0LDRgdGC0LXQvdC40LUg0LrQvtC70LvQtdC60YLQvtGA0YMuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgVHJhbnNmZXJQbGFudFRvQ29sbGVjdG9yKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IHRoaXMuY3VycmVudENvbGxlY3RvcjtcclxuXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAhY29sbGVjdG9yIHx8XHJcbiAgICAgICAgICAgICFjb2xsZWN0b3IuZW5hYmxlZCB8fFxyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZFBsYW50cyA8PSAwIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rpb25Qb2ludCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5jb2xsZWN0aW9uUG9pbnQuaXNWYWxpZCB8fFxyXG4gICAgICAgICAgICAhY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCB8fFxyXG4gICAgICAgICAgICAhY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludC5pc1ZhbGlkXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHNjZW5lID0gdGhpcy5ub2RlLnNjZW5lO1xyXG5cclxuICAgICAgICBpZiAoIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCg0LXQt9C10YDQstC40YDRg9C10Lwg0LzQtdGB0YLQviDQsiDRgNGO0LrQt9Cw0LrQtSDQv9C10YDQtdC0INC+0YLQv9GA0LDQstC60L7QuSDRgNCw0YHRgtC10L3QuNGPLlxyXG4gICAgICAgIGNvbnN0IHJlc2VydmVkQW1vdW50ID0gY29sbGVjdG9yLlRyeVJlc2VydmVDYXBhY2l0eSh0aGlzLnBsYW50VHlwZSwgMSk7XHJcblxyXG4gICAgICAgIGlmIChyZXNlcnZlZEFtb3VudCA8IDEpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gT2JqZWN0UG9vbC5JbnN0YW5jZT8uRGVxdWV1ZSh0aGlzLmZseWluZ1BsYW50VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIGNvbGxlY3Rvci5SZWxlYXNlUmVzZXJ2ZWRDYXBhY2l0eShyZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLmNvbGxlY3Rpb25Qb2ludC53b3JsZFBvc2l0aW9uKTtcclxuICAgICAgICBmbHlpbmdOb2RlLmFjdGl2ZSA9IHRydWU7XHJcblxyXG4gICAgICAgIC8vINCh0L/QuNGB0YvQstCw0LXQvCDRgNCw0YHRgtC10L3QuNC1INC/0L7RgdC70LUg0YPRgdC/0LXRiNC90L7Qs9C+INC/0L7Qu9GD0YfQtdC90LjRjyDQvtCx0YrQtdC60YLQsCDQuNC3INC/0YPQu9CwLlxyXG4gICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzLS07XHJcbiAgICAgICAgdGhpcy5VcGRhdGVTdG9yYWdlVmlldygpO1xyXG5cclxuICAgICAgICBmbHlpbmdPYmplY3Quc3RhcnRGbGlnaHQodGhpcy5jb2xsZWN0aW9uUG9pbnQsIGNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQsICgpID0+IHtcclxuICAgICAgICAgICAgaWYgKCFjb2xsZWN0b3IuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAoY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbGxlY3Rvci5Db2xsZWN0UmVzZXJ2ZWQodGhpcy5wbGFudFR5cGUsIHJlc2VydmVkQW1vdW50KTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGNvbGxlY3Rvci5SZWxlYXNlUmVzZXJ2ZWRDYXBhY2l0eShyZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVcGRhdGVTdG9yYWdlVmlldygpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnN0b3JhZ2VWaWV3Py5TZXRWYWx1ZSh0aGlzLnN0b3JlZFBsYW50cyk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnN0b3JhZ2VMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JhZ2VMYWJlbC5zdHJpbmcgPSB0aGlzLnN0b3JlZFBsYW50cy50b1N0cmluZygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUgfSBmcm9tICdjYyc7XHJcbmltcG9ydCB7IEJ1eVpvbmUgfSBmcm9tICcuLi9CdXlab25lJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnRmllbGRVcGdyYWRlJylcclxuZXhwb3J0IGNsYXNzIEZpZWxkVXBncmFkZSBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoQnV5Wm9uZSlcclxuICAgIGZpZWxkQnV5Wm9uZTogQnV5Wm9uZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eShOb2RlKVxyXG4gICAgdXBncmFkZTogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIG9uTG9hZCgpIHtcclxuICAgICAgICAvLyDQn9C+INGD0LzQvtC70YfQsNC90LjRjiDRg9C70YPRh9GI0LXQvdC40LUg0LLRi9C60LvRjtGH0LXQvdC+LlxyXG4gICAgICAgIGlmICh0aGlzLnVwZ3JhZGUpIHtcclxuICAgICAgICAgICAgdGhpcy51cGdyYWRlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBvbkVuYWJsZSgpIHtcclxuICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZT8uZXZlbnRzLm9uKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgdGhpcy5PblB1cmNoYXNlQ29tcGxldGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcbiAgICB9XHJcblxyXG4gICAgb25EaXNhYmxlKCkge1xyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lPy5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgdGhpcy5PblB1cmNoYXNlQ29tcGxldGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblB1cmNoYXNlQ29tcGxldGVkKCkge1xyXG4gICAgICAgIGlmICh0aGlzLnVwZ3JhZGUpIHtcclxuICAgICAgICAgICAgdGhpcy51cGdyYWRlLmFjdGl2ZSA9IHRydWU7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLm5vZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdGbHlpbmdPYmplY3QnKVxyXG5leHBvcnQgY2xhc3MgRmx5aW5nT2JqZWN0IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CU0LvQuNGC0LXQu9GM0L3QvtGB0YLRjCDQv9C+0LvRkdGC0LAg0LIg0YHQtdC60YPQvdC00LDRhScsXHJcbiAgICAgICAgbWluOiAwLjAxLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbGlnaHREdXJhdGlvbjogbnVtYmVyID0gMC40NTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQktGL0YHQvtGC0LAg0LTRg9Cz0Lgg0L/QvtC70ZHRgtCwINCyINC80LjRgNC+0LLRi9GFINC10LTQuNC90LjRhtCw0YUnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgYXJjSGVpZ2h0OiBudW1iZXIgPSAxLjU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQuNC90LjQvNCw0LvRjNC90L7QtSDRgNCw0YHRgdGC0L7Rj9C90LjQtSDQtNC+INGG0LXQu9C4INC00LvRjyDQtNC+0YHRgNC+0YfQvdC+0LPQviDQt9Cw0LLQtdGA0YjQtdC90LjRjyDQv9C+0LvRkdGC0LAnLFxyXG4gICAgICAgIG1pbjogMC4wMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFycml2YWxEaXN0YW5jZTogbnVtYmVyID0gMC4xO1xyXG5cclxuICAgIHByaXZhdGUgdGFyZ2V0UG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHN0YXJ0UG9zaXRpb246IFZlYzMgPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSBjdXJyZW50UG9zaXRpb246IFZlYzMgPSBuZXcgVmVjMygpO1xyXG5cclxuICAgIHByaXZhdGUgZWxhcHNlZFRpbWU6IG51bWJlciA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSBvbkZsaWdodENvbXBsZXRlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgaXNGbHlpbmc6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgICBwcml2YXRlIHBvb2xSZXR1cm5DYWxsYmFjazogKChvYmplY3Q6IEZseWluZ09iamVjdCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgaXNSZWxlYXNlZCA9IGZhbHNlO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J3QsNC30L3QsNGH0LDQtdGCIGNhbGxiYWNrINCy0L7Qt9Cy0YDQsNGC0LAg0L7QsdGK0LXQutGC0LAg0LIg0L/Rg9C7LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU2V0UG9vbFJldHVybkNhbGxiYWNrKGNhbGxiYWNrOiAob2JqZWN0OiBGbHlpbmdPYmplY3QpID0+IHZvaWQpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnBvb2xSZXR1cm5DYWxsYmFjayA9IGNhbGxiYWNrO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBzdGFydEZsaWdodChcclxuICAgICAgICBzdGFydFBvaW50OiBOb2RlLFxyXG4gICAgICAgIHRhcmdldFBvaW50OiBOb2RlLFxyXG4gICAgICAgIG9uQ29tcGxldGU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5pc1JlbGVhc2VkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGlmICghc3RhcnRQb2ludC5pc1ZhbGlkIHx8ICF0YXJnZXRQb2ludC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoRmxpZ2h0KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RhcnRQb3NpdGlvbi5zZXQoc3RhcnRQb2ludC53b3JsZFBvc2l0aW9uKTtcclxuICAgICAgICB0aGlzLmN1cnJlbnRQb3NpdGlvbi5zZXQodGhpcy5zdGFydFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgdGhpcy50YXJnZXRQb2ludCA9IHRhcmdldFBvaW50O1xyXG4gICAgICAgIHRoaXMub25GbGlnaHRDb21wbGV0ZSA9IG9uQ29tcGxldGU7XHJcblxyXG4gICAgICAgIHRoaXMuZWxhcHNlZFRpbWUgPSAwO1xyXG4gICAgICAgIHRoaXMuaXNGbHlpbmcgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLm5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLnN0YXJ0UG9zaXRpb24pO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoZGVsdGFUaW1lOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuaXNGbHlpbmcpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvaW50IHx8ICF0aGlzLnRhcmdldFBvaW50LmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgdGhpcy5maW5pc2hGbGlnaHQoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5lbGFwc2VkVGltZSArPSBkZWx0YVRpbWU7XHJcblxyXG4gICAgICAgIGNvbnN0IHByb2dyZXNzID0gTWF0aC5taW4odGhpcy5lbGFwc2VkVGltZSAvIE1hdGgubWF4KHRoaXMuZmxpZ2h0RHVyYXRpb24sIDAuMDEpLCAxKTtcclxuXHJcbiAgICAgICAgY29uc3QgdGFyZ2V0UG9zaXRpb24gPSB0aGlzLnRhcmdldFBvaW50LndvcmxkUG9zaXRpb247XHJcblxyXG4gICAgICAgIFZlYzMubGVycCh0aGlzLmN1cnJlbnRQb3NpdGlvbiwgdGhpcy5zdGFydFBvc2l0aW9uLCB0YXJnZXRQb3NpdGlvbiwgcHJvZ3Jlc3MpO1xyXG5cclxuICAgICAgICBjb25zdCB2ZXJ0aWNhbE9mZnNldCA9IDQgKiB0aGlzLmFyY0hlaWdodCAqIHByb2dyZXNzICogKDEgLSBwcm9ncmVzcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudFBvc2l0aW9uLnkgKz0gdmVydGljYWxPZmZzZXQ7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMuY3VycmVudFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBWZWMzLmRpc3RhbmNlKHRoaXMuY3VycmVudFBvc2l0aW9uLCB0YXJnZXRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIGlmICgocHJvZ3Jlc3MgPj0gMC45ICYmIGRpc3RhbmNlIDw9IHRoaXMuYXJyaXZhbERpc3RhbmNlKSB8fCBwcm9ncmVzcyA+PSAxKSB7XHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRhcmdldFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuZmluaXNoRmxpZ2h0KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgZmluaXNoRmxpZ2h0KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzUmVsZWFzZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc1JlbGVhc2VkID0gdHJ1ZTtcclxuICAgICAgICB0aGlzLmlzRmx5aW5nID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGNvbnN0IGNhbGxiYWNrID0gdGhpcy5vbkZsaWdodENvbXBsZXRlO1xyXG5cclxuICAgICAgICB0aGlzLm9uRmxpZ2h0Q29tcGxldGUgPSBudWxsO1xyXG4gICAgICAgIHRoaXMudGFyZ2V0UG9pbnQgPSBudWxsO1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICBjYWxsYmFjaz8uKCk7XHJcbiAgICAgICAgfSBmaW5hbGx5IHtcclxuICAgICAgICAgICAgaWYgKHRoaXMucG9vbFJldHVybkNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnBvb2xSZXR1cm5DYWxsYmFjayh0aGlzKTtcclxuICAgICAgICAgICAgfSBlbHNlIGlmICh0aGlzLm5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5YWJsZUFuYWx5dGljcyB9IGZyb20gJy4vQW5hbHl0aWNzL1BsYXlhYmxlQW5hbHl0aWNzJztcclxuaW1wb3J0IHsgRGVidWdBbmFseXRpY3MgfSBmcm9tICcuL0FuYWx5dGljcy9EZWJ1Z0FuYWx5dGljcyc7XHJcbmltcG9ydCB7IE9iamVjdFBvb2wgfSBmcm9tICcuL09iamVjdFBvb2wvT2JqZWN0UG9vbCc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0dhbWVCb290c3RyYXBwZXInKVxyXG5leHBvcnQgY2xhc3MgR2FtZUJvb3RzdHJhcHBlciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE9iamVjdFBvb2wsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cf0YPQuyDQuNCz0YDQvtCy0YvRhSDQvtCx0YrQtdC60YLQvtCyJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgb2JqZWN0UG9vbDogT2JqZWN0UG9vbCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLkluaXRpYWxpemVHYW1lKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBJbml0aWFsaXplR2FtZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLkluaXRpYWxpemVBbmFseXRpY3MoKTtcclxuICAgICAgICB0aGlzLkluaXRpYWxpemVPYmplY3RQb29sKCk7XHJcblxyXG4gICAgICAgIFBsYXlhYmxlQW5hbHl0aWNzLlN0YXJ0U2Vzc2lvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgSW5pdGlhbGl6ZUFuYWx5dGljcygpOiB2b2lkIHtcclxuICAgICAgICBQbGF5YWJsZUFuYWx5dGljcy5Jbml0aWFsaXplKG5ldyBEZWJ1Z0FuYWx5dGljcygpKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEluaXRpYWxpemVPYmplY3RQb29sKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5vYmplY3RQb29sKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tHYW1lQm9vdHN0cmFwcGVyXSBPYmplY3RQb29sIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5vYmplY3RQb29sLkluaXQoKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQge1xyXG4gICAgX2RlY29yYXRvcixcclxuICAgIENvbXBvbmVudCxcclxuICAgIElUcmlnZ2VyRXZlbnQsXHJcbiAgICBWZWMzLFxyXG4gICAgQm94Q29sbGlkZXIsXHJcbiAgICBQcmVmYWIsXHJcbiAgICBOb2RlLFxyXG4gICAgdHdlZW4sXHJcbiAgICBUd2VlbixcclxuICAgIEV2ZW50VGFyZ2V0LFxyXG4gICAgaW5zdGFudGlhdGUsXHJcbn0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxhbnQgfSBmcm9tICcuL1BsYW50JztcclxuaW1wb3J0IHsgQ29sbGVjdG9yIH0gZnJvbSAnLi4vLi4vQ29sbGVjdG9yJztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IFBsYXllckNoYXJhY3RlclN0YXRlIH0gZnJvbSAnLi4vLi4vUGxheWVyL1BsYXllckNoYXJhY3RlclN0YXRlJztcclxuaW1wb3J0IHsgT2JqZWN0UG9vbCB9IGZyb20gJy4uLy4uLy4uL09iamVjdFBvb2wvT2JqZWN0UG9vbCc7XHJcbmltcG9ydCB7IFBvb2xJdGVtVHlwZSB9IGZyb20gJy4uLy4uLy4uL09iamVjdFBvb2wvUG9vbEl0ZW1UeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnR2FyZGVuQmVkJylcclxuZXhwb3J0IGNsYXNzIEdhcmRlbkJlZCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAsINCyINC60L7RgtC+0YDQvtC5INGB0L7Qt9C00LDRkdGC0YHRjyDRgNCw0YHRgtC10L3QuNC1JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRTcGF3blBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBOb2RlLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC+0YfQutCwLCDQuNC3INC60L7RgtC+0YDQvtC5INCy0YvQu9C10YLQsNC10YIg0LzQvtC00LXQu9GMINGA0LDRgdGC0LXQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbGlnaHRTdGFydFBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBOb2RlLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQnNC+0LTQtdC70Ywg0LfQsNGA0L7RgdC70LXQuSDQvdCwINCz0YDRj9C00LrQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGJ1c2hNb2RlbDogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaGFzQnVzaGVzOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSBwbGFudDogUGxhbnQgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgZmx5aW5nUGxhbnRUeXBlOiBQb29sSXRlbVR5cGUgPSBQb29sSXRlbVR5cGUuRmxvd2VycztcclxuXHJcbiAgICBwdWJsaWMgaGFzUGxhbnQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgICBwcml2YXRlIGlzRnVsbHlHcm93bjogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgaW5pdGlhbFBsYW50U2NhbGU6IFZlYzMgPSBuZXcgVmVjMygxLCAxLCAxKTtcclxuICAgIHByaXZhdGUgdHJpZ2dlckNvbGxpZGVyOiBCb3hDb2xsaWRlciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgZ3Jvd3RoVHdlZW46IFR3ZWVuPE5vZGU+IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGhhcnZlc3RUd2VlbjogVHdlZW48Tm9kZT4gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGlzSGFydmVzdGluZzogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHByaXZhdGUgcmVzZXJ2ZWRDb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSByZXNlcnZlZEFtb3VudDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGFjdGl2ZUhhcnZlc3RDb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgRVZFTlRfQlVTSF9SRU1PVkVEID0gJ2J1c2gtcmVtb3ZlZCc7XHJcblxyXG4gICAgcHVibGljIHJlYWRvbmx5IGV2ZW50czogRXZlbnRUYXJnZXQgPSBuZXcgRXZlbnRUYXJnZXQoKTtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmVPbkNvbGxpc2lvbigpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5idXNoTW9kZWwpIHtcclxuICAgICAgICAgICAgdGhpcy5idXNoTW9kZWwuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmhhc0J1c2hlcyA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5ncm93dGhUd2Vlbj8uc3RvcCgpO1xyXG4gICAgICAgIHRoaXMuaGFydmVzdFR3ZWVuPy5zdG9wKCk7XHJcblxyXG4gICAgICAgIHRoaXMuRmluaXNoUGxheWVySGFydmVzdCgpO1xyXG5cclxuICAgICAgICB0aGlzLlJlbGVhc2VQZW5kaW5nUmVzZXJ2YXRpb24oKTtcclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXI/Lm9mZignb25UcmlnZ2VyU3RheScsIHRoaXMuT25UcmlnZ2VyU3RheSwgdGhpcyk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmdyb3d0aENvb2xkb3duQ2FsbGJhY2spIHtcclxuICAgICAgICAgICAgdGhpcy51bnNjaGVkdWxlKHRoaXMuZ3Jvd3RoQ29vbGRvd25DYWxsYmFjayk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgSXNSZWFkeUZvckhhcnZlc3QoKTogYm9vbGVhbiB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuaGFzUGxhbnQgJiYgdGhpcy5pc0Z1bGx5R3Jvd24gJiYgIXRoaXMuaXNIYXJ2ZXN0aW5nO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBTZXR1cChwbGFudFByZWZhYjogUHJlZmFiLCBmbHlpbmdQbGFudFR5cGU6IFBvb2xJdGVtVHlwZSk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5wbGFudFNwYXduUG9pbnQgfHwgIXRoaXMucGxhbnRTcGF3blBvaW50LmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignR2FyZGVuQmVkOiDRgtC+0YfQutCwINGB0L/QsNGD0L3QsCDRgNCw0YHRgtC10L3QuNGPINC90LUg0L3QsNC30L3QsNGH0LXQvdCwJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZmx5aW5nUGxhbnRUeXBlID0gZmx5aW5nUGxhbnRUeXBlO1xyXG5cclxuICAgICAgICAvLyDQodC+0LfQtNCw0ZHQvCDRgNCw0YHRgtC10L3QuNC1INC40Lcg0L/RgNC10YTQsNCx0LAuXHJcbiAgICAgICAgY29uc3QgcGxhbnROb2RlID0gaW5zdGFudGlhdGUocGxhbnRQcmVmYWIpO1xyXG4gICAgICAgIGNvbnN0IHBsYW50ID0gcGxhbnROb2RlLmdldENvbXBvbmVudChQbGFudCk7XHJcblxyXG4gICAgICAgIGlmICghcGxhbnQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignR2FyZGVuQmVkOiDQvdCwINC/0YDQtdGE0LDQsdC1INC+0YLRgdGD0YLRgdGC0LLRg9C10YIg0LrQvtC80L/QvtC90LXQvdGCIFBsYW50Jyk7XHJcbiAgICAgICAgICAgIHBsYW50Tm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCh0L7RhdGA0LDQvdGP0LXQvCDQuNGB0YXQvtC00L3Ri9C5INC80LDRgdGI0YLQsNCxINC/0YDQtdGE0LDQsdCwLlxyXG4gICAgICAgIHRoaXMuaW5pdGlhbFBsYW50U2NhbGUuc2V0KHBsYW50Tm9kZS5zY2FsZSk7XHJcblxyXG4gICAgICAgIC8vINCU0L7QsdCw0LLQu9GP0LXQvCDRgNCw0YHRgtC10L3QuNC1INCyINC40LXRgNCw0YDRhdC40Y4g0LPRgNGP0LTQutC4LlxyXG4gICAgICAgIHRoaXMubm9kZS5hZGRDaGlsZChwbGFudE5vZGUpO1xyXG4gICAgICAgIHBsYW50Tm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMucGxhbnRTcGF3blBvaW50LndvcmxkUG9zaXRpb24pO1xyXG5cclxuICAgICAgICAvLyDQmNC30L3QsNGH0LDQu9GM0L3QviDRgNCw0YHRgtC10L3QuNC1INC40LzQtdC10YIg0L3Rg9C70LXQstC+0Lkg0LzQsNGB0YjRgtCw0LEuXHJcbiAgICAgICAgcGxhbnROb2RlLnNldFNjYWxlKDAsIDAsIDApO1xyXG5cclxuICAgICAgICB0aGlzLnBsYW50ID0gcGxhbnQ7XHJcbiAgICAgICAgdGhpcy5oYXNQbGFudCA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuaXNGdWxseUdyb3duID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVPbkNvbGxpc2lvbigpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlciA9IHRoaXMuZ2V0Q29tcG9uZW50KEJveENvbGxpZGVyKTtcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdHYXJkZW5CZWQ6IFRyaWdnZXIgQm94Q29sbGlkZXIg0L7RgtGB0YPRgtGB0YLQstGD0LXRgicpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlci5vbignb25UcmlnZ2VyU3RheScsIHRoaXMuT25UcmlnZ2VyU3RheSwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJTdGF5KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3Qgb3RoZXJOb2RlID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlO1xyXG5cclxuICAgICAgICBjb25zdCBjb2xsZWN0b3IgPSBvdGhlck5vZGUuZ2V0Q29tcG9uZW50KENvbGxlY3Rvcik7XHJcblxyXG4gICAgICAgIGlmICghY29sbGVjdG9yIHx8ICFjb2xsZWN0b3IuZW5hYmxlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5oYXNCdXNoZXMpIHtcclxuICAgICAgICAgICAgY29uc3QgcGxheWVyID0gb3RoZXJOb2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhvdGhlck5vZGUubmFtZSk7XHJcblxyXG4gICAgICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIuQ2hhcmFjdGVyU3RhdGUgIT09IFBsYXllckNoYXJhY3RlclN0YXRlLkNoYXJhY3RlcjIpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdGhpcy5SZW1vdmVCdXNoTG9jaygpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLkNvbGxlY3RQbGFudChjb2xsZWN0b3IpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBDb2xsZWN0UGxhbnQoY29sbGVjdG9yOiBDb2xsZWN0b3IpOiB2b2lkIHtcclxuICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICF0aGlzLnBsYW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLnBsYW50LmlzVmFsaWQgfHxcclxuICAgICAgICAgICAgIXRoaXMuaGFzUGxhbnQgfHxcclxuICAgICAgICAgICAgIXRoaXMuaXNGdWxseUdyb3duIHx8XHJcbiAgICAgICAgICAgIHRoaXMuaXNIYXJ2ZXN0aW5nXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0YDQvtCy0LXRgNGP0LXQvCwg0L/QvtC00YXQvtC00LjRgiDQu9C4INGC0LjQvyDRgNCw0YHRgtC10L3QuNGPINC60L7Qu9C70LXQutGC0L7RgNGDLlxyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgY29sbGVjdG9yLmFjY2VwdGVkUGxhbnRUeXBlICE9PSBudWxsICYmXHJcbiAgICAgICAgICAgIGNvbGxlY3Rvci5hY2NlcHRlZFBsYW50VHlwZSAhPT0gdGhpcy5wbGFudC5wbGFudFR5cGVcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgcGxhbnQgPSB0aGlzLnBsYW50O1xyXG4gICAgICAgIGNvbnN0IHBsYW50Tm9kZSA9IHBsYW50Lm5vZGU7XHJcblxyXG4gICAgICAgIC8vINCe0L/RgNC10LTQtdC70Y/QtdC8LCDQv9GA0LjQvdCw0LTQu9C10LbQuNGCINC70LggQ29sbGVjdG9yINC40LPRgNC+0LrRgy5cclxuICAgICAgICBjb25zdCBpc1BsYXllckNvbGxlY3RvciA9IGNvbGxlY3Rvci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpICE9PSBudWxsO1xyXG5cclxuICAgICAgICBsZXQgcmVzZXJ2ZWRBbW91bnQgPSAwO1xyXG5cclxuICAgICAgICAvLyDQktC80LXRgdGC0LjQvNC+0YHRgtGMINC/0YDQvtCy0LXRgNGP0LXQvCDRgtC+0LvRjNC60L4g0LTQu9GPINC40LPRgNC+0LrQsC5cclxuICAgICAgICBpZiAoaXNQbGF5ZXJDb2xsZWN0b3IpIHtcclxuICAgICAgICAgICAgcmVzZXJ2ZWRBbW91bnQgPSBjb2xsZWN0b3IuVHJ5UmVzZXJ2ZUNhcGFjaXR5KHBsYW50LnBsYW50VHlwZSwgMSk7XHJcblxyXG4gICAgICAgICAgICBpZiAocmVzZXJ2ZWRBbW91bnQgPCAxKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmVzZXJ2ZWRDb2xsZWN0b3IgPSBpc1BsYXllckNvbGxlY3RvciA/IGNvbGxlY3RvciA6IG51bGw7XHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZEFtb3VudCA9IHJlc2VydmVkQW1vdW50O1xyXG5cclxuICAgICAgICB0aGlzLmFjdGl2ZUhhcnZlc3RDb2xsZWN0b3IgPSBpc1BsYXllckNvbGxlY3RvciA/IGNvbGxlY3RvciA6IG51bGw7XHJcblxyXG4gICAgICAgIHRoaXMuaGFzUGxhbnQgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmlzRnVsbHlHcm93biA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuaXNIYXJ2ZXN0aW5nID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgdGhpcy5hY3RpdmVIYXJ2ZXN0Q29sbGVjdG9yPy5TdGFydEhhcnZlc3QoKTtcclxuXHJcbiAgICAgICAgdGhpcy5ncm93dGhUd2Vlbj8uc3RvcCgpO1xyXG4gICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4gPSBudWxsO1xyXG5cclxuICAgICAgICB0aGlzLmhhcnZlc3RUd2Vlbj8uc3RvcCgpO1xyXG5cclxuICAgICAgICB0aGlzLmhhcnZlc3RUd2VlbiA9IHR3ZWVuKHBsYW50Tm9kZSlcclxuICAgICAgICAgICAgLnRvKFxyXG4gICAgICAgICAgICAgICAgcGxhbnQuaGFydmVzdER1cmF0aW9uLFxyXG4gICAgICAgICAgICAgICAgeyBzY2FsZTogbmV3IFZlYzMoMCwgMCwgMCkgfSxcclxuICAgICAgICAgICAgICAgIHsgZWFzaW5nOiBwbGFudC5oYXJ2ZXN0RWFzaW5nIGFzIGFueSB9LFxyXG4gICAgICAgICAgICApXHJcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcclxuICAgICAgICAgICAgICAgIGlmICghcGxhbnQuaXNWYWxpZCB8fCAhdGhpcy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5SZWxlYXNlUGVuZGluZ1Jlc2VydmF0aW9uKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5GaW5pc2hQbGF5ZXJIYXJ2ZXN0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHBsYW50Tm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgICAgICAgICB0aGlzLmhhcnZlc3RUd2VlbiA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmlzSGFydmVzdGluZyA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuRmluaXNoUGxheWVySGFydmVzdCgpO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCd0LDRh9C40L3QsNC10Lwg0LLQvtGB0YHRgtCw0L3QvtCy0LvQtdC90LjQtSDQv9C+0YHQu9C1INC30LDQstC10YDRiNC10L3QuNGPINGB0LHQvtGA0LAuXHJcbiAgICAgICAgICAgICAgICB0aGlzLkdyb3dQbGFudCgpO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCe0YLQv9GA0LDQstC70Y/QtdC8INGA0LDRgdGC0LXQvdC40LUg0LrQvtC70LvQtdC60YLQvtGA0YMuXHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlc2VydmVkQ29sbGVjdG9yID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHRoaXMucmVzZXJ2ZWRBbW91bnQgPSAwO1xyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuTGF1bmNoRmx5aW5nUGxhbnQoXHJcbiAgICAgICAgICAgICAgICAgICAgY29sbGVjdG9yLFxyXG4gICAgICAgICAgICAgICAgICAgIHBsYW50LnBsYW50VHlwZSxcclxuICAgICAgICAgICAgICAgICAgICBpc1BsYXllckNvbGxlY3RvciA/IHJlc2VydmVkQW1vdW50IDogMCxcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIC5zdGFydCgpO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBHcm93UGxhbnQoc2tpcEFuaW1hdGlvbjogYm9vbGVhbiA9IGZhbHNlLCBza2lwR3Jvd0Nvb2xkb3duOiBib29sZWFuID0gZmFsc2UpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBncm93ID0gKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNWYWxpZCB8fCAhdGhpcy5wbGFudCB8fCAhdGhpcy5wbGFudC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHBsYW50ID0gdGhpcy5wbGFudDtcclxuICAgICAgICAgICAgY29uc3QgcGxhbnROb2RlID0gcGxhbnQubm9kZTtcclxuXHJcbiAgICAgICAgICAgIHBsYW50Tm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmhhc1BsYW50ID0gdHJ1ZTtcclxuICAgICAgICAgICAgdGhpcy5pc0Z1bGx5R3Jvd24gPSBmYWxzZTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4/LnN0b3AoKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChza2lwQW5pbWF0aW9uKSB7XHJcbiAgICAgICAgICAgICAgICBwbGFudE5vZGUuc2V0U2NhbGUodGhpcy5pbml0aWFsUGxhbnRTY2FsZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmlzRnVsbHlHcm93biA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmdyb3d0aFR3ZWVuID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcGxhbnROb2RlLnNldFNjYWxlKDAsIDAsIDApO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5ncm93dGhUd2VlbiA9IHR3ZWVuKHBsYW50Tm9kZSlcclxuICAgICAgICAgICAgICAgIC50byhcclxuICAgICAgICAgICAgICAgICAgICBwbGFudC5ncm93dGhEdXJhdGlvbixcclxuICAgICAgICAgICAgICAgICAgICB7IHNjYWxlOiB0aGlzLmluaXRpYWxQbGFudFNjYWxlLmNsb25lKCkgfSxcclxuICAgICAgICAgICAgICAgICAgICB7IGVhc2luZzogcGxhbnQuZ3Jvd3RoRWFzaW5nIGFzIGFueSB9LFxyXG4gICAgICAgICAgICAgICAgKVxyXG4gICAgICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZ3Jvd3RoVHdlZW4gPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaXNGdWxseUdyb3duID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICAuc3RhcnQoKTtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICBpZiAoc2tpcEdyb3dDb29sZG93bikge1xyXG4gICAgICAgICAgICBpZiAodGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZ3Jvd3RoQ29vbGRvd25DYWxsYmFjayA9IG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGdyb3coKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ncm93dGhDb29sZG93bkNhbGxiYWNrID0gZ3JvdztcclxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZShncm93LCB0aGlzLnBsYW50Py5ncm93dGhDb29sZG93biA/PyAwKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGdyb3d0aENvb2xkb3duQ2FsbGJhY2s6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgRmluaXNoUGxheWVySGFydmVzdCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5hY3RpdmVIYXJ2ZXN0Q29sbGVjdG9yPy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuYWN0aXZlSGFydmVzdENvbGxlY3Rvci5FbmRIYXJ2ZXN0KCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmFjdGl2ZUhhcnZlc3RDb2xsZWN0b3IgPSBudWxsO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgTGF1bmNoRmx5aW5nUGxhbnQoXHJcbiAgICAgICAgY29sbGVjdG9yOiBDb2xsZWN0b3IsXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFsncGxhbnRUeXBlJ10sXHJcbiAgICAgICAgcmVzZXJ2ZWRBbW91bnQ6IG51bWJlcixcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHRhcmdldFBvaW50ID0gY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludDtcclxuXHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70ZHRgiDQvdCw0YHRgtGA0L7QtdC9INC90LXQv9GA0LDQstC40LvRjNC90L4sINC/0LXRgNC10LTQsNGR0Lwg0YDQtdGB0YPRgNGBINC90LDQv9GA0Y/QvNGD0Y4uXHJcbiAgICAgICAgaWYgKCF0YXJnZXRQb2ludCB8fCAhdGFyZ2V0UG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLkRlbGl2ZXJQbGFudChjb2xsZWN0b3IsIHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzdGFydFBvaW50ID1cclxuICAgICAgICAgICAgdGhpcy5mbGlnaHRTdGFydFBvaW50ICYmIHRoaXMuZmxpZ2h0U3RhcnRQb2ludC5pc1ZhbGlkXHJcbiAgICAgICAgICAgICAgICA/IHRoaXMuZmxpZ2h0U3RhcnRQb2ludFxyXG4gICAgICAgICAgICAgICAgOiB0aGlzLnBsYW50Py5ub2RlO1xyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzdGFydFBvaW50IHx8ICFzdGFydFBvaW50LmlzVmFsaWQgfHwgIXNjZW5lKSB7XHJcbiAgICAgICAgICAgIHRoaXMuRGVsaXZlclBsYW50KGNvbGxlY3RvciwgcGxhbnRUeXBlLCByZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0L7Qu9GD0YfQsNC10Lwg0L7QsdGK0LXQutGCINC40Lcg0L/Rg9C70LAuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gT2JqZWN0UG9vbC5JbnN0YW5jZT8uRGVxdWV1ZSh0aGlzLmZseWluZ1BsYW50VHlwZSk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dhcmRlbkJlZDog0L3QtSDRg9C00LDQu9C+0YHRjCDQv9C+0LvRg9GH0LjRgtGMIEZseWluZ09iamVjdCDQuNC3INC/0YPQu9CwJyk7XHJcbiAgICAgICAgICAgIHRoaXMuRGVsaXZlclBsYW50KGNvbGxlY3RvciwgcGxhbnRUeXBlLCByZXNlcnZlZEFtb3VudCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgLy8g0J/QtdGA0LXQvNC10YnQsNC10Lwg0L7QsdGK0LXQutGCINC40Lcg0L/Rg9C70LAg0LIg0YHRhtC10L3Rgy5cclxuICAgICAgICBmbHlpbmdOb2RlLnNldFBhcmVudChzY2VuZSk7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRXb3JsZFBvc2l0aW9uKHN0YXJ0UG9pbnQud29ybGRQb3NpdGlvbik7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5hY3RpdmUgPSB0cnVlO1xyXG5cclxuICAgICAgICBjb2xsZWN0b3IuU3RhcnRQcm9jZXNzaW5nKCk7XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5zdGFydEZsaWdodChzdGFydFBvaW50LCB0YXJnZXRQb2ludCwgKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoIWNvbGxlY3Rvci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkRlbGl2ZXJQbGFudChjb2xsZWN0b3IsIHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgICAgICB9IGZpbmFsbHkge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLkVuZFByb2Nlc3NpbmcoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgRGVsaXZlclBsYW50KFxyXG4gICAgICAgIGNvbGxlY3RvcjogQ29sbGVjdG9yLFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRbJ3BsYW50VHlwZSddLFxyXG4gICAgICAgIHJlc2VydmVkQW1vdW50OiBudW1iZXIsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWNvbGxlY3Rvci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgaWYgKHJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICAgICAgY29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHJlc2VydmVkQW1vdW50KTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICBjb2xsZWN0b3IuQ29sbGVjdFJlc2VydmVkKHBsYW50VHlwZSwgcmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGNvbGxlY3Rvci5Db2xsZWN0KHBsYW50VHlwZSwgMSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgUmVsZWFzZVBlbmRpbmdSZXNlcnZhdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5yZXNlcnZlZENvbGxlY3Rvcj8uaXNWYWxpZCAmJiB0aGlzLnJlc2VydmVkQW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICB0aGlzLnJlc2VydmVkQ29sbGVjdG9yLlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KHRoaXMucmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZENvbGxlY3RvciA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZEFtb3VudCA9IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIEVuYWJsZUJ1c2hMb2NrKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICghdGhpcy5idXNoTW9kZWwgfHwgIXRoaXMuYnVzaE1vZGVsLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignR2FyZGVuQmVkOiDQvNC+0LTQtdC70Ywg0LfQsNGA0L7RgdC70LXQuSDQvdC1INC90LDQt9C90LDRh9C10L3QsCcpO1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJ1c2hNb2RlbC5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgIHRoaXMuaGFzQnVzaGVzID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBSZW1vdmVCdXNoTG9jaygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuaGFzQnVzaGVzKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmJ1c2hNb2RlbCAmJiB0aGlzLmJ1c2hNb2RlbC5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuYnVzaE1vZGVsLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5oYXNCdXNoZXMgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgLy8g0KHQvtC+0LHRidCw0LXQvCBGaWVsZCwg0YfRgtC+INCz0YDRj9C00LrQsCDRgNCw0YHRh9C40YnQtdC90LAuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChHYXJkZW5CZWQuRVZFTlRfQlVTSF9SRU1PVkVELCB0aGlzKTtcclxuICAgIH1cclxufVxyXG4iLCIvLyBBVVRPLUdFTkVSQVRFRCBmcm9tIHBhY2thZ2VzL3Nkay9zcmMvIOKAlCBkbyBub3QgZWRpdCBoZXJlLlxuLy8gU291cmNlIGFuZCByYXRpb25hbGU6IHBhY2thZ2VzL3Nkay9zY3JpcHRzL2J1aWxkLWNvY29zLm1qc1xuLyoqXG4gKiBgQHBhL3Nka2Ag4oCUIHdoYXQgKipnYW1lIGNvZGUqKiBpbXBvcnRzLlxuICpcbiAqIEdhbWUgZGV2cyBkbyBub3QgaW5zdGFsbCB0aGlzIGZyb20gbnBtOiB0aGUgQ29jb3MgZXh0ZW5zaW9uIHN5bmNzIHRoaXMgcGFja2FnZVxuICogaW50byB0aGUgcHJvamVjdCdzIGBhc3NldHMvcGEtc2RrL2AsIGFuZCB0aGUgZ2FtZSBpbXBvcnRzIGl0IHdpdGggQ29jb3MncyBuYXRpdmVcbiAqIHNjaGVtZTpcbiAqXG4gKiAgICAgaW1wb3J0IHsgcGFGaWVsZCwgUEEgfSBmcm9tICdkYjovL2Fzc2V0cy9wYS1zZGsnXG4gKlxuICogU2VlIGBkb2NzL3N5c3RlbS1kZXNpZ24vMDUtZXh0ZW5zaW9uLm1kYC5cbiAqXG4gKiBUaGlzIGVudHJ5IGRvZXMgTk9UIGltcG9ydCBgbm9kZTpmc2Ag4oCUIGl0IG11c3QgYnVuZGxlIGludG8gdGhlIHdlYiBidWlsZC4gVGhlXG4gKiBOb2RlIHNpZGUgKHJlYWRpbmcgdGhlIHJ1bnRpbWUsIGdlbmVyYXRpbmcgdGhlIHNjaGVtYSkgbGl2ZXMgaW4gYEBwYS9zZGsvbm9kZWAuXG4gKi9cblxuZXhwb3J0IHsgcGFGaWVsZCB9IGZyb20gJy4vZGVjb3JhdG9yJ1xuZXhwb3J0IHR5cGUgeyBQYUZpZWxkT3B0aW9ucyB9IGZyb20gJy4vZGVjb3JhdG9yJ1xuXG5leHBvcnQgeyBQQSB9IGZyb20gJy4vcGEnXG5cbi8qKiBWZXJzaW9uIHBhY2thZ2Ug4oCUIGNo4buXIGR1eSBuaOG6pXQga2hhaSBz4buRLCDEkeG7gyBgbWV0YS5qc29uc2RrVmVyc2lvbmAga2jDtG5nIGLhu4sgaGFyZGNvZGUg4bufIGNsaWVudC4gKi9cbmV4cG9ydCB7IFNES19WRVJTSU9OIH0gZnJvbSAnLi92ZXJzaW9uJ1xuXG5leHBvcnQgeyBGaWVsZFR5cGUsIFBBX1NDSEVNQV9WRVJTSU9OLCBtYWtlRmllbGRJZCwgc2hvcnRVdWlkIH0gZnJvbSAnLi9zY2hlbWEnXG5leHBvcnQgdHlwZSB7XG4gIFBhU2NoZW1hLFxuICBQYUZpZWxkLFxuICBQYVNlY3Rpb24sXG4gIEZpZWxkVGFyZ2V0LFxufSBmcm9tICcuL3NjaGVtYSdcbiIsImltcG9ydCB7XG4gICAgX2RlY29yYXRvcixcbiAgICBFdmVudFRhcmdldCxcbiAgICBDb21wb25lbnQsXG4gICAgTm9kZSxcbiAgICBFbnVtLFxuICAgIFVJT3BhY2l0eSxcbiAgICBVSVRyYW5zZm9ybSxcbiAgICBFdmVudFRvdWNoLFxuICAgIFZlYzMsXG4gICAgVmVjMixcbiAgICBTaXplLFxuICAgIENDSW50ZWdlcixcbiAgICBJbnB1dCxcbn0gZnJvbSAnY2MnO1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcblxuLyoqXG4gKiDlhajlsYDkuovku7bnm5HlkKzlrp7kvotcbiAqL1xuZXhwb3J0IGNvbnN0IGluc3RhbmNlID0gbmV3IEV2ZW50VGFyZ2V0KCk7XG5cbmV4cG9ydCBjb25zdCBTRVRfSk9ZU1RJQ0tfVFlQRSA9ICdTRVRfSk9ZU1RJQ0tfVFlQRSc7XG5cbi8qKlxuICog5pa55ZCR57G75Z6LXG4gKi9cbmV4cG9ydCBlbnVtIERpcmVjdGlvblR5cGUge1xuICAgIEZPVVIsXG4gICAgRUlHSFQsXG4gICAgQUxMLFxufVxuXG4vKipcbiAqIOmAn+W6puexu+Wei1xuICovXG5leHBvcnQgZW51bSBTcGVlZFR5cGUge1xuICAgIFNUT1AsXG4gICAgTk9STUFMLFxuICAgIEZBU1QsXG59XG5cbi8qKlxuICog5pGH5p2G57G75Z6LXG4gKi9cbmV4cG9ydCBlbnVtIEpveXN0aWNrVHlwZSB7XG4gICAgRklYRUQsXG4gICAgRk9MTE9XLFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIEpveXN0aWNrRGF0YVR5cGUge1xuICAgIHNwZWVkVHlwZTogU3BlZWRUeXBlO1xuICAgIC8qKlxuICAgICAqIOenu+WKqOWQkemHj1xuICAgICAqL1xuICAgIG1vdmVWZWM6IFZlYzM7XG59XG5cbi8qKlxuICog5pGH5p2G57G7XG4gKi9cbkBjY2NsYXNzKCdKb3lzdGljaycpXG5leHBvcnQgY2xhc3MgSm95c3RpY2sgZXh0ZW5kcyBDb21wb25lbnQge1xuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIHR5cGU6IE5vZGUsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnRG90JyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuaTjee6teeCuScsXG4gICAgfSlcbiAgICBkb3Q6IE5vZGUgfCBudWxsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIHR5cGU6IE5vZGUsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnUmluZycsXG4gICAgICAgIHRvb2x0aXA6ICfmkYfmnYbog4zmma/oioLngrknLFxuICAgIH0pXG4gICAgcmluZzogTm9kZSB8IG51bGwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogTm9kZSxcbiAgICAgICAgZGlzcGxheU5hbWU6ICdKb3lzdGljayBCYWNrZ3JvdW5kJyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuiDjOaZr+iKgueCuScsXG4gICAgfSlcbiAgICBiYWNrZ3JvdW5kOiBOb2RlIHwgbnVsbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBFbnVtKEpveXN0aWNrVHlwZSksXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnVG91Y2ggVHlwZScsXG4gICAgICAgIHRvb2x0aXA6ICfop6bmkbjnsbvlnosnLFxuICAgIH0pXG4gICAgam95c3RpY2tUeXBlID0gSm95c3RpY2tUeXBlLkZJWEVEO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogRW51bShEaXJlY3Rpb25UeXBlKSxcbiAgICAgICAgZGlzcGxheU5hbWU6ICdEaXJlY3Rpb24gVHlwZScsXG4gICAgICAgIHRvb2x0aXA6ICfmlrnlkJHnsbvlnosnLFxuICAgIH0pXG4gICAgZGlyZWN0aW9uVHlwZSA9IERpcmVjdGlvblR5cGUuQUxMO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogVmVjMyxcbiAgICAgICAgdG9vbHRpcDogJ+aRh+adhuaJgOWcqOS9jee9ricsXG4gICAgfSlcbiAgICBfc3RpY2tQb3MgPSBuZXcgVmVjMygpO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogVmVjMixcbiAgICAgICAgdG9vbHRpcDogJ+inpuaRuOS9jee9ricsXG4gICAgfSlcbiAgICBfdG91Y2hMb2NhdGlvbiA9IG5ldyBWZWMyKCk7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBDQ0ludGVnZXIsXG4gICAgICAgIGRpc3BsYXlOYW1lOiAnUmluZyBSYWRpdXMnLFxuICAgICAgICB0b29sdGlwOiAn5Y2K5b6EJyxcbiAgICB9KVxuICAgIHJhZGl1cyA9IDUwO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICBpZiAoIXRoaXMuZG90KSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ0pveXN0aWNrIERvdCBpcyBudWxsIScpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLnJpbmcpIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignSm95c3RpY2sgUmluZyBpcyBudWxsIScpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdWlUcmFuc2Zvcm0gPSB0aGlzLnJpbmcuZ2V0Q29tcG9uZW50KFVJVHJhbnNmb3JtKTtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHRoaXMucmFkaXVzICogMjtcbiAgICAgICAgY29uc3QgcmluZ1NpemUgPSBuZXcgU2l6ZShzaXplLCBzaXplKTtcbiAgICAgICAgdWlUcmFuc2Zvcm0/LnNldENvbnRlbnRTaXplKHJpbmdTaXplKTtcbiAgICAgICAgLy90aGlzLnJpbmcuZ2V0Q2hpbGRCeU5hbWUoJ2JnJykhLmdldENvbXBvbmVudChVSVRyYW5zZm9ybSk/LnNldENvbnRlbnRTaXplKHJpbmdTaXplKTtcbiAgICAgICAgdGhpcy5iYWNrZ3JvdW5kPy5nZXRDb21wb25lbnQoVUlUcmFuc2Zvcm0pPy5zZXRDb250ZW50U2l6ZShyaW5nU2l6ZSk7XG5cbiAgICAgICAgdGhpcy5faW5pdFRvdWNoRXZlbnQoKTtcbiAgICAgICAgLy8gaGlkZSBqb3lzdGljayB3aGVuIGZvbGxvd1xuICAgICAgICBjb25zdCB1aU9wYWNpdHkgPSB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KFVJT3BhY2l0eSk7XG4gICAgICAgIGlmICh0aGlzLmpveXN0aWNrVHlwZSA9PT0gSm95c3RpY2tUeXBlLkZPTExPVyAmJiB1aU9wYWNpdHkpIHtcbiAgICAgICAgICAgIHVpT3BhY2l0eS5vcGFjaXR5ID0gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWQr+eUqOaXtlxuICAgICAqL1xuICAgIG9uRW5hYmxlKCkge1xuICAgICAgICBpbnN0YW5jZS5vbihTRVRfSk9ZU1RJQ0tfVFlQRSwgdGhpcy5fb25TZXRKb3lzdGlja1R5cGUsIHRoaXMpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOemgeeUqOaXtlxuICAgICAqL1xuICAgIG9uRGlzYWJsZSgpIHtcbiAgICAgICAgaW5zdGFuY2Uub2ZmKFNFVF9KT1lTVElDS19UWVBFLCB0aGlzLl9vblNldEpveXN0aWNrVHlwZSwgdGhpcyk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5pS55Y+Y5pGH5p2G57G75Z6LXG4gICAgICogQHBhcmFtIHR5cGVcbiAgICAgKi9cbiAgICBfb25TZXRKb3lzdGlja1R5cGUodHlwZTogSm95c3RpY2tUeXBlKSB7XG4gICAgICAgIHRoaXMuam95c3RpY2tUeXBlID0gdHlwZTtcbiAgICAgICAgY29uc3QgdWlPcGFjaXR5ID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChVSU9wYWNpdHkpO1xuICAgICAgICBpZiAodWlPcGFjaXR5KSB7XG4gICAgICAgICAgICB1aU9wYWNpdHkub3BhY2l0eSA9IHR5cGUgPT09IEpveXN0aWNrVHlwZS5GSVhFRCA/IDI1NSA6IDA7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDliJ3lp4vljJbop6bmkbjkuovku7ZcbiAgICAgKi9cbiAgICBfaW5pdFRvdWNoRXZlbnQoKSB7XG4gICAgICAgIC8vIHNldCB0aGUgc2l6ZSBvZiBqb3lzdGljayBub2RlIHRvIGNvbnRyb2wgc2NhbGVcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy5fdG91Y2hTdGFydEV2ZW50LCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9NT1ZFLCB0aGlzLl90b3VjaE1vdmVFdmVudCwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLl90b3VjaEVuZEV2ZW50LCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9DQU5DRUwsIHRoaXMuX3RvdWNoRW5kRXZlbnQsIHRoaXMpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOinpuaRuOW8gOWni+Wbnuiwg+WHveaVsFxuICAgICAqIEBwYXJhbSBldmVudFxuICAgICAqL1xuICAgIF90b3VjaFN0YXJ0RXZlbnQoZXZlbnQ6IEV2ZW50VG91Y2gpIHtcbiAgICAgICAgaWYgKCF0aGlzLnJpbmcgfHwgIXRoaXMuZG90KSByZXR1cm47XG5cbiAgICAgICAgaW5zdGFuY2UuZW1pdChJbnB1dC5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIGV2ZW50KTtcblxuICAgICAgICBjb25zdCB0b3VjaFBvcyA9IHRoaXMuR2V0TG9jYWxUb3VjaFBvc2l0aW9uKGV2ZW50KTtcblxuICAgICAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrVHlwZS5GSVhFRCkge1xuICAgICAgICAgICAgdGhpcy5fc3RpY2tQb3MgPSB0aGlzLnJpbmcuZ2V0UG9zaXRpb24oKS5jbG9uZSgpO1xuXG4gICAgICAgICAgICBjb25zdCBtb3ZlVmVjID0gdG91Y2hQb3Muc3VidHJhY3QodGhpcy5yaW5nLmdldFBvc2l0aW9uKCkpO1xuICAgICAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBtb3ZlVmVjLmxlbmd0aCgpO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5yYWRpdXMgPiBkaXN0YW5jZSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG1vdmVWZWMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuam95c3RpY2tUeXBlID09PSBKb3lzdGlja1R5cGUuRk9MTE9XKSB7XG4gICAgICAgICAgICB0aGlzLl9zdGlja1BvcyA9IHRvdWNoUG9zLmNsb25lKCk7XG5cbiAgICAgICAgICAgIGNvbnN0IHVpT3BhY2l0eSA9IHRoaXMubm9kZS5nZXRDb21wb25lbnQoVUlPcGFjaXR5KTtcbiAgICAgICAgICAgIGlmICh1aU9wYWNpdHkpIHtcbiAgICAgICAgICAgICAgICB1aU9wYWNpdHkub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy5yaW5nLnNldFBvc2l0aW9uKHRvdWNoUG9zKTtcbiAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG5ldyBWZWMzKCkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6Kem5pG456e75Yqo5Zue6LCD5Ye95pWwXG4gICAgICogQHBhcmFtIGV2ZW50XG4gICAgICovXG4gICAgX3RvdWNoTW92ZUV2ZW50KGV2ZW50OiBFdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICghdGhpcy5kb3QgfHwgIXRoaXMucmluZykgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHRvdWNoUG9zID0gdGhpcy5HZXRMb2NhbFRvdWNoUG9zaXRpb24oZXZlbnQpO1xuXG4gICAgICAgIGNvbnN0IG1vdmVWZWMgPSB0b3VjaFBvcy5zdWJ0cmFjdCh0aGlzLnJpbmcuZ2V0UG9zaXRpb24oKSk7XG4gICAgICAgIGNvbnN0IGRpc3RhbmNlID0gbW92ZVZlYy5sZW5ndGgoKTtcblxuICAgICAgICBsZXQgc3BlZWRUeXBlID0gU3BlZWRUeXBlLk5PUk1BTDtcblxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gdGhpcy5yYWRpdXMpIHtcbiAgICAgICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG1vdmVWZWMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5kb3Quc2V0UG9zaXRpb24obW92ZVZlYy5jbG9uZSgpLm5vcm1hbGl6ZSgpLm11bHRpcGx5U2NhbGFyKHRoaXMucmFkaXVzKSk7XG5cbiAgICAgICAgICAgIHNwZWVkVHlwZSA9IFNwZWVkVHlwZS5GQVNUO1xuICAgICAgICB9XG5cbiAgICAgICAgaW5zdGFuY2UuZW1pdChJbnB1dC5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgZXZlbnQsIHtcbiAgICAgICAgICAgIHNwZWVkVHlwZSxcbiAgICAgICAgICAgIG1vdmVWZWM6IG1vdmVWZWMubm9ybWFsaXplKCksXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOinpuaRuOe7k+adn+Wbnuiwg+WHveaVsFxuICAgICAqIEBwYXJhbSBldmVudFxuICAgICAqL1xuICAgIF90b3VjaEVuZEV2ZW50KGV2ZW50OiBFdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICghdGhpcy5kb3QgfHwgIXRoaXMucmluZykgcmV0dXJuO1xuXG4gICAgICAgIHRoaXMuZG90LnNldFBvc2l0aW9uKG5ldyBWZWMzKCkpO1xuICAgICAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrVHlwZS5GT0xMT1cpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5nZXRDb21wb25lbnQoVUlPcGFjaXR5KSEub3BhY2l0eSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpbnN0YW5jZS5lbWl0KElucHV0LkV2ZW50VHlwZS5UT1VDSF9FTkQsIGV2ZW50LCB7XG4gICAgICAgICAgICBzcGVlZFR5cGU6IFNwZWVkVHlwZS5TVE9QLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIEdldExvY2FsVG91Y2hQb3NpdGlvbihldmVudDogRXZlbnRUb3VjaCk6IFZlYzMge1xuICAgICAgICBjb25zdCBsb2NhdGlvbiA9IGV2ZW50LmdldFVJTG9jYXRpb24oKTtcblxuICAgICAgICBjb25zdCBwYXJlbnQgPSB0aGlzLnJpbmc/LnBhcmVudDtcbiAgICAgICAgY29uc3QgdWlUcmFuc2Zvcm0gPSBwYXJlbnQ/LmdldENvbXBvbmVudChVSVRyYW5zZm9ybSk7XG5cbiAgICAgICAgaWYgKCF1aVRyYW5zZm9ybSkge1xuICAgICAgICAgICAgcmV0dXJuIG5ldyBWZWMzKGxvY2F0aW9uLngsIGxvY2F0aW9uLnksIDApO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHVpVHJhbnNmb3JtLmNvbnZlcnRUb05vZGVTcGFjZUFSKG5ldyBWZWMzKGxvY2F0aW9uLngsIGxvY2F0aW9uLnksIDApKTtcbiAgICB9XG59XG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIElucHV0LCBFdmVudFRvdWNoIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEpveXN0aWNrLCBKb3lzdGlja0RhdGFUeXBlLCBTcGVlZFR5cGUsIGluc3RhbmNlIH0gZnJvbSAnLi9Kb3lzdGljayc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ0pveXN0aWNrSW5wdXQnKVxyXG5leHBvcnQgY2xhc3MgSm95c3RpY2tJbnB1dCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllcixcclxuICAgICAgICB0b29sdGlwOiAn0JjQs9GA0L7Quiwg0LrQvtGC0L7RgNGL0Lwg0YPQv9GA0LDQstC70Y/QtdGCINC00LbQvtC50YHRgtC40LonLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogSm95c3RpY2ssXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0YHQv9C+0LvRjNC30YPQtdC80YvQuSDQtNC20L7QudGB0YLQuNC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgam95c3RpY2s6IEpveXN0aWNrIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIgfHwgIXRoaXMuam95c3RpY2spIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW0pveXN0aWNrSW5wdXRdIFBsYXllciBvciBKb3lzdGljayBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGluc3RhbmNlLm9uKElucHV0LkV2ZW50VHlwZS5UT1VDSF9NT1ZFLCB0aGlzLk9uSm95c3RpY2tNb3ZlLCB0aGlzKTtcclxuXHJcbiAgICAgICAgaW5zdGFuY2Uub24oSW5wdXQuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5PbkpveXN0aWNrRW5kLCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGluc3RhbmNlLm9mZihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgdGhpcy5PbkpveXN0aWNrTW92ZSwgdGhpcyk7XHJcblxyXG4gICAgICAgIGluc3RhbmNlLm9mZihJbnB1dC5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLk9uSm95c3RpY2tFbmQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25Kb3lzdGlja01vdmUoZXZlbnQ6IEV2ZW50VG91Y2gsIGRhdGE6IEpveXN0aWNrRGF0YVR5cGUpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkIHx8ICFkYXRhPy5tb3ZlVmVjKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxheWVyLm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbihkYXRhLm1vdmVWZWMueCwgZGF0YS5tb3ZlVmVjLnkpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25Kb3lzdGlja0VuZCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyIHx8ICF0aGlzLnBsYXllci5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucGxheWVyLm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbigwLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIGlucHV0LCBJbnB1dCwgRXZlbnRLZXlib2FyZCwgS2V5Q29kZSB9IGZyb20gJ2NjJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXIgfSBmcm9tICcuLi9QbGF5ZXIvUGxheWVyJztcclxuXHJcbkBjY2NsYXNzKCdLZXlib2FyZElucHV0JylcclxuZXhwb3J0IGNsYXNzIEtleWJvYXJkSW5wdXQgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KFBsYXllcilcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgcHJlc3NlZEtleXMgPSBuZXcgU2V0PEtleUNvZGU+KCk7XHJcblxyXG4gICAgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgaW5wdXQub24oSW5wdXQuRXZlbnRUeXBlLktFWV9ET1dOLCB0aGlzLm9uS2V5RG93biwgdGhpcyk7XHJcblxyXG4gICAgICAgIGlucHV0Lm9uKElucHV0LkV2ZW50VHlwZS5LRVlfVVAsIHRoaXMub25LZXlVcCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIGlucHV0Lm9mZihJbnB1dC5FdmVudFR5cGUuS0VZX0RPV04sIHRoaXMub25LZXlEb3duLCB0aGlzKTtcclxuXHJcbiAgICAgICAgaW5wdXQub2ZmKElucHV0LkV2ZW50VHlwZS5LRVlfVVAsIHRoaXMub25LZXlVcCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuY2xlYXIoKTtcclxuICAgICAgICB0aGlzLnNlbmREaXJlY3Rpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uS2V5RG93bihldmVudDogRXZlbnRLZXlib2FyZCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuYWRkKGV2ZW50LmtleUNvZGUpO1xyXG4gICAgICAgIHRoaXMuc2VuZERpcmVjdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25LZXlVcChldmVudDogRXZlbnRLZXlib2FyZCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMucHJlc3NlZEtleXMuZGVsZXRlKGV2ZW50LmtleUNvZGUpO1xyXG4gICAgICAgIHRoaXMuc2VuZERpcmVjdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgc2VuZERpcmVjdGlvbigpOiB2b2lkIHtcclxuICAgICAgICBsZXQgeCA9IDA7XHJcbiAgICAgICAgbGV0IHogPSAwO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfQSkpIHggLT0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfRCkpIHggKz0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfVykpIHogKz0gMTtcclxuICAgICAgICBpZiAodGhpcy5wcmVzc2VkS2V5cy5oYXMoS2V5Q29kZS5LRVlfUykpIHogLT0gMTtcclxuXHJcbiAgICAgICAgdGhpcy5wbGF5ZXI/Lm1vdmVtZW50Q29tcG9uZW50LnNldERpcmVjdGlvbih4LCB6KTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIGluc3RhbnRpYXRlLCBOb2RlIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgRmx5aW5nT2JqZWN0IH0gZnJvbSAnLi4vR2FtZXBsYXkvTGV2ZWwvRmx5aW5nT2JqZWN0JztcclxuaW1wb3J0IHsgUG9vbEl0ZW1EYXRhIH0gZnJvbSAnLi9Qb29sSXRlbURhdGEnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ09iamVjdFBvb2wnKVxyXG5leHBvcnQgY2xhc3MgT2JqZWN0UG9vbCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBwdWJsaWMgc3RhdGljIEluc3RhbmNlOiBPYmplY3RQb29sIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBbUG9vbEl0ZW1EYXRhXSxcclxuICAgICAgICB0b29sdGlwOiAn0J3QsNGB0YLRgNC+0LnQutC4INC+0LHRitC10LrRgtC+0LIg0LTQu9GPINC/0YPQu9CwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcG9vbEl0ZW1zOiBQb29sSXRlbURhdGFbXSA9IFtdO1xyXG5cclxuICAgIHByaXZhdGUgcG9vbHM6IE1hcDxQb29sSXRlbVR5cGUsIEZseWluZ09iamVjdFtdPiA9IG5ldyBNYXAoKTtcclxuXHJcbiAgICBwcml2YXRlIHBvb2xEYXRhOiBNYXA8UG9vbEl0ZW1UeXBlLCBQb29sSXRlbURhdGE+ID0gbmV3IE1hcCgpO1xyXG5cclxuICAgIHByaXZhdGUgaXNJbml0aWFsaXplZCA9IGZhbHNlO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKE9iamVjdFBvb2wuSW5zdGFuY2UgJiYgT2JqZWN0UG9vbC5JbnN0YW5jZSAhPT0gdGhpcykge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ1tPYmplY3RQb29sXSBBbm90aGVyIGluc3RhbmNlIGFscmVhZHkgZXhpc3RzIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBPYmplY3RQb29sLkluc3RhbmNlID0gdGhpcztcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCY0L3QuNGG0LjQsNC70LjQt9C40YDRg9C10YIg0L7Rh9C10YDQtdC00Lgg0Lgg0YHQvtC30LTQsNGR0YIg0L3QsNGH0LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC+0LHRitC10LrRgtC+0LIuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBJbml0KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmlzSW5pdGlhbGl6ZWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdbT2JqZWN0UG9vbF0gQWxyZWFkeSBpbml0aWFsaXplZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBpdGVtIG9mIHRoaXMucG9vbEl0ZW1zKSB7XHJcbiAgICAgICAgICAgIGlmICghaXRlbS5PYmplY3RQcmVmYWIpIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgYFtPYmplY3RQb29sXSBQcmVmYWIgaXMgbm90IGFzc2lnbmVkIGZvciB0eXBlICR7UG9vbEl0ZW1UeXBlW2l0ZW0uVHlwZV19IWAsXHJcbiAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLnBvb2xzLmhhcyhpdGVtLlR5cGUpKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYFtPYmplY3RQb29sXSBEdXBsaWNhdGUgcG9vbCB0eXBlOiAke1Bvb2xJdGVtVHlwZVtpdGVtLlR5cGVdfSFgKTtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLnBvb2xzLnNldChpdGVtLlR5cGUsIFtdKTtcclxuICAgICAgICAgICAgdGhpcy5wb29sRGF0YS5zZXQoaXRlbS5UeXBlLCBpdGVtKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGFtb3VudCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoaXRlbS5Jbml0aWFsaXphdGlvbkFtb3VudCkpO1xyXG5cclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbW91bnQ7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gdGhpcy5DcmVhdGVPYmplY3QoaXRlbS5UeXBlKTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5FbnF1ZXVlKGl0ZW0uVHlwZSwgZmx5aW5nT2JqZWN0KTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coJ1tPYmplY3RQb29sXSBJbml0aWFsaXplZCEnKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0L7Qu9GD0YfQsNC10YIg0L7QsdGK0LXQutGCINC40Lcg0L7Rh9C10YDQtdC00LguXHJcbiAgICAgKiDQldGB0LvQuCDQvtGH0LXRgNC10LTRjCDQv9GD0YHRgtCwLCDRgdC+0LfQtNCw0ZHRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgi5cclxuICAgICAqL1xyXG4gICAgcHVibGljIERlcXVldWUodHlwZTogUG9vbEl0ZW1UeXBlKTogRmx5aW5nT2JqZWN0IHwgbnVsbCB7XHJcbiAgICAgICAgY29uc3QgcG9vbCA9IHRoaXMucG9vbHMuZ2V0KHR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIXBvb2wpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIFBvb2wgZm9yIHR5cGUgJHtQb29sSXRlbVR5cGVbdHlwZV19IGRvZXMgbm90IGV4aXN0IWApO1xyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHdoaWxlIChwb29sLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gcG9vbC5zaGlmdCgpITtcclxuXHJcbiAgICAgICAgICAgIGlmIChmbHlpbmdPYmplY3QuaXNWYWxpZCAmJiBmbHlpbmdPYmplY3Qubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gZmx5aW5nT2JqZWN0O1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gdGhpcy5DcmVhdGVPYmplY3QodHlwZSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktC+0LfQstGA0LDRidCw0LXRgiDQvtCx0YrQtdC60YIg0LIg0YHQvtC+0YLQstC10YLRgdGC0LLRg9GO0YnRg9GOINC+0YfQtdGA0LXQtNGMLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgRW5xdWV1ZSh0eXBlOiBQb29sSXRlbVR5cGUsIGZseWluZ09iamVjdDogRmx5aW5nT2JqZWN0KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcG9vbCA9IHRoaXMucG9vbHMuZ2V0KHR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIXBvb2wpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIFBvb2wgZm9yIHR5cGUgJHtQb29sSXRlbVR5cGVbdHlwZV19IGRvZXMgbm90IGV4aXN0IWApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdC5pc1ZhbGlkIHx8ICFmbHlpbmdPYmplY3Qubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIGZseWluZ09iamVjdC5ub2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG5cclxuICAgICAgICBpZiAocG9vbC5zb21lKChpdGVtKSA9PiBpdGVtID09PSBmbHlpbmdPYmplY3QpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHBvb2wucHVzaChmbHlpbmdPYmplY3QpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQvtC30LTQsNGR0YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YPQutCw0LfQsNC90L3QvtCz0L4g0YLQuNC/0LAuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgQ3JlYXRlT2JqZWN0KHR5cGU6IFBvb2xJdGVtVHlwZSk6IEZseWluZ09iamVjdCB8IG51bGwge1xyXG4gICAgICAgIGNvbnN0IGRhdGEgPSB0aGlzLnBvb2xEYXRhLmdldCh0eXBlKTtcclxuXHJcbiAgICAgICAgaWYgKCFkYXRhPy5PYmplY3RQcmVmYWIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgW09iamVjdFBvb2xdIENhbm5vdCBjcmVhdGUgb2JqZWN0IGZvciB0eXBlICR7UG9vbEl0ZW1UeXBlW3R5cGVdfSFgKTtcclxuICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBub2RlID0gaW5zdGFudGlhdGUoZGF0YS5PYmplY3RQcmVmYWIpO1xyXG5cclxuICAgICAgICBub2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xyXG4gICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IG5vZGUuZ2V0Q29tcG9uZW50KEZseWluZ09iamVjdCk7XHJcblxyXG4gICAgICAgIGlmICghZmx5aW5nT2JqZWN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICBgW09iamVjdFBvb2xdIFByZWZhYiBmb3IgdHlwZSAke1Bvb2xJdGVtVHlwZVt0eXBlXX0gZG9lcyBub3QgY29udGFpbiBGbHlpbmdPYmplY3QgY29tcG9uZW50IWAsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGZseWluZ09iamVjdC5TZXRQb29sUmV0dXJuQ2FsbGJhY2soKG9iamVjdCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLkVucXVldWUodHlwZSwgb2JqZWN0KTtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGZseWluZ09iamVjdDtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChPYmplY3RQb29sLkluc3RhbmNlID09PSB0aGlzKSB7XHJcbiAgICAgICAgICAgIE9iamVjdFBvb2wuSW5zdGFuY2UgPSBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG4iLCIvLyBBVVRPLUdFTkVSQVRFRCBmcm9tIHBhY2thZ2VzL3Nkay9zcmMvIOKAlCBkbyBub3QgZWRpdCBoZXJlLlxuLy8gU291cmNlIGFuZCByYXRpb25hbGU6IHBhY2thZ2VzL3Nkay9zY3JpcHRzL2J1aWxkLWNvY29zLm1qc1xuLyoqXG4gKiBgUEEuKmAg4oCUIHRoZSBBUEkgeW91ciBnYW1lIGNvZGUgY2FsbHMuXG4gKlxuICogVGhlIHJlYWwgaW1wbGVtZW50YXRpb24gbGl2ZXMgaW4gYHJ1bnRpbWUvcGEtcnVudGltZS5qc2AsIHdoaWNoIGlzIGVtYmVkZGVkIGluXG4gKiB0aGUgcGxheWFibGUgYW5kIGFzc2lnbnMgYHdpbmRvdy5QQWAgYmVmb3JlIHlvdXIgZ2FtZSdzIGVudHJ5IHJ1bnMuIFRoaXMgbW9kdWxlXG4gKiBpcyBvbmx5IGEgdGhpbiwgdHlwZWQgZmFjYWRlOiBpdCBmb3J3YXJkcyB0byBgd2luZG93LlBBYCB3aGVuIHByZXNlbnQsIGFuZFxuICogZGVncmFkZXMgdG8gc2FmZSBuby1vcHMgd2hlbiBpdCBpcyBub3QuXG4gKlxuICogV2h5IGJvdGggZXhpc3Q6IGEgZ2FtZSBydW5uaW5nIG91dHNpZGUgYSBwbGF5YWJsZSAoaW4gdGhlIENvY29zIEVkaXRvciwgb3IgYXMgYVxuICogcGxhaW4gd2ViIGJ1aWxkKSBoYXMgbm8gYHdpbmRvdy5QQWAuIEEgY2FsbCBsaWtlIGBQQS5jdGFDbGljaygpYCB0aGVyZSBtdXN0IG5vdFxuICogdGhyb3cg4oCUIG90aGVyd2lzZSBhIHNpbmdsZSBgQHBhRmllbGRgIHdvdWxkIG1ha2UgdGhlIGdhbWUgdW5wbGF5YWJsZSBvdXRzaWRlIHRoZVxuICogcGxhdGZvcm0sIHdoaWNoIGlzIGV4YWN0bHkgd2hhdCB0aGUgZGVzaWduIHByb21pc2VzIG5ldmVyIGhhcHBlbnMuXG4gKlxuICogV2hpY2ggbGlmZWN5Y2xlIGNhbGxzIGFyZSByZXF1aXJlZDpcbiAqXG4gKiB8IENhbGwgfCBEaXJlY3Rpb24gfCBSZXF1aXJlZD8gfFxuICogfC0tLXwtLS18LS0tfFxuICogfCBgUEEuZ2FtZUVuZCgpYCB8IGdhbWUg4oaSIG5ldHdvcmsgfCBSZXF1aXJlZCBvbiBuZXR3b3JrcyB0aGF0IGhhdmUgYW4gXCJlbmRcIiBzaWduYWwgKE1pbnRlZ3JhbCwgQmlnbywgVnVuZ2xlKTogY2FsbCBpdCB3aGVuIGEgcm91bmQgZW5kcywgb3IgdGhlIG5ldHdvcmsgbmV2ZXIgcmVjb3JkcyB0aGUgZW5kLiBBIG5vLW9wIGV2ZXJ5d2hlcmUgZWxzZS4gfFxuICogfCBgUEEuZ2FtZVJldHJ5KClgIHwgZ2FtZSDihpIgbmV0d29yayB8IE9wdGlvbmFsOiBvbmx5IGlmIHlvdXIgZ2FtZSBvZmZlcnMgYSByZXBsYXkgKE1pbnRlZ3JhbCkuIHxcbiAqIHwgYFBBLmdhbWVTdGFydChjYilgIHwgbmV0d29yayDihpIgZ2FtZSB8IE9wdGlvbmFsOiByZWdpc3RlciBvbmx5IGlmIHlvdSByZWFjdCB0byB0aGUgcGxheWFibGUgc3RhcnRpbmcuIHxcbiAqIHwgYFBBLmdhbWVDbG9zZShjYilgIHwgbmV0d29yayDihpIgZ2FtZSB8IE9wdGlvbmFsOiByZWdpc3RlcnMgYSBjbGVhbnVwIGNhbGxiYWNrLiBJdCBkb2VzIE5PVCBlbmQgdGhlIGFkLiB8XG4gKlxuICogYHJlYWR5YCBoYXMgbm8gQVBJOiB0aGUgcnVudGltZSByZXBvcnRzIGl0IGF1dG9tYXRpY2FsbHkgYWZ0ZXIgdGhlIGZpcnN0IHNjZW5lXG4gKiBsYXVuY2hlcy5cbiAqL1xuXG4vKipcbiAqIExvZyBzaWduYXR1cmUgZm9yIHRoaXMgcGxhdGZvcm0sIGtlcHQgaW4gb25lIHBsYWNlIHNvIGV2ZXJ5IGxpbmUgdGhlIFNESyBwcmludHNcbiAqIGlzIGlkZW50aWZpYWJsZSBpbiB0aGUgY29uc29sZS4gUmVicmFuZCBoZXJlLlxuICovXG5jb25zdCBTSUdOQVRVUkUgPSAnW0Fkc0NyYWZ0XSdcblxuLyoqIFByaW50IGEgbGluZSB0YWdnZWQgd2l0aCB0aGUgcGxhdGZvcm0gc2lnbmF0dXJlLiAqL1xuY29uc3QgbG9nID0gKG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQgPT4ge1xuICBjb25zb2xlLmxvZyhTSUdOQVRVUkUgKyAnICcgKyBtZXNzYWdlKVxufVxuXG50eXBlIENoYW5uZWxJZCA9IHN0cmluZ1xuXG5pbnRlcmZhY2UgUGFHbG9iYWwge1xuICBjaGFubmVsOiBDaGFubmVsSWRcbiAgZ2V0PFQ+KGZpZWxkSWQ6IHN0cmluZywgZmFsbGJhY2s6IFQpOiBUXG4gIGN0YUNsaWNrKCk6IHZvaWRcbiAgZ2FtZUVuZCgpOiB2b2lkXG4gIGdhbWVSZXRyeSgpOiB2b2lkXG4gIGdhbWVTdGFydChjYjogKCkgPT4gdm9pZCk6IHZvaWRcbiAgZ2FtZUNsb3NlKGNiOiAoKSA9PiB2b2lkKTogdm9pZFxufVxuXG5jb25zdCB3ID0gKCk6IFBhcnRpYWw8UGFHbG9iYWw+ICYgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPT5cbiAgKGdsb2JhbFRoaXMgYXMgeyBQQT86IFBhcnRpYWw8UGFHbG9iYWw+IH0pLlBBID8/IHt9XG5cbmV4cG9ydCBjb25zdCBQQSA9IHtcbiAgLyoqIGAnVW5pdHknIHwgJ0dvb2dsZScgfCDigKZgLiBPdXRzaWRlIGEgcGxheWFibGUgaXQgcmV0dXJucyBgJ25vbmUnYC4gKi9cbiAgZ2V0IGNoYW5uZWwoKTogQ2hhbm5lbElkIHtcbiAgICByZXR1cm4gKHcoKS5jaGFubmVsIGFzIENoYW5uZWxJZCkgPz8gJ25vbmUnXG4gIH0sXG5cbiAgLyoqIFJlYWQgY29uZmlnIGRpcmVjdGx5LiBPdXRzaWRlIGEgcGxheWFibGUgaXQgYWx3YXlzIHJldHVybnMgYGZhbGxiYWNrYC4gKi9cbiAgZ2V0PFQ+KGZpZWxkSWQ6IHN0cmluZywgZmFsbGJhY2s6IFQpOiBUIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgcmV0dXJuIHR5cGVvZiBnLmdldCA9PT0gJ2Z1bmN0aW9uJyA/IGcuZ2V0KGZpZWxkSWQsIGZhbGxiYWNrKSA6IGZhbGxiYWNrXG4gIH0sXG5cbiAgLyoqXG4gICAqIFRyaWdnZXIgdGhlIGN1cnJlbnQgbmV0d29yaydzIENUQS5cbiAgICpcbiAgICogUmVwbGFjZXMgdGhlIHBlci1uZXR3b3JrIGByZWRpcmVjdFN0b3JlKClgIHRoYXQgZWFjaCBuZXR3b3JrIHVzZWQgdG8gZGVmaW5lIGluXG4gICAqIGl0cyBgaW5qZWN0T3B0aW9uc2A6IHRoZSBnYW1lIGNhbGxzIG9uZSBmdW5jdGlvbiwgYW5kIHRoZSBTREsgbWFwcyBpdCBieVxuICAgKiBgUEEuY2hhbm5lbGAuIFRoZSBtYXBwaW5nIGxpdmVzIGluIGBwYWNrYWdlcy9jaGFubmVsc2AuXG4gICAqL1xuICBjdGFDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgaWYgKHR5cGVvZiBnLmN0YUNsaWNrID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBnLmN0YUNsaWNrKClcbiAgICAgIGxvZygnU3VjY2Vzc2Z1bGx5IHJlZGlyZWN0IHRvIHN0b3JlJylcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlcG9ydCB0aGF0IGEgcm91bmQgZW5kZWQgKHdpbiBvciBsb3NlKS5cbiAgICpcbiAgICogVGhlIHJ1bnRpbWUgY2Fubm90IGRldGVjdCB0aGlzIOKAlCBvbmx5IHlvdXIgZ2FtZSBrbm93cyB3aGVuIGEgcm91bmQgaXMgb3ZlciDigJRcbiAgICogc28gKip5b3VyIGdhbWUgbXVzdCBjYWxsIGl0KiouIE9ubHkgbmV0d29ya3MgdGhhdCBkZWNsYXJlIGFuIGVuZCBzaWduYWwgcmVhY3Q6XG4gICAqIE1pbnRlZ3JhbCAoYHdpbmRvdy5nYW1lRW5kYCksIEJpZ28gKGBCR1lfTVJBSUQuZ2FtZUVuZGApLCBWdW5nbGVcbiAgICogKGBwYXJlbnQucG9zdE1lc3NhZ2UoXCJjb21wbGV0ZVwiKWApLiBPbiB0aG9zZSwgc2tpcHBpbmcgdGhpcyBjYWxsIG1lYW5zIHRoZVxuICAgKiBuZXR3b3JrIG5ldmVyIHJlY29yZHMgdGhlIGVuZC4gT24gZXZlcnkgb3RoZXIgbmV0d29yayBpdCBpcyBhIHNhZmUgbm8tb3AuXG4gICAqXG4gICAqIE5vIGFyZ3VtZW50czogdGhlIG5ldHdvcmtzIGRvIG5vdCB1c2UgYSB3aW4vbG9zZSByZXN1bHQuXG4gICAqL1xuICBnYW1lRW5kKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB3KClcbiAgICBpZiAodHlwZW9mIGcuZ2FtZUVuZCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZy5nYW1lRW5kKClcbiAgICAgIGxvZygnZ2FtZUVuZCBzZW50OiByb3VuZCBvdmVyJylcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlcG9ydCB0aGF0IHRoZSBwbGF5ZXIgY2hvc2UgdG8gcmVwbGF5LlxuICAgKlxuICAgKiBTYW1lIG1lY2hhbmlzbSBhcyBgUEEuZ2FtZUVuZCgpYDogaXQgb25seSBkb2VzIHNvbWV0aGluZyBvbiBuZXR3b3JrcyB0aGF0XG4gICAqIGRlY2xhcmUgYSByZXRyeSBzaWduYWwgKE1pbnRlZ3JhbCkuIEEgbm8tb3AgZXZlcnl3aGVyZSBlbHNlLiBPcHRpb25hbCDigJQgb25seVxuICAgKiBjYWxsIGl0IGlmIHlvdXIgZ2FtZSBhY3R1YWxseSBvZmZlcnMgYSByZXBsYXkuXG4gICAqL1xuICBnYW1lUmV0cnkoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHcoKVxuICAgIGlmICh0eXBlb2YgZy5nYW1lUmV0cnkgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGcuZ2FtZVJldHJ5KClcbiAgICAgIGxvZygnZ2FtZVJldHJ5IHNlbnQ6IHJlcGxheScpXG4gICAgfVxuICB9LFxuXG4gIC8qKlxuICAgKiBSZWdpc3RlciBhIGNhbGxiYWNrIGZvciB3aGVuIHRoZSBuZXR3b3JrIHRlbGxzIHRoZSBwbGF5YWJsZSBpdCBoYXMgc3RhcnRlZFxuICAgKiAobmV0d29yayDihpIgZ2FtZTsgTWludGVncmFsIGNhbGxzIGB3aW5kb3cuZ2FtZVN0YXJ0YCkuXG4gICAqXG4gICAqIFRoaXMgaXMgTk9UIHRoZSBnbG9iYWwgYHdpbmRvdy5nYW1lU3RhcnRgIGl0c2VsZiDigJQgaXQgaXMgd2hlcmUgeW91ciBnYW1lIGhvb2tzXG4gICAqIGl0cyBvd24gbG9naWMgKHN0YXJ0IGEgdGltZXIsIHBsYXkgbXVzaWMpLiBJZiB0aGUgbmV0d29yayBmaXJlZCBiZWZvcmUgeW91XG4gICAqIHJlZ2lzdGVyZWQsIHRoZSBjYWxsYmFjayBydW5zIGltbWVkaWF0ZWx5IG9uIHJlZ2lzdHJhdGlvbi4gT3V0c2lkZSBhIHBsYXlhYmxlLFxuICAgKiBvciBvbiBuZXR3b3JrcyB3aXRob3V0IHRoaXMgc2lnbmFsLCB0aGUgY2FsbGJhY2sgbmV2ZXIgcnVucyDigJQgcmVnaXN0ZXJpbmcgaXNcbiAgICogc3RpbGwgc2FmZS5cbiAgICovXG4gIGdhbWVTdGFydChjYjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB3KClcbiAgICBpZiAodHlwZW9mIGcuZ2FtZVN0YXJ0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBnLmdhbWVTdGFydCgoKSA9PiB7XG4gICAgICAgIGxvZygnZ2FtZVN0YXJ0IHJlY2VpdmVkOiBwbGF5YWJsZSBzdGFydGVkJylcbiAgICAgICAgY2IoKVxuICAgICAgfSlcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFJlZ2lzdGVyIGEgY2FsbGJhY2sgZm9yIHdoZW4gdGhlIG5ldHdvcmsgdGVsbHMgdGhlIHBsYXlhYmxlIGl0IGlzIGNsb3NpbmdcbiAgICogKG5ldHdvcmsg4oaSIGdhbWU7IE1pbnRlZ3JhbCBjYWxscyBgd2luZG93LmdhbWVDbG9zZWApLlxuICAgKlxuICAgKiBUaGlzIGlzIGEgKipjbGVhbnVwIGhvb2ssIG5vdCBhIHdheSB0byBlbmQgdGhlIGFkKio6IHlvdSBkbyBub3QgY2FsbCBpdCB0b1xuICAgKiBmaW5pc2ggYSByb3VuZCDigJQgdGhlIG5ldHdvcmsgY2FsbHMgaW50byB0aGUgcGxheWFibGUuIFVzZSBpdCBmb3IgdGhpbmdzIHRoZVxuICAgKiBydW50aW1lIGRvZXMgbm90IGFscmVhZHkgaGFuZGxlIChhIGdhbWUtc3BlY2lmaWMgdGltZXIsIGNhbmNlbGluZyBhIHJlcXVlc3QsXG4gICAqIOKApikuIFRoZSBydW50aW1lIGFscmVhZHkgcGF1c2VzIHRoZSBnYW1lIGFuZCBtdXRlcyBhdWRpbyB3aGVuIHRoZSBhZCBpcyBoaWRkZW4sXG4gICAqIHNvIG1vc3QgZ2FtZXMgcmVnaXN0ZXIgbm90aGluZyBoZXJlLlxuICAgKlxuICAgKiBSZWdpc3RlcmluZyBpcyBlbnRpcmVseSBvcHRpb25hbDogbmV2ZXIgcmVnaXN0ZXJpbmcgcnVucyBub3RoaW5nIGV4dHJhIGFuZFxuICAgKiBicmVha3Mgbm90aGluZyDigJQgdGhlIG5ldHdvcmsncyBjbG9zZSBzZXF1ZW5jZSBzdGlsbCBjb21wbGV0ZXMuIE91dHNpZGUgYVxuICAgKiBwbGF5YWJsZSwgb3Igb24gbmV0d29ya3Mgd2l0aG91dCB0aGlzIHNpZ25hbCwgdGhlIGNhbGxiYWNrIG5ldmVyIHJ1bnMuXG4gICAqL1xuICBnYW1lQ2xvc2UoY2I6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdygpXG4gICAgaWYgKHR5cGVvZiBnLmdhbWVDbG9zZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZy5nYW1lQ2xvc2UoKCkgPT4ge1xuICAgICAgICBsb2coJ2dhbWVDbG9zZSByZWNlaXZlZDogcGxheWFibGUgY2xvc2luZycpXG4gICAgICAgIGNiKClcbiAgICAgIH0pXG4gICAgfVxuICB9LFxufVxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBQaHlzaWNzU3lzdGVtIH0gZnJvbSBcImNjXCI7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcyhcIlBoeXNpY3NEZWJ1Z1wiKVxyXG5leHBvcnQgY2xhc3MgUGh5c2ljc0RlYnVnIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICBzdGFydCgpIHtcclxuICAgIGNvbnNvbGUubG9nKFwiM0QgUGh5c2ljcyBlbmFibGVkOlwiLCBQaHlzaWNzU3lzdGVtLmluc3RhbmNlLmVuYWJsZSk7XHJcbiAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgRW51bSB9IGZyb20gJ2NjJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi9QbGFudFR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGFudCcpXHJcbmV4cG9ydCBjbGFzcyBQbGFudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUGxhbnRUeXBlKSxcclxuICAgICAgICB0b29sdGlwOiAn0KLQuNC/INGA0LDRgdGC0LXQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudFR5cGU6IFBsYW50VHlwZSA9IFBsYW50VHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0YDQtdC80Y8g0LLQvtGB0YHRgtCw0L3QvtCy0LvQtdC90LjRjyDRgNCw0YHRgtC10L3QuNGPINCyINGB0LXQutGD0L3QtNCw0YUnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZ3Jvd3RoQ29vbGRvd246IG51bWJlciA9IDU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINCw0L3QuNC80LDRhtC40Lgg0YDQvtGB0YLQsCDQsiDRgdC10LrRg9C90LTQsNGFJyxcclxuICAgICAgICBtaW46IDAuMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGdyb3d0aER1cmF0aW9uOiBudW1iZXIgPSAwLjU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAnRWFzaW5nINCw0L3QuNC80LDRhtC40Lgg0YDQvtGB0YLQsCwg0L3QsNC/0YDQuNC80LXRgCBiYWNrT3V0INC40LvQuCBzaW5lT3V0JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgZ3Jvd3RoRWFzaW5nOiBzdHJpbmcgPSAnYmFja091dCc7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINCw0L3QuNC80LDRhtC40Lgg0YHQsdC+0YDQsCDQsiDRgdC10LrRg9C90LTQsNGFJyxcclxuICAgICAgICBtaW46IDAuMDEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGhhcnZlc3REdXJhdGlvbjogbnVtYmVyID0gMC4yNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICdFYXNpbmcg0LDQvdC40LzQsNGG0LjQuCDRgdCx0L7RgNCwLCDQvdCw0L/RgNC40LzQtdGAIHNpbmVJbicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGhhcnZlc3RFYXNpbmc6IHN0cmluZyA9ICdzaW5lSW4nO1xyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgSVRyaWdnZXJFdmVudCwgQm94Q29sbGlkZXIsIE5vZGUsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBXb3JsZFN0b3JhZ2VWaWV3IH0gZnJvbSAnLi9Xb3JsZFN0b3JhZ2VWaWV3JztcclxuaW1wb3J0IHsgQ2FzaFJlZ2lzdGVyQ29tcG9uZW50IH0gZnJvbSAnLi9DYXNoUmVnaXN0ZXJDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBPYmplY3RQb29sIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9PYmplY3RQb29sJztcclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi4vLi4vT2JqZWN0UG9vbC9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbmludGVyZmFjZSBDb2xsZWN0b3JUcmFuc2ZlclN0YXRlIHtcclxuICAgIHRyYW5zZmVyQWNjdW11bGF0b3I6IG51bWJlcjtcclxuICAgIHJlcXVlc3RQZW5kaW5nOiBib29sZWFuO1xyXG59XHJcblxyXG5AY2NjbGFzcygnUGxhbnRTaG9wQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIFBsYW50U2hvcENvbXBvbmVudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IEVWRU5UX0lURU1fU09MRCA9ICdpdGVtLXNvbGQnO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQbGFudFR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0YDQsNGB0YLQtdC90LjRjywg0LrQvtGC0L7RgNC+0LUg0L/RgNC40L3QuNC80LDQtdGCINC/0YDQuNC70LDQstC+0LonLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudFR5cGU6IFBsYW50VHlwZSA9IFBsYW50VHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQm94Q29sbGlkZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0YDQuNCz0LPQtdGA0L3QsNGPINC30L7QvdCwINC/0YDQuNC70LDQstC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB0cmlnZ2VyQ29sbGlkZXI6IEJveENvbGxpZGVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LDRh9C4INGA0LXRgdGD0YDRgdC+0LIg0LIg0YHQtdC60YPQvdC00YMnLFxyXG4gICAgICAgIG1pbjogMC4xLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGFudHNQZXJTZWNvbmQ6IG51bWJlciA9IDI7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KLQvtGH0LrQsCwg0LrRg9C00LAg0L/RgNC40LvQtdGC0LDRjtGCINGA0LXRgdGD0YDRgdGLINC90LDQtCDQv9GA0LjQu9Cw0LLQutC+0LwnLFxyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZsaWdodFRhcmdldFBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0YDQtdGB0YPRgNGB0LAg0LIg0L/Rg9C70LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdSZXNvdXJjZVR5cGU6IFBvb2xJdGVtVHlwZSA9IFBvb2xJdGVtVHlwZS5GbG93ZXJzO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFdvcmxkU3RvcmFnZVZpZXcgfSlcclxuICAgIHB1YmxpYyBzdG9yYWdlVmlldzogV29ybGRTdG9yYWdlVmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IENhc2hSZWdpc3RlckNvbXBvbmVudCB9KVxyXG4gICAgcHVibGljIGNhc2hSZWdpc3RlcjogQ2FzaFJlZ2lzdGVyQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHVibGljIHN0b3JlZEFtb3VudDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGNvbGxlY3RvcnM6IE1hcDxDb2xsZWN0b3IsIENvbGxlY3RvclRyYW5zZmVyU3RhdGU+ID0gbmV3IE1hcCgpO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRyaWdnZXJDb2xsaWRlcikge1xyXG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb2xsaWRlciA9IHRoaXMuZ2V0Q29tcG9uZW50KEJveENvbGxpZGVyKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignUGxhbnRTaG9wQ29tcG9uZW50OiBUcmlnZ2VyIEJveENvbGxpZGVyINC+0YLRgdGD0YLRgdGC0LLRg9C10YInKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5vblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLm9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9uKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMub25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMub25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJTdGF5JywgdGhpcy5PblRyaWdnZXJTdGF5LCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLmNsZWFyKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJTdGF5KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29sbGVjdG9yID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChDb2xsZWN0b3IpO1xyXG5cclxuICAgICAgICBpZiAoIWNvbGxlY3RvciB8fCAhY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9ycy5oYXMoY29sbGVjdG9yKSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3RvcnMuc2V0KGNvbGxlY3Rvciwge1xyXG4gICAgICAgICAgICB0cmFuc2ZlckFjY3VtdWxhdG9yOiAwLFxyXG4gICAgICAgICAgICByZXF1ZXN0UGVuZGluZzogZmFsc2UsXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbUGxhbnRTaG9wXSBDb2xsZWN0b3IgZGV0ZWN0ZWQhJyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBvblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IgfHwgIWNvbGxlY3Rvci5lbmFibGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmNvbGxlY3RvcnMuaGFzKGNvbGxlY3RvcikpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLnNldChjb2xsZWN0b3IsIHtcclxuICAgICAgICAgICAgdHJhbnNmZXJBY2N1bXVsYXRvcjogMCxcclxuICAgICAgICAgICAgcmVxdWVzdFBlbmRpbmc6IGZhbHNlLFxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25UcmlnZ2VyRXhpdChldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNvbGxlY3RvciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoQ29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFjb2xsZWN0b3IpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3JzLmRlbGV0ZShjb2xsZWN0b3IpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCB1cGRhdGUoZGVsdGFUaW1lOiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBmb3IgKGNvbnN0IFtjb2xsZWN0b3IsIHN0YXRlXSBvZiB0aGlzLmNvbGxlY3RvcnMpIHtcclxuICAgICAgICAgICAgaWYgKCFjb2xsZWN0b3IuaXNWYWxpZCB8fCAhY29sbGVjdG9yLmVuYWJsZWQgfHwgIWNvbGxlY3Rvci5ub2RlLmFjdGl2ZUluSGllcmFyY2h5KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmNvbGxlY3RvcnMuZGVsZXRlKGNvbGxlY3Rvcik7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8g0J3QtSDQvtGC0L/RgNCw0LLQu9GP0LXQvCDQvdC+0LLRi9C5INC30LDQv9GA0L7RgSwg0L/QvtC60LAg0L/RgNC10LTRi9C00YPRidC40Lkg0L3QtSDQt9Cw0LLQtdGA0YjRkdC9LlxyXG4gICAgICAgICAgICBpZiAoc3RhdGUucmVxdWVzdFBlbmRpbmcpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBzdGF0ZS50cmFuc2ZlckFjY3VtdWxhdG9yICs9IHRoaXMucGxhbnRzUGVyU2Vjb25kICogZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgYW1vdW50VG9UcmFuc2ZlciA9IE1hdGguZmxvb3Ioc3RhdGUudHJhbnNmZXJBY2N1bXVsYXRvcik7XHJcblxyXG4gICAgICAgICAgICBpZiAoYW1vdW50VG9UcmFuc2ZlciA8PSAwKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgc3RhdGUucmVxdWVzdFBlbmRpbmcgPSB0cnVlO1xyXG5cclxuICAgICAgICAgICAgY29sbGVjdG9yLlRyeUdldEZyb21Db2xsZWN0b3IodGhpcy5wbGFudFR5cGUsIGFtb3VudFRvVHJhbnNmZXIsIChzdWNjZXNzOiBib29sZWFuKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10LwsINGH0YLQviDQutC+0LvQu9C10LrRgtC+0YAg0LLRgdGRINC10YnRkSDQt9Cw0YDQtdCz0LjRgdGC0YDQuNGA0L7QstCw0L0uXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5jb2xsZWN0b3JzLmdldChjb2xsZWN0b3IpICE9PSBzdGF0ZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBzdGF0ZS5yZXF1ZXN0UGVuZGluZyA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgICAgIC8vINCV0YHQu9C4INGA0LXRgdGD0YDRgdC+0LIg0L3QtdC00L7RgdGC0LDRgtC+0YfQvdC+LCDRgdCx0YDQsNGB0YvQstCw0LXQvCDQvdCw0LrQvtC/0LjRgtC10LvRjC5cclxuICAgICAgICAgICAgICAgIGlmICghc3VjY2Vzcykge1xyXG4gICAgICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgPSAwO1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAvLyDQktGL0YfQuNGC0LDQtdC8INGC0L7Qu9GM0LrQviDRg9GB0L/QtdGI0L3QviDQv9C10YDQtdC00LDQvdC90L7QtSDQutC+0LvQuNGH0LXRgdGC0LLQvi5cclxuICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgPSBNYXRoLm1heChcclxuICAgICAgICAgICAgICAgICAgICAwLFxyXG4gICAgICAgICAgICAgICAgICAgIHN0YXRlLnRyYW5zZmVyQWNjdW11bGF0b3IgLSBhbW91bnRUb1RyYW5zZmVyLFxyXG4gICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFtb3VudFRvVHJhbnNmZXI7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGF1bmNoUmVzb3VyY2UoY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGxhdW5jaFJlc291cmNlKHN0YXJ0UG9pbnQ6IE5vZGUgfCBudWxsKTogdm9pZCB7XHJcbiAgICAgICAgLy8g0JXRgdC70Lgg0L/QvtC70ZHRgiDQvdC1INC90LDRgdGC0YDQvtC10L0sINGA0LXRgdGD0YDRgSDQstGB0ZEg0YDQsNCy0L3QviDQvdC1INGC0LXRgNGP0LXRgtGB0Y8uXHJcbiAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAhc3RhcnRQb2ludCB8fFxyXG4gICAgICAgICAgICAhc3RhcnRQb2ludC5pc1ZhbGlkIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmZsaWdodFRhcmdldFBvaW50IHx8XHJcbiAgICAgICAgICAgICF0aGlzLmZsaWdodFRhcmdldFBvaW50LmlzVmFsaWRcclxuICAgICAgICApIHtcclxuICAgICAgICAgICAgdGhpcy5zdG9yZWRBbW91bnQrKztcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVTdG9yYWdlVmlldygpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZEFtb3VudCsrO1xyXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ09iamVjdCA9IE9iamVjdFBvb2wuSW5zdGFuY2U/LkRlcXVldWUodGhpcy5mbHlpbmdSZXNvdXJjZVR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdCkge1xyXG4gICAgICAgICAgICB0aGlzLnN0b3JlZEFtb3VudCsrO1xyXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVN0b3JhZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbihzdGFydFBvaW50LndvcmxkUG9zaXRpb24pO1xyXG4gICAgICAgIGZseWluZ05vZGUuYWN0aXZlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgZmx5aW5nT2JqZWN0LnN0YXJ0RmxpZ2h0KHN0YXJ0UG9pbnQsIHRoaXMuZmxpZ2h0VGFyZ2V0UG9pbnQsICgpID0+IHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zdG9yZWRBbW91bnQrKztcclxuICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdXBkYXRlU3RvcmFnZVZpZXcoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnN0b3JhZ2VWaWV3KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmFnZVZpZXcuU2V0VmFsdWUodGhpcy5zdG9yZWRBbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/Ri9GC0LDQtdGC0YHRjyDQt9Cw0LHRgNCw0YLRjCDQvtC00L3RgyDQtdC00LjQvdC40YbRgyDRgtC+0LLQsNGA0LAg0YEg0L/RgNC40LvQsNCy0LrQsC5cclxuICAgICAqINCS0L7Qt9Cy0YDQsNGJ0LDQtdGCIHRydWUsINC10YHQu9C4INGC0L7QstCw0YAg0YPRgdC/0LXRiNC90L4g0LfQsNCx0YDQsNC9LlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgVHJ5VGFrZU9uZUZvckJ1eWVyKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICh0aGlzLnN0b3JlZEFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkQW1vdW50LS07XHJcblxyXG4gICAgICAgIHRoaXMudXBkYXRlU3RvcmFnZVZpZXcoKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcbn1cclxuIiwiZXhwb3J0IGVudW0gUGxhbnRUeXBlIHtcclxuICBGbG93ZXJzLFxyXG4gIE11c2hyb29tcyxcclxuICBCZXJyaWVzLFxyXG59XHJcbiIsImltcG9ydCB7XHJcbiAgICBfZGVjb3JhdG9yLFxyXG4gICAgQ29tcG9uZW50LFxyXG4gICAgTm9kZSxcclxuICAgIFZlYzMsXHJcbiAgICBRdWF0LFxyXG4gICAgUmlnaWRCb2R5LFxyXG4gICAgRW51bSxcclxuICAgIFNrZWxldGFsQW5pbWF0aW9uLFxyXG4gICAgQW5pbWF0aW9uQ2xpcCxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBGaWVsZCB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9GaWVsZCc7XHJcbmltcG9ydCB7IEdhcmRlbkJlZCB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9HYXJkZW5CZWQnO1xyXG5pbXBvcnQgeyBGaWVsZFN0b3JhZ2UgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvRmllbGRTdG9yYWdlJztcclxuaW1wb3J0IHsgQ29sbGVjdG9yIH0gZnJvbSAnLi4vQ29sbGVjdG9yJztcclxuaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcbmltcG9ydCB7IE9iamVjdFBvb2wgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL09iamVjdFBvb2wnO1xyXG5pbXBvcnQgeyBQb29sSXRlbVR5cGUgfSBmcm9tICcuLi8uLi9PYmplY3RQb29sL1Bvb2xJdGVtVHlwZSc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1BsYW50V29ya2VyJylcclxuZXhwb3J0IGNsYXNzIFBsYW50V29ya2VyIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IEZpZWxkLCB0b29sdGlwOiAn0J/QvtC70LUsINC90LAg0LrQvtGC0L7RgNC+0Lwg0YDQsNCx0L7RgtCw0LXRgiDRgdC+0YLRgNGD0LTQvdC40LonIH0pXHJcbiAgICBwdWJsaWMgZmllbGQ6IEZpZWxkIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogQ29sbGVjdG9yLCB0b29sdGlwOiAn0JrQvtC70LvQtdC60YLQvtGAINGB0L7RgtGA0YPQtNC90LjQutCwJyB9KVxyXG4gICAgcHVibGljIGNvbGxlY3RvcjogQ29sbGVjdG9yIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogRmllbGRTdG9yYWdlLCB0b29sdGlwOiAn0KHQutC70LDQtCDQtNC70Y8g0YXRgNCw0L3QtdC90LjRjyDRgNCw0YHRgtC10L3QuNC5JyB9KVxyXG4gICAgcHVibGljIGZpZWxkU3RvcmFnZTogRmllbGRTdG9yYWdlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHsgdHlwZTogUmlnaWRCb2R5LCB0b29sdGlwOiAnS2luZW1hdGljIFJpZ2lkYm9keSDRgdC+0YLRgNGD0LTQvdC40LrQsCcgfSlcclxuICAgIHB1YmxpYyByaWdpZEJvZHk6IFJpZ2lkQm9keSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IFNrZWxldGFsQW5pbWF0aW9uLCB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjQuCDRgdC+0YLRgNGD0LTQvdC40LrQsCcgfSlcclxuICAgIHB1YmxpYyBza2VsZXRhbEFuaW1hdGlvbjogU2tlbGV0YWxBbmltYXRpb24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBBbmltYXRpb25DbGlwLCB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDQvtC20LjQtNCw0L3QuNGPJyB9KVxyXG4gICAgcHVibGljIGlkbGVBbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBBbmltYXRpb25DbGlwLCB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDQsdC10LPQsCcgfSlcclxuICAgIHB1YmxpYyBydW5BbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBBbmltYXRpb25DbGlwLCB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDQv9C10YDQtdC00LDRh9C4INGA0LXRgdGD0YDRgdC+0LInIH0pXHJcbiAgICBwdWJsaWMgc3Rhc2hBbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LLQuNC20LXQvdC40Y8nIH0pXHJcbiAgICBwdWJsaWMgbW92ZVNwZWVkID0gNTtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C+0LLQvtGA0L7RgtCwINCyINCz0YDQsNC00YPRgdCw0YUg0LIg0YHQtdC60YPQvdC00YMnIH0pXHJcbiAgICBwdWJsaWMgcm90YXRpb25TcGVlZCA9IDcyMDtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn0JzQsNC60YHQuNC80LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LDRgdGC0LXQvdC40LknIH0pXHJcbiAgICBwdWJsaWMgbWF4UGxhbnRzID0gMTA7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JjQvdGC0LXRgNCy0LDQuyDQv9C+0LLRgtC+0YDQvdC+0LPQviDQv9C+0LjRgdC60LAg0LPQvtGC0L7QstGL0YUg0YDQsNGB0YLQtdC90LjQuScsXHJcbiAgICAgICAgbWluOiAwLjEsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHNlYXJjaEludGVydmFsID0gMTtcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBOb2RlLCB0b29sdGlwOiAn0KLQvtGH0LrQsCDQstGF0L7QtNCwINC90LAg0L/QvtC70LUnIH0pXHJcbiAgICBwdWJsaWMgZmllbGRFbnRyeVBvaW50OiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBvb2xJdGVtVHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDQu9C10YLQsNGO0YnQtdCz0L4g0L7QsdGK0LXQutGC0LAg0LIg0L/Rg9C70LUnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmbHlpbmdPYmplY3RUeXBlOiBQb29sSXRlbVR5cGUgPSBQb29sSXRlbVR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBFbnVtKFBsYW50VHlwZSksIHRvb2x0aXA6ICfQotC40L8g0YDQsNGB0YLQtdC90LjRjywg0LrQvtGC0L7RgNC+0LUg0YHQvtCx0LjRgNCw0LXRgiDRgdC+0YLRgNGD0LTQvdC40LonIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRUeXBlOiBQbGFudFR5cGUgPSBQbGFudFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBwcml2YXRlIHN0b3JlZFBsYW50cyA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBvbk1vdmVDb21wbGV0ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50R2FyZGVuQmVkOiBHYXJkZW5CZWQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHNlYXJjaFRpbWVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGlzV2FpdGluZ0ZvclN0YXNoQW5pbWF0aW9uID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50QW5pbWF0aW9uTmFtZSA9ICcnO1xyXG5cclxuICAgIHByaXZhdGUgcmVhZG9ubHkgbW92ZW1lbnREaXJlY3Rpb24gPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBjdXJyZW50UG9zaXRpb24gPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSBuZXh0UG9zaXRpb24gPSBuZXcgVmVjMygpO1xyXG4gICAgcHJpdmF0ZSByZWFkb25seSB0YXJnZXRSb3RhdGlvbiA9IG5ldyBRdWF0KCk7XHJcblxyXG4gICAgcHJpdmF0ZSBpbml0aWFsV29ybGRZID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5pbml0aWFsV29ybGRZID0gdGhpcy5ub2RlLndvcmxkUG9zaXRpb24ueTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY29sbGVjdG9yKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yLmFjY2VwdGVkUGxhbnRUeXBlID0gdGhpcy5wbGFudFR5cGU7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yLmVuYWJsZWQgPSB0cnVlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnJpZ2lkQm9keSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxhbnRXb3JrZXJdIFJpZ2lkYm9keSBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5jb2xsZWN0b3IpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBDb2xsZWN0b3IgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBGaWVsZCBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5maWVsZEVudHJ5UG9pbnQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYW50V29ya2VyXSBGaWVsZCBlbnRyeSBwb2ludCBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuUGxheUFuaW1hdGlvbih0aGlzLmlkbGVBbmltYXRpb24pO1xyXG4gICAgICAgIHRoaXMuR29Ub0ZpZWxkRW50cnkoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgLy8g0JLQviDQstGA0LXQvNGPINC/0LXRgNC10LTQsNGH0Lgg0YDQtdGB0YPRgNGB0L7QsiDQttC00ZHQvCDQvtC60L7QvdGH0LDQvdC40Y8gU3Rhc2guXHJcbiAgICAgICAgaWYgKHRoaXMuaXNXYWl0aW5nRm9yU3Rhc2hBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuaXNXYWl0aW5nRm9yU3Rhc2hBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudEdhcmRlbkJlZCAmJiAhdGhpcy5jdXJyZW50R2FyZGVuQmVkLklzUmVhZHlGb3JIYXJ2ZXN0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ2FuY2VsQ3VycmVudFRhcmdldCgpO1xyXG4gICAgICAgICAgICB0aGlzLkZpbmROZXh0R2FyZGVuQmVkKCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy50YXJnZXRQb3NpdGlvbikge1xyXG4gICAgICAgICAgICB0aGlzLlVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZSk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5jdXJyZW50R2FyZGVuQmVkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuUGxheUFuaW1hdGlvbih0aGlzLmlkbGVBbmltYXRpb24pO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5zZWFyY2hUaW1lciAtPSBkZWx0YVRpbWU7XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5zZWFyY2hUaW1lciA8PSAwKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkZpbmROZXh0R2FyZGVuQmVkKCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBQbGF5QW5pbWF0aW9uKGFuaW1hdGlvbjogQW5pbWF0aW9uQ2xpcCB8IG51bGwpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuc2tlbGV0YWxBbmltYXRpb24gfHwgIWFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5jdXJyZW50QW5pbWF0aW9uTmFtZSA9PT0gYW5pbWF0aW9uLm5hbWUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50QW5pbWF0aW9uTmFtZSA9IGFuaW1hdGlvbi5uYW1lO1xyXG4gICAgICAgIHRoaXMuc2tlbGV0YWxBbmltYXRpb24ucGxheShhbmltYXRpb24ubmFtZSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBNb3ZlVG8odGFyZ2V0UG9zaXRpb246IFZlYzMsIG9uQ29tcGxldGU/OiAoKSA9PiB2b2lkKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy50YXJnZXRQb3NpdGlvbiA9IG5ldyBWZWMzKHRhcmdldFBvc2l0aW9uLngsIHRoaXMuaW5pdGlhbFdvcmxkWSwgdGFyZ2V0UG9zaXRpb24ueik7XHJcblxyXG4gICAgICAgIHRoaXMub25Nb3ZlQ29tcGxldGUgPSBvbkNvbXBsZXRlID8/IG51bGw7XHJcblxyXG4gICAgICAgIHRoaXMuUGxheUFuaW1hdGlvbih0aGlzLnJ1bkFuaW1hdGlvbik7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBHb1RvRmllbGRFbnRyeShvbkNvbXBsZXRlPzogKCkgPT4gdm9pZCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZEVudHJ5UG9pbnQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8oXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRFbnRyeVBvaW50LndvcmxkUG9zaXRpb24sXHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUgPz8gKCgpID0+IHRoaXMuRmluZE5leHRHYXJkZW5CZWQoKSksXHJcbiAgICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEZpbmROZWFyZXN0UmVhZHlHYXJkZW5CZWQoKTogR2FyZGVuQmVkIHwgbnVsbCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmZpZWxkKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IG5lYXJlc3RCZWQ6IEdhcmRlbkJlZCB8IG51bGwgPSBudWxsO1xyXG4gICAgICAgIGxldCBuZWFyZXN0RGlzdGFuY2UgPSBJbmZpbml0eTtcclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBnYXJkZW5CZWQgb2YgdGhpcy5maWVsZC5nYXJkZW5CZWRzKSB7XHJcbiAgICAgICAgICAgIGlmICghZ2FyZGVuQmVkIHx8ICFnYXJkZW5CZWQuaXNWYWxpZCB8fCAhZ2FyZGVuQmVkLklzUmVhZHlGb3JIYXJ2ZXN0KSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgY29uc3QgZGlzdGFuY2UgPSBWZWMzLmRpc3RhbmNlKHRoaXMubm9kZS53b3JsZFBvc2l0aW9uLCBnYXJkZW5CZWQubm9kZS53b3JsZFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChkaXN0YW5jZSA8IG5lYXJlc3REaXN0YW5jZSkge1xyXG4gICAgICAgICAgICAgICAgbmVhcmVzdERpc3RhbmNlID0gZGlzdGFuY2U7XHJcbiAgICAgICAgICAgICAgICBuZWFyZXN0QmVkID0gZ2FyZGVuQmVkO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gbmVhcmVzdEJlZDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIEZpbmROZXh0R2FyZGVuQmVkKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZCB8fCAhdGhpcy5jb2xsZWN0b3IgfHwgIXRoaXMuY29sbGVjdG9yLmVuYWJsZWQpIHtcclxuICAgICAgICAgICAgdGhpcy5QbGF5QW5pbWF0aW9uKHRoaXMuaWRsZUFuaW1hdGlvbik7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGdhcmRlbkJlZCA9IHRoaXMuRmluZE5lYXJlc3RSZWFkeUdhcmRlbkJlZCgpO1xyXG5cclxuICAgICAgICBpZiAoIWdhcmRlbkJlZCkge1xyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRHYXJkZW5CZWQgPSBudWxsO1xyXG4gICAgICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbnVsbDtcclxuICAgICAgICAgICAgdGhpcy5vbk1vdmVDb21wbGV0ZSA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMuc2VhcmNoVGltZXIgPSB0aGlzLnNlYXJjaEludGVydmFsO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5QbGF5QW5pbWF0aW9uKHRoaXMuaWRsZUFuaW1hdGlvbik7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IGdhcmRlbkJlZDtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8oZ2FyZGVuQmVkLm5vZGUud29ybGRQb3NpdGlvbiwgKCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLk9uQXJyaXZlZEF0R2FyZGVuQmVkKGdhcmRlbkJlZCk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkFycml2ZWRBdEdhcmRlbkJlZChnYXJkZW5CZWQ6IEdhcmRlbkJlZCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgIWdhcmRlbkJlZC5pc1ZhbGlkIHx8XHJcbiAgICAgICAgICAgICFnYXJkZW5CZWQuSXNSZWFkeUZvckhhcnZlc3QgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdG9yIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rvci5lbmFibGVkXHJcbiAgICAgICAgKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudEdhcmRlbkJlZCA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMuc2VhcmNoVGltZXIgPSAwO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBnYXJkZW5CZWQuQ29sbGVjdFBsYW50KHRoaXMuY29sbGVjdG9yKTtcclxuXHJcbiAgICAgICAgaWYgKCFnYXJkZW5CZWQuSXNSZWFkeUZvckhhcnZlc3QpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuICAgICAgICB0aGlzLnNlYXJjaFRpbWVyID0gdGhpcy5zZWFyY2hJbnRlcnZhbDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIENhbmNlbEN1cnJlbnRUYXJnZXQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbnVsbDtcclxuICAgICAgICB0aGlzLm9uTW92ZUNvbXBsZXRlID0gbnVsbDtcclxuICAgICAgICB0aGlzLnNlYXJjaFRpbWVyID0gMDtcclxuXHJcbiAgICAgICAgdGhpcy5QbGF5QW5pbWF0aW9uKHRoaXMuaWRsZUFuaW1hdGlvbik7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVcGRhdGVNb3ZlbWVudChkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy50YXJnZXRQb3NpdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm5vZGUuZ2V0V29ybGRQb3NpdGlvbih0aGlzLmN1cnJlbnRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIHRoaXMubW92ZW1lbnREaXJlY3Rpb24uc2V0KFxyXG4gICAgICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uLnggLSB0aGlzLmN1cnJlbnRQb3NpdGlvbi54LFxyXG4gICAgICAgICAgICAwLFxyXG4gICAgICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uLnogLSB0aGlzLmN1cnJlbnRQb3NpdGlvbi56LFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIGNvbnN0IGRpc3RhbmNlID0gdGhpcy5tb3ZlbWVudERpcmVjdGlvbi5sZW5ndGgoKTtcclxuXHJcbiAgICAgICAgaWYgKGRpc3RhbmNlIDw9IDAuMDUpIHtcclxuICAgICAgICAgICAgdGhpcy5GaW5pc2hNb3ZlbWVudCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlBsYXlBbmltYXRpb24odGhpcy5ydW5BbmltYXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLm1vdmVtZW50RGlyZWN0aW9uLm5vcm1hbGl6ZSgpO1xyXG5cclxuICAgICAgICBjb25zdCB0YXJnZXRZYXcgPVxyXG4gICAgICAgICAgICAoTWF0aC5hdGFuMih0aGlzLm1vdmVtZW50RGlyZWN0aW9uLngsIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ueikgKiAxODApIC8gTWF0aC5QSTtcclxuXHJcbiAgICAgICAgY29uc3QgY3VycmVudEV1bGVyID0gdGhpcy5ub2RlLmV1bGVyQW5nbGVzO1xyXG5cclxuICAgICAgICBsZXQgYW5nbGVEaWZmZXJlbmNlID0gdGFyZ2V0WWF3IC0gY3VycmVudEV1bGVyLnk7XHJcblxyXG4gICAgICAgIHdoaWxlIChhbmdsZURpZmZlcmVuY2UgPiAxODApIHtcclxuICAgICAgICAgICAgYW5nbGVEaWZmZXJlbmNlIC09IDM2MDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHdoaWxlIChhbmdsZURpZmZlcmVuY2UgPCAtMTgwKSB7XHJcbiAgICAgICAgICAgIGFuZ2xlRGlmZmVyZW5jZSArPSAzNjA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByb3RhdGlvblN0ZXAgPSB0aGlzLnJvdGF0aW9uU3BlZWQgKiBkZWx0YVRpbWU7XHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25EZWx0YSA9IE1hdGgubWF4KC1yb3RhdGlvblN0ZXAsIE1hdGgubWluKHJvdGF0aW9uU3RlcCwgYW5nbGVEaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcihcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLngsXHJcbiAgICAgICAgICAgIGN1cnJlbnRFdWxlci55ICsgcm90YXRpb25EZWx0YSxcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgY29uc3QgbW92ZURpc3RhbmNlID0gTWF0aC5taW4odGhpcy5tb3ZlU3BlZWQgKiBkZWx0YVRpbWUsIGRpc3RhbmNlKTtcclxuXHJcbiAgICAgICAgVmVjMy5zY2FsZUFuZEFkZChcclxuICAgICAgICAgICAgdGhpcy5uZXh0UG9zaXRpb24sXHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudFBvc2l0aW9uLFxyXG4gICAgICAgICAgICB0aGlzLm1vdmVtZW50RGlyZWN0aW9uLFxyXG4gICAgICAgICAgICBtb3ZlRGlzdGFuY2UsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy5uZXh0UG9zaXRpb24pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgRmluaXNoTW92ZW1lbnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5zZXRXb3JsZFBvc2l0aW9uKHRoaXMudGFyZ2V0UG9zaXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbnVsbDtcclxuXHJcbiAgICAgICAgdGhpcy5QbGF5QW5pbWF0aW9uKHRoaXMuaWRsZUFuaW1hdGlvbik7XHJcblxyXG4gICAgICAgIGNvbnN0IGNhbGxiYWNrID0gdGhpcy5vbk1vdmVDb21wbGV0ZTtcclxuICAgICAgICB0aGlzLm9uTW92ZUNvbXBsZXRlID0gbnVsbDtcclxuXHJcbiAgICAgICAgY2FsbGJhY2s/LigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25SZXNvdXJjZXNDb2xsZWN0ZWQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHBsYW50VHlwZSAhPT0gdGhpcy5wbGFudFR5cGUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgKz0gYW1vdW50O1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yZWRQbGFudHMgPj0gdGhpcy5tYXhQbGFudHMpIHtcclxuICAgICAgICAgICAgdGhpcy5jb2xsZWN0b3IhLmVuYWJsZWQgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuQ2FuY2VsQ3VycmVudFRhcmdldCgpO1xyXG5cclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tQbGFudFdvcmtlcl0gSW52ZW50b3J5IGlzIGZ1bGwhIFJldHVybmluZyB0byBzdG9yYWdlLicpO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5Hb1RvRmllbGRFbnRyeSgoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkdvVG9TdG9yYWdlKCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50R2FyZGVuQmVkID0gbnVsbDtcclxuICAgICAgICB0aGlzLkZpbmROZXh0R2FyZGVuQmVkKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBHb1RvU3RvcmFnZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRTdG9yYWdlKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGFudFdvcmtlcl0gRmllbGRTdG9yYWdlIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8odGhpcy5maWVsZFN0b3JhZ2Uubm9kZS53b3JsZFBvc2l0aW9uLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuU3Rhc2hQbGFudHMoKTtcclxuICAgICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFN0YXNoUGxhbnRzKCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgPD0gMCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5maWVsZFN0b3JhZ2UgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdG9yIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQgfHxcclxuICAgICAgICAgICAgIXRoaXMuZmllbGRTdG9yYWdlLmNvbGxlY3Rpb25Qb2ludFxyXG4gICAgICAgICkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxhbnRXb3JrZXJdIENhbm5vdCBzdGFzaCBwbGFudHMuIENoZWNrIHJlZmVyZW5jZXMhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuU3RhcnRTdGFzaEFuaW1hdGlvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3RhcnRTdGFzaEFuaW1hdGlvbigpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmlzV2FpdGluZ0ZvclN0YXNoQW5pbWF0aW9uID0gdHJ1ZTtcclxuICAgICAgICB0aGlzLmN1cnJlbnRBbmltYXRpb25OYW1lID0gJyc7XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbiB8fCAhdGhpcy5zdGFzaEFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ1tQbGFudFdvcmtlcl0gU3Rhc2ggYW5pbWF0aW9uIGlzIG5vdCBhc3NpZ25lZC4gU2tpcHBpbmcgYW5pbWF0aW9uLicpO1xyXG4gICAgICAgICAgICB0aGlzLmlzV2FpdGluZ0ZvclN0YXNoQW5pbWF0aW9uID0gZmFsc2U7XHJcbiAgICAgICAgICAgIHRoaXMuU2VuZFBsYW50c1RvU3RvcmFnZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnNrZWxldGFsQW5pbWF0aW9uLm9uY2UoXHJcbiAgICAgICAgICAgIFNrZWxldGFsQW5pbWF0aW9uLkV2ZW50VHlwZS5GSU5JU0hFRCxcclxuICAgICAgICAgICAgdGhpcy5PblN0YXNoQW5pbWF0aW9uRmluaXNoZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5za2VsZXRhbEFuaW1hdGlvbi5wbGF5KHRoaXMuc3Rhc2hBbmltYXRpb24ubmFtZSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblN0YXNoQW5pbWF0aW9uRmluaXNoZWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5pc1dhaXRpbmdGb3JTdGFzaEFuaW1hdGlvbiA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuY3VycmVudEFuaW1hdGlvbk5hbWUgPSAnJztcclxuXHJcbiAgICAgICAgdGhpcy5TZW5kUGxhbnRzVG9TdG9yYWdlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTZW5kUGxhbnRzVG9TdG9yYWdlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgPD0gMCB8fFxyXG4gICAgICAgICAgICAhdGhpcy5maWVsZFN0b3JhZ2UgfHxcclxuICAgICAgICAgICAgIXRoaXMuY29sbGVjdG9yIHx8XHJcbiAgICAgICAgICAgICF0aGlzLmNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQgfHxcclxuICAgICAgICAgICAgIXRoaXMuZmllbGRTdG9yYWdlLmNvbGxlY3Rpb25Qb2ludFxyXG4gICAgICAgICkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxhbnRXb3JrZXJdIENhbm5vdCBzZW5kIHBsYW50cyB0byBzdG9yYWdlLiBDaGVjayByZWZlcmVuY2VzIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzY2VuZSA9IHRoaXMubm9kZS5zY2VuZTtcclxuXHJcbiAgICAgICAgaWYgKCFzY2VuZSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxhbnRXb3JrZXJdIFNjZW5lIG5vdCBmb3VuZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZmx5aW5nT2JqZWN0ID0gT2JqZWN0UG9vbC5JbnN0YW5jZT8uRGVxdWV1ZSh0aGlzLmZseWluZ09iamVjdFR5cGUpO1xyXG5cclxuICAgICAgICBpZiAoIWZseWluZ09iamVjdCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxhbnRXb3JrZXJdIENhbm5vdCBnZXQgZmx5aW5nIG9iamVjdCBmcm9tIHBvb2whJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGFtb3VudCA9IHRoaXMuc3RvcmVkUGxhbnRzO1xyXG4gICAgICAgIGNvbnN0IGZseWluZ05vZGUgPSBmbHlpbmdPYmplY3Qubm9kZTtcclxuXHJcbiAgICAgICAgZmx5aW5nTm9kZS5zZXRQYXJlbnQoc2NlbmUpO1xyXG4gICAgICAgIGZseWluZ05vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLmNvbGxlY3Rvci5jb2xsZWN0aW9uUG9pbnQud29ybGRQb3NpdGlvbik7XHJcbiAgICAgICAgZmx5aW5nTm9kZS5hY3RpdmUgPSB0cnVlO1xyXG5cclxuICAgICAgICBmbHlpbmdPYmplY3Quc3RhcnRGbGlnaHQoXHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCxcclxuICAgICAgICAgICAgdGhpcy5maWVsZFN0b3JhZ2UuY29sbGVjdGlvblBvaW50LFxyXG4gICAgICAgICAgICAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuZmllbGRTdG9yYWdlIHx8ICF0aGlzLmZpZWxkU3RvcmFnZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuZmllbGRTdG9yYWdlLlN0YXNoKGFtb3VudCk7XHJcblxyXG4gICAgICAgICAgICAgICAgdGhpcy5zdG9yZWRQbGFudHMgPSAwO1xyXG5cclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbUGxhbnRXb3JrZXJdIFBsYW50cyBzdWNjZXNzZnVsbHkgc3Rhc2hlZCEnKTtcclxuXHJcbiAgICAgICAgICAgICAgICB0aGlzLkdvVG9GaWVsZEVudHJ5KCgpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5jb2xsZWN0b3IgJiYgdGhpcy5jb2xsZWN0b3IuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmNvbGxlY3Rvci5lbmFibGVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuRmluZE5leHRHYXJkZW5CZWQoKTtcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oQ29sbGVjdG9yLkVWRU5UX0NPTExFQ1RFRCwgdGhpcy5PblJlc291cmNlc0NvbGxlY3RlZCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVELCB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkLCB0aGlzKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBJUGxheWFibGVBbmFseXRpY3MgfSBmcm9tICcuL0lQbGF5YWJsZUFuYWx5dGljcyc7XHJcblxyXG5leHBvcnQgY2xhc3MgUGxheWFibGVBbmFseXRpY3Mge1xyXG4gICAgcHJpdmF0ZSBzdGF0aWMgaW5zdGFuY2U6IElQbGF5YWJsZUFuYWx5dGljcyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgc3RhdGljIHNlc3Npb25TdGFydFRpbWU6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBzdGF0aWMgaW5zdGFsbEJ1dHRvbkNsaWNrZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIEluaXRpYWxpemUoYW5hbHl0aWNzOiBJUGxheWFibGVBbmFseXRpY3MpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmluc3RhbmNlID0gYW5hbHl0aWNzO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBzdGF0aWMgU3RhcnRTZXNzaW9uKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuc2Vzc2lvblN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpO1xyXG4gICAgICAgIHRoaXMuaW5zdGFsbEJ1dHRvbkNsaWNrZWQgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgdGhpcy5UcmFja0V2ZW50KCdnYW1lX3N0YXJ0ZWQnKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIFRyYWNrRXZlbnQoXHJcbiAgICAgICAgZXZlbnROYW1lOiBzdHJpbmcsXHJcbiAgICAgICAgcGFyYW1ldGVycz86IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bWJlciB8IGJvb2xlYW4+LFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmluc3RhbmNlKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignW1BsYXlhYmxlQW5hbHl0aWNzXSBBbmFseXRpY3MgaXMgbm90IGluaXRpYWxpemVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmluc3RhbmNlLlRyYWNrRXZlbnQoZXZlbnROYW1lLCBwYXJhbWV0ZXJzKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgc3RhdGljIFRyYWNrSW5zdGFsbEJ1dHRvbkNsaWNrKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLmluc3RhbGxCdXR0b25DbGlja2VkKSByZXR1cm47XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnNlc3Npb25TdGFydFRpbWUgPT09IG51bGwpIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdbUGxheWFibGVBbmFseXRpY3NdIFNlc3Npb24gaGFzIG5vdCBiZWVuIHN0YXJ0ZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaW5zdGFsbEJ1dHRvbkNsaWNrZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICBjb25zdCBkdXJhdGlvbiA9IE1hdGgucm91bmQoKHBlcmZvcm1hbmNlLm5vdygpIC0gdGhpcy5zZXNzaW9uU3RhcnRUaW1lKSAvIDEwMDApO1xyXG5cclxuICAgICAgICB0aGlzLlRyYWNrRXZlbnQoJ2luc3RhbGxfYnV0dG9uX2NsaWNrZWQnLCB7XHJcbiAgICAgICAgICAgIGR1cmF0aW9uLFxyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgUGFydGljbGVTeXN0ZW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCB9IGZyb20gJy4vUGxheWVyTW92ZW1lbnRDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBCYWNrcGFja0NvbXBvbmVudCB9IGZyb20gJy4vQmFja3BhY2tDb21wb25lbnQnO1xyXG5pbXBvcnQgeyBQbGF5ZXJBbmltYXRpb25Db21wb25lbnQgfSBmcm9tICcuL1BsYXllckFuaW1hdGlvbkNvbXBvbmVudCc7XHJcbmltcG9ydCB7IFBsYXllclN0YXRlIH0gZnJvbSAnLi9QbGF5ZXJTdGF0ZSc7XHJcbmltcG9ydCB7IENvbGxlY3RvciB9IGZyb20gJy4uL0NvbGxlY3Rvcic7XHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyQ2hhcmFjdGVyU3RhdGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGF5ZXInKVxyXG5leHBvcnQgY2xhc3MgUGxheWVyIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50LFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC+0LzQv9C+0L3QtdC90YIg0LDQvdC40LzQsNGG0LjQuSDQvNGD0LbRgdC60L7Qs9C+INC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIENoYXJhY3RlckJveUFuaW1hdGlvblBsYXllcjogUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQbGF5ZXJBbmltYXRpb25Db21wb25lbnQsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQsNC90LjQvNCw0YbQuNC5INC20LXQvdGB0LrQvtCz0L4g0L/QtdGA0YHQvtC90LDQttCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllcjogUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBDb2xsZWN0b3IsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C70LXQutGC0L7RgCDRgNC10YHRg9GA0YHQvtCyINC40LPRgNC+0LrQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNvbGxlY3RvcjogQ29sbGVjdG9yIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JzQuNC90LjQvNCw0LvRjNC90LDRjyDRgdC60L7RgNC+0YHRgtGMINC00LvRjyDQv9C10YDQtdC60LvRjtGH0LXQvdC40Y8g0LIg0YHQvtGB0YLQvtGP0L3QuNC1INGF0L7QtNGM0LHRiycsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBtaW5XYWxrU3BlZWQ6IG51bWJlciA9IDAuMTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBhcnRpY2xlU3lzdGVtLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQrdGE0YTQtdC60YIg0YfQsNGB0YLQuNGGINC/0YDQuCDQv9C10YDQtdC60LvRjtGH0LXQvdC40Lgg0L/QtdGA0YHQvtC90LDQttCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgY2hhcmFjdGVyU3dhcFBhcnRpY2xlOiBQYXJ0aWNsZVN5c3RlbSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgbW92ZW1lbnQ6IFBsYXllck1vdmVtZW50Q29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGJhY2twYWNrQ29tcG9uZW50OiBCYWNrcGFja0NvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgY3VycmVudENoYXJhY3RlckFuaW1hdGlvblBsYXllcjogUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50U3RhdGU6IFBsYXllclN0YXRlID0gUGxheWVyU3RhdGUuU3RheTtcclxuICAgIHByaXZhdGUgaXNIYXJ2ZXN0aW5nID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSBjaGFyYWN0ZXJTdGF0ZTogUGxheWVyQ2hhcmFjdGVyU3RhdGUgPSBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZS5DaGFyYWN0ZXIxO1xyXG5cclxuICAgIHB1YmxpYyBnZXQgQ2hhcmFjdGVyU3RhdGUoKTogUGxheWVyQ2hhcmFjdGVyU3RhdGUge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmNoYXJhY3RlclN0YXRlO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBTd2FwQ2hhcmFjdGVyKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY2hhcmFjdGVyU3RhdGUgPVxyXG4gICAgICAgICAgICB0aGlzLmNoYXJhY3RlclN0YXRlID09PSBQbGF5ZXJDaGFyYWN0ZXJTdGF0ZS5DaGFyYWN0ZXIxXHJcbiAgICAgICAgICAgICAgICA/IFBsYXllckNoYXJhY3RlclN0YXRlLkNoYXJhY3RlcjJcclxuICAgICAgICAgICAgICAgIDogUGxheWVyQ2hhcmFjdGVyU3RhdGUuQ2hhcmFjdGVyMTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY2hhcmFjdGVyU3RhdGUgPT09IFBsYXllckNoYXJhY3RlclN0YXRlLkNoYXJhY3RlcjEpIHtcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyID0gdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI7XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI/Lm5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyPy5ub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyID0gdGhpcy5DaGFyYWN0ZXJHaXJsQW5pbWF0aW9uUGxheWVyO1xyXG5cclxuICAgICAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllcj8ubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLkNoYXJhY3RlckdpcmxBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXI/Lm5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50Q2hhcmFjdGVyQW5pbWF0aW9uUGxheWVyPy5TZXRTdGF0ZSh0aGlzLmN1cnJlbnRTdGF0ZSk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmNoYXJhY3RlclN3YXBQYXJ0aWNsZSAmJiB0aGlzLmNoYXJhY3RlclN3YXBQYXJ0aWNsZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY2hhcmFjdGVyU3dhcFBhcnRpY2xlLnN0b3AoKTtcclxuICAgICAgICAgICAgdGhpcy5jaGFyYWN0ZXJTd2FwUGFydGljbGUuY2xlYXIoKTtcclxuICAgICAgICAgICAgdGhpcy5jaGFyYWN0ZXJTd2FwUGFydGljbGUucGxheSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coYFtQbGF5ZXJdIENoYXJhY3RlciBzd2l0Y2hlZCB0bzogJHtQbGF5ZXJDaGFyYWN0ZXJTdGF0ZVt0aGlzLmNoYXJhY3RlclN0YXRlXX1gKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMubW92ZW1lbnQgPSB0aGlzLmdldENvbXBvbmVudChQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCk7XHJcbiAgICAgICAgdGhpcy5iYWNrcGFja0NvbXBvbmVudCA9IHRoaXMuZ2V0Q29tcG9uZW50KEJhY2twYWNrQ29tcG9uZW50KTtcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLm1vdmVtZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJdIFBsYXllck1vdmVtZW50Q29tcG9uZW50INC90LUg0L3QsNC50LTQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrQ29tcG9uZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJdIEJhY2twYWNrQ29tcG9uZW50INC90LUg0L3QsNC50LTQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLkNoYXJhY3RlckJveUFuaW1hdGlvblBsYXllcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxheWVyXSBDaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIg0L3QtSDQvdCw0LfQvdCw0YfQtdC9IScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLkNoYXJhY3RlckdpcmxBbmltYXRpb25QbGF5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1BsYXllcl0gQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllciDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmN1cnJlbnRDaGFyYWN0ZXJBbmltYXRpb25QbGF5ZXIgPSB0aGlzLkNoYXJhY3RlckJveUFuaW1hdGlvblBsYXllcjtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyQm95QW5pbWF0aW9uUGxheWVyPy5ub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgdGhpcy5DaGFyYWN0ZXJCb3lBbmltYXRpb25QbGF5ZXIubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllcj8ubm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ2hhcmFjdGVyR2lybEFuaW1hdGlvblBsYXllci5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5TZXRTdGF0ZShQbGF5ZXJTdGF0ZS5TdGF5KTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5tb3ZlbWVudCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBuZXdTdGF0ZSA9IHRoaXMuaXNIYXJ2ZXN0aW5nXHJcbiAgICAgICAgICAgID8gUGxheWVyU3RhdGUuQ29sbGVjdFxyXG4gICAgICAgICAgICA6IHRoaXMubW92ZW1lbnQuY3VycmVudFNwZWVkID4gdGhpcy5taW5XYWxrU3BlZWRcclxuICAgICAgICAgICAgICA/IFBsYXllclN0YXRlLldhbGtcclxuICAgICAgICAgICAgICA6IFBsYXllclN0YXRlLlN0YXk7XHJcblxyXG4gICAgICAgIGlmIChuZXdTdGF0ZSAhPT0gdGhpcy5jdXJyZW50U3RhdGUpIHtcclxuICAgICAgICAgICAgdGhpcy5TZXRTdGF0ZShuZXdTdGF0ZSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU2V0U3RhdGUoc3RhdGU6IFBsYXllclN0YXRlKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jdXJyZW50U3RhdGUgPSBzdGF0ZTtcclxuICAgICAgICB0aGlzLmN1cnJlbnRDaGFyYWN0ZXJBbmltYXRpb25QbGF5ZXI/LlNldFN0YXRlKHN0YXRlKTtcclxuICAgIH1cclxuXHJcbiAgICBwdWJsaWMgZ2V0IGJhY2twYWNrKCk6IEJhY2twYWNrQ29tcG9uZW50IHwgbnVsbCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuYmFja3BhY2tDb21wb25lbnQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGdldCBtb3ZlbWVudENvbXBvbmVudCgpOiBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCB8IG51bGwge1xyXG4gICAgICAgIHJldHVybiB0aGlzLm1vdmVtZW50O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyBnZXQgc3RhdGUoKTogUGxheWVyU3RhdGUge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmN1cnJlbnRTdGF0ZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVELCB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkLCB0aGlzKTtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9HRVRfUkVRVUVTVCwgdGhpcy5PbkdldFJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9DQVBBQ0lUWV9SRVFVRVNULCB0aGlzLk9uQ2FwYWNpdHlSZXF1ZXN0LCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQ29sbGVjdG9yLkVWRU5UX0NPTExFQ1RFRF9SRVNFUlZFRCxcclxuICAgICAgICAgICAgdGhpcy5PblJlc2VydmVkUmVzb3VyY2VzQ29sbGVjdGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oXHJcbiAgICAgICAgICAgIENvbGxlY3Rvci5FVkVOVF9SRUxFQVNFX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHksXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihDb2xsZWN0b3IuRVZFTlRfSEFSVkVTVF9TVEFSVEVELCB0aGlzLk9uSGFydmVzdFN0YXJ0ZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKENvbGxlY3Rvci5FVkVOVF9IQVJWRVNUX0ZJTklTSEVELCB0aGlzLk9uSGFydmVzdEZpbmlzaGVkLCB0aGlzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKENvbGxlY3Rvci5FVkVOVF9DT0xMRUNURUQsIHRoaXMuT25SZXNvdXJjZXNDb2xsZWN0ZWQsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKENvbGxlY3Rvci5FVkVOVF9HRVRfUkVRVUVTVCwgdGhpcy5PbkdldFJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCwgdGhpcy5PbkNhcGFjaXR5UmVxdWVzdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzZXJ2ZWRSZXNvdXJjZXNDb2xsZWN0ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoXHJcbiAgICAgICAgICAgIENvbGxlY3Rvci5FVkVOVF9SRUxFQVNFX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVsZWFzZVJlc2VydmVkQ2FwYWNpdHksXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoQ29sbGVjdG9yLkVWRU5UX0hBUlZFU1RfU1RBUlRFRCwgdGhpcy5PbkhhcnZlc3RTdGFydGVkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoQ29sbGVjdG9yLkVWRU5UX0hBUlZFU1RfRklOSVNIRUQsIHRoaXMuT25IYXJ2ZXN0RmluaXNoZWQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25IYXJ2ZXN0U3RhcnRlZCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmlzSGFydmVzdGluZyA9IHRydWU7XHJcbiAgICAgICAgdGhpcy5TZXRTdGF0ZShQbGF5ZXJTdGF0ZS5Db2xsZWN0KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uSGFydmVzdEZpbmlzaGVkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaXNIYXJ2ZXN0aW5nID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLm1vdmVtZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IG5leHRTdGF0ZSA9XHJcbiAgICAgICAgICAgICAgICB0aGlzLm1vdmVtZW50LmN1cnJlbnRTcGVlZCA+IHRoaXMubWluV2Fsa1NwZWVkXHJcbiAgICAgICAgICAgICAgICAgICAgPyBQbGF5ZXJTdGF0ZS5XYWxrXHJcbiAgICAgICAgICAgICAgICAgICAgOiBQbGF5ZXJTdGF0ZS5TdGF5O1xyXG5cclxuICAgICAgICAgICAgdGhpcy5TZXRTdGF0ZShuZXh0U3RhdGUpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uUmVzb3VyY2VzQ29sbGVjdGVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2s/LmFkZFBsYW50KHBsYW50VHlwZSwgYW1vdW50KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uQ2FwYWNpdHlSZXF1ZXN0KFxyXG4gICAgICAgIHBsYW50VHlwZTogUGxhbnRUeXBlLFxyXG4gICAgICAgIGFtb3VudDogbnVtYmVyLFxyXG4gICAgICAgIG9uQ29tcGxldGU6IChyZXNlcnZlZEFtb3VudDogbnVtYmVyKSA9PiB2b2lkLFxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrQ29tcG9uZW50IHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoMCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlc2VydmVkQW1vdW50ID0gdGhpcy5iYWNrcGFja0NvbXBvbmVudC5UcnlSZXNlcnZlQ2FwYWNpdHkoYW1vdW50KTtcclxuXHJcbiAgICAgICAgb25Db21wbGV0ZShyZXNlcnZlZEFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblJlc2VydmVkUmVzb3VyY2VzQ29sbGVjdGVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2tDb21wb25lbnQ/LkFkZFJlc2VydmVkUGxhbnQocGxhbnRUeXBlLCBhbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25SZWxlYXNlUmVzZXJ2ZWRDYXBhY2l0eShhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuYmFja3BhY2tDb21wb25lbnQ/LlJlbGVhc2VSZXNlcnZlZENhcGFjaXR5KGFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkdldFJlcXVlc3QoXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFR5cGUsXHJcbiAgICAgICAgYW1vdW50OiBudW1iZXIsXHJcbiAgICAgICAgb25Db21wbGV0ZTogKHN1Y2Nlc3M6IGJvb2xlYW4pID0+IHZvaWQsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYmFja3BhY2tDb21wb25lbnQgfHwgYW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuYmFja3BhY2tDb21wb25lbnQuZ2V0UGxhbnRDb3VudChwbGFudFR5cGUpIDwgYW1vdW50KSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJlbW92ZWRBbW91bnQgPSB0aGlzLmJhY2twYWNrQ29tcG9uZW50LnJlbW92ZVBsYW50KHBsYW50VHlwZSwgYW1vdW50KTtcclxuXHJcbiAgICAgICAgb25Db21wbGV0ZShyZW1vdmVkQW1vdW50ID09PSBhbW91bnQpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgU2tlbGV0YWxBbmltYXRpb24sIEFuaW1hdGlvbkNsaXAgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBQbGF5ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyU3RhdGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eTogY2NQcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGF5ZXJBbmltYXRpb25Db21wb25lbnQnKVxyXG5leHBvcnQgY2xhc3MgUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBjY1Byb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTa2VsZXRhbEFuaW1hdGlvbixcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC80L/QvtC90LXQvdGCINGB0LrQtdC70LXRgtC90L7QuSDQsNC90LjQvNCw0YbQuNC4INC80L7QtNC10LvQuCDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBza2VsZXRhbEFuaW1hdGlvbjogU2tlbGV0YWxBbmltYXRpb24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAY2NQcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQW5pbWF0aW9uQ2xpcCxcclxuICAgICAgICB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDRgdC+0YHRgtC+0Y/QvdC40Y8g0L/QvtC60L7RjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0YXlBbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAY2NQcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQW5pbWF0aW9uQ2xpcCxcclxuICAgICAgICB0b29sdGlwOiAn0JDQvdC40LzQsNGG0LjRjyDRhdC+0LTRjNCx0YsnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB3YWxrQW5pbWF0aW9uOiBBbmltYXRpb25DbGlwIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQGNjUHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEFuaW1hdGlvbkNsaXAsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CQ0L3QuNC80LDRhtC40Y8g0YHQsdC+0YDQsCDRgNC10YHRg9GA0YHQvtCyJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgY29sbGVjdEFuaW1hdGlvbjogQW5pbWF0aW9uQ2xpcCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBjY1Byb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0JTQu9C40YLQtdC70YzQvdC+0YHRgtGMINC/0LvQsNCy0L3QvtCz0L4g0L/QtdGA0LXRhdC+0LTQsCDQvNC10LbQtNGDINCw0L3QuNC80LDRhtC40Y/QvNC4JyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGNyb3NzRmFkZUR1cmF0aW9uOiBudW1iZXIgPSAwLjI7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50U3RhdGU6IFBsYXllclN0YXRlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUGxheWVyQW5pbWF0aW9uQ29tcG9uZW50XSBTa2VsZXRhbEFuaW1hdGlvbiDQvdC1INC90LDQt9C90LDRh9C10L0hJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCU0L7QsdCw0LLQu9GP0LXQvCDQutC70LjQv9GLINCyIFNrZWxldGFsQW5pbWF0aW9uLCDQtdGB0LvQuCDQuNGFINGC0LDQvCDQtdGJ0ZEg0L3QtdGCLlxyXG4gICAgICAgIHRoaXMuUmVnaXN0ZXJBbmltYXRpb24odGhpcy5zdGF5QW5pbWF0aW9uKTtcclxuICAgICAgICB0aGlzLlJlZ2lzdGVyQW5pbWF0aW9uKHRoaXMud2Fsa0FuaW1hdGlvbik7XHJcbiAgICAgICAgdGhpcy5SZWdpc3RlckFuaW1hdGlvbih0aGlzLmNvbGxlY3RBbmltYXRpb24pO1xyXG5cclxuICAgICAgICAvLyDQndCw0YfQsNC70YzQvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC/0LXRgNGB0L7QvdCw0LbQsC5cclxuICAgICAgICB0aGlzLlNldFN0YXRlKFBsYXllclN0YXRlLlN0YXkpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgUmVnaXN0ZXJBbmltYXRpb24oY2xpcDogQW5pbWF0aW9uQ2xpcCB8IG51bGwpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWNsaXAgfHwgIXRoaXMuc2tlbGV0YWxBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0JLRgdC1INC+0YHQvdC+0LLQvdGL0LUg0LDQvdC40LzQsNGG0LjQuCDQv9C10YDRgdC+0L3QsNC20LAg0LTQvtC70LbQvdGLINC30LDRhtC40LrQu9C40LLQsNGC0YzRgdGPLlxyXG4gICAgICAgIGNsaXAud3JhcE1vZGUgPSBBbmltYXRpb25DbGlwLldyYXBNb2RlLkxvb3A7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnNrZWxldGFsQW5pbWF0aW9uLmNsaXBzLmluZGV4T2YoY2xpcCkgPT09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2tlbGV0YWxBbmltYXRpb24uYWRkQ2xpcChjbGlwKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIFNldFN0YXRlKHN0YXRlOiBQbGF5ZXJTdGF0ZSk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQndC1INC/0LXRgNC10LrQu9GO0YfQsNC10Lwg0LDQvdC40LzQsNGG0LjRjiDQutCw0LbQtNGL0Lkg0LrQsNC00YAsXHJcbiAgICAgICAgLy8g0LXRgdC70Lgg0YHQvtGB0YLQvtGP0L3QuNC1INC/0LXRgNGB0L7QvdCw0LbQsCDQvdC1INC40LfQvNC10L3QuNC70L7RgdGMLlxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZSA9PT0gc3RhdGUpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHRhcmdldEFuaW1hdGlvbjogQW5pbWF0aW9uQ2xpcCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgICAgICBzd2l0Y2ggKHN0YXRlKSB7XHJcbiAgICAgICAgICAgIGNhc2UgUGxheWVyU3RhdGUuU3RheTpcclxuICAgICAgICAgICAgICAgIHRhcmdldEFuaW1hdGlvbiA9IHRoaXMuc3RheUFuaW1hdGlvbjtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBQbGF5ZXJTdGF0ZS5XYWxrOlxyXG4gICAgICAgICAgICAgICAgdGFyZ2V0QW5pbWF0aW9uID0gdGhpcy53YWxrQW5pbWF0aW9uO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGNhc2UgUGxheWVyU3RhdGUuQ29sbGVjdDpcclxuICAgICAgICAgICAgICAgIHRhcmdldEFuaW1hdGlvbiA9IHRoaXMuY29sbGVjdEFuaW1hdGlvbjtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0YXJnZXRBbmltYXRpb24pIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKFxyXG4gICAgICAgICAgICAgICAgYFtQbGF5ZXJBbmltYXRpb25Db21wb25lbnRdINCQ0L3QuNC80LDRhtC40Y8g0LTQu9GPINGB0L7RgdGC0L7Rj9C90LjRjyAke1BsYXllclN0YXRlW3N0YXRlXX0g0L3QtSDQvdCw0LfQvdCw0YfQtdC90LAhYCxcclxuICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50U3RhdGUgPSBzdGF0ZTtcclxuXHJcbiAgICAgICAgLy8g0J/Qu9Cw0LLQvdC+INC/0LXRgNC10LrQu9GO0YfQsNC10LzRgdGPINC90LAg0L3Rg9C20L3Rg9GOINCw0L3QuNC80LDRhtC40Y4uXHJcbiAgICAgICAgdGhpcy5za2VsZXRhbEFuaW1hdGlvbi5jcm9zc0ZhZGUodGFyZ2V0QW5pbWF0aW9uLm5hbWUsIHRoaXMuY3Jvc3NGYWRlRHVyYXRpb24pO1xyXG4gICAgfVxyXG59XHJcbiIsImV4cG9ydCBlbnVtIFBsYXllckNoYXJhY3RlclN0YXRlIHtcclxuICAgIENoYXJhY3RlcjEsXHJcbiAgICBDaGFyYWN0ZXIyLFxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCwgVmVjMiwgVmVjMywgTm9kZSwgUmlnaWRCb2R5IH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgQnV5Wm9uZSB9IGZyb20gJy4uL0xldmVsL0J1eVpvbmUnO1xyXG5pbXBvcnQgeyBQbGF5ZXJTdGF0ZSB9IGZyb20gJy4vUGxheWVyU3RhdGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCcpXHJcbmV4cG9ydCBjbGFzcyBQbGF5ZXJNb3ZlbWVudENvbXBvbmVudCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQodGC0LDQvdC00LDRgNGC0L3QsNGPINGB0LrQvtGA0L7RgdGC0Ywg0L/QtdGA0LXQtNCy0LjQttC10L3QuNGPJyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHN0YW5kYXJkU3BlZWQ6IG51bWJlciA9IDU7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KHQutC+0YDQvtGB0YLRjCDQv9C10YDQtdC00LLQuNC20LXQvdC40Y8g0L/QvtGB0LvQtSDQv9C+0LrRg9C/0LrQuCDRg9C70YPRh9GI0LXQvdC40Y8nLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdXBncmFkZWRTcGVlZDogbnVtYmVyID0gNztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEJ1eVpvbmUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CX0L7QvdCwINC/0L7QutGD0L/QutC4INGD0LvRg9GH0YjQtdC90LjRjyDRgdC60L7RgNC+0YHRgtC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc3BlZWRVcGdyYWRlQnV5Wm9uZTogQnV5Wm9uZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Cc0L3QvtC20LjRgtC10LvRjCDRgdC60L7RgNC+0YHRgtC4INCy0L3Rg9GC0YDQuCDQt9C+0L3RiyDQv9C+0LvRjycsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgICAgIG1heDogMSxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc2xvd1NwZWVkTXVsdGlwbGllcjogbnVtYmVyID0gMC41O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0LjQt9C80LXQvdC10L3QuNGPINGC0LXQutGD0YnQtdC5INGB0LrQvtGA0L7RgdGC0LgnLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc3BlZWRDaGFuZ2VSYXRlOiBudW1iZXIgPSA1O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0L/QvtCy0L7RgNC+0YLQsCDQvNC+0LTQtdC70Lgg0LIg0LPRgNCw0LTRg9GB0LDRhSDQsiDRgdC10LrRg9C90LTRgycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQ6IG51bWJlciA9IDcyMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CU0L7Rh9C10YDQvdC40Lkg0L7QsdGK0LXQutGCINC80L7QtNC10LvQuCDQv9C10YDRgdC+0L3QsNC20LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyB2aXN1YWxOb2RlOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KLQtdC60YPRidCw0Y8g0LPQvtGA0LjQt9C+0L3RgtCw0LvRjNC90LDRjyDRgdC60L7RgNC+0YHRgtGMINC/0LXRgNGB0L7QvdCw0LbQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGN1cnJlbnRTcGVlZDogbnVtYmVyID0gMDtcclxuXHJcbiAgICBwcml2YXRlIGRpcmVjdGlvbjogVmVjMiA9IG5ldyBWZWMyKDAsIDApO1xyXG5cclxuICAgIHByaXZhdGUgcmlnaWRCb2R5OiBSaWdpZEJvZHkgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRWZWxvY2l0eTogVmVjMyA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHRhcmdldFZlbG9jaXR5OiBWZWMzID0gbmV3IFZlYzMoKTtcclxuXHJcbiAgICBwcml2YXRlIGJhc2VTcGVlZDogbnVtYmVyID0gNTtcclxuICAgIHByaXZhdGUgY3VycmVudE1vdmVTcGVlZDogbnVtYmVyID0gNTtcclxuXHJcbiAgICBwcml2YXRlIHNsb3dab25lQ291bnQ6IG51bWJlciA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1NwZWVkVXBncmFkZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIGdldCBDdXJyZW50TW92ZVNwZWVkKCk6IG51bWJlciB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuYmFzZVNwZWVkO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5yaWdpZEJvZHkgPSB0aGlzLmdldENvbXBvbmVudChSaWdpZEJvZHkpO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMucmlnaWRCb2R5KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQbGF5ZXJNb3ZlbWVudENvbnRyb2xsZXJdINCd0LAg0L7QsdGK0LXQutGC0LUgUGxheWVyINC+0YLRgdGD0YLRgdGC0LLRg9C10YIgUmlnaWRCb2R5IScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJhc2VTcGVlZCA9IHRoaXMuc3RhbmRhcmRTcGVlZDtcclxuICAgICAgICB0aGlzLmN1cnJlbnRNb3ZlU3BlZWQgPSB0aGlzLnN0YW5kYXJkU3BlZWQ7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlVG9VcGdyYWRlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbVVwZ3JhZGUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tVXBncmFkZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlVG9VcGdyYWRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lIHx8ICF0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5pc1N1YnNjcmliZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lLmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25TcGVlZFVwZ3JhZGVQdXJjaGFzZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyDQn9GA0L7QstC10YDRj9C10LwsINC90LUg0LHRi9C70L4g0LvQuCDRg9C70YPRh9GI0LXQvdC40LUg0LrRg9C/0LvQtdC90L4g0YDQsNC90LXQtS5cclxuICAgICAgICBpZiAodGhpcy5zcGVlZFVwZ3JhZGVCdXlab25lLklzUHVyY2hhc2VkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQXBwbHlTcGVlZFVwZ3JhZGUoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21VcGdyYWRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc1N1YnNjcmliZWQpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3BlZWRVcGdyYWRlQnV5Wm9uZSAmJiB0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLnNwZWVkVXBncmFkZUJ1eVpvbmUuZXZlbnRzLm9mZihcclxuICAgICAgICAgICAgICAgIEJ1eVpvbmUuRVZFTlRfUFVSQ0hBU0VfQ09NUExFVEVELFxyXG4gICAgICAgICAgICAgICAgdGhpcy5PblNwZWVkVXBncmFkZVB1cmNoYXNlZCxcclxuICAgICAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25TcGVlZFVwZ3JhZGVQdXJjaGFzZWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5BcHBseVNwZWVkVXBncmFkZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgQXBwbHlTcGVlZFVwZ3JhZGUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTcGVlZFVwZ3JhZGVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaXNTcGVlZFVwZ3JhZGVkID0gdHJ1ZTtcclxuICAgICAgICB0aGlzLmJhc2VTcGVlZCA9IHRoaXMudXBncmFkZWRTcGVlZDtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coYFtQbGF5ZXJNb3ZlbWVudF0gU3BlZWQgdXBncmFkZWQgdG8gJHt0aGlzLnVwZ3JhZGVkU3BlZWR9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQktGL0LfRi9Cy0LDQtdGC0YHRjyDQv9GA0Lgg0LLRhdC+0LTQtSDQuNCz0YDQvtC60LAg0LIg0LfQvtC90YMg0LfQsNC80LXQtNC70LXQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBFbnRlclNsb3dab25lKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuc2xvd1pvbmVDb3VudCsrO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLRi9C30YvQstCw0LXRgtGB0Y8g0L/RgNC4INCy0YvRhdC+0LTQtSDQuNCz0YDQvtC60LAg0LjQtyDQt9C+0L3RiyDQt9Cw0LzQtdC00LvQtdC90LjRjy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEV4aXRTbG93Wm9uZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnNsb3dab25lQ291bnQgPSBNYXRoLm1heCgwLCB0aGlzLnNsb3dab25lQ291bnQgLSAxKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YHRgtCw0LLQu9C10L0g0LTQu9GPINGB0L7QstC80LXRgdGC0LjQvNC+0YHRgtC4INGBINGB0YPRidC10YHRgtCy0YPRjtGJ0LjQvNC4INCy0YvQt9C+0LLQsNC80Lgg0LjQtyBQbGF5ZXIuXHJcbiAgICAgKiDQodC+0YHRgtC+0Y/QvdC40LUgQ29sbGVjdCDQsdC+0LvRjNGI0LUg0L3QtSDQstC70LjRj9C10YIg0L3QsCDRgdC60L7RgNC+0YHRgtGMINC/0LXRgNC10LTQstC40LbQtdC90LjRjy5cclxuICAgICAqL1xyXG4gICAgcHVibGljIENoYW5nZVN0YXRlKF9zdGF0ZTogUGxheWVyU3RhdGUpOiB2b2lkIHtcclxuICAgICAgICAvLyDQl9Cw0LzQtdC00LvQtdC90LjQtSDRgtC10L/QtdGA0Ywg0L7Qv9GA0LXQtNC10LvRj9C10YLRgdGPINC90LDRhdC+0LbQtNC10L3QuNC10Lwg0LIg0LfQvtC90LUg0L/QvtC70Y8uXHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIHNldERpcmVjdGlvbih4OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHggPSB4ICogLTE7XHJcbiAgICAgICAgdGhpcy5kaXJlY3Rpb24uc2V0KHgsIHopO1xyXG5cclxuICAgICAgICAvLyDQndC1INC00L7Qv9GD0YHQutCw0LXQvCDRg9GB0LrQvtGA0LXQvdC40Y8g0L/RgNC4INC00LjQsNCz0L7QvdCw0LvRjNC90L7QvCDQtNCy0LjQttC10L3QuNC4LlxyXG4gICAgICAgIGlmICh0aGlzLmRpcmVjdGlvbi5sZW5ndGhTcXIoKSA+IDEpIHtcclxuICAgICAgICAgICAgdGhpcy5kaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHVwZGF0ZShkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5yaWdpZEJvZHkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g0J/QvtC70YPRh9Cw0LXQvCDRgtC10LrRg9GJ0YPRjiDRgdC60L7RgNC+0YHRgtGMINGC0LXQu9CwLlxyXG4gICAgICAgIHRoaXMucmlnaWRCb2R5LmdldExpbmVhclZlbG9jaXR5KHRoaXMuY3VycmVudFZlbG9jaXR5KTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50U3BlZWQgPSBNYXRoLnNxcnQoXHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudFZlbG9jaXR5LnggKiB0aGlzLmN1cnJlbnRWZWxvY2l0eS54ICtcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFZlbG9jaXR5LnogKiB0aGlzLmN1cnJlbnRWZWxvY2l0eS56LFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vINCe0L/RgNC10LTQtdC70Y/QtdC8INGG0LXQu9C10LLRg9GOINGB0LrQvtGA0L7RgdGC0Ywg0YEg0YPRh9GR0YLQvtC8INC30L7QvdGLINC30LDQvNC10LTQu9C10L3QuNGPLlxyXG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWVkID1cclxuICAgICAgICAgICAgdGhpcy5iYXNlU3BlZWQgKiAodGhpcy5zbG93Wm9uZUNvdW50ID4gMCA/IHRoaXMuc2xvd1NwZWVkTXVsdGlwbGllciA6IDEpO1xyXG5cclxuICAgICAgICAvLyDQn9C70LDQstC90L4g0LjQt9C80LXQvdGP0LXQvCDRgtC10LrRg9GJ0YPRjiDRgdC60L7RgNC+0YHRgtGMLlxyXG4gICAgICAgIHRoaXMuY3VycmVudE1vdmVTcGVlZCA9IHRoaXMuTW92ZVRvd2FyZHMoXHJcbiAgICAgICAgICAgIHRoaXMuY3VycmVudE1vdmVTcGVlZCxcclxuICAgICAgICAgICAgdGFyZ2V0U3BlZWQsXHJcbiAgICAgICAgICAgIHRoaXMuc3BlZWRDaGFuZ2VSYXRlICogZGVsdGFUaW1lLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vINCj0L/RgNCw0LLQu9GP0LXQvCDRgdC60L7RgNC+0YHRgtGM0Y4g0L/QviBYINC4IFouXHJcbiAgICAgICAgLy8g0KHQutC+0YDQvtGB0YLRjCDQv9C+IFkg0YHQvtGF0YDQsNC90Y/QtdC8LCDRh9GC0L7QsdGLINC90LUg0LzQtdGI0LDRgtGMINCz0YDQsNCy0LjRgtCw0YbQuNC4LlxyXG4gICAgICAgIHRoaXMudGFyZ2V0VmVsb2NpdHkuc2V0KFxyXG4gICAgICAgICAgICB0aGlzLmRpcmVjdGlvbi54ICogdGhpcy5jdXJyZW50TW92ZVNwZWVkLFxyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRWZWxvY2l0eS55LFxyXG4gICAgICAgICAgICB0aGlzLmRpcmVjdGlvbi55ICogdGhpcy5jdXJyZW50TW92ZVNwZWVkLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMucmlnaWRCb2R5LnNldExpbmVhclZlbG9jaXR5KHRoaXMudGFyZ2V0VmVsb2NpdHkpO1xyXG5cclxuICAgICAgICAvLyDQn9C+0LLQvtGA0LDRh9C40LLQsNC10Lwg0YLQvtC70YzQutC+INCy0LjQt9GD0LDQu9GM0L3Rg9GOINC80L7QtNC10LvRjC5cclxuICAgICAgICBpZiAodGhpcy52aXN1YWxOb2RlICYmIHRoaXMuZGlyZWN0aW9uLmxlbmd0aFNxcigpID4gMC4wMDAxKSB7XHJcbiAgICAgICAgICAgIHRoaXMucm90YXRlTW9kZWwoZGVsdGFUaW1lKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBNb3ZlVG93YXJkcyhjdXJyZW50OiBudW1iZXIsIHRhcmdldDogbnVtYmVyLCBtYXhEZWx0YTogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgICAgICBpZiAoTWF0aC5hYnModGFyZ2V0IC0gY3VycmVudCkgPD0gbWF4RGVsdGEpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHRhcmdldDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybiBjdXJyZW50ICsgTWF0aC5zaWduKHRhcmdldCAtIGN1cnJlbnQpICogbWF4RGVsdGE7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByb3RhdGVNb2RlbChkZWx0YVRpbWU6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy52aXN1YWxOb2RlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vINCf0YDQtdC00L/QvtC70LDQs9Cw0LXRgtGB0Y8sINGH0YLQviDQvNC+0LTQtdC70Ywg0LjQt9C90LDRh9Cw0LvRjNC90L4g0YHQvNC+0YLRgNC40YIg0LLQtNC+0LvRjCArWi5cclxuICAgICAgICBjb25zdCB0YXJnZXRBbmdsZSA9IChNYXRoLmF0YW4yKHRoaXMuZGlyZWN0aW9uLngsIHRoaXMuZGlyZWN0aW9uLnkpICogMTgwKSAvIE1hdGguUEk7XHJcblxyXG4gICAgICAgIGNvbnN0IGN1cnJlbnRBbmdsZSA9IHRoaXMudmlzdWFsTm9kZS5ldWxlckFuZ2xlcy55O1xyXG5cclxuICAgICAgICBjb25zdCBkaWZmZXJlbmNlID0gKCgoKHRhcmdldEFuZ2xlIC0gY3VycmVudEFuZ2xlICsgNTQwKSAlIDM2MCkgKyAzNjApICUgMzYwKSAtIDE4MDtcclxuXHJcbiAgICAgICAgY29uc3QgbWF4U3RlcCA9IHRoaXMucm90YXRpb25TcGVlZCAqIGRlbHRhVGltZTtcclxuXHJcbiAgICAgICAgY29uc3Qgc3RlcCA9IE1hdGgubWF4KC1tYXhTdGVwLCBNYXRoLm1pbihtYXhTdGVwLCBkaWZmZXJlbmNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMudmlzdWFsTm9kZS5zZXRSb3RhdGlvbkZyb21FdWxlcigwLCBjdXJyZW50QW5nbGUgKyBzdGVwLCAwKTtcclxuICAgIH1cclxufVxyXG4iLCJleHBvcnQgZW51bSBQbGF5ZXJTdGF0ZSB7XHJcbiAgICBTdGF5LFxyXG4gICAgV2FsayxcclxuICAgIENvbGxlY3QsXHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgRW51bSwgUHJlZmFiIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUG9vbEl0ZW1UeXBlIH0gZnJvbSAnLi9Qb29sSXRlbVR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdQb29sSXRlbURhdGEnKVxyXG5leHBvcnQgY2xhc3MgUG9vbEl0ZW1EYXRhIHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogRW51bShQb29sSXRlbVR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0L7QsdGK0LXQutGC0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBUeXBlID0gUG9vbEl0ZW1UeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQcmVmYWIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cf0YDQtdGE0LDQsSDQvtCx0YrQtdC60YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIE9iamVjdFByZWZhYjogUHJlZmFiIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0J3QsNGH0LDQu9GM0L3QvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC+0LHRitC10LrRgtC+0LInLFxyXG4gICAgICAgIG1pbjogMCxcclxuICAgICAgICBzdGVwOiAxLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBJbml0aWFsaXphdGlvbkFtb3VudCA9IDU7XHJcbn1cclxuIiwiZXhwb3J0IGVudW0gUG9vbEl0ZW1UeXBlIHtcclxuICAgIEZsb3dlcnMsXHJcbiAgICBNdXNocm9vbXMsXHJcbiAgICBCZXJyaWVzLFxyXG4gICAgTW9uZXksXHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IEJ1eVpvbmUgfSBmcm9tICcuLi9MZXZlbC9CdXlab25lJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnUHVyY2hhc2VRdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBQdXJjaGFzZVF1ZXN0IGV4dGVuZHMgUXVlc3Qge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBCdXlab25lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQl9C+0L3QsCDQv9C+0LrRg9C/0LrQuCwg0LfQsCDQt9Cw0LLQtdGA0YjQtdC90LjQtdC8INC60L7RgtC+0YDQvtC5INGB0LvQtdC00LjRgiDQt9Cw0LTQsNC90LjQtScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGZpZWxkQnV5Wm9uZTogQnV5Wm9uZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICBwcml2YXRlIGlzSW5pdGlhbGl6ZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc0luaXRpYWxpemVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tQdXJjaGFzZVF1ZXN0XSBCdXlab25lIGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5DaGVja1B1cmNoYXNlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9GA0L7QstC10YDRj9C10YIg0YHQvtGB0YLQvtGP0L3QuNC1INC/0L7QutGD0L/QutC4LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENoZWNrUHVyY2hhc2UoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmZpZWxkQnV5Wm9uZSB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmZpZWxkQnV5Wm9uZS5Jc1B1cmNoYXNlZCkge1xyXG4gICAgICAgICAgICB0aGlzLkNvbXBsZXRlUXVlc3QoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5VcGRhdGVQdXJjaGFzZVByb2dyZXNzKFxyXG4gICAgICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5Db2xsZWN0ZWRBbW91bnQsXHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRCdXlab25lLlB1cmNoYXNlQ29zdCxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLlN1YnNjcmliZVRvUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCf0L7QtNC/0LjRgdGL0LLQsNC10YLRgdGPINC90LAg0LfQsNCy0LXRgNGI0LXQvdC40LUg0L/QvtC60YPQv9C60LguXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlVG9QdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8IHRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLCB0aGlzLk9uUHVyY2hhc2VQcm9ncmVzcywgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuZmllbGRCdXlab25lLmV2ZW50cy5vbihcclxuICAgICAgICAgICAgQnV5Wm9uZS5FVkVOVF9QVVJDSEFTRV9DT01QTEVURUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25QdXJjaGFzZUNvbXBsZXRlZCxcclxuICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGC0L/QuNGB0YvQstCw0LXRgtGB0Y8g0L7RgiDQt9Cw0LLQtdGA0YjQtdC90LjRjyDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21QdXJjaGFzZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuZmllbGRCdXlab25lIHx8ICF0aGlzLmlzU3Vic2NyaWJlZCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX1BST0dSRVNTLFxyXG4gICAgICAgICAgICB0aGlzLk9uUHVyY2hhc2VQcm9ncmVzcyxcclxuICAgICAgICAgICAgdGhpcyxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLmZpZWxkQnV5Wm9uZS5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBCdXlab25lLkVWRU5UX1BVUkNIQVNFX0NPTVBMRVRFRCxcclxuICAgICAgICAgICAgdGhpcy5PblB1cmNoYXNlQ29tcGxldGVkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0YDQsNCx0L7RgtGH0LjQuiDQt9Cw0LLQtdGA0YjQtdC90LjRjyDQv9C+0LrRg9C/0LrQuC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblB1cmNoYXNlQ29tcGxldGVkKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuQ29tcGxldGVRdWVzdCgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINC30LDQtNCw0L3QuNC1LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENvbXBsZXRlUXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5VbnN1YnNjcmliZUZyb21QdXJjaGFzZSgpO1xyXG5cclxuICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKCdbUHVyY2hhc2VRdWVzdF0gUXVlc3QgY29tcGxldGVkIScpO1xyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBvbkVuYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5pc0luaXRpYWxpemVkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuQ2hlY2tQdXJjaGFzZSgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUHVyY2hhc2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFVwZGF0ZVB1cmNoYXNlUHJvZ3Jlc3MoY29sbGVjdGVkQW1vdW50OiBudW1iZXIsIHB1cmNoYXNlQ29zdDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBwdXJjaGFzZUNvc3QgPiAwID8gTWF0aC5taW4oY29sbGVjdGVkQW1vdW50IC8gcHVyY2hhc2VDb3N0LCAxKSA6IDE7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8ucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIucHJvZ3Jlc3MgPSBwcm9ncmVzcztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8uY291bnRlckxhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LmNvdW50ZXJMYWJlbC5zdHJpbmcgPSBgJHtjb2xsZWN0ZWRBbW91bnR9LyR7cHVyY2hhc2VDb3N0fWA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgT25QdXJjaGFzZVByb2dyZXNzKGNvbGxlY3RlZEFtb3VudDogbnVtYmVyLCBwdXJjaGFzZUNvc3Q6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVXBkYXRlUHVyY2hhc2VQcm9ncmVzcyhjb2xsZWN0ZWRBbW91bnQsIHB1cmNoYXNlQ29zdCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBFdmVudFRhcmdldCwgU3ByaXRlRnJhbWUgfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBQbGF5YWJsZUFuYWx5dGljcyB9IGZyb20gJy4uLy4uL0FuYWx5dGljcy9QbGF5YWJsZUFuYWx5dGljcyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0JylcclxuZXhwb3J0IGNsYXNzIFF1ZXN0IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGB0YIg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFRleHQgPSAnJztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6XHJcbiAgICAgICAgICAgICfQndCw0LfQstCw0L3QuNC1INCw0L3QsNC70LjRgtC40YfQtdGB0LrQvtCz0L4g0YHQvtCx0YvRgtC40Y8g0L/RgNC4INC30LDQstC10YDRiNC10L3QuNC4INC30LDQtNCw0L3QuNGPLiDQntGB0YLQsNCy0YzRgtC1INC/0YPRgdGC0YvQvCwg0YfRgtC+0LHRiyDQvdC1INC+0YLQv9GA0LDQstC70Y/RgtGMINGB0L7QsdGL0YLQuNC1LicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFuYWx5dGljc0V2ZW50TmFtZSA9ICcnO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LzQtdC10YIg0LvQuCDQt9Cw0LTQsNC90LjQtSDRhtC10LvQtdCy0L7QuSDQvtCx0YrQtdC60YInLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBoYXNUYXJnZXQgPSBmYWxzZTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cm0LXQu9C10LLQvtC5INC+0LHRitC10LrRgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICAgICAgdmlzaWJsZSgpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuaGFzVGFyZ2V0O1xyXG4gICAgICAgIH0sXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHRhcmdldE5vZGU6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INCw0LrRgtC40LLQuNGA0YPRjtGC0YHRjyDQv9GA0Lgg0L3QsNGH0LDQu9C1INC60LLQtdGB0YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGFjdGl2YXRlT25Jbml0OiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INC00LXQsNC60YLQuNCy0LjRgNGD0Y7RgtGB0Y8g0L/RgNC4INC90LDRh9Cw0LvQtSDQutCy0LXRgdGC0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBkZWFjdGl2YXRlT25Jbml0OiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INC00LXQsNC60YLQuNCy0LjRgNGD0Y7RgtGB0Y8g0L/RgNC4INC30LDQstC10YDRiNC10L3QuNC4INC60LLQtdGB0YLQsCcsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGRlYWN0aXZhdGVPbkNvbXBsZXRlOiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFtOb2RlXSxcclxuICAgICAgICB0b29sdGlwOiAn0J7QsdGK0LXQutGC0YssINC60L7RgtC+0YDRi9C1INCw0LrRgtC40LLQuNGA0YPRjtGC0YHRjyDQv9GA0Lgg0LfQsNCy0LXRgNGI0LXQvdC40Lgg0LrQstC10YHRgtCwJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgYWN0aXZhdGVPbkNvbXBsZXRlOiBOb2RlW10gPSBbXTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQr9Cy0LvRj9C10YLRgdGPINC70Lgg0LfQsNC00LDQvdC40LUg0YDQtdGB0YPRgNGB0L3Ri9C8JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgaXNSZXNvdXJjZVR5cGVRdWVzdCA9IGZhbHNlO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogU3ByaXRlRnJhbWUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LrQvtC90LrQsCDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0SWNvbjogU3ByaXRlRnJhbWUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgcXVlc3RWaWV3OiBRdWVzdFZpZXcgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgcGxheWVyOiBQbGF5ZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIF9pc0NvbXBsZXRlID0gZmFsc2U7XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBFVkVOVF9DT01QTEVURUQgPSAncXVlc3QtY29tcGxldGVkJztcclxuXHJcbiAgICBwdWJsaWMgcmVhZG9ubHkgZXZlbnRzID0gbmV3IEV2ZW50VGFyZ2V0KCk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQmNC90LjRhtC40LDQu9C40LfQuNGA0YPQtdGCINC30LDQtNCw0L3QuNC1LCDQv9C10YDQtdC00LDQstCw0Y8g0LXQvNGDINCy0LjQt9GD0LDQu9GM0L3QvtC1INC/0YDQtdC00YHRgtCw0LLQu9C10L3QuNC1INC4INC40LPRgNC+0LrQsC5cclxuICAgICAqL1xyXG4gICAgcHVibGljIEluaXQocXVlc3RWaWV3OiBRdWVzdFZpZXcsIHBsYXllcjogUGxheWVyKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5xdWVzdFZpZXcgPSBxdWVzdFZpZXc7XHJcbiAgICAgICAgdGhpcy5wbGF5ZXIgPSBwbGF5ZXI7XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3RWaWV3LlVwZGF0ZUJhY2tncm91bmQodGhpcy5pc1Jlc291cmNlVHlwZVF1ZXN0KTtcclxuICAgICAgICB0aGlzLnF1ZXN0Vmlldy5TZXRJY29uKHRoaXMucXVlc3RJY29uKTtcclxuXHJcbiAgICAgICAgdGhpcy5TZXROb2Rlc0FjdGl2ZSh0aGlzLmRlYWN0aXZhdGVPbkluaXQsIGZhbHNlKTtcclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuYWN0aXZhdGVPbkluaXQsIHRydWUpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQvtGB0YLQvtGP0L3QuNC1INCy0YvQv9C+0LvQvdC10L3QuNGPINC30LDQtNCw0L3QuNGPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgR2V0UmVzdWx0KCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9pc0NvbXBsZXRlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JfQsNCy0LXRgNGI0LDQtdGCINC30LDQtNCw0L3QuNC1LCDQvtGC0L/RgNCw0LLQu9GP0LXRgiDQsNC90LDQu9C40YLQuNGH0LXRgdC60L7QtSDRgdC+0LHRi9GC0LjQtSDQuCDRg9Cy0LXQtNC+0LzQu9GP0LXRgiBRdWVzdE1hbmFnZXIuXHJcbiAgICAgKi9cclxuICAgIHByb3RlY3RlZCBTZXRDb21wbGV0ZSgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5faXNDb21wbGV0ZSkgcmV0dXJuO1xyXG5cclxuICAgICAgICB0aGlzLl9pc0NvbXBsZXRlID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc3QgZXZlbnROYW1lID0gdGhpcy5hbmFseXRpY3NFdmVudE5hbWUudHJpbSgpO1xyXG5cclxuICAgICAgICBpZiAoZXZlbnROYW1lLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgUGxheWFibGVBbmFseXRpY3MuVHJhY2tFdmVudChldmVudE5hbWUpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ldmVudHMuZW1pdChRdWVzdC5FVkVOVF9DT01QTEVURUQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuZGVhY3RpdmF0ZU9uQ29tcGxldGUsIGZhbHNlKTtcclxuICAgICAgICB0aGlzLlNldE5vZGVzQWN0aXZlKHRoaXMuYWN0aXZhdGVPbkNvbXBsZXRlLCB0cnVlKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIFNldE5vZGVzQWN0aXZlKG5vZGVzOiBOb2RlW10sIGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgICAgIGZvciAoY29uc3Qgbm9kZSBvZiBub2Rlcykge1xyXG4gICAgICAgICAgICBpZiAobm9kZSAmJiBub2RlLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gYWN0aXZlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0RGVidWcnKVxyXG5leHBvcnQgY2xhc3MgUXVlc3REZWJ1ZyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFF1ZXN0VmlldyxcclxuICAgICAgICB0b29sdGlwOiAn0JLQuNC30YPQsNC70YzQvdC+0LUg0L/RgNC10LTRgdGC0LDQstC70LXQvdC40LUg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFZpZXc6IFF1ZXN0VmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUXVlc3QsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0OiBRdWVzdCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogUGxheWVyLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmNCz0YDQvtC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxheWVyOiBQbGF5ZXIgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0Vmlldykge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUXVlc3REZWJ1Z10gUXVlc3RWaWV3IGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tRdWVzdERlYnVnXSBRdWVzdCBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1F1ZXN0RGVidWddIFBsYXllciBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3QuSW5pdCh0aGlzLnF1ZXN0VmlldywgdGhpcy5wbGF5ZXIpO1xyXG5cclxuICAgICAgICBjb25zb2xlLmxvZygnW1F1ZXN0RGVidWddIFF1ZXN0IGluaXRpYWxpemVkIScpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIENvbXBvbmVudCB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFF1ZXN0VGFyZ2V0TGluZSB9IGZyb20gJy4vUXVlc3RUYXJnZXRMaW5lJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnUXVlc3RNYW5hZ2VyJylcclxuZXhwb3J0IGNsYXNzIFF1ZXN0TWFuYWdlciBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYXllcixcclxuICAgICAgICB0b29sdGlwOiAn0JjQs9GA0L7QuicsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHBsYXllcjogUGxheWVyIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBRdWVzdFZpZXcsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CS0LjQt9GD0LDQu9GM0L3QvtC1INC/0YDQtdC00YHRgtCw0LLQu9C10L3QuNC1INGC0LXQutGD0YnQtdCz0L4g0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBxdWVzdFZpZXc6IFF1ZXN0VmlldyB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogW1F1ZXN0XSxcclxuICAgICAgICB0b29sdGlwOiAn0J/QvtGB0LvQtdC00L7QstCw0YLQtdC70YzQvdC+0YHRgtGMINC30LDQtNCw0L3QuNC5JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RzOiBRdWVzdFtdID0gW107XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBRdWVzdFRhcmdldExpbmUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQvtGC0L7QsdGA0LDQttC10L3QuNGPINC/0YPRgtC4INC6INGG0LXQu9C4INC30LDQtNCw0L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RUYXJnZXRMaW5lOiBRdWVzdFRhcmdldExpbmUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRRdWVzdEluZGV4ID0gMDtcclxuXHJcbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnBsYXllcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUXVlc3RNYW5hZ2VyXSBQbGF5ZXIgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucXVlc3RWaWV3KSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tRdWVzdE1hbmFnZXJdIFF1ZXN0VmlldyBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0cy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgY29uc29sZS53YXJuKCdbUXVlc3RNYW5hZ2VyXSBRdWVzdCBsaXN0IGlzIGVtcHR5IScpO1xyXG4gICAgICAgICAgICB0aGlzLkhpZGVRdWVzdFZpZXcoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5xdWVzdFZpZXcubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG5cclxuICAgICAgICB0aGlzLlN0YXJ0Q3VycmVudFF1ZXN0KCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0L/Rg9GB0LrQsNC10YIg0YLQtdC60YPRidC10LUg0LfQsNC00LDQvdC40LUuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgU3RhcnRDdXJyZW50UXVlc3QoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcXVlc3QgPSB0aGlzLnF1ZXN0c1t0aGlzLmN1cnJlbnRRdWVzdEluZGV4XTtcclxuXHJcbiAgICAgICAgaWYgKCFxdWVzdCB8fCAhcXVlc3QuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKFxyXG4gICAgICAgICAgICAgICAgYFtRdWVzdE1hbmFnZXJdIFF1ZXN0IGF0IGluZGV4ICR7dGhpcy5jdXJyZW50UXVlc3RJbmRleH0gaXMgbWlzc2luZyBvciBpbnZhbGlkIWAsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIHRoaXMuSGlkZVF1ZXN0VmlldygpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFRhcmdldExpbmUpIHtcclxuICAgICAgICAgICAgaWYgKHF1ZXN0Lmhhc1RhcmdldCAmJiBxdWVzdC50YXJnZXROb2RlPy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnF1ZXN0VGFyZ2V0TGluZS5TZXRUYXJnZXQocXVlc3QudGFyZ2V0Tm9kZSk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnF1ZXN0VGFyZ2V0TGluZS5TZXRUYXJnZXQobnVsbCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHF1ZXN0LmV2ZW50cz8ub24oUXVlc3QuRVZFTlRfQ09NUExFVEVELCB0aGlzLk1vdmVOZXh0LCB0aGlzKTtcclxuXHJcbiAgICAgICAgcXVlc3QuSW5pdCh0aGlzLnF1ZXN0VmlldyEsIHRoaXMucGxheWVyISk7XHJcblxyXG4gICAgICAgIGNvbnNvbGUubG9nKGBbUXVlc3RNYW5hZ2VyXSBTdGFydGVkIHF1ZXN0ICR7dGhpcy5jdXJyZW50UXVlc3RJbmRleCArIDF9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C10YDQtdGF0L7QtNC40YIg0Log0YHQu9C10LTRg9GO0YnQtdC80YMg0LfQsNC00LDQvdC40Y4uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgTW92ZU5leHQoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY3VycmVudFF1ZXN0ID0gdGhpcy5xdWVzdHNbdGhpcy5jdXJyZW50UXVlc3RJbmRleF07XHJcblxyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tUXVlc3QoY3VycmVudFF1ZXN0KTtcclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50UXVlc3RJbmRleCsrO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5jdXJyZW50UXVlc3RJbmRleCA+PSB0aGlzLnF1ZXN0cy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tRdWVzdE1hbmFnZXJdIEFsbCBxdWVzdHMgY29tcGxldGVkIScpO1xyXG4gICAgICAgICAgICB0aGlzLkhpZGVRdWVzdFZpZXcoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5TdGFydEN1cnJlbnRRdWVzdCgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J7RgtC/0LjRgdGL0LLQsNC10YLRgdGPINC+0YIg0YHQvtCx0YvRgtC40Y8g0LfQsNCy0LXRgNGI0LXQvdC40Y8g0LfQsNC00LDQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmVGcm9tUXVlc3QocXVlc3Q6IFF1ZXN0IHwgbnVsbCB8IHVuZGVmaW5lZCk6IHZvaWQge1xyXG4gICAgICAgIHF1ZXN0Py5ldmVudHM/Lm9mZihRdWVzdC5FVkVOVF9DT01QTEVURUQsIHRoaXMuTW92ZU5leHQsIHRoaXMpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KHQutGA0YvQstCw0LXRgiDQstC40LfRg9Cw0LvRjNC90L7QtSDQv9GA0LXQtNGB0YLQsNCy0LvQtdC90LjQtSDQt9Cw0LTQsNC90LjQuS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBIaWRlUXVlc3RWaWV3KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnF1ZXN0Vmlldz8uaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RUYXJnZXRMaW5lPy5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RUYXJnZXRMaW5lLlNldFRhcmdldChudWxsKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjdXJyZW50UXVlc3QgPSB0aGlzLnF1ZXN0cz8uW3RoaXMuY3VycmVudFF1ZXN0SW5kZXhdO1xyXG5cclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbVF1ZXN0KGN1cnJlbnRRdWVzdCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBOb2RlLCBWZWMzIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0VGFyZ2V0TGluZScpXHJcbmV4cG9ydCBjbGFzcyBRdWVzdFRhcmdldExpbmUgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQbGF5ZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CY0LPRgNC+0LosINC+0YIg0LrQvtGC0L7RgNC+0LPQviDRgdGC0YDQvtC40YLRgdGPINC70LjQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBwbGF5ZXI6IFBsYXllciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTm9kZSxcclxuICAgICAgICB0b29sdGlwOiAn0JLQuNC30YPQsNC70YzQvdCw0Y8g0L/QvtC70L7RgdC60LAgKFBsYW5lKScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGxpbmVNZXNoOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0b29sdGlwOiAn0KjQuNGA0LjQvdCwINC/0L7Qu9C+0YHQutC4JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgbGluZVdpZHRoID0gMC4xNTtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQktGL0YHQvtGC0LAg0L/QvtC70L7RgdC60Lgg0L3QsNC0INC30LXQvNC70ZHQuScsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGxpbmVIZWlnaHQgPSAwLjA1O1xyXG5cclxuICAgIHByaXZhdGUgdGFyZ2V0Tm9kZTogTm9kZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgcmVhZG9ubHkgc3RhcnRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IGVuZFBvc2l0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgZGlyZWN0aW9uID0gbmV3IFZlYzMoKTtcclxuICAgIHByaXZhdGUgcmVhZG9ubHkgbWlkZGxlUG9zaXRpb24gPSBuZXcgVmVjMygpO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICog0KPRgdGC0LDQvdCw0LLQu9C40LLQsNC10YIg0YbQtdC70Ywg0LTQu9GPINC70LjQvdC40LguXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBTZXRUYXJnZXQodGFyZ2V0OiBOb2RlIHwgbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMudGFyZ2V0Tm9kZSA9IHRhcmdldDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMubGluZU1lc2gpIHtcclxuICAgICAgICAgICAgdGhpcy5saW5lTWVzaC5hY3RpdmUgPSB0YXJnZXQgIT09IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByb3RlY3RlZCBsYXRlVXBkYXRlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5wbGF5ZXIgfHwgIXRoaXMubGluZU1lc2ggfHwgIXRoaXMudGFyZ2V0Tm9kZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyLmlzVmFsaWQgfHwgIXRoaXMudGFyZ2V0Tm9kZS5pc1ZhbGlkKSB7XHJcbiAgICAgICAgICAgIHRoaXMuU2V0VGFyZ2V0KG51bGwpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyDQn9C+0LvRg9GH0LDQtdC8INC80LjRgNC+0LLRi9C1INC60L7QvtGA0LTQuNC90LDRgtGLINC40LPRgNC+0LrQsCDQuCDRhtC10LvQuC5cclxuICAgICAgICB0aGlzLnBsYXllci5ub2RlLmdldFdvcmxkUG9zaXRpb24odGhpcy5zdGFydFBvc2l0aW9uKTtcclxuICAgICAgICB0aGlzLnRhcmdldE5vZGUuZ2V0V29ybGRQb3NpdGlvbih0aGlzLmVuZFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgLy8g0JvQuNC90LjRjyDQtNC+0LvQttC90LAg0L3QsNGF0L7QtNC40YLRjNGB0Y8g0L3QsCDRg9GA0L7QstC90LUg0LfQtdC80LvQuC5cclxuICAgICAgICB0aGlzLnN0YXJ0UG9zaXRpb24ueSA9IHRoaXMubGluZUhlaWdodDtcclxuICAgICAgICB0aGlzLmVuZFBvc2l0aW9uLnkgPSB0aGlzLmxpbmVIZWlnaHQ7XHJcblxyXG4gICAgICAgIC8vINCd0LDQv9GA0LDQstC70LXQvdC40LUg0L7RgiDQuNCz0YDQvtC60LAg0Log0YbQtdC70LguXHJcbiAgICAgICAgVmVjMy5zdWJ0cmFjdCh0aGlzLmRpcmVjdGlvbiwgdGhpcy5lbmRQb3NpdGlvbiwgdGhpcy5zdGFydFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSB0aGlzLmRpcmVjdGlvbi5sZW5ndGgoKTtcclxuXHJcbiAgICAgICAgaWYgKGRpc3RhbmNlIDw9IDAuMDEpIHtcclxuICAgICAgICAgICAgdGhpcy5saW5lTWVzaC5hY3RpdmUgPSBmYWxzZTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5kaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcblxyXG4gICAgICAgIC8vINCS0YvRh9C40YHQu9GP0LXQvCDRgdC10YDQtdC00LjQvdGDINC80LXQttC00YMg0LjQs9GA0L7QutC+0Lwg0Lgg0YbQtdC70YzRji5cclxuICAgICAgICBWZWMzLmFkZCh0aGlzLm1pZGRsZVBvc2l0aW9uLCB0aGlzLnN0YXJ0UG9zaXRpb24sIHRoaXMuZW5kUG9zaXRpb24pO1xyXG5cclxuICAgICAgICB0aGlzLm1pZGRsZVBvc2l0aW9uLm11bHRpcGx5U2NhbGFyKDAuNSk7XHJcblxyXG4gICAgICAgIC8vINCf0LXRgNC10LzQtdGJ0LDQtdC8INC/0L7Qu9C+0YHQutGDLlxyXG4gICAgICAgIHRoaXMubGluZU1lc2guc2V0V29ybGRQb3NpdGlvbih0aGlzLm1pZGRsZVBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgLy8g0JzQsNGB0YjRgtCw0LHQuNGA0YPQtdC8INC/0L4g0LTQu9C40L3QtSDQuCDRiNC40YDQuNC90LUuXHJcbiAgICAgICAgdGhpcy5saW5lTWVzaC5zZXRTY2FsZSh0aGlzLmxpbmVXaWR0aCwgMSwgZGlzdGFuY2UgLyAxMCk7XHJcblxyXG4gICAgICAgIC8vINCf0L7QstC+0YDQsNGH0LjQstCw0LXQvCDQv9C+0LvQvtGB0LrRgyDQv9C+INC90LDQv9GA0LDQstC70LXQvdC40Y4g0Log0YbQtdC70LguXHJcbiAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRoaXMuZGlyZWN0aW9uLngsIHRoaXMuZGlyZWN0aW9uLnopO1xyXG5cclxuICAgICAgICB0aGlzLmxpbmVNZXNoLnNldFdvcmxkUm90YXRpb25Gcm9tRXVsZXIoMCwgKGFuZ2xlICogMTgwKSAvIE1hdGguUEksIDApO1xyXG5cclxuICAgICAgICB0aGlzLmxpbmVNZXNoLmFjdGl2ZSA9IHRydWU7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciwgQ29tcG9uZW50LCBMYWJlbCwgUHJvZ3Jlc3NCYXIsIFNwcml0ZSwgU3ByaXRlRnJhbWUgfSBmcm9tICdjYyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1F1ZXN0VmlldycpXHJcbmV4cG9ydCBjbGFzcyBRdWVzdFZpZXcgZXh0ZW5kcyBDb21wb25lbnQge1xyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBMYWJlbCxcclxuICAgICAgICB0b29sdGlwOiAn0KLQtdC60YHRgiDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHF1ZXN0TGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBQcm9ncmVzc0JhcixcclxuICAgICAgICB0b29sdGlwOiAn0J/RgNC+0LPRgNC10YHRgSDQstGL0L/QvtC70L3QtdC90LjRjyDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHByb2dyZXNzQmFyOiBQcm9ncmVzc0JhciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogTGFiZWwsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LXQutGB0YIg0YLQtdC60YPRidC10LPQviDQv9GA0L7Qs9GA0LXRgdGB0LAg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb3VudGVyTGFiZWw6IExhYmVsIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTcHJpdGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7QvNC/0L7QvdC10L3RgiDQvtGC0L7QsdGA0LDQttC10L3QuNGPINGA0LDQvNC60Lgg0LfQsNC00LDQvdC40Y8nLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBiYWNrZ3JvdW5kU3ByaXRlOiBTcHJpdGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFNwcml0ZSxcclxuICAgICAgICB0b29sdGlwOiAn0JrQvtC80L/QvtC90LXQvdGCINC+0YLQvtCx0YDQsNC20LXQvdC40Y8g0LjQutC+0L3QutC4INC30LDQtNCw0L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcXVlc3RJY29uU3ByaXRlOiBTcHJpdGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFNwcml0ZUZyYW1lLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQoNCw0LzQutCwINC00LvRjyDRgNC10YHRg9GA0YHQvdC+0LPQviDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJlc291cmNlVHlwZUJhY2tncm91bmQ6IFNwcml0ZUZyYW1lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBTcHJpdGVGcmFtZSxcclxuICAgICAgICB0b29sdGlwOiAn0KDQsNC80LrQsCDQtNC70Y8g0L7QsdGL0YfQvdC+0LPQviDQt9Cw0LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIG5vblJlc291cmNlVHlwZUJhY2tncm91bmQ6IFNwcml0ZUZyYW1lIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0L3QvtCy0LvRj9C10YIg0YDQsNC80LrRgyDQsiDQt9Cw0LLQuNGB0LjQvNC+0YHRgtC4INC+0YIg0YLQuNC/0LAg0LfQsNC00LDQvdC40Y8uXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBVcGRhdGVCYWNrZ3JvdW5kKHJlc291cmNlVHlwZTogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5iYWNrZ3JvdW5kU3ByaXRlKSByZXR1cm47XHJcblxyXG4gICAgICAgIHRoaXMuYmFja2dyb3VuZFNwcml0ZS5zcHJpdGVGcmFtZSA9IHJlc291cmNlVHlwZVxyXG4gICAgICAgICAgICA/IHRoaXMucmVzb3VyY2VUeXBlQmFja2dyb3VuZFxyXG4gICAgICAgICAgICA6IHRoaXMubm9uUmVzb3VyY2VUeXBlQmFja2dyb3VuZDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCj0YHRgtCw0L3QsNCy0LvQuNCy0LDQtdGCINC40LrQvtC90LrRgyDQt9Cw0LTQsNC90LjRjy5cclxuICAgICAqINCV0YHQu9C4INGB0L/RgNCw0LnRgiDQvtGC0YHRg9GC0YHRgtCy0YPQtdGCLCDQutC+0LzQv9C+0L3QtdC90YIg0LjQutC+0L3QutC4INGB0LrRgNGL0LLQsNC10YLRgdGPLlxyXG4gICAgICovXHJcbiAgICBwdWJsaWMgU2V0SWNvbihzcHJpdGVGcmFtZTogU3ByaXRlRnJhbWUgfCBudWxsKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0SWNvblNwcml0ZSkgcmV0dXJuO1xyXG5cclxuICAgICAgICBpZiAoIXNwcml0ZUZyYW1lKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RJY29uU3ByaXRlLm5vZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucXVlc3RJY29uU3ByaXRlLnNwcml0ZUZyYW1lID0gc3ByaXRlRnJhbWU7XHJcbiAgICAgICAgdGhpcy5xdWVzdEljb25TcHJpdGUubm9kZS5hY3RpdmUgPSB0cnVlO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7IF9kZWNvcmF0b3IsIEVudW0gfSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBRdWVzdCB9IGZyb20gJy4vUXVlc3QnO1xyXG5pbXBvcnQgeyBRdWVzdFZpZXcgfSBmcm9tICcuL1F1ZXN0Vmlldyc7XHJcbmltcG9ydCB7IFBsYXllciB9IGZyb20gJy4uL1BsYXllci9QbGF5ZXInO1xyXG5pbXBvcnQgeyBCYWNrcGFja0NvbXBvbmVudCB9IGZyb20gJy4uL1BsYXllci9CYWNrcGFja0NvbXBvbmVudCc7XHJcbmltcG9ydCB7IFBsYW50VHlwZSB9IGZyb20gJy4uL0xldmVsL1BsYW50cy9QbGFudFR5cGUnO1xyXG5pbXBvcnQgeyBSZXNvdXJjZVF1ZXN0VHlwZSB9IGZyb20gJy4vUmVzb3VyY2VRdWVzdFR5cGUnO1xyXG5cclxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzKCdSZXNvdXJjZVF1ZXN0JylcclxuZXhwb3J0IGNsYXNzIFJlc291cmNlUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEVudW0oUmVzb3VyY2VRdWVzdFR5cGUpLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQotC40L8g0YDQtdGB0YPRgNGB0LAsINC60L7RgtC+0YDRi9C5INC90LXQvtCx0YXQvtC00LjQvNC+INC90LDQutC+0L/QuNGC0YwnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyByZXNvdXJjZVR5cGU6IFJlc291cmNlUXVlc3RUeXBlID0gUmVzb3VyY2VRdWVzdFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQndC10L7QsdGF0L7QtNC40LzQvtC1INC60L7Qu9C40YfQtdGB0YLQstC+INGA0LXRgdGD0YDRgdC+0LInLFxyXG4gICAgICAgIG1pbjogMSxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcmVxdWlyZWRBbW91bnQgPSAxMDtcclxuXHJcbiAgICBwcml2YXRlIGN1cnJlbnRBbW91bnQgPSAwO1xyXG5cclxuICAgIHByaXZhdGUgYmFja3BhY2s6IEJhY2twYWNrQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSBpc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuXHJcbiAgICBwdWJsaWMgSW5pdChxdWVzdFZpZXc6IFF1ZXN0VmlldywgcGxheWVyOiBQbGF5ZXIpOiB2b2lkIHtcclxuICAgICAgICBzdXBlci5Jbml0KHF1ZXN0VmlldywgcGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMucGxheWVyKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tSZXNvdXJjZVF1ZXN0XSBQbGF5ZXIgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmJhY2twYWNrID0gdGhpcy5wbGF5ZXIuYmFja3BhY2s7XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5iYWNrcGFjaykge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbUmVzb3VyY2VRdWVzdF0gUGxheWVyIEJhY2twYWNrIGlzIG1pc3NpbmchJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlVG9CYWNrcGFjaygpO1xyXG4gICAgICAgIHRoaXMuQ2hlY2tQcm9ncmVzcygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/RgNC+0LLQtdGA0Y/QtdGCINGC0LXQutGD0YnQtdC1INC60L7Qu9C40YfQtdGB0YLQstC+INC90YPQttC90L7Qs9C+INGA0LXRgdGD0YDRgdCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIENoZWNrUHJvZ3Jlc3MoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmJhY2twYWNrIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgc3dpdGNoICh0aGlzLnJlc291cmNlVHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLkZsb3dlcnM6XHJcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRBbW91bnQgPSB0aGlzLmJhY2twYWNrLmdldFBsYW50Q291bnQoUGxhbnRUeXBlLkZsb3dlcnMpO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcblxyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IHRoaXMuYmFja3BhY2suZ2V0UGxhbnRDb3VudChQbGFudFR5cGUuTXVzaHJvb21zKTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5CZXJyaWVzOlxyXG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50QW1vdW50ID0gdGhpcy5iYWNrcGFjay5nZXRQbGFudENvdW50KFBsYW50VHlwZS5CZXJyaWVzKTtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5Nb25leTpcclxuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IHRoaXMuYmFja3BhY2subW9uZXk7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3NWaWV3KCk7XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRBbW91bnQgPj0gdGhpcy5yZXF1aXJlZEFtb3VudCkge1xyXG4gICAgICAgICAgICB0aGlzLlNldENvbXBsZXRlKCk7XHJcbiAgICAgICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQmFja3BhY2soKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbUmVzb3VyY2VRdWVzdF0gUXVlc3QgY29tcGxldGVkIScpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHRgNCw0LHQsNGC0YvQstCw0LXRgiDQuNC30LzQtdC90LXQvdC40Y8g0YDQsNGB0YLQtdC90LjQuSDQsiDRgNGO0LrQt9Cw0LrQtS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblBsYW50c0NoYW5nZWQocGxhbnRUeXBlOiBQbGFudFR5cGUsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcmVxdWlyZWRQbGFudFR5cGUgPSB0aGlzLkdldFJlcXVpcmVkUGxhbnRUeXBlKCk7XHJcblxyXG4gICAgICAgIGlmIChyZXF1aXJlZFBsYW50VHlwZSA9PT0gbnVsbCB8fCBwbGFudFR5cGUgIT09IHJlcXVpcmVkUGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY3VycmVudEFtb3VudCA9IGFtb3VudDtcclxuICAgICAgICB0aGlzLkNoZWNrUHJvZ3Jlc3MoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHRgNCw0LHQsNGC0YvQstCw0LXRgiDQuNC30LzQtdC90LXQvdC40Y8g0LrQvtC70LjRh9C10YHRgtCy0LAg0LTQtdC90LXQsy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPbk1vbmV5Q2hhbmdlZChhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmICh0aGlzLnJlc291cmNlVHlwZSAhPT0gUmVzb3VyY2VRdWVzdFR5cGUuTW9uZXkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXJyZW50QW1vdW50ID0gYW1vdW50O1xyXG4gICAgICAgIHRoaXMuQ2hlY2tQcm9ncmVzcygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0JLQvtC30LLRgNCw0YnQsNC10YIgUGxhbnRUeXBlLCDRgdC+0L7RgtCy0LXRgtGB0YLQstGD0Y7RidC40Lkg0LfQsNC00LDQvdC40Y4uXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgR2V0UmVxdWlyZWRQbGFudFR5cGUoKTogUGxhbnRUeXBlIHwgbnVsbCB7XHJcbiAgICAgICAgc3dpdGNoICh0aGlzLnJlc291cmNlVHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLkZsb3dlcnM6XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gUGxhbnRUeXBlLkZsb3dlcnM7XHJcblxyXG4gICAgICAgICAgICBjYXNlIFJlc291cmNlUXVlc3RUeXBlLk11c2hyb29tczpcclxuICAgICAgICAgICAgICAgIHJldHVybiBQbGFudFR5cGUuTXVzaHJvb21zO1xyXG5cclxuICAgICAgICAgICAgY2FzZSBSZXNvdXJjZVF1ZXN0VHlwZS5CZXJyaWVzOlxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFBsYW50VHlwZS5CZXJyaWVzO1xyXG5cclxuICAgICAgICAgICAgZGVmYXVsdDpcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHQvdC+0LLQu9GP0LXRgiDQstC40LfRg9Cw0LvRjNC90YvQuSDQv9GA0L7Qs9GA0LXRgdGBINC30LDQtNCw0L3QuNGPLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZVByb2dyZXNzVmlldygpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBwcm9ncmVzcyA9XHJcbiAgICAgICAgICAgIHRoaXMucmVxdWlyZWRBbW91bnQgPiAwID8gTWF0aC5taW4odGhpcy5jdXJyZW50QW1vdW50IC8gdGhpcy5yZXF1aXJlZEFtb3VudCwgMSkgOiAxO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LnByb2dyZXNzQmFyKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnByb2dyZXNzQmFyLnByb2dyZXNzID0gcHJvZ3Jlc3M7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXc/LmNvdW50ZXJMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwuc3RyaW5nID0gYCR7dGhpcy5jdXJyZW50QW1vdW50fS8ke3RoaXMucmVxdWlyZWRBbW91bnR9YDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmVUb0JhY2twYWNrKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5iYWNrcGFjayB8fCB0aGlzLmlzU3Vic2NyaWJlZCB8fCB0aGlzLkdldFJlc3VsdCgpKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9uKEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX1BMQU5UU19DSEFOR0VELCB0aGlzLk9uUGxhbnRzQ2hhbmdlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9uKEJhY2twYWNrQ29tcG9uZW50LkVWRU5UX01PTkVZX0NIQU5HRUQsIHRoaXMuT25Nb25leUNoYW5nZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21CYWNrcGFjaygpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuYmFja3BhY2sgfHwgIXRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9mZihcclxuICAgICAgICAgICAgQmFja3BhY2tDb21wb25lbnQuRVZFTlRfUExBTlRTX0NIQU5HRUQsXHJcbiAgICAgICAgICAgIHRoaXMuT25QbGFudHNDaGFuZ2VkLFxyXG4gICAgICAgICAgICB0aGlzLFxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuYmFja3BhY2suZXZlbnRzLm9mZihCYWNrcGFja0NvbXBvbmVudC5FVkVOVF9NT05FWV9DSEFOR0VELCB0aGlzLk9uTW9uZXlDaGFuZ2VkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmVUb0JhY2twYWNrKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUJhY2twYWNrKCk7XHJcbiAgICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgUGxhbnRUeXBlIH0gZnJvbSAnLi4vTGV2ZWwvUGxhbnRzL1BsYW50VHlwZSc7XHJcblxyXG5leHBvcnQgZW51bSBSZXNvdXJjZVF1ZXN0VHlwZSB7XHJcbiAgICBGbG93ZXJzID0gUGxhbnRUeXBlLkZsb3dlcnMsXHJcbiAgICBNdXNocm9vbXMgPSBQbGFudFR5cGUuTXVzaHJvb21zLFxyXG4gICAgQmVycmllcyA9IFBsYW50VHlwZS5CZXJyaWVzLFxyXG4gICAgTW9uZXkgPSAzLFxyXG59XHJcbiIsIi8vIEFVVE8tR0VORVJBVEVEIGZyb20gcGFja2FnZXMvc2RrL3NyYy8g4oCUIGRvIG5vdCBlZGl0IGhlcmUuXG4vLyBTb3VyY2UgYW5kIHJhdGlvbmFsZTogcGFja2FnZXMvc2RrL3NjcmlwdHMvYnVpbGQtY29jb3MubWpzXG4vKipcbiAqIFRoZSBjb250cmFjdCBmb3IgYHBhLXNjaGVtYS5qc29uYCDigJQgc2VlIGBkb2NzL3N5c3RlbS1kZXNpZ24vMDQtc2RrLm1kYC5cbiAqXG4gKiBUaGlzIGZpbGUgdGllcyB0aHJlZSBwbGFjZXMgdG9nZXRoZXI6IHRoZSBleHRlbnNpb24vQ0xJIHByb2R1Y2VzIHRoZSBzY2hlbWEsIHRoZVxuICogd2ViIGFwcCBidWlsZHMgdGhlIGZvcm0gZnJvbSBpdCwgYW5kIHRoZSBydW50aW1lIHVzZXMgaXQgdG8ga25vdyB3aGljaFxuICogbm9kZS9jb21wb25lbnQgYSBmaWVsZCBpZCBwb2ludHMgYXQuIENoYW5naW5nIGl0cyBzaGFwZSBpcyBjaGFuZ2luZyBhIHRocmVlLXdheVxuICogY29udHJhY3Qg4oCUIGBzY2hlbWFWZXJzaW9uYCBtdXN0IGdvIHVwIHdpdGggaXQuXG4gKi9cblxuZXhwb3J0IGNvbnN0IFBBX1NDSEVNQV9WRVJTSU9OID0gMlxuXG4vKipcbiAqIEZpZWxkIHR5cGUg4oCUIHVzZWQgbGlrZSBhbiBlbnVtOiBgRmllbGRUeXBlLklNQUdFYCwgYEZpZWxkVHlwZS5WRUMzYCwg4oCmXG4gKlxuICogVGhlICoqdmFsdWVzKiogKHBsYWluIHN0cmluZ3MpIGFyZSB3aGF0IGdldHMgd3JpdHRlbiB0byBgcGEtc2NoZW1hLmpzb25gOiB0aGF0IGlzXG4gKiB0aGUgdGhyZWUtd2F5IGNvbnRyYWN0IChleHRyYWN0b3Ig4oeEIHdlYiDih4QgcnVudGltZSksIHNvIHJlbmFtaW5nIGEgbWVtYmVyIGluIGNvZGVcbiAqIGRvZXMgKipub3QqKiBjaGFuZ2UgdGhlIHN0cmluZyBvbiB0aGUgd2lyZSBhbmQgZG9lcyBub3QgbmVlZCBhIGBzY2hlbWFWZXJzaW9uYFxuICogYnVtcC4gVGhlIHJ1bnRpbWUgKGBydW50aW1lL3BhLXJ1bnRpbWUuanNgKSBpcyBwbGFpbiBKUyBhbmQgcmVhZHMgdGhpcyB2YWx1ZSBmcm9tXG4gKiBKU09OLlxuICpcbiAqIFRoZSB0eXBlIG5hbWUgYW5kIHRoZSBjb25zdCB2YWx1ZSBhcmUgYm90aCBjYWxsZWQgYEZpZWxkVHlwZWA6IFRTIGFsbG93cyBhIHZhbHVlXG4gKiBhbmQgYSB0eXBlIHdpdGggdGhlIHNhbWUgbmFtZSwgc28geW91IGdldCBib3RoIGF1dG9jb21wbGV0ZSAoYEZpZWxkVHlwZS5JTUFHRWApXG4gKiBpbiB0aGUgZWRpdG9yIGFuZCBgRmllbGRUeXBlYCB1c2FibGUgYXMgYSB0eXBlLlxuICovXG5leHBvcnQgY29uc3QgRmllbGRUeXBlID0ge1xuICBOVU1CRVI6ICdudW1iZXInLFxuICBTVFJJTkc6ICdzdHJpbmcnLFxuICBCT09MRUFOOiAnYm9vbGVhbicsXG4gIENPTE9SOiAnY29sb3InLFxuICBTRUxFQ1Q6ICdzZWxlY3QnLFxuICBJTUFHRTogJ2ltYWdlJyxcbiAgQVVESU86ICdhdWRpbycsXG4gIFZFQzI6ICd2ZWMyJyxcbiAgVkVDMzogJ3ZlYzMnLFxuICBKU09OOiAnanNvbicsXG59IGFzIGNvbnN0XG5cbmV4cG9ydCB0eXBlIEZpZWxkVHlwZSA9ICh0eXBlb2YgRmllbGRUeXBlKVtrZXlvZiB0eXBlb2YgRmllbGRUeXBlXVxuXG5leHBvcnQgaW50ZXJmYWNlIEZpZWxkVGFyZ2V0IHtcbiAga2luZDogJ3NjZW5lJ1xuICAvKipcbiAgICogRnVsbCBub2RlIHV1aWQuIFRoZSBydW50aW1lICoqdHJpZXMgaXQgZmlyc3QgYnV0IGRvZXMgbm90IHJlbHkgb24gaXQqKjogbWVhc3VyZWRcbiAgICogb24gYSByZWFsIGdhbWUgKDA4LjA5KSwgb25seSAzIG9mIDM2NTcgbm9kZXMga2VwdCB0aGVpciB1dWlkIGFmdGVyIGEgQ29jb3NcbiAgICogYnVpbGQ7IHRoZSByZXN0IGdldCBhIHJ1bnRpbWUgaWQgKGBOb2RlLjYwN2ApIHRoYXQgY2hhbmdlcyBiZXR3ZWVuIHR3byBsb2Fkcy5cbiAgICogV2hlbiB0aGUgdXVpZCBkb2VzIHN1cnZpdmUgaXQgaXMgbW9yZSByZWxpYWJsZSB0aGFuIHRoZSBwYXRoIOKAlCByZW5hbWluZyBhIG5vZGVcbiAgICogZG9lcyBub3QgYWZmZWN0IGl0IOKAlCBzbyBpdCBpcyBzdGlsbCB0cmllZCBmaXJzdC5cbiAgICovXG4gIG5vZGVVdWlkOiBzdHJpbmdcbiAgLyoqXG4gICAqIFRoZSAqKnJlYWwgbWF0Y2hpbmcga2V5KiosIG5vdCBhIGZhbGxiYWNrLiBUaGlzIGlzIHdoYXQgZmluZHMgdGhlIHRhcmdldCBmb3JcbiAgICogYWxtb3N0IGV2ZXJ5IGZpZWxkLiBTY2hlbWEtY29tcGF0aWJpbGl0eSBjaGVja3MgYmV0d2VlbiB0d28gYnVpbGRzIChgUzYtMDVgKVxuICAgKiBtdXN0IHRoZXJlZm9yZSBjb21wYXJlIGBub2RlUGF0aGAsIG5vdCBqdXN0IHRoZSBmaWVsZCBsaXN0LlxuICAgKlxuICAgKiBTZWUgYGRvY3Mvc3lzdGVtLWRlc2lnbi8wNC1zZGsubWRgIGFuZCBgcnVudGltZS9wYS1ydW50aW1lLmpzYCAoYGZpbmRUYXJnZXRzYCkuXG4gICAqL1xuICBub2RlUGF0aDogc3RyaW5nXG4gIC8qKiBOYW1lIGRlY2xhcmVkIGluIGBAY2NjbGFzcygnLi4uJylgIOKAlCBOT1QgYGNvbnN0cnVjdG9yLm5hbWVgLiAqL1xuICBjb21wb25lbnQ6IHN0cmluZ1xuICBwcm9wZXJ0eTogc3RyaW5nXG4gIC8qKlxuICAgKiBgYWxsYDogdGhlIGZpZWxkIG1lcmdlcyAqKm11bHRpcGxlIGluc3RhbmNlcyB0aGF0IHNoYXJlIHRoZSBzYW1lIGBub2RlUGF0aGAqKiDigJRcbiAgICogYSBnYW1lIG9iamVjdCB3aXRoIGEgc2NyaXB0IHRoYXQgZ290IGR1cGxpY2F0ZWQuIFRoZSBydW50aW1lIGFwcGxpZXMgdGhlIHZhbHVlXG4gICAqIHRvICoqZXZlcnkqKiBtYXRjaGluZyBub2RlLCBub3QganVzdCB0aGUgZmlyc3Qgb25lOyBldmVyeSBjb3B5IGdldHMgdGhlIHNhbWVcbiAgICogdmFsdWUuXG4gICAqXG4gICAqIEFic2VudCA9IGFwcGx5IG9ubHkgdG8gdGhlIGZpcnN0IG1hdGNoaW5nIG5vZGUgKHRoZSBzY2hlbWEgdjEgYmVoYXZpb3IpLlxuICAgKi9cbiAgbWF0Y2g/OiAnYWxsJ1xuICAvKiogTnVtYmVyIG9mIHNjZW5lIGluc3RhbmNlcyBtZXJnZWQgaW50byB0aGlzIGZpZWxkOyBwcmVzZW50IG9ubHkgd2l0aCBgbWF0Y2g6ICdhbGwnYC4gSW5mb3JtYXRpb25hbCBmb3IgdGhlIFVJLiAqL1xuICBpbnN0YW5jZXM/OiBudW1iZXJcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQYUZpZWxkIHtcbiAgLyoqXG4gICAqIFNob3J0IGBub2RlVXVpZGAgKyBgLmAgKyBwcm9wZXJ0eSBuYW1lLlxuICAgKlxuICAgKiBTdGFibGUgYWNyb3NzIG5vZGUgcmVuYW1lcywgYW5kIGRpZmZlcmVudCBmb3IgdHdvIGNvbXBvbmVudHMgb2YgdGhlIHNhbWUgdHlwZVxuICAgKiBvbiBkaWZmZXJlbnQgbm9kZXMg4oCUIHdoaWNoIGEgYmFyZSBwcm9wZXJ0eSBuYW1lIGNhbm5vdCBnaXZlIHlvdS5cbiAgICovXG4gIGlkOiBzdHJpbmdcbiAgdGFyZ2V0OiBGaWVsZFRhcmdldFxuICB0eXBlOiBGaWVsZFR5cGVcbiAgZGVmYXVsdDogdW5rbm93blxuICBzZWN0aW9uOiBzdHJpbmdcbiAgbGFiZWw6IHN0cmluZ1xuICBvcmRlcj86IG51bWJlclxuICBtaW4/OiBudW1iZXJcbiAgbWF4PzogbnVtYmVyXG4gIHN0ZXA/OiBudW1iZXJcbiAgb3B0aW9ucz86IHN0cmluZ1tdXG4gIC8qKlxuICAgKiBDaG9pY2VzIGZvciBhICoqbnVtZXJpYyBlbnVtKiogZmllbGQuIGB0eXBlYCBzdGF5cyBgbnVtYmVyYCAodGhlIHNjZW5lIHN0b3JlcyB0aGVcbiAgICogZW51bSBhcyBhIG51bWJlcik7IHRoaXMgb25seSB0ZWxscyB0aGUgd2ViIGZvcm0gdG8gcmVuZGVyIGEgZHJvcGRvd24gaW5zdGVhZCBvZiBhXG4gICAqIG51bWJlciBib3guIEFkZGl0aXZlOiBhIHJlYWRlciB0aGF0IGRvZXMgbm90IGtub3cgdGhpcyBrZXkgc3RpbGwgc2VlcyBgbnVtYmVyYC5cbiAgICovXG4gIGVudW1WYWx1ZXM/OiBBcnJheTx7IHZhbHVlOiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfT5cbiAgLyoqIFNpemUgY2FwIGZvciBpbWFnZS9hdWRpbyBmaWVsZHMgdGhlIHVzZXIgcmVwbGFjZXMgb24gdGhlIHdlYi4gKi9cbiAgbWF4Qnl0ZXM/OiBudW1iZXJcbiAgaGVscD86IHN0cmluZ1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBhU2VjdGlvbiB7XG4gIG5hbWU6IHN0cmluZ1xuICBvcmRlcjogbnVtYmVyXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGFTY2hlbWEge1xuICBzY2hlbWFWZXJzaW9uOiBudW1iZXJcbiAgLyoqXG4gICAqIFRoZSBleHRyYWN0b3IgKGBleHRyYWN0U2NoZW1hYCkgKiphbHdheXMqKiB3cml0ZXMgYCdleHBsaWNpdCdgOiBvbmx5IGZpZWxkc1xuICAgKiBtYXJrZWQgd2l0aCBgQHBhRmllbGRgIGFyZSBleHBvcnRlZC4gVGhlcmUgaXMgbm8gYXV0by1kZXRlY3QtZXZlcnktcHJvcGVydHkgbW9kZVxuICAgKiBhbnltb3JlIOKAlCBtYXJrIG5vdGhpbmcgYW5kIHRoZSBzY2hlbWEgaXMgZW1wdHksIHJhdGhlciB0aGFuIGV4cG9zaW5nIGV2ZXJ5IHNjYWxhclxuICAgKiBwcm9wZXJ0eSBvZiB0aGUgY29tcG9uZW50LlxuICAgKlxuICAgKiBUaGUgdW5pb24gc3RpbGwgaW5jbHVkZXMgYCdhdXRvJ2Agb25seSB0byAqKnJlYWQqKiBvbGQgdXBsb2FkZWQgc2NoZW1hcyAodGhlIHdlYlxuICAgKiBhbmQgcnVudGltZSBtdXN0IHRvbGVyYXRlIGl0KS4gVGhlIGV4dHJhY3RvciBuZXZlciB3cml0ZXMgdGhpcyB2YWx1ZSBhbnltb3JlLlxuICAgKi9cbiAgbW9kZTogJ2V4cGxpY2l0JyB8ICdhdXRvJ1xuICBzZWN0aW9uczogUGFTZWN0aW9uW11cbiAgZmllbGRzOiBQYUZpZWxkW11cbn1cblxuLyoqIFNob3J0ZW4gYSB1dWlkIGZvciBhIGZpZWxkIGlkLiBTaXggY2hhcmFjdGVycyBhcmUgZW5vdWdoIHRvIGRpc3Rpbmd1aXNoIHdpdGhpbiBvbmUgc2NlbmUuICovXG5leHBvcnQgY29uc3Qgc2hvcnRVdWlkID0gKHV1aWQ6IHN0cmluZyk6IHN0cmluZyA9PiB1dWlkLnJlcGxhY2UoLy0vZywgJycpLnNsaWNlKDAsIDYpXG5cbmV4cG9ydCBjb25zdCBtYWtlRmllbGRJZCA9IChub2RlVXVpZDogc3RyaW5nLCBwcm9wZXJ0eTogc3RyaW5nKTogc3RyaW5nID0+XG4gIGAke3Nob3J0VXVpZChub2RlVXVpZCl9LiR7cHJvcGVydHl9YFxuIiwiaW1wb3J0IHsgX2RlY29yYXRvciB9IGZyb20gJ2NjJztcclxuXHJcbmltcG9ydCB7IFF1ZXN0IH0gZnJvbSAnLi9RdWVzdCc7XHJcbmltcG9ydCB7IFF1ZXN0VmlldyB9IGZyb20gJy4vUXVlc3RWaWV3JztcclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vUGxheWVyL1BsYXllcic7XHJcbmltcG9ydCB7IFBsYW50U2hvcENvbXBvbmVudCB9IGZyb20gJy4uL0xldmVsL1BsYW50U2hvcENvbXBvbmVudCc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1NlbGxRdWVzdCcpXHJcbmV4cG9ydCBjbGFzcyBTZWxsUXVlc3QgZXh0ZW5kcyBRdWVzdCB7XHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IFBsYW50U2hvcENvbXBvbmVudCxcclxuICAgICAgICB0b29sdGlwOiAn0J/RgNC40LvQsNCy0L7Quiwg0L3QsCDQutC+0YLQvtGA0L7QvCDQvdC10L7QsdGF0L7QtNC40LzQviDQv9GA0L7QtNCw0LLQsNGC0Ywg0YLQvtCy0LDRgNGLJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgc2hvcDogUGxhbnRTaG9wQ29tcG9uZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICBtaW46IDEsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ca0L7Qu9C40YfQtdGB0YLQstC+INC10LTQuNC90LjRhiDRgtC+0LLQsNGA0LAsINC60L7RgtC+0YDQvtC1INC90LXQvtCx0YXQvtC00LjQvNC+INC/0YDQvtC00LDRgtGMJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcmVxdWlyZWRTYWxlczogbnVtYmVyID0gNTtcclxuXHJcbiAgICBwcml2YXRlIHNhbGVzQ291bnQ6IG51bWJlciA9IDA7XHJcbiAgICBwcml2YXRlIGlzU3Vic2NyaWJlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAgIHB1YmxpYyBvdmVycmlkZSBJbml0KHF1ZXN0VmlldzogUXVlc3RWaWV3LCBwbGF5ZXI6IFBsYXllcik6IHZvaWQge1xyXG4gICAgICAgIHN1cGVyLkluaXQocXVlc3RWaWV3LCBwbGF5ZXIpO1xyXG5cclxuICAgICAgICB0aGlzLnNhbGVzQ291bnQgPSAwO1xyXG5cclxuICAgICAgICBpZiAoIXRoaXMuc2hvcCB8fCAhdGhpcy5zaG9wLmlzVmFsaWQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1NlbGxRdWVzdF0gUGxhbnRTaG9wQ29tcG9uZW50IGlzIG5vdCBhc3NpZ25lZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3Py5xdWVzdExhYmVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVlc3RWaWV3LnF1ZXN0TGFiZWwuc3RyaW5nID0gdGhpcy5xdWVzdFRleHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZVByb2dyZXNzKCk7XHJcblxyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBTdWJzY3JpYmUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTdWJzY3JpYmVkIHx8ICF0aGlzLnNob3AgfHwgIXRoaXMuc2hvcC5pc1ZhbGlkIHx8IHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zaG9wLm5vZGUub24oUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCwgdGhpcy5Pbkl0ZW1Tb2xkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVW5zdWJzY3JpYmUoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy5zaG9wIHx8ICF0aGlzLnNob3AuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IGZhbHNlO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnNob3Aubm9kZS5vZmYoUGxhbnRTaG9wQ29tcG9uZW50LkVWRU5UX0lURU1fU09MRCwgdGhpcy5Pbkl0ZW1Tb2xkLCB0aGlzKTtcclxuXHJcbiAgICAgICAgdGhpcy5pc1N1YnNjcmliZWQgPSBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIE9uSXRlbVNvbGQoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuR2V0UmVzdWx0KCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5zYWxlc0NvdW50Kys7XHJcblxyXG4gICAgICAgIHRoaXMuVXBkYXRlUHJvZ3Jlc3MoKTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc2FsZXNDb3VudCA+PSB0aGlzLnJlcXVpcmVkU2FsZXMpIHtcclxuICAgICAgICAgICAgdGhpcy5TZXRDb21wbGV0ZSgpO1xyXG4gICAgICAgICAgICB0aGlzLlVuc3Vic2NyaWJlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgVXBkYXRlUHJvZ3Jlc3MoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1ZXN0Vmlldykge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgdGhpcy5xdWVzdFZpZXcucHJvZ3Jlc3NCYXIucHJvZ3Jlc3MgPSBNYXRoLm1pbih0aGlzLnNhbGVzQ291bnQgLyB0aGlzLnJlcXVpcmVkU2FsZXMsIDEpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMucXVlc3RWaWV3LmNvdW50ZXJMYWJlbCkge1xyXG4gICAgICAgICAgICB0aGlzLnF1ZXN0Vmlldy5jb3VudGVyTGFiZWwuc3RyaW5nID0gYCR7dGhpcy5zYWxlc0NvdW50fS8ke3RoaXMucmVxdWlyZWRTYWxlc31gO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TdWJzY3JpYmUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmUoKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIElUcmlnZ2VyRXZlbnQsIEJveENvbGxpZGVyIH0gZnJvbSAnY2MnO1xyXG5cclxuaW1wb3J0IHsgUGxheWVyIH0gZnJvbSAnLi4vLi4vR2FtZXBsYXkvUGxheWVyL1BsYXllcic7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1Nsb3dab25lQ29tcG9uZW50JylcclxuZXhwb3J0IGNsYXNzIFNsb3dab25lQ29tcG9uZW50IGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQm94Q29sbGlkZXIsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0YDQuNCz0LPQtdGAINC30L7QvdGLINC30LDQvNC10LTQu9C10L3QuNGPJyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgdHJpZ2dlckNvbGxpZGVyOiBCb3hDb2xsaWRlciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgaXNTdWJzY3JpYmVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuU3Vic2NyaWJlT25Db2xsaXNpb24oKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgb25EaXNhYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuVW5zdWJzY3JpYmVGcm9tQ29sbGlzaW9uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLlVuc3Vic2NyaWJlRnJvbUNvbGxpc2lvbigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgU3Vic2NyaWJlT25Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNTdWJzY3JpYmVkKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1Nsb3dab25lQ29tcG9uZW50XSBUcmlnZ2VyIEJveENvbGxpZGVyINC90LUg0L3QsNC30L3QsNGH0LXQvSEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckVudGVyJywgdGhpcy5PblRyaWdnZXJFbnRlciwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub24oJ29uVHJpZ2dlckV4aXQnLCB0aGlzLk9uVHJpZ2dlckV4aXQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmlzU3Vic2NyaWJlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBVbnN1YnNjcmliZUZyb21Db2xsaXNpb24oKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzU3Vic2NyaWJlZCB8fCAhdGhpcy50cmlnZ2VyQ29sbGlkZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29sbGlkZXIub2ZmKCdvblRyaWdnZXJFbnRlcicsIHRoaXMuT25UcmlnZ2VyRW50ZXIsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMudHJpZ2dlckNvbGxpZGVyLm9mZignb25UcmlnZ2VyRXhpdCcsIHRoaXMuT25UcmlnZ2VyRXhpdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuaXNTdWJzY3JpYmVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFbnRlcihldmVudDogSVRyaWdnZXJFdmVudCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50Lm90aGVyQ29sbGlkZXIubm9kZS5nZXRDb21wb25lbnQoUGxheWVyKTtcclxuXHJcbiAgICAgICAgaWYgKCFwbGF5ZXIpIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcGxheWVyLm1vdmVtZW50Q29tcG9uZW50Py5FbnRlclNsb3dab25lKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPblRyaWdnZXJFeGl0KGV2ZW50OiBJVHJpZ2dlckV2ZW50KTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLmdldENvbXBvbmVudChQbGF5ZXIpO1xyXG5cclxuICAgICAgICBpZiAoIXBsYXllcikge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBwbGF5ZXIubW92ZW1lbnRDb21wb25lbnQ/LkV4aXRTbG93Wm9uZSgpO1xyXG4gICAgfVxyXG59XHJcbiIsImltcG9ydCB7XHJcbiAgICBfZGVjb3JhdG9yLFxyXG4gICAgQ29tcG9uZW50LFxyXG4gICAgTm9kZSxcclxuICAgIFZlYzMsXHJcbiAgICBRdWF0LFxyXG4gICAgUmlnaWRCb2R5LFxyXG4gICAgRW51bSxcclxuICAgIFNrZWxldGFsQW5pbWF0aW9uLFxyXG4gICAgQW5pbWF0aW9uQ2xpcCxcclxufSBmcm9tICdjYyc7XHJcblxyXG5pbXBvcnQgeyBDb2xsZWN0b3IgfSBmcm9tICcuLi9Db2xsZWN0b3InO1xyXG5pbXBvcnQgeyBQbGFudFR5cGUgfSBmcm9tICcuLi9MZXZlbC9QbGFudHMvUGxhbnRUeXBlJztcclxuXHJcbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcygnU3RvcmFnZVdvcmtlcicpXHJcbmV4cG9ydCBjbGFzcyBTdG9yYWdlV29ya2VyIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogQ29sbGVjdG9yLFxyXG4gICAgICAgIHRvb2x0aXA6ICfQmtC+0LvQu9C10LrRgtC+0YAg0YHQvtGC0YDRg9C00L3QuNC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBjb2xsZWN0b3I6IENvbGxlY3RvciB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdHlwZTogU2tlbGV0YWxBbmltYXRpb24sXHJcbiAgICAgICAgdG9vbHRpcDogJ9CQ0L3QuNC80LDRhtC40Lgg0YHQvtGC0YDRg9C00L3QuNC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBza2VsZXRhbEFuaW1hdGlvbjogU2tlbGV0YWxBbmltYXRpb24gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEFuaW1hdGlvbkNsaXAsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CQ0L3QuNC80LDRhtC40Y8g0L7QttC40LTQsNC90LjRjycsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIGlkbGVBbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IEFuaW1hdGlvbkNsaXAsXHJcbiAgICAgICAgdG9vbHRpcDogJ9CQ0L3QuNC80LDRhtC40Y8g0LHQtdCz0LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBydW5BbmltYXRpb246IEFuaW1hdGlvbkNsaXAgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0L7Rh9C60LAg0YHQtNCw0YfQuCDRgNC10YHRg9GA0YHQvtCyINGDINC/0YDQuNC70LDQstC60LAnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBzaG9wUG9pbnQ6IE5vZGUgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHR5cGU6IE5vZGUsXHJcbiAgICAgICAgdG9vbHRpcDogJ9Cd0L7QtNCwINGB0LrQu9Cw0LTQsCBGaWVsZFN0b3JhZ2UnLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBmaWVsZFN0b3JhZ2VOb2RlOiBOb2RlIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgQHByb3BlcnR5KHtcclxuICAgICAgICB0eXBlOiBFbnVtKFBsYW50VHlwZSksXHJcbiAgICAgICAgdG9vbHRpcDogJ9Ci0LjQvyDRgNCw0YHRgtC10L3QuNC5LCDQutC+0YLQvtGA0YvQtSDQv9C10YDQtdCy0L7Qt9C40YIg0YHQvtGC0YDRg9C00L3QuNC6JyxcclxuICAgIH0pXHJcbiAgICBwdWJsaWMgcGxhbnRUeXBlOiBQbGFudFR5cGUgPSBQbGFudFR5cGUuRmxvd2VycztcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQnNCw0LrRgdC40LzQsNC70YzQvdC+0LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0YDQsNGB0YLQtdC90LjQuSDQstC+INCy0L3Rg9GC0YDQtdC90L3QtdC8INGF0YDQsNC90LjQu9C40YnQtScsXHJcbiAgICAgICAgbWluOiAxLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBtYXhQbGFudHMgPSAxMDtcclxuXHJcbiAgICBAcHJvcGVydHkoe1xyXG4gICAgICAgIHRvb2x0aXA6ICfQodC60L7RgNC+0YHRgtGMINC/0LXRgNC10LTQstC40LbQtdC90LjRjycsXHJcbiAgICAgICAgbWluOiAwLFxyXG4gICAgfSlcclxuICAgIHB1YmxpYyBtb3ZlU3BlZWQgPSA1O1xyXG5cclxuICAgIEBwcm9wZXJ0eSh7XHJcbiAgICAgICAgdG9vbHRpcDogJ9Ch0LrQvtGA0L7RgdGC0Ywg0L/QvtCy0L7RgNC+0YLQsCDQsiDQs9GA0LDQtNGD0YHQsNGFINCyINGB0LXQutGD0L3QtNGDJyxcclxuICAgICAgICBtaW46IDAsXHJcbiAgICB9KVxyXG4gICAgcHVibGljIHJvdGF0aW9uU3BlZWQgPSA3MjA7XHJcblxyXG4gICAgcHJpdmF0ZSBzdG9yZWRQbGFudHMgPSAwO1xyXG4gICAgcHJpdmF0ZSByZXNlcnZlZFBsYW50cyA9IDA7XHJcblxyXG4gICAgcHJpdmF0ZSB0YXJnZXRQb3NpdGlvbjogVmVjMyB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBvbk1vdmVDb21wbGV0ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgcHJpdmF0ZSByZWFkb25seSBtb3ZlbWVudERpcmVjdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IGN1cnJlbnRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IG5leHRQb3NpdGlvbiA9IG5ldyBWZWMzKCk7XHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IHRhcmdldFJvdGF0aW9uID0gbmV3IFF1YXQoKTtcclxuXHJcbiAgICBwcml2YXRlIGlzQXRTdG9yYWdlID0gZmFsc2U7XHJcbiAgICBwcml2YXRlIGlzQXRTaG9wID0gZmFsc2U7XHJcblxyXG4gICAgcHJpdmF0ZSBjdXJyZW50QW5pbWF0aW9uTmFtZSA9ICcnO1xyXG5cclxuICAgIHByaXZhdGUgaW5pdGlhbFdvcmxkWSA9IDA7XHJcblxyXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuaW5pdGlhbFdvcmxkWSA9IHRoaXMubm9kZS53b3JsZFBvc2l0aW9uLnk7XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5jb2xsZWN0b3IpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1N0b3JhZ2VXb3JrZXJdIENvbGxlY3RvciBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5maWVsZFN0b3JhZ2VOb2RlKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tTdG9yYWdlV29ya2VyXSBGaWVsZFN0b3JhZ2UgTm9kZSBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5zaG9wUG9pbnQpIHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcignW1N0b3JhZ2VXb3JrZXJdIFNob3AgcG9pbnQgaXMgbm90IGFzc2lnbmVkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuY29sbGVjdG9yLmNvbGxlY3Rpb25Qb2ludCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbU3RvcmFnZVdvcmtlcl0gQ29sbGVjdGlvbiBwb2ludCBpcyBub3QgYXNzaWduZWQhJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yLmFjY2VwdGVkUGxhbnRUeXBlID0gdGhpcy5wbGFudFR5cGU7XHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3IuZW5hYmxlZCA9IGZhbHNlO1xyXG5cclxuICAgICAgICB0aGlzLlBsYXlBbmltYXRpb24odGhpcy5pZGxlQW5pbWF0aW9uKTtcclxuICAgICAgICB0aGlzLk1vdmVUb1N0b3JhZ2UoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHRoaXMuUGxheUFuaW1hdGlvbih0aGlzLmlkbGVBbmltYXRpb24pO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLlVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQn9C10YDQtdC60LvRjtGH0LDQtdGCINCw0L3QuNC80LDRhtC40Y4sINC10YHQu9C4INC+0L3QsCDQvtGC0LvQuNGH0LDQtdGC0YHRjyDQvtGCINGC0LXQutGD0YnQtdC5LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFBsYXlBbmltYXRpb24oYW5pbWF0aW9uOiBBbmltYXRpb25DbGlwIHwgbnVsbCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5za2VsZXRhbEFuaW1hdGlvbiB8fCAhYW5pbWF0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRBbmltYXRpb25OYW1lID09PSBhbmltYXRpb24ubmFtZSkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmN1cnJlbnRBbmltYXRpb25OYW1lID0gYW5pbWF0aW9uLm5hbWU7XHJcbiAgICAgICAgdGhpcy5za2VsZXRhbEFuaW1hdGlvbi5wbGF5KGFuaW1hdGlvbi5uYW1lKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YLQv9GA0LDQstC70Y/QtdGCINGB0L7RgtGA0YPQtNC90LjQutCwINC6INGB0LrQu9Cw0LTRgy5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBNb3ZlVG9TdG9yYWdlKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5maWVsZFN0b3JhZ2VOb2RlIHx8ICF0aGlzLmZpZWxkU3RvcmFnZU5vZGUuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbU3RvcmFnZVdvcmtlcl0gRmllbGRTdG9yYWdlIE5vZGUgaXMgaW52YWxpZCEnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5pc0F0U3RvcmFnZSA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuaXNBdFNob3AgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3IhLmVuYWJsZWQgPSBmYWxzZTtcclxuXHJcbiAgICAgICAgdGhpcy5Nb3ZlVG8odGhpcy5maWVsZFN0b3JhZ2VOb2RlLndvcmxkUG9zaXRpb24sICgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5pc0F0U3RvcmFnZSA9IHRydWU7XHJcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdG9yIS5lbmFibGVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgICAgIHRoaXMuUGxheUFuaW1hdGlvbih0aGlzLmlkbGVBbmltYXRpb24pO1xyXG5cclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1tTdG9yYWdlV29ya2VyXSBSZWFjaGVkIHN0b3JhZ2UhJyk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGC0L/RgNCw0LLQu9GP0LXRgiDRgdC+0YLRgNGD0LTQvdC40LrQsCDQuiDQv9GA0LjQu9Cw0LLQutGDLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE1vdmVUb1Nob3AoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnNob3BQb2ludCB8fCAhdGhpcy5zaG9wUG9pbnQuaXNWYWxpZCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCdbU3RvcmFnZVdvcmtlcl0gU2hvcCBwb2ludCBpcyBpbnZhbGlkIScpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLmlzQXRTdG9yYWdlID0gZmFsc2U7XHJcbiAgICAgICAgdGhpcy5pc0F0U2hvcCA9IGZhbHNlO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3RvciEuZW5hYmxlZCA9IGZhbHNlO1xyXG5cclxuICAgICAgICB0aGlzLk1vdmVUbyh0aGlzLnNob3BQb2ludC53b3JsZFBvc2l0aW9uLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuaXNBdFNob3AgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmNvbGxlY3RvciEuZW5hYmxlZCA9IHRydWU7XHJcblxyXG4gICAgICAgICAgICB0aGlzLlBsYXlBbmltYXRpb24odGhpcy5pZGxlQW5pbWF0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbU3RvcmFnZVdvcmtlcl0gUmVhY2hlZCBzaG9wIScpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QtdGA0LXQvNC10YnQsNC10YIg0YHQvtGC0YDRg9C00L3QuNC60LAg0Log0YPQutCw0LfQsNC90L3QvtC5INC80LjRgNC+0LLQvtC5INC/0L7Qt9C40YbQuNC4LlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIE1vdmVUbyh0YXJnZXRQb3NpdGlvbjogVmVjMywgb25Db21wbGV0ZT86ICgpID0+IHZvaWQpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnRhcmdldFBvc2l0aW9uID0gbmV3IFZlYzModGFyZ2V0UG9zaXRpb24ueCwgdGhpcy5pbml0aWFsV29ybGRZLCB0YXJnZXRQb3NpdGlvbi56KTtcclxuXHJcbiAgICAgICAgdGhpcy5vbk1vdmVDb21wbGV0ZSA9IG9uQ29tcGxldGUgPz8gbnVsbDtcclxuXHJcbiAgICAgICAgdGhpcy5QbGF5QW5pbWF0aW9uKHRoaXMucnVuQW5pbWF0aW9uKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0LHQvdC+0LLQu9GP0LXRgiDQtNCy0LjQttC10L3QuNC1INC4INC/0L7QstC+0YDQvtGCINGB0L7RgtGA0YPQtNC90LjQutCwLlxyXG4gICAgICovXHJcbiAgICBwcml2YXRlIFVwZGF0ZU1vdmVtZW50KGRlbHRhVGltZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnRhcmdldFBvc2l0aW9uKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubm9kZS5nZXRXb3JsZFBvc2l0aW9uKHRoaXMuY3VycmVudFBvc2l0aW9uKTtcclxuXHJcbiAgICAgICAgdGhpcy5tb3ZlbWVudERpcmVjdGlvbi5zZXQoXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueCAtIHRoaXMuY3VycmVudFBvc2l0aW9uLngsXHJcbiAgICAgICAgICAgIDAsXHJcbiAgICAgICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24ueiAtIHRoaXMuY3VycmVudFBvc2l0aW9uLnosXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgY29uc3QgZGlzdGFuY2UgPSB0aGlzLm1vdmVtZW50RGlyZWN0aW9uLmxlbmd0aCgpO1xyXG5cclxuICAgICAgICBpZiAoZGlzdGFuY2UgPD0gMC4wNSkge1xyXG4gICAgICAgICAgICB0aGlzLkZpbmlzaE1vdmVtZW50KCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMubW92ZW1lbnREaXJlY3Rpb24ubm9ybWFsaXplKCk7XHJcblxyXG4gICAgICAgIGNvbnN0IHRhcmdldFlhdyA9XHJcbiAgICAgICAgICAgIChNYXRoLmF0YW4yKHRoaXMubW92ZW1lbnREaXJlY3Rpb24ueCwgdGhpcy5tb3ZlbWVudERpcmVjdGlvbi56KSAqIDE4MCkgLyBNYXRoLlBJO1xyXG5cclxuICAgICAgICB0aGlzLnRhcmdldFJvdGF0aW9uLnNldCh0aGlzLm5vZGUud29ybGRSb3RhdGlvbik7XHJcblxyXG4gICAgICAgIGNvbnN0IGN1cnJlbnRFdWxlciA9IHRoaXMubm9kZS5ldWxlckFuZ2xlcztcclxuXHJcbiAgICAgICAgbGV0IGFuZ2xlRGlmZmVyZW5jZSA9IHRhcmdldFlhdyAtIGN1cnJlbnRFdWxlci55O1xyXG5cclxuICAgICAgICB3aGlsZSAoYW5nbGVEaWZmZXJlbmNlID4gMTgwKSB7XHJcbiAgICAgICAgICAgIGFuZ2xlRGlmZmVyZW5jZSAtPSAzNjA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB3aGlsZSAoYW5nbGVEaWZmZXJlbmNlIDwgLTE4MCkge1xyXG4gICAgICAgICAgICBhbmdsZURpZmZlcmVuY2UgKz0gMzYwO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3Qgcm90YXRpb25TdGVwID0gdGhpcy5yb3RhdGlvblNwZWVkICogZGVsdGFUaW1lO1xyXG5cclxuICAgICAgICBjb25zdCByb3RhdGlvbkRlbHRhID0gTWF0aC5tYXgoLXJvdGF0aW9uU3RlcCwgTWF0aC5taW4ocm90YXRpb25TdGVwLCBhbmdsZURpZmZlcmVuY2UpKTtcclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFJvdGF0aW9uRnJvbUV1bGVyKFxyXG4gICAgICAgICAgICBjdXJyZW50RXVsZXIueCxcclxuICAgICAgICAgICAgY3VycmVudEV1bGVyLnkgKyByb3RhdGlvbkRlbHRhLFxyXG4gICAgICAgICAgICBjdXJyZW50RXVsZXIueixcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICBjb25zdCBtb3ZlRGlzdGFuY2UgPSBNYXRoLm1pbih0aGlzLm1vdmVTcGVlZCAqIGRlbHRhVGltZSwgZGlzdGFuY2UpO1xyXG5cclxuICAgICAgICBWZWMzLnNjYWxlQW5kQWRkKFxyXG4gICAgICAgICAgICB0aGlzLm5leHRQb3NpdGlvbixcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50UG9zaXRpb24sXHJcbiAgICAgICAgICAgIHRoaXMubW92ZW1lbnREaXJlY3Rpb24sXHJcbiAgICAgICAgICAgIG1vdmVEaXN0YW5jZSxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB0aGlzLm5vZGUuc2V0V29ybGRQb3NpdGlvbih0aGlzLm5leHRQb3NpdGlvbik7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntCx0YDQsNCx0LDRgtGL0LLQsNC10YIg0LfQsNC/0YDQvtGBINGB0LrQu9Cw0LTQsCDQvdCwINGA0LXQt9C10YDQstC40YDQvtCy0LDQvdC40LUg0LzQtdGB0YLQsC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPbkNhcGFjaXR5UmVxdWVzdChcclxuICAgICAgICBwbGFudFR5cGU6IFBsYW50VHlwZSxcclxuICAgICAgICBhbW91bnQ6IG51bWJlcixcclxuICAgICAgICBvbkNvbXBsZXRlOiAocmVzZXJ2ZWRBbW91bnQ6IG51bWJlcikgPT4gdm9pZCxcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5pc0F0U3RvcmFnZSB8fCBwbGFudFR5cGUgIT09IHRoaXMucGxhbnRUeXBlIHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoMCk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGF2YWlsYWJsZVNwYWNlID0gdGhpcy5tYXhQbGFudHMgLSB0aGlzLnN0b3JlZFBsYW50cyAtIHRoaXMucmVzZXJ2ZWRQbGFudHM7XHJcbiAgICAgICAgY29uc3QgcmVzZXJ2ZWRBbW91bnQgPSBNYXRoLm1pbihNYXRoLmZsb29yKGFtb3VudCksIE1hdGgubWF4KDAsIGF2YWlsYWJsZVNwYWNlKSk7XHJcblxyXG4gICAgICAgIHRoaXMucmVzZXJ2ZWRQbGFudHMgKz0gcmVzZXJ2ZWRBbW91bnQ7XHJcblxyXG4gICAgICAgIG9uQ29tcGxldGUocmVzZXJ2ZWRBbW91bnQpO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICog0J/QvtC70YPRh9Cw0LXRgiDRgNCw0YHRgtC10L3QuNGPLCDQtNC70Y8g0LrQvtGC0L7RgNGL0YUg0YDQsNC90LXQtSDQsdGL0LvQviDQt9Cw0YDQtdC30LXRgNCy0LjRgNC+0LLQsNC90L4g0LzQtdGB0YLQvi5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblJlc291cmNlc0NvbGxlY3RlZFJlc2VydmVkKHBsYW50VHlwZTogUGxhbnRUeXBlLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChwbGFudFR5cGUgIT09IHRoaXMucGxhbnRUeXBlIHx8IGFtb3VudCA8PSAwKSB7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGFjY2VwdGVkQW1vdW50ID0gTWF0aC5taW4oYW1vdW50LCB0aGlzLnJlc2VydmVkUGxhbnRzKTtcclxuXHJcbiAgICAgICAgaWYgKGFjY2VwdGVkQW1vdW50IDw9IDApIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5yZXNlcnZlZFBsYW50cyAtPSBhY2NlcHRlZEFtb3VudDtcclxuICAgICAgICB0aGlzLnN0b3JlZFBsYW50cyArPSBhY2NlcHRlZEFtb3VudDtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuc3RvcmVkUGxhbnRzID49IHRoaXMubWF4UGxhbnRzKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbU3RvcmFnZVdvcmtlcl0gSW52ZW50b3J5IGlzIGZ1bGwhIEdvaW5nIHRvIHNob3AuJyk7XHJcblxyXG4gICAgICAgICAgICB0aGlzLk1vdmVUb1Nob3AoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQntGB0LLQvtCx0L7QttC00LDQtdGCINC30LDRgNC10LfQtdGA0LLQuNGA0L7QstCw0L3QvdGL0LUg0LzQtdGB0YLQsC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBPblJlbGVhc2VSZXNlcnZlZChhbW91bnQ6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGlmIChhbW91bnQgPD0gMCkge1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLnJlc2VydmVkUGxhbnRzID0gTWF0aC5tYXgoMCwgdGhpcy5yZXNlcnZlZFBsYW50cyAtIGFtb3VudCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBPbkdldFJlcXVlc3QoXHJcbiAgICAgICAgcGxhbnRUeXBlOiBQbGFudFR5cGUsXHJcbiAgICAgICAgYW1vdW50OiBudW1iZXIsXHJcbiAgICAgICAgb25Db21wbGV0ZTogKHN1Y2Nlc3M6IGJvb2xlYW4pID0+IHZvaWQsXHJcbiAgICApOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMuaXNBdFNob3ApIHtcclxuICAgICAgICAgICAgb25Db21wbGV0ZShmYWxzZSk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChwbGFudFR5cGUgIT09IHRoaXMucGxhbnRUeXBlKSB7XHJcbiAgICAgICAgICAgIG9uQ29tcGxldGUoZmFsc2UpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoYW1vdW50IDw9IDAgfHwgdGhpcy5zdG9yZWRQbGFudHMgPCBhbW91bnQpIHtcclxuICAgICAgICAgICAgb25Db21wbGV0ZShmYWxzZSk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc3RvcmVkUGxhbnRzIC09IGFtb3VudDtcclxuXHJcbiAgICAgICAgY29uc29sZS5sb2coYFtTdG9yYWdlV29ya2VyXSBEZWxpdmVyZWQ6ICR7YW1vdW50fS4gUmVtYWluaW5nOiAke3RoaXMuc3RvcmVkUGxhbnRzfWApO1xyXG5cclxuICAgICAgICBvbkNvbXBsZXRlKHRydWUpO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5zdG9yZWRQbGFudHMgPD0gMCkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZygnW1N0b3JhZ2VXb3JrZXJdIEludmVudG9yeSBpcyBlbXB0eSEgUmV0dXJuaW5nIHRvIHN0b3JhZ2UuJyk7XHJcblxyXG4gICAgICAgICAgICB0aGlzLk1vdmVUb1N0b3JhZ2UoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDQl9Cw0LLQtdGA0YjQsNC10YIg0YLQtdC60YPRidC10LUg0L/QtdGA0LXQvNC10YnQtdC90LjQtS5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBGaW5pc2hNb3ZlbWVudCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0UG9zaXRpb24pIHtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFdvcmxkUG9zaXRpb24odGhpcy50YXJnZXRQb3NpdGlvbik7XHJcblxyXG4gICAgICAgIHRoaXMudGFyZ2V0UG9zaXRpb24gPSBudWxsO1xyXG5cclxuICAgICAgICB0aGlzLlBsYXlBbmltYXRpb24odGhpcy5pZGxlQW5pbWF0aW9uKTtcclxuXHJcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB0aGlzLm9uTW92ZUNvbXBsZXRlO1xyXG4gICAgICAgIHRoaXMub25Nb3ZlQ29tcGxldGUgPSBudWxsO1xyXG5cclxuICAgICAgICBjYWxsYmFjaz8uKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGdldCBzdG9yZWRBbW91bnQoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5zdG9yZWRQbGFudHM7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRW5hYmxlKCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oQ29sbGVjdG9yLkVWRU5UX0NBUEFDSVRZX1JFUVVFU1QsIHRoaXMuT25DYXBhY2l0eVJlcXVlc3QsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9uKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkUmVzZXJ2ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vbihDb2xsZWN0b3IuRVZFTlRfUkVMRUFTRV9SRVNFUlZFRCwgdGhpcy5PblJlbGVhc2VSZXNlcnZlZCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub24oQ29sbGVjdG9yLkVWRU5UX0dFVF9SRVFVRVNULCB0aGlzLk9uR2V0UmVxdWVzdCwgdGhpcyk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJvdGVjdGVkIG9uRGlzYWJsZSgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfQ0FQQUNJVFlfUkVRVUVTVCwgdGhpcy5PbkNhcGFjaXR5UmVxdWVzdCwgdGhpcyk7XHJcblxyXG4gICAgICAgIHRoaXMuY29sbGVjdG9yPy5ldmVudHMub2ZmKFxyXG4gICAgICAgICAgICBDb2xsZWN0b3IuRVZFTlRfQ09MTEVDVEVEX1JFU0VSVkVELFxyXG4gICAgICAgICAgICB0aGlzLk9uUmVzb3VyY2VzQ29sbGVjdGVkUmVzZXJ2ZWQsXHJcbiAgICAgICAgICAgIHRoaXMsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdGhpcy5jb2xsZWN0b3I/LmV2ZW50cy5vZmYoQ29sbGVjdG9yLkVWRU5UX1JFTEVBU0VfUkVTRVJWRUQsIHRoaXMuT25SZWxlYXNlUmVzZXJ2ZWQsIHRoaXMpO1xyXG5cclxuICAgICAgICB0aGlzLmNvbGxlY3Rvcj8uZXZlbnRzLm9mZihDb2xsZWN0b3IuRVZFTlRfR0VUX1JFUVVFU1QsIHRoaXMuT25HZXRSZXF1ZXN0LCB0aGlzKTtcclxuICAgIH1cclxufVxyXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIEJveENvbGxpZGVyLCBJVHJpZ2dlckV2ZW50IH0gZnJvbSBcImNjXCI7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MgfSA9IF9kZWNvcmF0b3I7XHJcblxyXG5AY2NjbGFzcyhcIlRyaWdnZXJUZXN0XCIpXHJcbmV4cG9ydCBjbGFzcyBUcmlnZ2VyVGVzdCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgc3RhcnQoKSB7XHJcbiAgICBjb25zdCBjb2xsaWRlciA9IHRoaXMuZ2V0Q29tcG9uZW50KEJveENvbGxpZGVyKTtcclxuXHJcbiAgICBpZiAoIWNvbGxpZGVyKSB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJCb3hDb2xsaWRlciBub3QgZm91bmRcIik7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb2xsaWRlci5vbihcIm9uVHJpZ2dlckVudGVyXCIsIChldmVudDogSVRyaWdnZXJFdmVudCkgPT4ge1xyXG4gICAgICBjb25zb2xlLmxvZyhcIltURVNUXSBFTlRFUjpcIiwgZXZlbnQub3RoZXJDb2xsaWRlci5ub2RlLm5hbWUpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29sbGlkZXIub24oXCJvblRyaWdnZXJTdGF5XCIsIChldmVudDogSVRyaWdnZXJFdmVudCkgPT4ge1xyXG4gICAgICBjb25zb2xlLmxvZyhcIltURVNUXSBTVEFZOlwiLCBldmVudC5vdGhlckNvbGxpZGVyLm5vZGUubmFtZSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zb2xlLmxvZyhcIltURVNUXSBMaXN0ZW5lciByZWdpc3RlcmVkOlwiLCBjb2xsaWRlci5uZWVkVHJpZ2dlckV2ZW50KTtcclxuICB9XHJcbn1cclxuIiwiLy8gQVVUTy1HRU5FUkFURUQgZnJvbSBwYWNrYWdlcy9zZGsvc3JjLyDigJQgZG8gbm90IGVkaXQgaGVyZS5cbi8vIFNvdXJjZSBhbmQgcmF0aW9uYWxlOiBwYWNrYWdlcy9zZGsvc2NyaXB0cy9idWlsZC1jb2Nvcy5tanNcbi8qKlxuICogVmVyc2lvbiBj4bunYSBgQHBhL3Nka2Ag4oCUICoqbeG7mXQqKiBo4bqxbmcgxJHhu4MgY2jhu5cgxJHhu41jIHZlcnNpb24ga2jDtG5nIHBo4bqjaSBoYXJkY29kZS5cbiAqXG4gKiBTZXJ2ZXIgc28gYG1ldGEuc2RrVmVyc2lvbmAgduG7m2kgYE1JTl9TREtfVkVSU0lPTmAsIHbDoCBlZGl0b3IgZ2hpIGdpw6EgdHLhu4sgbsOgeSB2w6BvIHBheWxvYWQga2hpIGJ1aWxkLiBIYWlcbiAqIGNo4buXIHThu7Ega2hhaSBz4buRIGzDoCBoYWkgY2jhu5cgbOG7h2NoIMSRxrDhu6NjOyBo4bqxbmcgbsOgeSDEkWkga8OobSBgcGFja2FnZS5qc29uYCAodGVzdCBgdmVyc2lvbi50ZXN0Lm1qc2Aga2hvw6EgbOG6oWkpLlxuICovXG5leHBvcnQgY29uc3QgU0RLX1ZFUlNJT04gPSAnMS4xLjAnXG4iLCJpbXBvcnQgeyBfZGVjb3JhdG9yLCBDb21wb25lbnQsIE5vZGUgfSBmcm9tICdjYyc7XHJcblxyXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBfZGVjb3JhdG9yO1xyXG5cclxuQGNjY2xhc3MoJ1dvcmxkU3RvcmFnZVZpZXcnKVxyXG5leHBvcnQgY2xhc3MgV29ybGRTdG9yYWdlVmlldyBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBbTm9kZV0gfSlcclxuICAgIHB1YmxpYyBpdGVtTm9kZXM6IE5vZGVbXSA9IFtdO1xyXG5cclxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5TZXRWYWx1ZSgwKTtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqINCe0YLQvtCx0YDQsNC20LDQtdGCINC30LDQtNCw0L3QvdC+0LUg0LrQvtC70LjRh9C10YHRgtCy0L4g0L/RgNC10LTQvNC10YLQvtCyLlxyXG4gICAgICog0JLRgdC10LPQtNCwINC+0YLQvtCx0YDQsNC20LDRjtGC0YHRjyDQv9C10YDQstGL0LUgTiDRjdC70LXQvNC10L3RgtC+0LIg0LzQsNGB0YHQuNCy0LAuXHJcbiAgICAgKi9cclxuICAgIHB1YmxpYyBTZXRWYWx1ZSh2YWx1ZTogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY291bnQgPSBOdW1iZXIuaXNGaW5pdGUodmFsdWUpXHJcbiAgICAgICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5taW4odGhpcy5pdGVtTm9kZXMubGVuZ3RoLCBNYXRoLmZsb29yKHZhbHVlKSkpXHJcbiAgICAgICAgICAgIDogMDtcclxuXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLml0ZW1Ob2Rlcy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtTm9kZXNbaV07XHJcblxyXG4gICAgICAgICAgICBpZiAoIWl0ZW0pIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpdGVtLmFjdGl2ZSA9IGkgPCBjb3VudDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbn1cclxuIl19