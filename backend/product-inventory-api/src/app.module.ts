import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [
    ProductsModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.PGHOST ?? '/tmp',
      port: Number(process.env.PGPORT ?? 5432),
      username: process.env.PGUSER ?? process.env.USER,
      password: process.env.PGPASSWORD,
      database: process.env.PGDATABASE ?? 'awt_lab_inventory_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}
