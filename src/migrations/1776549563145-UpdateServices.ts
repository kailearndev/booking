import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateServices1776549563145 implements MigrationInterface {
    name = 'UpdateServices1776549563145'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "services" RENAME COLUMN "isActive" TO "deleted_at"`);
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "deleted_at"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "deleted_at" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "services" DROP COLUMN "deleted_at"`);
        await queryRunner.query(`ALTER TABLE "services" ADD "deleted_at" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "services" RENAME COLUMN "deleted_at" TO "isActive"`);
    }

}
