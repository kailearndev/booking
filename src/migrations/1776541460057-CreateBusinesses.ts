import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBusinesses1776541460057 implements MigrationInterface {
    name = 'CreateBusinesses1776541460057'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "businesses" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, "phone" character varying(30), "timezone" character varying(50) NOT NULL DEFAULT 'Asia/Ho_Chi_Minh', "address" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_bc1bf63498dd2368ce3dc8686e8" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "businesses"`);
    }

}
