import { BaseScriptComponent } from "SpectaclesInteractionKit.lspkg/Utils/BaseScriptComponent"
import { Event, PublicApi } from "SpectaclesInteractionKit.lspkg/Utils/Event"
import { Frame } from "SpectaclesUIKit.lspkg/Scripts/Components/Frame/Frame"
import { FlexLayout, FlexDirection, FlexAlign, FlexJustify } from "SpectaclesUIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import { FlexItem, FlexAlignSelf } from "SpectaclesUIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import { Button } from "SpectaclesUIKit.lspkg/Scripts/Components/Button/Button"
import { ElementContent, ElementContentInput } from "SpectaclesUIKit.lspkg/Scripts/Components/Content/ElementContent"

// Vegetable icon assets (all 8 icons required for picker)
const ICON_TOMATO: Texture = requireAsset("../Icons/tomato_icon.png") as Texture
const ICON_PEPPER: Texture = requireAsset("../Icons/pepper_icon.png") as Texture
const ICON_BASIL: Texture = requireAsset("../Icons/basil_icon.png") as Texture
const ICON_KALE: Texture = requireAsset("../Icons/kale_icon.png") as Texture
const ICON_BEAN: Texture = requireAsset("../Icons/bean_icon.png") as Texture
const ICON_CUCUMBER: Texture = requireAsset("../Icons/cucumber_icon.png") as Texture
const ICON_LETTUCE: Texture = requireAsset("../Icons/lettuce_icon.png") as Texture
const ICON_CARROT: Texture = requireAsset("../Icons/carrot_icon.png") as Texture

// Exported state: other scripts import and read this to know the selected vegetable
export let selectedVegetable: string = "tomato"

interface VegetableButtonConfig {
  name: string
  icon: Texture
  displayName: string
}

@component
export class VegetablePickerUI extends BaseScriptComponent {
  // Configuration
  @input @ui.label("Picker Settings")
  @ui.separator
  pickerWidth: number = 22.0
  @ui.hint("Width of the entire picker panel in cm")

  @input
  pickerHeight: number = 4.5
  @ui.hint("Height of the picker in cm")

  @input
  buttonSize: number = 3.5
  @ui.hint("Size of each vegetable button in cm")

  @input
  buttonGap: number = 0.4
  @ui.hint("Gap between buttons in cm")

  @input
  buttonBorderColor: vec4 = new vec4(1, 1, 1, 1)
  @ui.widget(new ColorWidget())
  @ui.hint("Border color for selected button")

  @input
  buttonBorderWidth: number = 0.15
  @ui.hint("Border thickness in cm for selected button")

  @input
  selectedButtonScale: number = 1.15
  @ui.hint("Scale factor for selected button (1.0 = no scale)")

  // Private state
  private pickerFrame!: Frame
  private buttonObjects: Map<string, SceneObject> = new Map()
  private buttonButtons: Map<string, Button> = new Map()
  private buttonBackplates: Map<string, RenderMeshVisual> = new Map()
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

  onAwake() {
    this.createPickerUI()
    this.updateSelectedButton("tomato")
  }

  private createPickerUI(): void {
    // Create Canvas at root
    this.sceneObject.createComponent("Component.Canvas")

    // Create Frame for the picker (movable, dismissible UI)
    const frameObj = this.sceneObject.createChild("PickerFrame")
    this.pickerFrame = frameObj.createComponent(Frame.getTypeName()) as Frame

    this.pickerFrame.autoShowHide = false
    this.pickerFrame.autoScaleContent = false
    this.pickerFrame.allowScaling = false

    this.pickerFrame.onInitialized.add(() => {
      this.buildPickerContent()
    })
  }

  private buildPickerContent(): void {
    // Create content container (lifted in Z to avoid z-fighting)
    const contentObj = this.sceneObject.createChild("PickerContent")
    contentObj.setLocalPosition(new vec3(0, 0, 0.6))

    // Create horizontal flex layout for buttons
    const flexLayout = contentObj.createComponent(FlexLayout.getTypeName()) as FlexLayout
    flexLayout.direction = FlexDirection.Row
    flexLayout.alignItems = FlexAlign.Center
    flexLayout.justifyContent = FlexJustify.Center
    flexLayout.rowGap = this.buttonGap
    flexLayout.paddingLeft = 0.3
    flexLayout.paddingRight = 0.3
    flexLayout.paddingTop = 0.3
    flexLayout.paddingBottom = 0.3

    // Create buttons for each vegetable
    const flexItems: FlexItem[] = []
    for (const veg of this.vegetables) {
      const buttonObj = contentObj.createChild(`VegButton_${veg.name}`)
      const flexItem = buttonObj.createComponent(FlexItem.getTypeName()) as FlexItem
      flexItem.width = this.buttonSize
      flexItem.height = this.buttonSize
      flexItem.alignSelf = FlexAlignSelf.Center
      flexItems.push(flexItem)

      // Create button component
      const button = buttonObj.createComponent(Button.getTypeName()) as Button
      ;(button as any)._size = new vec3(this.buttonSize, this.buttonSize, 1)
      button.initialize()

      // Create icon content (ElementContent automatically sizes to fit the button)
      const contentInput: ElementContentInput = {
        leadingIcon: veg.icon,
        leadingIconSize: this.buttonSize * 0.7,
        spacing: 0,
        contentAlignment: "center"
      }
      const elementContent = buttonObj.createComponent(ElementContent.getTypeName()) as ElementContent
      elementContent.input = contentInput

      // Store references
      this.buttonObjects.set(veg.name, buttonObj)
      this.buttonButtons.set(veg.name, button)

      // Wire tap handler
      button.onTriggerUp.add(() => {
        this.selectVegetable(veg.name)
      })
    }

    // Register all flex items with the layout
    flexLayout.addItems(flexItems)

    // Update frame content size based on layout
    flexLayout.onLayoutComplete.add((layoutResult) => {
      this.pickerFrame.innerSize = new vec2(layoutResult.containerWidth, layoutResult.containerHeight)
    })
  }

  private selectVegetable(vegName: string): void {
    selectedVegetable = vegName
    this.updateSelectedButton(vegName)
  }

  private updateSelectedButton(vegName: string): void {
    // Update all buttons - deselect others, select the target
    for (const [name, buttonObj] of this.buttonObjects) {
      const isSelected = name === vegName
      const button = this.buttonButtons.get(name)!

      // Apply scale effect for selected button
      if (isSelected) {
        buttonObj.setLocalScale(
          new vec3(this.selectedButtonScale, this.selectedButtonScale, 1)
        )
      } else {
        buttonObj.setLocalScale(new vec3(1, 1, 1))
      }
    }
  }

  // Public method to get the currently selected vegetable
  getSelectedVegetable(): string {
    return selectedVegetable
  }

  // Public method to select a vegetable programmatically
  setSelectedVegetable(vegName: string): void {
    if (this.vegetables.find((v) => v.name === vegName)) {
      this.selectVegetable(vegName)
    }
  }

  // Show/hide the picker
  show(): void {
    this.sceneObject.enabled = true
  }

  hide(): void {
    this.sceneObject.enabled = false
  }
}
