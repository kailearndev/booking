import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCustomers1776542737029 implements MigrationInterface {
    name = 'CreateCustomers1776542737029'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "customers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "businessId" uuid NOT NULL, "fullName" character varying(120) NOT NULL, "phone" character varying(30) NOT NULL, "email" character varying(150), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_customers_business_phone" UNIQUE ("businessId", "phone"), CONSTRAINT "PK_133ec679a801fab5e070f73d3ea" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "customers" ADD CONSTRAINT "FK_652f05fd67ef9354cb047aae572" FOREIGN KEY ("businessId") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "customers" DROP CONSTRAINT "FK_652f05fd67ef9354cb047aae572"`);
        await queryRunner.query(`DROP TABLE "customers"`);
    }

}
