# Vegetable Picker UI Setup Guide

## Overview

The `VegetablePickerUI.ts` component has been created and compiled successfully. It provides a horizontal scrollable picker with 8 vegetable icon buttons positioned above the garden grid.

## Component Features

- **Horizontal button row** with all 8 vegetable icons (tomato, pepper, basil, kale, bean, cucumber, lettuce, carrot)
- **Tap to select**: tapping a button selects that vegetable
- **Visual feedback**: selected button scales up by 1.15x by default
- **Exported state**: `selectedVegetable` export allows other scripts to access the current selection
- **Configurable properties** via `@input` in Inspector:
  - `pickerWidth` (default: 22.0 cm)
  - `pickerHeight` (default: 4.5 cm)
  - `buttonSize` (default: 3.5 cm)
  - `buttonGap` (default: 0.4 cm)
  - `selectedButtonScale` (default: 1.15x)
  - `buttonBorderColor` (default: white)
  - `buttonBorderWidth` (default: 0.15 cm)

## Setup Instructions

### Step 1: Create Scene Object

1. Open your Pop-Up Garden Lens Studio project
2. In the Scene Hierarchy, create a new Scene Object named `VegetablePickerUI`
3. Position it at `(0, 20, -110)` in the Inspector's Transform properties:
   - **Position X**: 0
   - **Position Y**: 20
   - **Position Z**: -110
   - (Z = -110 cm is the standard Specs focal distance; Y = 20 positions it above the garden grid)

### Step 2: Add Script Component

1. Select the `VegetablePickerUI` scene object
2. In the Inspector, click **Add Component**
3. Search for and add **ScriptComponent**
4. In the ScriptComponent's "Script" field, drag-and-drop or assign:
   - **Path**: `Assets/Scripts/VegetablePickerUI.ts`

### Step 3: Verify Setup

1. Switch to the Preview panel
2. The picker should appear as a horizontal row of 8 vegetable buttons above the garden grid
3. Try tapping each button - the selected button should scale up and the `selectedVegetable` state should update

## Using in Other Scripts

### Import and Reference

To access the selected vegetable from another script:

```typescript
import { selectedVegetable } from "./VegetablePickerUI"

@component
export class GardenController extends BaseScriptComponent {
  onAwake() {
    // Read the currently selected vegetable
    const vegToPlant = selectedVegetable  // e.g., "tomato", "pepper", etc.
  }
  
  onTriggerStart() {
    // The selectedVegetable variable updates whenever a button is tapped
    print(`Selected vegetable is now: ${selectedVegetable}`)
  }
}
```

### Public Methods

The VegetablePickerUI also exposes public methods for programmatic control:

```typescript
// Get current selection
const current = this.pickerUI.getSelectedVegetable() // returns "tomato", "pepper", etc.

// Select a vegetable programmatically
this.pickerUI.setSelectedVegetable("bean")

// Show/hide the picker
this.pickerUI.show()
this.pickerUI.hide()
```

## Customization

All visual properties can be adjusted in the Lens Studio Inspector:

1. Select the VegetablePickerUI object
2. In the Inspector, expand the VegetablePickerUI component
3. Adjust values:
   - Picker dimensions (width/height)
   - Button size and spacing
   - Selected button scale effect
   - Border color and thickness

Changes take effect immediately in the preview.

## Asset Dependencies

The picker requires:

- ✅ All 8 vegetable icon PNGs in `Assets/Icons/`
  - basil_icon.png
  - bean_icon.png
  - carrot_icon.png
  - cucumber_icon.png
  - kale_icon.png
  - lettuce_icon.png
  - pepper_icon.png
  - tomato_icon.png

- ✅ VegetablePickerUI.ts script in `Assets/Scripts/`

All assets are present and ready to use.

## Architecture Notes

The picker uses SpectaclesUIKit components:

- **Frame**: Movable, dismissible UI container (can be dragged/closed by user)
- **FlexLayout**: Horizontal row layout for buttons
- **Button + ElementContent**: Each button displays a vegetable icon
- **Event wiring**: Tap handlers wire to `selectVegetable()` method

The component extends `BaseScriptComponent` and follows Specs UI design patterns:

- Positioned at z = -110 cm (standard Specs focal distance)
- Positioned at y = 20 cm (above the garden grid which is lower on the screen)
- Proper z-fighting prevention with 0.6 cm content offset
- Hierarchy-based render ordering (no manual renderOrder values)

## Troubleshooting

**Picker doesn't appear:**
- Verify the SceneObject is enabled (checked in the hierarchy)
- Check that the script component is wired to `VegetablePickerUI.ts`
- Look in the Lens Studio logs for any compile errors

**Buttons don't respond to taps:**
- Verify the camera has proper settings (perspective/orthographic shouldn't matter for world-space UI)
- Check that the Frame's `autoShowHide = false` (set automatically by the script)
- Verify no physics colliders are blocking interaction

**Text/icons are clipped:**
- Adjust `pickerWidth` to be larger
- Reduce `buttonSize` if needed
- Increase `buttonGap` for more spacing

## Next Steps

1. **Grid interaction**: Create a `GardenController` script that reads `selectedVegetable` when a grid square is tapped, to plant that vegetable
2. **Visual feedback**: Add icons/images of planted vegetables in the grid squares
3. **Game logic**: Track what's planted, growth stages, harvesting, etc.

---

**Version**: 1.0  
**Created**: 2026-08-11  
**Status**: Ready for integration
