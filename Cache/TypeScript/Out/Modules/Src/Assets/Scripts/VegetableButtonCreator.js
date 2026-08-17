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
exports.VegetableButtonCreator = void 0;
var __selfType = requireType("./VegetableButtonCreator");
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
// Vegetable Button Creator Component
// Creates and configures 8 vegetable picker buttons at runtime
// Intended to run as part of the scene initialization
const Interactable_1 = require("SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
let VegetableButtonCreator = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var VegetableButtonCreator = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.uiController = this.uiController;
            this.pickerUIParent = this.pickerUIParent;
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
            this.pickerUIParent = this.pickerUIParent;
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
            if (!this.uiController || !this.pickerUIParent) {
                console.error('[VegetableButtonCreator] Missing required @input fields');
                return;
            }
            this.createAllButtons();
        }
        createAllButtons() {
            console.log('[VegetableButtonCreator] Starting button creation...');
            for (const veg of this.vegetables) {
                try {
                    this.createButtonForVegetable(veg);
                }
                catch (error) {
                    console.error(`[VegetableButtonCreator] Failed to create button for ${veg.name}: ${error}`);
                }
            }
            console.log('[VegetableButtonCreator] Button creation complete');
        }
        createButtonForVegetable(vegConfig) {
            const buttonName = `Button_${vegConfig.name}`;
            // Create the button SceneObject
            const buttonObj = global.scene.createSceneObject(buttonName);
            buttonObj.setParent(this.pickerUIParent);
            // Set transform
            const transform = buttonObj.getTransform();
            transform.setLocalPosition(new vec3(vegConfig.x, 8.5, -100));
            transform.setLocalScale(new vec3(1, 1, 1));
            // Add ScreenTransform component
            try {
                const screenTransform = buttonObj.createComponent('Component.ScreenTransform');
                if (screenTransform) {
                    // ScreenTransform is now attached, configure it
                    screenTransform.localTransform.position = new vec3(vegConfig.x, 8.5, -100);
                    // Note: ScreenTransform also has a rect property for size
                }
            }
            catch (e) {
                console.warn(`[VegetableButtonCreator] ScreenTransform creation failed for ${buttonName}`);
            }
            // Add Image component
            try {
                const imageComp = buttonObj.createComponent('Component.Image');
                if (imageComp) {
                    // Try to load the material
                    const materialPath = `../Materials/Material_${vegConfig.name}.mat`;
                    const material = requireAsset(materialPath);
                    if (material && imageComp.mainMaterial !== undefined) {
                        imageComp.mainMaterial = material;
                        console.log(`[VegetableButtonCreator] Image material loaded for ${buttonName}`);
                    }
                }
            }
            catch (e) {
                console.warn(`[VegetableButtonCreator] Image component creation failed for ${buttonName}`);
            }
            // Add Interactable component for tap handling
            try {
                const interactable = buttonObj.createComponent(Interactable_1.Interactable.getTypeName());
                if (interactable) {
                    // Set up the tap event handler
                    this.setupButtonInteraction(buttonObj, vegConfig.name);
                    console.log(`[VegetableButtonCreator] Interactable created for ${buttonName}`);
                }
            }
            catch (e) {
                console.warn(`[VegetableButtonCreator] Interactable creation failed for ${buttonName}`);
            }
            console.log(`[VegetableButtonCreator] Created and configured ${buttonName}`);
        }
        setupButtonInteraction(buttonObj, vegName) {
            // Get the Interactable component that was just created
            const interactable = buttonObj.getComponent('Component.Interactable');
            if (!interactable) {
                console.warn(`[VegetableButtonCreator] Interactable not found on ${buttonObj.name}`);
                return;
            }
            // Create a tap event handler
            const onTap = () => {
                console.log(`[VegetableButtonCreator] Button tapped: ${vegName}`);
                if (this.uiController) {
                    this.uiController.setSelectedVegetable(vegName);
                    console.log(`[VegetableButtonCreator] Selected vegetable: ${vegName}`);
                }
            };
            // Bind the tap event
            if (interactable.onTap) {
                interactable.onTap.add(onTap);
                console.log(`[VegetableButtonCreator] Tap event bound for ${vegName}`);
            }
        }
    };
    __setFunctionName(_classThis, "VegetableButtonCreator");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        VegetableButtonCreator = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return VegetableButtonCreator = _classThis;
})();
exports.VegetableButtonCreator = VegetableButtonCreator;
//# sourceMappingURL=VegetableButtonCreator.js.map