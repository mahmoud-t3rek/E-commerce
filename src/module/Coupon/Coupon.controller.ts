import { Body, Controller, Delete, Get, Param, ParseFilePipe, Patch, Post, Query, UploadedFile, UploadedFiles, UseInterceptors } from '@nestjs/common';

import { Auth } from '../../common/decorators/auth.dercrator';
import { fileValidation, multerCloud, TokenType, userRole } from 'src/common';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';

import type {  HUserDocument } from 'src/DB';
import { UserDecrator } from '../../common/decorators';
import { CouponService } from './Coupon.service';
import { CreateCouponDto, IDDto, updateCoupon } from './DTO/Coupon.dto';




@Controller('coupon')
export class CouponController {
  constructor(private readonly CouponService: CouponService) {}

  @Auth({
    role: [userRole.admin],
    typetoken: TokenType.access,
  })
  @Post()
  async createCoupon(
    @Body() coupon:CreateCouponDto,
    @UserDecrator() user: HUserDocument,
  ) {
    
    const Coupon = await this.CouponService.createCoupon( coupon,user);
    return { message: 'done', Coupon };
  }
  
  @Auth({
    role: [userRole.admin],
    typetoken: TokenType.access,
  }) 
  @Patch('update/:Id')
  async updateCoupon(
    @Param() param:IDDto,
    @Body() CouponDto: updateCoupon,
    @UserDecrator() user: HUserDocument,
  ) {
    
    const Coupon = await this.CouponService.updateCoupon(param.Id,CouponDto, user,);
    return { message: 'done', Coupon };
  }
 

}
