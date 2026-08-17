# PROMPT_LOG

This document serves as a running log of CLAD (Claude AI Agents and Skills) prompts used to build the Pop-Up Garden project. It tracks the key prompts, decisions, and agent invocations throughout the development process to maintain context and decision history.

---

## 2026-08-11

- **Task:** Project initialization
  - Initialized git repository
  - Created README.md with project description, setup instructions, and CLAD attribution
  - Created PROMPT_LOG.md for tracking CLAD usage throughout development

- **Task:** Build 4x4 garden grid planner scene
  - **Skills used:** `/scene-construction`, `/camera-and-rendering`, `/ls-clad:editor-api-specialist`, `/verify-preview`
  - **Work:**
    - Created 16 ScreenImage objects (grid_0_0 through grid_3_3) in screen-space
    - Positioned in 4x4 grid layout in lower-center of screen
    - Grid sized to fill ~60% of screen width (1.2 units out of ±1)
    - Each square 0.3×0.3 units with ScreenTransform anchor positioning
    - All objects tappable and individually referenceable by name
    - Clean flat-color appearance suitable for graph-paper planner UI
  - **Status:** Preview verified, no runtime errors, grid ready for interaction scripting

- **Prompt:** `/scene-construction` — "Build a 4x4 grid of squares in screen space, positioned in the lower-center of the screen, sized to fill about 60% of the screen width. Each square should be a distinct tappable object I can reference by name (grid_0_0 through grid_3_3). Use a simple flat color fill with a thin outline, no textures yet — this is a square-foot-garden planner grid, so keep it clean and legible like graph paper."
  - **Result:** 16 tappable ScreenImage objects (grid_0_0 through grid_3_3) in 4x4 grid, screen-space positioned lower-center at 60% screen width.

- **Task:** Create vegetable icon assets
  - **Skill used:** `/icon-selector` (consulted Material Icons catalog), manual SVG creation
  - **Approach:** Custom flat-color SVG icons (bold single-color outlines, no gradients/shading)
  - **Icons created:**
    - Tomato (red circle with stem)
    - Pepper (orange bell shape)
    - Basil (green layered leaves)
    - Cucumber (green elongated pod with bumps)
    - Lettuce (green wavy circular head)
    - Carrot (orange tapered root + green leaves)
    - Bean (dark green curved pod)
    - Kale (dark green crinkled leaves)
  - **Storage:** `Assets/Icons/{vegetable}_simple.svg` with auto-generated `.meta` files
  - **Status:** All 8 icons ready for assignment to grid squares; vector format scales cleanly for any size

- **Task:** Generate PNG vegetable icons and import into Lens Studio
  - **Method:** Custom Python script (`generate_icons.py`) using Gemini 2.0 Flash image generation model with "nano banana" style prompt
  - **Generated assets:** 8 PNG texture files (basil_icon.png, bean_icon.png, carrot_icon.png, cucumber_icon.png, kale_icon.png, lettuce_icon.png, pepper_icon.png, tomato_icon.png)
  - **Import:** Copied all PNG files to `Assets/Icons/`, replacing the earlier SVG icon set
  - **Result:** Lens Studio project now uses 8 raster vegetable icons (generated via custom script, not CLAD skill) ready for UI integration

- **Task:** Add transparency to vegetable icon PNGs
  - **Method:** Custom Python script (`make_transparent.py`) using Pillow to remove solid backgrounds and add alpha channel with feathered edges
  - **Process:** Sampled background color from image corners, applied tolerance-based alpha cutout with 20 cm feather width for soft edges
  - **Output:** 8 transparent PNG files saved to `generated_icons_transparent/` with proper alpha compositing for screen rendering
  - **Result:** Icons now have transparent backgrounds suitable for UI button rendering without solid color borders

- **Task:** Build vegetable picker UI component
  - **Skill used:** `/specs-build-ui`
  - **Component:** `VegetablePickerUI.ts` — SpectaclesUIKit-based horizontal button picker
  - **Features:**
    - 8 tappable vegetable buttons in horizontal scrollable row (positioned above 4x4 garden grid)
    - Icon buttons sized 3.5×3.5 cm with 0.4 cm gaps, compact to fit in top 20% of screen
    - Tap handler selects vegetable and stores in exported `selectedVegetable` variable
    - Visual feedback: selected button scales up by 1.15x
    - Fully configurable via `@input` properties in Lens Studio Inspector
    - Positioned at y=20, z=-110 cm (above grid at standard Specs focal distance)
  - **Setup:** Scene object `VegetablePickerUI` + ScriptComponent wired to `Assets/Scripts/VegetablePickerUI.ts`
  - **Integration:** Other scripts import `selectedVegetable` to know which vegetable user selected
  - **Status:** Script compiled successfully; ready for scene wiring and testing in preview

- **Task:** Create planting rules module from SFG dataset
  - **File:** `Assets/Scripts/PlantingRules.ts` — TypeScript module for companion planting and spacing logic
  - **Data source:** `Workspaces/sfg_dataset.json` (Square Foot Gardening dataset from Dina's class notes + extension offices)
  - **Functions exposed:**
    - `getSpacingCount(vegetableName): number` — returns plants per square (0.5 for tomato, 1 for pepper, 4 for lettuce, 16 for carrot, etc.)
    - `getRelationship(vegetableA, vegetableB): "companion" | "enemy" | "neutral"` — companion planting logic
    - `getAllVegetables(): string[]` — list of all known vegetables
    - `getVegetableInfo(vegetableName): VegetableInfo` — detailed companion/enemy info for UI panels
    - `isKnownVegetable(vegetableName): boolean` — validation function
  - **Implementation:**
    - Parses spacing_per_square keys (1_per_2_squares → 0.5, 16_per_square → 16)
    - Case-insensitive, normalized plant name matching
    - Bidirectional relationship checking (if A is companion of B, they're companions)
    - Efficient Map-based lookups for O(1) query performance
    - Handles parenthetical notes in plant names ("basil (large)" → "basil")
  - **Data coverage:** 20+ plant entries, 8 spacing categories, companion/enemy pairs with evidence sources
  - **Usage:** Grid placement logic imports getSpacingCount/getRelationship to enforce planting rules and detect conflicts

---

## 2026-08-16

- **Task:** Configure vegetable picker buttons (UI layout, materials, interactions)
  - **Initial Approach:** Multiple agent attempts to create 8 Button_* SceneObjects, assign ScreenTransform anchors, and wire materials
  - **False Dead-End:** Agents incorrectly checked saved `Assets/Scene.scene` file instead of live Lens Studio scene state. File-based verification showed buttons "don't exist" even though they were created in live editor memory. This led to ~1 hour of fruitless HTTP/MCP debugging attempting direct tool invocation via localhost:50049, which returned 501 Not Implemented errors.
  - **Root Cause:** Lens Studio keeps scene in memory during editing; changes don't persist to disk until save. Agents were verifying against stale on-disk state rather than querying live scene graph.
  - **Actual Solution:** Buttons were successfully created in live Lens Studio. User applied fixes directly in editor:
    - Set ScreenTransform anchor values to create horizontal row (top=0.95, bottom=0.65, left/right per button)
    - Assigned 8 material assets (Material_tomato through Material_carrot) to each button's Image component
    - Removed duplicate Button_tomato object
  - **Lesson:** When working with live editors, verify against runtime state (via scene-graphql, live queries, or visual preview) rather than assuming saved files are authoritative.
  - **Files Created (for reference):**
    - `BUTTON_FIX_GUIDE.md` — Script editor code + manual configuration table for future reference
    - `Assets/Scripts/FixButtonLayout.ts` — Helper component template (not used, but available)
    - `Assets/Scripts/ButtonSetup.ts` — Runtime button setup helper (not needed once manually configured)
  - **Verification:** Buttons now display in live preview with correct positions and icon materials; ready for interaction testing

- **Task:** Implement grid square planting with companion/enemy relationship visualization
  - **File:** `Assets/Scripts/GridManager.ts` — Manages 4x4 grid interactions and planting logic
  - **Features:**
    - Registers tap handlers on all 16 grid squares (grid_0_0 through grid_3_3)
    - On tap: Applies selected vegetable's material to the square (reuses Material_* assets from picker buttons)
    - Tracks occupancy in data structure keyed by grid position (col, row)
    - Checks orthogonal neighbors (up, down, left, right only — no diagonals, no off-grid)
    - Uses PlantingRules.getRelationship() to check companion/enemy relationships:
      - Companion → tints both squares' borders green (1s animation)
      - Enemy → tints both squares' borders red (1s animation)
      - Neutral → no visual reaction
    - Prevents planting in already-occupied squares (silently ignores tap)
  - **Data Structure:** `grid[col,row] = { vegetable: string | null, materialAsset: any }`
  - **Integration:** Imports `selectedVegetable` from VegetablePickerUI and `getRelationship` from PlantingRules
  - **Scene Setup:** Requires ScriptComponent attached to a scene object (e.g., root or under VegetablePickerUI) pointing to GridManager.ts
  - **Status:** Script created and compiled; ready for scene wiring
