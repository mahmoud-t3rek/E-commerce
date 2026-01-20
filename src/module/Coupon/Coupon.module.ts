import { Module } from '@nestjs/common';

import {  TokenService } from 'src/common';
import { JwtService } from '@nestjs/jwt';
import { S3Service } from 'src/common/services/email/S3Config';
import { CartRepository } from 'src/DB/repository/Cartrepositry';
import { ProductRepository } from 'src/DB/repository/Product.repositry';
import { CartModel, ProductModel, UserModel, userRepository } from 'src/DB';
import { CouponController } from './Coupon.controller';
import { CouponService } from './Coupon.service';
import { CouponModel } from 'src/DB/models/coupon.model';
import { couponRepository } from 'src/DB/repository/couponrepositry';



@Module({
  imports:[UserModel,ProductModel,CartModel,CouponModel],
  controllers: [CouponController],
  providers: [CouponService,TokenService,JwtService,userRepository,couponRepository]
})
export class CouponModule {}
