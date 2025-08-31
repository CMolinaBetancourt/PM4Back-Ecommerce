import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddStatusOrder1753030727219 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "order_status" AS ENUM ('pending', 'completed', 'cancelled')`,
    );

    await queryRunner.query(`
      ALTER TABLE "ORDERS" 
      ADD COLUMN "status" "order_status" NOT NULL DEFAULT 'pending'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "ORDERS" DROP COLUMN "status"');
    await queryRunner.query('DROP TYPE IF EXISTS "order_status"');
  }
}
