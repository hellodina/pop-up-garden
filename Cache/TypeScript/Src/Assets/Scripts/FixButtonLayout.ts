// Fix button positions and materials
// Run this script to configure all 8 vegetable buttons

@component
export class FixButtonLayout extends BaseScriptComponent {
  onAwake() {
    this.fixAllButtons();
  }

  private fixAllButtons() {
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
        } catch (e) {
          debug.log(`[FixButtonLayout] Failed to load ${config.material}: ${e}`);
        }
      }
    }

    debug.log("[FixButtonLayout] All buttons configured");
  }
}
