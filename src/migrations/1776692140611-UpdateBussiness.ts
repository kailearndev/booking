import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateBussiness1776692140611 implements MigrationInterface {
    name = 'UpdateBussiness1776692140611'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" ADD "password" character varying(30) DEFAULT 'business@123'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" DROP COLUMN "password"`);
    }

}
