// Grid Manager - Handles vegetable planting and companion/enemy visualization
import { selectedVegetable } from "./VegetablePickerUI"
import { getRelationship } from "./PlantingRules"

interface GridSquare {
  name: string
  row: number
  col: number
}

interface Occupancy {
  vegetable: string | null
  materialAsset: any
}

@component
export class GridManager extends BaseScriptComponent {
  private gridSize: number = 4
  private grid: { [key: string]: Occupancy } = {}
  private gridSquares: { [key: string]: GridSquare } = {}
  private materialCache: { [key: string]: any } = {}

  onAwake() {
    this.initializeGrid()
    this.setupSquareTapHandlers()
  }

  private initializeGrid() {
    // Initialize occupancy grid and cache grid square objects
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const squareName = `grid_${col}_${row}`
        const key = `${col},${row}`

        // Store grid square reference
        const squareObj = this.sceneObject.getScene().findObjectByName(squareName)
        if (squareObj) {
          this.gridSquares[key] = { name: squareName, row, col }
        }

        // Initialize occupancy
        this.grid[key] = { vegetable: null, materialAsset: null }
      }
    }

    // Cache vegetable materials
    const vegNames = ["tomato", "pepper", "basil", "kale", "bean", "cucumber", "lettuce", "carrot"]
    for (const veg of vegNames) {
      try {
        const material = requireAsset(`Materials/Material_${veg}.mat`)
        this.materialCache[veg] = material
      } catch (e) {
        debug.log(`[GridManager] Failed to load Material_${veg}: ${e}`)
      }
    }

    debug.log("[GridManager] Grid initialized (4x4)")
  }

  private setupSquareTapHandlers() {
    // Register tap handlers for all grid squares
    for (let row = 0; row < this.gridSize; row++) {
      for (let col = 0; col < this.gridSize; col++) {
        const squareName = `grid_${col}_${row}`
        const squareObj = this.sceneObject.getScene().findObjectByName(squareName)

        if (!squareObj) {
          debug.log(`[GridManager] Grid square not found: ${squareName}`)
          continue
        }

        // Get or create Interactable component
        let interactable = squareObj.getComponent("Component.Interactable")
        if (!interactable) {
          interactable = squareObj.addComponent("Component.Interactable")
        }

        // Store row/col for closure
        const handlerRow = row
        const handlerCol = col

        // Create tap handler
        const onTap = () => {
          this.plantVegetable(handlerCol, handlerRow, selectedVegetable)
        }

        // Subscribe to tap event
        interactable.onTap.add(onTap)
      }
    }

    debug.log("[GridManager] Tap handlers registered for all squares")
  }

  private plantVegetable(col: number, row: number, vegetable: string) {
    const key = `${col},${row}`

    // Check if square already occupied
    if (this.grid[key].vegetable !== null) {
      debug.log(`[GridManager] Square ${key} already occupied`)
      return
    }

    // Get square object
    const squareName = `grid_${col}_${row}`
    const squareObj = this.sceneObject.getScene().findObjectByName(squareName)
    if (!squareObj) return

    // Apply material to square
    const material = this.materialCache[vegetable]
    if (material) {
      const image = squareObj.getComponent("Component.Image")
      if (image) {
        image.mainMaterial = material
        debug.log(`[GridManager] Planted ${vegetable} at (${col}, ${row})`)
      }
    }

    // Store occupancy
    this.grid[key].vegetable = vegetable
    this.grid[key].materialAsset = material

    // Check neighbor relationships
    this.checkNeighbors(col, row, vegetable)
  }

  private checkNeighbors(col: number, row: number, vegetable: string) {
    // Define orthogonal neighbors (up, down, left, right)
    const neighbors = [
      { col: col, row: row - 1, dir: "up" },    // up
      { col: col, row: row + 1, dir: "down" },  // down
      { col: col - 1, row: row, dir: "left" },  // left
      { col: col + 1, row: row, dir: "right" }  // right
    ]

    for (const neighbor of neighbors) {
      // Skip off-grid neighbors
      if (neighbor.col < 0 || neighbor.col >= this.gridSize ||
          neighbor.row < 0 || neighbor.row >= this.gridSize) {
        continue
      }

      const neighborKey = `${neighbor.col},${neighbor.row}`
      const neighborVeg = this.grid[neighborKey].vegetable

      // Skip empty neighbors
      if (!neighborVeg) {
        continue
      }

      // Check relationship
      const relationship = getRelationship(vegetable, neighborVeg)

      if (relationship === "companion") {
        debug.log(`[GridManager] Companion: ${vegetable} <-> ${neighborVeg} at (${neighbor.col}, ${neighbor.row})`)
        this.tintBorder(col, row, new vec4(0, 1, 0, 1)) // Green
        this.tintBorder(neighbor.col, neighbor.row, new vec4(0, 1, 0, 1)) // Green
      } else if (relationship === "enemy") {
        debug.log(`[GridManager] Enemy: ${vegetable} <-> ${neighborVeg} at (${neighbor.col}, ${neighbor.row})`)
        this.tintBorder(col, row, new vec4(1, 0, 0, 1)) // Red
        this.tintBorder(neighbor.col, neighbor.row, new vec4(1, 0, 0, 1)) // Red
      }
      // "neutral" needs no visual reaction
    }
  }

  private tintBorder(col: number, row: number, tintColor: vec4) {
    const squareName = `grid_${col}_${row}`
    const squareObj = this.sceneObject.getScene().findObjectByName(squareName)
    if (!squareObj) return

    const image = squareObj.getComponent("Component.Image")
    if (image) {
      // Store original color if not already tinted
      const colorKey = `${col},${row}_original`
      if (!this[colorKey]) {
        this[colorKey] = image.tintColor || new vec4(1, 1, 1, 1)
      }

      // Apply tint
      image.tintColor = tintColor

      // Reset after 1 second
      script.setTimeout(() => {
        const img = squareObj.getComponent("Component.Image")
        if (img) {
          img.tintColor = this[colorKey]
        }
      }, 1000)
    }
  }

  // Debug helper: print grid state
  printGridState() {
    let state = "[GridManager] Grid state:\n"
    for (let row = 0; row < this.gridSize; row++) {
      let line = "  "
      for (let col = 0; col < this.gridSize; col++) {
        const key = `${col},${row}`
        const veg = this.grid[key].vegetable || "."
        line += veg.substring(0, 3).padEnd(4)
      }
      state += line + "\n"
    }
    debug.log(state)
  }
}
