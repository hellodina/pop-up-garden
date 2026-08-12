#!/bin/bash

# Configuration for each vegetable material and its icon texture
vegetables=("tomato" "pepper" "basil" "kale" "bean" "cucumber" "lettuce" "carrot")
x_positions=(-11.05 -8.25 -5.45 -2.65 0.15 2.95 5.75 8.55)

echo "=== VEGETABLE BUTTON SETUP SUMMARY ==="
echo ""
echo "Materials to configure:"
for veg in "${vegetables[@]}"; do
    echo "  - Material_${veg}.mat → ${veg}_icon.png"
done
echo ""
echo "Button positions (ScreenTransform):"
for i in "${!vegetables[@]}"; do
    veg="${vegetables[$i]}"
    x="${x_positions[$i]}"
    echo "  - Button_${veg}: position (${x}, 8.5, -100), size (2.0, 2.0)"
done
echo ""
echo "Interactions to wire:"
for veg in "${vegetables[@]}"; do
    echo "  - Button_${veg} → setSelectedVegetable('${veg}')"
done
