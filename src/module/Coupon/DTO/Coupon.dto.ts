

import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {  IsDate, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Length, Max, MaxLength, Min, MinLength, Validate, validate } from 'class-validator';
import { Types } from 'mongoose';
import { BrandIds } from 'src/common/decorators';
import { atLeastOne } from 'src/common/decorators/brandcostum';
import { couponValidator } from 'src/common/decorators/Coupon.decrator';


export class CreateCouponDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(8)
  code:string 

  @IsNumber()
  @Min(1)
  @Max(90)
  @IsPositive()
  percent: number;

   @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  @Validate(couponValidator)
  startAt: Date;

  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  endAt: Date;
  
}
@atLeastOne(["code","percent","startAt","endAt"])
export class updateCoupon extends PartialType(CreateCouponDto){

}



export class AddBrandToProducDto {
    @Validate(BrandIds)
     brands:Types.ObjectId[]
  
}


export class IDDto{
   @IsNotEmpty()
   @IsMongoId()
  Id:Types.ObjectId
}




