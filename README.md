# 🛒 Advanced E-Commerce Backend (NestJS)

> **⚠️ Work In Progress:** This project is currently under active development. New features and database optimizations are being added daily.

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Bcrypt](https://img.shields.io/badge/Security-Bcrypt-blue?style=for-the-badge)

A high-performance, enterprise-ready E-commerce API built with **NestJS** and **TypeScript**. This project features a scalable **NoSQL** data architecture and implements rigorous security standards for modern web applications.

---

## 🌟 Core Features

### 🛡️ Security & Authentication
* **Password Hashing:** Full implementation of `Bcrypt` for one-way salt-based hashing of user credentials.
* **JWT Strategy:** Stateless authentication using JSON Web Tokens with secure payload signing.
* **Data Validation:** Global validation pipes using `class-validator` to ensure all incoming data meets strict DTO schemas.
* **Encapsulation:** Complete separation of concerns, ensuring that sensitive logic is isolated within the Auth module.

### 📦 Business Modules
* **User Management:** Secure signup, login, and profile authorization.
* **Product Catalog:** Dynamic product management optimized for NoSQL document structures.
* **Category Hierarchy:** Specialized modules for Categories and Sub-categories to support deep filtering.
* **Brand Module:** Dedicated entity management for manufacturing brands.
* **Cart Logic:** Advanced shopping cart management, handling real-time item updates.

---

## 🏗 Project Architecture

The project follows the **NestJS Modular Pattern**, which is highly efficient for NoSQL scaling:

| Module | Responsibility | Status |
| :--- | :--- | :--- |
| **Auth/User** | Secure identity management and encryption. | ✅ Completed |
| **Product** | Management of the product document collection. | 🏗 In Progress |
| **Category** | Organizational structure for main/sub categories. | ✅ Completed |
| **Brand** | Brand-specific metadata and associations. | ✅ Completed |
| **Cart** | Real-time shopping cart logic. | 🏗 In Progress |

---

## 🛠 Tech Stack
* **Framework:** [NestJS](https://nestjs.com/)
* **Language:** TypeScript
* **Database:** NoSQL (MongoDB) - *Integration in progress*
* **Security:** Bcrypt (Hashing) & Passport-JWT (Authorization)
* **Validation:** Class-validator & Class-transformer

---

## 🚀 Getting Started

### 1. Installation
```bash
# Clone the repository
git clone [https://github.com/your-username/ecommerce-nestjs.git](https://github.com/your-username/ecommerce-nestjs.git)

# Install dependencies
npm install
