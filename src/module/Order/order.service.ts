import { BadGatewayException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import {  HUserDocument } from 'src/DB';
import { S3Service } from 'src/common/services/email/S3Config';
import { Types } from 'mongoose';



import { ProductRepository } from 'src/DB/repository/Product.repositry';

import { CreateOrderDto, updateOrder } from './DTO/order.dto';
import { orderRepository } from 'src/DB/repository/orderrepositry';
import { couponRepository } from 'src/DB/repository/couponrepositry';
import { CartRepository } from 'src/DB/repository/Cartrepositry';
import { OrderStatusEnum, PaymentMethodEnum } from 'src/common/enums/order.enum';
import { StripeService } from 'src/common';


@Injectable()
export class OrderService {
constructor(
  private readonly s3Service:S3Service,
private readonly ProductRepo:ProductRepository,
private readonly couponRepo:couponRepository,
private readonly cartRepo:CartRepository,
  private readonly OrderRepo:orderRepository,
  private readonly stripeService:StripeService,
) {
    
}
async createOrder(Order:CreateOrderDto,user: HUserDocument) {
const {coupon,cart,address,paymentMethod,phone}=Order
const cartExist=await this.cartRepo.findOne({ 
  filter:{
    createdBy:user._id
  }
})
if(!cartExist || !cartExist.products.length){
  throw new NotFoundException("no cart Exist")
}
const couponExist=await this.couponRepo.findOne({filter:{
  code:coupon,usedBy:{$ne:[user._id]}
}})
if(!couponExist){
  throw new NotFoundException("no coupon found")
}
for (const product of cartExist.products) {
  const productData = await this.ProductRepo.findOne({
    filter: {
      _id: product.productId,
      stock: { $gte: product.quentity }
    }
  })

  if (!productData) {
    throw new Error("Product not found")
  }
}

const order = await this.OrderRepo.create({
  createdBy: user._id as Types.ObjectId,
  cart,
  coupon: coupon ? couponExist!._id : undefined,
  totalPrice: coupon ? cartExist.subTotal - (cartExist.subTotal * (couponExist.percent / 100)) : cartExist.subTotal,
  address,
  phone,
  paymentMethod,
  status: paymentMethod == PaymentMethodEnum.CASH ? OrderStatusEnum.PLACED : OrderStatusEnum.PENDING,
})
for (const product of cartExist.products) {
  await this.ProductRepo.findOneAndUpdate({
      _id: product.productId
    },{
       $inc: {
        stock: -product.quentity
      }}
    )
}

if (coupon) {
  await this.couponRepo.findOneAndUpdate(
    {
      _id: couponExist._id
    },
    {
      $push: {
        usedBy: user._id
      }
    }
  )
}
if (paymentMethod == PaymentMethodEnum.CASH) {
  await this.cartRepo.findOneAndUpdate({
    filter: {
      _id: cartExist._id
    },
    update: {
      products: []
    }
  })
}
return order

}
async paymentWithStripe(orderId:Types.ObjectId,user: HUserDocument) {
const orderExist=await this.OrderRepo.findOne({
  filter:{
    _id:orderId,
    createdBy:user._id,
    status:OrderStatusEnum.PENDING
  },
  options:{
    populate:[{
      path:"cart",
      populate:[{
        path:"products.productId"
      }]
    },
    {
      path:"coupon"
    }
  
  ]
  }
})
if(!orderExist){
  throw new NotFoundException("order not found")
}
let coupon:any
if(orderExist.coupon){
coupon=await this.stripeService.createCoupon({
  percent_off:(orderExist.coupon as any).percent
})
console.log(coupon);
}


const {url}=await this.stripeService.createCheckOutSeesion({
  customer_email:user.email,
  discounts:coupon ? [{coupon:coupon.id}]:[],
  metadata:{
    orderId:orderExist._id.toString()
  },
  line_items:orderExist.cart["products"].map((products:any)=>{
return{
 price_data: {
      currency: "egp",
      product_data: { name: products.productId.name },
      unit_amount: products.productId.price * 100
    },
    quantity: products.quentity
}
  }) 

})

return {url}
}
async refunedPayment(orderId:Types.ObjectId,user: HUserDocument) {
 let order = await this.OrderRepo.findOneAndUpdate(
     {
      _id: orderId,
      status: { $in: [OrderStatusEnum.PENDING, OrderStatusEnum.PLACED] }
    },
     {
      status: OrderStatusEnum.CANCELED,
      orderChanges: {
        canceledAt: new Date(),
        canceledBy: user._id
      }
    }
  );

  if (!order) {
    throw new BadGatewayException("Order not found");
  }

  if (order.paymentMethod === PaymentMethodEnum.CARD) {
    const refund = await this.stripeService.createRefundpayment({
      payment_intent: order.paymentIntent
    });

    await this.OrderRepo.findOneAndUpdate({
      filter: { _id: orderId },
      update: {
        status: OrderStatusEnum.REFUNDED,
        orderChanges: {
          refundedAt: new Date(),
          refundedBy: refund.id
        }
      }
    });
  }

  return order;
}
async webhook(body: any) {
  const orderId = body.data.object.metadata.orderId;
  const order = await this.OrderRepo.findOneAndUpdate(
 { _id: orderId },
   {
      status: OrderStatusEnum.PAID,
      orderChanges: {
        paidAt: new Date(),
      },
      paymentIntent: body.data.object.payment_intent,
    },
  );
  return order
}

}

  
