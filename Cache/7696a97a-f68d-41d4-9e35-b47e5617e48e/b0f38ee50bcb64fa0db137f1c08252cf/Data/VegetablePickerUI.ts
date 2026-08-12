// Vegetable picker UI component with icon buttons
// Manages vegetable selection state and renders button row with textures

// Load vegetable icon textures
const ICON_TOMATO: Texture = requireAsset("Icons/tomato_icon.png") as Texture
const ICON_PEPPER: Texture = requireAsset("Icons/pepper_icon.png") as Texture
const ICON_BASIL: Texture = requireAsset("Icons/basil_icon.png") as Texture
const ICON_KALE: Texture = requireAsset("Icons/kale_icon.png") as Texture
const ICON_BEAN: Texture = requireAsset("Icons/bean_icon.png") as Texture
const ICON_CUCUMBER: Texture = requireAsset("Icons/cucumber_icon.png") as Texture
const ICON_LETTUCE: Texture = requireAsset("Icons/lettuce_icon.png") as Texture
const ICON_CARROT: Texture = requireAsset("Icons/carrot_icon.png") as Texture

export let selectedVegetable: string = "tomato"

interface VegetableButtonConfig {
  name: string
  displayName: string
  icon: Texture
}

@component
export class VegetablePickerUI extends BaseScriptComponent {
  @input
  @hint("Size of each vegetable button in cm")
  buttonSize: number = 3.0

  @input
  @hint("Gap between buttons in cm")
  buttonGap: number = 0.3

  @input
  @hint("Scale factor for selected button")
  selectedButtonScale: number = 1.2

  private vegetables: VegetableButtonConfig[] = [
    { name: "tomato", displayName: "Tomato", icon: ICON_TOMATO },
    { name: "pepper", displayName: "Pepper", icon: ICON_PEPPER },
    { name: "basil", displayName: "Basil", icon: ICON_BASIL },
    { name: "kale", displayName: "Kale", icon: ICON_KALE },
    { name: "bean", displayName: "Bean", icon: ICON_BEAN },
    { name: "cucumber", displayName: "Cucumber", icon: ICON_CUCUMBER },
    { name: "lettuce", displayName: "Lettuce", icon: ICON_LETTUCE },
    { name: "carrot", displayName: "Carrot", icon: ICON_CARROT },
  ]

  private buttonObjects: Map<string, SceneObject> = new Map()

  onAwake() {
    this.createButtonRow()
    this.selectVegetable("tomato")
  }

  private createButtonRow(): void {
    const startX = -(this.vegetables.length * (this.buttonSize + this.buttonGap)) / 2

    for (let i = 0; i < this.vegetables.length; i++) {
      const veg = this.vegetables[i]
      const xPos = startX + i * (this.buttonSize + this.buttonGap)

      // Create button object
      const buttonObj = this.sceneObject.createChild(`Button_${veg.name}`)
      buttonObj.getTransform().setLocalPosition(new vec3(xPos, 0, 0))

      // Add Image component to render the vegetable icon
      const image = buttonObj.createComponent("Component.Image") as Image
      image.mainMaterial.mainTexture = veg.icon

      // Set image size
      const rectTransform = buttonObj.getComponent(RectTransform)
      if (rectTransform) {
        rectTransform.setSize(new vec2(this.buttonSize, this.buttonSize))
      }

      // Store reference
      this.buttonObjects.set(veg.name, buttonObj)
    }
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
