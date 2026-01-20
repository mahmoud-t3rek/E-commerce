import { Module } from '@nestjs/common';

import {  StripeService, TokenService } from 'src/common';
import { JwtService } from '@nestjs/jwt';
import { S3Service } from 'src/common/services/email/S3Config';
import { CartRepository } from 'src/DB/repository/Cartrepositry';
import { ProductRepository } from 'src/DB/repository/Product.repositry';
import { CartModel, OrderModel, ProductModel, UserModel, userRepository } from 'src/DB';

import { CouponModel } from 'src/DB/models/coupon.model';
import { couponRepository } from 'src/DB/repository/couponrepositry';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { orderRepository } from 'src/DB/repository/orderrepositry';



@Module({
  imports:[UserModel,ProductModel,CartModel,CouponModel,OrderModel],
  controllers: [OrderController],
  providers: [OrderService,TokenService,JwtService,userRepository,S3Service,ProductRepository,CartRepository,orderRepository,couponRepository,StripeService]
})
export class OrderModule {}
