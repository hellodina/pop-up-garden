if (script.onAwake) {
    script.onAwake();
    return;
}
function checkUndefined(property, showIfData) {
    for (var i = 0; i < showIfData.length; i++) {
        if (showIfData[i][0] && script[showIfData[i][0]] != showIfData[i][1]) {
            return;
        }
    }
    if (script[property] == undefined) {
        throw new Error("Input " + property + " was not provided for the object " + script.getSceneObject().name);
    }
}
// @input float buttonSize = 3.5 {"hint":"Size of each vegetable button in cm"}
// @input float buttonGap = 0.4 {"hint":"Gap between buttons in cm"}
// @input float selectedButtonScale = 1.15 {"hint":"Scale factor for selected button"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/VegetablePickerUI");
Object.setPrototypeOf(script, Module.VegetablePickerUI.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("buttonSize", []);
    checkUndefined("buttonGap", []);
    checkUndefined("selectedButtonScale", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
