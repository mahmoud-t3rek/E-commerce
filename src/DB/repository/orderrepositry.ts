import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { dbRepository } from "./DB.repository ";
import { Order } from "../models";


@Injectable()
export class orderRepository extends dbRepository<Order>{
constructor(@InjectModel(Order.name) protected readonly model: Model<Order>){
    super(model)
}
}