// Vegetable picker UI component
// Manages vegetable selection state and provides selection methods

export let selectedVegetable: string = "tomato"

interface VegetableButtonConfig {
  name: string
  displayName: string
}

@component
export class VegetablePickerUI extends BaseScriptComponent {
  @input
  @hint("Size of each vegetable button in cm")
  buttonSize: number = 3.5

  @input
  @hint("Gap between buttons in cm")
  buttonGap: number = 0.4

  @input
  @hint("Scale factor for selected button")
  selectedButtonScale: number = 1.15

  private vegetables: VegetableButtonConfig[] = [
    { name: "tomato", displayName: "Tomato" },
    { name: "pepper", displayName: "Pepper" },
    { name: "basil", displayName: "Basil" },
    { name: "kale", displayName: "Kale" },
    { name: "bean", displayName: "Bean" },
    { name: "cucumber", displayName: "Cucumber" },
    { name: "lettuce", displayName: "Lettuce" },
    { name: "carrot", displayName: "Carrot" },
  ]

  private buttonObjects: Map<string, SceneObject> = new Map()

  onAwake() {
    this.selectVegetable("tomato")
  }

  private selectVegetable(vegName: string): void {
    selectedVegetable = vegName
    this.updateSelectedButton(vegName)
  }

  private updateSelectedButton(vegName: string): void {
    for (const [name, buttonObj] of this.buttonObjects) {
      const isSelected = name === vegName
      const scale = isSelected ? this.selectedButtonScale : 1.0
      buttonObj.getTransform().setLocalScale(new vec3(scale, scale, 1))
    }
  }

  getSelectedVegetable(): string {
    return selectedVegetable
  }

  setSelectedVegetable(vegName: string): void {
    if (this.vegetables.find((v) => v.name === vegName)) {
      this.selectVegetable(vegName)
    }
  }

  show(): void {
    this.sceneObject.enabled = true
  }

  hide(): void {
    this.sceneObject.enabled = false
  }
}
