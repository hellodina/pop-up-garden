import Event from "SpectaclesInteractionKit.lspkg/Utils/Event"
import { GridLayout, LayoutDirection } from "SpectaclesUIKit.lspkg/Scripts/Components/GridLayout/GridLayout"

// Vegetable icon assets
const ICON_TOMATO: Texture = requireAsset("../Icons/tomato_icon.png") as Texture
const ICON_PEPPER: Texture = requireAsset("../Icons/pepper_icon.png") as Texture
const ICON_BASIL: Texture = requireAsset("../Icons/basil_icon.png") as Texture
const ICON_KALE: Texture = requireAsset("../Icons/kale_icon.png") as Texture
const ICON_BEAN: Texture = requireAsset("../Icons/bean_icon.png") as Texture
const ICON_CUCUMBER: Texture = requireAsset("../Icons/cucumber_icon.png") as Texture
const ICON_LETTUCE: Texture = requireAsset("../Icons/lettuce_icon.png") as Texture
const ICON_CARROT: Texture = requireAsset("../Icons/carrot_icon.png") as Texture

// Exported state
export let selectedVegetable: string = "tomato"

interface VegetableButtonConfig {
  name: string
  icon: Texture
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
    { name: "tomato", icon: ICON_TOMATO, displayName: "Tomato" },
    { name: "pepper", icon: ICON_PEPPER, displayName: "Pepper" },
    { name: "basil", icon: ICON_BASIL, displayName: "Basil" },
    { name: "kale", icon: ICON_KALE, displayName: "Kale" },
    { name: "bean", icon: ICON_BEAN, displayName: "Bean" },
    { name: "cucumber", icon: ICON_CUCUMBER, displayName: "Cucumber" },
    { name: "lettuce", icon: ICON_LETTUCE, displayName: "Lettuce" },
    { name: "carrot", icon: ICON_CARROT, displayName: "Carrot" },
  ]

  private buttonObjects: Map<string, SceneObject> = new Map()
  private gridLayout: GridLayout | null = null

  onAwake() {
    this.initializeUI()
    this.updateSelectedButton("tomato")
  }

  private initializeUI(): void {
    // Setup grid layout (4 columns, 2 rows)
    this.gridLayout = this.sceneObject.getComponent(GridLayout)
    if (this.gridLayout) {
      this.gridLayout.rows = 2
      this.gridLayout.columns = 4
      this.gridLayout.cellSize = new vec2(this.buttonSize, this.buttonSize)
      this.gridLayout.cellPadding = new vec4(this.buttonGap, this.buttonGap, this.buttonGap, this.buttonGap)
      this.gridLayout.layoutBy = LayoutDirection.Row
      this.gridLayout.initialize()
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
