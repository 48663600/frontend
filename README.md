# Mini CRUD Frontend (React + Vite + TS)

## Configuración
1. Crea un archivo `.env` (opcional) con `VITE_API_URL=http://localhost:3000` si cambias el puerto del backend.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el proyecto:
   ```bash
   npm run dev
   ```

## Flujo
- Login/Registro -> guarda el token en `localStorage`.
- Ruta protegida `/tasks` -> CRUD completo consumiendo el backend.
- Modo móvil: usar DevTools.
