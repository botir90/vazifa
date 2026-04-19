import { DataTypes,  } from "sequelize"
import { 
  AllowNull, 
  AutoIncrement, 
  BelongsTo, 
  Column, 
  ForeignKey, 
  Model, 
  PrimaryKey, 
  Table 
} from "sequelize-typescript"
import { Product } from "src/products/model/product.entity"



@Table({ tableName: "article", timestamps: true })
export class article extends Model {

 

  @AllowNull(false)
  @Column(DataTypes.STRING)
  title!: string

  @AllowNull(false)
  @Column(DataTypes.STRING)
  content!: string

  @ForeignKey(() => Product)
@AllowNull(false)
@Column(DataTypes.INTEGER)
productId!: number
  userid! :false

  @BelongsTo(()=> Product)
  user_id!:number
}