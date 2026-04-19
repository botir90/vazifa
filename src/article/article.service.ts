import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { InjectModel } from '@nestjs/sequelize';
import { article } from './model/article.entity';

@Injectable()
export class ArticleService {
  constructor(@InjectModel(article) private articleModel : typeof article) {}
    async create(createArticleDto: CreateArticleDto) {
    return this.articleModel.create({...createArticleDto});
  }

   async findAll():Promise<article[]> {
    return await this.articleModel.findAll();
  }

   async findOne(id: number):Promise<article> {
    const foundedarticle = await this.articleModel.findByPk(id)

    if(!foundedarticle) throw new NotFoundException("article not found")
    return  foundedarticle;
  }

   async update(id: number, updateArticleDto: UpdateArticleDto): Promise<{message :string}> {
      const foundedarticle = await this.articleModel.findByPk(id)

    if(!foundedarticle) throw new NotFoundException("article not found")

      await this.articleModel.update(updateArticleDto , {where:{id} , returning:true})
    return {message : "Updated"} ;
  }

   async remove(id: number) :Promise<{message : string}> {
     const foundedarticle = await this.articleModel.findByPk(id)

    if(!foundedarticle) throw new NotFoundException("article not found")

      await this.articleModel.destroy( {where:{id}})
      return {message : "deleted"}
  }
}
