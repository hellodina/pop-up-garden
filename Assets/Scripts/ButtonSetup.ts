// Button Setup Controller
// Configures vegetable picker buttons with interactions

@component
export class ButtonSetup extends BaseScriptComponent {
  @input uiController!: VegetablePickerUI

  private vegetables = [
    { name: "tomato", x: -11.05 },
    { name: "pepper", x: -8.25 },
    { name: "basil", x: -5.45 },
    { name: "kale", x: -2.65 },
    { name: "bean", x: 0.15 },
    { name: "cucumber", x: 2.95 },
    { name: "lettuce", x: 5.75 },
    { name: "carrot", x: 8.55 }
  ];

  onAwake() {
    this.setupButtons();
  }

  private setupButtons() {
    for (const veg of this.vegetables) {
      const buttonName = `Button_${veg.name}`;
      const buttonObj = this.getSceneObject().getScene().findObjectByName(buttonName);

      if (!buttonObj) {
        debug.log(`[ButtonSetup] Button not found: ${buttonName}`);
        continue;
      }

      // Setup ScreenTransform
      let screenTransform = buttonObj.getComponent("Component.ScreenTransform");
      if (!screenTransform) {
        screenTransform = buttonObj.addComponent("Component.ScreenTransform");
      }

      screenTransform.setLocalPosition(new vec3(veg.x, 8.5, -100));
      const rect = screenTransform.rect;
      rect.width = 2.0;
      rect.height = 2.0;
      screenTransform.rect = rect;

      // Setup Interactable
      let interactable = buttonObj.getComponent("Component.Interactable");
      if (!interactable) {
        interactable = buttonObj.addComponent("Component.Interactable");
      }

      debug.log(`[ButtonSetup] Configured ${buttonName}`);
    }
  }
}
