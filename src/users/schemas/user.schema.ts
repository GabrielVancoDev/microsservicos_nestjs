import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({
    required: true,
    unique: true,
  })
  email: string;

  @Prop({
    required: true,
  })
  senha: string;

  @Prop({
    required: true,
  })
  nome: string;

  @Prop()
  endereco: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
