import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(data: any) {
    const existe = await this.userModel.findOne({
      email: data.email,
    });

    if (existe) {
      throw new Error('Email já cadastrado');
    }

    const senhaHash = await bcrypt.hash(data.senha, 10);

    return this.userModel.create({
      ...data,
      senha: senhaHash,
    });
  }

  findAll() {
    return this.userModel.find();
  }

  findOne(id: string) {
    return this.userModel.findById(id);
  }

  update(id: string, data: any) {
    return this.userModel.findByIdAndUpdate(id, data, { new: true });
  }

  remove(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }
}
