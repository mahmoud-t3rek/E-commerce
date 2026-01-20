import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { dbRepository } from "./DB.repository ";
import { Coupon } from "../models/coupon.model";

@Injectable()
export class couponRepository extends dbRepository<Coupon>{
constructor(@InjectModel(Coupon.name) protected readonly model: Model<Coupon>){
    super(model)
}
}