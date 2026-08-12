// Vegetable picker UI component
// Manages vegetable selection state

export let selectedVegetable: string = "tomato"

@component
export class VegetablePickerUI extends BaseScriptComponent {
  private vegetables: string[] = [
    "tomato", "pepper", "basil", "kale",
    "bean", "cucumber", "lettuce", "carrot"
  ]

  onAwake() {
    selectedVegetable = "tomato"
  }

  getSelectedVegetable(): string {
    return selectedVegetable
  }

  setSelectedVegetable(vegName: string): void {
    if (this.vegetables.includes(vegName)) {
      selectedVegetable = vegName
    }
  }

  show(): void {
    this.sceneObject.enabled = true
  }

  hide(): void {
    this.sceneObject.enabled = false
  }
}
