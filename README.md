# 🛒 Enterprise E-Commerce Backend (NestJS)

> **⚠️ Work In Progress:** Finalizing advanced payment integrations and real-time features.

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io)

A high-performance, enterprise-ready E-commerce API built with **NestJS** and **TypeScript**. This project features a scalable **NoSQL (MongoDB)** architecture and implements rigorous security standards for modern web applications.

---

## 🏗 Project Architecture & Status

The project follows a **Modular Pattern**, ensuring each domain is decoupled and maintainable.

| Module | Responsibility | Status |
| :--- | :--- | :--- |
| **Auth/User** | Secure identity management, Bcrypt hashing, and JWT issuance. | ✅ Completed |
| **Product** | Management of the product document collection and inventory. | ✅ Completed |
| **Category** | Organizational structure for main and sub-categories. | ✅ Completed |
| **Brand** | Dedicated entity management for manufacturing brands. | ✅ Completed |
| **Cart** | Advanced shopping cart logic and item persistence. | ✅ Completed |
| **Coupon** | Discount logic, models, and specialized promotions. | 🏗 In Progress |
| **Order/Payment** | Stripe integration, Webhooks, and secure checkout sessions. | 🏗 In Progress |
| **Real-time** | Socket.io integration for instant system notifications. | 🏗 In Progress |

---

## 🌟 Key Technical Implementations

### 🛡️ Security & Authentication
* **Password Hashing:** Industry-standard encryption using `Bcrypt` for user credentials.
* **JWT Strategy:** Stateless authentication implemented via JSON Web Tokens.
* **Request Validation:** Strict DTO validation using NestJS Global Pipes (`class-validator`).

### 💳 Advanced E-Commerce Logic
* **Payment Gateway:** Secure payment processing via **Stripe** with dedicated **Webhook** handling for event synchronization.
* **Promotion System:** Robust Coupon module allowing for targeted discounts and price reductions.
* **Real-time Updates:** Bi-directional communication implemented via **WebSockets (Socket.io)** for live notifications.

---

## 🛠 Tech Stack
* **Framework:** [NestJS](https://nestjs.com/)
* **Language:** TypeScript
* **Database:** NoSQL (MongoDB)
* **Real-time:** Socket.io
* **Payments:** Stripe API
* **Security:** Bcrypt & Passport-JWT

---

## 🚀 Getting Started

### 1. Installation
```bash
# Clone the repository
git clone [https://github.com/mahmoud-t3rek/E-Commerce.git](https://github.com/mahmoud-t3rek/E-Commerce.git)

# Install dependencies
npm install
