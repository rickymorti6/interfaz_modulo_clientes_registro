# React + Vite

# Colitas Conectadas — Módulo Front-end de Registro de Clientes

**Evidencia:** GA7-220501096-AA4-EV03 — Componente front-end del proyecto formativo y proyectos de clase  
**Aprendiz:** Luis Ricardo Estrada Restrepo  
**Programa:** Tecnólogo en Análisis y Desarrollo de Software (ADSO) — Ficha 3336047  

## Descripción del Módulo
Interfaz gráfica web desarrollada en **React** para el registro y validación de clientes de la clínica veterinaria **Colitas Conectadas**. El componente valida los datos en tiempo real y los envía mediante peticiones HTTP `POST` en formato JSON hacia una API REST desarrollada en Java, almacenando la información en **MySQL**.

## Tecnologías Utilizadas
* **Front-end:** React 18, Vite, Tailwind CSS, Lucide React
* **Back-end:** Java (API REST en `http://localhost:8080/api/clientes/registrar`)
* **Base de Datos:** MySQL (gestionada mediante XAMPP / phpMyAdmin)
* **Control de Versiones:** Git y GitHub

## Estándares de Codificación Aplicados
* **Documentación:** Bloques JSDoc (`@fileoverview`, `@component`, `@param`, `@returns`) y comentarios descriptivos por sección.
* **Convenciones de nombres:** `PascalCase` para componentes (`App`), `camelCase` para estados y funciones (`formData`, `validateForm`, `handleSubmit`), `UPPER_SNAKE_CASE` para constantes (`API_CLIENTES_URL`, `FORM_FIELDS`) y minúsculas para directorios (`src`).

## Ejecución Local
1. Iniciar **Apache** y **MySQL** en el panel de control de **XAMPP**.
2. Ejecutar el servidor **Back-end** en el puerto `8080`.
3. Abrir una terminal en `interfaz_modulo_clientes` y ejecutar:
   ```bash
   npm install
   npm run dev