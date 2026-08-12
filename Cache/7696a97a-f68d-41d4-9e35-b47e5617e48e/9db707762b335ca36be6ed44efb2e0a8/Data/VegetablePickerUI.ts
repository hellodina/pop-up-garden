// Vegetable picker UI component
// Manages vegetable selection state and visual feedback

export let selectedVegetable: string = "tomato"

interface VegetableConfig {
  name: string
  displayName: string
}

@component
export class VegetablePickerUI extends BaseScriptComponent {
  @input
  @hint("Scale factor for selected button")
  selectedButtonScale: number = 1.2

  private vegetables: VegetableConfig[] = [
    { name: "tomato", displayName: "Tomato" },
    { name: "pepper", displayName: "Pepper" },
    { name: "basil", displayName: "Basil" },
    { name: "kale", displayName: "Kale" },
    { name: "bean", displayName: "Bean" },
    { name: "cucumber", displayName: "Cucumber" },
    { name: "lettuce", displayName: "Lettuce" },
    { name: "carrot", displayName: "Carrot" },
  ]

  onAwake() {
    this.selectVegetable("tomato")
  }

  private selectVegetable(vegName: string): void {
    selectedVegetable = vegName
    this.updateSelectedButton(vegName)
  }

  private updateSelectedButton(vegName: string): void {
    for (const veg of this.vegetables) {
      const buttonObj = this.sceneObject.findChild(`Button_${veg.name}`)
      if (buttonObj) {
        const isSelected = veg.name === vegName
        const scale = isSelected ? this.selectedButtonScale : 1.0
        buttonObj.getTransform().setLocalScale(new vec3(scale, scale, 1))
      }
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
