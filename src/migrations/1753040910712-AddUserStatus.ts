import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserStatus1753040910712 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "USERS" ADD COLUMN "isActive" BOOLEAN DEFAULT TRUE',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "USERS" DROP COLUMN "isActive"');
  }
}
