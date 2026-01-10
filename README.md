# 🛒 Advanced E-Commerce Backend (NestJS)

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Bcrypt](https://img.shields.io/badge/Security-Bcrypt-blue?style=for-the-badge)

A robust, enterprise-grade E-commerce backend built with **NestJS**. This project demonstrates a highly scalable modular architecture, focusing on secure authentication, data integrity, and clean code principles.

---

## 🌟 Core Features

### 🛡️ Security & Authentication
* **Password Hashing:** Industry-standard encryption using `Bcrypt` for all user credentials.
* **JWT Authentication:** Secure stateless authentication implemented via JSON Web Tokens.
* **Request Validation:** Strict DTO (Data Transfer Object) validation using `class-validator` and `class-transformer`.
* **Guards & Interceptors:** Custom NestJS Guards to protect sensitive routes and handle authorization levels.

### 📦 Business Modules
* **User Module:** Complete identity management including registration and profile handling.
* **Product Module:** Full CRUD operations for managing a dynamic product catalog.
* **Category System:** Multi-level organization including Categories and Sub-categories.
* **Brand Management:** Dedicated module for tracking and filtering by product brands.
* **Shopping Cart:** Persistent cart logic to manage user selections before checkout.

---

## 🏗 Modular Architecture

The project follows the **NestJS Modular Pattern**, ensuring each domain is decoupled and maintainable:

| Module | Responsibility |
| :--- | :--- |
| **Auth/User** | Handles hashing, JWT strategy, and user persistence. |
| **Product** | Manages product inventory and specifications. |
| **Category** | Handles the hierarchy of product groupings. |
| **Brand** | Manages manufacturer and brand identities. |
| **Cart** | Logic for adding, removing, and updating cart items. |

---

## 🛠 Tech Stack
* **Framework:** [NestJS](https://nestjs.com/)
* **Language:** TypeScript
* **Security:** Bcrypt, Passport-JWT
* **Validation:** Class-validator, Class-transformer
* **Database:** (Please specify e.g., PostgreSQL/MongoDB with TypeORM/Prisma)

---

## 🚀 Getting Started

### 1. Installation
```bash
# Clone the repository
git clone [https://github.com/your-username/ecommerce-nestjs.git](https://github.com/your-username/ecommerce-nestjs.git)

# Install dependencies
npm install
