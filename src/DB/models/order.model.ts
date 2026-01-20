import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { HydratedDocument, Types } from "mongoose";
import { OrderStatusEnum, PaymentMethodEnum } from "src/common/enums/order.enum";
import { number } from "zod";

@Schema({ timestamps: true })
export class Order {

  @Prop({ type:Types.ObjectId,required: true, ref:"Coupon"})
  coupon?: Types.ObjectId

  @Prop({ type:Types.ObjectId,required: true, ref: "Cart" })
  cart: Types.ObjectId

  @Prop({ type: Types.ObjectId, ref: "User", required: true })
  createdBy: Types.ObjectId

  @Prop({ type: Number, required: true })
  totalPrice: number

  @Prop({ type: String, required: true })
  address: string

  @Prop({ type: String, required: true })
  phone: string

  @Prop({ type: String,enum:PaymentMethodEnum, required: true })
  paymentMethod: PaymentMethodEnum

  @Prop({ type: String,enum:OrderStatusEnum, required: true })
  status: OrderStatusEnum

@Prop({ type: Date,default:Date.now()+3*24*60*60*1000 })
arrivesAt:Date

  @Prop({ type: String })
  paymentIntent: string

  @Prop({ type: {
    paidAt:Date,
    deliverdAt:Date,
    deliverdBy:{ type:Types.ObjectId, ref: "User"},
    canceledAt:Date,
    canceledBy:{type:Types.ObjectId, ref: "User"},
    refunedAt:Date,
    refunedBy:{type:Types.ObjectId, ref: "User"},
  }})
  orderChanges: object

}


export type HOrderModel=HydratedDocument<Order>

export const OrderSchema=SchemaFactory.createForClass(Order)


export const OrderModel=MongooseModule.forFeature([{
    name:Order.name,
    schema:OrderSchema
}])



OrderSchema.pre(["findOne","find","findOneAndUpdate"],function(next){
  const query=this.getQuery()
  const{paranoid,...rest}=query
  if(paranoid===false){
    this.setQuery({...rest})
  }else{
    this.setQuery({...rest,deletedAt:{$exists:false}})
  }
  next()
})
