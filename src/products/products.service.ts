import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './model/product.entity';
import { privateDecrypt } from 'crypto';
import * as bcrypt from "bcrypt"
import { executeSchedule } from 'rxjs/internal/util/executeSchedule';
import { article } from 'src/article/model/article.entity';
@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product) private productModel : typeof Product) {}
   async register(createProductDto: CreateProductDto) {
    const {username , email , password} = createProductDto
    const foundeduser = await this.productModel.findOne({where : {email}, raw : true})

    if (foundeduser) throw new BadRequestException("user already exsits")
      
      const hashpassword = await bcrypt.hash(password ,10)
      const otp = +Array.from({length : 6} , () => Math.floor(Math.random() * 9)).join("")
    
    return this.productModel.create({ username  , email , password :hashpassword ,otp});
  }

  async findAll() {
    return await  this.productModel.findAll({attributes : {exclude :["password"]},
    include :[{model : article}]
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
