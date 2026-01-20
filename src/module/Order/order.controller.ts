import { Body, Controller, Delete, Get, Param, ParseFilePipe, Patch, Post, Query, UploadedFile, UploadedFiles, UseInterceptors } from '@nestjs/common';

import { Auth } from '../../common/decorators/auth.dercrator';
import { fileValidation, multerCloud, TokenType, userRole } from 'src/common';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';

import type {  HUserDocument } from 'src/DB';
import { UserDecrator } from '../../common/decorators';
import { OrderService } from './order.service';
import { CreateOrderDto, IDDto, updateOrder } from './DTO/order.dto';





@Controller('Order')
export class OrderController {
  constructor(private readonly OrderService: OrderService) {}

  @Auth({
    role: [userRole.admin],
    typetoken: TokenType.access,
  })
  @Post()
  async createOrder(
    @Body() Order:CreateOrderDto,
    @UserDecrator() user: HUserDocument,
  ) {
    
    const order = await this.OrderService.createOrder( Order,user);
    return { message: 'done', order };
  }
  
  @Auth({
    role: [userRole.admin],
    typetoken: TokenType.access,
  }) 
  @Post('/stripe/:Id')
  async paymentWithStripe(
    @Param() param:IDDto,
    @UserDecrator() user: HUserDocument,
  ) {
    
    const Order = await this.OrderService.paymentWithStripe(param.Id, user);
    return { message: 'done', Order };
  }
  @Auth({
    role: [userRole.admin],
    typetoken: TokenType.access,
  }) 
  @Patch('/refuned/:Id')
  async refunedPayment(
    @Param() param:IDDto,
    @UserDecrator() user: HUserDocument,
  ) {
    
    const Order = await this.OrderService.refunedPayment(param.Id, user);
    return { message: 'done', Order };
  }

  @Post('/webhook')
  async EmitWebJook(
    @Body() body:any,
  ) {
  const Order = await this.OrderService.webhook(body);
    return { message: 'done', Order };
  
  }


}
