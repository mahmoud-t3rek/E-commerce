

import { PartialType } from '@nestjs/mapped-types';

import {  IsDate, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Length, Max, MaxLength, Min, MinLength, Validate, validate } from 'class-validator';
import { Types } from 'mongoose';
import { BrandIds } from 'src/common/decorators';
import { atLeastOne } from 'src/common/decorators/brandcostum';
import { OrderStatusEnum, PaymentMethodEnum } from 'src/common/enums/order.enum';



export class CreateOrderDto {
 
  @IsMongoId()
  @IsNotEmpty()
  cart: Types.ObjectId;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  totalPrice?: number;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsEnum(PaymentMethodEnum)
  paymentMethod: PaymentMethodEnum;

  @IsOptional()
  @IsString()
  coupon?:String
  
}
@atLeastOne(["code","percent","startAt","endAt"])
export class updateOrder extends PartialType(CreateOrderDto){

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




