# feat(workbench): Plataforma integral de diseño endógeno, laboratorio paramétrico y red territorial (`apps/workbench`)

## Resumen del slice

Anclado sobre `main` (`d415b53`, *IT0-8*), este PR incorpora el **Workbench interactivo de diseño permacultural** en `apps/workbench/` junto con su especificación en `docs/product/workbench-endogeno.md`, manteniendo intactos `apps/web/`, `services/api/` y `packages/shared/`.

## Qué incluye

1. **Adaptación por escala y bioregión endógena**
   - Selector vivo de espacio de trabajo, 6 perfiles de usuario (`Hogar`, `Barrio`, `Escuela`, `Finca`, `Organización`, `Facilitador`) y 5 bioregiones argentinas (`San Juan — Oasis y Monte Árido`, `Mendoza y San Luis — Piedemonte`, `Pampa Húmeda`, `Patagonia Andina`, `NOA / Yungas`).
   - Acceso rápido («Tu próximo paso accesible») directo a la primera acción recomendada menor a 30 minutos.

2. **Laboratorio de Diseño Endógeno (`ExperimentationLab`) — 7 herramientas paramétricas**
   - Captación Pluvial (Morrow) con desvío de primeras aguas y tormenta pico.
   - Biofiltro Subsuperficial de Aguas Grises (flujo horizontal en grava, macrófitas y reglas sanitarias obligatorias).
   - Mezclador de Compostaje (relación `C:N` y rendimiento esperado).
   - Cortavientos filtrante `5H–10H` con especies nativas por bioregión.
   - Armador de gremios vegetales endógenos (estratos, fijación N, polinizadores, compatibilidad hídrica).
   - Laboratorio de Zonas `0–5` y Sectores energéticos (hemisferio sur).
   - Escala de Permanencia de Yeomans (8 capas orden Keyline) + comparador sísmico/térmico de bioconstrucción (`Quincha liviana`, `BTC`, `Fardo de paja`, `Superadobe`).

3. **Diagnóstico Contextual, Flor Regenerativa y Rutas de Impacto**
   - Motor determinístico de 12 preguntas con manejo seguro de respuestas `«No sé»` y explicabilidad explícita de prioridades.
   - Exportación portable del **Cuaderno de Campo** en Markdown (`.md`) con puntajes, razones y registros verificados.
   - 6 rutas de lanzamiento con fichas operativas (`< 30 min`, pasos, requerimientos, advertencias) y tablero trazable de impacto honesto.

4. **Biblioteca Viva extendida y Red Territorial**
   - Metodologías (`SADIMET/OBREDIM`, `Yeomans`, `DAFOR/PASTE`, `Zonas y Sectores`), **12 Principios de Holmgren**, asociaciones y calendario **INTA ProHuerta** (hemisferio sur), bioinsumos con resguardo sanitario y catálogo filtrable de especies endógenas.
   - Directorio de nodos territoriales con privacidad aproximada (Ley 25.326), agenda de mingas y talleres con inscripción persistente y banco abierto de semillas criollas y nativas.

## Verificación realizada

- Pruebas unitarias (`src/engine/engine.test.ts` con `tsx --test`): **7/7 aprobadas** (diagnóstico, lluvia, compost, cortavientos, gremios, biofiltro de aguas grises y bioconstrucción sísmica).
- Verificación de tipos (`tsc --noEmit`): sin errores.
- Compilación de producción (`vite build`): exitosa.
- Parche unificado verificado con `git apply --check` sobre `main` (`d415b53`).

## Checklist HITUB para merge

- [x] Rama basada en SHA verificado de `main` (`d415b53`).
- [x] Sin secretos ni credenciales; ubicación privada por defecto.
- [x] Sin ruptura de `apps/web` ni `services/api` (CI existente compatible).
- [ ] Revisión y squash-merge en `carlosleonidas04-code/Permacultur-ar-`.
