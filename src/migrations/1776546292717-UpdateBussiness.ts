import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateBussiness1776546292717 implements MigrationInterface {
    name = 'UpdateBussiness1776546292717'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" ADD "deleted_at" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "phone" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "email" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "address" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "address" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "email" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "businesses" ALTER COLUMN "phone" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "businesses" DROP COLUMN "deleted_at"`);
    }

}
