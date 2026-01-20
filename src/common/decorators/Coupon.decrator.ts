
import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';

@ValidatorConstraint({ name: 'couponValidator', async: false })
export class couponValidator implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments) {
   const obj=args.object  as any
   const startAt=new Date(obj.startAt)
   const endAt=new Date(obj.endAt)
   const now=new Date()
   return startAt >= now && endAt > startAt
  }

  defaultMessage(args: ValidationArguments) {
    return `startDate should be greater than or now and less than endDate`;
  }
}

