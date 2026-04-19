import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import sequelize from 'sequelize';
import { SequelizeModule } from '@nestjs/sequelize';
import { article } from './model/article.entity';

@Module({
  imports : [SequelizeModule.forFeature([article])],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
