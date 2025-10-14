import { InputType, PartialType } from "@nestjs/graphql";
import { CanteenInput } from "./canteenInput.dto";


@InputType()
export class UpdateInput extends PartialType(CanteenInput) { }