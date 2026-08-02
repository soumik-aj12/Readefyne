#!/bin/bash

# Create directories
mkdir -p theme/tokens
mkdir -p themes

# Create files inside theme/tokens
touch theme/tokens/colors.ts
touch theme/tokens/spacing.ts
touch theme/tokens/radius.ts
touch theme/tokens/typography.ts
touch theme/tokens/shadows.ts

# Create files inside themes
touch themes/light.ts
touch themes/dark.ts

# Create files in root
touch types.ts
touch ThemeProvider.tsx
touch index.ts

echo "Folder structure and files created successfully!"