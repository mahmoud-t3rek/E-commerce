import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { HydratedDocument, Types } from "mongoose";

@Schema({ timestamps: true })
export class Coupon {

  @Prop({ type: String,required: true, uppercase: true,unique:true})
  code: string

  @Prop({ type: Number, required: true })
  percent: number 

  @Prop({ type: Types.ObjectId, ref: "User", required: true })
  createdBy: Types.ObjectId

  @Prop({ type: [{type:Types.ObjectId, ref: "User", default: []}] })
  usedBy: Types.ObjectId[]

  @Prop({ type: Date, required: true })
  startAt: Date

  @Prop({ type: Date, required: true })
  endAt: Date

  @Prop({ type: Number })
  maxUsage: number

  @Prop({ type: Date })
  deletedAt: Date
}


export type HCouponModel=HydratedDocument<Coupon>

export const CouponSchema=SchemaFactory.createForClass(Coupon)


export const CouponModel=MongooseModule.forFeature([{
    name:Coupon.name,
    schema:CouponSchema
}])



CouponSchema.pre(["findOne","find","findOneAndUpdate"],function(next){
  const query=this.getQuery()
  const{paranoid,...rest}=query
  if(paranoid===false){
    this.setQuery({...rest})
  }else{
    this.setQuery({...rest,deletedAt:{$exists:false}})
  }
  next()
})
