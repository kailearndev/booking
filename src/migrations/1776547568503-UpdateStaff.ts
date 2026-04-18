import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateStaff1776547568503 implements MigrationInterface {
    name = 'UpdateStaff1776547568503'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "staff" DROP COLUMN "isActive"`);
        await queryRunner.query(`ALTER TABLE "customers" ADD "deletedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "staff" ADD "email" character varying(30) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "staff" ADD "deletedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "staff" ALTER COLUMN "phone" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "staff" ALTER COLUMN "phone" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "staff" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "staff" DROP COLUMN "email"`);
        await queryRunner.query(`ALTER TABLE "customers" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "staff" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

}
