// Vegetable Button Creator Component
// Creates and configures 8 vegetable picker buttons at runtime
// Intended to run as part of the scene initialization

import { Interactable } from 'SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable';
import { VegetablePickerUI } from './VegetablePickerUI';

interface VegetableButtonConfig {
  name: string;
  x: number;
}

@component
export class VegetableButtonCreator extends BaseScriptComponent {
  @input
  uiController!: VegetablePickerUI;

  @input
  pickerUIParent!: SceneObject;

  private vegetables: VegetableButtonConfig[] = [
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
    if (!this.uiController || !this.pickerUIParent) {
      console.error('[VegetableButtonCreator] Missing required @input fields');
      return;
    }

    this.createAllButtons();
  }

  private createAllButtons(): void {
    console.log('[VegetableButtonCreator] Starting button creation...');

    for (const veg of this.vegetables) {
      try {
        this.createButtonForVegetable(veg);
      } catch (error) {
        console.error(`[VegetableButtonCreator] Failed to create button for ${veg.name}: ${error}`);
      }
    }

    console.log('[VegetableButtonCreator] Button creation complete');
  }

  private createButtonForVegetable(vegConfig: VegetableButtonConfig): void {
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
    } catch (e) {
      console.warn(`[VegetableButtonCreator] ScreenTransform creation failed for ${buttonName}`);
    }

    // Add Image component
    try {
      const imageComp = buttonObj.createComponent('Component.Image');
      if (imageComp) {
        // Try to load the material
        const materialPath = `../Materials/Material_${vegConfig.name}.mat`;
        const material = requireAsset(materialPath) as Material;
        if (material && imageComp.mainMaterial !== undefined) {
          imageComp.mainMaterial = material;
          console.log(`[VegetableButtonCreator] Image material loaded for ${buttonName}`);
        }
      }
    } catch (e) {
      console.warn(`[VegetableButtonCreator] Image component creation failed for ${buttonName}`);
    }

    // Add Interactable component for tap handling
    try {
      const interactable = buttonObj.createComponent(Interactable.getTypeName());
      if (interactable) {
        // Set up the tap event handler
        this.setupButtonInteraction(buttonObj, vegConfig.name);
        console.log(`[VegetableButtonCreator] Interactable created for ${buttonName}`);
      }
    } catch (e) {
      console.warn(`[VegetableButtonCreator] Interactable creation failed for ${buttonName}`);
    }

    console.log(`[VegetableButtonCreator] Created and configured ${buttonName}`);
  }

  private setupButtonInteraction(buttonObj: SceneObject, vegName: string): void {
    // Get the Interactable component that was just created
    const interactable = buttonObj.getComponent('Component.Interactable') as Interactable;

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
}
