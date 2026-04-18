import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateReminders1776543146246 implements MigrationInterface {
    name = 'CreateReminders1776543146246'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."reminders_channel_enum" AS ENUM('sms', 'zalo', 'email', 'manual')`);
        await queryRunner.query(`CREATE TYPE "public"."reminders_status_enum" AS ENUM('pending', 'sent', 'failed', 'cancelled')`);
        await queryRunner.query(`CREATE TABLE "reminders" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "appointmentId" uuid NOT NULL, "channel" "public"."reminders_channel_enum" NOT NULL DEFAULT 'manual', "sendAt" TIMESTAMP WITH TIME ZONE NOT NULL, "sentAt" TIMESTAMP WITH TIME ZONE, "status" "public"."reminders_status_enum" NOT NULL DEFAULT 'pending', "message" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_38715fec7f634b72c6cf7ea4893" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "reminders" ADD CONSTRAINT "FK_703c706a32d95cb09768753f553" FOREIGN KEY ("appointmentId") REFERENCES "appointments"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "reminders" DROP CONSTRAINT "FK_703c706a32d95cb09768753f553"`);
        await queryRunner.query(`DROP TABLE "reminders"`);
        await queryRunner.query(`DROP TYPE "public"."reminders_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."reminders_channel_enum"`);
    }

}
