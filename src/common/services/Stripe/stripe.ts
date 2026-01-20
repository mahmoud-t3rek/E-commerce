import { Injectable } from "@nestjs/common";
import Stripe from "stripe";


@Injectable()
export class StripeService{
    private strip= new Stripe(process.env.secretKey!)
    constructor(){}

createCheckOutSeesion =async ({
     line_items,
    discounts,
    metadata,
    customer_email
    }:{
        line_items:[],
        discounts?:Stripe.Checkout.SessionCreateParams.Discount[],
        metadata:{},
        customer_email:string
    }
)=>{
        const session=await this.strip.checkout.sessions.create({
            line_items,
            payment_method_types:["card"],
            metadata,
            success_url:"http://localhost:3000/order/success",
            cancel_url:"http://localhost:3000/order/cancel",
            customer_email,
            discounts,
            mode:"payment"
        })
        return session
    }
createCoupon =async ({
    percent_off
}:{
percent_off:number
}
       
)=>{
const coupon=await this.strip.coupons.create({
        percent_off,
        duration:"once"
    })
      return coupon
    }
  
createRefundpayment=async ({
    payment_intent
}:{
    payment_intent:string
})=>{

    const refuned=await this.strip.refunds.create({
        payment_intent,
        reason:"requested_by_customer"
    })
    return refuned
}
}