import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateBussiness1776544007838 implements MigrationInterface {
    name = 'UpdateBussiness1776544007838'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" ADD "email" character varying(150)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "businesses" DROP COLUMN "email"`);
    }

}
