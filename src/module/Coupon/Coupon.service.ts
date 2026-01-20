import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException, Param, UploadedFile } from '@nestjs/common';
import { brandRepository, HUserDocument, Product } from 'src/DB';
import { S3Service } from 'src/common/services/email/S3Config';
import { Types } from 'mongoose';
import slugify from 'slugify';

import { randomUUID } from 'crypto';
import { categoryRepository } from 'src/DB/repository/catogeryrepositry';
import { BrandValidatorService } from 'src/common/Utility/CheckBrands.utilty';
import { ProductRepository } from 'src/DB/repository/Product.repositry';
import { userRole } from 'src/common';
import { couponRepository } from 'src/DB/repository/couponrepositry';
import { CreateCouponDto, updateCoupon } from './DTO/Coupon.dto';


@Injectable()
export class CouponService {
constructor(
  private readonly CouponRepo:couponRepository,
) {
    
}
async createCoupon(coupon:CreateCouponDto,user: HUserDocument) {
 const {code,percent,startAt,endAt}=coupon

  try {
    const coupon = await this.CouponRepo.create({
      code: code.toUpperCase(),
      percent,
      startAt,
      endAt,
      createdBy: user._id as Types.ObjectId,
    });

    return coupon;

  } catch (error) {
    if (error.code === 11000) {
      throw new ConflictException("Coupon code already exists");
    }
    throw new InternalServerErrorException("Failed to create coupon");
  }
}
async updateCoupon(id:Types.ObjectId,coupon:updateCoupon,user: HUserDocument) {
 const {code,percent,startAt,endAt}=coupon
 const couponExist=await this.CouponRepo.findOne({filter:{
  _id:id,deletedAt:{$exists:false}
 }})
 if(!couponExist){
  throw new NotFoundException("coupon not found")
 }
  try {
    if(code) couponExist!.code=code.toUpperCase();
    if(percent)couponExist!.percent=percent
    if(startAt)couponExist!.startAt=startAt
    if(endAt)couponExist!.endAt=endAt

    await couponExist!.save()
    return couponExist;

  } catch (error) {
    if (error.code === 11000) {
      throw new ConflictException("Coupon code already exists");
    }
    throw new InternalServerErrorException("Failed to create coupon");
  }
}


}

  
