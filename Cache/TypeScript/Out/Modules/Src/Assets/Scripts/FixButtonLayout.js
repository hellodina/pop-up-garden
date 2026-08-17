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
exports.FixButtonLayout = void 0;
var __selfType = requireType("./FixButtonLayout");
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
// Fix button positions and materials
// Run this script to configure all 8 vegetable buttons
let FixButtonLayout = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var FixButtonLayout = _classThis = class extends _classSuper {
        constructor() {
            super();
        }
        __initialize() {
            super.__initialize();
        }
        onAwake() {
            this.fixAllButtons();
        }
        fixAllButtons() {
            const buttonConfigs = [
                { name: "Button_tomato", material: "Material_tomato", left: -0.900, right: -0.675 },
                { name: "Button_pepper", material: "Material_pepper", left: -0.675, right: -0.450 },
                { name: "Button_basil", material: "Material_basil", left: -0.450, right: -0.225 },
                { name: "Button_kale", material: "Material_kale", left: -0.225, right: 0.000 },
                { name: "Button_bean", material: "Material_bean", left: 0.000, right: 0.225 },
                { name: "Button_cucumber", material: "Material_cucumber", left: 0.225, right: 0.450 },
                { name: "Button_lettuce", material: "Material_lettuce", left: 0.450, right: 0.675 },
                { name: "Button_carrot", material: "Material_carrot", left: 0.675, right: 0.900 }
            ];
            const pickerUI = this.sceneObject.getParent();
            if (!pickerUI) {
                debug.log("[FixButtonLayout] No parent found");
                return;
            }
            for (const config of buttonConfigs) {
                const button = pickerUI.findChild(config.name);
                if (!button) {
                    debug.log(`[FixButtonLayout] ${config.name} not found`);
                    continue;
                }
                // Fix ScreenTransform anchor
                const screenTransform = button.getComponent("Component.ScreenTransform");
                if (screenTransform) {
                    // Create new rect with anchors
                    const rect = new rect();
                    rect.x = config.left;
                    rect.y = 0.65;
                    rect.width = config.right - config.left;
                    rect.height = 0.30; // top (0.95) - bottom (0.65)
                    screenTransform.rect = rect;
                    debug.log(`[FixButtonLayout] ${config.name} anchors set`);
                }
                // Assign material to Image
                const image = button.getComponent("Component.Image");
                if (image) {
                    try {
                        const material = requireAsset(`Materials/${config.material}.mat`);
                        if (material) {
                            image.mainMaterial = material;
                            debug.log(`[FixButtonLayout] ${config.name} material assigned: ${config.material}`);
                        }
                    }
                    catch (e) {
                        debug.log(`[FixButtonLayout] Failed to load ${config.material}: ${e}`);
                    }
                }
            }
            debug.log("[FixButtonLayout] All buttons configured");
        }
    };
    __setFunctionName(_classThis, "FixButtonLayout");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        FixButtonLayout = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return FixButtonLayout = _classThis;
})();
exports.FixButtonLayout = FixButtonLayout;
//# sourceMappingURL=FixButtonLayout.js.map