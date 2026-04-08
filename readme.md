# 🚁 SkyBox - Sistema de Contratación de Drones para Envíos de Comida

---

## 🎯 Objetivo Principal

Desarrollar una aplicación que permita a restaurantes **contratar drones mensajeros** para realizar envíos de comida de forma rápida, eficiente y automatizada.

La plataforma facilitará la gestión de drones disponibles, su asignación a restaurantes y el control de su estado durante el servicio.

---

## 🧱 Clean Structure (Estructura Limpia)

### 1. Entidades Principales

#### 🧑‍🍳 Restaurant
Representa los restaurantes que utilizan el servicio.

- id
- name
- address
- status

---

#### 🤖 Drone
Representa los drones disponibles para contratación.

- id
- code
- status (`available`, `busy`)
- currentRestaurantId (nullable)

---

### 2. Responsabilidades

#### Restaurant
- Solicitar drones
- Liberar drones
- Consultar disponibilidad

#### Drone
- Indicar estado (disponible u ocupado)
- Asociarse temporalmente a un restaurante

#### Application (Sistema)
- Gestionar restaurantes
- Gestionar drones
- Validar disponibilidad
- Asignar y liberar drones
- Mantener consistencia de estados

---

### 3. Casos de Uso Principales

- Crear restaurante
- Crear dron
- Listar drones disponibles
- Contratar dron
- Liberar dron
- Consultar drones en uso

---

## 🚀 Épica Principal

### 📌 Nombre de la Épica
**Gestión de contratación de drones para envíos de comida**

---

### 🧾 Descripción

Como restaurante,  
quiero poder **contratar drones disponibles**,  
para **realizar envíos de comida de manera rápida y eficiente**.

---

### 🎯 Objetivo de la Épica

Permitir a los restaurantes interactuar con el sistema para:

- visualizar drones disponibles  
- contratar drones  
- liberar drones después de su uso  
- gestionar sus operaciones de envío  

---

### ✅ Criterios de Aceptación

- El sistema debe permitir registrar restaurantes  
- El sistema debe permitir registrar drones  
- Un dron solo puede ser contratado si está disponible  
- Al contratar un dron, su estado cambia a `busy`  
- Al liberar un dron, su estado cambia a `available`  
- Un dron solo puede estar asignado a un restaurante a la vez  
- El sistema debe reflejar correctamente el estado actual de cada dron  

---

### 📦 Resultado Esperado

Un sistema funcional que permita:

- gestionar restaurantes  
- gestionar drones  
- simular la contratación de drones para envíos de comida  

---

## 🧩 Resumen

La aplicación centraliza la interacción entre restaurantes y drones, permitiendo una gestión simple pero efectiva del servicio de entrega mediante drones.
