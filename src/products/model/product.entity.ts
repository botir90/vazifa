import { DataTypes,  } from "sequelize"
import { 
  AllowNull, 
  AutoIncrement, 
  BeforeCreate, 
  Column, 
  HasMany, 
  Model, 
  PrimaryKey, 
  Table 
} from "sequelize-typescript"
import { article } from "src/article/model/article.entity"



@Table({ tableName: "product", timestamps: true })
export class Product extends Model {

 

  @AllowNull(false)
  @Column(DataTypes.STRING)
  username!: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  email!: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  password!: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  otp!: string


@HasMany(() => article)
articles?: article[]


}