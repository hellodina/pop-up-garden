/**
 * PlantingRules.ts
 *
 * Loads the Square Foot Gardening companion/enemy planting dataset and exposes
 * functions for:
 * - getSpacingCount(vegetableName): how many plants fit per grid square
 * - getRelationship(vegetableA, vegetableB): "companion", "enemy", or "neutral"
 *
 * This drives grid placement logic and conflict detection.
 */

// Type definitions for the dataset
interface CompanionPlantEntry {
  plant: string
  companions?: string[]
  enemies?: string[]
  evidence?: string
  note?: string
}

interface SFGDataset {
  spacing_per_square: {
    [key: string]: string[]
  }
  companion_enemy_pairs: CompanionPlantEntry[]
}

// Load the dataset at module scope
const SFG_DATASET: SFGDataset = requireAsset("../../Workspaces/sfg_dataset.json") as unknown as SFGDataset

// Build lookup maps for faster access
type Relationship = "companion" | "enemy" | "neutral"

const spacingLookup: Map<string, number> = new Map()
const companionLookup: Map<string, Set<string>> = new Map()
const enemyLookup: Map<string, Set<string>> = new Map()

/**
 * Initialize lookup tables from the dataset.
 * Normalizes all plant names to lowercase for case-insensitive matching.
 */
function initializeLookups(): void {
  // Build spacing lookup
  for (const [spacingKey, vegetables] of Object.entries(SFG_DATASET.spacing_per_square)) {
    const count = parseSpacingKey(spacingKey)
    for (const veg of vegetables) {
      const normalized = normalizeName(veg)
      spacingLookup.set(normalized, count)
    }
  }

  // Build companion/enemy lookups
  for (const entry of SFG_DATASET.companion_enemy_pairs) {
    const plantKey = normalizeName(entry.plant)

    // Initialize sets if not present
    if (!companionLookup.has(plantKey)) {
      companionLookup.set(plantKey, new Set())
    }
    if (!enemyLookup.has(plantKey)) {
      enemyLookup.set(plantKey, new Set())
    }

    // Add companions
    if (entry.companions && Array.isArray(entry.companions)) {
      for (const companion of entry.companions) {
        const normalized = normalizeName(companion)
        companionLookup.get(plantKey)!.add(normalized)
      }
    }

    // Add enemies
    if (entry.enemies && Array.isArray(entry.enemies)) {
      for (const enemy of entry.enemies) {
        const normalized = normalizeName(enemy)
        enemyLookup.get(plantKey)!.add(normalized)
      }
    }
  }
}

/**
 * Convert spacing key (e.g., "1_per_2_squares") to numeric count per square.
 * Examples:
 *   "1_per_2_squares" -> 0.5 (one plant for every 2 squares, or 0.5 per square)
 *   "1_per_square" -> 1
 *   "2_per_square" -> 2
 *   "16_per_square" -> 16
 */
function parseSpacingKey(key: string): number {
  const match = key.match(/(\d+)_per_(\d+)?_?squares?/)
  if (match) {
    const numerator = parseInt(match[1], 10)
    const denominator = match[2] ? parseInt(match[2], 10) : 1
    return numerator / denominator
  }
  return 1 // Default to 1 if parsing fails
}

/**
 * Normalize plant names for case-insensitive, consistent lookup.
 * Removes parenthetical notes, converts to lowercase, trims whitespace.
 * Examples:
 *   "Tomato (vine)" -> "tomato"
 *   "Basil (large)" -> "basil"
 *   "Head Lettuce" -> "head lettuce"
 */
function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, "") // Remove anything in parentheses
    .trim()
}

/**
 * Get how many plants fit per grid square for a given vegetable.
 *
 * @param vegetableName - Name of the vegetable (case-insensitive)
 * @returns Number of plants per square. Examples:
 *   - 0.5 for large plants like "tomato" (1 per 2 squares)
 *   - 1 for medium plants like "pepper"
 *   - 4 for small plants like "lettuce"
 *   - 16 for tiny plants like "carrot"
 *   Returns 1 (default) if vegetable not found in dataset.
 */
export function getSpacingCount(vegetableName: string): number {
  const normalized = normalizeName(vegetableName)
  return spacingLookup.get(normalized) ?? 1
}

/**
 * Get the relationship between two vegetables for companion planting.
 *
 * @param vegetableA - First vegetable name (case-insensitive)
 * @param vegetableB - Second vegetable name (case-insensitive)
 * @returns "companion" if they grow well together, "enemy" if they conflict,
 *          "neutral" if they have no documented relationship.
 *
 * Checks bidirectionally: if A is a companion of B, they're companions
 * (and vice versa for enemies). This handles asymmetric dataset entries.
 */
export function getRelationship(vegetableA: string, vegetableB: string): Relationship {
  const normA = normalizeName(vegetableA)
  const normB = normalizeName(vegetableB)

  // Same vegetable
  if (normA === normB) {
    return "neutral"
  }

  // Check if B is a companion of A (or vice versa)
  if (companionLookup.get(normA)?.has(normB) || companionLookup.get(normB)?.has(normA)) {
    return "companion"
  }

  // Check if B is an enemy of A (or vice versa)
  if (enemyLookup.get(normA)?.has(normB) || enemyLookup.get(normB)?.has(normA)) {
    return "enemy"
  }

  // No documented relationship
  return "neutral"
}

/**
 * Get all known vegetables in the dataset.
 * Useful for UI population and validation.
 */
export function getAllVegetables(): string[] {
  const vegetables = Array.from(spacingLookup.keys())
  return vegetables.sort()
}

/**
 * Check if a vegetable is registered in the dataset.
 */
export function isKnownVegetable(vegetableName: string): boolean {
  const normalized = normalizeName(vegetableName)
  return spacingLookup.has(normalized)
}

/**
 * Get detailed companion/enemy info for a vegetable.
 * Useful for information panels or conflict explanations.
 */
export interface VegetableInfo {
  name: string
  spacingPerSquare: number
  companions: string[]
  enemies: string[]
}

export function getVegetableInfo(vegetableName: string): VegetableInfo | null {
  const normalized = normalizeName(vegetableName)

  if (!spacingLookup.has(normalized)) {
    return null
  }

  return {
    name: vegetableName,
    spacingPerSquare: spacingLookup.get(normalized)!,
    companions: Array.from(companionLookup.get(normalized) ?? new Set()),
    enemies: Array.from(enemyLookup.get(normalized) ?? new Set()),
  }
}

// Initialize lookups when module loads
initializeLookups()
