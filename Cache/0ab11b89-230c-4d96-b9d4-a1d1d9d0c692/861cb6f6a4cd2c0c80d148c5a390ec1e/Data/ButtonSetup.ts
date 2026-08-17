// Button Setup Controller
// Configures vegetable picker buttons with interactions, positions, and materials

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
        } catch (e) {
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

  private wrapInteractableForTap(buttonObj: SceneObject, vegName: string) {
    const interactable = buttonObj.getComponent("Component.Interactable");
    if (!interactable) return;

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
}
