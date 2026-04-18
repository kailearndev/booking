import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateAppointment1776551698372 implements MigrationInterface {
    name = 'UpdateAppointment1776551698372'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointments" ADD "deleted_at" TIMESTAMP WITH TIME ZONE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointments" DROP COLUMN "deleted_at"`);
    }

}
