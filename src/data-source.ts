import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';

// Đọc file .env
dotenv.config();

export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: process.env.DB_HOST || '127.0.0.1',
    // Lấy port từ .env, ép kiểu sang số nguyên (cơ số 10). Nếu không có, mặc định là 5436
    port: parseInt(process.env.DB_PORT || '5436', 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: ['src/**/*.entity{.ts,.js}'],
    migrations: ['src/migrations/*{.ts,.js}'],
    synchronize: false,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;