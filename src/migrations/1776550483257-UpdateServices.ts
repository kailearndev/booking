import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateServices1776550483257 implements MigrationInterface {
    name = 'UpdateServices1776550483257'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "services" ADD "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "deleted_at"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "deleted_at" TIMESTAMP WITH TIME ZONE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "deleted_at"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "deleted_at" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "updated_at"`);
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "created_at"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "services" ADD "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
    }

}
