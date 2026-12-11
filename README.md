# cuytv-plugin-archive-audio

Catálogo curado de audio para Cuy TV.

Copia `catalog.example.json` a `catalog.local.json` y añade tus registros `ItemCuy`. El ejemplo arranca vacío para que selecciones el contenido. El proveedor ofrece `home.getRows` y `catalog.search`. Incluye solo registros curados con una licencia admitida, crédito y enlace directo HTTPS en Internet Archive.

Prueba el proveedor desde el repositorio vecino `cuytv-plugin-sdk`.

```sh
node ../cuytv-plugin-sdk/run.mjs . home.getRows '{}' catalog.local.json
```
