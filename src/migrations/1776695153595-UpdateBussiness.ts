import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateBussiness1776695153595 implements MigrationInterface {
    name = 'UpdateBussiness1776695153595'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" DROP COLUMN "password"`);
        await queryRunner.query(`ALTER TABLE "businesses" ADD "password" character varying DEFAULT 'business@123'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" DROP COLUMN "password"`);
        await queryRunner.query(`ALTER TABLE "businesses" ADD "password" character varying(30) DEFAULT 'business@123'`);
    }

}
