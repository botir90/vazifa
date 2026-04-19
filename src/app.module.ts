import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductsModule } from './products/products.module';
import { ArticleModule } from './article/article.module';
import { Product } from './products/model/product.entity';
import { article } from './article/model/article.entity';

@Module({
  imports: [ConfigModule.forRoot({envFilePath: ".env" , isGlobal:true}),
    SequelizeModule.forRoot({
      dialect : "postgres",
      host : "localhost",
      port : 5000 , 
      username : "postgres",
      database  :String(process.env.DB_NAME as string),
      password : String(process.env.DB_PASSWORD as string),
      // models :[Product , article],
      autoLoadModels : true,
      synchronize : true,
       logging  : false
    }),
    ProductsModule,
    ArticleModule

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
