"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonSetup = void 0;
var __selfType = requireType("./ButtonSetup");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
// Button Setup Controller
// Configures vegetable picker buttons with interactions, positions, and materials
let ButtonSetup = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var ButtonSetup = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.uiController = this.uiController;
            this.vegetables = [
                { name: "tomato", x: -11.05 },
                { name: "pepper", x: -8.25 },
                { name: "basil", x: -5.45 },
                { name: "kale", x: -2.65 },
                { name: "bean", x: 0.15 },
                { name: "cucumber", x: 2.95 },
                { name: "lettuce", x: 5.75 },
                { name: "carrot", x: 8.55 }
            ];
        }
        __initialize() {
            super.__initialize();
            this.uiController = this.uiController;
            this.vegetables = [
                { name: "tomato", x: -11.05 },
                { name: "pepper", x: -8.25 },
                { name: "basil", x: -5.45 },
                { name: "kale", x: -2.65 },
                { name: "bean", x: 0.15 },
                { name: "cucumber", x: 2.95 },
                { name: "lettuce", x: 5.75 },
                { name: "carrot", x: 8.55 }
            ];
        }
        onAwake() {
            this.setupButtons();
        }
        setupButtons() {
            for (const veg of this.vegetables) {
                const buttonName = `Button_${veg.name}`;
                const buttonObj = this.getSceneObject().getScene().findObjectByName(buttonName);
                if (!buttonObj) {
                    debug.log(`[ButtonSetup] Button not found: ${buttonName}`);
                    continue;
                }
                // 1. Setup ScreenTransform with position and size
                let screenTransform = buttonObj.getComponent("Component.ScreenTransform");
                if (!screenTransform) {
                    screenTransform = buttonObj.addComponent("Component.ScreenTransform");
                }
                screenTransform.setLocalPosition(new vec3(veg.x, 8.5, -100));
                const rect = screenTransform.rect;
                rect.width = 2.0;
                rect.height = 2.0;
                screenTransform.rect = rect;
                // 2. Setup Image component with material reference
                let imageComponent = buttonObj.getComponent("Component.Image");
                if (imageComponent) {
                    // Asset reference will be loaded from Materials folder
                    const materialPath = `../Materials/Material_${veg.name}.mat`;
                    try {
                        const material = requireAsset(materialPath);
                        if (material) {
                            imageComponent.mainMaterial = material;
                            debug.log(`[ButtonSetup] Material loaded for ${buttonName}: ${materialPath}`);
                        }
                    }
                    catch (e) {
                        debug.log(`[ButtonSetup] Failed to load material for ${buttonName}: ${materialPath}`);
                    }
                }
                // 3. Setup Interactable for tap detection
                let interactable = buttonObj.getComponent("Component.Interactable");
                if (!interactable) {
                    interactable = buttonObj.addComponent("Component.Interactable");
                }
                // 4. Wire tap event handler to update selected vegetable
                this.wrapInteractableForTap(buttonObj, veg.name);
                debug.log(`[ButtonSetup] Configured ${buttonName}`);
            }
        }
        wrapInteractableForTap(buttonObj, vegName) {
            const interactable = buttonObj.getComponent("Component.Interactable");
            if (!interactable)
                return;
            // Create a handler that updates the UI when tapped
            const onTap = () => {
                if (this.uiController) {
                    this.uiController.setSelectedVegetable(vegName);
                    debug.log(`[ButtonSetup] Selected vegetable: ${vegName}`);
                }
            };
            // Subscribe to the interactable's standard tap event
            interactable.onTap.add(onTap);
        }
    };
    __setFunctionName(_classThis, "ButtonSetup");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ButtonSetup = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ButtonSetup = _classThis;
})();
exports.ButtonSetup = ButtonSetup;
//# sourceMappingURL=ButtonSetup.js.map