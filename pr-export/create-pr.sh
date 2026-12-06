#!/usr/bin/env bash
set -euo pipefail

BRANCH="feat/workbench-endogeno-v1"
PATCH_FILE="pr-export/permacultur-ar-workbench-v1.patch"
PR_BODY_FILE="pr-export/PR_BODY.md"
PR_TITLE="feat(workbench): plataforma integral de diseño endógeno, laboratorio y red territorial"

if [ ! -f "$PATCH_FILE" ]; then
  echo "Error: ejecuta este script desde la raíz del clon de carlosleonidas04-code/Permacultur-ar- con $PATCH_FILE accesible."
  exit 1
fi

git fetch origin main
git checkout main
git pull --ff-only origin main
git checkout -B "$BRANCH"

git apply --check "$PATCH_FILE"
git apply "$PATCH_FILE"

(
  cd apps/workbench
  npm install
  npm run typecheck
  npm test
  npm run build
)

git add apps/workbench docs/product/workbench-endogeno.md
git commit -m "$PR_TITLE"
git push -u origin "$BRANCH"

if command -v gh >/dev/null 2>&1; then
  gh pr create \
    --base main \
    --head "$BRANCH" \
    --title "$PR_TITLE" \
    --body-file "$PR_BODY_FILE"
  echo "PR creado. Para hacer squash-merge cuando CI esté en verde:"
  echo "  gh pr merge --squash --delete-branch"
else
  echo "Rama '$BRANCH' subida. Abrí el PR en GitHub usando el contenido de $PR_BODY_FILE."
fi
