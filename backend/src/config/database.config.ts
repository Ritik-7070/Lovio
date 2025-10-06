import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: process.env.DATABASE_TYPE as any || 'mysql',
  host: process.env.DATABASE_HOST || 'localhost',
  port: process.env.DATABASE_PORT ? parseInt(process.env.DATABASE_PORT) : 3306,
  username: process.env.DATABASE_USERNAME || 'dev',
  password: process.env.DATABASE_PASSWORD || 'developer',
  database: process.env.DATABASE_NAME || 'Lovio',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true, // Always create tables if they don't exist
  logging: process.env.NODE_ENV === 'development',
  autoLoadEntities: true, // Automatically load all entities registered through the forFeature() method
};